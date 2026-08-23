import { useState } from 'react'
import './App.css'

function App() {

  const [contador, setContador] = useState<number>(0);

  

  function adicionar(){

setContador(
      contador +1
    )
  }

  function diminuir(){

    
    if (contador === 0) {
      return
    }
     setContador(
        contador -1
      )
  }

  return(
    <div className='container'>

      <h1>Contador de Frequencia</h1>

      
   <button
   className='diminuir'
    onClick={diminuir}
    >
      -
    </button>

    <button
    onClick={adicionar}
    className='adicionar'
    >
      +
    </button>

    <span
    className='contador'>
      {contador}
    </span>



    
   </div>
  )
  
}

export default App
