import type { ReactNode } from "react";

interface QueryStateProps {
  title: string;
  message: string;
  action?: ReactNode;
}

export function QueryState({ title, message, action }: QueryStateProps) {
  return (
    <div className="surface flex min-h-52 flex-col items-start justify-center gap-4 p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay">
        {title}
      </p>
      <p className="max-w-xl text-sm leading-6 text-slate-600">{message}</p>
      {action}
    </div>
  );
}
