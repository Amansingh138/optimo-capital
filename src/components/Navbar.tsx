import { Button } from './ui/Button';

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/5">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <div className="text-2xl font-bold text-white flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg shadow-[0_0_15px_rgba(74,222,128,0.3)]"></div>
                    <span className="tracking-tight">Optimo<span className="text-white/50">Capital</span></span>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    <a href="#" className="text-zinc-400 hover:text-white transition-colors font-medium text-sm">Products</a>
                    <a href="#" className="text-zinc-400 hover:text-white transition-colors font-medium text-sm">About Us</a>
                    <a href="#" className="text-zinc-400 hover:text-white transition-colors font-medium text-sm">Partner</a>
                    <Button size="sm" className="bg-white text-black hover:bg-zinc-200 border-none">Login</Button>
                </div>
            </div>
        </nav>
    );
};
