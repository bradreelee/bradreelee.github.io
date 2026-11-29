import { useState } from 'react';

// Web stand-in for the React Native counter in the post (View/Text/Button → div/span/button).
export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((count) => count + 1);
  const decrement = () => setCount((count) => count - 1);

  return (
    <div className="flex w-56 flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6">
      <span className="text-4xl font-semibold tabular-nums">{count}</span>
      <div className="flex w-full gap-2">
        <button
          type="button"
          onClick={increment}
          className="h-10 flex-1 rounded-lg bg-blue-500 text-lg font-medium text-white active:bg-blue-600"
        >
          +
        </button>
        <button
          type="button"
          onClick={decrement}
          className="h-10 flex-1 rounded-lg bg-blue-500 text-lg font-medium text-white active:bg-blue-600"
        >
          -
        </button>
      </div>
    </div>
  );
}
