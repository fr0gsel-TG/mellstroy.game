import { useState } from 'react';

// Photo symbols for the slot machine
const SYMBOLS = [
  { image: '/src/image/image1.png', label: 'Image 1' },
  { image: '/src/image/image2.png', label: 'Image 2' },
  { image: '/src/image/image3.png', label: 'Image 3' },
  { image: '/src/image/image4.png', label: 'Image 4' },
  { image: '/src/image/image5.png', label: 'Image 5' },
  { image: '/src/image/image6.png', label: 'Image 6' },
  { image: '/src/image/image7.png', label: 'Image 7' },
  { image: '/src/image/image8.png', label: 'Image 8' },
  { image: '/src/image/image9.png', label: 'Image 9' },
];

interface CellProps {
  image: string;
  isSpinning: boolean;
  delay: number;
  isWinning: boolean;
}

function SlotCell({ image, isSpinning, delay, isWinning }: CellProps) {
  return (
    <div
      className={`
        relative flex items-center justify-center
        bg-white border border-gray-200 rounded-xl
        w-full aspect-square
        transition-all duration-300
        ${isWinning ? 'ring-4 ring-blue-400 shadow-lg animate-pulse-slow' : 'shadow-sm'}
        ${isSpinning ? 'animate-spin-slot' : ''}
      `}
      style={{
        animationDelay: isSpinning ? `${delay * 100}ms` : '0ms'
      }}
    >
      <div className={`w-16 h-16 md:w-20 md:h-20 flex items-center justify-center ${isWinning ? 'animate-bounce-subtle' : ''}`}>
        <img 
          src={image} 
          alt="Slot symbol" 
          className="w-full h-full object-contain"
          onError={(e) => {
            // Fallback if image fails to load
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            target.nextElementSibling?.classList.remove('hidden');
          }}
        />
        {/* Fallback text if image fails to load */}
        <div className="hidden text-4xl md:text-5xl text-gray-400">
          ?
        </div>
      </div>
    </div>
  );
}

export function SlotMachine() {
  const [grid, setGrid] = useState<string[]>(
    Array(9).fill(0).map(() => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)].image)
  );
  const [isSpinning, setIsSpinning] = useState(false);
  const [winningIndices, setWinningIndices] = useState<number[]>([]);

  const checkWinningCombination = (newGrid: string[]): number[] => {
    const winning: number[] = [];
    
    // Check rows
    for (let i = 0; i < 3; i++) {
      const row = [i * 3, i * 3 + 1, i * 3 + 2];
      if (newGrid[row[0]] === newGrid[row[1]] && newGrid[row[1]] === newGrid[row[2]]) {
        winning.push(...row);
      }
    }
    
    // Check columns
    for (let i = 0; i < 3; i++) {
      const col = [i, i + 3, i + 6];
      if (newGrid[col[0]] === newGrid[col[1]] && newGrid[col[1]] === newGrid[col[2]]) {
        winning.push(...col);
      }
    }
    
    // Check diagonals
    if (newGrid[0] === newGrid[4] && newGrid[4] === newGrid[8]) {
      winning.push(0, 4, 8);
    }
    if (newGrid[2] === newGrid[4] && newGrid[4] === newGrid[6]) {
      winning.push(2, 4, 6);
    }
    
    return [...new Set(winning)];
  };

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setWinningIndices([]);
    
    setTimeout(() => {
      const newGrid = Array(9).fill(0).map(() => 
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)].image
      );
      setGrid(newGrid);
      setIsSpinning(false);
      
      // Check for winning combination
      const winning = checkWinningCombination(newGrid);
      if (winning.length > 0) {
        setWinningIndices(winning);
      }
    }, 2000);
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Game Container */}
      <div className="bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] p-6 md:p-8">
        {/* 3x3 Grid */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6">
          {grid.map((image, index) => (
            <SlotCell
              key={index}
              image={image}
              isSpinning={isSpinning}
              delay={index * 0.1}
              isWinning={winningIndices.includes(index)}
            />
          ))}
        </div>

        {/* Spin Button */}
        <button
          onClick={handleSpin}
          disabled={isSpinning}
          className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
          </svg>
          <span>{isSpinning ? 'SPINNING...' : 'SPIN!'}</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>

        {/* Winning Message */}
        {winningIndices.length > 0 && !isSpinning && (
          <div className="mt-4 text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
                <path d="M4 22h16"/>
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
              </svg>
              <span>Lucky! You got a match!</span>
            </div>
          </div>
        )}
      </div>

      {/* Info Panel */}
      <div className="mt-6 bg-gray-50 rounded-2xl p-4">
        <p className="text-center text-gray-600 text-sm">
          🔐 This is just a game for entertainment. No real money or prizes.
        </p>
      </div>
    </div>
  );
}