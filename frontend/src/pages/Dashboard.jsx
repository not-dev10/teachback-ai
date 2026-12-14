
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  BrainCircuit,
  BookOpen,
  BookMarked,
  CheckCircle2,
  Clock3,
  FileText,
  Lightbulb,
  Plus,
  RefreshCw,
  Route,
  Sparkles,
  Target,
} from "lucide-react";

import "./Dashboard.css";

/* --------------------------------
   DEMONSTRATION DATA
--------------------------------- */

export const knowledgeGaps = [
  {
    id: 1,
    concept: "Backpropagation",
    workspace: "Neural Networks",
    issue:
      "Difficulty explaining how errors are propagated backwards through a neural network.",
    attempt: "Assessment 3",
    priority: "High",
    status: "Unresolved",
  },
  {
    id: 2,
    concept: "Functional Dependencies",
    workspace: "Database Normalization",
    issue:
      "Needs improvement in identifying relationships between database attributes.",
    attempt: "Assessment 2",
    priority: "Medium",
    status: "Unresolved",
  },
  {
    id: 3,
    concept: "Process States",
    workspace: "Process Synchronization",
    issue:
      "Confusion between ready, waiting and running states.",
    attempt: "Assessment 1",
    priority: "High",
    status: "Unresolved",
  },
];

const learningRecommendations = [
  {
    id: 1,
    title: "Understand backpropagation",
    concept: "Backpropagation",
    workspace: "Neural Networks",
    reason:
      "Strengthen your understanding of how neural networks learn by adjusting their weights.",
    priority: "High",
    type: "Address knowledge gap",
  },
  {
    id: 2,
    title: "Revise functional dependencies",
    concept: "Functional Dependencies",
    workspace: "Database Normalization",
    reason:
      "Review attribute relationships before moving towards normalization.",
    priority: "Medium",
    type: "Revise concept",
  },
  {
    id: 3,
    title: "Study process states",
    concept: "Process States",
    workspace: "Process Synchronization",
    reason:
      "Understand the different states involved in a process lifecycle.",
    priority: "High",
    type: "Strengthen fundamentals",
  },
];

const workspaces = [
  "Neural Networks",
  "Database Normalization",
  "Process Synchronization",
];

