import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Phone } from 'lucide-react';
import { hackathons, internships, profile, projects } from '../data/portfolio';

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-x-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-3xl" />
            </div>

            <div className="w-full max-w-4xl mx-4 md:mx-8 relative z-10">
                <div className="p-12 md:p-20 flex flex-col items-center text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-6xl md:text-8xl font-bold mb-4"
                    >
                        <span className="text-white">{profile.name.split(' ')[0]}</span>{' '}
                        <span className="gradient-text">{profile.name.split(' ')[1]}</span>
                    </motion.h1>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl md:text-2xl text-gray-300 font-medium mb-8"
                    >
                        {profile.title}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed mb-8"
                    >
                        {profile.about}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex justify-center gap-5 mb-8"
                    >
                        <a
                            href={`mailto:${profile.email}`}
                            className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-yellow-300 hover:bg-yellow-500/20 hover:border-yellow-500/30 hover:scale-110 transition-all"
                            title="Email Me"
                        >
                            <Mail className="w-6 h-6" />
                        </a>
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-yellow-300 hover:bg-yellow-500/20 hover:border-yellow-500/30 hover:scale-110 transition-all"
                            title="LinkedIn"
                        >
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a
                            href={profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-yellow-300 hover:bg-yellow-500/20 hover:border-yellow-500/30 hover:scale-110 transition-all"
                            title="GitHub"
                        >
                            <Github className="w-6 h-6" />
                        </a>
                        <a
                            href={`tel:${profile.phone}`}
                            className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-yellow-300 hover:bg-yellow-500/20 hover:border-yellow-500/30 hover:scale-110 transition-all"
                            title={profile.phone}
                        >
                            <Phone className="w-6 h-6" />
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex justify-center gap-8 md:gap-16 flex-wrap"
                    >
                        {[
                            { value: `${projects.length}+`, label: 'Projects' },
                            { value: `${hackathons.length}`, label: 'Hackathons' },
                            { value: `${internships.length}`, label: 'Internship' },
                            { value: 'Strong', label: 'Academics' },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center">
                                <p className="text-3xl md:text-4xl font-bold text-yellow-300">{stat.value}</p>
                                <p className="text-gray-400 text-sm">{stat.label}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
