'use client';

import { useState } from 'react';

export interface Day {
  label: string;
  num: number;
  today?: boolean;
}

/** Day picker. Only changes the highlighted day in the prototype; wire it to a date query later. */
export function DateStrip({ days }: { days: Day[] }) {
  const [selected, setSelected] = useState(Math.max(0, days.findIndex((d) => d.today)));
  return (
    <div className="dates" role="tablist" aria-label="Pick a day">
      {days.map((d, i) => (
        <button key={d.num} type="button" className={`date${selected === i ? ' on' : ''}`} onClick={() => setSelected(i)}>
          <small>{d.today ? 'Today' : d.label}</small>
          <b>{d.num}</b>
        </button>
      ))}
    </div>
  );
}
