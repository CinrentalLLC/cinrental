const PATHS = {
  cam: '<rect x="3" y="7" width="13" height="11" rx="2"/><path d="M16 11l5-3v9l-5-3"/><circle cx="9.5" cy="12.5" r="2.5"/>',
  lens: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  light: '<path d="M4 8h9l4 4-4 4H4z"/><path d="M17 12h4M19.5 8.5l1.5-1.5M19.5 15.5l1.5 1.5M8.5 16v4M5 20h7"/>',
  grip: '<path d="M12 3v18M12 21l-6 0M12 21l5 0M12 6h8M12 14l-6 5"/>',
  sound: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
  mon: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>',
  prod: '<path d="M4 9h16v11H4z"/><path d="M4 9l14.5-4.5L20 8"/><path d="M8 7.8l2 2.2M12.5 6.4l2 2.2"/>',
  pack: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18M11 12v2h2v-2"/>',
  studio: '<path d="M4 18v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="14" width="4" height="6" rx="1.5"/><rect x="17.5" y="14" width="4" height="6" rx="1.5"/>',
  quote: '<path d="M7 3h10v18H7z"/><path d="M10 8h4M10 12h4M10 16h3"/>',
  arrow: '<path d="M4 10h12M11 5l5 5-5 5"/>',
  plus: '<path d="M10 4v12M4 10h12"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  instagram:
    '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 3c-2.4 0-2.7 0-3.7.1C4.9 3.2 3.2 4.9 3.1 8.3 3 9.3 3 9.6 3 12s0 2.7.1 3.7c.1 3.4 1.8 5.1 5.2 5.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c3.4-.1 5.1-1.8 5.2-5.2.1-1 .1-1.3.1-3.7s0-2.7-.1-3.7c-.1-3.4-1.8-5.1-5.2-5.2C14.7 3 14.4 3 12 3z"/>',
  facebook:
    '<path d="M13.5 21v-7.5H16l.4-3H13.5V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4A21 21 0 0 0 14.3 4c-2.3 0-3.8 1.4-3.8 3.9v2.6H8v3h2.5V21z"/>',
  x: '<path d="M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.3L5.6 21H2.6l7.1-8.1L2.2 3h6.2l4.3 5.7zm-1 16.2h1.7L7.3 4.7H5.5z"/>',
  tiktok:
    '<path d="M14.2 3c.4 2.6 1.8 4.4 4.3 4.8v2.7c-1.5 0-2.8-.5-4-1.3v6.7c0 3.5-2.7 6.1-6.2 6.1S2.1 19.4 2.1 15.9c0-3.4 2.6-6.1 6-6.1.5 0 1 .1 1.5.2v2.8c-.4-.2-.9-.3-1.4-.3-1.9 0-3.4 1.5-3.4 3.4s1.5 3.4 3.4 3.4 3.4-1.6 3.4-3.5V3h2.6z"/>',
};

export function Icon({ name, className }) {
  return (
    <svg
      className={className}
      viewBox={name === "arrow" || name === "plus" ? "0 0 20 20" : "0 0 24 24"}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: PATHS[name] || "" }}
    />
  );
}

export function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g dangerouslySetInnerHTML={{ __html: PATHS[name] || "" }} />
    </svg>
  );
}
