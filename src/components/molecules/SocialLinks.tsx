import { socialLinks } from "@/config/site";
import { cn } from "@/lib/utils";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("-ml-3 flex flex-wrap", className)}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-11 place-items-center rounded-control text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
          >
            <Icon aria-hidden className="size-4.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
