import { useState } from 'react';
import { Cast, Check, Play, Speaker, Tv, X } from 'lucide-react';
import { useSoundWave } from '../context/SoundWaveContext';
import {
  ALL_TRACKS,
  ARTIST_NOTIFICATIONS,
  MADE_FOR_YOU_PLAYLISTS,
} from '../data/catalog';
import type { EqPreset, StreamingQuality } from '../types/music';
import { ArtworkImage } from './ArtworkImage';

const QUALITY_OPTIONS: { value: StreamingQuality; detail: string }[] = [
  { value: 'Normal (96 kbps)', detail: 'Data saver for cellular streaming' },
  { value: 'High (160 kbps)', detail: 'Balanced quality and storage' },
  { value: 'Very High', detail: 'Stream at up to 320 kbps AAC' },
  { value: 'Lossless FLAC', detail: 'Bit-perfect 1,411 kbps studio audio' },
];

const EQ_OPTIONS: { value: EqPreset; detail: string }[] = [
  { value: 'Flat', detail: 'Uncolored studio reference response' },
  { value: 'Synthwave Boost', detail: 'Warm analog lows & crisp shimmering highs' },
  { value: 'Bass Boost', detail: 'Deep sub-bass punch for driving beats' },
  { value: 'Late Night', detail: 'Softened transients for quiet listening' },
];

