import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeProvider } from './components/ThemeProvider';
import { OnboardingScreen } from './components/OnboardingScreen';
import { AuthChoice } from './components/AuthChoice';
import { SignIn } from './components/SignIn';
import { SignUp } from './components/SignUp';
import { BottomNav } from './components/BottomNav';
import { MiniPlayer } from './components/MiniPlayer';
import { HomeScreen } from './components/screens/HomeScreen';
import { SearchScreen } from './components/screens/SearchScreen';
import { RadioScreen } from './components/screens/RadioScreen';
import { LibraryScreen } from './components/screens/LibraryScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { PlayerScreen } from './components/screens/PlayerScreen';
import { PlaylistScreen } from './components/screens/PlaylistScreen';
import { DevotionScreen } from './components/screens/DevotionScreen';
import { RadioPlayerScreen } from './components/screens/RadioPlayerScreen';
import { CommunityScreen } from './components/screens/CommunityScreen';
import { UploadMusicScreen } from './components/screens/UploadMusicScreen';
import { NotificationsScreen } from './components/screens/NotificationsScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { PrivacyPolicyScreen } from './components/screens/PrivacyPolicyScreen';
import { HelpSupportScreen } from './components/screens/HelpSupportScreen';
import { EditProfileScreen } from './components/screens/EditProfileScreen';
import { LikedSongsScreen } from './components/screens/LikedSongsScreen';
import { DownloadsScreen } from './components/screens/DownloadsScreen';
import { CreatePlaylistScreen } from './components/screens/CreatePlaylistScreen';
import { GenreBrowseScreen } from './components/screens/GenreBrowseScreen';
import { ArtistRegistrationScreen } from './components/screens/ArtistRegistrationScreen';
import { EnhancedUploadMusicScreen } from './components/screens/EnhancedUploadMusicScreen';
import { ArtistDashboardScreen } from './components/screens/ArtistDashboardScreen';
import { ArtistHubScreen } from './components/screens/ArtistHubScreen';
import { ToastProvider } from './components/ToastProvider';
import { Button } from './components/ui/button';
import { Music, Radio, Download, ListMusic, Heart } from 'lucide-react';

