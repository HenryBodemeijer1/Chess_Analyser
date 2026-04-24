import { useEffect } from "react";
import { useMessages } from "../context/useMessages";
import PageHero from "../components/layout/PageHero";



export default function MessagesView() {
  const { messages, markAllAsRead } = useMessages();

  useEffect(() => {
    markAllAsRead();
  }, [markAllAsRead]);

  return (
    <>
      <PageHero
        title="Messages"
        breadcrumbs={[
          { label: "Home" },
          { label: "Messages" },
        ]}
      />

      <main
        className="mb-3"
        style={{
          backgroundColor: "var(--bg-main)",
          minHeight: "60vh",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">

              <div
                className="card"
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
                    Your messages
                  </h5>

                  {messages.length === 0 ? (
                    <div
                      className="text-center py-5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      No messages yet.
                    </div>
                  ) : (
                    messages.map((message) => (
                      <div
                        key={message.id}
                        className="mb-3 p-3 rounded"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          border: "1px solid var(--border-subtle)",
                          borderLeft: `4px solid ${
                            message.type === "success"
                              ? "green"
                              : message.type === "error"
                              ? "red"
                              : "blue"
                          }`,
                        }}
                      >
                        <div style={{ color: "var(--text-primary)" }}>
                          {message.type === "success" && "✅ "}
                          {message.type === "error" && "❌ "}
                          {message.type === "info" && "ℹ️ "}
                          {message.text}
                        </div>

                        <small style={{ color: "var(--text-muted)" }}>
                          {new Date(message.createdAt).toLocaleString()}
                        </small>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}