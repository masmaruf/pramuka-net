import { BrandIcon } from "@/components/ui/brand-icon";
import { socialLinks } from "@/lib/social";
import { cn } from "@/lib/utils";

/** Deretan ikon akun resmi. Tidak menampilkan apa pun bila belum ada akun di `src/lib/social.ts`. */
export function SocialLinks({ className, label = "Ikuti Pramuka.net" }: { className?: string; label?: string }) {
  const links = socialLinks();
  if (links.length === 0) return null;
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={link.label}
            className="inline-flex size-11 items-center justify-center rounded-full border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <BrandIcon id={link.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
