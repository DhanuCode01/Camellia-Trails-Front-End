import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Login from './pages/login/Login.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes path="/*">
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/*' element={<Home/>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
