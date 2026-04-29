import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Song } from '../types';

const SONGS: Song[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'AI Gen-01',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop',
    color: '#00f7ff'
  },
  {
    id: '2',
    title: 'Neon Grit',
    artist: 'AI Gen-02',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop',
    color: '#ff00ff'
  },
  {
    id: '3',
    title: 'Ether Flow',
    artist: 'AI Gen-03',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    color: '#39ff14'
  }
];

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentSong = SONGS[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % SONGS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length);
    setProgress(0);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div id="music-player" className="fixed bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-xl border-t border-white/10 z-50">
      <audio 
        ref={audioRef} 
        src={currentSong.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Song Info */}
        <div className="flex items-center gap-4 min-w-[200px]">
          <motion.div 
            key={currentSong.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-12 h-12 rounded-lg overflow-hidden border border-white/20 shadow-lg relative"
            style={{ boxShadow: `0 0 15px ${currentSong.color}44` }}
          >
            <img src={currentSong.cover} alt={currentSong.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            {isPlaying && (
               <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="flex gap-0.5 items-end h-4">
                    {[1, 2, 3, 4].map(i => (
                      <motion.div 
                        key={i}
                        animate={{ height: [4, 12, 6, 14, 4] }}
                        transition={{ repeat: Infinity, duration: 0.5 + i * 0.1 }}
                        className="w-0.5 bg-white"
                      />
                    ))}
                  </div>
               </div>
            )}
          </motion.div>
          <div className="hidden sm:block">
            <h3 className="text-white font-medium truncate w-40">{currentSong.title}</h3>
            <p className="text-white/50 text-xs truncate">{currentSong.artist}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center flex-1 max-w-xl">
          <div className="flex items-center gap-6 mb-2">
            <button 
              id="prev-song"
              onClick={handlePrev}
              className="text-white/60 hover:text-white transition-colors p-2"
            >
              <SkipBack size={20} />
            </button>
            <button 
              id="play-pause"
              onClick={togglePlay}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-black hover:scale-105 active:scale-95 transition-all shadow-lg"
              style={{ boxShadow: `0 0 20px ${currentSong.color}aa` }}
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} className="ml-1" fill="currentColor" />}
            </button>
            <button 
              id="next-song"
              onClick={handleNext}
              className="text-white/60 hover:text-white transition-colors p-2"
            >
              <SkipForward size={20} />
            </button>
          </div>
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative cursor-pointer group">
            <div 
              className="absolute h-full left-0 transition-all duration-300" 
              style={{ width: `${progress}%`, backgroundColor: currentSong.color }}
            />
          </div>
        </div>

        {/* Volume / Other */}
        <div className="hidden md:flex items-center gap-4 min-w-[200px] justify-end">
          <Volume2 size={18} className="text-white/50" />
          <div className="w-24 h-1 bg-white/10 rounded-full">
            <div className="w-1/2 h-full bg-white/30 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
