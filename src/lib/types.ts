import type { GOLONGAN_LIST, KATEGORI_TAMBAHAN } from "./constants";

export type ArticleStatus = "menunggu" | "diterima" | "ditolak";

export type Golongan = (typeof GOLONGAN_LIST)[number]["name"];
export type KategoriAnggota = Golongan | (typeof KATEGORI_TAMBAHAN)[number];

export type ArticleKind = "materi" | "berita" | "artikel" | "bacaan-ringan";

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Tag {
  id: string;
  name: string;
}

export interface Author {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  /** URL Bacaan editorial; slug tetap menjadi kunci aktivitas dan simpanan. */
  permalinkSlug?: string;
  excerpt: string;
  seoKeywords?: string[];
  content: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  thumbnailWidth?: number;
  thumbnailHeight?: number;
  category: Category;
  tags: Tag[];
  author: Author;
  status: ArticleStatus;
  isEditorPick: boolean;
  views: number;
  golongan?: Golongan[];
  kind?: ArticleKind;
  createdAt: string;
  publishedAt?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: string;
}

export interface UserBadge {
  id: string;
  badge: Badge;
  progress: number;
  total: number;
  completed: boolean;
  completedAt?: string;
}

export type UserRole = "member" | "contributor" | "moderator" | "admin";

export interface User {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string;
  golongan?: KategoriAnggota;
  gudep?: string;
  bio?: string;
  role: UserRole;
  points: number;
  articleCount: number;
  badges: string[];
  joinDate: string;
}
