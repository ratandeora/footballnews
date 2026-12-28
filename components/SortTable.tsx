'use client';

import { useMemo, useState, type ReactNode } from 'react';

export interface Col {
  label: string;
  /** set to make the column sortable */
  sort?: 'num' | 'text';
  /** extra class for th, for example "l" to left-align */
  cls?: string;
}
export interface Cell {
  c: ReactNode;
  cls?: string;
}
export interface Row {
  id: string;
  cells: Cell[];
  /** value used for sorting, one per column */
  keys: (string | number)[];
}

interface Props {
  cols: Col[];
  rows: Row[];
  initial?: { col: number; dir: 'asc' | 'desc' };
  small?: boolean;
}

/**
 * Table whose header cells sort the rows. The server builds the cells (so they can contain links
 * and badges) and passes a plain sort key per cell, so no functions cross the server/client line.
 */
export function SortTable({ cols, rows, initial, small }: Props) {
  const [sort, setSort] = useState(initial ?? null);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const type = cols[sort.col].sort;
    const copy = [...rows];
    copy.sort((a, b) => {
      const x = a.keys[sort.col];
      const y = b.keys[sort.col];
      let r = 0;
      if (type === 'num') r = Number(x) - Number(y);
      else r = String(x).toLowerCase().localeCompare(String(y).toLowerCase());
      return sort.dir === 'asc' ? r : -r;
    });
    return copy;
  }, [rows, sort, cols]);

  const toggle = (i: number) => {
    if (!cols[i].sort) return;
    setSort((s) => (s && s.col === i && s.dir === 'desc' ? { col: i, dir: 'asc' } : { col: i, dir: 'desc' }));
  };

  return (
    <div className="tscroll">
      <table className={`tbl${small ? ' sm' : ''} sortable`}>
        <thead>
          <tr>
            {cols.map((c, i) => (
              <th
                key={i}
                data-sort={c.sort}
                className={[c.cls, sort?.col === i ? sort.dir : ''].filter(Boolean).join(' ') || undefined}
                onClick={() => toggle(i)}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r.id}>
              {r.cells.map((cell, i) => (
                <td key={i} className={cell.cls}>
                  {cell.c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