export function OverlaySheets() {
  const {
    activeSheet,
    setActiveSheet,
    toastMessage,
    openAlbum,
    savedPlaylists,
    playPlaylist,
    playTrack,
    streamingQuality,
    setStreamingQuality,
    eqPreset,
    setEqPreset,
    crossfadeSeconds,
    setCrossfadeSeconds,
    socialAccounts,
    toggleSocialAccount,
    activePlan,
    billingInterval,
    userEmail,
    showToast,
  } = useSoundWave();

  const [resetEmail, setResetEmail] = useState(userEmail);

  const close = () => setActiveSheet(null);

  const renderSheetBody = () => {
    if (!activeSheet) return null;

    switch (activeSheet.type) {
      case 'notifications':
        return (
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-[18px] font-bold text-ink">
              Artist Updates &amp; Releases
            </h3>
            <ul className="flex flex-col gap-2">
              {ARTIST_NOTIFICATIONS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      if (item.albumId) openAlbum(item.albumId);
                    }}
                    className="w-full p-3 rounded-lg bg-surface-2 border border-line hover:border-primary/40 text-left flex items-start gap-3 transition-colors"
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                        item.color === 'primary'
                          ? 'bg-primary'
                          : item.color === 'secondary'
                            ? 'bg-secondary'
                            : 'bg-tertiary'
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] text-ink">
                        <span className="font-semibold">{item.artist}</span> {item.action} ·{' '}
                        <span className="text-primary">{item.highlight}</span>
                      </p>
                      <span className="text-[12px] text-ink-2">{item.timeAgo}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );

      case 'playlist-detail': {
        const allPlaylists = [...savedPlaylists, ...MADE_FOR_YOU_PLAYLISTS];
        const playlist = allPlaylists.find((p) => p.id === activeSheet.playlistId);
        if (!playlist) return null;
        const tracks = playlist.trackIds
          .map((id) => ALL_TRACKS.find((t) => t.id === id))
          .filter((t): t is NonNullable<typeof t> => Boolean(t));

        return (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <ArtworkImage
                artwork={playlist.artwork}
                alt={playlist.title}
                className="w-16 h-16 rounded-md object-cover border border-line shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-headline text-[18px] font-bold text-ink truncate">
                  {playlist.title}
                </h3>
                <p className="text-[12px] text-ink-2 truncate">{playlist.description}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playPlaylist(playlist);
                  close();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-[13px] font-semibold shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play</span>
              </button>
            </div>
            <ul className="flex flex-col gap-1.5 max-h-64 overflow-y-auto">
              {tracks.map((track, idx) => (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => {
                      playTrack(track, tracks);
                      close();
                    }}
                    className="w-full flex items-center gap-3 p-2.5 rounded-md bg-surface-2 hover:bg-line/40 text-left transition-colors"
                  >
                    <span className="w-5 text-center text-[12px] text-ink-2 tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-semibold text-ink truncate">{track.title}</p>
                      <p className="text-[12px] text-ink-2 truncate">
                        {track.artist} · {track.durationLabel}
                      </p>
                    </div>
                    <Play className="w-4 h-4 text-primary shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );
      }

      case 'quality':
        return (
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-[18px] font-bold text-ink">Streaming Quality</h3>
            <div className="flex flex-col gap-2">
              {QUALITY_OPTIONS.map((opt) => {
                const selected = streamingQuality === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setStreamingQuality(opt.value);
                      showToast(`Streaming quality set to ${opt.value}`);
                      close();
                    }}
                    className={`p-3 rounded-lg border text-left flex items-center justify-between transition-colors ${
                      selected
                        ? 'bg-primary-soft/50 border-primary text-ink'
                        : 'bg-surface-2 border-line text-ink hover:border-primary/40'
                    }`}
                  >
                    <div>
                      <p className="text-[14px] font-semibold">{opt.value}</p>
                      <p className="text-[12px] text-ink-2">{opt.detail}</p>
                    </div>
                    {selected && <Check className="w-5 h-5 text-primary shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'equalizer':
        return (
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-[18px] font-bold text-ink">Equalizer Presets</h3>
            <div className="flex flex-col gap-2">
              {EQ_OPTIONS.map((opt) => {
                const selected = eqPreset === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setEqPreset(opt.value);
                      showToast(`Equalizer preset: ${opt.value}`);
                      close();
                    }}
                    className={`p-3 rounded-lg border text-left flex items-center justify-between transition-colors ${
                      selected
                        ? 'bg-primary-soft/50 border-primary text-ink'
                        : 'bg-surface-2 border-line text-ink hover:border-primary/40'
                    }`}
                  >
                    <div>
                      <p className="text-[14px] font-semibold">{opt.value}</p>
                      <p className="text-[12px] text-ink-2">{opt.detail}</p>
                    </div>
                    {selected && <Check className="w-5 h-5 text-primary shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'crossfade':
        return (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-[18px] font-bold text-ink">Crossfade Duration</h3>
              <span className="text-[14px] font-semibold text-primary tabular-nums">
                {crossfadeSeconds} seconds
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={12}
              step={1}
              value={crossfadeSeconds}
              onChange={(e) => setCrossfadeSeconds(Number(e.target.value))}
              className="w-full accent-[#9D79FF]"
            />
            <div className="flex justify-between text-[12px] text-ink-2 tabular-nums">
              <span>Off (0s)</span>
              <span>6s</span>
              <span>12s</span>
            </div>
            <button
              type="button"
              onClick={close}
              className="w-full py-2.5 rounded-full bg-primary text-on-primary text-[14px] font-semibold"
            >
              Done
            </button>
          </div>
        );

      case 'cast':
        return (
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-[18px] font-bold text-ink">Connect to a Device</h3>
            <div className="flex flex-col gap-2">
              {[
                { name: 'This Browser (Web Audio)', icon: Cast, active: true },
                { name: 'Living Room Studio Monitors', icon: Speaker, active: false },
                { name: 'Apple TV 4K — Lounge', icon: Tv, active: false },
              ].map((dev) => (
                <button
                  key={dev.name}
                  type="button"
                  onClick={() => {
                    showToast(`Audio output: ${dev.name}`);
                    close();
                  }}
                  className={`p-3 rounded-lg border flex items-center justify-between transition-colors ${
                    dev.active
                      ? 'bg-primary-soft/50 border-primary text-ink'
                      : 'bg-surface-2 border-line text-ink hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <dev.icon className="w-5 h-5 text-primary" />
                    <span className="text-[14px] font-medium">{dev.name}</span>
                  </div>
                  {dev.active && <span className="text-[11px] text-primary font-semibold">Active</span>}
                </button>
              ))}
            </div>
          </div>
        );

      case 'socials':
        return (
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-[18px] font-bold text-ink">
              Manage Connected Accounts
            </h3>
            <div className="flex flex-col gap-2">
              {socialAccounts.map((acc) => (
                <div
                  key={acc.id}
                  className="p-3 rounded-lg bg-surface-2 border border-line flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold text-ink truncate">{acc.title}</p>
                    <p className="text-[12px] text-ink-2 truncate">{acc.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSocialAccount(acc.id)}
                    className={`px-3 py-1 rounded-full text-[12px] font-semibold shrink-0 transition-colors ${
                      acc.connected
                        ? 'bg-primary-soft text-primary border border-primary/40'
                        : 'bg-surface text-ink-2 border border-line hover:text-ink'
                    }`}
                  >
                    {acc.connected ? 'Connected' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'billing': {
        const planName =
          activePlan === 'individual' ? 'Individual' : activePlan === 'duo' ? 'Duo' : 'Family';
        const price = activePlan === 'individual' ? 10.99 : activePlan === 'duo' ? 14.99 : 16.99;
        const finalPrice =
          billingInterval === 'annual' ? (price * 0.8).toFixed(2) : price.toFixed(2);
        return (
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-[18px] font-bold text-ink">Billing Details</h3>
            <dl className="bg-surface-2 border border-line rounded-lg divide-y divide-line">
              <div className="px-3.5 py-2.5 flex justify-between text-[13px]">
                <dt className="text-ink-2">Current Plan</dt>
                <dd className="font-semibold text-ink">Premium {planName}</dd>
              </div>
              <div className="px-3.5 py-2.5 flex justify-between text-[13px]">
                <dt className="text-ink-2">Billing Cycle</dt>
                <dd className="font-semibold text-ink capitalize">{billingInterval}</dd>
              </div>
              <div className="px-3.5 py-2.5 flex justify-between text-[13px]">
                <dt className="text-ink-2">Rate</dt>
                <dd className="font-semibold text-primary tabular-nums">${finalPrice}/month</dd>
              </div>
              <div className="px-3.5 py-2.5 flex justify-between text-[13px]">
                <dt className="text-ink-2">Next Renewal</dt>
                <dd className="font-semibold text-ink">Jan 1, 2027</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={close}
              className="w-full py-2.5 rounded-full bg-primary text-on-primary text-[14px] font-semibold"
            >
              Close
            </button>
          </div>
        );
      }

      case 'forgot-password':
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              showToast(`Password reset link sent to ${resetEmail}`);
              close();
            }}
            className="flex flex-col gap-3"
          >
            <h3 className="font-headline text-[18px] font-bold text-ink">Reset Password</h3>
            <p className="text-[12px] text-ink-2">
              Enter your account email and we will send a recovery link.
            </p>
            <input
              type="email"
              required
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              className="w-full rounded-md bg-surface-2 border border-line px-3 py-2.5 text-[14px] text-ink focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-primary text-on-primary text-[14px] font-semibold"
            >
              Send Reset Link
            </button>
          </form>
        );
    }
  };

  return (
    <>
      {activeSheet && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={close}
        >
          <div
            className="w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-surface border border-line p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-end mb-1">
              <button
                type="button"
                onClick={close}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-surface-2 text-ink-2 hover:text-ink flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderSheetBody()}
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-full bg-inverse border border-primary/50 text-ink text-[13px] font-medium shadow-xl pointer-events-none whitespace-nowrap">
          {toastMessage}
        </div>
      )}
    </>
  );
}
