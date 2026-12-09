import { Routes, Route, Link } from "react-router-dom";
import Admin from "../pages/Admin";
import Instructor from "../pages/Instructor";
import Student from "../pages/Student";

function Navbar() {
  return (
    <div>
      <div style={{
        display:"flex",
        alignItems:"center",
        justifyContent:"space-evenly"
      }}>
          <div>
            <h2>Unity Tech Hub</h2>
        </div>
        <div>
          <nav>
            <Link to="/admin">
              <button>Admin</button>
            </Link>
            <Link to="/instructor">
              <button>Instructor</button>
            </Link>
            <Link to="/student">
              <button>Student</button>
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
