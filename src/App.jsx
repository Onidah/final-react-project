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
    <main className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<Admin />} />
        <Route path="/instructor" element={<Instructor />} />
        <Route path="/register" element={<Student />} />
      </Routes>
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-slate-50 p-4 sm:p-6">
        <section className="mx-auto max-w-5xl rounded-3xl bg-white p-6 shadow-lg">
          <h1 className="mb-4 text-xl font-bold text-slate-900">
            Krahasimi i grupeve në kohë reale
          </h1>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card
              vlera={grupeAktive}
              etiketa="Grupe aktive"
              gradient="from-indigo-600 to-violet-600"
            />
            <Card
              vlera={`${progresiMesatar}%`}
              etiketa="Progresi mesatar"
              gradient="from-pink-500 to-orange-500"
            />
            <Card
              vlera={studente}
              etiketa="Studentë"
              gradient="from-cyan-500 to-blue-500"
            />
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;