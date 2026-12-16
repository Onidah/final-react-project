import React, { useState } from "react";
import Card from "../components/Card";

function CardHolder() {
  const [groups, setGroups] = useState([
    { id: 1, emri: "Grupi A", progresi: 63, studentet: 2 },
    { id: 2, emri: "Grupi B", progresi: 50, studentet: 2 },
  ]);

  const grupeAktive = groups.length;
  const progresiMesatar = Math.round(
    groups.reduce((s, g) => s + g.progresi, 0) / groups.length
  );
  const studente = groups.reduce((s, g) => s + g.studentet, 0);

  return (
    <section className="mx-auto w-full max-w-5xl rounded-3xl bg-white p-6 text-zinc-900 shadow-lg shadow-purple-200/40 ring-1 ring-zinc-200/80 sm:p-8">
      <h1 className="mb-5 text-xl font-bold tracking-tight text-zinc-900">
        Krahasimi i grupeve në kohë reale
      </h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Card
          vlera={grupeAktive}
          etiketa="Grupe aktive"
          gradient="from-indigo-600 via-violet-600 to-purple-600"
        />
        <Card
          vlera={`${progresiMesatar}%`}
          etiketa="Progresi mesatar"
          gradient="from-pink-500 via-rose-500 to-orange-500"
        />
        <Card
          vlera={studente}
          etiketa="Studentë"
          gradient="from-cyan-500 via-sky-500 to-blue-600"
        />
      </div>
    </section>
  );
}

export default CardHolder;
