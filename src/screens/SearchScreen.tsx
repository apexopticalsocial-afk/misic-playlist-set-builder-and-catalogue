import { useMemo, useState } from 'react';
import { ChevronDown, ListMusic, Pause, Play, X } from 'lucide-react';
import { ArtworkImage } from '../components/ArtworkImage';
import { useSoundWave } from '../context/SoundWaveContext';
import { ALL_TRACKS, EXTRA_TRENDING_TRACKS, MONSTERS_TRACKS, SEARCH_CARDS } from '../data/catalog';
import type { SearchScope, SearchTypeChip, SortOption } from '../types/music';

const SCOPES: SearchScope[] = ['All Library', 'Songs', 'Albums', 'Artists', 'Playlists'];
const TYPE_CHIPS: SearchTypeChip[] = [
  'Songs',
  'Albums',
  'Artists',
  'Playlists',
  'Podcasts',
  'Genres',
];
const SORT_OPTIONS: SortOption[] = ['Relevance', 'Top Rated', 'Newest', 'Title A-Z'];

const TRENDING_SYNTHWAVE = [
  { trackId: 'es-3', title: 'Vampires', meta: 'The Midnight · 5:02 · Endless Summer', artwork: 'album_endless_summer' as const },
  { trackId: 'trend-nightcall', title: 'Nightcall', meta: 'Kavinsky · 4:19 · OutRun', artwork: 'playlist_synthwave_run' as const },
  { trackId: 'trend-resonance', title: 'Resonance', meta: 'HOME · 3:32 · Odyssey', artwork: 'album_kids' as const },
  { trackId: 'trend-tech-noir', title: 'Tech Noir', meta: 'Gunship · 4:46 · Gunship', artwork: 'album_monsters' as const },
  { trackId: 'trend-real-hero', title: 'A Real Hero', meta: 'College & Electric Youth · 4:27 · Drive OST', artwork: 'album_days_of_thunder' as const },
  { trackId: 'trend-face-of-evil', title: 'In the Face of Evil', meta: 'Magic Sword · 5:12 · Volume 1', artwork: 'hero_midnight_tour' as const },
  { trackId: 'trend-turbo-killer', title: 'Turbo Killer', meta: 'Carpenter Brut · 3:28 · Trilogy', artwork: 'playlist_synthwave_run' as const },
  { trackId: 'trend-running-night', title: 'Running in the Night', meta: 'FM-84 · 4:31 · Atlas', artwork: 'album_endless_summer' as const },
];

