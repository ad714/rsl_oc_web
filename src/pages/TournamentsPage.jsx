import React from 'react'
import tournamentsData from '../data/tournaments.json'
import { Trophy, Globe, Zap, Target, Shield, ArrowRight } from 'lucide-react'

const TournamentsPage = () => {
    // Use 'type' for categorization based on actual JSON
    const categories = [...new Set(tournamentsData.map(t => t.type))]

    return (
        <div className="bg-slate-950 min-h-screen text-slate-100 pb-24 pt-32">
            <div className="container mx-auto px-4">
                <header className="mb-20">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-1 bg-rsl-magenta rounded-full" />
                        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">
                            RSL-OC <span className="text-rsl-magenta">Tournaments</span>
                        </h1>
                    </div>
                    <p className="text-slate-400 max-w-2xl text-lg font-medium tracking-tight leading-relaxed">
                        The full breadth of competitions under the RSL International Ecosystem.
                        Including official championships and sanctioned franchise leagues.
                    </p>
                </header>

                <div className="space-y-32">
                    {categories.map((category) => (
                        <section key={category}>
                            <div className="flex items-center space-x-6 mb-12">
                                <div className="p-4 bg-rsl-magenta/10 rounded-2xl text-rsl-magenta">
                                    {category === 'International' ? <Globe size={28} /> : <Zap size={28} />}
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight italic">{category}</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                                {tournamentsData
                                    .filter(t => t.type === category)
                                    .map((tournament) => (
                                        <div
                                            key={tournament.id}
                                            className="glass-card group p-10 relative overflow-hidden transition-all hover:bg-white/10 hover:border-rsl-magenta/30 cursor-pointer"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-rsl-magenta/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-rsl-magenta/20 transition-all" />

                                            <div className="relative z-10">
                                                <div className="flex items-center space-x-2 text-rsl-orange mb-4">
                                                    <Target size={14} />
                                                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">{tournament.formats.join(' / ')}</span>
                                                </div>

                                                <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4 leading-none group-hover:text-rsl-magenta transition-colors italic">
                                                    {tournament.name}
                                                </h3>

                                                <p className="text-slate-400 text-sm font-medium leading-relaxed mb-8 max-w-xs">
                                                    {tournament.description}
                                                </p>

                                                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">Active Editions</span>
                                                        <span className="text-sm font-black text-white truncate max-w-[150px]">{tournament.years.join(', ')}</span>
                                                    </div>
                                                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-slate-500 group-hover:text-white group-hover:bg-rsl-magenta transition-all">
                                                        <ArrowRight size={18} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </section>
                    ))}
                </div>

                <section className="mt-40 glass-card p-12 border-rsl-orange/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-rsl-orange/5 rounded-full blur-[80px] -mr-32 -mt-32" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="flex-1">
                            <div className="flex items-center space-x-3 text-rsl-orange mb-4">
                                <Shield size={24} />
                                <span className="text-xs font-black uppercase tracking-[0.4em]">Official Tier Structure</span>
                            </div>
                            <h2 className="text-3xl font-black uppercase tracking-tight italic mb-4">Quality <span className="text-rsl-orange">Assurance</span></h2>
                            <p className="text-slate-400 font-medium">
                                All tournaments listed in the matrix follow RSL-OC official gameplay regulations and fair-play protocols.
                                Tiers are assigned based on the scale of participation and historical significance.
                            </p>
                        </div>
                        <div className="flex space-x-2">
                            <div className="px-6 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-400">Verified</div>
                            <div className="px-6 py-2 bg-rsl-magenta/10 rounded-full border border-rsl-magenta/20 text-[10px] font-black uppercase tracking-widest text-rsl-magenta">Sanctioned</div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default TournamentsPage
