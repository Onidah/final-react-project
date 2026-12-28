import React from "react";

function InformativeCard({
  emri,
  kursi,
  instruktori,
  tema,
  orari,
  studentet,
  progresi,
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-slate-50 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
            {kursi}
          </span>
          <h2 className="mt-2 text-xl font-bold text-zinc-900">{emri}</h2>
          <p className="mt-1 text-sm text-zinc-500">{instruktori}</p>
        </div>

        <div className="relative h-16 w-16 shrink-0">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
            <circle
              cx="18"
              cy="18"
              r="15.9"
              fill="none"
              strokeWidth="4"
              className="stroke-indigo-100"
            />
            <circle
              cx="18"
              cy="18"
              r="15.9"
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              className="stroke-indigo-600"
              strokeDasharray={`${progresi} 100`}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-zinc-900">
            {progresi}%
          </span>
        </div>
      </div>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-indigo-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-pink-500"
          style={{ width: `${progresi}%` }}
        />
      </div>

      <div className="mt-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-zinc-900">
        {tema}
      </div>

      <p className="mt-3 text-sm text-zinc-500">
        {orari} · {studentet} studentë
      </p>
    </div>
  );
}

export default InformativeCard;
