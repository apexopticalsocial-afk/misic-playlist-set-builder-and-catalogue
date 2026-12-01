import {
  ChevronRight,
  Download,
  Gauge,
  GitCompareArrows,
  LogOut,
  Sliders,
  Sparkles,
  Volume2,
  Wifi,
} from 'lucide-react';
import { useSoundWave } from '../context/SoundWaveContext';

export function SettingsScreen() {
  const {
    userName,
    activePlan,
    billingInterval,
    downloadedPlaylists,
    toggleDownloadedPlaylist,
    totalOfflineGb,
    streamingQuality,
    eqPreset,
    crossfadeSeconds,
    wifiOnly,
    setWifiOnly,
    smartDownloads,
    setSmartDownloads,
    audioNormalization,
    setAudioNormalization,
    setActiveSheet,
    signOut,
    showToast,
  } = useSoundWave();

  const planName =
    activePlan === 'individual' ? 'Individual' : activePlan === 'duo' ? 'Duo' : 'Family';
  const basePrice = activePlan === 'individual' ? 10.99 : activePlan === 'duo' ? 14.99 : 16.99;
  const displayPrice =
    billingInterval === 'annual' ? (basePrice * 0.8).toFixed(2) : basePrice.toFixed(2);

  return (
    <main className="flex-1 flex flex-col gap-7 px-4 lg:px-8 pt-4 lg:pt-7 pb-6">
      <div className="hidden lg:flex items-center justify-between">
        <h1 className="font-headline text-[30px] leading-9 tracking-[-0.4px] font-bold text-ink">
          Settings
        </h1>
      </div>

      {/* 1. Detail Header */}
      <section className="bg-surface border border-line rounded-xl p-4 lg:p-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
            {userName}
          </h2>
          <p className="text-[14px] leading-5 text-primary mt-1">
            SoundWave Premium {planName} (${displayPrice}/month)
          </p>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-2 border border-line text-[12px] font-semibold text-ink hover:border-danger/60 hover:text-danger transition-colors shrink-0"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </section>

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-7">
        {/* 2. Downloaded Playlists (8 rows with switch) */}
        <section className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
                Downloaded Playlists
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-surface-2 text-ink-2 text-[11px] font-medium tabular-nums">
                {downloadedPlaylists.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                showToast(`Offline sync active: ${totalOfflineGb.toFixed(1)} GB used of 64 GB`)
              }
              className="text-[12px] font-medium text-primary hover:underline"
            >
              Manage ({totalOfflineGb.toFixed(1)} GB)
            </button>
          </div>

          <ul className="bg-surface border border-line rounded-xl divide-y divide-line">
            {downloadedPlaylists.map((item) => (
              <li key={item.id} className="flex items-center gap-3 px-4 py-3">
                <Download
                  className={`w-5 h-5 shrink-0 transition-colors ${
                    item.enabled ? 'text-primary' : 'text-ink-2'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="font-body text-[15px] leading-5 font-semibold text-ink truncate">
                    {item.title}
                  </p>
                  <p className="text-[12px] leading-4 text-ink-2 truncate">{item.artists}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={item.enabled}
                    onChange={() => toggleDownloadedPlaylist(item.id)}
                    aria-label={`Toggle offline download for ${item.title}`}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-surface-2 border border-line rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-ink after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:after:translate-x-5" />
                </label>
              </li>
            ))}
          </ul>
        </section>

        {/* Playback + Storage groups */}
        <div className="lg:col-span-5 flex flex-col gap-7">
          {/* 3. Settings Group: Playback */}
          <section className="flex flex-col gap-2">
            <h2 className="text-[12px] leading-4 tracking-[0.2px] font-medium text-ink-2 uppercase px-1">
              Playback
            </h2>
            <ul className="bg-surface border border-line rounded-xl divide-y divide-line">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveSheet({ type: 'quality' })}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surface-2 transition-colors text-left"
                >
                  <Gauge className="w-5 h-5 text-primary shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-body text-[15px] leading-5 font-semibold text-ink">
                        Streaming Quality
                      </p>
                      <span className="text-[12px] font-medium text-primary whitespace-nowrap">
                        {streamingQuality}
                      </span>
                    </div>
                    <p className="text-[12px] leading-4 text-ink-2">
                      {streamingQuality === 'Lossless FLAC'
                        ? 'Uncompressed 1,411 kbps FLAC'
                        : 'Stream at up to 320 kbps AAC'}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-ink-2 shrink-0" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveSheet({ type: 'equalizer' })}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surface-2 transition-colors text-left"
                >
                  <Sliders className="w-5 h-5 text-primary shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-body text-[15px] leading-5 font-semibold text-ink">
                        Equalizer
                      </p>
                      <span className="text-[12px] font-medium text-primary whitespace-nowrap">
                        {eqPreset}
                      </span>
                    </div>
                    <p className="text-[12px] leading-4 text-ink-2">
                      Custom 10-band audio shaping
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-ink-2 shrink-0" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveSheet({ type: 'crossfade' })}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surface-2 transition-colors text-left"
                >
                  <GitCompareArrows className="w-5 h-5 text-primary shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-body text-[15px] leading-5 font-semibold text-ink">
                        Crossfade
                      </p>
                      <span className="text-[12px] font-medium text-primary tabular-nums whitespace-nowrap">
                        {crossfadeSeconds} seconds
                      </span>
                    </div>
                    <p className="text-[12px] leading-4 text-ink-2">
                      Smooth transition between tracks
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-ink-2 shrink-0" />
                </button>
              </li>
            </ul>
          </section>

          {/* 3b. Settings Group: Storage */}
          <section className="flex flex-col gap-2">
            <h2 className="text-[12px] leading-4 tracking-[0.2px] font-medium text-ink-2 uppercase px-1">
              Storage
            </h2>
            <ul className="bg-surface border border-line rounded-xl divide-y divide-line">
              <li className="flex items-center gap-3 px-4 py-3">
                <Wifi className="w-5 h-5 text-primary shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-body text-[15px] leading-5 font-semibold text-ink">
                    Download over Wi-Fi Only
                  </p>
                  <p className="text-[12px] leading-4 text-ink-2">
                    Prevent cellular data usage for offline sync
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={wifiOnly}
                    onChange={(e) => setWifiOnly(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-surface-2 border border-line rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-ink after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:after:translate-x-5" />
                </label>
              </li>
              <li className="flex items-center gap-3 px-4 py-3">
                <Sparkles className="w-5 h-5 text-primary shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-body text-[15px] leading-5 font-semibold text-ink">
                    Smart Downloads
                  </p>
                  <p className="text-[12px] leading-4 text-ink-2">
                    Automatically download liked Indie Pop tracks
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={smartDownloads}
                    onChange={(e) => setSmartDownloads(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-surface-2 border border-line rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-ink after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:after:translate-x-5" />
                </label>
              </li>
              <li className="flex items-center gap-3 px-4 py-3">
                <Volume2 className="w-5 h-5 text-primary shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-body text-[15px] leading-5 font-semibold text-ink">
                    Audio Normalization
                  </p>
                  <p className="text-[12px] leading-4 text-ink-2">
                    Set a consistent volume level across tracks
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={audioNormalization}
                    onChange={(e) => setAudioNormalization(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-surface-2 border border-line rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-ink after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:after:translate-x-5" />
                </label>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
