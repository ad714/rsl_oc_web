import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import TournamentsPage from './pages/TournamentsPage'
import HonoursBoardPage from './pages/HonoursBoardPage'
import SeasonsPage from './pages/SeasonsPage'
import TeamsPage from './pages/TeamsPage'
import ScrollToTop from './components/utils/ScrollToTop'

function App() {
    return (
        <Router>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen bg-slate-950 selection:bg-amber-500/30">
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/tournaments" element={<TournamentsPage />} />
                        <Route path="/honours-board" element={<HonoursBoardPage />} />
                        <Route path="/seasons" element={<SeasonsPage />} />
                        <Route path="/teams" element={<TeamsPage />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    )
}

export default App
