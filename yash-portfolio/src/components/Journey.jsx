import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Trophy, Code, Award, Rocket } from 'lucide-react';
import { journey } from '../data/portfolio';

const iconMap = {
    education: GraduationCap,
    work: Briefcase,
    achievement: Trophy,
    project: Code,
    milestone: Award
};

const typeColors = {
    education: "from-blue-500/20 to-blue-600/10 border-blue-500/30",
    work: "from-green-500/20 to-green-600/10 border-green-500/30",
    achievement: "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30",
    milestone: "from-purple-500/20 to-purple-600/10 border-purple-500/30",
    project: "from-orange-500/20 to-orange-600/10 border-orange-500/30"
};

const iconColors = {
    education: "text-blue-400",
    work: "text-green-400",
    achievement: "text-yellow-300",
    milestone: "text-purple-400",
    project: "text-orange-400"
};

export default function Journey() {
    return (
        <section id="journey" className="py-12 md:py-16 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-3xl" />

            <div className="w-full flex flex-col items-center px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >

                    <h2 className="section-title mx-auto">My Journey</h2>
                    <p className="text-gray-400 mt-8 max-w-2xl mx-auto">
                        From starting my B.Tech at University of Mumbai to shipping production-grade software, hackathon finals, and a professional internship — a timeline of the milestones that shaped my engineering path.
                    </p>
                </motion.div>

                <div className="relative max-w-4xl mx-auto flex flex-col items-center">
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-yellow-500/40 hidden md:block z-20" />

                    <div className="space-y-8 md:space-y-12 w-full">
                        {journey.map((item, index) => {
                            const Icon = iconMap[item.type] || Rocket;
                            const isLeft = index % 2 === 0;

                            return (
                                <motion.div
                                    key={`${item.year}-${item.title}`}
                                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.08 }}
                                    className={`relative flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                                >
                                    <div className={`w-full md:w-1/2 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                                        <div className={`glass-card p-6 md:p-8 bg-gradient-to-br ${typeColors[item.type]} flex flex-col sm:flex-row items-start text-left w-full gap-5`}>
                                            <div className={`w-12 h-12 rounded-xl bg-black/30 flex items-center justify-center shrink-0 ${iconColors[item.type]}`}>
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            <div className="flex flex-col gap-2 flex-1">
                                                <span className="text-yellow-300 font-bold text-lg">{item.year}</span>
                                                <h3 className="text-xl font-bold text-white leading-snug">{item.title}</h3>
                                                <p className="text-gray-300 leading-relaxed text-sm md:text-base">{item.description}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-yellow-300 rounded-full hidden md:block z-10">
                                        <div className="absolute inset-0 bg-yellow-300 rounded-full animate-ping opacity-20" />
                                        <div className={`absolute top-1/2 -translate-y-1/2 h-0.5 bg-yellow-500/30 ${isLeft ? 'right-full w-8 lg:w-16' : 'left-full w-8 lg:w-16'}`} />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
