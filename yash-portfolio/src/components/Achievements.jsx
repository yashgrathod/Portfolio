import { motion } from 'framer-motion';
import { Trophy, Cloud, Star, Award, ExternalLink } from 'lucide-react';
import { achievements, achievementStats } from '../data/portfolio';

const iconMap = {
    trophy: Trophy,
    cloud: Cloud,
    star: Star,
    award: Award
};

export default function Achievements() {
    return (
        <section id="achievements" className="py-12 md:py-16 relative z-10">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center"
                >

                    <h2 className="section-title">Achievements</h2>
                    <p className="text-gray-400 mt-8 max-w-2xl mx-auto text-center">
                        Milestones across competitive coding, cloud certifications, and public recognition — reflecting consistent performance beyond the classroom.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
                    {achievements.map((achievement, index) => {
                        const Icon = iconMap[achievement.icon] || Star;

                        return (
                            <motion.div
                                key={achievement.title}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                className="glass-card flex items-start gap-6 group p-6 md:p-8 text-left h-full flex-col sm:flex-row"
                            >
                                <div className="w-20 h-20 bg-gradient-to-br from-yellow-400/20 to-yellow-600/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:from-yellow-400/30 group-hover:to-yellow-600/20 transition-all">
                                    <Icon className="w-10 h-10 text-yellow-300" />
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-yellow-300 transition-colors">
                                        {achievement.title}
                                    </h3>
                                    <p className="text-yellow-300 text-sm mb-3">{achievement.platform}</p>
                                    <p className="text-gray-400 text-sm md:text-base leading-relaxed">{achievement.description}</p>
                                    {achievement.link && (
                                        <a
                                            href={achievement.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-link inline-flex items-center gap-2 text-sm mt-auto pt-5"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            Read Coverage
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-white/5"
                >
                    {achievementStats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className="glass-card text-center p-6 md:p-8"
                        >
                            <p className="text-3xl font-bold gradient-text mb-2">{stat.value}</p>
                            <p className="text-gray-400">{stat.label}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section >
    );
}
