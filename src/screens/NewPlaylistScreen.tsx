import { useState } from 'react';
import { Music } from 'lucide-react';
import { ArtworkImage } from '../components/ArtworkImage';
import { useSoundWave } from '../context/SoundWaveContext';
import type { ArtworkKey } from '../types/music';

const COVER_OPTIONS: { key: ArtworkKey; label: string }[] = [
  { key: 'playlist_synthwave_run', label: 'Synthwave Run' },
  { key: 'album_monsters', label: 'Monsters' },
  { key: 'album_endless_summer', label: 'Endless Summer' },
  { key: 'playlist_lofi_study', label: 'Lo-Fi Study' },
  { key: 'playlist_indie_pop', label: 'Indie Pop' },
];

export function NewPlaylistScreen() {
  const { goBack, createPlaylist } = useSoundWave();

  const [title, setTitle] = useState('Synthwave Late Night Drive');
  const [description, setDescription] = useState(
    'Melancholic beats and neon synths for the midnight commute'
  );
  const [isPublic, setIsPublic] = useState(true);
  const [artwork, setArtwork] = useState<ArtworkKey>('playlist_synthwave_run');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createPlaylist({ title, description, isPublic, artwork });
  };

  return (
    <main className="flex-1 flex flex-col gap-7 px-4 lg:px-8 pt-4 lg:pt-7 pb-6 max-w-2xl mx-auto w-full">
      <form onSubmit={handleSubmit} className="flex flex-col gap-7">
        {/* 1. Cover preview + Form */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-surface border border-line">
            <div className="flex items-center gap-3">
              <ArtworkImage
                artwork={artwork}
                alt="Playlist cover preview"
                className="w-20 h-20 rounded-md object-cover shrink-0 border border-line"
              />
              <div>
                <h1 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
                  {title.trim() || 'New Playlist'}
                </h1>
                <p className="text-[12px] leading-4 text-ink-2 mt-1">
                  Custom cover art · Ready to curate
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {COVER_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setArtwork(opt.key)}
                  title={opt.label}
                  aria-label={`Choose ${opt.label} cover`}
                  className={`w-9 h-9 rounded-md overflow-hidden border-2 transition-all ${
                    artwork === opt.key ? 'border-primary scale-105' : 'border-line opacity-70 hover:opacity-100'
                  }`}
                >
                  <ArtworkImage
                    artwork={opt.key}
                    alt={opt.label}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 bg-surface border border-line rounded-xl p-4 lg:p-6">
            <div className="flex flex-col gap-1">
              <label htmlFor="playlist-title" className="text-[12px] leading-4 font-medium text-ink">
                Playlist Title
              </label>
              <input
                id="playlist-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full rounded-md bg-surface-2 border border-line px-3 py-3 text-[14px] text-ink focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <p className="text-[12px] leading-4 text-ink-2">
                Give your playlist a memorable name
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="playlist-desc" className="text-[12px] leading-4 font-medium text-ink">
                Description
              </label>
              <textarea
                id="playlist-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-md bg-surface-2 border border-line px-3 py-3 text-[14px] text-ink focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <p className="text-[12px] leading-4 text-ink-2">
                Optional details about the mood or genre
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-line">
              <div>
                <p className="font-body text-[15px] leading-5 font-semibold text-ink">
                  Public Playlist
                </p>
                <p className="text-[12px] leading-4 text-ink-2">
                  Allow friends to discover and follow
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-surface-2 border border-line rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-ink after:rounded-full after:h-5 after:w-5 after:transition-transform peer-checked:after:translate-x-5" />
              </label>
            </div>
          </div>
        </section>

        {/* 2. Action Bar (sits in the flow) */}
        <section className="bg-surface border border-line rounded-xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-ink-2">
              <Music className="w-5 h-5 text-primary" />
              <span className="text-[14px] text-ink-2 tabular-nums">3 starter tracks ready</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-primary-soft text-primary text-[11px] font-medium">
              Draft
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={goBack}
              className="py-3 px-4 rounded-full bg-surface-2 text-ink border border-line font-label text-[14px] font-semibold hover:bg-line/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-3 px-4 rounded-full bg-primary text-on-primary font-label text-[14px] font-semibold hover:opacity-90 transition-opacity"
            >
              Create Playlist
            </button>
          </div>
        </section>
      </form>
    </main>
  );
}
