import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Trophy, Home, Calendar, Layers, Globe } from 'lucide-react'
import rslLogo from '../logo/rsl_logo.png'

const Navbar = () => {
    const location = useLocation()

    const navLinks = [
        { name: 'Home', path: '/', icon: <Home size={18} /> },
        { name: 'Tournaments', path: '/tournaments', icon: <Calendar size={18} /> },
        { name: 'Honours Board', path: '/honours-board', icon: <Trophy size={18} /> },
        { name: 'Seasons', path: '/seasons', icon: <Layers size={18} /> },
        { name: 'Teams', path: '/teams', icon: <Globe size={18} /> },
    ]

    return (
        <nav className="fixed top-0 left-0 right-0 z-[100] px-4 py-4">
            <div className="container mx-auto">
                <div className="glass-card bg-white/5 backdrop-blur-2xl border-white/10 px-6 py-2 shadow-2xl flex justify-between items-center rounded-2xl">
                    <Link to="/" className="flex items-center space-x-3 group">
                        <div className="w-10 h-10 group-hover:scale-110 transition-transform">
                            <img src={rslLogo} alt="RSL Logo" className="w-full h-full object-contain" />
                        </div>
                        <span className="font-black text-xl tracking-tighter text-white uppercase italic">RSL-OC</span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${location.pathname === link.path
                                    ? 'bg-rsl-magenta/10 text-rsl-magenta shadow-[inset_0_0_10px_rgba(225,29,72,0.1)] border-b-2 border-rsl-cyan'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {link.icon}
                                <span>{link.name}</span>
                            </Link>
                        ))}
                    </div>

                    <button className="md:hidden text-white p-2">
                        <div className="w-6 h-0.5 bg-white mb-1"></div>
                        <div className="w-6 h-0.5 bg-white mb-1"></div>
                        <div className="w-6 h-0.5 bg-white"></div>
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
