import {
  BarChart3,
  Cast,
  ChevronRight,
  CloudCog,
  ExternalLink,
  LibraryBig,
  MessageSquare,
  Plus,
  Settings,
  Share2,
} from 'lucide-react';
import { ArtworkImage } from '../components/ArtworkImage';
import { useSoundWave } from '../context/SoundWaveContext';
import { ARTIST_NOTIFICATIONS } from '../data/catalog';
import type { SocialAccount } from '../types/music';

function SocialIcon({ icon }: { icon: SocialAccount['icon'] }) {
  switch (icon) {
    case 'cloud_sync':
      return <CloudCog className="w-5 h-5" />;
    case 'forum':
      return <MessageSquare className="w-5 h-5" />;
    case 'equalizer':
      return <BarChart3 className="w-5 h-5" />;
    case 'library_add_check':
      return <LibraryBig className="w-5 h-5" />;
    case 'share':
    default:
      return <Share2 className="w-5 h-5" />;
  }
}

export function LibraryScreen() {
  const {
    navigate,
    openAlbum,
    userName,
    activePlan,
    savedPlaylists,
    likedTrackIds,
    totalOfflineGb,
    socialAccounts,
    setActiveSheet,
    showToast,
  } = useSoundWave();

  const planDisplay =
    activePlan === 'individual'
      ? 'SoundWave Premium Individual'
      : activePlan === 'duo'
        ? 'SoundWave Premium Duo'
        : 'SoundWave Premium Family';

  const playlistCount = 37 + savedPlaylists.length;
  const trackCount = 1417 + likedTrackIds.length;
  const connectedCount = socialAccounts.filter((s) => s.connected).length;
  const freeGb = Math.max(0, Math.round((64 - totalOfflineGb) * 10) / 10);
  const storagePct = Math.min(100, Math.round((totalOfflineGb / 64) * 100));

  return (
    <main className="flex-1 flex flex-col gap-7 px-4 lg:px-8 pt-4 lg:pt-7 pb-6">
      <div className="hidden lg:flex items-center justify-between">
        <h1 className="font-headline text-[30px] leading-9 tracking-[-0.4px] font-bold text-ink">
          Library
        </h1>
        <button
          type="button"
          onClick={() => navigate('new-playlist')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-[13px] font-semibold hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          <span>New Playlist</span>
        </button>
      </div>

      {/* 1. Detail Header */}
      <section className="flex flex-col gap-3 bg-surface border border-line rounded-xl p-4 lg:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <ArtworkImage
              artwork="avatar_alex_chen"
              alt={userName}
              className="w-16 h-16 rounded-full object-cover border-2 border-primary shrink-0"
            />
            <div className="min-w-0">
              <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink truncate">
                {userName}
              </h2>
              <p className="text-[12px] leading-4 text-primary truncate">{planDisplay}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('settings')}
              aria-label="Settings"
              className="w-8 h-8 rounded-full bg-surface-2 text-ink hover:text-primary flex items-center justify-center transition-colors"
            >
              <Settings className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => showToast('Profile link copied to clipboard')}
              aria-label="Share profile"
              className="w-8 h-8 rounded-full bg-surface-2 text-ink hover:text-primary flex items-center justify-center transition-colors"
            >
              <Share2 className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSheet({ type: 'cast' })}
              aria-label="Cast"
              className="w-8 h-8 rounded-full bg-surface-2 text-ink hover:text-primary flex items-center justify-center transition-colors"
            >
              <Cast className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-line pt-3 border-t border-line text-center">
          <div>
            <p className="font-headline text-[18px] leading-6 font-semibold text-ink tabular-nums">
              {playlistCount}
            </p>
            <p className="text-[12px] text-ink-2">Playlists</p>
          </div>
          <div>
            <p className="font-headline text-[18px] leading-6 font-semibold text-ink tabular-nums">
              186
            </p>
            <p className="text-[12px] text-ink-2">Artists</p>
          </div>
          <div>
            <p className="font-headline text-[18px] leading-6 font-semibold text-ink tabular-nums">
              {trackCount.toLocaleString()}
            </p>
            <p className="text-[12px] text-ink-2">Tracks</p>
          </div>
        </div>
      </section>

      {/* 2. Stat Tiles (separated by dividers only) */}
      <section className="grid grid-cols-3 divide-x divide-line bg-surface border border-line rounded-lg py-3">
        <div className="px-2.5 lg:px-4 flex flex-col gap-0.5">
          <span className="text-[11px] font-medium text-ink-2">Weekly Streaming</span>
          <span className="font-headline text-[18px] leading-6 font-semibold text-ink tabular-nums">
            18h 45m
          </span>
          <span className="text-[12px] text-success tabular-nums">+2.5h vs last wk</span>
          <span className="text-[11px] text-ink-2">of 20h goal</span>
        </div>
        <div className="px-2.5 lg:px-4 flex flex-col gap-0.5">
          <span className="text-[11px] font-medium text-ink-2">Offline Storage</span>
          <span className="font-headline text-[18px] leading-6 font-semibold text-ink tabular-nums">
            {totalOfflineGb.toFixed(1)} GB
          </span>
          <span className="text-[12px] text-primary tabular-nums">{storagePct}% of 64 GB</span>
          <span className="text-[11px] text-ink-2">{freeGb} GB free</span>
        </div>
        <button
          type="button"
          onClick={() => openAlbum('monsters')}
          className="px-2.5 lg:px-4 flex flex-col gap-0.5 text-left hover:bg-surface-2/40 transition-colors"
        >
          <span className="text-[11px] font-medium text-ink-2">Top Artist</span>
          <span className="font-headline text-[15px] leading-6 font-semibold text-ink truncate">
            The Midnight
          </span>
          <span className="text-[12px] text-secondary tabular-nums">#1 this month</span>
          <span className="text-[11px] text-ink-2 tabular-nums">34 hrs played</span>
        </button>
      </section>

      {/* Desktop 2-col split for Playlists & Social Accounts */}
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-7">
        {/* 3. Saved Playlists */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
                Saved Playlists
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-surface-2 text-ink-2 text-[11px] font-medium tabular-nums">
                {playlistCount}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('new-playlist')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-soft text-primary text-[11px] font-semibold hover:bg-primary hover:text-on-primary transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('search')}
                className="text-[12px] font-medium text-primary hover:underline"
              >
                See all
              </button>
            </div>
          </div>

          <ul className="flex flex-col gap-2">
            {savedPlaylists.map((playlist) => (
              <li key={playlist.id}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSheet({ type: 'playlist-detail', playlistId: playlist.id })
                  }
                  className="w-full flex items-center gap-3 p-2.5 rounded-md bg-surface hover:bg-surface-2 transition-colors text-left"
                >
                  <ArtworkImage
                    artwork={playlist.artwork}
                    alt={playlist.title}
                    className="w-12 h-12 rounded-sm object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-body text-[15px] leading-5 font-semibold text-ink truncate">
                      {playlist.title}
                    </p>
                    <p className="text-[12px] leading-4 text-ink-2 truncate">
                      {playlist.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-ink-2 shrink-0" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Connected Social Accounts */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
                Connected Social Accounts
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-surface-2 text-ink-2 text-[11px] font-medium tabular-nums">
                {connectedCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveSheet({ type: 'socials' })}
              className="text-[12px] font-medium text-primary hover:underline"
            >
              Manage
            </button>
          </div>
          <ul className="flex flex-col gap-2">
            {socialAccounts.map((acc) => (
              <li key={acc.id}>
                <button
                  type="button"
                  onClick={() => setActiveSheet({ type: 'socials' })}
                  className="w-full flex items-center gap-3 p-2.5 rounded-md bg-surface hover:bg-surface-2 transition-colors text-left"
                >
                  <div
                    className={`w-11 h-11 rounded-sm flex items-center justify-center shrink-0 ${
                      acc.connected ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-ink-2'
                    }`}
                  >
                    <SocialIcon icon={acc.icon} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-body text-[15px] leading-5 font-semibold text-ink truncate">
                      {acc.title}
                    </p>
                    <p className="text-[12px] leading-4 text-ink-2 truncate">{acc.subtitle}</p>
                  </div>
                  <ExternalLink className="w-[18px] h-[18px] text-ink-2 shrink-0" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 5. Activity Timeline (Artist Updates) */}
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
          Artist Updates
        </h2>
        <ol className="flex flex-col gap-3 border-l border-line ml-2 pl-4">
          {ARTIST_NOTIFICATIONS.map((item) => {
            const dotBg =
              item.color === 'primary'
                ? 'bg-primary'
                : item.color === 'secondary'
                  ? 'bg-secondary'
                  : 'bg-tertiary';
            return (
              <li key={item.id} className="relative">
                <span className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full ${dotBg}`} />
                <button
                  type="button"
                  onClick={() => item.albumId && openAlbum(item.albumId)}
                  className="text-left group"
                >
                  <p className="text-[14px] leading-5 text-ink">
                    <span className="font-semibold">{item.artist}</span> {item.action} ·{' '}
                    <span className="text-primary group-hover:underline">{item.highlight}</span>
                  </p>
                  <span className="text-[12px] leading-4 text-ink-2">{item.timeAgo}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
