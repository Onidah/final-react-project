import { useState } from "react";
import Button from "../components/Button";
import CardHolder from "../components/CardHolder";
import AttendanceTracker from "../components/AttendanceTracker";

const TABS = ["Ecuria", "Tema & Materialet", "Prezenca"];

export default function Instructor() {
  const [activeTab, setActiveTab] = useState("Prezenca");

  return (
    <main className="min-h-screen">
      <div className="flex flex-wrap items-center gap-3 px-4 pt-5 sm:px-8">
        {TABS.map((tab) => (
          <Button
            key={tab}
            type="button"
            variant={activeTab === tab ? "primary" : "secondary"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </Button>
        ))}
      </div>

      {activeTab === "Ecuria" && <CardHolder />}

      {activeTab === "Tema & Materialet" && (
        <div className="px-4 py-6 sm:px-8">
          <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="text-[20px] font-bold text-zinc-900">
              Tema & Materialet
            </h2>
            <p className="mt-2 text-slate-500">
              Këtu dalin temat dhe materialet.
            </p>
          </div>
        </div>
      )}

      {activeTab === "Prezenca" && <AttendanceTracker />}
    </main>
  );
}
