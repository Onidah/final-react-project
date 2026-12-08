import React from 'react'
import { Link } from 'react-router-dom'

function Student() {
  return (
    <div>
         <Link to="/student">
             <button>Student</button>
             </Link>
    </div>
  )
}

export default Student