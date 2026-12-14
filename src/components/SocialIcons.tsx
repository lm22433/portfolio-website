import { Github, Linkedin, Mail } from "lucide-react";

const links = [
  { label: "GitHub", href: "https://github.com/lm22433/", Icon: Github },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/harrygreentree/",
    Icon: Linkedin,
  },
  { label: "Email", href: "mailto:harrygreentree@icloud.com", Icon: Mail },
];

/** Compact icon links for status bars and footers. */
export default function SocialIcons({
  className = "",
}: Readonly<{ className?: string }>) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="grid size-7 place-items-center rounded-sm transition-opacity hover:opacity-70"
        >
          <Icon className="size-3.5" aria-hidden="true" />
        </a>
      ))}
    </span>
  );
}
