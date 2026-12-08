import React from "react";
import { Link } from "react-router-dom";

function Instructor() {
  return (
    <div>
      <Link to="/instructor">
        <button>Instruktori</button>
      </Link>
    </div>
  );
}

export default Instructor;
