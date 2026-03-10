"use client";

import { useEffect, useState, memo } from "react";

interface ChildCounterProps {
  intervalMs: number;
  label: string;
  description: string;
}

const ChildCounter = memo(function ChildCounter({
  intervalMs,
  label,
  description,
}: ChildCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + 1);
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
        {label}
      </h3>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
        {count}
      </p>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
        {description}
      </p>
    </div>
  );
});

export default function CounterDashboard() {
  const [parentCount, setParentCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setParentCount((c) => c + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 py-12 font-sans dark:bg-zinc-950">
      <main className="w-full max-w-2xl space-y-8">
        <h1 className="text-center text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Counter Dashboard
        </h1>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Parent counter
          </h2>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
            {parentCount}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Increments every 1 second
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <ChildCounter
            intervalMs={3000}
            label="Child 3"
            description="Increments every 3 seconds"
          />
          <ChildCounter
            intervalMs={5000}
            label="Child 5"
            description="Increments every 5 seconds"
          />
        </div>
      </main>
    </div>
  );
}
