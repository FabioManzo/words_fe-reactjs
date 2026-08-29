import { useState } from 'react';
import { Mic } from 'lucide-react';
import { GameInterface, GameStats } from '@/app/components/game-interface';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface SpeakingGameProps {
  category: string;
  onExit: () => void;
}

export function SpeakingGame({ category, onExit }: SpeakingGameProps) {
  const [activeTab, setActiveTab] = useState('es');
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [stats, setStats] = useState<GameStats>({
    wordsAnswered: 0,
    totalWords: 7,
    correctCount: 0,
    wrongCount: 0,
  });

  const languageTabs = [
    { id: 'es', name: 'Spanish', flag: '🇪🇸' },
    { id: 'fr', name: 'French', flag: '🇫🇷' },
    { id: 'de', name: 'German', flag: '🇩🇪' },
  ];

  const handleStartRecording = () => {
    setIsRecording(true);
    setHasRecorded(false);
    
    // Simulate recording for 3 seconds
    setTimeout(() => {
      setIsRecording(false);
      setHasRecorded(true);
      
      // Simulate processing and random result
      setTimeout(() => {
        const isCorrect = Math.random() > 0.3; // 70% success rate
        setFeedback(isCorrect ? 'correct' : 'incorrect');
        
        setTimeout(() => {
          setStats((prev) => ({
            ...prev,
            correctCount: isCorrect ? prev.correctCount + 1 : prev.correctCount,
            wrongCount: !isCorrect ? prev.wrongCount + 1 : prev.wrongCount,
            wordsAnswered: prev.wordsAnswered + 1,
          }));
          setFeedback(null);
          setHasRecorded(false);
          
          const currentIndex = languageTabs.findIndex((t) => t.id === activeTab);
          if (currentIndex < languageTabs.length - 1) {
            setActiveTab(languageTabs[currentIndex + 1].id);
          }
        }, 1500);
      }, 500);
    }, 3000);
  };

  const topContent = (
    <div className="w-64 h-64 bg-gray-100 rounded-xl overflow-hidden">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400"
        alt="Apple"
        className="w-full h-full object-cover"
      />
    </div>
  );

  const tabContent = (
    <div className="flex flex-col items-center justify-center space-y-6 py-8">
      {/* Microphone Button */}
      <button
        onClick={handleStartRecording}
        disabled={isRecording || hasRecorded}
        className={`relative w-40 h-40 rounded-full flex items-center justify-center shadow-2xl transition-all ${
          isRecording
            ? 'bg-red-500 scale-110'
            : hasRecorded
            ? 'bg-blue-500'
            : 'bg-gradient-to-br from-red-500 to-pink-600 hover:scale-105 active:scale-95'
        }`}
      >
        <Mic className="w-20 h-20 text-white" />
        
        {/* Recording animation */}
        {isRecording && (
          <>
            <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping opacity-75" />
            <div className="absolute inset-0 rounded-full border-4 border-pink-300 animate-ping opacity-50" style={{ animationDelay: '0.3s' }} />
            <div className="absolute inset-0 rounded-full border-4 border-red-200 animate-ping opacity-25" style={{ animationDelay: '0.6s' }} />
          </>
        )}
      </button>

      {/* Status Text */}
      <div className="text-center space-y-2">
        {!isRecording && !hasRecorded && !feedback && (
          <p className="text-gray-600 font-medium">Tap to speak</p>
        )}
        {isRecording && (
          <div className="space-y-2">
            <p className="text-red-600 font-semibold text-lg animate-pulse">
              Listening...
            </p>
            <div className="flex items-center justify-center gap-1">
              <div className="w-2 h-8 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0s' }} />
              <div className="w-2 h-12 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
              <div className="w-2 h-6 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
              <div className="w-2 h-10 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
              <div className="w-2 h-8 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        )}
        {hasRecorded && !feedback && (
          <p className="text-blue-600 font-medium">Processing...</p>
        )}
        {feedback === 'correct' && (
          <div className="text-green-600 font-bold text-2xl">
            ✓ Perfect pronunciation!
          </div>
        )}
        {feedback === 'incorrect' && (
          <div className="text-red-600 font-bold text-2xl">
            ✗ Try again next time!
          </div>
        )}
      </div>
    </div>
  );

  return (
    <GameInterface
      category="Fruit"
      word="Apple"
      stats={stats}
      topContent={topContent}
      languageTabs={languageTabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabContent={tabContent}
      tabAnswers={{}}
      onExit={onExit}
    />
  );
}
