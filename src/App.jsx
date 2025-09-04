import { BrowserRouter, Routes, Route } from 'react-router'
import './App.css'
import Title from './components/Title.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Contact from './pages/Contact.jsx'

function App() {

  return (
    <>
      <BrowserRouter>
        <Title />
        <Navbar />
        <Routes>

          <Route index element={<Home />}/>
          <Route path="/menu" element={<Menu />}/>
          <Route path="/contact" element={<Contact />}/>

        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
