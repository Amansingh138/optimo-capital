import { Section } from '../ui/Section';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export const AppPreview = () => {
    return (
        <Section className="py-24 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-blue-900/5 -skew-y-3 transform origin-top-left -z-10" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center px-4">
                <div className="order-2 md:order-1 relative">
                    <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full -z-10" />
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="relative mx-auto border-zinc-800 bg-black border-[10px] rounded-[3rem] h-[600px] w-[300px] shadow-2xl shadow-blue-900/20 ring-1 ring-white/10"
                    >
                        {/* Screen */}
                        <div className="h-[32px] w-[3px] bg-zinc-800 absolute -left-[13px] top-[72px] rounded-l-lg"></div>
                        <div className="h-[46px] w-[3px] bg-zinc-800 absolute -left-[13px] top-[124px] rounded-l-lg"></div>
                        <div className="h-[64px] w-[3px] bg-zinc-800 absolute -right-[13px] top-[142px] rounded-r-lg"></div>
                        <div className="rounded-[2.5rem] overflow-hidden h-full w-full bg-zinc-950 text-white relative">
                            {/* Mock App UI */}
                            <div className="p-6 h-full flex flex-col bg-zinc-900/50">
                                <div className="flex justify-between items-center mb-8">
                                    <div className="w-8 h-8 bg-zinc-800 rounded-full" />
                                    <div className="w-8 h-8 bg-zinc-800 rounded-full" />
                                </div>
                                <div className="mb-8">
                                    <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Total Loan Amount</div>
                                    <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">₹ 50.0 L</div>
                                </div>
                                <div className="space-y-4 flex-1">
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
                                        <div className="h-2 w-1/3 bg-white/10 rounded mb-3" />
                                        <div className="h-4 w-2/3 bg-white/5 rounded" />
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
                                        <div className="h-2 w-1/3 bg-white/10 rounded mb-3" />
                                        <div className="h-4 w-2/3 bg-white/5 rounded" />
                                    </div>
                                    <div className="bg-blue-500/10 p-5 rounded-xl border border-blue-500/20 mt-auto">
                                        <div className="text-sm font-medium text-blue-400 mb-1">Application Status</div>
                                        <div className="text-lg font-bold text-blue-300">In Review</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="order-1 md:order-2">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">Manage Your Loan <br />on the Go</h2>
                    <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                        Track your application status, access documents, and manage repayment schedules directly from your mobile.
                    </p>
                    <ul className="space-y-5 mb-10">
                        {['Real-time status tracking', 'Secure document vault', 'Instant support chat'].map(item => (
                            <li key={item} className="flex items-center space-x-3">
                                <CheckCircle2 className="w-6 h-6 text-blue-500" />
                                <span className="font-medium text-zinc-300">{item}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="flex gap-4">
                        <Button variant="secondary" size="lg" className="bg-white text-black hover:bg-zinc-200">Coming Soon</Button>
                    </div>
                </div>
            </div>
        </Section>
    );
};
