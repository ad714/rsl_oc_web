import React from 'react'
import winnersData from '../data/winners.json'
import teamsData from '../data/teams.json'
import { Trophy, History, Star, Award, Shield } from 'lucide-react'
import * as Flags from 'country-flag-icons/react/3x2'

const HonoursBoardPage = () => {
    // Create a mapping from team name to country code
    const nameToCode = teamsData.reduce((acc, team) => {
        acc[team.name.toUpperCase()] = team.code
        return acc
    }, {})

    // Custom overrides for common shorthand names in winnersData
    const teamOverrides = {
        'ENG': 'GB',
        'ENGLAND': 'GB',
        'SRILANKA': 'LK',
        'SRI LANKA': 'LK',
        'USA': 'US',
        'INDIA': 'IN',
        'PAKISTAN': 'PK',
        'BANGLADESH': 'BD',
        'AUSTRALIA': 'AU',
        'OMAN': 'OM',
        'KENYA': 'KE',
        'CANADA': 'CA',
        'UGANDA': 'UG',
        'BERMUDA': 'BM',
        'NAMIBIA': 'NA',
        'SOUTH AFRICA': 'ZA',
        'ZIMBABWE': 'ZW',
        'NETHERLANDS': 'NL',
        'UAE': 'AE',
        'ITALY': 'IT',
        'NEPAL': 'NP',
        'IRELAND': 'IE',
        'AFGHANISTAN': 'AF',
        'SCOTLAND': 'GB'
    }

    Object.assign(nameToCode, teamOverrides)

    const getFlag = (name) => {
        if (!name) return null
        const code = nameToCode[name.toUpperCase()]
        if (!code) return null
        const Flag = Flags[code]
        return Flag ? <Flag className="w-6 h-4 rounded-sm shadow-sm inline-block mr-2 align-middle border border-white/10" /> : null
    }

    // Actual data structure: winner, winnerCaptain, runnerUp, runnerUpCaptain, tournament, year
    const groupedWinners = winnersData.reduce((acc, current) => {
        if (!acc[current.year]) {
            acc[current.year] = []
        }
        acc[current.year].push(current)
        return acc
    }, {})

    const years = Object.keys(groupedWinners).sort((a, b) => {
        const yearA = parseInt(a.split('-')[0])
        const yearB = parseInt(b.split('-')[0])
        return yearB - yearA
    })

    return (
        <div className="bg-slate-950 min-h-screen text-slate-100 pb-24 pt-32">
            <div className="container mx-auto px-4">
                <header className="mb-24 relative">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-1 bg-rsl-magenta rounded-full" />
                        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic">
                            Honours <span className="text-rsl-magenta">Board</span>
                        </h1>
                    </div>
                    <p className="text-slate-400 max-w-2xl text-lg font-medium tracking-tight leading-relaxed">
                        A chronological breakdown of tournament winners and runners-up.
                        Preserving the legacy of teams and captains across the RSL-OC era.
                    </p>
                </header>

                <div className="relative">
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-rsl-magenta via-rsl-orange to-transparent opacity-20 hidden md:block" />

                    <div className="space-y-32">
                        {years.map((year, yearIdx) => (
                            <div key={year} className="relative">
                                <div className="flex md:justify-center mb-16 relative z-10">
                                    <div className="px-8 py-3 bg-rsl-magenta/10 border border-rsl-magenta/20 backdrop-blur-xl rounded-full">
                                        <span className="text-2xl font-black italic tracking-tighter text-rsl-magenta">{year} CAMPAIGNS</span>
                                    </div>
                                </div>

                                <div className="grid gap-12">
                                    {groupedWinners[year].map((item, idx) => (
                                        <div
                                            key={`${year}-${idx}`}
                                            className={`flex flex-col md:flex-row items-center gap-12 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                                }`}
                                        >
                                            <div className="flex-1 w-full">
                                                <div className="glass-card group hover:border-rsl-magenta/50 transition-all p-10 relative overflow-hidden">
                                                    <div className="absolute -right-12 -top-12 w-48 h-48 bg-rsl-magenta/5 rounded-full blur-3xl group-hover:bg-rsl-magenta/10 transition-all" />

                                                    <div className="flex items-start justify-between mb-8">
                                                        <div className="max-w-[80%]">
                                                            <div className="flex items-center space-x-3 text-rsl-magenta mb-2">
                                                                <Star size={18} fill="currentColor" />
                                                                <span className="text-[10px] font-black uppercase tracking-[0.4em]">{item.tournament}</span>
                                                            </div>
                                                            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-tight italic truncate">
                                                                {getFlag(item.winner)}
                                                                {item.winner}
                                                            </h3>
                                                        </div>
                                                        <Trophy size={48} className="text-rsl-magenta animate-pulse shrink-0" />
                                                    </div>

                                                    <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                                                        <div>
                                                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Captained By</p>
                                                            <p className="text-lg font-bold text-white uppercase italic truncate">@{item.winnerCaptain}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Status</p>
                                                            <p className="text-lg font-bold text-rsl-magenta uppercase italic">Champion</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="hidden md:flex items-center justify-center relative z-10">
                                                <div className="w-12 h-12 rounded-full border-4 border-slate-950 bg-rsl-orange shadow-[0_0_20px_rgba(245,158,11,0.5)] flex items-center justify-center text-slate-950">
                                                    <Trophy size={20} />
                                                </div>
                                            </div>

                                            <div className="flex-1 w-full">
                                                <div className="glass-card group p-10 border-white/5 bg-white/2 hover:bg-white/5 transition-all">
                                                    <div className="flex items-center space-x-3 text-slate-500 mb-4">
                                                        <Award size={18} />
                                                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Finalist</span>
                                                    </div>
                                                    <h4 className="text-2xl font-black text-slate-300 uppercase tracking-tight italic mb-6 truncate">
                                                        {getFlag(item.runnerUp)}
                                                        {item.runnerUp}
                                                    </h4>
                                                    <div className="flex items-center space-x-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                                                        <History size={14} />
                                                        <span>By @{item.runnerUpCaptain}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <section className="mt-48 glass-card p-12 md:p-24 relative overflow-hidden border-white/5 text-center">
                    <div className="relative z-10 max-w-4xl mx-auto">
                        <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-8 italic leading-tight">Historical <span className="text-rsl-magenta">Registry</span></h2>
                        <p className="text-slate-400 text-xl leading-relaxed mb-12 font-medium">
                            The RSL-OC Honours Board documents official match outcomes.
                            It serves as a public record for the international cricket gaming community.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default HonoursBoardPage
