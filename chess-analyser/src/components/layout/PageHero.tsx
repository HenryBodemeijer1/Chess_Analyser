type Breadcrumb = {
  label: string;
  to?: string;
};

type Props = {
  title: string;
  breadcrumbs?: Breadcrumb[];
};

export default function PageHero({ title, breadcrumbs }: Props) {
  return (
    <div className="position-relative mb-5">
      {/* Banner */}
      <div style={{ height: 350 }} className="overflow-hidden">
        <img
          src="./images/chess-banner.jpg"
          alt="Chess banner"
          className="w-100 h-100 object-fit-cover"
        />
      </div>

      {/* Content */}
      <div 
        className="position-relative"
        style={{
          backgroundColor: "var(--bg-main)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="container py-4">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav
              className="mb-2 small"
              style={{ color: "var(--text-muted)" }}
            >
              {breadcrumbs.map((crumb, i) => (
                <span key={i}>
                  {crumb.label}
                  {i < breadcrumbs.length - 1 && " › "}
                </span>
              ))}
            </nav>
          )}

          <h1 className="fw-bold" style={{ color: "var(--text-primary)" }}>
            {title}
          </h1>
        </div>
      </div>
    </div>
  );
}
