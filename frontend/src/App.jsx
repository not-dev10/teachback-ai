
import { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  History,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  ArrowRight,
  Brain,
  BrainCircuit,
  Sparkles,
  Route,
  AlertCircle,
} from "lucide-react";

import "./App.css";

import Dashboard from "./pages/Dashboard";
import LearningStudio from "./pages/LearningStudio";
import KnowledgeGaps from "./pages/KnowledgeGaps";
import LearningPath from "./pages/LearningPath";
import SessionReports from "./pages/SessionReports";
/* --------------------------------
   DEMONSTRATION DATA
--------------------------------- */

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

/* --------------------------------
   SIDEBAR NAVIGATION
--------------------------------- */

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Dashboard", icon: LayoutDashboard },
      { label: "Learning Studio", icon: BookOpen },
      { label: "Knowledge Gaps", icon: Brain },
      { label: "Learning Path", icon: Route },
      { label: "Session Reports", icon: History },
    ],
  },
  {
    title: "PREFERENCES",
    items: [{ label: "Settings", icon: Settings }],
  },
];

/* --------------------------------
   SIDEBAR
--------------------------------- */

function Sidebar({ activePage, setActivePage, open, setOpen }) {
  return (
    <>
      {open && (
        <div
          className="sidebar-overlay"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-icon">
              <BrainCircuit size={23} />
            </div>

            <div className="brand-name">
              <strong>Feynman</strong>
              <span>STUDIO</span>
            </div>
          </div>

          <button
            className="close-sidebar"
            onClick={() => setOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">S</div>

          <div className="profile-details">
            <strong>Student</strong>
            <span>Personal learning space</span>
          </div>
        </div>

        <nav className="sidebar-navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.title}>
              <p className="nav-label">{group.title}</p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.label}
                    className={`nav-item ${
                      activePage === item.label ? "active" : ""
                    }`}
                    onClick={() => {
                      setActivePage(item.label);
                      setOpen(false);
                    }}
                  >
                    <Icon size={19} />
                    <span>{item.label}</span>

                    {activePage === item.label && (
                      <span className="active-dot" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon">
              <Sparkles size={18} />
            </div>

            <strong>Learn by explaining</strong>

            <p>
              The best way to understand something is to teach it
              in your own words.
            </p>

            <button
              onClick={() => {
                setActivePage("Learning Studio");
                setOpen(false);
              }}
            >
              Start learning <ArrowRight size={15} />
            </button>
          </div>

          <div className="sidebar-footer">
            <span>FEYNMAN STUDIO</span>
            <span>Build real understanding.</span>
          </div>
        </div>
      </aside>
    </>
  );
}

/* --------------------------------
   TOP HEADER
--------------------------------- */

function Header({ setOpen, activePage }) {
  const [searchValue, setSearchValue] = useState("");

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="menu-button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={23} />
        </button>

        <div className="breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-divider">/</span>
          <strong>{activePage}</strong>
        </div>
      </div>

      <div className="topbar-right">
        <div className="top-search">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search anything..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />

          <span className="search-shortcut">⌘ K</span>
        </div>

        <button
          className="notification-button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={20} />
        </button>

        <button className="top-avatar" title="Student profile">
          S
        </button>
      </div>
    </header>
  );
}

/* --------------------------------
   PAGE DETAILS
--------------------------------- */

const pageDetails = {
  "Learning Path": {
    icon: Route,
    eyebrow: "PERSONALIZED LEARNING",
    title: "Your learning path",
    description:
      "Follow a learning roadmap created from your assessment results. Your learning path organizes weak topics, prerequisite concepts and recommended activities.",
    action: "Assess my understanding",
    destination: "Learning Studio",
  },

  "Session Reports": {
    icon: History,
    eyebrow: "YOUR LEARNING HISTORY",
    title: "Session reports",
    description:
      "Review your previous concept workspaces, explanation attempts and AI assessment reports. Each concept will have its own history.",
    action: "Start a new session",
    destination: "Learning Studio",
  },

  Settings: {
    icon: Settings,
    eyebrow: "PREFERENCES",
    title: "Settings",
    description:
      "Manage your learning preferences and account settings. More customization options will be available here as the platform develops.",
    action: "Go to dashboard",
    destination: "Dashboard",
  },
};

/* --------------------------------
   PLACEHOLDER / DETAIL PAGES
--------------------------------- */

function PlaceholderPage({ page, onNavigate, selectedInsight }) {
  const details = pageDetails[page];
  const Icon = details.icon;

  const isPathPage = page === "Learning Path";
  const items = isPathPage ? learningRecommendations : [];

  return (
    <div className="placeholder-page">
      <div className="placeholder-icon">
        <Icon size={30} />
      </div>

      <span className="section-eyebrow">{details.eyebrow}</span>

      <h1>{details.title}</h1>

      <p>{details.description}</p>

      {isPathPage && (
        <div className="detail-page-list">
          <div className="detail-demo-notice">
            <AlertCircle size={16} />
            Demonstration data — actual AI results will be connected later.
          </div>

          {selectedInsight && (
            <div className="selected-insight">
              <span className="section-eyebrow">
                SELECTED LEARNING STEP
              </span>

              <h2>{selectedInsight.title}</h2>

              <p>
                Workspace: <strong>{selectedInsight.workspace}</strong>
              </p>

              <p>{selectedInsight.reason}</p>
            </div>
          )}

          {items.map((item) => (
            <div className="detail-list-item" key={item.id}>
              <h3>{item.title}</h3>

              <span>Workspace: {item.workspace}</span>

              <p>{item.reason}</p>
            </div>
          ))}
        </div>
      )}

      <button
        className="primary-button"
        style={{ marginTop: "25px" }}
        onClick={() => onNavigate(details.destination)}
      >
        {details.action}
        <ArrowRight size={17} />
      </button>
    </div>
  );
}

/* --------------------------------
   MAIN APP
--------------------------------- */

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState(null);

  function navigateTo(page) {
    setActivePage(page);
    setSidebarOpen(false);

    if (page !== "Learning Path") {
      setSelectedInsight(null);
    }
  }

  function selectInsight(item) {
    setSelectedInsight(item);
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={navigateTo}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      <div className="main-area">
        <Header
          setOpen={setSidebarOpen}
          activePage={activePage}
        />

        <main className="page-content">
          {activePage === "Dashboard" && (
            <Dashboard
              onNavigate={navigateTo}
              onSelectInsight={selectInsight}
            />
          )}

          {activePage === "Learning Studio" && (
            <LearningStudio />
          )}

          {activePage === "Knowledge Gaps" && (
            <KnowledgeGaps onNavigate={navigateTo} />
          )}

          {activePage === "Learning Path" && (
  <LearningPath onNavigate={navigateTo} />
)}
{activePage === "Session Reports" && (
  <SessionReports onNavigate={navigateTo} />
)}
          {pageDetails[activePage] && (
            <PlaceholderPage
              page={activePage}
              onNavigate={navigateTo}
              selectedInsight={selectedInsight}
            />
          )}
        </main>
      </div>
    </div>
  );
}
