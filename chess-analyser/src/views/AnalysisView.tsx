import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useMessages } from "../context/useMessages";
import { analysePGNText, analysePGNFile } from "../services/api";
import type { AnalysisResult } from "../types/AnalysisResult";

/* Layout */
import PageHero from "../components/layout/PageHero";

/* Feature components */
import LoginRequiredPopup from "../components/auth/LoginRequiredPopup";
import PgnInput from "../components/PgnInput";
import FileUpload from "../components/FileUpload";
import AnalyseButton from "../components/AnalyseButton";
import ResultView from "../components/ResultView";
import ErrorMessage from "../components/ErrorMessage";

export default function App() {
  const { user } = useAuth();
  const { addMessage } = useMessages();

  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const [pgn, setPgn] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  const [secPerPly, setSecPerPly] = useState<number>(0);
  const [analyseUpto, setAnalyseUpto] = useState<number>(0);
  const [plyStart, setPlyStart] = useState<number>(1);
  const [plyStop, setPlyStop] = useState<number>(200);

  const [ignoreColor, setIgnoreColor] = useState(false);
  const [whitePlayer, setWhitePlayer] = useState("");
  const [blackPlayer, setBlackPlayer] = useState("");

  const [missedMove, setMissedMove] = useState<number>(0);
  const [multiVar, setMultiVar] = useState<number>(0);

  const [eventTitle, setEventTitle] = useState("");

async function handleAnalyse() {
  if (!user) {
    setShowLoginPopup(true);
    return;
  }

  addMessage("PGN analysis started", "info");

  setLoading(true);
  setError(null);
  setResult(null);

  const request = {
    seconds_per_ply: secPerPly || undefined,
    analyze_upto_threshold: analyseUpto || undefined,
    ply_start: plyStart || undefined,
    ply_stop: plyStop || undefined,
    missed_move_threshold: missedMove || undefined,
    white: whitePlayer || undefined,
    black: blackPlayer || undefined,
  };

  try {
    const data = file
      ? await analysePGNFile(file, request)
      : await analysePGNText(pgn, request);

    setResult(data);
    addMessage("PGN analysis finished", "success");

  } catch {
    setError("Analyse failed");
    addMessage("PGN analysis failed", "error");

  } finally {
    setLoading(false);
  }
}

  return (
    <>
      <PageHero
        title="PGN Analysis"
        breadcrumbs={[
          { label: "Home" },
          { label: "Analysis" },
        ]}
      />

      {/* Popup */}
      <LoginRequiredPopup
        show={showLoginPopup}
        onClose={() => setShowLoginPopup(false)}
      />

      {/* Main content */}
      <main
        className="py-5"
        style={{ backgroundColor: "var(--bg-main)", minHeight: "60vh" }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-8">
              {/* Input card */}
              <div
                className="card mb-4"
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <div className="card-body p-4">
                  <h5
                    className="card-title mb-4"
                    style={{ color: "var(--text-primary)" }}
                  >
                    PGN input
                  </h5>

                  <PgnInput
                    pgn={pgn}
                    onChange={(value) => {
                      setPgn(value);
                      setFile(null);
                    }}
                  />

                  <div
                    className="text-center my-4"
                    style={{ color: "var(--text-muted)", fontWeight: 500 }}
                  >
                    — OR —
                  </div>

                  <FileUpload
                    onSelect={(selectedFile) => {
                      setFile(selectedFile);
                      setPgn("");
                    }}
                  />

                  <hr 
                    className="my-4" 
                    style={{ 
                      borderTop: "2px solid var(--text-muted)"
                    }} 
                  />

                  <h5>Analyse Opties</h5>

                  {/* ACCORDION */}
                  <div className="accordion mt-4" id="analysisAccordion">

                    {/* Duration */}
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#durationCollapse"
                          style={{ 
                            color: "var(--text-primary)",
                            paddingLeft: "0px",
                            paddingRight: "1.5rem"
                          }} 
                        >
                          Duration
                        </button>
                      </h2>
                      <div
                        id="durationCollapse"
                        className="accordion-collapse collapse show"
                      >
                        <div className="accordion-body">
                          <div className="row mb-3">
                            <div className="col">
                              <label style={{ color: "var(--text-secondary)" }}>Seconds per ply</label>
                              <input
                                type="number"
                                min={1}
                                max={59}
                                className="form-control"
                                value={secPerPly}
                                onChange={(e) =>
                                  setSecPerPly(Number(e.target.value))
                                }
                              />
                            </div>
                            <div className="col">
                              <label style={{ color: "var(--text-secondary)" }}>Analyse upto evaluation threshold</label>
                              <input
                                type="number" step="0.1" 
                                min={0}
                                max={10}
                                className="form-control mb-2"
                                value={analyseUpto}
                                onChange={(e) => setAnalyseUpto(Number(e.target.value))}
                              >
                              </input>
                            </div>
                          </div>

                          <label style={{ color: "var(--text-secondary)" }}>Ply start/stop</label>                             
                            <div className="row">
                              <div className="col-6">
                                <input
                                  type="number"
                                  min={1}
                                  max={plyStop}
                                  className="form-control mb-2"
                                  placeholder="Start"
                                  value={plyStart}
                                  onChange={(e) => setPlyStart(Number(e.target.value))}
                                />

                                <input
                                  type="number"
                                  className="form-control"
                                  placeholder="Stop"
                                  value={plyStop}
                                  onChange={(e) => setPlyStop(Number(e.target.value))}
                                />
                              </div>
                            </div>
                        </div>
                      </div>
                    </div>

                    {/* Filter */}
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#filterCollapse"
                          style={{ 
                            color: "var(--text-primary)",
                            paddingLeft: "0px",
                            paddingRight: "1.5rem"
                          }}                         >
                          Filter
                        </button>
                      </h2>
                      <div
                        id="filterCollapse"
                        className="accordion-collapse collapse"
                      >
                        <div className="accordion-body">
                          <label style={{ color: "var(--text-secondary)" }}>Ignore color</label>
                          <div>
                            <input
                              type="checkbox"
                              checked={ignoreColor}
                              onChange={() =>
                                setIgnoreColor(!ignoreColor)
                              }
                            />
                          </div>

                          <div className="mt-3">
                            <label style={{ color: "var(--text-secondary)" }}>Black / White</label>
                            <div className="row mt-2">
                              <div className="col">
                                <label className="text-secondary">White</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="White name"
                                  value={whitePlayer}
                                  onChange={(e) => setWhitePlayer(e.target.value)}
                                />
                              </div>

                              <div className="col">
                                <label className="text-secondary">Black</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="Black name"
                                  value={blackPlayer}
                                  onChange={(e) => setBlackPlayer(e.target.value)}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Reporting */}
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#reportingCollapse"
                          style={{ 
                            color: "var(--text-primary)",
                            paddingLeft: "0px",
                            paddingRight: "1.5rem"
                          }} 
                        >
                          Reporting
                        </button>
                      </h2>
                      <div
                        id="reportingCollapse"
                        className="accordion-collapse collapse"
                      >
                        <div className="accordion-body">
                          <label style={{ color: "var(--text-secondary)" }}>Missed move difference</label>
                          <input
                            type="number" step="0.1"
                            min={0}
                            max={10}
                            className="form-control mb-3"
                            value={missedMove}
                            onChange={(e) =>
                              setMissedMove(Number(e.target.value))
                            }
                          />

                          <label style={{ color: "var(--text-secondary)" }}>Aantal geanalyseerde varianten</label>
                          <input
                            type="number"
                            min={1}
                            max={10}
                            className="form-control"
                            value={multiVar}
                            onChange={(e) =>
                              setMultiVar(Number(e.target.value))
                            }
                          />
                        </div>
                      </div>
                    </div>

                    {/* Event */}
                    <div className="accordion-item" style={{ borderBottom: "none" }}>
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#eventCollapse"
                          style={{ 
                            color: "var(--text-primary)",
                            paddingLeft: "0px",
                            paddingRight: "1.5rem"
                          }} 
                        >
                          Event
                        </button>
                      </h2>
                      <div
                        id="eventCollapse"
                        className="accordion-collapse collapse"
                      >
                        <div className="accordion-body">
                          <label style={{ color: "var(--text-secondary)" }}>Event title</label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Event name"
                            value={eventTitle}
                            onChange={(e) =>
                              setEventTitle(e.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end mt-4">
                    <AnalyseButton
                      onClick={handleAnalyse}
                      loading={loading}
                      disabled={!pgn && !file}
                    />
                  </div>
                </div>
              </div>

              {/* Error */}
              <ErrorMessage message={error} />

              {/* Result */}
              {result && (
                <div
                  className="card"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <div className="card-body p-4">
                    <h5
                      className="card-title mb-3"
                      style={{ color: "var(--text-primary)" }}
                    >
                      Analysis result
                    </h5>

                    <ResultView result={result} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
