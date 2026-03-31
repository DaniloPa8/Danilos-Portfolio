type Props = {
  open: boolean;
};

export default function HamburgerIcon({ open }: Props) {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 22 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="0"
        y="0"
        width="22"
        height="2"
        rx="1"
        fill="currentColor"
        style={{
          transformOrigin: "11px 1px",
          transition: "transform 0.25s ease",
          transform: open ? "translateY(6px) rotate(45deg)" : "none",
        }}
      />
      <rect
        x="0"
        y="7"
        width="22"
        height="2"
        rx="1"
        fill="currentColor"
        style={{
          transition: "opacity 0.25s ease",
          opacity: open ? 0 : 1,
        }}
      />
      <rect
        x="0"
        y="14"
        width="22"
        height="2"
        rx="1"
        fill="currentColor"
        style={{
          transformOrigin: "11px 15px",
          transition: "transform 0.25s ease",
          transform: open ? "translateY(-6px) rotate(-45deg)" : "none",
        }}
      />
    </svg>
  );
}
