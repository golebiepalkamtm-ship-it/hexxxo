'use client';

import { useEffect, useRef, useState } from 'react';
import { useWebSocket } from '@/hooks/useWebSocket';

interface StreamPlayerProps {
  streamId: string;
  streamUrl?: string;
  onTip?: (amount: number, message: string) => void;
}

export default function StreamPlayer({ streamId, streamUrl, onTip }: StreamPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tipAmount, setTipAmount] = useState('');
  const [tipMessage, setTipMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<any[]>([]);

  const { isConnected, on, off, emit } = useWebSocket({
    url: `${process.env.NEXT_PUBLIC_STREAMING_SERVICE_URL || 'http://localhost:4100'}?roomId=${streamId}`,
    autoConnect: true
  });

  useEffect(() => {
    if (!isConnected) return;

    const handleTip = (data: any) => {
      setChatMessages(prev => [...prev, { type: 'tip', ...data }]);
    };

    const handleChat = (data: any) => {
      setChatMessages(prev => [...prev, { type: 'chat', ...data }]);
    };

    on('tip', handleTip);
    on('chat', handleChat);

    return () => {
      off('tip', handleTip);
      off('chat', handleChat);
    };
  }, [isConnected, on, off]);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleSendTip = async () => {
    const amount = parseFloat(tipAmount);
    if (isNaN(amount) || amount <= 0) return;

    if (onTip) {
      onTip(amount, tipMessage);
    }

    setTipAmount('');
    setTipMessage('');
  };

  return (
    <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        className="w-full h-full"
        controls
        autoPlay
        playsInline
        src={streamUrl}
      />

      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <button
            onClick={handlePlay}
            className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition"
          >
            <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex gap-2">
          <input
            type="number"
            value={tipAmount}
            onChange={(e) => setTipAmount(e.target.value)}
            placeholder="Tokens"
            className="px-3 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white placeholder:text-white/50 w-24"
          />
          <input
            type="text"
            value={tipMessage}
            onChange={(e) => setTipMessage(e.target.value)}
            placeholder="Message (optional)"
            className="flex-1 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white placeholder:text-white/50"
          />
          <button
            onClick={handleSendTip}
            className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Tip
          </button>
        </div>
      </div>

      <div className="absolute top-4 right-4 px-3 py-1 bg-red-500 rounded-full text-white text-sm font-semibold flex items-center gap-2">
        <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
        LIVE
      </div>
    </div>
  );
}
