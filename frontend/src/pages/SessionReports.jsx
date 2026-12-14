
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  FileText,
  Search,
  Target,
  TrendingUp,
} from "lucide-react";

import "./SessionReports.css";

const workspaces = [
  {
    id: 1,
    concept: "Neural Networks",
    subject: "Artificial Intelligence",
    sessions: [
      {
        id: 103,
        attempt: "Attempt 3",
        date: "Today",
        duration: "18 min",
        score: 82,
        previousScore: 68,
        understood: [
          "Neural network architecture",
          "Role of different layers",
          "Forward propagation",
        ],
        focus: [
          "Gradient descent",
          "Chain rule in backpropagation",
        ],
        nextStep:
          "Revise gradient descent and understand how backpropagation updates network weights.",
      },
      {
        id: 102,
        attempt: "Attempt 2",
        date: "Yesterday",
        duration: "15 min",
        score: 68,
        previousScore: 52,
        understood: [
          "Basic neural network structure",
          "Neurons, weights and biases",
        ],
        focus: [
          "Activation functions",
          "Loss calculation",
          "Backpropagation",
        ],
        nextStep:
          "Understand how a network calculates prediction error before updating its weights.",
      },
      {
        id: 101,
        attempt: "Attempt 1",
        date: "10 Dec 2026",
        duration: "12 min",
        score: 52,
        previousScore: null,
        understood: [
          "Purpose of neural networks",
          "Some real-world applications",
        ],
        focus: [
          "Network architecture",
          "Weights and biases",
          "How a network learns",
        ],
        nextStep:
          "Start with the basic structure of a neural network and understand how its neurons are connected.",
      },
    ],
  },
  {
    id: 2,
    concept: "Database Normalization",
    subject: "Database Management Systems",
    sessions: [
      {
        id: 201,
        attempt: "Attempt 2",
        date: "Yesterday",
        duration: "16 min",
        score: 76,
        previousScore: 59,
        understood: [
          "Purpose of normalization",
          "Insertion, deletion and update anomalies",
          "Reducing data redundancy",
        ],
        focus: [
          "Candidate keys",
          "Difference between 2NF and 3NF",
        ],
        nextStep:
          "Practise identifying candidate keys and solve examples involving 2NF and 3NF.",
      },
      {
        id: 200,
        attempt: "Attempt 1",
        date: "08 Dec 2026",
        duration: "13 min",
        score: 59,
        previousScore: null,
        understood: [
          "Purpose of database normalization",
          "Basic idea of data redundancy",
        ],
        focus: [
          "Functional dependencies",
          "Partial dependencies",
          "Normal forms",
        ],
        nextStep:
          "Revise functional dependencies and understand the rules of 1NF, 2NF and 3NF.",
      },
    ],
  },
  {
    id: 3,
    concept: "Process Synchronization",
    subject: "Operating Systems",
    sessions: [
      {
        id: 301,
        attempt: "Attempt 1",
        date: "08 Dec 2026",
        duration: "14 min",
        score: 64,
        previousScore: null,
        understood: [
          "Why process synchronization is needed",
          "Shared resources",
        ],
        focus: [
          "Critical section problem",
          "Mutex locks",
          "Semaphores",
        ],
        nextStep:
          "Study the critical section problem and understand how mutex locks and semaphores work.",
      },
    ],
  },
];

function getScoreLabel(score) {
  if (score >= 80) return "Strong understanding";
  if (score >= 60) return "Developing understanding";
  return "Needs more practice";
}

