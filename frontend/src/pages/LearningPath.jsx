
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Flag,
  LockKeyhole,
  Play,
  Route,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import "./LearningPath.css";

const initialLearningPath = [
  {
    id: 1,
    title: "Understand the fundamentals",
    concept: "Neural Network Basics",
    subject: "Artificial Intelligence",
    description:
      "Build a clear understanding of neurons, layers, weights and how information moves through a neural network.",
    duration: "20 min",
    priority: "High",
    status: "completed",
    type: "Prerequisite",
  },
  {
    id: 2,
    title: "Strengthen the learning process",
    concept: "Gradient Descent",
    subject: "Artificial Intelligence",
    description:
      "Understand how a neural network adjusts its weights to reduce prediction errors.",
    duration: "25 min",
    priority: "High",
    status: "current",
    type: "Recommended concept",
  },
  {
    id: 3,
    title: "Address your knowledge gap",
    concept: "Backpropagation",
    subject: "Artificial Intelligence",
    description:
      "Learn how errors are calculated and propagated backwards through the network.",
    duration: "30 min",
    priority: "High",
    status: "upcoming",
    type: "Knowledge gap",
  },
  {
    id: 4,
    title: "Apply your understanding",
    concept: "Neural Network Training",
    subject: "Artificial Intelligence",
    description:
      "Connect forward propagation, loss calculation and backpropagation to understand the complete training process.",
    duration: "25 min",
    priority: "Medium",
    status: "upcoming",
    type: "Application",
  },
];

