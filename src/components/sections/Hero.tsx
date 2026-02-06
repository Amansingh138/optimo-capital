import { LiquidButton } from '@/components/ui/liquid-glass-button'

export const Hero = () => {
    return (
        <section className="relative flex w-full flex-col items-center justify-center pt-32 pb-20 overflow-hidden min-h-[90vh]">
            <div className="relative border border-white/10 p-2 w-full mx-auto max-w-5xl z-10 m-4 rounded-xl bg-white/5 backdrop-blur-sm">
                <main className="relative border border-white/10 py-20 px-4 overflow-hidden rounded-lg bg-black/40 backdrop-blur-md">
                    <div className="mb-8 flex items-center justify-center gap-2">
                        <span className="relative flex h-3 w-3 items-center justify-center">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                        </span>
                        <p className="text-sm font-medium text-green-400 uppercase tracking-widest">Trusted by 5,000+ MSMEs</p>
                    </div>

                    <h1 className="mb-6 text-white text-center text-5xl font-extrabold tracking-tighter md:text-[clamp(2rem,6vw,5rem)] leading-none">
                        Know How Much Loan <br className="hidden md:block" /> You Can Get <span className="text-white/40">Instantly</span>
                    </h1>

                    <p className="text-white/60 px-6 text-center text-lg md:text-xl max-w-3xl mx-auto mb-10 font-light">
                        7-minute application | 2-hour sanction | 4-day disbursal.<br className="hidden md:block" />
                        Experience the fastest property loan process in India.
                    </p>

                    <div className="flex justify-center">
                        <LiquidButton className="text-white border border-white/10 rounded-full bg-white/5 hover:bg-white/10" size={'xl'}>Check Your Eligibility</LiquidButton>
                    </div>
                </main>
            </div>
        </section>
    )
}
