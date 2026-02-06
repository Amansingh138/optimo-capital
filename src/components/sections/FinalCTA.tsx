import { Section } from '../ui/Section';
import { Button } from '../ui/Button';

export const FinalCTA = () => {
    return (
        <Section className="py-32 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent -z-10" />

            <div className="max-w-3xl mx-auto px-4 relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Grow Your Business with Confidence</h2>
                <p className="text-zinc-400 text-xl mb-12 max-w-2xl mx-auto">
                    Join thousands of smart business owners who chose Optimo for their financial growth.
                </p>
                <Button size="lg" className="bg-white text-black hover:bg-zinc-200 px-8 py-6 text-lg rounded-full font-bold">
                    Check Your Eligibility Now
                </Button>
            </div>
        </Section>
    );
};
