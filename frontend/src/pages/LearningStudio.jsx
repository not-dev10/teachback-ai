
import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  BookOpen,
  ArrowRight,
  Clock,
  Brain,
  X,
  ChevronRight,
  Layers,
} from "lucide-react";
import "./LearningStudio.css";

const initialWorkspaces = [
  {
    id: 1,
    concept: "Neural Networks",
    subject: "Artificial Intelligence",
    attempts: 3,
    score: 72,
    updated: "Today",
  },
  {
    id: 2,
    concept: "Database Normalization",
    subject: "DBMS",
    attempts: 2,
    score: 86,
    updated: "Yesterday",
  },
  {
    id: 3,
    concept: "Process Synchronization",
    subject: "Operating Systems",
    attempts: 1,
    score: 43,
    updated: "Aug 10",
  },
];

function getSavedWorkspaces() {
  try {
    const saved = localStorage.getItem("learningStudioWorkspaces");
    return saved ? JSON.parse(saved) : initialWorkspaces;
  } catch {
    return initialWorkspaces;
  }
}

export default function LearningStudio() {
  const [topic, setTopic] = useState("");
  const [workspaces, setWorkspaces] = useState(getSavedWorkspaces);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [matchingWorkspace, setMatchingWorkspace] = useState(null);
  const [showChoice, setShowChoice] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "learningStudioWorkspaces",
      JSON.stringify(workspaces)
    );
  }, [workspaces]);

  function searchTopic(e) {
    e.preventDefault();

    const trimmedTopic = topic.trim();

    if (!trimmedTopic) {
      setError("Please enter a concept to begin.");
      return;
    }

    setError("");

    const existing = workspaces.find(
      (workspace) =>
        workspace.concept.trim().toLowerCase() ===
        trimmedTopic.toLowerCase()
    );

    setMatchingWorkspace(existing || null);
    setShowChoice(true);
  }

  function createWorkspace() {
    const trimmedTopic = topic.trim();

    if (!trimmedTopic) return;

    const workspace = {
      id: Date.now(),
      concept: trimmedTopic,
      subject: "Personal Learning",
      attempts: 0,
      score: null,
      updated: "Just now",
    };

    setWorkspaces((prev) => [workspace, ...prev]);
    setSelectedWorkspace(workspace);
    setShowChoice(false);
    setTopic("");
    setMatchingWorkspace(null);
    setError("");
  }

  function continueWorkspace() {
    if (!matchingWorkspace) return;

    setSelectedWorkspace(matchingWorkspace);
    setShowChoice(false);
    setTopic("");
    setMatchingWorkspace(null);
  }

  function openWorkspace(workspace) {
    setSelectedWorkspace(workspace);
    setShowChoice(false);
  }

  function closeWorkspace() {
    setSelectedWorkspace(null);
  }

  function startExplanation() {
    alert(
      `Explanation interface for "${selectedWorkspace.concept}" will be connected next.`
    );
  }

  if (selectedWorkspace) {
    return (
      <div className="ls-page">
        <button
          type="button"
          className="ls-back"
          onClick={closeWorkspace}
        >
          ← Back to Learning Studio
        </button>

        <div className="ls-workspace-detail">
          <div className="ls-workspace-icon">
            <Brain size={27} />
          </div>

          <p className="ls-label">YOUR CONCEPT WORKSPACE</p>

          <h1>{selectedWorkspace.concept}</h1>

          <p className="ls-muted">
            A dedicated space to understand, explain, and master
            this concept through the Feynman Technique.
          </p>

          <div className="ls-workspace-stats">
            <div>
              <span>Explanation attempts</span>
              <strong>{selectedWorkspace.attempts}</strong>
            </div>

            <div>
              <span>Latest understanding</span>
              <strong>
                {selectedWorkspace.score == null
                  ? "Not evaluated"
                  : `${selectedWorkspace.score}%`}
              </strong>
            </div>
          </div>

          <div className="ls-start-card">
            <div className="ls-start-icon">
              <BookOpen size={22} />
            </div>

            <h3>Ready to explain?</h3>

            <p>
              Explain this concept in your own words as if you
              were teaching someone who has never learned it
              before.
            </p>

            <button
              type="button"
              className="ls-primary"
              onClick={startExplanation}
            >
              Start Explanation
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="ls-history-section">
            <h2>Explanation History</h2>

            {selectedWorkspace.attempts === 0 ? (
              <div className="ls-empty-history">
                <Layers size={24} />
                <h3>No attempts yet</h3>
                <p>
                  Your explanations and AI-generated reports
                  will appear here as you learn.
                </p>
              </div>
            ) : (
              <div className="ls-history-card">
                <p>
                  <strong>
                    {selectedWorkspace.attempts} previous attempts
                  </strong>
                </p>
                <span>
                  Detailed reports and attempt comparison will
                  be connected in the evaluation stage.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ls-page">
      <div className="ls-heading">
        <p className="ls-label">LEARN BY EXPLAINING</p>

        <h1>Learning Studio</h1>

        <p className="ls-muted">
          Explore concepts, explain what you understand, and
          discover what you need to improve.
        </p>
      </div>

      <form className="ls-search-form" onSubmit={searchTopic}>
        <Search size={20} />

        <input
          type="text"
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            setShowChoice(false);
            setError("");
          }}
          placeholder="What concept do you want to understand?"
        />

        <button type="submit">
          Explore
          <ArrowRight size={17} />
        </button>
      </form>

      {error && <p className="ls-error">{error}</p>}

      {showChoice && (
        <div className="ls-choice">
          <button
            type="button"
            className="ls-close"
            onClick={() => setShowChoice(false)}
            aria-label="Close"
          >
            <X size={18} />
          </button>

          {matchingWorkspace ? (
            <>
              <p className="ls-label">
                EXISTING WORKSPACE FOUND
              </p>

              <h3>{matchingWorkspace.concept}</h3>

              <p className="ls-muted">
                You already have a workspace for this concept.
                Continue your previous learning journey or create
                a separate workspace.
              </p>

              <div className="ls-choice-actions">
                <button
                  type="button"
                  className="ls-primary"
                  onClick={continueWorkspace}
                >
                  Continue Workspace
                  <ArrowRight size={17} />
                </button>

                <button
                  type="button"
                  className="ls-secondary"
                  onClick={createWorkspace}
                >
                  Create New Workspace
                  <Plus size={17} />
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="ls-label">NEW CONCEPT</p>

              <h3>{topic}</h3>

              <p className="ls-muted">
                No existing workspace was found for this exact
                concept. Create a workspace to begin exploring it.
              </p>

              <button
                type="button"
                className="ls-primary"
                onClick={createWorkspace}
              >
                Create Workspace
                <ArrowRight size={17} />
              </button>
            </>
          )}
        </div>
      )}

      <div className="ls-section-heading">
        <div>
          <p className="ls-label">YOUR LEARNING JOURNEY</p>
          <h2>My Workspaces</h2>
        </div>

        <span>{workspaces.length} workspaces</span>
      </div>

      {workspaces.length === 0 ? (
        <div className="ls-empty">
          <BookOpen size={30} />

          <h3>No workspaces yet</h3>

          <p>
            Search for a concept above to create your first
            learning workspace.
          </p>
        </div>
      ) : (
        <div className="ls-workspace-grid">
          {workspaces.map((workspace) => (
            <button
              type="button"
              className="ls-workspace-card"
              key={workspace.id}
              onClick={() => openWorkspace(workspace)}
            >
              <div className="ls-card-top">
                <div className="ls-card-icon">
                  <BookOpen size={21} />
                </div>

                <ChevronRight size={18} />
              </div>

              <span className="ls-card-subject">
                {workspace.subject}
              </span>

              <h3>{workspace.concept}</h3>

              <div className="ls-card-meta">
                <span>
                  <Clock size={14} />
                  {workspace.updated}
                </span>

                <span>{workspace.attempts} attempts</span>
              </div>

              <div className="ls-card-bottom">
                <span>Latest understanding</span>

                <strong>
                  {workspace.score == null
                    ? "Not evaluated"
                    : `${workspace.score}%`}
                </strong>
              </div>

              <div className="ls-card-progress">
                <div
                  style={{
                    width: `${workspace.score ?? 0}%`,
                  }}
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
