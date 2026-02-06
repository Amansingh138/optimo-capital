import { Section } from '../ui/Section';
import { Card, CardContent } from '../ui/Card';
import { Zap, ShieldCheck, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
    {
        icon: Zap,
        title: 'Fast Sanction',
        description: 'Get in-principle approval in just 2 hours. We value your time.',
        color: 'text-amber-400',
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/20'
    },
    {
        icon: Briefcase,
        title: 'MSME Specialists',
        description: 'Tailored loan products specifically designed for small businesses.',
        color: 'text-blue-400',
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/20'
    },
    {
        icon: ShieldCheck,
        title: 'Secure & Trusted',
        description: 'RBI compliant processes with bank-grade data security.',
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/20'
    },
];

export const WhyOptimo = () => {
    return (
        <Section className="">
            <div className="text-center mb-16 relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Why Choose Optimo?</h2>
                <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
                    We combine technology with financial expertise to deliver the fastest lending experience.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 px-4">
                {features.map((feature, index) => (
                    <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <Card className="h-full border-white/5 bg-zinc-900/20 backdrop-blur-sm hover:bg-zinc-900/40 transition-all duration-300">
                            <CardContent className="pt-8 text-center">
                                <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${feature.bg} ring-1 inset ring-white/5`}>
                                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                                <p className="text-zinc-400 leading-relaxed">
                                    {feature.description}
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};
