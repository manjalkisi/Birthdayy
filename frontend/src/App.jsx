import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import HappyBirthday from './components/HappyBirthday';
import MemoryTimeline from './components/MemoryTimeline';
import PhotoGallery from './components/PhotoGallery';
import ReasonsWhy from './components/ReasonsWhy';
import Countdown from './components/Countdown';
import BirthdayCake from './components/BirthdayCake';
import BalloonPopGame from './components/BalloonPopGame';
import LoveLetter from './components/LoveLetter';
import DigitalGift from './components/DigitalGift';
import MusicPlayer from './components/MusicPlayer';
import FloatingElements from './components/FloatingElements';
import PersonalizeModal from './components/PersonalizeModal';

function App() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);

  const [config, setConfig] = useState(() => {
    const saved = localStorage.getItem('birthday_config');
    return saved
      ? JSON.parse(saved)
      : {
          name: 'My Love',
          birthdate: '2004-06-30',
          letterText: '',
        };
  });

  const handleSaveConfig = (newConfig) => {
    setConfig(newConfig);
    localStorage.setItem('birthday_config', JSON.stringify(newConfig));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full">
      <FloatingElements />
      <MusicPlayer />
      <PersonalizeModal config={config} onSave={handleSaveConfig} />

      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loading" />
        ) : !opened ? (
          <Hero key="hero" name={config.name} onOpen={() => setOpened(true)} />
        ) : (
          <div key="main" className="min-h-screen flex flex-col items-center overflow-x-hidden">
            <HappyBirthday />
            <BirthdayCake />
            <MemoryTimeline />
            <PhotoGallery />
            <BalloonPopGame />
            <ReasonsWhy />
            <Countdown birthdate={config.birthdate} />
            <LoveLetter text={config.letterText} name={config.name} />
            <DigitalGift />

            <footer className="py-12 w-full text-center text-text font-poppins relative z-10">
              <p className="text-lg opacity-80">Made with ❤️ just for {config.name || 'you'}.</p>
              <p className="text-4xl font-sacramento mt-2 text-primary drop-shadow-sm">Happy Birthday ❤️</p>
            </footer>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
