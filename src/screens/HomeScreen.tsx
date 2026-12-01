import { useRef, useState } from 'react';
import { Check, Pause, Play, Plus } from 'lucide-react';
import { ArtworkImage } from '../components/ArtworkImage';
import { PythonAiStudio } from '../components/PythonAiStudio';
import { useSoundWave } from '../context/SoundWaveContext';
import {
  ALL_TRACKS,
  MADE_FOR_YOU_PLAYLISTS,
  NEW_RELEASES,
  TOP_CHARTS,
} from '../data/catalog';
import type { GenreFilter } from '../types/music';

const GENRE_FILTERS: GenreFilter[] = ['All', 'Indie Pop', 'Lo-Fi Beats', 'Synthwave'];

export function HomeScreen() {
  const {
    navigate,
    openAlbum,
    currentTrack,
    isPlaying,
    playTrackById,
    playPlaylist,
    homeGenreFilter,
    setHomeGenreFilter,
    savedReleaseIds,
    toggleSaveRelease,
    setActiveSheet,
  } = useSoundWave();

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeChartIdx, setActiveChartIdx] = useState(0);

  const filteredPlaylists =
    homeGenreFilter === 'All'
      ? MADE_FOR_YOU_PLAYLISTS
      : MADE_FOR_YOU_PLAYLISTS.filter((p) => p.genre === homeGenreFilter);

  const filteredReleases =
    homeGenreFilter === 'All'
      ? NEW_RELEASES
      : NEW_RELEASES.filter((r) => r.genre === homeGenreFilter);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.82;
    if (cardWidth > 0) {
      const idx = Math.min(TOP_CHARTS.length - 1, Math.round(el.scrollLeft / cardWidth));
      setActiveChartIdx(idx);
    }
  };

  const scrollToChart = (idx: number) => {
    setActiveChartIdx(idx);
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.84;
    el.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
  };

  return (
    <main className="flex-1 flex flex-col gap-7 px-4 lg:px-8 pt-4 lg:pt-7 pb-6">
      {/* 1. Hero Status Card */}
      <section aria-label="Top Artist of the Month">
        <article className="relative rounded-lg overflow-hidden border border-line bg-surface">
          <ArtworkImage
            artwork="hero_midnight_tour"
            alt="The Midnight World Tour 2026"
            className="w-full h-52 lg:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/20" />
          <div className="absolute inset-0 p-4 lg:p-6 flex flex-col justify-between">
            <span className="self-start px-3 py-1 rounded-full bg-primary-soft text-primary text-[11px] leading-[14px] tracking-[0.3px] font-medium border border-primary/30">
              Top Artist of the Month
            </span>
            <div className="flex flex-col gap-2">
              <div>
                <h1 className="font-headline text-[24px] lg:text-[32px] leading-[30px] lg:leading-[38px] tracking-[-0.35px] font-bold text-ink text-balance">
                  The Midnight World Tour 2026
                </h1>
                <p className="text-[12px] lg:text-[14px] text-ink-2 mt-1">
                  Stream the anniversary edition album now
                </p>
              </div>
              <div className="pt-1 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playTrackById('monsters-9');
                    openAlbum('monsters');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label hover:opacity-90 transition-opacity"
                >
                  <Play className="w-[18px] h-[18px] fill-current" />
                  <span className="text-[14px] leading-5 font-semibold">Listen Now</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* 2. Carousel: Top Charts */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
            Top Charts
          </h2>
          <button
            type="button"
            onClick={() => navigate('search')}
            className="text-[12px] leading-4 tracking-[0.2px] font-medium text-primary hover:underline"
          >
            See all
          </button>
        </div>
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex lg:grid lg:grid-cols-3 gap-3 overflow-x-auto lg:overflow-visible pb-1 snap-x no-scrollbar"
        >
          {TOP_CHARTS.map((chart) => {
            const track = ALL_TRACKS.find((t) => t.id === chart.trackId);
            const active = track && currentTrack.id === track.id && isPlaying;
            return (
              <article
                key={chart.id}
                className="w-[82%] lg:w-auto shrink-0 snap-start rounded-lg bg-surface border border-line overflow-hidden hover:border-primary/40 transition-colors"
              >
                <div
                  onClick={() => openAlbum(chart.albumId)}
                  className="relative h-36 lg:h-40 cursor-pointer"
                >
                  <ArtworkImage
                    artwork={chart.artwork}
                    alt={chart.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                  <span
                    className={`absolute top-2.5 left-2.5 px-2 py-1 rounded-full ${chart.badgeClass} text-[11px] leading-[14px] tracking-[0.3px] font-medium tabular-nums`}
                  >
                    {chart.rankLabel}
                  </span>
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openAlbum(chart.albumId)}
                    className="text-left min-w-0 flex-1"
                  >
                    <h3 className="font-body text-[15px] leading-5 font-semibold text-ink truncate">
                      {chart.title}
                    </h3>
                    <p className="text-[12px] leading-4 text-ink-2 truncate">{chart.artist}</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => playTrackById(chart.trackId)}
                    aria-label={`Play ${chart.title}`}
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-primary-soft text-primary hover:bg-primary hover:text-on-primary'
                    }`}
                  >
                    {active ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Page dots (mobile carousel indicator) */}
        <div className="flex lg:hidden items-center justify-center gap-1.5">
          {TOP_CHARTS.map((chart, idx) => (
            <button
              key={chart.id}
              type="button"
              aria-label={`View chart ${idx + 1}`}
              onClick={() => scrollToChart(idx)}
              className={`h-1.5 rounded-full transition-all ${
                activeChartIdx === idx ? 'w-5 bg-primary' : 'w-1.5 bg-line'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Python AI & Audio Lab */}
      <PythonAiStudio />

      {/* 3. Filter Chips */}
      <section aria-label="Genre filter" className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {GENRE_FILTERS.map((genre) => {
          const selected = homeGenreFilter === genre;
          return (
            <button
              key={genre}
              type="button"
              aria-pressed={selected}
              onClick={() => setHomeGenreFilter(genre)}
              className={`px-4 py-2 rounded-full font-label whitespace-nowrap text-[12px] leading-4 tracking-[0.2px] font-medium transition-colors ${
                selected
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-2 text-ink-2 border border-line hover:text-ink'
              }`}
            >
              {genre}
            </button>
          );
        })}
      </section>

      {/* Desktop 2-column split for Made For You & New Releases */}
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-7">
        {/* 4. List: Made For Alex Chen */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
                Made For Alex Chen
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-surface-2 text-ink-2 text-[11px] leading-[14px] font-medium tabular-nums">
                {homeGenreFilter === 'All' ? 6 : filteredPlaylists.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('library')}
              className="text-[12px] leading-4 tracking-[0.2px] font-medium text-primary hover:underline"
            >
              See all
            </button>
          </div>
          <ul className="flex flex-col gap-2">
            {filteredPlaylists.map((playlist) => {
              const isCurrentPlaylistPlaying =
                isPlaying && playlist.trackIds.includes(currentTrack.id);
              return (
                <li
                  key={playlist.id}
                  className="flex items-center gap-3 p-3 rounded-md bg-surface border border-line hover:border-primary/40 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSheet({ type: 'playlist-detail', playlistId: playlist.id })
                    }
                    className="flex items-center gap-3 min-w-0 flex-1 text-left"
                  >
                    <ArtworkImage
                      artwork={playlist.artwork}
                      alt={playlist.title}
                      className="w-14 h-14 rounded-sm object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-[15px] leading-5 font-semibold text-ink truncate">
                        {playlist.title}
                      </p>
                      <p className="text-[12px] leading-4 text-ink-2 line-clamp-2">
                        {playlist.description}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => playPlaylist(playlist)}
                    aria-label={`Play ${playlist.title}`}
                    className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 hover:opacity-90 transition-opacity"
                  >
                    {isCurrentPlaylistPlaying ? (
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

        {/* 5. List: New Releases */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
                New Releases
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-surface-2 text-ink-2 text-[11px] leading-[14px] font-medium tabular-nums">
                {homeGenreFilter === 'All' ? 12 : filteredReleases.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('search')}
              className="text-[12px] leading-4 tracking-[0.2px] font-medium text-primary hover:underline"
            >
              More
            </button>
          </div>
          <ul className="flex flex-col gap-2">
            {filteredReleases.map((rel) => {
              const saved = savedReleaseIds.includes(rel.id);
              return (
                <li
                  key={rel.id}
                  className="flex items-center gap-3 p-3 rounded-md bg-surface border border-line hover:border-primary/40 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => openAlbum(rel.albumId)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-left"
                  >
                    <ArtworkImage
                      artwork={rel.artwork}
                      alt={rel.title}
                      className="w-14 h-14 rounded-sm object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-[15px] leading-5 font-semibold text-ink truncate">
                        {rel.title}
                      </p>
                      <p className="text-[12px] leading-4 text-ink-2 truncate">{rel.meta}</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSaveRelease(rel.id)}
                    aria-label={
                      saved ? `Remove ${rel.title} from library` : `Add ${rel.title} to library`
                    }
                    className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      saved
                        ? 'bg-primary-soft border-primary/50 text-primary'
                        : 'bg-surface-2 border-line text-ink hover:text-primary'
                    }`}
                  >
                    {saved ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
