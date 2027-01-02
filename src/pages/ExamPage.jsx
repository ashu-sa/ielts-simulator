import React from 'react';
import { Navigate, useParams, useSearchParams } from 'react-router-dom';
import { useBook } from '../context/BookContext.jsx';
import ListeningExam from './ListeningExam.jsx';
import ReadingExam from './ReadingExam.jsx';
import WritingExam from './WritingExam.jsx';
import SpeakingExam from './SpeakingExam.jsx';
import PaperExam from './PaperExam.jsx';

export default function ExamPage() {
  const { section, testId } = useParams();
  const [searchParams] = useSearchParams();
  const { book, getTest } = useBook();
  const test = getTest(testId);
  if (!test) return <Navigate to="/tests" replace />;
  if (!test.availableSections.includes(section)) return <Navigate to={`/test/${test.id}`} replace />;
  const mockId = searchParams.get('mock') || null;
  if (test.mode === 'paper') {
    // Cambridge 20/21 Reading uses the structured Cambridge-19-style layout.
    if (section === 'reading' && test.reading?.structured) {
      return <ReadingExam testId={test.id} test={test} mockId={mockId} book={book} />;
    }
    if (section === 'listening' && test.listening?.structured) {
      return <ListeningExam testId={test.id} test={test} mockId={mockId} book={book} />;
    }
    return <PaperExam book={book} testId={test.id} test={test} mockId={mockId} section={section} />;
  }
  const props = { testId: test.id, test, mockId, book };
  if (section === 'listening') return <ListeningExam {...props} />;
  if (section === 'reading') return <ReadingExam {...props} />;
  if (section === 'writing') return <WritingExam {...props} />;
  if (section === 'speaking') return <SpeakingExam {...props} />;
  return <Navigate to={`/test/${test.id}`} replace />;
}
