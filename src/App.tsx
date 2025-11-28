import { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  Sun, 
  Check, 
  ArrowRight, 
  Menu, 
  X,
  TrendingUp,
  ShieldCheck,
  Zap
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Scroll to pricing section
  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-violet-500 selection:text-white">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Zap className="h-6 w-6 text-violet-400" />
              <span className="font-bold text-xl tracking-tight text-white">Market Mystics</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">How It Works</a>
              <a href="#about" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">About Us</a>
              <button 
                onClick={scrollToPricing}
                className="bg-violet-600 hover:bg-violet-500 text-white px-5 py-2 rounded-full font-medium transition-all hover:shadow-[0_0_15px_rgba(139,92,246,0.5)] text-sm"
              >
                View Plans
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-300 hover:text-white p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 animate-fade-in">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#features" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-md">How It Works</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-md">About Us</a>
              <button 
                onClick={scrollToPricing}
                className="w-full text-left px-3 py-2 text-violet-400 font-bold hover:bg-slate-800 rounded-md"
              >
                Join Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-violet-600/20 rounded-full blur-[100px]"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-700 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            <span className="text-xs font-semibold text-slate-300 tracking-wide uppercase">Simplicity over complexity</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white">
            Trading isn't Magic. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
              It's a Skill.
            </span>
          </h1>
          
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop guessing and hoping for the best. We strip away the confusing jargon and show you exactly how the market works, step-by-step.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={scrollToPricing}
              className="group bg-violet-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:bg-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center justify-center gap-2"
            >
              Start Learning Today
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-lg font-semibold text-slate-300 hover:text-white border border-slate-700 hover:bg-slate-800 transition-all">
              Watch a Free Lesson
            </button>
          </div>
          
          <p className="mt-8 text-sm text-slate-500">
            Join hundreds of members getting clarity every day.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to trade confidently</h2>
            <p className="text-slate-400">We don't use complicated words. We use plain English.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-violet-500/50 transition-colors">
              <div className="w-12 h-12 bg-violet-900/30 rounded-lg flex items-center justify-center mb-6">
                <BookOpen className="h-6 w-6 text-violet-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">The "Plain English" Course</h3>
              <p className="text-slate-400 leading-relaxed">
                Learn the basics at your own pace. We explain chart patterns and risk like we're talking to a friend, not a math professor.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-violet-500/50 transition-colors">
              <div className="w-12 h-12 bg-violet-900/30 rounded-lg flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-violet-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">A Helpful Community</h3>
              <p className="text-slate-400 leading-relaxed">
                Trading is lonely. In our group, you can ask "dumb questions" and get real answers. No judgment, just support.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-violet-500/50 transition-colors">
              <div className="w-12 h-12 bg-violet-900/30 rounded-lg flex items-center justify-center mb-6">
                <Sun className="h-6 w-6 text-violet-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Daily Market Maps</h3>
              <p className="text-slate-400 leading-relaxed">
                Every morning, we tell you exactly what levels to watch. It's like having a weather report for the market before you step outside.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div id="pricing" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400">Choose the level of support that fits your journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* Tier 1 */}
            <div className="flex flex-col p-8 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="mb-4">
                <h3 className="text-lg font-medium text-slate-300">The Course</h3>
                <p className="text-3xl font-bold mt-2 text-white">$49<span className="text-lg font-normal text-slate-500">/one-time</span></p>
              </div>
              <p className="text-slate-400 text-sm mb-6">Perfect if you want to study alone on your own schedule.</p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-slate-300 text-sm">Full Video Library access</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-slate-300 text-sm">Downloadable cheat sheets</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-slate-300 text-sm">Lifetime updates</span>
                </li>
              </ul>
              <button className="w-full py-3 rounded-lg border border-slate-700 text-white font-semibold hover:bg-slate-800 transition-colors">
                Get the Course
              </button>
            </div>

            {/* Tier 2 */}
            <div className="flex flex-col p-8 rounded-2xl bg-slate-900 border border-slate-800 relative">
              <div className="mb-4">
                <h3 className="text-lg font-medium text-slate-300">Course + Community</h3>
                <p className="text-3xl font-bold mt-2 text-white">$29<span className="text-lg font-normal text-slate-500">/month</span></p>
              </div>
              <p className="text-slate-400 text-sm mb-6">Great for traders who have questions and want feedback.</p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-slate-300 text-sm">Everything in The Course</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-slate-300 text-sm">Access to Private Chat Group</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-slate-300 text-sm">Weekly Q&A Sessions</span>
                </li>
              </ul>
              <button className="w-full py-3 rounded-lg border border-slate-700 text-white font-semibold hover:bg-slate-800 transition-colors">
                Join the Community
              </button>
            </div>

            {/* Tier 3 - Featured */}
            <div className="flex flex-col p-8 rounded-2xl bg-gradient-to-b from-violet-900/50 to-slate-900 border border-violet-500 shadow-[0_0_30px_rgba(139,92,246,0.15)] relative transform md:-translate-y-4">
              <div className="absolute top-0 right-0 bg-violet-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                MOST POPULAR
              </div>
              <div className="mb-4">
                <h3 className="text-lg font-medium text-violet-200">Full Access</h3>
                <p className="text-3xl font-bold mt-2 text-white">$49<span className="text-lg font-normal text-slate-400">/month</span></p>
              </div>
              <p className="text-slate-300 text-sm mb-6">The complete package. Never start your trading day unprepared.</p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-white text-sm">Everything in Course + Community</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-white text-sm font-semibold">Daily Market Outlook (Video)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-white text-sm font-semibold">Pre-market Key Levels</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-violet-400 shrink-0" />
                  <span className="text-white text-sm">Priority Support</span>
                </li>
              </ul>
              <button className="w-full py-3 rounded-lg bg-violet-600 text-white font-bold hover:bg-violet-500 transition-all hover:scale-105 shadow-lg shadow-violet-900/50">
                Get Full Access
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Social Proof / Trust Strip */}
      <div className="py-16 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 mb-8 uppercase tracking-widest text-xs font-semibold">Why members stay with us</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <TrendingUp className="h-8 w-8 text-indigo-400 mb-4" />
              <h4 className="font-bold text-white">Clarity</h4>
              <p className="text-sm text-slate-400 mt-2 max-w-xs">We turn "confusing charts" into "clear plans."</p>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="h-8 w-8 text-indigo-400 mb-4" />
              <h4 className="font-bold text-white">Safety First</h4>
              <p className="text-sm text-slate-400 mt-2 max-w-xs">We teach you how to protect your money before trying to grow it.</p>
            </div>
            <div className="flex flex-col items-center">
              <Users className="h-8 w-8 text-indigo-400 mb-4" />
              <h4 className="font-bold text-white">Real People</h4>
              <p className="text-sm text-slate-400 mt-2 max-w-xs">A community that actually helps you, without the ego.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-violet-500" />
            <span className="font-bold text-lg text-slate-200">Market Mystics</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Market Mystics. Trading involves risk.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;