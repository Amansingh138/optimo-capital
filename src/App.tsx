import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/sections/Hero';
import { LoanEstimator } from './components/sections/LoanEstimator';
import { WhyOptimo } from './components/sections/WhyOptimo';
import { HowItWork } from './components/sections/HowItWork';
import { SecurityTrust } from './components/sections/SecurityTrust';
import { AppPreview } from './components/sections/AppPreview';
import { Testimonials } from './components/sections/Testimonials';
import { FinalCTA } from './components/sections/FinalCTA';
import { WebGLShader } from './components/ui/web-gl-shader';

function App() {
  return (
    <div className="relative min-h-screen font-sans text-slate-50 selection:bg-green-500/30 selection:text-green-200">
      <WebGLShader />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <LoanEstimator />
          <WhyOptimo />
          <HowItWork />
          <SecurityTrust />
          <AppPreview />
          <Testimonials />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
