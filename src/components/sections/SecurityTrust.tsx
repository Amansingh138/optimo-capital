import { Section } from '../ui/Section';
import { Shield, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export const SecurityTrust = () => {
    return (
        <Section className="py-24 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center px-4 relative z-10">
                <div>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
                            <Shield className="w-4 h-4 text-emerald-400" />
                            <span className="text-zinc-200">Bank-Grade Security</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">Your Data is <span className="text-emerald-400">100% Secure</span></h2>
                        <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                            We use advanced encryption standards to protect your personal and financial information.
                            Your trust is our top priority.
                        </p>

                        <ul className="space-y-5">
                            {[
                                'End-to-end 256-bit encryption',
                                'RBI Compliant processes',
                                'Secure document vault'
                            ].map((item) => (
                                <li key={item} className="flex items-center space-x-3">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                    </div>
                                    <span className="text-zinc-300 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                <div className="flex justify-center">
                    <motion.div
                        animate={{
                            y: [0, -10, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-10 rounded-full" />
                        <Lock className="w-64 h-64 text-zinc-800 relative z-10 drop-shadow-2xl" strokeWidth={0.5} />
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                            <ShieldCheckIcon />
                        </div>
                    </motion.div>
                </div>
            </div>
        </Section>
    );
};

function ShieldCheckIcon() {
    return (
        <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <div className="relative w-20 h-20 bg-black rounded-full flex items-center justify-center ring-1 ring-white/10">
                <Shield className="w-10 h-10 text-emerald-500" />
            </div>
        </div>
    )
}
