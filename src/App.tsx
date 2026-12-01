/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppShell } from './components/AppShell';
import { OverlaySheets } from './components/OverlaySheets';
import { SoundWaveProvider, useSoundWave } from './context/SoundWaveContext';
import { AlbumViewScreen } from './screens/AlbumViewScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LibraryScreen } from './screens/LibraryScreen';
import { NewPlaylistScreen } from './screens/NewPlaylistScreen';
import { PremiumScreen } from './screens/PremiumScreen';
import { SearchScreen } from './screens/SearchScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';

function ScreenRouter() {
  const { screen } = useSoundWave();

  switch (screen) {
    case 'welcome':
      return <WelcomeScreen />;
    case 'search':
      return <SearchScreen />;
    case 'premium':
      return <PremiumScreen />;
    case 'library':
      return <LibraryScreen />;
    case 'settings':
      return <SettingsScreen />;
    case 'album':
      return <AlbumViewScreen />;
    case 'new-playlist':
      return <NewPlaylistScreen />;
    case 'home':
    default:
      return <HomeScreen />;
  }
}

export default function App() {
  return (
    <SoundWaveProvider>
      <AppShell>
        <ScreenRouter />
      </AppShell>
      <OverlaySheets />
    </SoundWaveProvider>
  );
}
