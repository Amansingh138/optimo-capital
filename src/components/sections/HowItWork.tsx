import { Section } from '../ui/Section';
import { motion } from 'framer-motion';

const steps = [
    { num: '01', title: 'Enter Property Details', desc: 'Provide basic info about your property.' },
    { num: '02', title: 'Get Estimate', desc: 'Instantly see your eligible loan amount.' },
    { num: '03', title: 'Upload Documents', desc: 'Digital verification process.' },
    { num: '04', title: 'Get Funds', desc: 'Disbursal explicitly to your account.' },
];

export const HowItWork = () => {
    return (
        <Section className="">
            <div className="text-center mb-20 relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">How It Works</h2>
                <p className="text-zinc-400 text-lg">The simplest path to funding your business growth.</p>
            </div>

            <div className="relative max-w-6xl mx-auto px-4">
                {/* Connector Line (Desktop) */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-y-1/2 z-0" />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.num}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.15 }}
                            viewport={{ once: true }}
                            className="bg-zinc-900/40 backdrop-blur-md border border-white/5 p-8 rounded-2xl md:bg-transparent md:backdrop-blur-none md:border-none text-center group"
                        >
                            <div className="w-14 h-14 bg-black border border-white/10 text-white font-bold text-xl rounded-full flex items-center justify-center mx-auto mb-6 relative z-20 shadow-[0_0_20px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(74,222,128,0.2)] group-hover:border-green-500/30 transition-all duration-500">
                                <span className="bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">{step.num}</span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                            <p className="text-sm text-zinc-400">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
};
