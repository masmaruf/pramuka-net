"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Pencil, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api, ApiError } from "@/lib/api-client";
import { categories } from "@/lib/data";

interface AffiliateProduct {
  id: string;
  name: string;
  imageUrl: string | null;
  hasImage: boolean;
  externalImageUrl: string | null;
  priceIdr: number | null;
  priceCheckedAt: string | null;
  affiliateUrl: string;
  categoryId: string;
  isActive: boolean;
  showOnAllArticles: boolean;
  sortOrder: number;
}

const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const labelClass = "block space-y-1 text-sm font-medium";

function todayJakarta() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
}

// Kecilkan gambar di peramban sebelum dikirim: maks 800px, JPEG,
// mengikuti pola gambar sampul yang tersimpan di basis data.
async function compressImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Gambar tidak dapat diproses.");
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.82);
}

export function AffiliateAdmin() {
  const [products, setProducts] = useState<AffiliateProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [priceCheckedAt, setPriceCheckedAt] = useState(todayJakarta());
  const [affiliateUrl, setAffiliateUrl] = useState("");
  const [categoryId, setCategoryId] = useState("c3");
  const [sortOrder, setSortOrder] = useState("0");
  const [isActive, setIsActive] = useState(true);
  const [showOnAllArticles, setShowOnAllArticles] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageData, setImageData] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const result = await api<{ products: AffiliateProduct[] }>("/api/affiliate");
      setProducts(result.products);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Produk afiliasi tidak dapat dimuat.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  function resetForm() {
    setEditingId(null);
    setName("");
    setPrice("");
    setPriceCheckedAt(todayJakarta());
    setAffiliateUrl("");
    setCategoryId("c3");
    setSortOrder("0");
    setIsActive(true);
    setShowOnAllArticles(false);
    setImageUrl("");
    setImageData(null);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  function startEdit(product: AffiliateProduct) {
    setEditingId(product.id);
    setName(product.name);
    setPrice(product.priceIdr === null ? "" : String(product.priceIdr));
    setPriceCheckedAt(product.priceCheckedAt ?? todayJakarta());
    setAffiliateUrl(product.affiliateUrl);
    setCategoryId(product.categoryId);
    setSortOrder(String(product.sortOrder));
    setIsActive(product.isActive);
    setShowOnAllArticles(product.showOnAllArticles);
    setImageUrl(product.externalImageUrl ?? "");
    setImageData(null);
    setPreview(product.imageUrl);
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function chooseImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const data = await compressImage(file);
      setImageData(data);
      setPreview(data);
      setError("");
    } catch {
      setError("Gambar tidak dapat diproses. Gunakan JPG, PNG, atau WebP.");
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const payload: Record<string, unknown> = {
      name: name.trim(),
      priceIdr: price.trim() === "" ? null : Number(price.replace(/[^\d]/g, "")),
      priceCheckedAt: price.trim() === "" ? null : priceCheckedAt,
      affiliateUrl: affiliateUrl.trim(),
      categoryId,
      sortOrder: Number(sortOrder) || 0,
      isActive,
      showOnAllArticles,
      imageUrl: imageUrl.trim() === "" ? null : imageUrl.trim(),
    };
    if (imageData) payload.imageData = imageData;
    try {
      if (editingId) {
        await api(`/api/affiliate/${editingId}`, { method: "PATCH", data: payload });
        setNotice("Produk diperbarui.");
      } else {
        await api("/api/affiliate", { method: "POST", data: payload });
        setNotice("Produk ditambahkan.");
      }
      resetForm();
      await load();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Produk tidak dapat disimpan.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(product: AffiliateProduct) {
    setError("");
    try {
      await api(`/api/affiliate/${product.id}`, { method: "PATCH", data: { isActive: !product.isActive } });
      setNotice(product.isActive ? "Produk dinonaktifkan." : "Produk diaktifkan.");
      await load();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Status produk tidak dapat diubah.");
    }
  }

  async function remove(product: AffiliateProduct) {
    if (!window.confirm(`Hapus produk “${product.name}”?`)) return;
    setError("");
    try {
      await api(`/api/affiliate/${product.id}`, { method: "DELETE" });
      setNotice("Produk dihapus.");
      if (editingId === product.id) resetForm();
      await load();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Produk tidak dapat dihapus.");
    }
  }

  return (
    <div className="space-y-6">
      {notice && <p role="status" className="rounded-md bg-muted p-3 text-sm">{notice}</p>}
      {error && <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

      <Card>
        <CardContent className="p-5">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <ShoppingBag aria-hidden="true" className="h-5 w-5 text-primary" />
            {editingId ? "Ubah Produk Afiliasi" : "Tambah Produk Afiliasi Shopee"}
          </h2>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <label className={`${labelClass} sm:col-span-2`}>
              Nama produk
              <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} maxLength={160} required placeholder="Mis. Tenda Dome 4 Orang Waterproof" />
            </label>
            <label className={`${labelClass} sm:col-span-2`}>
              Tautan afiliasi Shopee
              <input className={inputClass} value={affiliateUrl} onChange={(e) => setAffiliateUrl(e.target.value)} required inputMode="url" placeholder="https://s.shopee.co.id/..." />
              <span className="block text-xs font-normal text-muted-foreground">Ambil dari dasbor Shopee Affiliate (tautan khusus produk ini).</span>
            </label>
            <label className={labelClass}>
              Harga (Rp)
              <input className={inputClass} value={price} onChange={(e) => setPrice(e.target.value)} inputMode="numeric" placeholder="Mis. 250000" />
            </label>
            <label className={labelClass}>
              Harga dicek tanggal
              <input className={inputClass} type="date" value={priceCheckedAt} onChange={(e) => setPriceCheckedAt(e.target.value)} />
            </label>
            <label className={labelClass}>
              Kategori artikel
              <select className={inputClass} value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
              <span className="block text-xs font-normal text-muted-foreground">Produk tampil di bawah artikel kategori ini, maks 4 kartu. Di halaman Rekomendasi produk tetap tampil di kategori ini.</span>
            </label>
            <label className={labelClass}>
              Urutan tampil
              <input className={inputClass} type="number" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} />
              <span className="block text-xs font-normal text-muted-foreground">Angka lebih kecil tampil lebih dulu.</span>
            </label>
            <div className={`${labelClass} sm:col-span-2`}>
              Gambar produk
              <div className="flex flex-wrap items-center gap-3">
                {preview && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={preview} alt="Pratinjau gambar produk" className="h-20 w-20 rounded-md border object-cover" />
                )}
                <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={chooseImage} className="text-sm" />
              </div>
              <span className="block text-xs font-normal text-muted-foreground">Gambar diunggah dan disimpan di Pramuka.net (otomatis dikecilkan). Atau isi URL gambar di bawah sebagai cadangan.</span>
            </div>
            <label className={`${labelClass} sm:col-span-2`}>
              URL gambar (cadangan, boleh kosong)
              <input className={inputClass} value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} inputMode="url" placeholder="https://..." />
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium">
                <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="h-4 w-4" />
                Aktif (tampil ke pembaca)
              </label>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input type="checkbox" checked={showOnAllArticles} onChange={(e) => setShowOnAllArticles(e.target.checked)} className="h-4 w-4" />
                Muncul di semua artikel
              </label>
              <span className="block text-xs font-normal text-muted-foreground">Bila dicentang, produk tampil di bawah artikel kategori apa pun, bukan hanya kategori di atas.</span>
            </div>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              {editingId && (
                <Button type="button" variant="outline" onClick={resetForm}>Batal Ubah</Button>
              )}
              <Button type="submit" disabled={saving}>
                <Plus aria-hidden="true" className="h-4 w-4" />
                {saving ? "Menyimpan…" : editingId ? "Simpan Perubahan" : "Tambah Produk"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <section aria-label="Daftar produk afiliasi" className="space-y-4">
        {isLoading && <p role="status">Memuat produk afiliasi…</p>}
        {!isLoading && products.length === 0 && (
          <p className="rounded-lg border p-6 text-center text-muted-foreground">
            Belum ada produk afiliasi. Bagian rekomendasi di artikel tidak tampil sampai ada produk aktif.
          </p>
        )}
        {products.map((product) => (
          <Card key={product.id}>
            <CardContent className="flex flex-wrap items-center gap-4 p-4">
              {product.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={product.imageUrl} alt="" className="h-16 w-16 rounded-md border object-cover" />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-md border bg-muted text-xs text-muted-foreground">Tanpa gambar</div>
              )}
              <div className="min-w-0 flex-1 space-y-1">
                <p className="break-words font-semibold">{product.name}</p>
                <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <Badge variant="secondary">{categories.find((c) => c.id === product.categoryId)?.name ?? product.categoryId}</Badge>
                  <Badge variant={product.isActive ? "default" : "outline"}>{product.isActive ? "Aktif" : "Nonaktif"}</Badge>
                  {product.showOnAllArticles && <Badge variant="secondary">Semua artikel</Badge>}
                  {product.priceIdr !== null && <span>Rp{product.priceIdr.toLocaleString("id-ID")}</span>}
                  {product.priceCheckedAt && <span>dicek {product.priceCheckedAt}</span>}
                </p>
                <p className="break-all text-xs text-muted-foreground">{product.affiliateUrl}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => startEdit(product)}>
                  <Pencil aria-hidden="true" className="h-4 w-4" /> Ubah
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => toggleActive(product)}>
                  {product.isActive ? "Nonaktifkan" : "Aktifkan"}
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => remove(product)}>
                  <Trash2 aria-hidden="true" className="h-4 w-4" /> Hapus
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
