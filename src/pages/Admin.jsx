import React from 'react'
import { Link } from 'react-router-dom'



function Admin() {
  return (
    <div>
     <Link to="/admin">
     <button>Admin</button>
     </Link>
    </div>
  )
}

export default Admin