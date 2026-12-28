import React from "react";

function Card({ vlera, etiketa, gradient }) {
  return (
    <div
      className={`rounded-2xl bg-gradient-to-br ${gradient} px-6 py-5 text-white shadow-md shadow-indigo-950/10`}
    >
      <div className="text-4xl font-bold leading-none tracking-tight">
        {vlera}
      </div>
      <div className="mt-2 text-sm font-medium text-white/90">{etiketa}</div>
    </div>
  );
}

export default Card;
