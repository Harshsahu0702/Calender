import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'wall-calendar-data';

function dateToKey(date) {
  if (!date) return null;
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function keyToDate(key) {
  if (!key) return null;
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { startKey: null, endKey: null, notes: {} };
    const parsed = JSON.parse(raw);
    return {
      startKey: parsed.startKey || null,
      endKey: parsed.endKey || null,
      notes: parsed.notes || {},
    };
  } catch {
    return { startKey: null, endKey: null, notes: {} };
  }
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function useDateRange() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [notes, setNotes] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  const [hoverDate, setHoverDate] = useState(null);
  const [selectionPhase, setSelectionPhase] = useState('none'); // 'none' | 'start' | 'end'

  // Load persisted state
  useEffect(() => {
    const saved = loadFromStorage();
    if (saved.startKey) setStartDate(keyToDate(saved.startKey));
    if (saved.endKey) setEndDate(keyToDate(saved.endKey));
    setNotes(saved.notes);
  }, []);

  // Persist whenever selection or notes change
  useEffect(() => {
    saveToStorage({
      startKey: dateToKey(startDate),
      endKey: dateToKey(endDate),
      notes,
    });
  }, [startDate, endDate, notes]);

  const handleDayClick = useCallback((date) => {
    if (selectionPhase === 'none' || selectionPhase === 'end') {
      // Start fresh selection
      setStartDate(date);
      setEndDate(null);
      setSelectionPhase('start');
    } else if (selectionPhase === 'start') {
      if (date < startDate) {
        // Clicked before start — make this the new start
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
      setSelectionPhase('end');
    }
  }, [selectionPhase, startDate]);

  const handleDragStart = useCallback((date) => {
    setStartDate(date);
    setEndDate(null);
    setIsDragging(true);
    setSelectionPhase('none');
  }, []);

  const handleDragEnter = useCallback((date) => {
    if (!isDragging) return;
    setHoverDate(date);
    if (date >= startDate) {
      setEndDate(date);
    } else {
      setEndDate(startDate);
      setStartDate(date);
    }
  }, [isDragging, startDate]);

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    setSelectionPhase('end');
  }, []);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setSelectionPhase('none');
    setHoverDate(null);
  }, []);

  const isInRange = useCallback((date) => {
    if (!startDate || !endDate) return false;
    const d = date.getTime();
    const s = startDate.getTime();
    const e = endDate.getTime();
    return d > Math.min(s, e) && d < Math.max(s, e);
  }, [startDate, endDate]);

  const isStart = useCallback((date) => {
    if (!startDate) return false;
    return dateToKey(date) === dateToKey(startDate);
  }, [startDate]);

  const isEnd = useCallback((date) => {
    if (!endDate) return false;
    return dateToKey(date) === dateToKey(endDate);
  }, [endDate]);

  const updateNote = useCallback((rangeKey, text) => {
    setNotes(prev => {
      const next = { ...prev };
      if (text.trim() === '') {
        delete next[rangeKey];
      } else {
        next[rangeKey] = text;
      }
      return next;
    });
  }, []);

  const getRangeKey = useCallback(() => {
    if (!startDate) return null;
    const sk = dateToKey(startDate);
    const ek = endDate ? dateToKey(endDate) : sk;
    return `${sk}__${ek}`;
  }, [startDate, endDate]);

  const getCurrentNote = useCallback(() => {
    const key = getRangeKey();
    if (!key) return '';
    return notes[key] || '';
  }, [getRangeKey, notes]);

  const saveCurrentNote = useCallback((text) => {
    const key = getRangeKey();
    if (!key) return;
    updateNote(key, text);
  }, [getRangeKey, updateNote]);

  return {
    startDate,
    endDate,
    notes,
    isDragging,
    hoverDate,
    selectionPhase,
    handleDayClick,
    handleDragStart,
    handleDragEnter,
    handleDragEnd,
    clearSelection,
    isInRange,
    isStart,
    isEnd,
    getCurrentNote,
    saveCurrentNote,
    getRangeKey,
    dateToKey,
  };
}
