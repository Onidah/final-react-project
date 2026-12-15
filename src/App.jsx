import "./App.css";
import Navbar from "./components/Navbar";
import Instructor from "./pages/Instructor";
import Student from "./pages/student";
import Admin from "./pages/Admin";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Card from "./components/Card";

function App() {
  const [groups, setGroups] = useState([
    { id: 1, emri: "Grupi A", progresi: 63, studentet: 2 },
    { id: 2, emri: "Grupi B", progresi: 50, studentet: 2 },
  ]);

  const grupeAktive = groups.length;
  const progresiMesatar = Math.round(
    groups.reduce((s, g) => s + g.progresi, 0) / groups.length,
  );
  const studente = groups.reduce((s, g) => s + g.studentet, 0);

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-zinc-950 text-zinc-100 selection:bg-indigo-500 selection:text-white">
      {/* Efekt drite në sfond (Ambient Glow) */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />

      <Navbar />

      <div className="relative z-10 flex-1 px-4 py-8 sm:px-8">
        <Routes>
          <Route path="/" element={<Admin />} />
          <Route path="/instructor" element={<Instructor />} />
          <Route path="/register" element={<Student />} />
        </Routes>

        {/* Seksioni i Statistikave */}
        <section className="mx-auto mt-8 max-w-5xl rounded-3xl border border-white/10 bg-zinc-900/60 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                Krahasimi i grupeve
              </h1>
              <p className="mt-1 text-sm text-zinc-400">
                Përmbledhje e performancës dhe pjesëmarrjes së studentëve
              </p>
            </div>

            {/* Badge "Live" */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              Në kohë reale
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <Card
              vlera={grupeAktive}
              etiketa="Grupe aktive"
              gradient="from-violet-600 to-indigo-600"
            />
            <Card
              vlera={`${progresiMesatar}%`}
              etiketa="Progresi mesatar"
              gradient="from-emerald-500 to-teal-600"
            />
            <Card
              vlera={studente}
              etiketa="Studentë"
              gradient="from-amber-500 to-rose-600"
            />
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;