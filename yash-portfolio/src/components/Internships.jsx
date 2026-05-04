import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle, ExternalLink } from 'lucide-react';
import { internships } from '../data/portfolio';

export default function Internships() {
    return (
        <section id="internships" className="py-12 md:py-16 relative z-20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center"
                >

                    <h2 className="section-title">Internships</h2>
                    <p className="text-gray-400 mt-8 max-w-2xl mx-auto text-center">
                        Hands-on professional experience delivering real products, optimizing performance, and aligning technical output with business and user requirements.
                    </p>
                </motion.div>

                <div className="space-y-8 mt-10" style={{ paddingBottom: '16px' }}>
                    {internships.map((internship, index) => (
                        <motion.div
                            key={internship.company}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.12 }}
                            className="glass-card p-6 md:p-8 flex flex-col gap-4 relative text-left"
                            style={{ borderRadius: '24px', overflow: 'visible' }}
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-yellow-500/10 to-transparent rounded-bl-full" />

                            <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400/20 to-yellow-600/10 rounded-2xl flex items-center justify-center shrink-0">
                                    <Briefcase className="w-8 h-8 text-yellow-300" />
                                </div>

                                <div className="flex-1">
                                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-white">{internship.company}</h3>
                                            <p className="text-yellow-300 mt-1">{internship.role}</p>
                                        </div>

                                        <div className="flex flex-wrap gap-2" style={{ position: 'relative', zIndex: 100 }}>
                                            <span className="tag">{internship.duration}</span>
                                            {internship.website && (
                                                <a
                                                    href={internship.website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="tag"
                                                >
                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                    Visit Site
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 text-gray-400 mb-4">
                                        <Calendar className="w-4 h-4" />
                                        <span>{internship.duration}</span>
                                    </div>

                                    <p className="text-gray-300 mb-4 leading-relaxed text-left text-sm md:text-base">{internship.description}</p>

                                    <div className="flex flex-wrap gap-3 my-6">
                                        {internship.stack.map((item) => (
                                            <span key={item} className="info-chip">
                                                {item}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="bg-[#1b1b1b] rounded-2xl p-5 border border-white/5">
                                        <h4 className="text-yellow-300 font-medium mb-4">Highlights</h4>
                                        <ul className="list-none ml-0">
                                            {internship.highlights.map((highlight, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm md:text-base leading-relaxed text-left mb-3">
                                                    <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                                                    <div className="flex-1">{highlight}</div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
