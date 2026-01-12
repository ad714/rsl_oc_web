import React from 'react'
import seasonsData from '../data/seasons.json'
import { Calendar, TrendingUp, Trophy, ArrowRight, BookOpen, Layers, CheckCircle2 } from 'lucide-react'

const SeasonsPage = () => {
    return (
        <div className="bg-slate-950 min-h-screen text-slate-100 pb-24 pt-40">
            <div className="container mx-auto px-4">
                <header className="max-w-4xl mb-32 relative">
                    <div className="flex items-center space-x-3 mb-6 relative z-10">
                        <Layers size={20} className="text-rsl-magenta" />
                        <span className="text-xs font-black uppercase tracking-[0.5em] text-rsl-magenta">Archive</span>
                    </div>
                    <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter mb-8 italic leading-[0.85]">
                        RSL <span className="text-rsl-magenta">Seasons</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-400 font-medium leading-relaxed tracking-tight max-w-3xl">
                        A retrospective look at the consolidated eras of RSL activity.
                        Giving each season identity and chronicling its history.
                    </p>
                </header>

                <div className="grid gap-20">
                    {seasonsData.map((season, idx) => (
                        <div key={season.id} className="relative group">
                            <div className="grid lg:grid-cols-2 gap-12 items-center">
                                <div className="glass-card p-12 md:p-16 border-white/5 hover:border-rsl-magenta/30 transition-all relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rsl-magenta/5 rounded-full blur-[100px] -mr-64 -mt-64 group-hover:bg-rsl-magenta/10 transition-all" />

                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-8">
                                            <div className="px-5 py-2 bg-rsl-magenta/10 rounded-full border border-rsl-magenta/20">
                                                <span className="text-xs font-black text-rsl-magenta uppercase tracking-[0.3em]">{season.status}</span>
                                            </div>
                                            <span className="text-2xl font-black text-white/10 uppercase italic tracking-tighter">ERA {season.id.toUpperCase()}</span>
                                        </div>

                                        <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-8 leading-none italic group-hover:text-rsl-magenta transition-colors">
                                            {season.name}
                                        </h2>

                                        <p className="text-slate-400 text-lg font-medium leading-relaxed mb-12">
                                            {season.description}
                                        </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10 border-t border-white/5">
                                            {season.highlights.map((highlight, hIdx) => (
                                                <div key={hIdx}>
                                                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">{highlight.label}</p>
                                                    <div className="flex items-center space-x-2 text-white">
                                                        <CheckCircle2 size={16} className="text-rsl-orange" />
                                                        <span className="font-bold uppercase italic">{highlight.value}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className={`${idx % 2 === 0 ? 'lg:order-first' : ''} space-y-8`}>
                                    <div className="flex items-center space-x-4 mb-2">
                                        <Calendar className="text-rsl-magenta" size={24} />
                                        <span className="text-2xl font-black italic tracking-tighter uppercase">Active Period</span>
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-slate-500 font-black uppercase text-xs tracking-widest">Era Milestones</h4>
                                        <div className="flex flex-wrap gap-3">
                                            {['Data Logging', 'Network Expansion', 'Verified Legacy'].map(m => (
                                                <span key={m} className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">
                                                    {m}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="pt-10">
                                        <button className="flex items-center space-x-4 group/btn">
                                            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover/btn:bg-rsl-magenta group-hover/btn:border-rsl-magenta transition-all">
                                                <ArrowRight />
                                            </div>
                                            <span className="font-black uppercase tracking-widest text-xs border-b border-transparent group-hover/btn:border-rsl-magenta transition-all">Explore Era Details</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <section className="mt-48 glass-card p-12 md:p-24 border-white/5 bg-gradient-to-br from-white/5 to-transparent flex flex-col items-center text-center">
                    <BookOpen size={48} className="text-rsl-magenta mb-8" />
                    <h3 className="text-4xl font-black uppercase tracking-tighter mb-6 italic">The Archive is <span className="text-rsl-magenta">Expanding</span></h3>
                    <p className="text-slate-400 text-lg max-w-2xl mb-12 font-medium leading-relaxed">
                        We are currently digitizing the pre-2021 match logs to provide a complete narrative history of the RSL community's evolution.
                        Expect deeper statistical integration in future updates.
                    </p>
                    <div className="flex space-x-4">
                        <div className="w-1 h-8 bg-rsl-magenta rounded-full opacity-20" />
                        <div className="w-1 h-8 bg-rsl-orange rounded-full opacity-40" />
                        <div className="w-1 h-8 bg-rsl-yellow rounded-full opacity-60" />
                    </div>
                </section>
            </div>
        </div>
    )
}

export default SeasonsPage
