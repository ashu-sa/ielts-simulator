import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, ChevronDown } from 'lucide-react';
import { useBook } from '../context/BookContext.jsx';
import { BOOK_IDS, getBookInfo } from '../data/tests.js';

export default function BookSwitcher({ compact = false }) {
  const { book, setBook } = useBook();
  const navigate = useNavigate();
  const location = useLocation();

  const onChange = (e) => {
    const next = Number(e.target.value);
    if (next === book) return;
    setBook(next);
    // A result/report belongs to the book it was taken from, so don't show it
    // under the newly selected book — send the learner to that book's results.
    if (location.pathname.startsWith('/result/') || location.pathname.startsWith('/mock-report/')) {
      navigate('/results');
    }
  };

  return (
    <label className={`book-switcher ${compact ? 'compact' : ''}`} title="Change Cambridge book">
      <BookOpen size={14} />
      <span className="book-switcher-label">Cambridge</span>
      <span className="book-switcher-select-wrap">
        <select value={book} onChange={onChange} aria-label="Select Cambridge book">
          {BOOK_IDS.map((id) => {
            const info = getBookInfo(id);
            return <option key={id} value={id}>{info.label.replace('Cambridge ', '')}</option>;
          })}
        </select>
        <ChevronDown size={13} aria-hidden="true" />
      </span>
    </label>
  );
}
