import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';
import { Trophy, RefreshCw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [nextDirection, setNextDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isColliding = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isColliding) break;
    }
    setFood(newFood);
  }, []);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      // Update direction for this tick
      setDirection(nextDirection);

      switch (nextDirection) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Border collision
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collection
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, isGameOver, isPaused, generateFood, nextDirection]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setNextDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setNextDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setNextDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setNextDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = window.setInterval(moveSnake, INITIAL_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setNextDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div id="game-container" className="flex flex-col items-center justify-center min-h-[500px] gap-6 relative">
      {/* HUD */}
      <div className="flex justify-between w-full max-w-[400px] mb-2">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-[#00f7ff]/50 font-mono">Current Score</span>
          <span className="text-2xl font-mono text-white glow-text">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-magenta-500/50 font-mono">Best Session</span>
          <span className="text-2xl font-mono text-[#ff00ff] glow-text">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative p-1 bg-white/5 rounded-lg border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-sm">
        <div 
          className="grid grid-cols-20 grid-rows-20 gap-[1px] bg-black/40"
          style={{ 
            width: 'min(80vw, 400px)', 
            height: 'min(80vw, 400px)',
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(s => s.x === x && s.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`relative w-full h-full rounded-[2px] transition-all duration-200 ${
                  isSnake ? 'z-10' : ''
                }`}
                style={{
                  backgroundColor: isSnake ? 'transparent' : 'rgba(255,255,255,0.02)',
                }}
              >
                {isSnake && (
                  <motion.div 
                    layoutId={`snake-${isHead ? 'head' : i}`}
                    className={`absolute inset-0 rounded-[2px] ${isHead ? 'bg-[#00f7ff]' : 'bg-[#00f7ff]/60'}`}
                    style={{ 
                      boxShadow: isHead ? '0 0 10px #00f7ff' : 'none' 
                    }}
                  />
                )}
                {isFood && (
                  <motion.div 
                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute inset-0 bg-[#ff00ff] rounded-full blur-[2px]"
                    style={{ boxShadow: '0 0 10px #ff00ff' }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Overlay */}
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md rounded-lg"
            >
              <h2 className="text-4xl font-mono uppercase tracking-[0.2em] mb-8 text-white">
                {isGameOver ? 'Game Over' : 'Paused'}
              </h2>
              
              {isGameOver ? (
                <button 
                  id="reset-btn"
                  onClick={resetGame}
                  className="flex items-center gap-2 px-8 py-3 bg-[#ff00ff] text-white rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_#ff00ffaa]"
                >
                  <RefreshCw size={20} />
                  TRY AGAIN
                </button>
              ) : (
                <button 
                  id="resume-btn"
                  onClick={() => setIsPaused(false)}
                  className="flex items-center gap-2 px-8 py-3 bg-[#00f7ff] text-black font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_#00f7ffaa]"
                >
                  <Play size={20} fill="currentColor" />
                  START
                </button>
              )}

              <p className="mt-8 text-white/40 text-xs font-mono uppercase tracking-widest">
                Use Arrows to Move • Space to Pause
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
