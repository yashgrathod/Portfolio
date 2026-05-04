import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolio';
import ProjectArtwork from './ProjectArtwork';

export default function Projects() {
    return (
        <section id="projects" className="py-12 md:py-16 relative z-10">
            <div className="container mx-auto px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center"
                >

                    <h2 className="section-title mx-auto">Featured Projects</h2>
                    <p className="text-gray-400 mt-8 max-w-2xl text-center">
                        A selection of builds across AI, full-stack web development, cloud infrastructure, and interactive experiences — each representing a real problem solved with clean engineering.
                    </p>
                </motion.div>

                <div style={{ height: '28px' }}></div>

                <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className="glass-card group hover:border-yellow-500/30 overflow-hidden flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] rounded-[28px] p-6 md:p-8 gap-4"
                        >
                            <div className="h-56 w-full bg-zinc-900/50 relative overflow-hidden group-hover:bg-zinc-900/70 transition-colors rounded-2xl shrink-0">
                                <ProjectArtwork project={project} />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-70 pointer-events-none" />
                            </div>

                            <div className="flex flex-col flex-grow">
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <span className="text-yellow-300/60 text-sm">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <h3 className="text-xl font-bold text-white mt-1 group-hover:text-yellow-300 transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-2">{project.teamSize}</p>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-yellow-300 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                </div>

                                <p className="text-gray-300 mb-6 leading-relaxed text-left text-base">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-3 my-6">
                                    {project.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs font-medium text-yellow-300 bg-yellow-500/10 rounded-full border border-yellow-500/20 px-4 py-2"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <ul className="list-none ml-0">
                                    {project.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-gray-400 text-sm md:text-base leading-relaxed text-left mb-3">
                                            <span className="text-yellow-300 mt-1.5 text-xs shrink-0">•</span>
                                            <div className="flex-1">{feature}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-auto border-t border-yellow-500/10 flex gap-6 flex-wrap pt-6">
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link flex items-center gap-2 text-sm"
                                >
                                    <Github className="w-4 h-4" />
                                    View Code
                                </a>
                                {project.deployed && (
                                    <a
                                        href={project.demoUrl || '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link flex items-center gap-2 text-sm"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        Live Demo
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div >
        </section >
    );
}
