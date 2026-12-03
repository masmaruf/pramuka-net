"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { api } from "./api-client";
import { useAuth } from "./auth-context";
import type { Article, ArticleKind } from "./types";

export type Contribution = Article & { wordCount: number };
export type Submission = Contribution & { version: number; decisionReason?: string };

export interface ArticleDraft {
  title: string;
  categoryId: string;
  excerpt: string;
  content: string;
  thumbnailUrl: string | null;
  tags: string[];
  kind: ArticleKind;
}

type ListState<T> = { scope: string; revision: number; articles: T[]; error: string | null };
const emptyArticles: never[] = [];

function useListing<T extends Contribution>(path: string, scope: string | null) {
  const [revision, setRevision] = useState(0);
  const [state, setState] = useState<ListState<T> | null>(null);
  const reload = useCallback(() => setRevision((revision) => revision + 1), []);

  useEffect(() => {
    if (!scope) return;
    const controller = new AbortController();
    const signal = controller.signal;

    async function load() {
      const articles: T[] = [];
      let cursor: string | null = null;
      do {
        const url: string = cursor ? `${path}${path.includes("?") ? "&" : "?"}cursor=${encodeURIComponent(cursor)}` : path;
        const page = await api<{ articles: T[]; nextCursor: string | null; viewerId?: string }>(url, { signal });
        if (scope !== "public" && scope !== page.viewerId) {
          throw new Error("Sesi akun berubah. Muat ulang halaman sebelum mencoba lagi.");
        }
        articles.push(...page.articles);
        cursor = page.nextCursor;
      } while (cursor && !signal.aborted);
      if (!signal.aborted && scope) {
        setState({ scope, revision, articles, error: null });
      }
    }

    load().catch((error: Error) => {
      if (!signal.aborted) setState({ scope, revision, articles: [], error: error.message });
    });
    return () => controller.abort();
  }, [path, scope, revision]);

  const current = state?.scope === scope && state.revision === revision ? state : null;
  return {
    articles: current?.articles ?? emptyArticles,
    isLoading: scope !== null && !current,
    error: current?.error ?? null,
    reload,
  };
}

export function usePublicArticles(channel?: "materi" | "bacaan" | "bacaan-terbaru") {
  const query = channel === "bacaan-terbaru" ? "?kanal=bacaan&ringkas=1" : channel ? `?kanal=${channel}` : "";
  return useListing<Contribution>(`/api/articles${query}`, "public");
}

export function useModerationArticles(moderatorId: string) {
  return useListing<Submission>("/api/articles/moderation", moderatorId);
}

interface ArticleStoreValue {
  ownLoading: boolean;
  ownError: string | null;
  reloadOwn: () => void;
  submitArticle: (data: ArticleDraft) => Promise<void>;
  editArticle: (article: Submission, data: ArticleDraft) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  getByAuthor: (username: string) => Submission[];
  getAcceptedByAuthor: (username: string) => Submission[];
  getAcceptedCategories: (username: string) => string[];
}

const ArticleStoreContext = createContext<ArticleStoreValue | null>(null);

export function ArticleStoreProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { articles, isLoading: ownLoading, error: ownError, reload: reloadOwn } =
    useListing<Submission>("/api/articles/mine", user?.id ?? null);
  const username = user?.username;

  async function submitArticle(data: ArticleDraft) {
    await api("/api/articles", { method: "POST", data });
    reloadOwn();
  }

  async function editArticle(article: Submission, data: ArticleDraft) {
    await api(`/api/articles/mine/${encodeURIComponent(article.id)}`, {
      method: "PUT",
      data: { ...data, version: article.version },
    });
    reloadOwn();
  }

  async function deleteArticle(id: string) {
    const article = articles.find((article) => article.id === id);
    if (!article) throw new Error("Artikel tidak ditemukan. Muat ulang sebelum mencoba lagi.");
    await api(`/api/articles/mine/${encodeURIComponent(id)}`, {
      method: "DELETE",
      data: { version: article.version },
    });
    reloadOwn();
  }

  const getByAuthor = useCallback((author: string) =>
    author === username ? articles : emptyArticles, [articles, username]);
  const getAcceptedByAuthor = useCallback((author: string) =>
    getByAuthor(author).filter((article) => article.status === "diterima"), [getByAuthor]);
  const getAcceptedCategories = useCallback((author: string) =>
    [...new Set(getAcceptedByAuthor(author).map((article) => article.category.id))], [getAcceptedByAuthor]);

  return (
    <ArticleStoreContext.Provider value={{
      ownLoading, ownError, reloadOwn, submitArticle, editArticle, deleteArticle,
      getByAuthor, getAcceptedByAuthor, getAcceptedCategories,
    }}>
      {children}
    </ArticleStoreContext.Provider>
  );
}

export function useArticleStore() {
  const ctx = useContext(ArticleStoreContext);
  if (!ctx) throw new Error("useArticleStore must be inside ArticleStoreProvider");
  return ctx;
}
