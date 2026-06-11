import {
    Activity,
    BarChart3,
    Bot,
    BrainCircuit,
    Camera,
    ChefHat,
    CheckSquare,
    Cloud,
    GitBranch,
    Globe,
    Headset,
    KanbanSquare,
    LayoutGrid,
    MapPinned,
    PlayCircle,
    Recycle,
    ShieldCheck,
    Truck,
    Users,
    Zap
} from 'lucide-react';

const artworkConfig = {
    finguard: {
        label: 'AI Finance Ops',
        icon: BrainCircuit,
        gradient: 'from-amber-300/[0.18] via-[#171717] to-[#090909]',
        items: [
            { icon: Bot, text: 'Decision Engine' },
            { icon: BarChart3, text: 'Dashboards' },
            { icon: ShieldCheck, text: 'Review Queue' }
        ]
    },
    sprintgrid: {
        label: 'Real-Time Scrum',
        icon: KanbanSquare,
        gradient: 'from-violet-400/[0.18] via-[#171717] to-[#090909]',
        items: [
            { icon: Users, text: 'RBAC Roles' },
            { icon: Zap, text: 'WebSockets' },
            { icon: CheckSquare, text: 'Gantt & Kanban' }
        ]
    },
    streaming: {
        label: 'Cloud Streaming',
        icon: PlayCircle,
        gradient: 'from-red-400/[0.18] via-[#171717] to-[#090909]',
        items: [
            { icon: Cloud, text: 'AWS Stack' },
            { icon: PlayCircle, text: 'Video Flow' },
            { icon: Activity, text: '+10% Lift' }
        ]
    },
    recognizer: {
        label: 'Browser Vision',
        icon: Camera,
        gradient: 'from-sky-400/[0.18] via-[#171717] to-[#090909]',
        items: [
            { icon: Camera, text: 'Live Input' },
            { icon: BrainCircuit, text: 'Dual Model' },
            { icon: Activity, text: '95% Accuracy' }
        ]
    },
    scrap: {
        label: 'Pickup Workflow',
        icon: Recycle,
        gradient: 'from-emerald-400/[0.18] via-[#171717] to-[#090909]',
        items: [
            { icon: Truck, text: 'Requests' },
            { icon: MapPinned, text: 'Map View' },
            { icon: BarChart3, text: 'Profit Calc' }
        ]
    },
    figma: {
        label: 'Design Systems',
        icon: LayoutGrid,
        gradient: 'from-pink-400/[0.18] via-[#171717] to-[#090909]',
        items: [
            { icon: LayoutGrid, text: 'Wireframes' },
            { icon: ShieldCheck, text: 'UX Flows' },
            { icon: Activity, text: 'Responsive UI' }
        ]
    },
    pasta: {
        label: 'Food Experience',
        icon: ChefHat,
        gradient: 'from-orange-400/[0.18] via-[#171717] to-[#090909]',
        items: [
            { icon: ChefHat, text: 'Recipes' },
            { icon: PlayCircle, text: 'Motion' },
            { icon: Activity, text: 'Interactive' }
        ]
    },
    ticketr: {
        label: 'Support CRM',
        icon: Headset,
        gradient: 'from-cyan-400/[0.18] via-[#171717] to-[#090909]',
        items: [
            { icon: ShieldCheck, text: 'RBAC' },
            { icon: BarChart3, text: 'Analytics' },
            { icon: Users, text: 'Live Chat' }
        ]
    },
    taraai: {
        label: 'Finance Agent',
        icon: BrainCircuit,
        gradient: 'from-green-400/[0.18] via-[#171717] to-[#090909]',
        items: [
            { icon: Bot, text: 'Mastra SDK' },
            { icon: Activity, text: 'Groq LLM' },
            { icon: BarChart3, text: 'SQL Tools' }
        ]
    }
};

export default function ProjectArtwork({ project }) {
    const config = artworkConfig[project.id] || artworkConfig.finguard;
    const MainIcon = config.icon;

    return (
        <div className="relative h-full w-full overflow-hidden bg-[#050505] flex items-center justify-center">
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
                    backgroundSize: '32px 32px'
                }}
            />
            
            {/* Subtle radial glow centered behind the icon */}
            <div className="absolute w-48 h-48 rounded-full bg-yellow-500/[0.08] blur-3xl" />
            
            {/* Minimalist centered icon container */}
            <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/[0.04] bg-white/[0.02] shadow-2xl backdrop-blur-md">
                 <MainIcon className="h-14 w-14 text-yellow-300/90" strokeWidth={1.5} />
            </div>
        </div>
    );
}
