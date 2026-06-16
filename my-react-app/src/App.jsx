import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 style={colour="red" , margin="auto"}>Hello world!</h1>
      <p style={{text: "center"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus maiores, neque doloremque rerum natus aliquam cupiditate, quod est dolor dolores, molestiae eos ipsum suscipit eveniet inventore vero porro in iste!</p>
    </>
  )
}

export default App
