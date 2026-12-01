import React from 'react';
import {
  ArrowLeft,
  AudioWaveform,
  Award,
  Bell,
  Disc3,
  Home,
  Library,
  LogOut,
  Pause,
  Play,
  Plus,
  Search,
  Settings,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { useSoundWave } from '../context/SoundWaveContext';
import type { ScreenId } from '../types/music';
import { ArtworkImage } from './ArtworkImage';

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

const NAV_ITEMS: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'premium', label: 'Premium', icon: Award },
  { id: 'library', label: 'Library', icon: Library },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    screen,
    navigate,
    goBack,
    currentTrack,
    isPlaying,
    progressSec,
    togglePlayPause,
    nextTrack,
    prevTrack,
    openAlbum,
    setActiveSheet,
    userName,
    activePlan,
    signOut,
  } = useSoundWave();

  if (screen === 'welcome') {
    return <>{children}</>;
  }

  const planLabel =
    activePlan === 'individual'
      ? 'Premium Individual'
      : activePlan === 'duo'
        ? 'Premium Duo'
        : 'Premium Family';

  const progressPct = Math.min(100, Math.round((progressSec / currentTrack.durationSec) * 100));

  const renderMobileHeader = () => {
    if (screen === 'premium') {
      return (
        <header className="lg:hidden sticky top-0 z-20 bg-background/95 backdrop-blur-md border-b border-line px-4 py-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-headline text-[18px] leading-6 font-semibold tracking-[-0.1px] text-ink whitespace-nowrap"
            >
              SoundWave
            </button>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('premium-plans');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-3 py-1 rounded-full bg-primary text-on-primary font-label text-[12px] font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Upgrade Now
            </button>
          </div>
          <nav aria-label="Marketing navigation" className="flex items-center gap-4 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="text-[12px] font-medium text-ink-2 hover:text-ink whitespace-nowrap"
            >
              Discover
            </button>
            <button
              type="button"
              onClick={() => navigate('library')}
              className="text-[12px] font-medium text-ink-2 hover:text-ink whitespace-nowrap"
            >
              Library
            </button>
            <button
              type="button"
              onClick={() => navigate('search')}
              className="text-[12px] font-medium text-ink-2 hover:text-ink whitespace-nowrap"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => navigate('premium')}
              className="text-[12px] font-medium text-primary whitespace-nowrap"
            >
              Premium
            </button>
          </nav>
        </header>
      );
    }

    if (screen === 'album' || screen === 'new-playlist') {
      const title = screen === 'album' ? 'Album View' : 'New Playlist';
      return (
        <header className="lg:hidden sticky top-0 z-20 bg-background/95 backdrop-blur-md border-b border-line px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goBack}
              aria-label="Back"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink border border-line hover:bg-primary-soft hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="font-headline text-[18px] leading-6 font-semibold tracking-[-0.1px] text-ink">
              {title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSheet({ type: 'notifications' })}
              aria-label="Notifications"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink border border-line hover:bg-primary-soft hover:text-primary transition-colors"
            >
              <Bell className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('settings')}
              aria-label="Settings"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink border border-line hover:bg-primary-soft hover:text-primary transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </header>
      );
    }

    if (screen === 'search' || screen === 'library' || screen === 'settings') {
      const title = screen === 'search' ? 'Search' : screen === 'library' ? 'Library' : 'Settings';
      return (
        <header className="lg:hidden sticky top-0 z-20 bg-background/95 backdrop-blur-md border-b border-line px-4 py-3 flex items-center justify-between">
          <h1 className="font-headline text-[24px] leading-[30px] tracking-[-0.35px] font-bold text-ink">
            {title}
          </h1>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSheet({ type: 'notifications' })}
              aria-label="Notifications"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink border border-line hover:bg-primary-soft hover:text-primary transition-colors"
            >
              <Bell className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('settings')}
              aria-label="Settings"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink border border-line hover:bg-primary-soft hover:text-primary transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </header>
      );
    }

    // Home mobile header
    return (
      <header className="lg:hidden sticky top-0 z-20 bg-background/95 backdrop-blur-md border-b border-line px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
            <AudioWaveform className="w-5 h-5" />
          </div>
          <span className="font-headline text-[18px] leading-6 font-semibold tracking-[-0.1px] text-ink">
            SoundWave
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveSheet({ type: 'notifications' })}
            aria-label="Notifications"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink border border-line hover:bg-primary-soft hover:text-primary transition-colors"
          >
            <Bell className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label="Settings"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink border border-line hover:bg-primary-soft hover:text-primary transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>
    );
  };

  return (
    <div className="min-h-screen w-full bg-background text-ink flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-surface border-r border-line sticky top-0 h-screen p-5 justify-between">
        <div className="flex flex-col gap-7">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
              <AudioWaveform className="w-5 h-5" />
            </div>
            <span className="font-headline text-[20px] font-bold tracking-[-0.2px] text-ink">
              SoundWave
            </span>
          </button>

          <nav aria-label="Primary Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = screen === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary-soft text-primary'
                      : 'text-ink-2 hover:text-ink hover:bg-surface-2'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-line pt-4 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => navigate('new-playlist')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap ${
                screen === 'new-playlist'
                  ? 'bg-primary-soft text-primary'
                  : 'text-ink-2 hover:text-ink hover:bg-surface-2'
              }`}
            >
              <Plus className="w-5 h-5 shrink-0" />
              <span>Create Playlist</span>
            </button>
            <button
              type="button"
              onClick={() => openAlbum('monsters')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap ${
                screen === 'album'
                  ? 'bg-primary-soft text-primary'
                  : 'text-ink-2 hover:text-ink hover:bg-surface-2'
              }`}
            >
              <Disc3 className="w-5 h-5 shrink-0" />
              <span>Album View</span>
            </button>
          </div>
        </div>

        {/* User profile summary in sidebar */}
        <div className="flex flex-col gap-3 border-t border-line pt-4">
          <div className="flex items-center gap-3">
            <ArtworkImage
              artwork="avatar_alex_chen"
              alt={userName}
              className="w-10 h-10 rounded-full object-cover border border-primary shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold text-ink truncate">{userName}</p>
              <p className="text-[12px] text-primary truncate">{planLabel}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSheet({ type: 'notifications' })}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-surface-2 border border-line text-[12px] font-medium text-ink-2 hover:text-ink transition-colors"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Updates</span>
            </button>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-surface-2 border border-line text-[12px] font-medium text-ink-2 hover:text-danger transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 lg:pb-24">
        {renderMobileHeader()}

        <div className="w-full max-w-[440px] lg:max-w-5xl mx-auto flex-1">
          {children}
        </div>
      </div>

      {/* Desktop Docked Audio Bar */}
      <div className="hidden lg:flex fixed bottom-0 left-64 right-0 z-30 bg-surface/95 backdrop-blur-md border-t border-line px-6 py-3 items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => openAlbum(currentTrack.albumId)}
          className="flex items-center gap-3 min-w-0 w-72 text-left group"
        >
          <ArtworkImage
            artwork={currentTrack.artwork}
            alt={currentTrack.title}
            className="w-12 h-12 rounded-md object-cover shrink-0 border border-line"
          />
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-ink truncate group-hover:text-primary transition-colors">
              {currentTrack.title}
            </p>
            <p className="text-[12px] text-ink-2 truncate">
              {currentTrack.artist} · {currentTrack.albumTitle}
            </p>
          </div>
        </button>

        <div className="flex-1 max-w-xl flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={prevTrack}
              aria-label="Previous track"
              className="text-ink-2 hover:text-ink p-1 transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next track"
              className="text-ink-2 hover:text-ink p-1 transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
          <div className="w-full flex items-center gap-2.5 text-[11px] text-ink-2 tabular-nums">
            <span>{formatTime(progressSec)}</span>
            <div className="flex-1 h-1.5 rounded-full bg-surface-2 overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span>{currentTrack.durationLabel}</span>
          </div>
        </div>

        <div className="w-48 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => openAlbum(currentTrack.albumId)}
            className="px-3 py-1.5 rounded-full bg-primary-soft text-primary text-[12px] font-medium hover:opacity-90 whitespace-nowrap"
          >
            Now Playing
          </button>
        </div>
      </div>

      {/* Mobile Floating Mini Player (when playing on non-album screens) */}
      {isPlaying && screen !== 'album' && (
        <div className="lg:hidden fixed bottom-[64px] left-1/2 -translate-x-1/2 w-full max-w-[440px] px-3 pb-2 z-30">
          <div className="rounded-xl bg-surface-2/95 backdrop-blur-md border border-primary/40 px-3 py-2 flex items-center gap-3 shadow-lg">
            <button
              type="button"
              onClick={() => openAlbum(currentTrack.albumId)}
              className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
            >
              <ArtworkImage
                artwork={currentTrack.artwork}
                alt={currentTrack.title}
                className="w-10 h-10 rounded-sm object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink truncate">{currentTrack.title}</p>
                <p className="text-[11px] text-ink-2 truncate">{currentTrack.artist}</p>
              </div>
            </button>
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Primary Navigation"
        className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-surface/95 backdrop-blur-md border-t border-line px-2 py-2 grid grid-cols-5 gap-1"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = screen === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigate(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 py-1 transition-colors ${
                active ? 'text-primary' : 'text-ink-2 hover:text-ink'
              }`}
            >
              <Icon className="w-[22px] h-[22px]" />
              <span className="text-[11px] leading-[14px] tracking-[0.3px] font-medium whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
