import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock3, ShieldCheck, StickyNote, Volume2 } from 'lucide-react';
import IntroStickyNotes from './StickyNotes.jsx';

export default function ExamIntro({ testId, test, sectionLabel, eyebrow, title, intro, duration, rules, onStart, resume, startLabel = 'Start now', icon: Icon, tone = 'forest', tipsSection = null, tipsPart = null }) {
  return (
    <div className={`intro-screen tone-${tone}`}>
      <div className="intro-top">
        <Link to={`/test/${testId}`} className="intro-back"><ArrowLeft size={16} /> Back to Test {testId}</Link>
        <div className="intro-brand"><span className="logo-mark small"><i /><i /><i /></span> IELTS Simulator</div>
      </div>
      <div className="intro-card">
        <div className="intro-copy">
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          <p className="intro-lead">{intro}</p>
          <div className="intro-meta">
            <span><Clock3 size={15} /> {duration}</span>
            <span><ShieldCheck size={15} /> Exam conditions</span>
            {tipsSection && (
              <button
                type="button"
                className="intro-meta-tips"
                onClick={() => document.getElementById('intro-tips')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              >
                <StickyNote size={14} /> Sticky notes below ↓
              </button>
            )}
          </div>
          <ul className="intro-rules">
            {rules.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
          {resume && <div className="resume-note">{resume}</div>}
          <div className="intro-actions">
            <button type="button" className="btn btn-accent btn-lg" onClick={onStart}>
              {resume ? 'Resume section' : startLabel} <ArrowRight size={18} />
            </button>
            <Link to={`/test/${testId}`} className="btn btn-ghost-dark">Not ready yet</Link>
          </div>
        </div>
        <div className="intro-art" aria-hidden="true">
          <div className="intro-art-orb">
            {Icon ? <Icon size={52} strokeWidth={1.5} /> : <Volume2 size={52} strokeWidth={1.5} />}
          </div>
          <div className="intro-art-line">Test {testId} · {test.theme}</div>
          <div className="intro-art-quote">
            {sectionLabel === 'Listening' && '“The recording is played once only.”'}
            {sectionLabel === 'Reading' && '“You have 60 minutes. There is no extra transfer time.”'}
            {sectionLabel === 'Writing' && '“Task 2 carries twice the weight of Task 1.”'}
          </div>
        </div>
      </div>
      {tipsSection && <IntroStickyNotes section={tipsSection} part={tipsPart} />}
      <p className="intro-foot">Cambridge IELTS {test.book || 19} Academic · {sectionLabel} practice</p>
    </div>
  );
}
