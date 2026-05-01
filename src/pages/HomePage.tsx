import { Link } from 'react-router-dom';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Ticker } from '@/components/ui/Ticker';
import { useAuthStore } from '@/store/authStore';

const FEATURES = [
  {
    icon: '🎨',
    title: 'Visual Constructor',
    desc: 'Full drag-and-drop visual editor with live preview. Customize every pixel of your bio page.'
  },
  {
    icon: '🔗',
    title: 'Smart Links',
    desc: 'Add, sort and manage unlimited links. Track clicks with built-in analytics.'
  },
  {
    icon: '👁️',
    title: 'View Counter',
    desc: 'See how many people visited your bio page with a real-time view counter.'
  },
  {
    icon: '⚡',
    title: 'Custom CSS',
    desc: 'Power user? Write your own CSS to fully customize your page without touching others.'
  },
  {
    icon: '📱',
    title: 'Mobile First',
    desc: 'Every bio page looks perfect on any device — phone, tablet or desktop.'
  },
  {
    icon: '🔒',
    title: 'Secure & Fast',
    desc: 'JWT auth, rate limiting, and optimized delivery for the fastest possible load times.'
  }
];

export function HomePage() {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-500/3 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/2 rounded-full blur-[150px]" />
          {/* Grid */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/20 bg-green-500/5 text-green-400 text-sm mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Link-in-bio page builder
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
            <span className="text-white">Your Digital</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
              Identity Hub
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Create a stunning bio page with custom links, social media profiles and unique themes.
            Share one link — connect everything.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard">
                  <Button variant="primary" size="lg">
                    Go to Dashboard
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Button>
                </Link>
                <Link to="/editor">
                  <Button variant="secondary" size="lg">Open Editor</Button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/register">
                  <Button variant="primary" size="lg">
                    Create Your Page — Free
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="secondary" size="lg">Sign In</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mock preview */}
          <div className="mt-20 relative">
            <div className="max-w-sm mx-auto">
              <GlassCard className="p-6 text-left" glow>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  <div className="flex-1 text-center text-xs text-gray-600 font-mono">biolink.app/u/alex</div>
                </div>
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500/30 to-green-700/30 border border-green-500/30 flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Alex Johnson</p>
                    <p className="text-gray-500 text-xs">Full-Stack Developer & Designer</p>
                  </div>
                  <div className="w-full space-y-2">
                    {['Portfolio', 'GitHub', 'Twitter'].map((l) => (
                      <div key={l} className="w-full py-2.5 rounded-xl bg-white/5 border border-white/8 text-sm text-gray-400 text-center hover:border-green-500/30 transition-colors">
                        {l}
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505] pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Ticker */}
      <Ticker />

      {/* Features */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Everything you need</h2>
            <p className="text-gray-500 text-lg">Built for creators, developers, and anyone who wants a beautiful online presence.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <GlassCard key={f.title} className="p-6" hover>
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-xl mb-4">
                  {f.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <GlassCard className="p-12" glow>
            <h2 className="text-3xl font-bold text-white mb-4">Ready to start?</h2>
            <p className="text-gray-500 mb-8">Create your bio page in minutes. No credit card required.</p>
            {!isAuthenticated && (
              <Link to="/register">
                <Button variant="primary" size="lg">
                  Get Started Free
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Button>
              </Link>
            )}
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4 text-center">
        <p className="text-gray-700 text-sm">
          © 2024 <span className="text-green-500/60">BioLink</span> — Personal Bio Page Builder
        </p>
      </footer>

      <Ticker />
    </div>
  );
}
