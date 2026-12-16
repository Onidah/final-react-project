import "./App.css";
import Navbar from "./components/Navbar";
import Instructor from "./pages/Instructor";
import Student from "./pages/student";
import Admin from "./pages/Admin";
import { Routes, Route } from "react-router-dom";


function App() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-purple-50/60 to-indigo-100/50 text-zinc-900 selection:bg-violet-600 selection:text-white">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-purple-400/15 blur-[110px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-5 sm:px-8">
        <Navbar />
      </div>

      
      <div className="relative z-10 px-4 py-4 sm:px-8">
        <Routes>
          <Route path="/" element={<Admin />} />
          <Route path="/instructor" element={<Instructor />} />
          <Route path="/register" element={<Student />} />
        </Routes>
      </div>

     
    </main>
  );
}

export default App;
