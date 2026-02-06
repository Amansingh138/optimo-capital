import { useState } from 'react';
import { Section } from '../ui/Section';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

export const LoanEstimator = () => {
    const [progress, setProgress] = useState(0);

    const handleInput = () => {
        // Simple mock progress update
        setProgress((prev) => Math.min(prev + 33, 100));
    };

    return (
        <Section className="relative z-10 -mt-10">
            <div className="max-w-5xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <Card className="border-white/10 shadow-2xl bg-zinc-900/40 backdrop-blur-xl overflow-hidden ring-1 ring-white/5">
                        <div className="h-1 w-full bg-white/5">
                            <motion.div
                                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 shadow-[0_0_10px_rgba(74,222,128,0.5)]"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                            />
                        </div>
                        <CardHeader className="border-b border-white/5 pb-6">
                            <CardTitle className="text-white text-2xl">Calculate Your Loan Eligibility</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-8">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                                <Input
                                    label="Pincode"
                                    placeholder="e.g. 560001"
                                    onChange={handleInput}
                                    className="bg-black/20 border-white/10 text-white placeholder:text-zinc-600 focus:border-green-500/50"
                                />
                                <div className="w-full">
                                    <label className="mb-2 block text-sm font-medium text-zinc-400">Property Type</label>
                                    <select
                                        className="flex w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 outline-none transition-all"
                                        onChange={handleInput}
                                    >
                                        <option className="bg-zinc-900">Residential</option>
                                        <option className="bg-zinc-900">Commercial</option>
                                        <option className="bg-zinc-900">Industrial</option>
                                    </select>
                                </div>
                                <Input
                                    label="Approx Area (sq ft)"
                                    placeholder="e.g. 1200"
                                    onChange={handleInput}
                                    className="bg-black/20 border-white/10 text-white placeholder:text-zinc-600 focus:border-green-500/50"
                                />
                                <Button className="w-full bg-white text-black hover:bg-zinc-200 border-none font-semibold">Get Estimate</Button>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </Section>
    );
};
