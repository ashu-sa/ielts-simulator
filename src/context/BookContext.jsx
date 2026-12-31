import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  BOOK_IDS, getBookInfo, getSelectedBook, getTestByBook, getTestMetaList, saveSelectedBook,
} from '../data/tests.js';

const BookContext = createContext(null);

export function BookProvider({ children }) {
  const [book, setBookState] = useState(() => getSelectedBook());
  const setBook = (next) => {
    const n = Number(next);
    if (!BOOK_IDS.includes(n) || n === book) return;
    saveSelectedBook(n);
    setBookState(n);
  };
  const value = useMemo(() => ({
    book,
    setBook,
    info: getBookInfo(book),
    meta: getTestMetaList(book),
    getTest: (id) => getTestByBook(book, id),
  }), [book]);
  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
}

export function useBook() {
  const ctx = useContext(BookContext);
  if (!ctx) throw new Error('useBook must be used inside BookProvider');
  return ctx;
}
