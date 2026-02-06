import { Section } from '../ui/Section';
import { Card, CardContent } from '../ui/Card';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        text: "Optimo Capital helped me expand my manufacturing unit when traditional banks were taking months. The speed is incredible.",
        author: "Rajesh Kumar",
        role: "Proprietor, RK Textiles",
        location: "Tirupur"
    },
    {
        text: "The process was completely digital. I didn't have to visit any branch. Got the funds in my account within 4 days.",
        author: "Sneha Patel",
        role: "Director, GreenLeaf Exports",
        location: "Ahmedabad"
    },
    {
        text: "They understand MSME business needs better than anyone else. Fair interest rates and transparent processing.",
        author: "Amit Singh",
        role: "Founder, TechFlow Solutions",
        location: "Pune"
    }
];

export const Testimonials = () => {
    return (
        <Section className="">
            <div className="text-center mb-16 relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Trusted by MSME Owners</h2>
                <p className="text-zinc-400">Real stories from businesses we've helped grow.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 relative z-10">
                {testimonials.map((t, i) => (
                    <Card key={i} className="border-white/5 bg-zinc-900/20 backdrop-blur-sm h-full hover:bg-zinc-900/40 transition-all duration-300">
                        <CardContent className="pt-8">
                            <Quote className="w-10 h-10 text-white/10 mb-6" />
                            <p className="text-zinc-300 text-lg mb-8 italic leading-relaxed">"{t.text}"</p>
                            <div className="mt-auto">
                                <div className="font-bold text-white text-lg">{t.author}</div>
                                <div className="text-sm text-green-400 font-medium">{t.role}</div>
                                <div className="text-xs text-zinc-500 mt-1">{t.location}</div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </Section>
    );
};
