"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Shield, UserRound, UserX, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api, ApiError } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";

const roles = ["member", "contributor", "moderator", "admin"] as const;
type Role = (typeof roles)[number];
type MemberStatus = "aktif" | "nonaktif";

interface Member {
  id: string;
  username: string;
  name: string;
  role: Role;
  status: MemberStatus;
  golongan?: string;
  gudep?: string;
  email?: string;
  hasGoogle: boolean;
  joinDate: string;
}

interface MemberDetail extends Member {
  points: number;
  articleCount: number;
  badges: string[];
  readCount: number;
  acceptedCount: number;
  pendingCount: number;
}

const roleLabels: Record<Role, string> = {
  member: "Member",
  contributor: "Kontributor",
  moderator: "Moderator",
  admin: "Admin",
};

const inputClass =
  "rounded-md border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const pageSize = 20;

export function MembersAdmin({ currentUserId }: { currentUserId: string }) {
  const { user } = useAuth();
  // Hanya admin yang boleh mengubah member (API juga menolak moderator: 403).
  // Sembunyikan kontrolnya dari moderator supaya tidak bisa diklik sia-sia.
  const isAdmin = user?.role === "admin";
  const [members, setMembers] = useState<Member[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<MemberDetail | null>(null);
  const [detailError, setDetailError] = useState("");
  const [busy, setBusy] = useState(false);
  const [roleDraft, setRoleDraft] = useState<Role>("member");
  const mounted = useRef(false);

  // nextOffset 0 = muat ulang dari awal (dipakai saat filter berubah);
  // nextOffset > 0 = tambah halaman berikutnya di bawah daftar yang ada.
  const load = useCallback(async (nextOffset = 0) => {
    if (nextOffset === 0) {
      setIsLoading(true);
    } else {
      setLoadingMore(true);
    }
    setError("");
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (roleFilter) params.set("role", roleFilter);
      if (statusFilter) params.set("status", statusFilter);
      params.set("limit", String(pageSize));
      params.set("offset", String(nextOffset));
      const result = await api<{ members: Member[]; total: number }>(
        `/api/members?${params.toString()}`,
      );
      if (!mounted.current) return;
      setMembers((prev) => (nextOffset === 0 ? result.members : [...prev, ...result.members]));
      setOffset(nextOffset + result.members.length);
      setTotal(result.total);
    } catch (error) {
      if (mounted.current) setError(error instanceof Error ? error.message : "Daftar member gagal dimuat.");
    } finally {
      if (mounted.current) {
        setIsLoading(false);
        setLoadingMore(false);
      }
    }
  }, [query, roleFilter, statusFilter]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 300);
    return () => window.clearTimeout(timer);
  }, [load]);

  async function openDetail(member: Member) {
    if (expandedId === member.id) {
      setExpandedId(null);
      setDetail(null);
      return;
    }
    setExpandedId(member.id);
    setDetail(null);
    setDetailError("");
    setRoleDraft(member.role);
    try {
      const result = await api<{ member: MemberDetail }>(`/api/members/${encodeURIComponent(member.id)}`);
      if (mounted.current) setDetail(result.member);
    } catch (error) {
      if (mounted.current) {
        setDetailError(error instanceof Error ? error.message : "Detail member gagal dimuat.");
      }
    }
  }

  async function applyChange(member: Member, change: { role?: Role; status?: MemberStatus }) {
    if (busy) return;
    const label = change.status === "nonaktif"
      ? `Nonaktifkan akun @${member.username}? Akun tidak bisa masuk sampai diaktifkan lagi.`
      : change.status === "aktif"
        ? `Aktifkan kembali akun @${member.username}?`
        : `Ubah role @${member.username} menjadi ${roleLabels[change.role as Role]}?`;
    if (!window.confirm(label)) return;
    setBusy(true);
    setNotice("");
    setDetailError("");
    try {
      const result = await api<{ member: Member }>(`/api/members/${encodeURIComponent(member.id)}`, {
        method: "PATCH",
        data: change,
      });
      if (!mounted.current) return;
      setMembers((list) => list.map((item) => (item.id === member.id ? result.member : item)));
      setDetail((current) => (current ? { ...current, ...result.member } : current));
      setNotice(
        change.status === "nonaktif"
          ? `Akun @${member.username} dinonaktifkan.`
          : change.status === "aktif"
            ? `Akun @${member.username} diaktifkan kembali.`
            : `Role @${member.username} diubah menjadi ${roleLabels[result.member.role]}.`,
      );
    } catch (error) {
      if (mounted.current) {
        setDetailError(
          error instanceof ApiError && error.status === 403
            ? "Hanya admin yang dapat mengubah role atau status member."
            : error instanceof Error ? error.message : "Perubahan belum tersimpan.",
        );
      }
    } finally {
      if (mounted.current) setBusy(false);
    }
  }

  return (
    <div>
      {notice && (
        <p role="status" className="mb-4 rounded-md bg-muted p-3 text-sm">
          {notice}
        </p>
      )}
      <div className="mb-6 flex flex-wrap items-end gap-3" aria-label="Cari dan filter member">
        <div className="min-w-52 flex-1">
          <label htmlFor="member-search" className="mb-1.5 block text-sm font-medium">
            Cari member
          </label>
          <input
            id="member-search"
            className={`${inputClass} w-full`}
            type="search"
            placeholder="Nama, username, atau email"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="member-role" className="mb-1.5 block text-sm font-medium">
            Role
          </label>
          <select
            id="member-role"
            className={inputClass}
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
          >
            <option value="">Semua role</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {roleLabels[role]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="member-status" className="mb-1.5 block text-sm font-medium">
            Status
          </label>
          <select
            id="member-status"
            className={inputClass}
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="">Semua status</option>
            <option value="aktif">Aktif</option>
            <option value="nonaktif">Nonaktif</option>
          </select>
        </div>
        <Button type="button" variant="ghost" onClick={() => void load()}>
          Muat Ulang
        </Button>
      </div>

      {isLoading && <p role="status">Memuat daftar member…</p>}
      {error && (
        <div role="alert" className="space-y-2 text-destructive">
          <p>{error}</p>
          <Button variant="outline" onClick={() => void load()}>
            Coba Lagi
          </Button>
        </div>
      )}
      {!isLoading && !error && (
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            {total} member{query || roleFilter || statusFilter ? " cocok dengan filter" : " terdaftar"}.
          </p>
          <section aria-label="Daftar member" className="space-y-4">
            {members.length === 0 && (
              <p className="rounded-lg border p-6 text-center text-muted-foreground">
                Tidak ada member yang cocok.
              </p>
            )}
            {members.map((member) => (
              <Card key={member.id}>
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant={member.role === "admin" ? "default" : "secondary"}>
                          {roleLabels[member.role]}
                        </Badge>
                        <Badge variant={member.status === "aktif" ? "outline" : "destructive"}>
                          {member.status === "aktif" ? "Aktif" : "Nonaktif"}
                        </Badge>
                        {member.hasGoogle && <Badge variant="outline">Google</Badge>}
                      </div>
                      <h2 className="break-words text-lg font-semibold">
                        {member.name}{" "}
                        <span className="font-normal text-muted-foreground">(@{member.username})</span>
                      </h2>
                      <p className="break-words text-sm text-muted-foreground">
                        {member.golongan ?? "Golongan belum dilengkapi"}
                        {member.gudep ? ` · ${member.gudep}` : ""}
                        {member.email ? ` · ${member.email}` : ""} · Bergabung {member.joinDate}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      aria-expanded={expandedId === member.id}
                      onClick={() => void openDetail(member)}
                    >
                      {expandedId === member.id ? "Tutup Detail" : "Lihat Detail"}
                    </Button>
                  </div>
                  <div hidden={expandedId !== member.id}>
                    {expandedId === member.id && (
                      <div className="mt-4 space-y-4 border-t pt-4">
                        {detailError && (
                          <p role="alert" className="text-sm text-destructive">
                            {detailError}
                          </p>
                        )}
                        {!detail && !detailError && <p role="status">Memuat detail member…</p>}
                        {detail && (
                          <>
                            <dl className="grid gap-2 text-sm sm:grid-cols-3">
                              <div>
                                <dt className="text-muted-foreground">Poin</dt>
                                <dd className="font-semibold">{detail.points}</dd>
                              </div>
                              <div>
                                <dt className="text-muted-foreground">Artikel diterima</dt>
                                <dd className="font-semibold">{detail.acceptedCount}</dd>
                              </div>
                              <div>
                                <dt className="text-muted-foreground">Artikel menunggu</dt>
                                <dd className="font-semibold">{detail.pendingCount}</dd>
                              </div>
                              <div>
                                <dt className="text-muted-foreground">Bacaan selesai</dt>
                                <dd className="font-semibold">{detail.readCount}</dd>
                              </div>
                              <div>
                                <dt className="text-muted-foreground">Lencana</dt>
                                <dd className="font-semibold">
                                  {detail.badges.length ? detail.badges.join(", ") : "—"}
                                </dd>
                              </div>
                            </dl>
                            {member.id === currentUserId ? (
                              <p className="rounded-md bg-muted p-3 text-sm">
                                Ini akunmu sendiri. Role dan status akun sendiri tidak dapat diubah dari sini.
                              </p>
                            ) : !isAdmin ? (
                              <p className="rounded-md bg-muted p-3 text-sm">
                                Kamu masuk sebagai moderator: hanya admin yang dapat mengubah role atau status member.
                              </p>
                            ) : (
                              <div className="flex flex-wrap items-end gap-3">
                                <div>
                                  <label
                                    htmlFor={`member-role-${member.id}`}
                                    className="mb-1.5 block text-sm font-medium"
                                  >
                                    Role
                                  </label>
                                  <select
                                    id={`member-role-${member.id}`}
                                    className={inputClass}
                                    value={roleDraft}
                                    disabled={busy}
                                    onChange={(event) => setRoleDraft(event.target.value as Role)}
                                  >
                                    {roles.map((role) => (
                                      <option key={role} value={role}>
                                        {roleLabels[role]}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <Button
                                  disabled={busy || roleDraft === member.role}
                                  onClick={() => void applyChange(member, { role: roleDraft })}
                                >
                                  <Shield aria-hidden="true" /> Simpan Role
                                </Button>
                                {member.status === "aktif" ? (
                                  <Button
                                    variant="destructive"
                                    disabled={busy}
                                    onClick={() => void applyChange(member, { status: "nonaktif" })}
                                  >
                                    <UserX aria-hidden="true" /> Nonaktifkan Akun
                                  </Button>
                                ) : (
                                  <Button
                                    variant="outline"
                                    disabled={busy}
                                    onClick={() => void applyChange(member, { status: "aktif" })}
                                  >
                                    <UserCheck aria-hidden="true" /> Aktifkan Akun
                                  </Button>
                                )}
                                {busy && (
                                  <p role="status" className="text-sm text-muted-foreground">
                                    Menyimpan perubahan…
                                  </p>
                                )}
                              </div>
                            )}
                          </>
                        )}
                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <UserRound aria-hidden="true" className="h-3.5 w-3.5" />
                          Menonaktifkan akun langsung mengeluarkan member dari semua sesi dan menolak login baru.
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>
          {members.length > 0 && members.length < total && (
            <div className="mt-6 text-center">
              <Button
                type="button"
                variant="outline"
                disabled={loadingMore}
                onClick={() => void load(offset)}
              >
                {loadingMore
                  ? "Memuat…"
                  : `Tampilkan lebih banyak (${members.length} dari ${total})`}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