function SessionReports({ onNavigate }) {
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState(1);
  const [selectedSessionId, setSelectedSessionId] = useState(103);
  const [search, setSearch] = useState("");

  const filteredWorkspaces = useMemo(
    () =>
      workspaces.filter(
        (workspace) =>
          workspace.concept.toLowerCase().includes(search.toLowerCase()) ||
          workspace.subject.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const selectedWorkspace = workspaces.find(
    (workspace) => workspace.id === selectedWorkspaceId
  );

  const selectedSession = selectedWorkspace?.sessions.find(
    (session) => session.id === selectedSessionId
  );

  const selectWorkspace = (workspace) => {
    setSelectedWorkspaceId(workspace.id);
    setSelectedSessionId(workspace.sessions[0].id);
  };

  return (
    <div className="simple-reports-page">
      {/* HEADER */}
      <div className="simple-reports-header">
        <div>
          <span className="simple-reports-eyebrow">YOUR LEARNING JOURNEY</span>
          <h1>Session Reports</h1>
          <p>
            See what you've learned, what needs improvement, and what to focus
            on next.
          </p>
        </div>
        <div className="simple-reports-header-icon">
          <FileText size={23} />
        </div>
      </div>

      <div className="simple-reports-layout">
        {/* CONCEPT LIST */}
        <aside className="simple-workspaces">
          <div className="simple-workspaces-heading">
            <div>
              <h3>Your concepts</h3>
              <p>Select a concept to see its progress.</p>
            </div>
          </div>

          <div className="simple-workspace-search">
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search concepts..."
            />
          </div>

          <div className="simple-workspace-list">
            {filteredWorkspaces.map((workspace) => (
              <button
                type="button"
                key={workspace.id}
                className={`simple-workspace-item ${
                  selectedWorkspaceId === workspace.id ? "active" : ""
                }`}
                onClick={() => selectWorkspace(workspace)}
              >
                <div className="simple-workspace-icon">
                  <BookOpen size={17} />
                </div>
                <div className="simple-workspace-info">
                  <strong>{workspace.concept}</strong>
                  <span>
                    {workspace.sessions.length}{" "}
                    {workspace.sessions.length === 1 ? "session" : "sessions"}
                  </span>
                </div>
                <ArrowRight size={15} />
              </button>
            ))}

            {filteredWorkspaces.length === 0 && (
              <p className="simple-no-results">No concepts found.</p>
            )}
          </div>
        </aside>

        {/* REPORT CONTENT */}
        <main className="simple-report-content">
          {selectedWorkspace && selectedSession && (
            <>
              <div className="simple-concept-heading">
                <div>
                  <span className="simple-subject">
                    {selectedWorkspace.subject}
                  </span>
                  <h2>{selectedWorkspace.concept}</h2>
                  <p>Your progress and learning recommendations.</p>
                </div>
              </div>

              {/* PROGRESS */}
              <section className="simple-progress-card">
                <div className="simple-progress-main">
                  <div>
                    <span className="simple-section-label">
                      CURRENT UNDERSTANDING
                    </span>
                    <div className="simple-score">
                      {selectedSession.score}
                      <span>%</span>
                    </div>
                    <p>{getScoreLabel(selectedSession.score)}</p>
                  </div>

                  <div className="simple-progress-icon">
                    <TrendingUp size={25} />
                  </div>
                </div>

                <div className="simple-progress-track">
                  <div
                    style={{ width: `${selectedSession.score}%` }}
                  />
                </div>

                <div className="simple-progress-footer">
                  <span>
                    <Clock3 size={14} />
                    {selectedSession.date} · {selectedSession.duration}
                  </span>

                  {selectedSession.previousScore !== null && (
                    <span className="simple-score-change">
                      <ArrowUpRight size={15} />
                      {selectedSession.score - selectedSession.previousScore}{" "}
                      points since last attempt
                    </span>
                  )}

                  {selectedSession.previousScore === null && (
                    <span>Initial assessment</span>
                  )}
                </div>
              </section>

              {/* SESSION HISTORY */}
              <section className="simple-history-section">
                <div className="simple-section-heading">
                  <div>
                    <h3>Your attempts</h3>
                    <p>Choose an attempt to see its report.</p>
                  </div>
                  <span>{selectedWorkspace.sessions.length} total</span>
                </div>

                <div className="simple-history-list">
                  {selectedWorkspace.sessions.map((session) => (
                    <button
                      type="button"
                      key={session.id}
                      className={`simple-history-item ${
                        selectedSessionId === session.id ? "active" : ""
                      }`}
                      onClick={() => setSelectedSessionId(session.id)}
                    >
                      <div>
                        <strong>{session.attempt}</strong>
                        <span>{session.date}</span>
                      </div>
                      <div className="simple-history-score">
                        {session.score}%
                        {selectedSessionId === session.id && (
                          <CheckCircle2 size={15} />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* WHAT YOU KNOW */}
              <section className="simple-learning-section">
                <div className="simple-section-heading">
                  <div>
                    <h3>What you understood</h3>
                    <p>Topics you explained correctly in this attempt.</p>
                  </div>
                  <div className="simple-status-icon success">
                    <CheckCircle2 size={18} />
                  </div>
                </div>

                <div className="simple-topic-list">
                  {selectedSession.understood.map((topic, index) => (
                    <div className="simple-topic-item" key={index}>
                      <CheckCircle2 size={16} />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* WHAT TO IMPROVE */}
              <section className="simple-learning-section">
                <div className="simple-section-heading">
                  <div>
                    <h3>What needs attention</h3>
                    <p>These are the areas you should revise next.</p>
                  </div>
                  <div className="simple-status-icon focus">
                    <Target size={18} />
                  </div>
                </div>

                <div className="simple-topic-list focus-list">
                  {selectedSession.focus.map((topic, index) => (
                    <div className="simple-topic-item" key={index}>
                      <span className="simple-topic-number">{index + 1}</span>
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* NEXT ACTION */}
              <section className="simple-next-step">
                <div className="simple-next-step-heading">
                  <div className="simple-next-step-icon">
                    <Target size={19} />
                  </div>
                  <div>
                    <span>YOUR NEXT STEP</span>
                    <h3>What should you do now?</h3>
                  </div>
                </div>

                <p>{selectedSession.nextStep}</p>

                <button
                  type="button"
                  onClick={() => onNavigate?.("Learning Path")}
                >
                  View learning path
                  <ArrowRight size={16} />
                </button>
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default SessionReports;
