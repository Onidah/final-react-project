import { Routes, Route, Link } from "react-router-dom";
import Admin from "../pages/Admin";
import Instructor from "../pages/Instructor";
import Student from "../pages/Student";

function Navbar() {
  return (
    <div>
      <div className="flex items-center justify-evenly py-4 bg-white shadow-sm">
        <div>
          <h2 className="text-3xl font-bold text-[#6B8E5A]">Unity Tech Hub</h2>
        </div>
        <div>
          <nav className="flex gap-2 p-1.5 rounded-xl bg-[#E8EFE3]">
            <Link to="/admin">
              <button className="px-5 py-2 rounded-lg text-sm font-semibold text-[#3F5A33] hover:bg-[#87A96B] hover:text-white transition cursor-pointer">
                Admin
              </button>
            </Link>
            <Link to="/instructor">
              <button className="px-5 py-2 rounded-lg text-sm font-semibold text-[#3F5A33] hover:bg-[#87A96B] hover:text-white transition cursor-pointer">
                Instructor
              </button>
            </Link>
            <Link to="/student">
              <button className="px-5 py-2 rounded-lg text-sm font-semibold text-[#3F5A33] hover:bg-[#87A96B] hover:text-white transition cursor-pointer">
                Student
              </button>
            </Link>
          </nav>
        </div>
      </div>

      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/instructor" element={<Instructor />} />
        <Route path="/student" element={<Student />} />
      </Routes>
    </div>
  );
}

export default Navbar;