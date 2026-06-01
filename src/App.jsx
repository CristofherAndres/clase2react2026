import { useState } from "react"

const Saludar = ({ nombre, anioNac }) => {
  const calcularEdad = () => new Date().getFullYear() - anioNac
  return (
    <div>
      <h1>Hola {nombre}, tu tienes {calcularEdad()} años. </h1>
    </div>
  )
}

const App = () => {

  const [contador, setContador] = useState(0)

  const contarClick = () => {
    setContador(contador + 1)
  }

  return (
    <div>
      <h1>El contador es: {contador}</h1>

      <button onClick={contarClick} >Sumar +1</button>

    </div>
  )
}

export default App