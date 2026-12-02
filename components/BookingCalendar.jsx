'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function toIsoDate(year, month, day) {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function rangeHasBlockedDate(startIso, endIso, blockedSet) {
  if (!startIso || !endIso || startIso > endIso) return false;
  const cur = new Date(`${startIso}T00:00:00`);
  const end = new Date(`${endIso}T00:00:00`);
  while (cur <= end) {
    const iso = toIsoDate(cur.getFullYear(), cur.getMonth(), cur.getDate());
    if (blockedSet.has(iso)) return true;
    cur.setDate(cur.getDate() + 1);
  }
  return false;
}

export default function BookingCalendar({
  mode = 'select', // 'select' | 'admin'
  months = 1,
  blockedDates = [],
  selectedDate = '',
  rangeStart = '',
  rangeEnd = '',
  minDate = '',
  onSelectDate,
  onToggleBlocked,
  onClearDates,
}) {
  const initialRef = selectedDate || rangeStart || new Date().toISOString().slice(0, 10);
  const parsedInit = new Date(`${initialRef}T00:00:00`);
  const [viewYear, setViewYear] = useState(
    Number.isNaN(parsedInit.getTime()) ? new Date().getFullYear() : parsedInit.getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(
    Number.isNaN(parsedInit.getTime()) ? new Date().getMonth() : parsedInit.getMonth()
  );

  const blockedSet = useMemo(() => new Set(blockedDates || []), [blockedDates]);
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const effectiveMin = minDate || todayIso;

  const buildMonthDays = (yr, mo) => {
    const firstDay = new Date(yr, mo, 1).getDay();
    const totalDays = new Date(yr, mo + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDay; i += 1) cells.push(null);
    for (let d = 1; d <= totalDays; d += 1) {
      cells.push({ day: d, iso: toIsoDate(yr, mo, d) });
    }
    return cells;
  };

  const monthPanels = useMemo(() => {
    const panels = [{ year: viewYear, month: viewMonth, days: buildMonthDays(viewYear, viewMonth) }];
    if (months >= 2) {
      const nextMo = viewMonth === 11 ? 0 : viewMonth + 1;
      const nextYr = viewMonth === 11 ? viewYear + 1 : viewYear;
      panels.push({ year: nextYr, month: nextMo, days: buildMonthDays(nextYr, nextMo) });
    }
    return panels;
  }, [viewYear, viewMonth, months]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className={`bl-cal-root ${months >= 2 ? 'bl-cal-multi' : ''}`}>
      <div className={months >= 2 ? 'bl-cal-two-col' : ''}>
        {monthPanels.map((panel, pIdx) => (
          <div key={`${panel.year}-${panel.month}`} className="bl-cal-panel">
            <div className="bl-cal-header">
              {pIdx === 0 ? (
                <button
                  type="button"
                  onClick={prevMonth}
                  className="bl-cal-nav-btn"
                  aria-label="Previous month"
                >
                  <ChevronLeft size={15} />
                </button>
              ) : (
                <span style={{ width: '28px' }} />
              )}
              <div className="bl-cal-month-label">
                {MONTH_NAMES[panel.month]} {panel.year}
              </div>
              {pIdx === monthPanels.length - 1 ? (
                <button
                  type="button"
                  onClick={nextMonth}
                  className="bl-cal-nav-btn"
                  aria-label="Next month"
                >
                  <ChevronRight size={15} />
                </button>
              ) : (
                <span style={{ width: '28px' }} />
              )}
            </div>

            <div className="bl-cal-weekdays">
              {WEEKDAYS.map((w) => (
                <span key={w} className="bl-cal-weekday">{w}</span>
              ))}
            </div>

            <div className="bl-cal-grid">
              {panel.days.map((cell, idx) => {
                if (!cell) return <span key={`empty-${idx}`} className="bl-cal-empty" />;
                const isBlocked = blockedSet.has(cell.iso);
                const isPast = mode === 'select' && cell.iso < effectiveMin;
                const isDisabled = mode === 'select' && (isBlocked || isPast);
                const isSelected = cell.iso === selectedDate || cell.iso === rangeStart || cell.iso === rangeEnd;
                const isInRange =
                  rangeStart && rangeEnd && cell.iso > rangeStart && cell.iso < rangeEnd;

                const classes = ['bl-cal-day'];
                if (isBlocked) classes.push('is-blocked');
                if (isPast) classes.push('is-past');
                if (isSelected) classes.push('is-selected');
                if (isInRange) classes.push('is-in-range');

                return (
                  <button
                    key={cell.iso}
                    type="button"
                    disabled={isDisabled}
                    data-date={cell.iso}
                    title={isBlocked ? 'Booked / Unavailable' : cell.iso}
                    className={classes.join(' ')}
                    onClick={() => {
                      if (mode === 'admin') {
                        onToggleBlocked?.(cell.iso);
                      } else if (!isDisabled) {
                        onSelectDate?.(cell.iso);
                      }
                    }}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="bl-cal-legend" style={{ justifyContent: 'space-between', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span className="bl-cal-legend-item">
            <span className="bl-cal-dot blocked" />
            <span>{mode === 'admin' ? 'Blocked / Booked' : 'Unavailable'}</span>
          </span>
          <span className="bl-cal-legend-item">
            <span className="bl-cal-dot selected" />
            <span>{mode === 'admin' ? 'Click dates to toggle' : 'Selected'}</span>
          </span>
        </div>
        {onClearDates && (rangeStart || rangeEnd) && (
          <button
            type="button"
            onClick={onClearDates}
            style={{
              background: 'none',
              border: 'none',
              textDecoration: 'underline',
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--ink)',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Clear dates
          </button>
        )}
      </div>
    </div>
  );
}
