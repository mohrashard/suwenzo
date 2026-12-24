type Props = { href: string; children: React.ReactNode; ghost?: boolean };

/** Navy button with a blue arrow tile, or an outlined one. WhatsApp links are redirects, so they are nofollow. */
export default function Button({ href, children, ghost = false }: Props) {
  return (
    <a href={href} rel={href.startsWith("/go/") ? "nofollow noopener" : undefined} className={ghost ? "hx-btn hx-btn-ghost" : "hx-btn"}>
      <span>{children}</span>
      {!ghost && (
        <span className="hx-btn-tile" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </span>
      )}
    </a>
  );
}
