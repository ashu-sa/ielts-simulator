import React, { useEffect } from 'react';
import { HashRouter, Link, Navigate, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import {
  BookOpenCheck, ChartNoAxesColumnIncreasing, Layers3, LayoutDashboard, Mic, Settings, ShieldCheck, Sparkles, StickyNote,
} from 'lucide-react';
import BookSwitcher from './components/BookSwitcher.jsx';
import UpdateNotice from './components/UpdateNotice.jsx';
import { BookProvider, useBook } from './context/BookContext.jsx';
import { IS_NATIVE } from './lib/assets.js';
import { APP_BUILD_ID, APP_VERSION } from './lib/ota.js';
import { registerNativeBackHandler } from './lib/nativeBack.js';
import { useOtaState } from './lib/useOtaState.js';
import Dashboard from './pages/Dashboard.jsx';
import TestsPage from './pages/TestsPage.jsx';
import TestPage from './pages/TestPage.jsx';
import ExamPage from './pages/ExamPage.jsx';
import PartExamPage from './pages/PartExamPage.jsx';
import PartMocksPage from './pages/PartMocksPage.jsx';
import ResultPage from './pages/ResultPage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import MockReport from './pages/MockReport.jsx';
import ResourcesPage from './pages/ResourcesPage.jsx';
import StickyNotesPage from './pages/StickyNotesPage.jsx';
import MockBreakPage from './pages/MockBreakPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import SpeakingSimulatorPage from './pages/SpeakingSimulatorPage.jsx';
import SpeakingSimulatorSessionPage from './pages/SpeakingSimulatorSessionPage.jsx';
import SimulatorResultPage from './pages/SimulatorResultPage.jsx';

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/tests', label: 'Practice tests', icon: BookOpenCheck },
  { to: '/part-mocks', label: 'Part mocks', icon: Layers3 },
  { to: '/speaking-simulator', label: 'Speaking Simulator', icon: Mic },
  { to: '/notes', label: 'Sticky notes', icon: StickyNote },
  { to: '/results', label: 'Results', icon: ChartNoAxesColumnIncreasing },
  { to: '/resources', label: 'Study resources', icon: Sparkles },
  { to: '/settings', label: 'AI grading', icon: Settings },
];

function LegacyFlashcardsRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/notes${search}`} replace />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const { info } = useBook();
  const ota = useOtaState();
  const runningBuild = ota.currentBundleId || `bundled-${APP_BUILD_ID}`;
  const titleMap = {
    '/': 'Dashboard',
    '/tests': 'Practice tests',
    '/part-mocks': 'Part mocks & part practice',
    '/speaking-simulator': 'Speaking Simulator',
    '/notes': 'Sticky notes & tips',
    '/results': 'Results',
    '/resources': 'Study resources',
    '/settings': 'AI grading settings',
  };
  const title = location.pathname.startsWith('/test/') ? 'Test overview' : location.pathname.startsWith('/result/') ? 'Result' : location.pathname.startsWith('/mock-report/') ? 'Mock report' : location.pathname.startsWith('/speaking-simulator/result/') ? 'Simulator result' : titleMap[location.pathname] || 'IELTS Simulator';

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="sidebar-logo">
          <span className="logo-mark"><i /><i /><i /></span>
          <span className="sidebar-logo-text"><strong>IELTS</strong><span>Simulator</span></span>
        </Link>
        <div className="sidebar-edition">{info.edition.replace(' Academic', '')} · Academic</div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <div className="nav-caption">Workspace</div>
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-spacer" />

        <div className="sidebar-note">
          <div className="sidebar-note-icon"><ShieldCheck size={18} /></div>
          <strong>Exam conditions</strong>
          <p>Audio plays once. You can pause and resume, but the clock keeps running. Answers lock on submission.</p>
        </div>
        <div className="sidebar-saved"><span className="live-dot" /> Progress saved in this browser</div>
        <div
          className="sidebar-version"
          title={`Web build: ${runningBuild}`}
          data-ota-phase={ota.phase}
          data-ota-bundle={ota.currentBundleId || ''}
          data-app-build={APP_BUILD_ID}
        >
          <span>App v{APP_VERSION}</span>
          <span className="sidebar-version-build">
            {IS_NATIVE ? (ota.currentBundleId ? `Live update · ${ota.currentBundleId}` : 'Bundled version') : `Web · ${APP_BUILD_ID}`}
          </span>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-topbar">
          <div className="topbar-title">{title}</div>
          <div className="topbar-right">
            <BookSwitcher />
            <span className="topbar-chip"><span className="live-dot" /> Offline-ready · no account needed</span>
            <div className="topbar-avatar" title="Local profile">You</div>
          </div>
        </header>
        <main className="page-wrap">
          <Outlet />
        </main>
        <footer className="app-footer">
          <span>IELTS Simulator · {info.edition} practice</span>
          <span>Listening &amp; Reading: official answer key. Writing &amp; Speaking: AI-graded with your OpenRouter key or practice estimates.</span>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    registerNativeBackHandler().then((fn) => {
      if (cancelled) fn();
      else cleanup = fn;
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <HashRouter>
      <BookProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/exam/:section/:testId" element={<ExamPage />} />
        <Route path="/mock-break/:mockId" element={<MockBreakPage />} />
        <Route path="/speaking-simulator/:videoId" element={<SpeakingSimulatorSessionPage />} />
        <Route path="/part/:section/:testId/:partNo" element={<PartExamPage />} />
        <Route element={<AppShell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tests" element={<TestsPage />} />
          <Route path="/part-mocks" element={<PartMocksPage />} />
          <Route path="/test/:testId" element={<TestPage />} />
          <Route path="/result/:attemptId" element={<ResultPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/mock-report/:mockId" element={<MockReport />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/notes" element={<StickyNotesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/speaking-simulator" element={<SpeakingSimulatorPage />} />
          <Route path="/speaking-simulator/result/:attemptId" element={<SimulatorResultPage />} />
          <Route path="/flashcards" element={<LegacyFlashcardsRedirect />} />
          <Route path="*" element={<div className="empty-state"><h2>Page not found</h2><Link to="/" className="btn btn-primary">Back to dashboard</Link></div>} />
        </Route>
      </Routes>
      </BookProvider>
      <UpdateNotice />
    </HashRouter>
  );
}
