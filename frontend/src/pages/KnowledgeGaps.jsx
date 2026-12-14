
import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Filter,
  Search,
  Target,
  TrendingUp,
  X,
  BookOpen,
  Sparkles,
} from "lucide-react";

import { knowledgeGaps } from "./Dashboard";
import "./KnowledgeGaps.css";

function getPriorityClass(priority) {
  return String(priority || "Medium").toLowerCase();
}

function KnowledgeGaps({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedGap, setSelectedGap] = useState(null);

  const gaps = useMemo(() => {
    const source = Array.isArray(knowledgeGaps) ? knowledgeGaps : [];

    return source.map((gap, index) => {
      const concept = gap.concept || gap.topic || "Untitled concept";

      return {
        ...gap,
        id: gap.id ?? index + 1,
        concept,
        subject: gap.subject || "General",
        assessment: gap.assessment ?? gap.assessments ?? 0,
        priority: gap.priority || "Medium",
        description:
          gap.description ||
          `Your recent assessment indicates that ${concept} needs more attention.`,
        reason:
          gap.reason ||
          "Your explanation suggests that some parts of this concept are not fully clear yet.",
        recommendation:
          gap.recommendation ||
          `Review the fundamentals of ${concept} and try explaining it again in your own words.`,
      };
    });
  }, []);

  const filteredGaps = useMemo(() => {
    return gaps.filter((gap) => {
      const query = searchQuery.toLowerCase();

      const matchesSearch =
        gap.concept.toLowerCase().includes(query) ||
        gap.subject.toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === "All" ||
        getPriorityClass(gap.priority) === activeFilter.toLowerCase();

      return matchesSearch && matchesFilter;
    });
  }, [gaps, searchQuery, activeFilter]);

  const highPriority = gaps.filter(
    (gap) => getPriorityClass(gap.priority) === "high"
  ).length;

  const mediumPriority = gaps.filter(
    (gap) => getPriorityClass(gap.priority) === "medium"
  ).length;

  const handleContinueLearning = () => {
    setSelectedGap(null);
    onNavigate?.("Learning Studio");
  };

  return (
    <div className="knowledge-gaps-page">
      <div className="kg-page-heading">
        <div>
          <div className="kg-eyebrow">
            <span className="kg-eyebrow-dot" />
            YOUR LEARNING INSIGHTS
          </div>

          <h1>Knowledge Gaps</h1>

          <p>
            Understand what you haven't mastered yet and focus on the concepts
            that need your attention.
          </p>
        </div>

        <div className="kg-heading-icon">
          <Brain size={43} strokeWidth={1.25} />
        </div>
      </div>

      <div className="kg-overview-grid">
        <div className="kg-overview-card">
          <div className="kg-overview-top">
            <span className="kg-overview-icon">
              <Target size={19} />
            </span>
            <span className="kg-overview-label">Total knowledge gaps</span>
          </div>
          <div className="kg-overview-value">{gaps.length}</div>
          <div className="kg-overview-foot">
            Concepts identified from your assessments
          </div>
        </div>

        <div className="kg-overview-card">
          <div className="kg-overview-top">
            <span className="kg-overview-icon kg-icon-red">
              <AlertCircle size={19} />
            </span>
            <span className="kg-overview-label">High priority</span>
          </div>
          <div className="kg-overview-value">{highPriority}</div>
          <div className="kg-overview-foot">
            Concepts that need immediate attention
          </div>
        </div>

        <div className="kg-overview-card">
          <div className="kg-overview-top">
            <span className="kg-overview-icon kg-icon-yellow">
              <Clock3 size={19} />
            </span>
            <span className="kg-overview-label">Medium priority</span>
          </div>
          <div className="kg-overview-value">{mediumPriority}</div>
          <div className="kg-overview-foot">
            Concepts to revise and strengthen
          </div>
        </div>
      </div>

      <div className="kg-content-heading">
        <div>
          <h2>Areas that need attention</h2>
          <p>
            These concepts were identified through your explanation sessions.
          </p>
        </div>

        <span className="kg-results-count">
          {filteredGaps.length}{" "}
          {filteredGaps.length === 1 ? "result" : "results"}
        </span>
      </div>

      <div className="kg-toolbar">
        <div className="kg-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search concepts or subjects..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />

          {searchQuery && (
            <button
              className="kg-clear-search"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="kg-filter-wrap">
          <Filter size={16} />
          <select
            value={activeFilter}
            onChange={(event) => setActiveFilter(event.target.value)}
          >
            <option value="All">All priorities</option>
            <option value="High">High priority</option>
            <option value="Medium">Medium priority</option>
            <option value="Low">Low priority</option>
          </select>
          <ChevronDown size={15} className="kg-filter-chevron" />
        </div>
      </div>

      {filteredGaps.length > 0 ? (
        <div className="kg-gap-list">
          {filteredGaps.map((gap) => (
            <article className="kg-gap-card" key={gap.id}>
              <div className="kg-gap-card-main">
                <div className="kg-gap-icon">
                  <Brain size={21} />
                </div>

                <div className="kg-gap-info">
                  <div className="kg-gap-meta">
                    <span className="kg-subject">{gap.subject}</span>
                    <span
                      className={`kg-priority ${getPriorityClass(gap.priority)}`}
                    >
                      <span />
                      {gap.priority} priority
                    </span>
                  </div>

                  <h3>{gap.concept}</h3>
                  <p>{gap.description}</p>

                  <div className="kg-gap-bottom">
                    <span>
                      <BookOpen size={14} />
                      Assessment {gap.assessment}
                    </span>

                    <button onClick={() => setSelectedGap(gap)}>
                      View details <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </div>

              <button
                className="kg-card-action"
                onClick={handleContinueLearning}
                title="Continue learning"
              >
                <ArrowRight size={19} />
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="kg-empty-state">
          <div className="kg-empty-icon">
            <CheckCircle2 size={25} />
          </div>

          <h3>No knowledge gaps found</h3>

          <p>
            {searchQuery || activeFilter !== "All"
              ? "Try changing your search or priority filter."
              : "Your learning insights will appear here after assessments."}
          </p>

          {(searchQuery || activeFilter !== "All") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveFilter("All");
              }}
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      <div className="kg-insight-banner">
        <div className="kg-insight-icon">
          <Sparkles size={20} />
        </div>

        <div className="kg-insight-text">
          <h3>Turn your weak areas into strengths</h3>
          <p>
            Focused practice on the right concepts can help improve your
            understanding. Revisit a concept, explain it again, and track your
            progress.
          </p>
        </div>

        <button onClick={() => onNavigate?.("Learning Studio")}>
          Go to Learning Studio <ArrowRight size={16} />
        </button>
      </div>

      {selectedGap && (
        <div
          className="kg-modal-backdrop"
          onClick={() => setSelectedGap(null)}
        >
          <div
            className="kg-detail-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="kg-modal-header">
              <div>
                <span className="kg-modal-eyebrow">
                  KNOWLEDGE GAP DETAILS
                </span>
                <h2>{selectedGap.concept}</h2>
                <span className="kg-modal-subject">
                  {selectedGap.subject}
                </span>
              </div>

              <button
                className="kg-modal-close"
                onClick={() => setSelectedGap(null)}
                aria-label="Close details"
              >
                <X size={19} />
              </button>
            </div>

            <div className="kg-modal-priority-row">
              <span
                className={`kg-priority ${getPriorityClass(selectedGap.priority)}`}
              >
                <span />
                {selectedGap.priority} priority
              </span>

              <span className="kg-modal-assessment">
                Assessment {selectedGap.assessment}
              </span>
            </div>

            <div className="kg-detail-section">
              <div className="kg-detail-section-title">
                <AlertCircle size={17} />
                What needs improvement?
              </div>
              <p>{selectedGap.reason}</p>
            </div>

            <div className="kg-detail-section kg-recommendation">
              <div className="kg-detail-section-title">
                <TrendingUp size={17} />
                Recommended next step
              </div>
              <p>{selectedGap.recommendation}</p>
            </div>

            <button
              className="kg-modal-primary"
              onClick={handleContinueLearning}
            >
              Work on this concept <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default KnowledgeGaps;
