import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Loader from './components/Loader'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import HtmlProject from './pages/HtmlProject'
import DesignProject from './pages/DesignProject'
import ProjectsPage from './pages/ProjectsPage'
import SkillsPage from './pages/SkillsPage'
import CarDetail from './pages/CarDetail'
import Gaming from './pages/hobbies/Gaming'
import GameDetail from './pages/hobbies/GameDetail'
import Books from './pages/hobbies/Books'
import Music from './pages/hobbies/Music'
import Travel from './pages/hobbies/Travel'
import Tech from './pages/hobbies/Tech'
import './App.css'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <BrowserRouter>
      {loading ? (
        <Loader />
      ) : (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects/frontend" element={<HtmlProject />} />
            <Route path="/projects/design" element={<DesignProject />} />
            <Route path="/projects/loyihalar" element={<ProjectsPage />} />
            <Route path="/projects/skills" element={<SkillsPage />} />
            <Route path="/cars/:carId" element={<CarDetail />} />
            <Route path="/hobbies/gaming" element={<Gaming />} />
            <Route path="/hobbies/gaming/:gameId" element={<GameDetail />} />
            <Route path="/hobbies/books" element={<Books />} />
            <Route path="/hobbies/music" element={<Music />} />
            <Route path="/hobbies/travel" element={<Travel />} />
            <Route path="/hobbies/tech" element={<Tech />} />
          </Routes>
        </>
      )}
    </BrowserRouter>
  )
}
