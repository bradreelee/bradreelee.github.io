import { useState } from 'react';

// Two boxes run the same CSS animation. One animates `left`, which needs layout
// and paint on the main thread every frame. The other animates `transform`,
// which the compositor thread can run on its own. Blocking the main thread
// freezes the first box and leaves the second one moving.

const TRACK = 264; // track width (288px) minus the box (24px)

const TEXT = {
  ko: { idle: '메인 스레드 1초 멈추기', busy: '메인 스레드가 멈춰 있습니다…' },
  en: { idle: 'Block the main thread for 1 second', busy: 'The main thread is blocked…' },
};

export default function MainThreadBlock({ lang = 'ko' }: { lang?: 'ko' | 'en' }) {
  const t = TEXT[lang];
  const [blocking, setBlocking] = useState(false);

  const block = () => {
    setBlocking(true);
    // Let React paint the "blocking" label before the loop starts.
    setTimeout(() => {
      const end = performance.now() + 1000;
      while (performance.now() < end) {
        // busy wait: the main thread does nothing else for one second
      }
      setBlocking(false);
    }, 50);
  };

  return (
    <div className="w-72 space-y-5">
      <style>{`
        @keyframes mtb-left { from { left: 0 } to { left: ${TRACK}px } }
        @keyframes mtb-transform { from { transform: translateX(0) } to { transform: translateX(${TRACK}px) } }
      `}</style>

      <Track label="left">
        <span
          className="absolute top-0 h-6 w-6 rounded-md bg-rose-500"
          style={{ animation: 'mtb-left 1.2s ease-in-out infinite alternate' }}
        />
      </Track>

      <Track label="transform: translateX">
        <span
          className="absolute top-0 left-0 h-6 w-6 rounded-md bg-emerald-500"
          style={{ animation: 'mtb-transform 1.2s ease-in-out infinite alternate' }}
        />
      </Track>

      <button
        type="button"
        onClick={block}
        disabled={blocking}
        className="w-full rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {blocking ? t.busy : t.idle}
      </button>
    </div>
  );
}

function Track({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 font-mono text-xs text-gray-500">{label}</p>
      <div className="relative h-6 rounded-md bg-gray-200">{children}</div>
    </div>
  );
}
