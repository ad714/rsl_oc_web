import React from 'react'
import { Trophy, TrendingUp, Users, Calendar, ArrowRight, Zap, Globe } from 'lucide-react'
import { Link } from 'react-router-dom'
import ongoingData from '../data/ongoing.json'
import upcomingData from '../data/upcoming.json'
import statsData from '../data/stats.json'
import rslWebHead from '../components/logo/rsl_web_head.png'

const HomePage = () => {
    return (
        <div className="bg-slate-950 min-h-screen text-slate-100 pb-24">
            {/* Cinematic Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Cinematic Backdrop */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/assets/hero_bg.png"
                        className="w-full h-full object-cover opacity-50 scale-105"
                        alt="Cricket Stadium"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    <div className="absolute inset-0 bg-navy-base/20 backdrop-blur-[2px]" />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center pb-32">
                    <div className="inline-flex items-center space-x-2 bg-rsl-magenta/10 border border-rsl-magenta/20 px-4 py-2 rounded-full mb-8 backdrop-blur-md">
                        <Zap size={14} className="text-rsl-magenta fill-rsl-magenta" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-rsl-magenta">RSL-OC</span>
                    </div>

                    <div className="max-w-[280px] mx-auto mb-8 transform hover:scale-105 transition-transform duration-700">
                        <img src={rslWebHead} alt="RSL Web Head" className="w-full h-auto drop-shadow-[0_8px_30px_rgba(225,29,72,0.2)]" />
                    </div>

                    <h2 className="text-xl md:text-2xl text-rsl-orange font-black uppercase tracking-widest mb-4">
                        A WhatsApp-based International Cricket League Ecosystem
                    </h2>

                    <p className="text-lg md:text-xl text-slate-300 font-medium mb-12 max-w-3xl mx-auto tracking-tight leading-relaxed">
                        A community-driven platform featuring multiple international tournaments,
                        structured league formats, and high-octane cricket gaming leagues.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                        <Link to="/tournaments" className="px-10 py-4 brand-gradient text-white rounded-full font-black uppercase tracking-widest text-sm shadow-[0_5px_15px_rgba(225,29,72,0.3)] transition-all transform hover:-translate-y-1 hover:neon-glow-magenta">
                            Explore Tournaments
                        </Link>
                        <Link to="/teams" className="px-10 py-4 bg-transparent border-2 border-white/30 hover:border-rsl-cyan hover:bg-rsl-cyan/10 backdrop-blur-md text-white rounded-full font-black uppercase tracking-widest text-sm transition-all transform hover:-translate-y-1">
                            View International Teams
                        </Link>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
                    <div className="w-0.5 h-12 bg-gradient-to-b from-transparent to-rsl-magenta rounded-full" />
                </div>
            </section>

            <div className="container mx-auto px-4 -mt-24 relative z-20">
                <div className="grid md:grid-cols-3 gap-8 mb-24">
                    {/* Enhanced Reach Stats */}
                    {[
                        { label: 'Community', value: '280+', sub: 'Active Players', icon: <Users size={24} />, color: 'rsl-magenta' },
                        { label: 'Global Reach', value: '35', sub: 'International Teams', icon: <Globe size={24} />, color: 'rsl-orange' },
                        { label: 'Coming Soon', value: '---', sub: 'Future Stat', icon: <Zap size={24} />, color: 'emerald' }
                    ].map((stat, i) => (
                        <div key={i} className="glass-card card-hover-glow group transition-all p-8">
                            <div className="flex items-center space-x-4 mb-6">
                                <div className={`p-4 bg-white/5 rounded-2xl text-white group-hover:scale-110 transition-transform`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-500 uppercase text-[10px] tracking-[0.2em]">{stat.label}</h3>
                                    <p className="text-3xl font-black tracking-tighter text-white">{stat.value}</p>
                                </div>
                            </div>
                            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-none bg-slate-100/5 inline-block px-2 py-1 rounded">{stat.sub}</p>
                        </div>
                    ))}
                </div>

                {/* Dynamic Content Sections */}
                <div className="grid lg:grid-cols-2 gap-20">
                    <section>
                        <div className="flex items-center justify-between mb-12">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-1 bg-rsl-magenta rounded-full" />
                                <h2 className="text-4xl font-black uppercase tracking-tighter">Live Series</h2>
                            </div>
                            <TrendingUp className="text-rsl-magenta animate-pulse" />
                        </div>

                        <div className="space-y-6">
                            {ongoingData.map(item => (
                                <div key={item.id} className="glass-card p-6 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-all border-l-4 border-l-rsl-magenta">
                                    <div className="flex items-center space-x-6">
                                        <div className="w-14 h-14 bg-rsl-magenta/10 rounded-2xl flex items-center justify-center text-rsl-magenta text-2xl">
                                            {item.id === 'asia-cup' ? <Globe size={28} /> :
                                                item.id === 'ecc' ? <Globe size={28} className="rotate-12" /> :
                                                    item.id === 'acc' ? <Globe size={28} className="-rotate-12" /> :
                                                        item.id === 'anc' ? <Globe size={28} className="rotate-45" /> :
                                                            <Trophy size={28} />}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white group-hover:text-rsl-magenta transition-colors uppercase tracking-tight">{item.name}</h4>
                                            <p className="text-xs text-slate-500 font-black uppercase tracking-widest">{item.status}</p>
                                        </div>
                                    </div>
                                    <ArrowRight className="text-slate-700 group-hover:text-white transition-colors" size={20} />
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <div className="flex items-center justify-between mb-12">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-1 bg-rsl-orange rounded-full" />
                                <h2 className="text-4xl font-black uppercase tracking-tighter">Upcoming</h2>
                            </div>
                            <Calendar className="text-rsl-orange" />
                        </div>

                        <div className="space-y-6">
                            {upcomingData.map(item => (
                                <div key={item.id} className="glass-card p-8 relative overflow-hidden group hover:border-rsl-orange/50 transition-all">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-rsl-orange/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-rsl-orange/20 transition-all" />
                                    <div className="relative z-10">
                                        <h4 className="text-2xl font-black text-white mb-2 leading-tight uppercase tracking-tight italic">{item.name}</h4>
                                        <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-sm">{item.details}</p>
                                        <div className="mt-6 flex items-center space-x-4">
                                            <span className="text-[10px] font-black uppercase text-rsl-orange tracking-[0.2em] bg-rsl-orange/10 px-3 py-1 rounded-full">Official Slot</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default HomePage
