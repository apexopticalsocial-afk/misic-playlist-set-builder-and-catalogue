export type ScreenId =
  | 'home'
  | 'search'
  | 'premium'
  | 'library'
  | 'settings'
  | 'album'
  | 'new-playlist'
  | 'welcome';

export type GenreFilter = 'All' | 'Indie Pop' | 'Lo-Fi Beats' | 'Synthwave';

export type SearchTypeChip =
  | 'All'
  | 'Songs'
  | 'Albums'
  | 'Artists'
  | 'Playlists'
  | 'Podcasts'
  | 'Genres';

export type SearchScope = 'All Library' | 'Songs' | 'Albums' | 'Artists' | 'Playlists';

export type SortOption = 'Relevance' | 'Top Rated' | 'Newest' | 'Title A-Z';

export type PlanId = 'individual' | 'duo' | 'family';
export type BillingInterval = 'monthly' | 'annual';

export type StreamingQuality = 'Normal (96 kbps)' | 'High (160 kbps)' | 'Very High' | 'Lossless FLAC';
export type EqPreset = 'Flat' | 'Synthwave Boost' | 'Bass Boost' | 'Late Night';

export type RepeatMode = 'off' | 'all' | 'one';

export type ArtworkKey =
  | 'hero_midnight_tour'
  | 'album_monsters'
  | 'album_endless_summer'
  | 'album_days_of_thunder'
  | 'playlist_lofi_study'
  | 'playlist_indie_pop'
  | 'playlist_synthwave_run'
  | 'album_kids'
  | 'avatar_alex_chen';

export interface Track {
  id: string;
  number: number;
  title: string;
  artist: string;
  albumId: string;
  albumTitle: string;
  durationSec: number;
  durationLabel: string;
  bitrate: string;
  genre: 'Synthwave' | 'Lo-Fi Beats' | 'Indie Pop';
  artwork: ArtworkKey;
  bpm: number;
  rootMidi: number;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  type: 'Album' | 'EP' | 'Single';
  year: number;
  totalTracks: number;
  lengthLabel: string;
  released: string;
  label: string;
  format: string;
  credits: string;
  copyright: string;
  genre: 'Synthwave' | 'Lo-Fi Beats' | 'Indie Pop';
  artwork: ArtworkKey;
  subtitleTag?: string;
  rating?: string;
  tracks: Track[];
}

export interface Playlist {
  id: string;
  title: string;
  creator: string;
  description: string;
  trackCount: number;
  durationLabel: string;
  updatedLabel: string;
  genre: 'Indie Pop' | 'Lo-Fi Beats' | 'Synthwave';
  artwork: ArtworkKey;
  isPublic: boolean;
  trackIds: string[];
}

export interface NewReleaseItem {
  id: string;
  title: string;
  artist: string;
  type: 'Album' | 'Single' | 'EP';
  meta: string;
  genre: 'Indie Pop' | 'Lo-Fi Beats' | 'Synthwave';
  artwork: ArtworkKey;
  albumId: string;
}

export interface SearchCardItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: 'primary' | 'tertiary' | 'secondary' | 'success' | 'ink' | 'warning';
  rating: string;
  statsText: string;
  actionLabel: 'Play' | 'Shuffle' | 'Tune In';
  type: SearchTypeChip;
  genre: 'Indie Pop' | 'Lo-Fi Beats' | 'Synthwave';
  artwork: ArtworkKey;
  albumId?: string;
  trackId?: string;
  year: number;
}

export interface RecentSearchItem {
  id: string;
  title: string;
  subtitle: string;
  artwork: ArtworkKey;
  query: string;
}

export interface DownloadedPlaylistItem {
  id: string;
  title: string;
  artists: string;
  enabled: boolean;
  sizeGb: number;
}

export interface SocialAccount {
  id: string;
  title: string;
  subtitle: string;
  icon: 'cloud_sync' | 'forum' | 'equalizer' | 'library_add_check' | 'share';
  connected: boolean;
}

export interface NotificationItem {
  id: string;
  artist: string;
  action: string;
  highlight: string;
  timeAgo: string;
  color: 'primary' | 'secondary' | 'tertiary';
  albumId?: string;
}