function LearningPath({ onNavigate }) {
  const [steps, setSteps] = useState(initialLearningPath);
  const [activeFilter, setActiveFilter] = useState("All");

  const completedCount = steps.filter(
    (step) => step.status === "completed"
  ).length;

  const progress = Math.round(
    (completedCount / steps.length) * 100
  );

  const filteredSteps = useMemo(() => {
    if (activeFilter === "All") return steps;

    return steps.filter((step) => step.type === activeFilter);
  }, [steps, activeFilter]);

  const startStep = (step) => {
    setSteps((previous) =>
      previous.map((item) => {
        if (item.id === step.id) {
          return { ...item, status: "current" };
        }

        return item;
      })
    );

    onNavigate?.("Learning Studio");
  };

  return (
    <div className="learning-path-page">
      <div className="lp-heading">
        <div>
          <div className="lp-eyebrow">
            <span />
            YOUR PERSONALIZED ROADMAP
          </div>

          <h1>Your Learning Path</h1>

          <p>
            A structured learning journey based on your understanding,
            knowledge gaps and prerequisite concepts.
          </p>
        </div>

        <div className="lp-heading-art">
          <Route size={43} strokeWidth={1.3} />
          <Sparkles size={17} />
        </div>
      </div>

      <div className="lp-overview-grid">
        <div className="lp-overview-card">
          <div className="lp-overview-icon">
            <Target size={19} />
          </div>
          <span className="lp-overview-label">Total learning steps</span>
          <strong>{steps.length}</strong>
          <p>Steps in your current roadmap</p>
        </div>

        <div className="lp-overview-card">
          <div className="lp-overview-icon lp-completed-icon">
            <CheckCircle2 size={19} />
          </div>
          <span className="lp-overview-label">Completed steps</span>
          <strong>{completedCount}</strong>
          <p>Concepts you have already covered</p>
        </div>

        <div className="lp-overview-card">
          <div className="lp-overview-icon lp-time-icon">
            <Clock3 size={19} />
          </div>
          <span className="lp-overview-label">Estimated time</span>
          <strong>1 hr 40 min</strong>
          <p>Estimated time for this roadmap</p>
        </div>
      </div>

      <section className="lp-progress-card">
        <div className="lp-progress-top">
          <div>
            <span className="lp-section-eyebrow">OVERALL PROGRESS</span>
            <h2>Neural Networks</h2>
            <p>Your learning journey for this concept workspace.</p>
          </div>

          <div className="lp-progress-number">
            <strong>{progress}%</strong>
            <span>Completed</span>
          </div>
        </div>

        <div className="lp-progress-track">
          <div
            className="lp-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="lp-progress-bottom">
          <span>{completedCount} of {steps.length} steps completed</span>
          <span>{steps.length - completedCount} steps remaining</span>
        </div>
      </section>

      <div className="lp-content-heading">
        <div>
          <h2>Your recommended roadmap</h2>
          <p>
            Follow the steps in order to build understanding from the
            fundamentals.
          </p>
        </div>

        <div className="lp-filter">
          <ChevronDown size={15} />
          <select
            value={activeFilter}
            onChange={(event) => setActiveFilter(event.target.value)}
          >
            <option value="All">All steps</option>
            <option value="Prerequisite">Prerequisites</option>
            <option value="Recommended concept">Recommended concepts</option>
            <option value="Knowledge gap">Knowledge gaps</option>
            <option value="Application">Applications</option>
          </select>
        </div>
      </div>

      <div className="lp-roadmap">
        {filteredSteps.length > 0 ? (
          filteredSteps.map((step, index) => (
            <article
              className={`lp-step-card ${step.status}`}
              key={step.id}
            >
              <div className="lp-step-marker">
                <div className="lp-step-number">
                  {step.status === "completed" ? (
                    <CheckCircle2 size={20} />
                  ) : step.status === "upcoming" ? (
                    <LockKeyhole size={17} />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>
                {index !== filteredSteps.length - 1 && (
                  <div className="lp-step-line" />
                )}
              </div>

              <div className="lp-step-content">
                <div className="lp-step-top">
                  <div className="lp-step-labels">
                    <span className="lp-step-type">{step.type}</span>
                    <span className={`lp-step-status ${step.status}`}>
                      {step.status === "completed"
                        ? "Completed"
                        : step.status === "current"
                          ? "Continue learning"
                          : "Upcoming"}
                    </span>
                  </div>

                  <span className={`lp-priority ${step.priority.toLowerCase()}`}>
                    {step.priority} priority
                  </span>
                </div>

                <h3>{step.concept}</h3>
                <h4>{step.title}</h4>
                <p>{step.description}</p>

                <div className="lp-step-footer">
                  <div className="lp-step-meta">
                    <span>
                      <BookOpen size={14} />
                      {step.subject}
                    </span>
                    <span>
                      <Clock3 size={14} />
                      {step.duration}
                    </span>
                  </div>

                  {step.status === "completed" ? (
                    <span className="lp-completed-label">
                      <CheckCircle2 size={15} />
                      Completed
                    </span>
                  ) : (
                    <button
                      className="lp-step-button"
                      onClick={() => startStep(step)}
                    >
                      {step.status === "current" ? (
                        <>
                          Continue <ArrowRight size={15} />
                        </>
                      ) : (
                        <>
                          Start step <Play size={14} />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="lp-empty-state">
            <BookOpen size={26} />
            <h3>No steps in this category</h3>
            <p>Try selecting another roadmap category.</p>
          </div>
        )}
      </div>

      <section className="lp-insight-banner">
        <div className="lp-insight-icon">
          <Brain size={22} />
        </div>

        <div>
          <h3>Why this learning path?</h3>
          <p>
            Your roadmap prioritizes prerequisite knowledge before addressing
            Backpropagation, a concept identified as a high-priority knowledge
            gap in your assessment.
          </p>
        </div>

        <TrendingUp size={22} className="lp-insight-trend" />
      </section>

      <div className="lp-footer">
        <span>
          <Sparkles size={14} />
          Your roadmap can adapt as your understanding improves.
        </span>

        <button onClick={() => onNavigate?.("Knowledge Gaps")}>
          View knowledge gaps <ArrowUpRight size={15} />
        </button>
      </div>
    </div>
  );
}

export default LearningPath;
