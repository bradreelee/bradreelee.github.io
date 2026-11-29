import { useEffect, useState } from 'react';
import { ChevronDown, Pause, Play, Trash2 } from 'lucide-react';

// Two "easy" animations from the post. Each one only maps a single boolean to a
// transform, so they loop on their own to show that the code stays simple.

function useAutoToggle(intervalMs: number, playing: boolean) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setOn((v) => !v), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs, playing]);
  return on;
}

export function Expandable({ playing = true }: { playing?: boolean }) {
  const open = useAutoToggle(1600, playing);
  return (
    <div className="w-60 overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between px-4 py-3 text-sm font-medium">
        Order details
        <ChevronDown
          size={18}
          className="text-gray-500 transition-transform duration-300"
          style={{ transform: `rotate(${open ? 180 : 0}deg)` }}
        />
      </div>
      <div
        className="grid transition-[grid-template-rows] duration-300"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="border-t border-gray-100 px-4 py-3 text-xs leading-relaxed text-gray-500">
            Studio Wireless Pro × 1<br />Arrives Tue, Dec 2
          </p>
        </div>
      </div>
    </div>
  );
}

export function Swipeable({ playing = true }: { playing?: boolean }) {
  const swiped = useAutoToggle(1800, playing);
  return (
    <div className="relative w-60 overflow-hidden rounded-xl border border-gray-200 bg-red-500">
      <div className="absolute inset-y-0 right-0 flex w-16 items-center justify-center text-white">
        <Trash2 size={18} />
      </div>
      <div
        className="relative flex items-center gap-3 bg-white px-4 py-3 transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${swiped ? -64 : 0}px)` }}
      >
        <span className="h-8 w-8 shrink-0 rounded-full bg-gray-200" />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">Monthly savings</p>
          <p className="text-xs text-gray-500">₩300,000</p>
        </div>
      </div>
    </div>
  );
}

type Labels = { pause: string; play: string };

export default function SimpleAnimations({ labels = { pause: 'Pause', play: 'Play' } }: { labels?: Labels }) {
  const [playing, setPlaying] = useState(true);

  // Respect the OS "reduce motion" setting by starting paused.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  return (
    <>
      <div className="flex flex-wrap items-start justify-center gap-6">
        <Expandable playing={playing} />
        <Swipeable playing={playing} />
      </div>
      {/* Sits in the right end of the Demo box's label row (Demo's <figure> is `relative`). */}
      <button
        type="button"
        onClick={() => setPlaying((v) => !v)}
        aria-pressed={!playing}
        className="absolute right-3 top-[5px] flex items-center gap-1 rounded-full border border-stone-300 bg-white px-2.5 py-0.5 text-xs font-medium text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700"
      >
        {playing ? <Pause size={12} /> : <Play size={12} />}
        {playing ? labels.pause : labels.play}
      </button>
    </>
  );
}
