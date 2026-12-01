import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALBUMS,
  ALL_TRACKS,
  INITIAL_DOWNLOADED_PLAYLISTS,
  INITIAL_RECENT_SEARCHES,
  INITIAL_SAVED_PLAYLISTS,
  INITIAL_SOCIAL_ACCOUNTS,
  MONSTERS_TRACKS,
} from '../data/catalog';
import type {
  ArtworkKey,
  BillingInterval,
  DownloadedPlaylistItem,
  EqPreset,
  GenreFilter,
  PlanId,
  Playlist,
  RecentSearchItem,
  RepeatMode,
  ScreenId,
  SocialAccount,
  StreamingQuality,
  Track,
} from '../types/music';
import { audioEngine } from '../utils/audioEngine';

export interface ActiveSheet {
  type:
    | 'notifications'
    | 'billing'
    | 'quality'
    | 'equalizer'
    | 'crossfade'
    | 'cast'
    | 'socials'
    | 'playlist-detail'
    | 'forgot-password';
  playlistId?: string;
}

interface SoundWaveContextValue {
  screen: ScreenId;
  navigate: (next: ScreenId, opts?: { albumId?: string }) => void;
  goBack: () => void;
  selectedAlbumId: string;
  openAlbum: (albumId: string) => void;
  // Audio player
  currentTrack: Track;
  isPlaying: boolean;
  progressSec: number;
  isShuffle: boolean;
  repeatMode: RepeatMode;
  queue: Track[];
  playTrack: (track: Track, customQueue?: Track[]) => void;
  playTrackById: (trackId: string) => void;
  playPlaylist: (playlist: Playlist) => void;
  togglePlayPause: () => void;
  seekTo: (sec: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  addToQueue: (tracks: Track[]) => void;
  // Favorites & Library
  likedTrackIds: string[];
  toggleLikeTrack: (trackId: string) => void;
  likedAlbumIds: string[];
  toggleLikeAlbum: (albumId: string) => void;
  downloadedAlbumIds: string[];
  toggleDownloadAlbum: (albumId: string) => void;
  savedReleaseIds: string[];
  toggleSaveRelease: (releaseId: string) => void;
  savedPlaylists: Playlist[];
  createPlaylist: (data: {
    title: string;
    description: string;
    isPublic: boolean;
    artwork: ArtworkKey;
  }) => void;
  // Home filter
  homeGenreFilter: GenreFilter;
  setHomeGenreFilter: (genre: GenreFilter) => void;
  // Search
  recentSearches: RecentSearchItem[];
  removeRecentSearch: (id: string) => void;
  clearRecentSearches: () => void;
  addRecentSearch: (query: string) => void;
  // Premium
  activePlan: PlanId;
  setActivePlan: (plan: PlanId) => void;
  billingInterval: BillingInterval;
  setBillingInterval: (interval: BillingInterval) => void;
  // Settings
  downloadedPlaylists: DownloadedPlaylistItem[];
  toggleDownloadedPlaylist: (id: string) => void;
  totalOfflineGb: number;
  streamingQuality: StreamingQuality;
  setStreamingQuality: (q: StreamingQuality) => void;
  eqPreset: EqPreset;
  setEqPreset: (eq: EqPreset) => void;
  crossfadeSeconds: number;
  setCrossfadeSeconds: (s: number) => void;
  wifiOnly: boolean;
  setWifiOnly: (v: boolean) => void;
  smartDownloads: boolean;
  setSmartDownloads: (v: boolean) => void;
  audioNormalization: boolean;
  setAudioNormalization: (v: boolean) => void;
  socialAccounts: SocialAccount[];
  toggleSocialAccount: (id: string) => void;
  // User session
  userEmail: string;
  userName: string;
  signIn: (email?: string) => void;
  signOut: () => void;
  // Overlays & Toasts
  activeSheet: ActiveSheet | null;
  setActiveSheet: (sheet: ActiveSheet | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const SoundWaveContext = createContext<SoundWaveContextValue | null>(null);

const STORAGE_KEY = 'soundwave_app_state_v1';

interface PersistedState {
  savedPlaylists?: Playlist[];
  likedTrackIds?: string[];
  likedAlbumIds?: string[];
  downloadedAlbumIds?: string[];
  savedReleaseIds?: string[];
  activePlan?: PlanId;
  billingInterval?: BillingInterval;
  downloadedPlaylists?: DownloadedPlaylistItem[];
  streamingQuality?: StreamingQuality;
  eqPreset?: EqPreset;
  crossfadeSeconds?: number;
  wifiOnly?: boolean;
  smartDownloads?: boolean;
  audioNormalization?: boolean;
  socialAccounts?: SocialAccount[];
  recentSearches?: RecentSearchItem[];
  userEmail?: string;
}

function readPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as PersistedState;
  } catch {
    return {};
  }
}

export function SoundWaveProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => readPersisted(), []);

  const [screen, setScreen] = useState<ScreenId>('home');
  const [history, setHistory] = useState<ScreenId[]>(['home']);
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('monsters');

  // Playback state — matches Album View Stitch screen ("Deep Blue" at 2:15)
  const defaultTrack = MONSTERS_TRACKS.find((t) => t.id === 'monsters-9') || MONSTERS_TRACKS[0];
  const [currentTrack, setCurrentTrack] = useState<Track>(defaultTrack);
  const [queue, setQueue] = useState<Track[]>(MONSTERS_TRACKS);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progressSec, setProgressSec] = useState<number>(135);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('all');

  // Persisted user collections & settings
  const [savedPlaylists, setSavedPlaylists] = useState<Playlist[]>(
    initial.savedPlaylists ?? INITIAL_SAVED_PLAYLISTS
  );
  const [likedTrackIds, setLikedTrackIds] = useState<string[]>(
    initial.likedTrackIds ?? ['monsters-9', 'es-2', 'dot-3']
  );
  const [likedAlbumIds, setLikedAlbumIds] = useState<string[]>(
    initial.likedAlbumIds ?? ['monsters']
  );
  const [downloadedAlbumIds, setDownloadedAlbumIds] = useState<string[]>(
    initial.downloadedAlbumIds ?? ['monsters']
  );
  const [savedReleaseIds, setSavedReleaseIds] = useState<string[]>(
    initial.savedReleaseIds ?? []
  );

  const [homeGenreFilter, setHomeGenreFilter] = useState<GenreFilter>('All');
  const [recentSearches, setRecentSearches] = useState<RecentSearchItem[]>(
    initial.recentSearches ?? INITIAL_RECENT_SEARCHES
  );

  const [activePlan, setActivePlanState] = useState<PlanId>(initial.activePlan ?? 'individual');
  const [billingInterval, setBillingInterval] = useState<BillingInterval>(
    initial.billingInterval ?? 'monthly'
  );

  const [downloadedPlaylists, setDownloadedPlaylists] = useState<DownloadedPlaylistItem[]>(
    initial.downloadedPlaylists ?? INITIAL_DOWNLOADED_PLAYLISTS
  );
  const [streamingQuality, setStreamingQuality] = useState<StreamingQuality>(
    initial.streamingQuality ?? 'Very High'
  );
  const [eqPreset, setEqPreset] = useState<EqPreset>(initial.eqPreset ?? 'Synthwave Boost');
  const [crossfadeSeconds, setCrossfadeSeconds] = useState<number>(
    initial.crossfadeSeconds ?? 3
  );
  const [wifiOnly, setWifiOnly] = useState<boolean>(initial.wifiOnly ?? true);
  const [smartDownloads, setSmartDownloads] = useState<boolean>(initial.smartDownloads ?? true);
  const [audioNormalization, setAudioNormalization] = useState<boolean>(
    initial.audioNormalization ?? true
  );
  const [socialAccounts, setSocialAccounts] = useState<SocialAccount[]>(
    initial.socialAccounts ?? INITIAL_SOCIAL_ACCOUNTS
  );

  const [userEmail, setUserEmail] = useState<string>(initial.userEmail ?? 'alex.chen@soundwave.fm');
  const [activeSheet, setActiveSheet] = useState<ActiveSheet | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        savedPlaylists,
        likedTrackIds,
        likedAlbumIds,
        downloadedAlbumIds,
        savedReleaseIds,
        activePlan,
        billingInterval,
        downloadedPlaylists,
        streamingQuality,
        eqPreset,
        crossfadeSeconds,
        wifiOnly,
        smartDownloads,
        audioNormalization,
        socialAccounts,
        recentSearches,
        userEmail,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    savedPlaylists,
    likedTrackIds,
    likedAlbumIds,
    downloadedAlbumIds,
    savedReleaseIds,
    activePlan,
    billingInterval,
    downloadedPlaylists,
    streamingQuality,
    eqPreset,
    crossfadeSeconds,
    wifiOnly,
    smartDownloads,
    audioNormalization,
    socialAccounts,
    recentSearches,
    userEmail,
  ]);

  // Sync audio EQ & normalization settings
  useEffect(() => {
    audioEngine.setSettings(eqPreset, audioNormalization);
  }, [eqPreset, audioNormalization]);

  // Keep Web Audio running when isPlaying changes
  useEffect(() => {
    if (isPlaying) {
      audioEngine.start(currentTrack);
    } else {
      audioEngine.stop();
    }
    return () => {
      audioEngine.stop();
    };
  }, [isPlaying, currentTrack]);

  const nextTrack = useCallback(() => {
    if (queue.length === 0) return;
    if (repeatMode === 'one') {
      setProgressSec(0);
      setIsPlaying(true);
      return;
    }
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    let nextIdx: number;
    if (isShuffle && queue.length > 1) {
      do {
        nextIdx = Math.floor(Math.random() * queue.length);
      } while (nextIdx === idx);
    } else {
      nextIdx = idx + 1 >= queue.length ? 0 : idx + 1;
    }
    setCurrentTrack(queue[nextIdx]);
    setProgressSec(0);
    setIsPlaying(true);
  }, [queue, currentTrack.id, isShuffle, repeatMode]);

  const prevTrack = useCallback(() => {
    if (progressSec > 5) {
      setProgressSec(0);
      return;
    }
    if (queue.length === 0) return;
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const prevIdx = idx - 1 < 0 ? queue.length - 1 : idx - 1;
    setCurrentTrack(queue[prevIdx]);
    setProgressSec(0);
    setIsPlaying(true);
  }, [progressSec, queue, currentTrack.id]);

  // Playback progress ticker
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgressSec((prev) => {
        if (prev + 1 >= currentTrack.durationSec) {
          window.setTimeout(() => nextTrack(), 0);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrack.durationSec, nextTrack]);

  const navigate = useCallback(
    (next: ScreenId, opts?: { albumId?: string }) => {
      if (opts?.albumId && ALBUMS[opts.albumId]) {
        setSelectedAlbumId(opts.albumId);
      }
      setScreen(next);
      setHistory((prev) => [...prev.slice(-12), next]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length <= 1) {
        setScreen('home');
        return ['home'];
      }
      const nextHist = prev.slice(0, -1);
      const target = nextHist[nextHist.length - 1] ?? 'home';
      setScreen(target);
      return nextHist;
    });
  }, []);

  const openAlbum = useCallback(
    (albumId: string) => {
      if (ALBUMS[albumId]) {
        setSelectedAlbumId(albumId);
      }
      navigate('album', { albumId });
    },
    [navigate]
  );

  const playTrack = useCallback((track: Track, customQueue?: Track[]) => {
    if (customQueue && customQueue.length > 0) {
      setQueue(customQueue);
    } else {
      const albumTracks = ALBUMS[track.albumId]?.tracks;
      if (albumTracks && albumTracks.length > 0) {
        setQueue(albumTracks);
      }
    }
    setCurrentTrack((prev) => {
      if (prev.id === track.id) {
        setIsPlaying((p) => !p);
        return prev;
      }
      setProgressSec(0);
      setIsPlaying(true);
      return track;
    });
  }, []);

  const playTrackById = useCallback(
    (trackId: string) => {
      const found = ALL_TRACKS.find((t) => t.id === trackId);
      if (found) {
        playTrack(found);
      }
    },
    [playTrack]
  );

  const playPlaylist = useCallback(
    (playlist: Playlist) => {
      const tracks = playlist.trackIds
        .map((id) => ALL_TRACKS.find((t) => t.id === id))
        .filter((t): t is Track => Boolean(t));
      if (tracks.length > 0) {
        setQueue(tracks);
        setCurrentTrack(tracks[0]);
        setProgressSec(0);
        setIsPlaying(true);
        showToast(`Playing ${playlist.title}`);
      }
    },
    [showToast]
  );

  const togglePlayPause = useCallback(() => {
    setIsPlaying((p) => !p);
  }, []);

  const seekTo = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(currentTrack.durationSec, sec));
      setProgressSec(clamped);
    },
    [currentTrack.durationSec]
  );

  const toggleShuffle = useCallback(() => {
    setIsShuffle((s) => {
      const next = !s;
      showToast(next ? 'Shuffle enabled' : 'Shuffle off');
      return next;
    });
  }, [showToast]);

  const cycleRepeat = useCallback(() => {
    setRepeatMode((prev) => {
      const next: RepeatMode = prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off';
      showToast(
        next === 'off' ? 'Repeat off' : next === 'all' ? 'Repeating all tracks' : 'Repeating current track'
      );
      return next;
    });
  }, [showToast]);

  const addToQueue = useCallback(
    (tracks: Track[]) => {
      if (tracks.length === 0) return;
      setQueue((prev) => {
        const existingIds = new Set(prev.map((t) => t.id));
        const additions = tracks.filter((t) => !existingIds.has(t.id));
        return [...prev, ...additions];
      });
      showToast(`Added ${tracks.length} track${tracks.length > 1 ? 's' : ''} to queue`);
    },
    [showToast]
  );

  const toggleLikeTrack = useCallback(
    (trackId: string) => {
      setLikedTrackIds((prev) => {
        const exists = prev.includes(trackId);
        showToast(exists ? 'Removed from Liked Songs' : 'Added to Liked Songs');
        return exists ? prev.filter((id) => id !== trackId) : [...prev, trackId];
      });
    },
    [showToast]
  );

  const toggleLikeAlbum = useCallback(
    (albumId: string) => {
      setLikedAlbumIds((prev) => {
        const exists = prev.includes(albumId);
        showToast(exists ? 'Removed album from Library' : 'Saved album to Library');
        return exists ? prev.filter((id) => id !== albumId) : [...prev, albumId];
      });
    },
    [showToast]
  );

  const toggleDownloadAlbum = useCallback(
    (albumId: string) => {
      setDownloadedAlbumIds((prev) => {
        const exists = prev.includes(albumId);
        showToast(exists ? 'Removed offline download' : 'Downloaded for offline listening');
        return exists ? prev.filter((id) => id !== albumId) : [...prev, albumId];
      });
    },
    [showToast]
  );

  const toggleSaveRelease = useCallback(
    (releaseId: string) => {
      setSavedReleaseIds((prev) => {
        const exists = prev.includes(releaseId);
        showToast(exists ? 'Removed from Library' : 'Added to your Library');
        return exists ? prev.filter((id) => id !== releaseId) : [...prev, releaseId];
      });
    },
    [showToast]
  );

  const createPlaylist = useCallback(
    (data: { title: string; description: string; isPublic: boolean; artwork: ArtworkKey }) => {
      const cleanTitle = data.title.trim() || 'Untitled Playlist';
      const newPlaylist: Playlist = {
        id: `custom-${Date.now()}`,
        title: cleanTitle,
        creator: 'Alex Chen',
        description: `Created by Alex Chen · 3 tracks${data.isPublic ? ' · Public' : ' · Private'}`,
        trackCount: 3,
        durationLabel: '13 min',
        updatedLabel: 'Just now',
        genre: 'Synthwave',
        artwork: data.artwork,
        isPublic: data.isPublic,
        trackIds: ['monsters-9', 'es-2', 'dot-3'],
      };
      setSavedPlaylists((prev) => [newPlaylist, ...prev]);
      showToast(`Created "${cleanTitle}"`);
      navigate('library');
    },
    [navigate, showToast]
  );

  const removeRecentSearch = useCallback((id: string) => {
    setRecentSearches((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    showToast('Cleared recent searches');
  }, [showToast]);

  const addRecentSearch = useCallback((query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      if (prev.some((r) => r.query.toLowerCase() === trimmed.toLowerCase())) return prev;
      const newEntry: RecentSearchItem = {
        id: `rs-${Date.now()}`,
        title: trimmed,
        subtitle: 'Search query · All Library',
        artwork: 'album_monsters',
        query: trimmed,
      };
      return [newEntry, ...prev.slice(0, 7)];
    });
  }, []);

  const setActivePlan = useCallback(
    (plan: PlanId) => {
      setActivePlanState(plan);
      const label = plan === 'individual' ? 'Individual' : plan === 'duo' ? 'Duo' : 'Family';
      showToast(`Switched to SoundWave Premium ${label}`);
    },
    [showToast]
  );

  const toggleDownloadedPlaylist = useCallback((id: string) => {
    setDownloadedPlaylists((prev) =>
      prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item))
    );
  }, []);

  const totalOfflineGb = useMemo(() => {
    const enabledSum = downloadedPlaylists
      .filter((p) => p.enabled)
      .reduce((acc, p) => acc + p.sizeGb, 0);
    return Math.round(enabledSum * 10) / 10;
  }, [downloadedPlaylists]);

  const toggleSocialAccount = useCallback(
    (id: string) => {
      setSocialAccounts((prev) =>
        prev.map((s) => (s.id === id ? { ...s, connected: !s.connected } : s))
      );
      showToast('Updated connected account status');
    },
    [showToast]
  );

  const signIn = useCallback(
    (email?: string) => {
      if (email && email.trim()) {
        setUserEmail(email.trim());
      }
      navigate('home');
      showToast('Signed in as Alex Chen');
    },
    [navigate, showToast]
  );

  const signOut = useCallback(() => {
    setIsPlaying(false);
    setScreen('welcome');
  }, []);

  const value: SoundWaveContextValue = {
    screen,
    navigate,
    goBack,
    selectedAlbumId,
    openAlbum,
    currentTrack,
    isPlaying,
    progressSec,
    isShuffle,
    repeatMode,
    queue,
    playTrack,
    playTrackById,
    playPlaylist,
    togglePlayPause,
    seekTo,
    nextTrack,
    prevTrack,
    toggleShuffle,
    cycleRepeat,
    addToQueue,
    likedTrackIds,
    toggleLikeTrack,
    likedAlbumIds,
    toggleLikeAlbum,
    downloadedAlbumIds,
    toggleDownloadAlbum,
    savedReleaseIds,
    toggleSaveRelease,
    savedPlaylists,
    createPlaylist,
    homeGenreFilter,
    setHomeGenreFilter,
    recentSearches,
    removeRecentSearch,
    clearRecentSearches,
    addRecentSearch,
    activePlan,
    setActivePlan,
    billingInterval,
    setBillingInterval,
    downloadedPlaylists,
    toggleDownloadedPlaylist,
    totalOfflineGb,
    streamingQuality,
    setStreamingQuality,
    eqPreset,
    setEqPreset,
    crossfadeSeconds,
    setCrossfadeSeconds,
    wifiOnly,
    setWifiOnly,
    smartDownloads,
    setSmartDownloads,
    audioNormalization,
    setAudioNormalization,
    socialAccounts,
    toggleSocialAccount,
    userEmail,
    userName: 'Alex Chen',
    signIn,
    signOut,
    activeSheet,
    setActiveSheet,
    toastMessage,
    showToast,
  };

  return <SoundWaveContext.Provider value={value}>{children}</SoundWaveContext.Provider>;
}

export function useSoundWave() {
  const ctx = useContext(SoundWaveContext);
  if (!ctx) {
    throw new Error('useSoundWave must be used within SoundWaveProvider');
  }
  return ctx;
}