/* --------------------------------
   REUSABLE COMPONENTS
--------------------------------- */

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="section-heading">
      <div>
        <span className="section-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      {Icon && (
        <div className="section-heading-icon">
          <Icon size={21} />
        </div>
      )}
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={23} />
      </div>

      <strong>{title}</strong>
      <p>{description}</p>

      {actionLabel && (
        <button className="text-action" onClick={onAction}>
          {actionLabel}
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}

function WorkspaceFilter({ value, onChange }) {
  return (
    <select
      className="workspace-filter"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Filter by workspace"
    >
      <option value="All Workspaces">All Workspaces</option>

      {workspaces.map((workspace) => (
        <option key={workspace} value={workspace}>
          {workspace}
        </option>
      ))}
    </select>
  );
}

/* --------------------------------
   CONTINUE LEARNING
--------------------------------- */

function ContinueLearning({ onNavigate }) {
  return (
    <section className="continue-card">
      <div className="continue-card-glow" />

      <div className="continue-card-content">
        <div className="continue-eyebrow">
          <span className="live-dot" />
          YOUR LEARNING WORKSPACE
        </div>

        <h2>
          Every great understanding
          <span> starts with a question.</span>
        </h2>

        <p>
          Pick up where you left off or explore a new concept.
          Your AI learning assistant will help you discover what
          you know and what you need to strengthen.
        </p>

        <div className="continue-actions">
          <button
            className="primary-button"
            onClick={() => onNavigate("Learning Studio")}
          >
            <Plus size={18} />
            Start learning
            <ArrowUpRight size={17} />
          </button>

          <span className="continue-note">
            <BrainCircuit size={16} />
            Powered by adaptive AI learning
          </span>
        </div>
      </div>

      <div className="continue-illustration">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />

        <div className="orbit-core">
          <BrainCircuit size={47} />
        </div>

        <div className="orbit-tag orbit-tag-one">
          <Lightbulb size={16} />
          Discover
        </div>

        <div className="orbit-tag orbit-tag-two">
          <Target size={16} />
          Understand
        </div>

        <div className="orbit-tag orbit-tag-three">
          <Sparkles size={16} />
          Improve
        </div>
      </div>
    </section>
  );
}

/* --------------------------------
   KNOWLEDGE SNAPSHOT
--------------------------------- */

function KnowledgeSnapshot({ onNavigate, onSelectInsight }) {
  const [selectedWorkspace, setSelectedWorkspace] =
    useState("All Workspaces");

  const filteredGaps = knowledgeGaps.filter(
    (gap) =>
      selectedWorkspace === "All Workspaces" ||
      gap.workspace === selectedWorkspace
  );

  return (
    <section className="dashboard-panel knowledge-panel">
      <SectionHeading
        eyebrow="AI UNDERSTANDING ANALYSIS"
        title="Knowledge snapshot"
        description="See what you understand and where you need support."
        icon={Brain}
      />

      <div className="snapshot-toolbar">
        <span>{filteredGaps.length} active knowledge gaps</span>

        <WorkspaceFilter
          value={selectedWorkspace}
          onChange={setSelectedWorkspace}
        />
      </div>

      {filteredGaps.length === 0 ? (
        <EmptyState
          icon={CheckCircle2}
          title="No active gaps in this workspace"
          description="Continue learning and complete an assessment to see your understanding here."
        />
      ) : (
        <div className="snapshot-list">
          {filteredGaps.map((gap) => (
            <div className="snapshot-item" key={gap.id}>
              <div className="snapshot-item-header">
                <div className="snapshot-concept">
                  <span className="snapshot-item-icon">
                    <Lightbulb size={18} />
                  </span>

                  <div>
                    <h3>{gap.concept}</h3>
                    <span className="snapshot-workspace">
                      <BookMarked size={13} />
                      {gap.workspace}
                    </span>
                  </div>
                </div>

                <span
                  className={`priority-label ${
                    gap.priority === "High"
                      ? "priority-high"
                      : "priority-medium"
                  }`}
                >
                  {gap.priority} priority
                </span>
              </div>

              <p className="snapshot-description">{gap.issue}</p>

              <div className="snapshot-item-footer">
                <span>
                  <Clock3 size={14} />
                  {gap.attempt}
                </span>

                <button
                  className="text-action"
                  onClick={() => {
                    onSelectInsight(gap);
                    onNavigate("Knowledge Gaps");
                  }}
                >
                  View details <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        className="view-all-button"
        onClick={() => onNavigate("Knowledge Gaps")}
      >
        View all knowledge gaps
        <ArrowRight size={16} />
      </button>
    </section>
  );
}

/* --------------------------------
   NEXT LEARNING STEPS
--------------------------------- */

function NextLearningSteps({ onNavigate, onSelectInsight }) {
  const [selectedWorkspace, setSelectedWorkspace] =
    useState("All Workspaces");

  const filteredSteps = learningRecommendations.filter(
    (step) =>
      selectedWorkspace === "All Workspaces" ||
      step.workspace === selectedWorkspace
  );

  return (
    <section className="dashboard-panel recommendations-panel">
      <SectionHeading
        eyebrow="PERSONALIZED LEARNING PATH"
        title="Your next steps"
        description="Recommendations based on your learning needs."
        icon={Route}
      />

      <div className="snapshot-toolbar">
        <span>
          {filteredSteps.length} recommended learning actions
        </span>

        <WorkspaceFilter
          value={selectedWorkspace}
          onChange={setSelectedWorkspace}
        />
      </div>

      {filteredSteps.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="Your personal roadmap is waiting"
          description="Complete an AI assessment to receive personalized learning recommendations."
        />
      ) : (
        <div className="snapshot-list">
          {filteredSteps.map((step) => (
            <div className="snapshot-item learning-step-item" key={step.id}>
              <div className="snapshot-item-header">
                <div className="snapshot-concept">
                  <span className="snapshot-item-icon">
                    <BookOpen size={18} />
                  </span>

                  <div>
                    <h3>{step.title}</h3>
                    <span className="snapshot-workspace">
                      <BookMarked size={13} />
                      {step.workspace}
                    </span>
                  </div>
                </div>

                <span
                  className={`priority-label ${
                    step.priority === "High"
                      ? "priority-high"
                      : "priority-medium"
                  }`}
                >
                  {step.priority} priority
                </span>
              </div>

              <p className="snapshot-description">{step.reason}</p>

              <div className="snapshot-item-footer">
                <span>{step.type}</span>

                <button
                  className="text-action"
                  onClick={() => {
                    onSelectInsight(step);
                    onNavigate("Learning Path");
                  }}
                >
                  View learning step <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        className="view-all-button"
        onClick={() => onNavigate("Learning Path")}
      >
        View full learning path
        <ArrowRight size={16} />
      </button>
    </section>
  );
}

/* --------------------------------
   LEARNING JOURNEY
--------------------------------- */

function LearningJourney() {
  const stages = [
    {
      number: "01",
      icon: Brain,
      title: "Assessment",
      description: "Explain what you already know.",
    },
    {
      number: "02",
      icon: Target,
      title: "AI diagnosis",
      description: "Discover gaps and misconceptions.",
    },
    {
      number: "03",
      icon: BookOpen,
      title: "Personalized learning",
      description: "Follow a learning path made for you.",
    },
    {
      number: "04",
      icon: RefreshCw,
      title: "Reassessment",
      description: "Check how much you have improved.",
    },
  ];

  return (
    <section className="journey-section">
      <SectionHeading
        eyebrow="HOW FEYNMAN STUDIO WORKS"
        title="Your learning journey"
        description="A cycle designed to build real understanding, not just memorization."
        icon={Route}
      />

      <div className="journey-grid">
        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div className="journey-step" key={stage.number}>
              <div className="journey-step-top">
                <span className="journey-number">{stage.number}</span>
                <div className="journey-icon">
                  <Icon size={21} />
                </div>
              </div>

              <h3>{stage.title}</h3>
              <p>{stage.description}</p>

              {index !== stages.length - 1 && (
                <ArrowRight className="journey-arrow" size={18} />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* --------------------------------
   RECENT ACTIVITY
--------------------------------- */

function RecentActivity({ onNavigate }) {
  return (
    <section className="dashboard-panel recent-activity-panel">
      <div className="recent-heading-row">
        <SectionHeading
          eyebrow="YOUR WORKSPACE HISTORY"
          title="Recent activity"
          description="Your latest learning sessions and assessment reports."
          icon={Clock3}
        />

        <button
          className="view-all-button"
          onClick={() => onNavigate("Session Reports")}
        >
          View all
          <ArrowRight size={16} />
        </button>
      </div>

      <EmptyState
        icon={FileText}
        title="No learning sessions yet"
        description="Your completed assessments, uploaded notes, explanations and AI reports will be collected here."
        actionLabel="Start your first session"
        onAction={() => onNavigate("Learning Studio")}
      />
    </section>
  );
}

/* --------------------------------
   LEARNING REMINDER
--------------------------------- */

function LearningReminder({ onNavigate }) {
  return (
    <section className="learning-reminder">
      <div className="reminder-glow" />

      <div className="reminder-icon">
        <Sparkles size={23} />
      </div>

      <span className="section-eyebrow">THE FEYNMAN PRINCIPLE</span>

      <h2>
        Don't just memorize.
        <span> Understand deeply.</span>
      </h2>

      <p>
        If you can explain an idea in simple words, connect it
        to what you already know, and answer questions about it,
        you're building genuine understanding.
      </p>

      <button
        className="reminder-button"
        onClick={() => onNavigate("Learning Studio")}
      >
        Practice the Feynman Technique
        <ArrowRight size={17} />
      </button>
    </section>
  );
}

/* --------------------------------
   DASHBOARD PAGE
--------------------------------- */

export default function Dashboard({ onNavigate, onSelectInsight }) {
  return (
    <div className="dashboard-page">
      <section className="welcome-section">
        <div>
          <span className="welcome-eyebrow">
            <span className="live-dot" />
            YOUR PERSONAL LEARNING SPACE
          </span>

          <h1>
            Welcome back, Student
            <span className="welcome-sparkle">✦</span>
          </h1>

          <p>
            Learn smarter. Discover your gaps. Build real
            understanding.
          </p>
        </div>

        <button
          className="welcome-button"
          onClick={() => onNavigate("Learning Studio")}
        >
          <Plus size={19} />
          Start learning
        </button>
      </section>

      <ContinueLearning onNavigate={onNavigate} />

      <div className="dashboard-middle-grid">
        <KnowledgeSnapshot
          onNavigate={onNavigate}
          onSelectInsight={onSelectInsight}
        />

        <NextLearningSteps
          onNavigate={onNavigate}
          onSelectInsight={onSelectInsight}
        />
      </div>

      <LearningJourney />

      <RecentActivity onNavigate={onNavigate} />

      <LearningReminder onNavigate={onNavigate} />

      <footer className="dashboard-footer">
        <span>FEYNMAN STUDIO</span>
        <span>Learn it. Explain it. Understand it.</span>
      </footer>
    </div>
  );
}