export function SearchScreen() {
  const {
    openAlbum,
    playTrackById,
    playTrack,
    currentTrack,
    isPlaying,
    addToQueue,
    recentSearches,
    removeRecentSearch,
    clearRecentSearches,
    addRecentSearch,
    showToast,
  } = useSoundWave();

  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<SearchScope>('All Library');
  const [scopeMenuOpen, setScopeMenuOpen] = useState(false);
  const [selectedChip, setSelectedChip] = useState<SearchTypeChip>('Songs');
  const [genreFilter, setGenreFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('Relevance');
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [hiFiOnly, setHiFiOnly] = useState(true);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = SEARCH_CARDS.filter((card) => {
      if (genreFilter && card.genre !== genreFilter) return false;
      if (q) {
        const hay = `${card.title} ${card.subtitle} ${card.genre} ${card.badge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selectedChip !== 'Songs' && selectedChip !== 'Genres' && selectedChip !== 'Artists') {
        // When user explicitly selects Albums, Playlists, or Podcasts filter chip, filter cards if query empty or chip clicked
        if (scope === 'Albums' && card.type !== 'Albums') return false;
        if (scope === 'Playlists' && card.type !== 'Playlists') return false;
      }
      return true;
    });

    if (selectedChip === 'Albums' || selectedChip === 'Playlists' || selectedChip === 'Podcasts') {
      const chipMatched = list.filter((c) => c.type === selectedChip);
      if (chipMatched.length > 0 || q) {
        list = chipMatched;
      }
    }

    if (sortBy === 'Top Rated') {
      list = [...list].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    } else if (sortBy === 'Newest') {
      list = [...list].sort((a, b) => b.year - a.year);
    } else if (sortBy === 'Title A-Z') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [query, genreFilter, selectedChip, scope, sortBy]);

  const filteredTrending = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q && !genreFilter) return TRENDING_SYNTHWAVE;
    return TRENDING_SYNTHWAVE.filter((item) => {
      const hay = `${item.title} ${item.meta}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (genreFilter && genreFilter === 'Lo-Fi Beats') return item.trackId === 'trend-resonance';
      if (genreFilter && genreFilter === 'Indie Pop') return item.trackId === 'trend-real-hero';
      return true;
    });
  }, [query, genreFilter]);

  const badgeTextColor = (color: string) => {
    switch (color) {
      case 'primary':
        return 'text-primary';
      case 'tertiary':
        return 'text-tertiary';
      case 'secondary':
        return 'text-secondary';
      case 'success':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-ink';
    }
  };

  return (
    <main className="flex-1 flex flex-col gap-7 px-4 lg:px-8 pt-4 lg:pt-7 pb-6">
      {/* Desktop title */}
      <div className="hidden lg:flex items-center justify-between">
        <h1 className="font-headline text-[30px] leading-9 tracking-[-0.4px] font-bold text-ink">
          Search
        </h1>
      </div>

      {/* 1. Search Bar with leading scope dropdown */}
      <section aria-label="Search input" className="relative">
        <div className="flex items-center rounded-full bg-surface-2 border border-line p-1 focus-within:border-primary transition-colors">
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setScopeMenuOpen((o) => !o)}
              className="inline-flex items-center gap-1 pl-3 pr-2 py-2 rounded-full bg-surface text-ink border-r border-line hover:text-primary transition-colors"
            >
              <span className="text-[12px] leading-4 font-medium whitespace-nowrap">{scope}</span>
              <ChevronDown className="w-4 h-4 text-ink-2" />
            </button>
            {scopeMenuOpen && (
              <div className="absolute left-0 top-full mt-2 w-40 rounded-lg bg-surface border border-line shadow-xl py-1 z-30">
                {SCOPES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setScope(s);
                      setScopeMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-[13px] hover:bg-surface-2 ${
                      scope === s ? 'text-primary font-semibold' : 'text-ink'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) {
                addRecentSearch(query);
              }
            }}
            placeholder="Search tracks, albums, artists, podcasts"
            className="flex-1 min-w-0 bg-transparent border-0 px-3 py-2 text-[13px] text-ink placeholder:text-ink-2 focus:outline-none focus:ring-0"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1.5 text-ink-2 hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <span className="mr-2 px-2 py-0.5 rounded-full bg-primary-soft text-primary text-[11px] leading-[14px] font-medium tabular-nums shrink-0">
            {filteredCards.length + filteredTrending.length}
          </span>
        </div>
      </section>

      {/* 2. Explore Genres (round images) */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
            Explore Genres
          </h2>
          <button
            type="button"
            onClick={() => {
              setGenreFilter(null);
              setQuery('');
              showToast('Showing all genres');
            }}
            className="text-[12px] leading-4 font-medium text-primary hover:underline"
          >
            {genreFilter ? 'Reset Genre' : 'See All'}
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3 lg:gap-5">
          {[
            {
              name: 'Indie Pop',
              count: '45M tracks',
              tag: 'Trending',
              tagClass: 'text-primary',
              borderClass: 'border-primary/50',
              artwork: 'playlist_indie_pop' as const,
            },
            {
              name: 'Lo-Fi Beats',
              count: '30M tracks',
              tag: 'Relax',
              tagClass: 'text-tertiary',
              borderClass: 'border-line',
              artwork: 'playlist_lofi_study' as const,
            },
            {
              name: 'Synthwave',
              count: '12M tracks',
              tag: 'Top Pick',
              tagClass: 'text-secondary',
              borderClass: 'border-secondary/50',
              artwork: 'playlist_synthwave_run' as const,
            },
          ].map((g) => {
            const active = genreFilter === g.name;
            return (
              <button
                key={g.name}
                type="button"
                onClick={() => setGenreFilter((prev) => (prev === g.name ? null : g.name))}
                className={`flex flex-col items-center text-center gap-2 p-2 rounded-xl transition-colors ${
                  active ? 'bg-primary-soft/60 ring-1 ring-primary' : 'hover:bg-surface'
                }`}
              >
                <ArtworkImage
                  artwork={g.artwork}
                  alt={g.name}
                  className={`w-24 h-24 lg:w-28 lg:h-28 rounded-full object-cover border-2 ${
                    active ? 'border-primary' : g.borderClass
                  }`}
                />
                <div>
                  <p className="font-body text-[15px] leading-5 font-semibold text-ink">{g.name}</p>
                  <p className="text-[12px] leading-4 text-ink-2 tabular-nums">{g.count}</p>
                  <span className={`text-[11px] leading-[14px] font-medium ${g.tagClass}`}>
                    {g.tag}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Filter Chips (6 scrolling) */}
      <section aria-label="Search type filters" className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {TYPE_CHIPS.map((chip) => {
          const active = selectedChip === chip;
          return (
            <button
              key={chip}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedChip(chip)}
              className={`px-4 py-2 rounded-full font-label whitespace-nowrap text-[12px] leading-4 font-medium transition-colors ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-2 text-ink-2 border border-line hover:text-ink'
              }`}
            >
              {chip}
            </button>
          );
        })}
      </section>

      {/* 4. List Toolbar */}
      <section className="flex flex-col gap-2 bg-surface border border-line rounded-lg p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 relative">
            <button
              type="button"
              onClick={() => setSortMenuOpen((o) => !o)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-2 border border-line text-ink hover:border-primary/50"
            >
              <span className="text-[12px] font-medium">{sortBy}</span>
              <ChevronDown className="w-4 h-4 text-ink-2" />
            </button>
            {sortMenuOpen && (
              <div className="absolute left-0 top-full mt-1 w-36 rounded-lg bg-surface-2 border border-line shadow-xl py-1 z-30">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSortBy(opt);
                      setSortMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-[12px] hover:bg-surface ${
                      sortBy === opt ? 'text-primary font-semibold' : 'text-ink'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
            <span className="text-[12px] text-ink-2 tabular-nums">
              {query || genreFilter || selectedChip !== 'Songs'
                ? `${filteredCards.length + filteredTrending.length} results`
                : '128 results'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => addToQueue([...MONSTERS_TRACKS.slice(0, 3), ...EXTRA_TRENDING_TRACKS.slice(0, 3)])}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-soft text-primary hover:opacity-90"
          >
            <ListMusic className="w-4 h-4" />
            <span className="text-[12px] font-medium whitespace-nowrap">Add to Queue</span>
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-line">
          <span className="text-[12px] text-ink-2 truncate">
            {genreFilter ?? 'All types'} · Released 2014-2026 · {hiFiOnly ? 'Hi-Fi' : 'All Audio'}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setHiFiOnly((h) => !h)}
              className="text-[11px] font-medium text-ink hover:text-primary"
            >
              Filter results
            </button>
            <button
              type="button"
              onClick={() => showToast('Saved search filter preset')}
              className="text-[11px] font-medium text-primary hover:underline"
            >
              Save Filter
            </button>
          </div>
        </div>
      </section>

      {/* 5. Card Grid (6 cards) */}
      <section className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 items-stretch">
        {filteredCards.map((card) => {
          const track = ALL_TRACKS.find((t) => t.id === card.trackId);
          const active = track && currentTrack.id === track.id && isPlaying;
          return (
            <article
              key={card.id}
              className="bg-surface border border-line rounded-lg overflow-hidden flex flex-col h-full hover:border-primary/40 transition-colors"
            >
              <button
                type="button"
                onClick={() => (card.albumId ? openAlbum(card.albumId) : card.trackId && playTrackById(card.trackId))}
                className="relative aspect-square w-full text-left"
              >
                <ArtworkImage
                  artwork={card.artwork}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-2 left-2 px-2 py-0.5 rounded-full bg-background/85 ${badgeTextColor(
                    card.badgeColor
                  )} text-[11px] font-medium`}
                >
                  {card.badge}
                </span>
              </button>
              <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="font-body text-[15px] leading-5 font-semibold text-ink truncate">
                    {card.title}
                  </h3>
                  <p className="text-[12px] leading-4 text-ink-2 truncate">{card.subtitle}</p>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[12px] text-ink-2 tabular-nums truncate">
                    {card.statsText}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (card.trackId) {
                        playTrackById(card.trackId);
                      } else {
                        playTrack(MONSTERS_TRACKS[0]);
                      }
                    }}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-secondary text-on-secondary'
                        : card.actionLabel === 'Play'
                          ? 'bg-primary text-on-primary hover:opacity-90'
                          : 'bg-primary-soft text-primary hover:bg-primary hover:text-on-primary'
                    }`}
                  >
                    {active ? 'Playing' : card.actionLabel}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
        {filteredCards.length === 0 && (
          <div className="col-span-2 lg:col-span-3 rounded-lg bg-surface border border-line p-6 text-center">
            <p className="text-[14px] text-ink">No matching cards for "{query}"</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setGenreFilter(null);
                setSelectedChip('Songs');
              }}
              className="mt-2 text-[12px] text-primary font-medium hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* Desktop 2-col split for Recent Searches & Trending */}
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-7">
        {/* 6. List: Recent Searches */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
                Recent Searches
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-surface-2 text-ink-2 text-[11px] font-medium tabular-nums">
                {recentSearches.length}
              </span>
            </div>
            {recentSearches.length > 0 && (
              <button
                type="button"
                onClick={clearRecentSearches}
                className="text-[12px] font-medium text-primary hover:underline"
              >
                Clear All
              </button>
            )}
          </div>
          {recentSearches.length > 0 ? (
            <ul className="flex flex-col gap-1.5">
              {recentSearches.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 p-2 rounded-md bg-surface border border-line hover:border-primary/40 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setQuery(item.query)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-left"
                  >
                    <ArtworkImage
                      artwork={item.artwork}
                      alt={item.title}
                      className="w-11 h-11 rounded-sm object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-[15px] leading-5 font-semibold text-ink truncate">
                        {item.title}
                      </p>
                      <p className="text-[12px] leading-4 text-ink-2 truncate">{item.subtitle}</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeRecentSearch(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="text-ink-2 hover:text-ink p-1.5 shrink-0"
                  >
                    <X className="w-[18px] h-[18px]" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-md bg-surface border border-line p-5 text-center text-[13px] text-ink-2">
              No recent searches. Type above to explore tracks and artists.
            </div>
          )}
        </section>

        {/* 7. List: Trending in Synthwave */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold text-ink">
                Trending in Synthwave
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-surface-2 text-ink-2 text-[11px] font-medium tabular-nums">
                {filteredTrending.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => openAlbum('monsters')}
              className="text-[12px] font-medium text-primary hover:underline"
            >
              See More
            </button>
          </div>
          <ul className="flex flex-col gap-1.5">
            {filteredTrending.map((row) => {
              const active = currentTrack.id === row.trackId && isPlaying;
              return (
                <li
                  key={row.trackId}
                  className="flex items-center gap-3 p-2 rounded-md bg-surface border border-line hover:border-primary/40 transition-colors"
                >
                  <ArtworkImage
                    artwork={row.artwork}
                    alt={row.title}
                    className="w-11 h-11 rounded-sm object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-body text-[15px] leading-5 font-semibold truncate ${
                        active ? 'text-primary' : 'text-ink'
                      }`}
                    >
                      {row.title}
                    </p>
                    <p className="text-[12px] leading-4 text-ink-2 truncate">{row.meta}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => playTrackById(row.trackId)}
                    aria-label={`Play ${row.title}`}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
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
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
