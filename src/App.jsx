import "./App.css";
import Navbar from "./components/Navbar";
import Instructor from "./pages/Instructor";
import Student from "./pages/student";
import Admin from "./pages/Admin";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Admin />} />
          <Route path="/instructor" element={<Instructor />} />
          <Route path="/register" element={<Student />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
