import { motion } from 'framer-motion';
import { Trophy, Calendar, Target, Award, ExternalLink } from 'lucide-react';
import { hackathons } from '../data/portfolio';

const statusColors = {
    Semifinalist: "text-green-300 bg-green-500/10 border-green-500/20",
    Finalist: "text-blue-300 bg-blue-500/10 border-blue-500/20",
    "24-Hour Build": "text-orange-300 bg-orange-500/10 border-orange-500/20",
    Winner: "text-yellow-300 bg-yellow-500/10 border-yellow-500/20"
};

export default function Hackathons() {
    return (
        <section id="hackathons" className="py-12 md:py-16 bg-[#0d0d0d] relative z-10">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center"
                >

                    <h2 className="section-title">Hackathons</h2>
                    <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-center">
                        Fast-paced engineering challenges that put system design, model training, and cross-layer problem solving under real event constraints.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                    {hackathons.map((hackathon, index) => (
                        <motion.div
                            key={hackathon.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            whileHover={{ y: -5 }}
                            className="glass-card relative overflow-hidden group p-6 md:p-8 text-left flex flex-col"
                        >
                            <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Trophy className="w-20 h-20 text-yellow-300" />
                            </div>

                            <div className="relative flex flex-col flex-1">
                                <div className="flex items-center gap-3 flex-wrap mb-4">
                                    <Trophy className="w-6 h-6 text-yellow-300" />
                                    <span className={`rounded-full text-sm font-medium border px-3 py-1.5 ${statusColors[hackathon.status] || statusColors['24-Hour Build']}`}>
                                        {hackathon.status}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white pr-12 mb-3">{hackathon.name}</h3>

                                <div className="flex items-center gap-2 text-gray-400 text-sm mb-5">
                                    <Calendar className="w-4 h-4" />
                                    <span>{hackathon.date}</span>
                                </div>

                                <div className="bg-[#1b1b1b] rounded-xl border border-white/5 p-5 mb-5">
                                    <div className="flex items-start gap-2">
                                        <Target className="w-4 h-4 text-yellow-300 mt-1 shrink-0" />
                                        <div>
                                            <p className="text-yellow-300 font-medium mb-2 text-sm">Build Summary</p>
                                            <p className="text-gray-300 text-sm md:text-base leading-relaxed">{hackathon.summary}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 mb-6">
                                    <Award className="w-5 h-5 text-green-400 mt-0.5 shrink-0" />
                                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">{hackathon.achievement}</p>
                                </div>

                                <div className="flex flex-wrap gap-2.5 mb-6 mt-4">
                                    {hackathon.stack.map((item) => (
                                        <span key={item} className="font-medium text-gray-200 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs">
                                            {item}
                                        </span>
                                    ))}
                                </div>

                                {hackathon.projectLink && (
                                    <div className="mt-auto border-t border-yellow-500/10 pt-6 flex">
                                        <a
                                            href={hackathon.projectLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-link inline-flex items-center gap-2 text-sm"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            View Project
                                        </a>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section >
    );
}