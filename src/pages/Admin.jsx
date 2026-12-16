import React from "react";
import Button from "../components/Button";
import CardHolder from "../components/CardHolder";

function Admin() {
  return (
    <main>
      <div className="relative z-10 px-4 pt-5 sm:px-8">
        <div className="flex items-center gap-3" ml-50>
          <Button children="Dashboard" />
          <Button children="Kurset" />
          <Button children="Grupet" />
        </div>
      </div>
      <div className="relative z-10 px-4 pb-10 pt-4 sm:px-8">
        <CardHolder />
      </div>
    </main>
  );
}

export default Admin;
