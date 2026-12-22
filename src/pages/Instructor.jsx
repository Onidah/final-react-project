import React from 'react'
import Button from '../components/Button'
import CardHolder from '../components/CardHolder'

function Instructor() {
  return (
    <main>
      <div className="flex items-center gap-3 px-4 pt-5 sm:px-8">
     <Button>Ecuria</Button>
     <Button>Tema & Materialet</Button>
     <Button>Prezenca</Button>
    </div>
    
    <CardHolder/>
    </main>

  )
}

export default Instructor