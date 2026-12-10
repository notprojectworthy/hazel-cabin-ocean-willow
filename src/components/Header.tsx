import { useEffect, useState } from "react";

const links = [
  { href: "#story", label: "Our story" },
  { href: "#letter", label: "Letter" },
  { href: "#appreciate", label: "You" },
  { href: "#date", label: "The date" },
  { href: "#flowers", label: "Flowers" },
  { href: "#playlist", label: "Playlist" },
  { href: "#surprise", label: "Last thing" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <a className="brand" href="#top">
        For Claire
      </a>
      <nav className="nav" aria-label="On this page">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open ? (
        <nav id="site-menu" className="menu-panel" aria-label="On this page">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
