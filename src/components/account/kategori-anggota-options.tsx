import { GOLONGAN_LIST, KATEGORI_TAMBAHAN } from "@/lib/constants";

export function KategoriAnggotaOptions() {
  return (
    <>
      <optgroup label="Golongan peserta didik">
        {GOLONGAN_LIST.map(({ name, age }) => (
          <option key={name} value={name}>{name} · {age}</option>
        ))}
      </optgroup>
      <optgroup label="Kategori lainnya">
        {KATEGORI_TAMBAHAN.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </optgroup>
    </>
  );
}
