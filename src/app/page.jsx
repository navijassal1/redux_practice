"use client";

import userCounterStore from "@/store/userCounterStore";

export default function Home() {
  // Subscribe to count
  const count = userCounterStore(state => state.count);

  // Subscribe to actions
  const increament = userCounterStore(state => state.increament);
  const decreament = userCounterStore(state => state.decreament);
  const reset = userCounterStore(state => state.reset);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl flex flex-col items-center gap-8">
        <h1 className="text-5xl font-extrabold text-gray-800 dark:text-gray-100">
          {count}
        </h1>

        <div className="flex gap-4">
          <button
            className="px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-transform transform active:scale-95"
            onClick={increament}
          >
            +
          </button>
          <button
            className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-transform transform active:scale-95"
            onClick={decreament}
          >
            -
          </button>
          <button
            className="px-6 py-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-transform transform active:scale-95"
            onClick={reset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
