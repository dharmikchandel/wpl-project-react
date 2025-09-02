import { BrowserRouter, Routes, Route } from 'react-router'
import './App.css'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Contact from './pages/Contact.jsx'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route index element={<Home />}/>
          <Route path="/menu" element={<Menu />}/>
          <Route path="/contact" element={<Contact />}/>
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
