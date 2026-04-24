/* Layout */
import { useRef } from "react";
import PageHero from "../components/layout/PageHero";

export default function HomeView() {

  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    const width = sliderRef.current.clientWidth;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  return (
    <>
      <PageHero
        title="Analyzed Games"
        breadcrumbs={[
            { label: "Home" },
            { label: "Analysis" },
            { label: "Analyzed Games" },
        ]}
      />

      <main>
        <div className="container mb-5">
          <h2 className="mb-4 fw-bold">PGN Title</h2>

          <div className="slider-wrapper">

            {/* Left Arrow */}
            <button
              className="btn-sm slider-arrow left"
              onClick={() => scroll("left")}
            >
              <i className="bi bi-chevron-left"></i>
            </button>

            {/* Slider */}
            <div className="games-slider" ref={sliderRef}>
              {[1, 2, 3, 4].map((game) => (
                <div className="game-slide" key={game}>
                  <div className="analysis-card">
                    <div className="analysis-header">
                      <span className="badge bg-primary">
                        Game {game}
                      </span>
                      <span className="small" style={{ color: "var(--text-muted)" }}>
                        Result: 1-0
                      </span>
                    </div>

                    <div className="analysis-body">
                      Result content here
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              className="btn-sm slider-arrow right"
              onClick={() => scroll("right")}
            >
              <i className="bi bi-chevron-right"></i>
            </button>

          </div>
        </div>
      </main> 
    </>
  );
}
