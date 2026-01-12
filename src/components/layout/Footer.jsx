import React from 'react'
import { Award, Mail, MessageSquare, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'
import rslLogo from '../logo/rsl_logo.png'

const Footer = () => {
    return (
        <footer className="bg-slate-950 border-t border-white/5 pt-20 pb-10 mt-20">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-2">
                        <div className="flex items-center space-x-4 mb-6">
                            <div className="w-12 h-12">
                                <img src={rslLogo} alt="RSL Logo" className="w-full h-full object-contain" />
                            </div>
                            <span className="font-black text-2xl tracking-tighter text-white">RSL-OC</span>
                        </div>
                        <p className="text-slate-400 max-w-sm leading-relaxed mb-6">
                            A WhatsApp-based International Cricket League Ecosystem.
                            A community-run cricket league dedicated to international gaming.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-rsl-magenta/10 hover:text-rsl-magenta transition-all">
                                <MessageSquare size={20} />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-rsl-magenta/10 hover:text-rsl-magenta transition-all">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase text-sm tracking-widest mb-6 border-b border-rsl-magenta/30 pb-2 inline-block">Quick Links</h4>
                        <ul className="space-y-4 text-slate-400 text-sm font-bold">
                            <li><Link to="/" className="hover:text-rsl-magenta transition-colors">Home</Link></li>
                            <li><Link to="/tournaments" className="hover:text-rsl-magenta transition-colors">Tournaments</Link></li>
                            <li><Link to="/honours-board" className="hover:text-rsl-magenta transition-colors">Honours Board</Link></li>
                            <li><Link to="/teams" className="hover:text-rsl-magenta transition-colors">International Teams</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase text-sm tracking-widest mb-6 border-b border-rsl-orange/30 pb-2 inline-block">Integrity Protocol</h4>
                        <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                            <div className="flex items-center space-x-2 text-rsl-orange mb-2">
                                <Shield size={16} />
                                <span className="text-[10px] font-black uppercase">Official Protocol</span>
                            </div>
                            <p className="text-[11px] text-slate-500 leading-tight">
                                All matches and results documented are verified by RSL-OC moderators. Statistics are manually curated.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase font-black tracking-widest text-slate-600">
                    <p>© 2026 RSL-OC. ALL RIGHTS RESERVED.</p>
                    <p>ESTABLISHED 2021 • DEDICATED TO THE SPIRIT OF CRICKET</p>
                    <div className="flex space-x-6 italic">
                        <span className="text-rsl-magenta/50">BRAND v4.0</span>
                        <span>NO COOKIES • NO TRACKING</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
