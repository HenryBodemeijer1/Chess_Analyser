import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function Hero({ children }: Props) {
  return (
    <div className="position-relative overflow-hidden" style={{ height: 500 }}>
      {/* Background image */}
      <img
        src="/assets/images/chess-banner.jpg"
        alt="Chess board"
        className="w-100 h-100 object-fit-cover"
      />

      {/* Bottom content strip */}
      <div
        className="position-absolute bottom-0 w-100 py-4"
        style={{ backgroundColor: "var(--bg-surface)" }}
      >
        <div className="container">
          <div className="row g-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
