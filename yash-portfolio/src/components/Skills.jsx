import { motion } from 'framer-motion';
import { Brain, BookOpen, Code, Database, LayoutGrid, Server, Sparkles, Wrench } from 'lucide-react';
import { skills } from '../data/portfolio';
import {
    DiCss3,
    DiGithubBadge,
    DiHtml5,
    DiJavascript1,
    DiMysql,
    DiNodejsSmall,
    DiPython,
    DiVisualstudio
} from 'react-icons/di';
import { FaAws, FaReact, FaWordpress } from 'react-icons/fa';
import {
    SiCplusplus,
    SiFastapi,
    SiFigma,
    SiJira,
    SiNextdotjs,
    SiTensorflow,
    SiTypescript,
    SiVercel
} from 'react-icons/si';

const languageIcons = {
    Python: DiPython,
    JavaScript: DiJavascript1,
    TypeScript: SiTypescript,
    'C/C++': SiCplusplus,
    SQL: DiMysql
};

const toolIcons = {
    'Git & GitHub': DiGithubBadge,
    'VS Code': DiVisualstudio,
    Figma: SiFigma,
    Jira: SiJira,
    AWS: FaAws,
    Vercel: SiVercel,
    TensorFlow: SiTensorflow,
    'Node.js': DiNodejsSmall,
    WordPress: FaWordpress,
    Elementor: LayoutGrid
};

const detailIcons = {
    React: FaReact,
    'Next.js': SiNextdotjs,
    HTML5: DiHtml5,
    CSS3: DiCss3,
    WordPress: FaWordpress,
    Elementor: LayoutGrid,
    'Node.js': DiNodejsSmall,
    FastAPI: SiFastapi,
    'REST APIs': Server,
    MySQL: DiMysql,
    SQLite: Database,
    'AWS (EC2, S3, RDS, IAM, VPC)': FaAws,
    Vercel: SiVercel,
    TensorFlow: SiTensorflow,
    'LSTM Networks': Brain,
    MediaPipe: Sparkles
};

function DetailGroup({ icon: Icon, title, items }) {
    return (
        <div>
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-yellow-300" />
                </div>
                <h3 className="text-lg font-bold text-white">{title}</h3>
            </div>

            <div className="flex flex-wrap gap-3">
                {items.map((item) => {
                    const ItemIcon = detailIcons[item];

                    return (
                        <span
                            key={item}
                            className="skill-chip"
                        >
                            {ItemIcon && <ItemIcon className="w-4 h-4 text-yellow-300" />}
                            {item}
                        </span>
                    );
                })}
            </div>
        </div>
    );
}

export default function Skills() {
    const duplicatedLanguages = [...skills.technical, ...skills.technical, ...skills.technical];
    const duplicatedTools = [...skills.tools, ...skills.tools, ...skills.tools];

    return (
        <section id="skills" className="relative">
            <div className="container mx-auto px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >

                    <h2 className="section-title mx-auto">Skills & Expertise</h2>
                    <p className="text-gray-400 mt-8 mb-12 w-full text-center max-w-2xl mx-auto">
                        A comprehensive overview of languages, frameworks, tools, and platforms used across production projects, internships, and hackathon builds.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                            <Code className="w-5 h-5 text-yellow-300" />
                        </div>
                        <h3 className="text-lg font-bold text-white">Languages</h3>
                    </div>
                    <div className="marquee-container py-4">
                        <div className="flex gap-6 marquee-left" style={{ width: 'max-content' }}>
                            {duplicatedLanguages.map((skill, index) => {
                                const IconComponent = languageIcons[skill.name];
                                return (
                                    <div
                                        key={`lang-${skill.name}-${index}`}
                                        className="flex items-center gap-3 px-6 py-4 glass-card border border-yellow-500/[0.15] rounded-2xl whitespace-nowrap bg-gradient-to-r from-yellow-500/10 to-transparent"
                                    >
                                        {IconComponent ? <IconComponent className="w-6 h-6 text-yellow-300" /> : <Code className="w-6 h-6 text-yellow-300" />}
                                        <span className="text-white font-medium">{skill.name}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="mb-12 pt-0"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                            <Wrench className="w-5 h-5 text-yellow-300" />
                        </div>
                        <h3 className="text-lg font-bold text-white">Tools & Platforms</h3>
                    </div>
                    <div className="marquee-container py-4">
                        <div className="flex gap-6 marquee-right" style={{ width: 'max-content' }}>
                            {duplicatedTools.map((tool, index) => {
                                const IconComponent = toolIcons[tool];
                                return (
                                    <div
                                        key={`tool-${tool}-${index}`}
                                        className="flex items-center gap-3 px-6 py-4 glass-card border border-yellow-500/[0.15] rounded-2xl whitespace-nowrap bg-gradient-to-r from-yellow-500/10 to-transparent"
                                    >
                                        {IconComponent ? <IconComponent className="w-6 h-6 text-yellow-300" /> : <Wrench className="w-6 h-6 text-yellow-300" />}
                                        <span className="text-white font-medium">{tool}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-10" style={{ marginTop: '3rem' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-10 flex flex-col gap-10"
                    >
                        <DetailGroup icon={Code} title="Frontend & Web" items={skills.frontendWeb} />
                        <DetailGroup icon={BookOpen} title="Libraries" items={skills.libraries} />
                        <DetailGroup icon={Server} title="Backend & APIs" items={skills.backendApis} />

                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                                    <Sparkles className="w-5 h-5 text-yellow-300" />
                                </div>
                                <h3 className="text-lg font-bold text-white">Interests</h3>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {skills.learningInterests.map((interest) => (
                                    <span key={interest} className="info-chip">{interest}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="glass-card p-10 flex flex-col gap-10"
                    >
                        <DetailGroup icon={Database} title="Databases & Cloud" items={skills.databasesCloud} />
                        <DetailGroup icon={Brain} title="AI & Machine Learning" items={skills.aiMl} />

                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                                    <Wrench className="w-5 h-5 text-yellow-300" />
                                </div>
                                <h3 className="text-lg font-bold text-white">Soft Skills</h3>
                            </div>
                            <div className="flex flex-wrap gap-3 mb-8">
                                {skills.softSkills.map((skill) => (
                                    <span key={skill} className="info-chip">{skill}</span>
                                ))}
                            </div>

                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                                    <Code className="w-5 h-5 text-yellow-300" />
                                </div>
                                <h3 className="text-lg font-bold text-white">Relevant Coursework</h3>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {skills.relevantCourses.map((course) => (
                                    <span key={course} className="info-chip">{course}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
