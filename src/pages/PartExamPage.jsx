import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useBook } from '../context/BookContext.jsx';
import ListeningExam from './ListeningExam.jsx';
import ReadingExam from './ReadingExam.jsx';
import WritingExam from './WritingExam.jsx';
import SpeakingExam from './SpeakingExam.jsx';
import PaperExam from './PaperExam.jsx';

const PART_COUNTS = { listening: 4, reading: 3, writing: 2, speaking: 3 };

export default function PartExamPage() {
  const { section, testId, partNo } = useParams();
  const { book, getTest } = useBook();
  const test = getTest(testId);
  const n = Number(partNo);
  const max = PART_COUNTS[section];
  if (!test || !max || !Number.isInteger(n) || n < 1 || n > max || !test.availableSections.includes(section)) {
    return <Navigate to={test ? `/test/${test.id}` : '/part-mocks'} replace />;
  }
  if (test.mode === 'paper') {
    if (section === 'reading' && test.reading?.structured) {
      return <ReadingExam testId={test.id} test={test} mockId={null} practicePassage={n} book={book} />;
    }
    if (section === 'listening' && test.listening?.structured) {
      return <ListeningExam testId={test.id} test={test} mockId={null} practicePart={n} book={book} />;
    }
    return <PaperExam book={book} testId={test.id} test={test} mockId={null} section={section} practicePart={n} />;
  }
  const props = { testId: test.id, test, mockId: null, book };
  if (section === 'listening') return <ListeningExam {...props} practicePart={n} />;
  if (section === 'reading') return <ReadingExam {...props} practicePassage={n} />;
  if (section === 'writing') return <WritingExam {...props} practiceTask={n} />;
  if (section === 'speaking') return <SpeakingExam {...props} practicePart={n} />;
  return <Navigate to={`/test/${test.id}`} replace />;
}
