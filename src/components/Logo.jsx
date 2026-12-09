export default function LogoMark({ size = 24, withBase = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M12 3c-2.5 3-3 6.5-1 9.5 2-3 2.5-6.5 1-9.5z"
        fill="#A3B18A"
        stroke="none"
      />
      <path d="M15.5 5.5c-2.5 1-4 3.5-3.5 6.5 2.5-1 4-3.5 3.5-6.5z" />
      <path d="M8.5 5.5c2.5 1 4 3.5 3.5 6.5-2.5-1-4-3.5-3.5-6.5z" />
      <path d="M5 13h14l-1.5 5.5a2 2 0 0 1-1.93 1.5H8.43a2 2 0 0 1-1.93-1.5L5 13z" />
      {withBase && <path d="M4 13h16" />}
    </svg>
  );
}
