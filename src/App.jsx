import {Routes,Route} from "react-router-dom"
import './App.css'
import Admin from "./pages/Admin"
import Instructor from "./pages/Instructor"
import Student from "./pages/Student"

function App() {
 

  return (
    <>
    <Routes>
      <Route path="/" element={<Admin/>} />
      <Route path="/instructor" element={<Instructor/>} />
      <Route path="/student" element={<Student/>} />
      
    </Routes>
      
    </>
  )
}

export default App
