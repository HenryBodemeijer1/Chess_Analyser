/* Layout */
import PageHero from "../components/layout/PageHero";

export default function HomeView() {
  return (
    <>
      <PageHero
        title="Chess PGN Analyser"
        breadcrumbs={[
            { label: "Home" },
            { label: "Analysis" },
            { label: "Results" },
        ]}
      />

      <main>
        <div className="container py-5">
            <div className="text-center">
            <h2 className="mb-3">Analyse your chess games</h2>
            <p style={{ color: "var(--text-secondary)" }}>
                Upload a PGN or paste your game to get instant insights.
            </p>
            </div>
        </div>
      </main>  
    </>
  );
}
