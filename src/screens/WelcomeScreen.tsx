import { useState } from 'react';
import { AudioWaveform, Eye, EyeOff, KeyRound, UserCircle } from 'lucide-react';
import { ArtworkImage } from '../components/ArtworkImage';
import { useSoundWave } from '../context/SoundWaveContext';

export function WelcomeScreen() {
  const { signIn, userEmail, setActiveSheet } = useSoundWave();
  const [email, setEmail] = useState(userEmail);
  const [password, setPassword] = useState('soundwave2026');
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(email);
  };

  return (
    <div className="min-h-screen w-full bg-background text-ink flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-[390px] lg:max-w-4xl lg:grid lg:grid-cols-12 lg:gap-8 lg:items-stretch flex flex-col justify-between">
        {/* Atmospheric Artwork Backdrop */}
        <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-line bg-surface mb-6 lg:mb-0 min-h-[192px] lg:min-h-[520px]">
          <ArtworkImage
            artwork="hero_midnight_tour"
            alt="SoundWave live concert atmosphere"
            className="w-full h-48 lg:h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 lg:bottom-6 lg:left-6 flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
              <AudioWaveform className="w-5 h-5" />
            </div>
            <div>
              <span className="font-headline text-[20px] leading-[26px] font-bold text-ink block">
                SoundWave
              </span>
              <span className="hidden lg:block text-[12px] text-ink-2">
                Lossless Indie Pop, Lo-Fi Beats &amp; Synthwave
              </span>
            </div>
          </div>
        </div>

        {/* Auth Form */}
        <main className="lg:col-span-6 flex-1 flex flex-col justify-center gap-6">
          <header className="flex flex-col gap-2">
            <h1 className="font-headline text-[28px] lg:text-[34px] leading-[34px] lg:leading-[40px] tracking-[-0.5px] font-bold text-ink text-balance">
              {mode === 'signin' ? 'Welcome to SoundWave' : 'Create your SoundWave ID'}
            </h1>
            <p className="text-[14px] leading-5 text-ink-2 text-pretty">
              {mode === 'signin'
                ? 'Sign in to sync your Indie Pop, Lo-Fi Beats, and Synthwave playlists'
                : 'Start streaming lossless audio and curate unlimited playlists across devices'}
            </p>
          </header>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-[12px] leading-4 font-medium text-ink-2">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full rounded-md bg-surface-2 border border-line px-4 py-3 text-[14px] text-ink placeholder:text-ink-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-[12px] leading-4 font-medium text-ink-2">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setActiveSheet({ type: 'forgot-password' })}
                  className="text-[12px] leading-4 font-medium text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-md bg-surface-2 border border-line pl-4 pr-11 py-3 text-[14px] text-ink placeholder:text-ink-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-2 hover:text-ink"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-[14px] font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
              >
                {mode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>

              <button
                type="button"
                onClick={() => setMode((m) => (m === 'signin' ? 'signup' : 'signin'))}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-soft text-on-primary-soft border border-line font-label text-[14px] font-semibold hover:bg-surface-2 transition-colors"
              >
                {mode === 'signin' ? 'Create Account' : 'Back to Sign In'}
              </button>
            </div>
          </form>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-line" />
            <span className="text-[11px] font-medium text-ink-2 uppercase tracking-wider">
              Or continue with
            </span>
            <div className="h-px flex-1 bg-line" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => signIn(email)}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-surface border border-line text-ink hover:bg-surface-2 transition-colors text-[14px] font-semibold"
            >
              <KeyRound className="w-5 h-5" />
              <span>Apple</span>
            </button>
            <button
              type="button"
              onClick={() => signIn(email)}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-surface border border-line text-ink hover:bg-surface-2 transition-colors text-[14px] font-semibold"
            >
              <UserCircle className="w-5 h-5" />
              <span>Google</span>
            </button>
          </div>

          <footer className="pt-2 text-center lg:text-left">
            <p className="text-[12px] text-ink-2">
              Lossless audio · Offline sync across all devices
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
