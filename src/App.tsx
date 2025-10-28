import { Navigation } from './components/Navigation';
import { SlotMachine } from './components/SlotMachine';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Headline Section */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-4">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                <line x1="6" y1="11" x2="10" y2="11"></line>
                <line x1="8" y1="9" x2="8" y2="13"></line>
                <line x1="15" y1="12" x2="15.01" y2="12"></line>
                <line x1="18" y1="10" x2="18.01" y2="10"></line>
                <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"></path>
              </svg>
              <h1 className="text-gray-900">
                Mellstroy.Game
              </h1>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Spin the Slots for Fun!
            </p>
          </div>

          {/* Game Zone */}
          <div className="animate-fade-in-up">
            <SlotMachine />
          </div>

          {/* Additional Info Sections */}
          <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-fade-in-delayed">
            {/* About Card */}
            <div id="about" className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-gray-900 mb-2">🎮 Pure Entertainment</h3>
              <p className="text-gray-600 text-sm">
                A fun simulator game with no real stakes. Just spin and enjoy!
              </p>
            </div>

            {/* Rules Card */}
            <div id="rules" className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-gray-900 mb-2">📖 Simple Rules</h3>
              <p className="text-gray-600 text-sm">
                Click SPIN to roll the 3x3 grid. Match symbols in rows, columns, or diagonals!
              </p>
            </div>

            {/* Donations Card */}
            <div id="donations" className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-gray-900 mb-2">💝 Support Us</h3>
              <p className="text-gray-600 text-sm">
                Love the game? Support development and get more features!
              </p>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-16 text-center text-gray-500 text-sm animate-fade-in-delayed">
            <p>© 2025 Mellstroy.Game - Entertainment Simulator</p>
            <p className="mt-2">This is a game for fun only. No gambling, no real prizes.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
