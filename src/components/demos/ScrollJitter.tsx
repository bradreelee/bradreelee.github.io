import { useState } from 'react';

// Two scroll boxes with the same list and the same slow React render on every
// scroll event. The left one pins its tab bar by setting `top` from React
// state, so every scroll runs a slow React render and then Style, Layout and
// Paint on the main thread before the bar moves. The content scrolls on the
// compositor first, so the bar is carried away and jumps back late.
// The right one uses position: sticky, which the browser handles while
// scrolling, so the bar stays put even though React is just as slow.

const RENDER_COST_MS = 40;

const TEXT = {
  ko: {
    left: 'top으로 위치 계산',
    right: 'position: sticky',
    tabs: ['전체', '입금', '출금'],
    renders: '렌더',
    hint: '각 상자 안에서 스크롤해 보세요',
  },
  en: {
    left: 'Positioned with top',
    right: 'position: sticky',
    tabs: ['All', 'In', 'Out'],
    renders: 'renders',
    hint: 'Scroll inside each box',
  },
};

const ROWS = Array.from({ length: 40 }, (_, i) => ({
  name: ['Olivia Park', 'Liam Chen', 'Emma Kim', 'Noah Lee', 'Ava Choi'][i % 5],
  amount: ((i * 37) % 90) + 10,
  inbound: i % 3 !== 0,
}));

function slowRender() {
  const end = performance.now() + RENDER_COST_MS;
  while (performance.now() < end) {
    // busy wait: stands in for a heavy React render
  }
}

export default function ScrollJitter({ lang = 'ko' }: { lang?: 'ko' | 'en' }) {
  const t = TEXT[lang];
  return (
    <div className="w-full">
      <div className="grid grid-cols-2 gap-3">
        <Pane mode="state" title={t.left} t={t} />
        <Pane mode="sticky" title={t.right} t={t} />
      </div>
      <p className="mt-3 text-center text-xs text-gray-500">{t.hint}</p>
    </div>
  );
}

function Pane({
  mode,
  title,
  t,
}: {
  mode: 'state' | 'sticky';
  title: string;
  t: (typeof TEXT)['ko'];
}) {
  const [scrollTop, setScrollTop] = useState(0);
  const [renders, setRenders] = useState(0);

  // Both panes pay the same render cost on every scroll event.
  if (renders > 0) slowRender();

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
    setRenders((n) => n + 1);
  };

  const bar = (
    <div className="flex items-center gap-1 border-b border-gray-200 bg-white px-2 py-2">
      {t.tabs.map((tab, i) => (
        <span
          key={tab}
          className={`rounded-full px-2 py-1 text-[11px] font-medium ${
            i === 0 ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          {tab}
        </span>
      ))}
      <span className="ml-auto text-[10px] tabular-nums text-gray-400">
        {t.renders} {renders}
      </span>
    </div>
  );

  return (
    <div>
      <p className="mb-2 font-mono text-xs font-semibold text-gray-700">{title}</p>
      <div
        onScroll={onScroll}
        style={{ overflowAnchor: 'none' }}
        className="relative h-64 overflow-y-auto overscroll-contain rounded-xl border border-gray-200 bg-gray-50"
      >
        {mode === 'state' ? (
          <div className="absolute inset-x-0 z-10" style={{ top: scrollTop }}>
            {bar}
          </div>
        ) : (
          <div className="sticky top-0 z-10">{bar}</div>
        )}

        {/* leave room for the absolutely positioned bar */}
        {mode === 'state' && <div className="h-[41px]" />}

        <ul>
          {ROWS.map((r, i) => (
            <li key={i} className="flex items-center gap-2 border-b border-gray-100 px-2.5 py-2.5 text-xs sm:text-sm">
              <span className="hidden h-6 w-6 shrink-0 rounded-full bg-gray-200 sm:block" />
              <span className="min-w-0 flex-1 truncate text-gray-800">{r.name}</span>
              <span className={`tabular-nums ${r.inbound ? 'text-emerald-600' : 'text-gray-500'}`}>
                {r.inbound ? '+' : '−'}${r.amount}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
