import React from 'react'
import teamsData from '../data/teams.json'
import { Globe, Award, Shield, User, ArrowRight } from 'lucide-react'
import * as Flags from 'country-flag-icons/react/3x2'

const TeamsPage = () => {
    return (
        <div className="bg-slate-950 min-h-screen text-slate-100 pb-24 pt-32">
            <div className="container mx-auto px-4">
                <header className="mb-20">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-1 bg-rsl-magenta rounded-full" />
                        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">
                            National <span className="text-rsl-magenta">Registry</span>
                        </h1>
                    </div>
                    <p className="text-slate-400 max-w-2xl text-lg font-medium tracking-tight leading-relaxed">
                        The comprehensive ledger of 35 nations that define the RSL International Ecosystem.
                        An ever-growing community united by the spirit of cricket.
                    </p>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {teamsData.map((team) => {
                        const Flag = Flags[team.code]
                        const TileContent = (
                            <div
                                key={team.name}
                                className="glass-card group p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer hover:bg-white/10 hover:border-rsl-magenta/30 group relative overflow-hidden h-full"
                            >
                                {/* Subtle background glow */}
                                <div className="absolute inset-0 bg-gradient-to-b from-rsl-magenta/0 to-rsl-magenta/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                                {team.url && (
                                    <div className="absolute top-3 right-3 text-rsl-magenta opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowRight size={16} className="-rotate-45" />
                                    </div>
                                )}

                                <div className="relative z-10 w-full flex flex-col items-center">
                                    <div className="w-20 h-auto mb-6 transform group-hover:scale-110 transition-transform duration-500 rounded-lg shadow-2xl border border-white/10">
                                        {Flag ? (
                                            <Flag className="w-full h-full object-cover rounded shadow-sm" />
                                        ) : (
                                            <div className="w-20 h-14 bg-slate-800 flex items-center justify-center font-black text-slate-600 rounded">
                                                {team.code}
                                            </div>
                                        )}
                                    </div>

                                    <div className="text-[10px] font-black text-rsl-orange/50 uppercase tracking-[0.3em] mb-1 group-hover:text-rsl-orange transition-colors">
                                        {team.code}
                                    </div>

                                    <h3 className="font-black text-lg text-white uppercase tracking-tighter mb-4 group-hover:text-rsl-magenta transition-colors leading-tight">
                                        {team.name}
                                    </h3>

                                    <div className="flex space-x-2 pt-6 border-t border-white/5 w-full justify-center opacity-30 group-hover:opacity-100 transition-opacity">
                                        <div className="p-2 bg-white/5 rounded-lg text-slate-400">
                                            <User size={14} />
                                        </div>
                                        <div className="p-2 bg-white/5 rounded-lg text-slate-400">
                                            <Shield size={14} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )

                        return team.url ? (
                            <a
                                key={team.name}
                                href={team.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block h-full"
                            >
                                {TileContent}
                            </a>
                        ) : (
                            <div key={team.name} className="block h-full">
                                {TileContent}
                            </div>
                        )
                    })}
                </div>

                {/* Legacy Statement */}
                <section className="mt-32 glass-card p-12 md:p-20 relative overflow-hidden border-rsl-magenta/20">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-rsl-magenta/5 rounded-full blur-[100px] -mr-48 -mt-48" />

                    <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="flex items-center space-x-3 text-rsl-magenta mb-6">
                                <Award size={32} />
                                <span className="text-xs font-black uppercase tracking-[0.4em]">Future Roadmap</span>
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 italic">Expanding the <span className="text-rsl-magenta">Registry</span></h2>
                            <p className="text-slate-400 text-lg leading-relaxed mb-8 font-medium">
                                We are working towards a comprehensive database for every participating national team.
                                This will include rosters, historical stats, and achievement logs in future updates.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Player Data', sub: 'Future Update' },
                                { label: 'Team Stats', sub: 'Historical Logs' },
                                { label: 'Honors', sub: 'Nation Trophies' },
                                { label: 'Rosters', sub: 'Active Squads' }
                            ].map((item, i) => (
                                <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{item.sub}</p>
                                    <h4 className="text-white font-black text-sm uppercase tracking-tight">{item.label}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default TeamsPage
