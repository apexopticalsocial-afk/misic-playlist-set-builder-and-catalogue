import {
  Check,
  Download,
  Heart,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Share2,
  Shuffle,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { ArtworkImage } from '../components/ArtworkImage';
import { useSoundWave } from '../context/SoundWaveContext';
import { ALBUMS } from '../data/catalog';

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export function AlbumViewScreen() {
  const {
    selectedAlbumId,
    openAlbum,
    currentTrack,
    isPlaying,
    progressSec,
    isShuffle,
    repeatMode,
    playTrack,
    togglePlayPause,
    seekTo,
    nextTrack,
    prevTrack,
    toggleShuffle,
    cycleRepeat,
    likedTrackIds,
    toggleLikeTrack,
    likedAlbumIds,
    toggleLikeAlbum,
    downloadedAlbumIds,
    toggleDownloadAlbum,
    showToast,
  } = useSoundWave();

  const album = ALBUMS[selectedAlbumId] ?? ALBUMS.monsters;
  const isAlbumLiked = likedAlbumIds.includes(album.id);
  const isAlbumDownloaded = downloadedAlbumIds.includes(album.id);
  const isCurrentTrackLiked = likedTrackIds.includes(currentTrack.id);

  const otherAlbums = [ALBUMS['endless-summer'], ALBUMS['days-of-thunder'], ALBUMS.kids].filter(
    (a) => a.id !== album.id
  );
  // Ensure 3 items in the "More by The Midnight" grid just like Stitch
  const discographyCards =
    otherAlbums.length === 3
      ? otherAlbums
      : [ALBUMS.monsters, ALBUMS['endless-summer'], ALBUMS['days-of-thunder'], ALBUMS.kids]
          .filter((a) => a.id !== album.id)
          .slice(0, 3);

  const progressPct = Math.min(100, Math.max(0, (progressSec / currentTrack.durationSec) * 100));
  const remainingSec = Math.max(0, currentTrack.durationSec - progressSec);

  return (
    <main className="flex-1 flex flex-col gap-7 px-4 lg:px-8 pt-4 lg:pt-7 pb-6">
      {/* Top Split on Desktop: Album Detail Header + Media Player side-by-side */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-7">
        {/* 1. Detail Header */}
        <section className="lg:col-span-7 flex flex-col gap-3">
          <div className="rounded-xl overflow-hidden border border-line">
            <ArtworkImage
              artwork={album.artwork}
              alt={`${album.title} album cover`}
              className="w-full h-56 lg:h-72 object-cover"
            />
          </div>

          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-headline text-[24px] lg:text-[30px] leading-[30px] lg:leading-[36px] tracking-[-0.35px] font-bold text-ink">
                {album.title}
              </h1>
              <p className="text-[15px] leading-[22px] text-primary font-medium">{album.artist}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleLikeAlbum(album.id)}
                aria-label="Save album"
                className={`w-9 h-9 rounded-full bg-surface-2 border border-line flex items-center justify-center transition-colors ${
                  isAlbumLiked ? 'text-secondary border-secondary/50' : 'text-ink-2 hover:text-ink'
                }`}
              >
                <Heart className={`w-5 h-5 ${isAlbumLiked ? 'fill-current' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => toggleDownloadAlbum(album.id)}
                aria-label="Download album"
                className={`w-9 h-9 rounded-full bg-surface-2 border border-line flex items-center justify-center transition-colors ${
                  isAlbumDownloaded ? 'text-success border-success/50' : 'text-ink hover:text-primary'
                }`}
              >
                {isAlbumDownloaded ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Download className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => showToast(`Copied share link for ${album.title}`)}
                aria-label="Share album"
                className="w-9 h-9 rounded-full bg-surface-2 border border-line text-ink hover:text-primary flex items-center justify-center transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-line bg-surface border border-line rounded-lg py-3 text-center">
            <div>
              <p className="font-headline text-[18px] leading-6 font-semibold text-ink tabular-nums">
                {album.totalTracks}
              </p>
              <p className="text-[12px] leading-4 text-ink-2">Tracks</p>
            </div>
            <div>
              <p className="font-headline text-[18px] leading-6 font-semibold text-ink tabular-nums">
                {album.lengthLabel}
              </p>
              <p className="text-[12px] leading-4 text-ink-2">Length</p>
            </div>
            <div>
              <p className="font-headline text-[18px] leading-6 font-semibold text-ink tabular-nums">
                {album.year}
              </p>
              <p className="text-[12px] leading-4 text-ink-2">Year</p>
            </div>
          </div>
        </section>

        {/* 3. Media Player (Interactive) */}
        <section className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="rounded-xl bg-surface border border-line p-4 lg:p-6 flex flex-col gap-4 h-full justify-center">
            <div className="flex items-center gap-3">
              <ArtworkImage
                artwork={currentTrack.artwork}
                alt={currentTrack.title}
                className="w-16 h-16 lg:w-20 lg:h-20 rounded-md object-cover shrink-0 border border-line"
              />
              <div className="min-w-0 flex-1">
                <span className="text-[11px] leading-[14px] tracking-[0.3px] font-medium text-primary uppercase">
                  Now Playing
                </span>
                <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink truncate">
                  {currentTrack.title}
                </h2>
                <p className="text-[12px] leading-4 text-ink-2 truncate">{currentTrack.artist}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleLikeTrack(currentTrack.id)}
                aria-label="Favorite track"
                className={`p-1.5 transition-colors ${
                  isCurrentTrackLiked ? 'text-primary' : 'text-ink-2 hover:text-ink'
                }`}
              >
                <Heart className={`w-[22px] h-[22px] ${isCurrentTrackLiked ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="relative w-full h-3 flex items-center">
                <div className="w-full h-1.5 rounded-full bg-surface-2 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={currentTrack.durationSec}
                  value={progressSec}
                  onChange={(e) => seekTo(Number(e.target.value))}
                  aria-label="Seek track position"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between text-[12px] text-ink-2 tabular-nums">
                <span>{formatTime(progressSec)}</span>
                <span>-{formatTime(remainingSec)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between px-2">
              <button
                type="button"
                onClick={toggleShuffle}
                aria-label="Shuffle"
                className={`p-2 transition-colors ${
                  isShuffle ? 'text-primary' : 'text-ink-2 hover:text-ink'
                }`}
              >
                <Shuffle className="w-[22px] h-[22px]" />
              </button>
              <button
                type="button"
                onClick={prevTrack}
                aria-label="Previous"
                className="text-ink hover:text-primary p-2 transition-colors"
              >
                <SkipBack className="w-7 h-7" />
              </button>
              <button
                type="button"
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center hover:opacity-90 active:scale-95 transition-all"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={nextTrack}
                aria-label="Next"
                className="text-ink hover:text-primary p-2 transition-colors"
              >
                <SkipForward className="w-7 h-7" />
              </button>
              <button
                type="button"
                onClick={cycleRepeat}
                aria-label="Repeat"
                className={`p-2 transition-colors ${
                  repeatMode !== 'off' ? 'text-primary' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {repeatMode === 'one' ? (
                  <Repeat1 className="w-[22px] h-[22px]" />
                ) : (
                  <Repeat className="w-[22px] h-[22px]" />
                )}
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* 2. Carousel: More by The Midnight */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
            More by The Midnight
          </h2>
          <button
            type="button"
            onClick={() => openAlbum('endless-summer')}
            className="text-[12px] leading-4 font-medium text-primary hover:underline"
          >
            See all
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2 lg:gap-4">
          {discographyCards.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openAlbum(item.id)}
              className="bg-surface border border-line rounded-md overflow-hidden text-left hover:border-primary/50 transition-colors"
            >
              <ArtworkImage
                artwork={item.artwork}
                alt={item.title}
                className="w-full aspect-square object-cover"
              />
              <div className="p-2 lg:p-3">
                <p className="text-[12px] lg:text-[13px] font-medium text-ink truncate">
                  {item.title}
                </p>
                <p className="text-[11px] text-ink-2 truncate">
                  {item.subtitleTag ?? `${item.type} · ${item.year}`}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Split on Desktop: Track List + Album Details */}
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-7">
        {/* 4. Track List */}
        <section className="lg:col-span-8 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
                Track List
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-surface-2 text-ink-2 text-[11px] font-medium tabular-nums">
                {album.totalTracks}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                const rand = album.tracks[Math.floor(Math.random() * album.tracks.length)];
                if (rand) playTrack(rand, album.tracks);
              }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-soft text-primary hover:bg-primary hover:text-on-primary transition-colors"
            >
              <Shuffle className="w-4 h-4" />
              <span className="text-[12px] font-medium">Shuffle</span>
            </button>
          </div>

          <ul className="flex flex-col gap-1.5">
            {album.tracks.map((track) => {
              const active = currentTrack.id === track.id;
              const playingThis = active && isPlaying;
              return (
                <li
                  key={track.id}
                  className={`flex items-center gap-3 p-2.5 rounded-md border transition-colors ${
                    active
                      ? 'bg-primary-soft/40 border-primary/50'
                      : 'bg-surface border-line hover:border-primary/30'
                  }`}
                >
                  <span
                    className={`w-6 text-center text-[12px] font-medium tabular-nums ${
                      active ? 'text-primary font-semibold' : 'text-ink-2'
                    }`}
                  >
                    {track.number}
                  </span>
                  <button
                    type="button"
                    onClick={() => playTrack(track, album.tracks)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p
                      className={`font-body text-[15px] leading-5 font-semibold truncate ${
                        active ? 'text-primary' : 'text-ink'
                      }`}
                    >
                      {track.title}
                    </p>
                    <p className="text-[12px] leading-4 text-ink-2 truncate tabular-nums">
                      {track.artist} · {track.durationLabel} · {track.bitrate}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => playTrack(track, album.tracks)}
                    aria-label={playingThis ? `Pause ${track.title}` : `Play ${track.title}`}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      playingThis
                        ? 'bg-primary text-on-primary'
                        : 'bg-primary-soft text-primary hover:bg-primary hover:text-on-primary'
                    }`}
                  >
                    {playingThis ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 5. Property List: Album Details */}
        <section className="lg:col-span-4 flex flex-col gap-3">
          <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
            Album Details
          </h2>
          <dl className="bg-surface border border-line rounded-lg divide-y divide-line">
            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <dt className="text-[12px] text-ink-2">Released</dt>
              <dd className="text-[12px] font-medium text-ink">{album.released}</dd>
            </div>
            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <dt className="text-[12px] text-ink-2">Label</dt>
              <dd className="text-[12px] font-medium text-ink">{album.label}</dd>
            </div>
            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <dt className="text-[12px] text-ink-2">Format</dt>
              <dd className="text-[12px] font-medium text-ink">{album.format}</dd>
            </div>
            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <dt className="text-[12px] text-ink-2">Credits</dt>
              <dd className="text-[12px] font-medium text-ink text-right">{album.credits}</dd>
            </div>
            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <dt className="text-[12px] text-ink-2">Copyright</dt>
              <dd className="text-[12px] font-medium text-ink">{album.copyright}</dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