const onboardingData = [
  {
    icon: <div className="relative">
      <div className="w-32 h-32 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-[2.5rem] flex items-center justify-center shadow-2xl">
        <div className="text-6xl">🎵</div>
      </div>
      <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-[#00FF66] rounded-full opacity-20 animate-pulse" />
    </div>,
    title: 'Welcome to BarakaZetu',
    description: 'Your digital sanctuary for faith-based music. Experience God\'s blessings through inspiring songs, anytime, anywhere.',
  },
  {
    icon: <div className="relative">
      <div className="w-40 h-40 bg-gradient-to-br from-[#00FF66]/10 to-[#00FF66]/5 rounded-full flex items-center justify-center">
        <div className="w-32 h-32 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center shadow-xl">
          <Music className="w-16 h-16 text-black" />
        </div>
      </div>
    </div>,
    title: 'Pure Faith Music Library',
    description: 'Stream Gospel, Choir anthems, and Qaswida exclusively. No mixed content—just pure religious music uniting Christians and Muslims in faith.',
  },
  {
    icon: <div className="relative">
      <div className="w-40 h-40 bg-gradient-to-br from-[#00FF66]/10 to-[#00FF66]/5 rounded-full flex items-center justify-center">
        <div className="w-32 h-32 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center shadow-xl">
          <Download className="w-16 h-16 text-black" />
        </div>
      </div>
    </div>,
    title: 'Offline Worship Made Easy',
    description: 'Download unlimited songs and albums. Carry your favorite worship music everywhere—no internet required.',
  },
  {
    icon: <div className="relative">
      <div className="w-40 h-40 bg-gradient-to-br from-[#00FF66]/10 to-[#00FF66]/5 rounded-full flex items-center justify-center">
        <div className="w-32 h-32 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center shadow-xl">
          <Radio className="w-16 h-16 text-black" />
        </div>
      </div>
    </div>,
    title: 'Live Religious Radio Stations',
    description: 'Stream Radio Maria, Radio Imani, Upendo FM, Radio Tumaini, Morning Star, and more—all in one place.',
  },
  {
    icon: <div className="relative">
      <div className="w-40 h-40 bg-gradient-to-br from-[#00FF66]/10 to-[#00FF66]/5 rounded-full flex items-center justify-center">
        <div className="w-32 h-32 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center shadow-xl">
          <Heart className="w-16 h-16 text-black" />
        </div>
      </div>
    </div>,
    title: 'Daily Spiritual Growth',
    description: 'Curate personal playlists, receive daily scripture verses, and connect with a thriving community of believers.',
  },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [currentScreen, setCurrentScreen] = useState<'onboarding' | 'auth' | 'signin' | 'signup' | 'main'>('onboarding');
  const [activeTab, setActiveTab] = useState('home');
  const [activeMainScreen, setActiveMainScreen] = useState<string>('home');
  const [screenData, setScreenData] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState<any>(null);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      setDirection(1);
      setCurrentIndex(currentIndex + 1);
    } else {
      handleComplete();
    }
  };

  const handleSkip = () => {
    handleComplete();
  };

  const handleComplete = () => {
    setCurrentScreen('auth');
  };

  const handleAuthSuccess = () => {
    setCurrentScreen('main');
    setActiveMainScreen('home');
  };

  const handleNavigate = (screen: string, data?: any) => {
    setActiveMainScreen(screen);
    setScreenData(data);
    
    // If navigating to player, set the current song and start playing
    if (screen === 'player' && data) {
      setCurrentSong({
        title: data.title || 'Song Title',
        artist: data.artist || 'Artist Name',
        image: data.image || '',
      });
      setIsPlaying(true);
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setActiveMainScreen(tab);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleExpandPlayer = () => {
    setActiveMainScreen('player');
  };

  const handleClosePlayer = () => {
    setActiveMainScreen(activeTab);
  };

  const handleCloseMiniPlayer = () => {
    setCurrentSong(null);
    setIsPlaying(false);
  };

  const currentOnboardingScreen = onboardingData[currentIndex];
  const isLastScreen = currentIndex === onboardingData.length - 1;

  const handleLogout = () => {
    setCurrentScreen('auth');
    setActiveMainScreen('home');
    setActiveTab('home');
    setCurrentSong(null);
    setIsPlaying(false);
  };

  // Render main app screens
  const renderMainScreen = () => {
    switch (activeMainScreen) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'search':
        return <SearchScreen onNavigate={handleNavigate} />;
      case 'radio':
        return <RadioScreen onNavigate={handleNavigate} />;
      case 'library':
        return <LibraryScreen onNavigate={handleNavigate} />;
      case 'profile':
        return <ProfileScreen onNavigate={handleNavigate} onLogout={handleLogout} />;
      case 'player':
        return <PlayerScreen onClose={handleClosePlayer} song={screenData} />;
      case 'playlist':
        return <PlaylistScreen onBack={() => setActiveMainScreen(activeTab)} onNavigate={handleNavigate} playlist={screenData} />;
      case 'devotion':
        return <DevotionScreen onBack={() => setActiveMainScreen('home')} />;
      case 'radioPlayer':
        return <RadioPlayerScreen onClose={() => setActiveMainScreen('radio')} station={screenData} />;
      case 'radio-player':
        return <RadioPlayerScreen onClose={() => setActiveMainScreen('radio')} station={screenData} />;
      case 'community':
        return <CommunityScreen onBack={() => setActiveMainScreen('profile')} />;
      case 'upload':
        return <EnhancedUploadMusicScreen onBack={() => setActiveMainScreen('profile')} />;
      case 'upload-music':
        return <EnhancedUploadMusicScreen onBack={() => setActiveMainScreen('profile')} />;
      case 'notifications':
        return <NotificationsScreen onBack={() => setActiveMainScreen('profile')} onNavigate={handleNavigate} />;
      case 'settings':
        return <SettingsScreen onBack={() => setActiveMainScreen('profile')} />;
      case 'privacy':
        return <PrivacyPolicyScreen onBack={() => setActiveMainScreen('profile')} />;
      case 'help':
        return <HelpSupportScreen onBack={() => setActiveMainScreen('profile')} />;
      case 'edit-profile':
        return <EditProfileScreen onBack={() => setActiveMainScreen('profile')} />;
      case 'liked-songs':
        return <LikedSongsScreen onBack={() => setActiveMainScreen('library')} onNavigate={handleNavigate} />;
      case 'downloads':
        return <DownloadsScreen onBack={() => setActiveMainScreen('library')} onNavigate={handleNavigate} />;
      case 'create-playlist':
        return <CreatePlaylistScreen onBack={() => setActiveMainScreen('library')} />;
      case 'genre':
        return <GenreBrowseScreen onBack={() => setActiveMainScreen(activeTab)} onNavigate={handleNavigate} genre={screenData} />;
      case 'artist-registration':
        return <ArtistRegistrationScreen onBack={() => setActiveMainScreen('profile')} />;
      case 'artist-dashboard':
        return <ArtistDashboardScreen onBack={() => setActiveMainScreen('profile')} onNavigate={handleNavigate} />;
      case 'artist-hub':
        return <ArtistHubScreen onBack={() => setActiveMainScreen('profile')} onNavigate={handleNavigate} />;
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="size-full bg-white flex items-center justify-center">
        <ToastProvider />
        {/* Mobile Frame */}
        <div className="w-full h-full max-w-[430px] max-h-[932px] bg-white flex flex-col relative shadow-2xl overflow-hidden">
          {/* Status Bar - Only show on onboarding/auth screens */}
          {currentScreen !== 'main' && (
            <div className="h-12 flex items-center justify-between px-8 pt-2">
              <span className="text-sm">9:41</span>
              <div className="flex gap-1">
                <div className="w-4 h-4" />
                <div className="w-4 h-4" />
                <div className="w-4 h-4" />
              </div>
            </div>
          )}

          {/* Skip Button - Only on onboarding */}
          {currentScreen === 'onboarding' && !isLastScreen && (
            <div className="absolute top-14 right-6 z-10">
              <button
                onClick={handleSkip}
                className="px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                Skip
              </button>
            </div>
          )}

          {/* Main Content Area */}
          <div className="flex-1 relative overflow-hidden">
            {currentScreen !== 'main' ? (
              <AnimatePresence mode="wait" custom={direction}>
                {currentScreen === 'onboarding' && (
                  <OnboardingScreen
                    key={currentIndex}
                    icon={currentOnboardingScreen.icon}
                    title={currentOnboardingScreen.title}
                    description={currentOnboardingScreen.description}
                    index={currentIndex}
                    total={onboardingData.length}
                  />
                )}
                {currentScreen === 'auth' && (
                  <AuthChoice
                    key="auth-choice"
                    onSignIn={() => setCurrentScreen('signin')}
                    onSignUp={() => setCurrentScreen('signup')}
                  />
                )}
                {currentScreen === 'signin' && (
                  <SignIn
                    key="signin"
                    onBack={() => setCurrentScreen('auth')}
                    onSuccess={handleAuthSuccess}
                  />
                )}
                {currentScreen === 'signup' && (
                  <SignUp
                    key="signup"
                    onBack={() => setCurrentScreen('auth')}
                    onSuccess={handleAuthSuccess}
                  />
                )}
              </AnimatePresence>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMainScreen}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="h-full"
                >
                  {renderMainScreen()}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Bottom Actions - Only on onboarding */}
          {currentScreen === 'onboarding' && (
            <div className="px-8 pb-12">
              <Button
                onClick={handleNext}
                className="w-full h-14 rounded-full bg-[#00FF66] hover:bg-[#00DD5A] text-black transition-all transform active:scale-95"
              >
                {isLastScreen ? 'Get Started' : 'Continue'}
              </Button>
            </div>
          )}

          {/* Mini Player - Only show in main app when there's a current song and not on player screen */}
          {currentScreen === 'main' && currentSong && activeMainScreen !== 'player' && (
            <MiniPlayer
              isPlaying={isPlaying}
              onTogglePlay={handleTogglePlay}
              onExpand={handleExpandPlayer}
              onClose={handleCloseMiniPlayer}
              currentSong={currentSong}
            />
          )}

          {/* Bottom Navigation - Only show in main app and not on full-screen views */}
          {currentScreen === 'main' && !['player', 'radioPlayer', 'radio-player', 'devotion', 'playlist', 'community', 'upload', 'upload-music', 'notifications', 'settings', 'privacy', 'help', 'edit-profile', 'liked-songs', 'downloads', 'create-playlist', 'genre', 'artist-hub', 'artist-dashboard', 'artist-registration'].includes(activeMainScreen) && (
            <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
          )}
        </div>
      </div>
    </ThemeProvider>
  );
}