import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ThemeSwitcher from './ThemeSwitcher'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <ThemeSwitcher/>
      </div>
    </>
  )
}

export default App
