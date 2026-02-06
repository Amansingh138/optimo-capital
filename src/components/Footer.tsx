export const Footer = () => {
    return (
        <footer className="relative bg-black text-zinc-500 py-16 border-t border-white/5 backdrop-blur-3xl z-10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div>
                        <div className="text-white text-xl font-bold mb-4 flex items-center gap-2">
                            <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-600 rounded-md"></div>
                            Optimo Capital
                        </div>
                        <p className="text-sm leading-relaxed mb-6">
                            Empowering MSMEs with fast, flexible, and transparent financial solutions.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Products</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">LAP for MSME</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Business Loans</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Machinery Loan</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span>support@optimocapital.in</li>
                            <li>1800-123-4567</li>
                            <li>Bengaluru, India</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs gap-4 text-zinc-600">
                    <div>© {new Date().getFullYear()} Optimo Capital. All rights reserved.</div>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
