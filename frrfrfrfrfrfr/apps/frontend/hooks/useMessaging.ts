import { useEffect, useState } from 'react';
import { useWebSocket } from './useWebSocket';

interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  message_text: string;
  media_url?: string;
  read: boolean;
  created_at: string;
}

export function useMessaging(userId?: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<any[]>([]);

  const { isConnected, emit, on, off } = useWebSocket({
    url: process.env.NEXT_PUBLIC_MESSAGING_SERVICE_URL || 'http://localhost:4050',
    userId,
    autoConnect: !!userId
  });

  useEffect(() => {
    if (!isConnected || !userId) return;

    const handleMessage = (message: Message) => {
      setMessages(prev => [...prev, message]);
    };

    on('receive_message', handleMessage);

    return () => {
      off('receive_message', handleMessage);
    };
  }, [isConnected, userId, on, off]);

  const sendMessage = (receiverId: string, messageText: string, mediaUrl?: string) => {
    if (!userId) return;

    emit('send_message', {
      sender_id: userId,
      receiver_id: receiverId,
      message_text: messageText,
      media_url: mediaUrl
    });
  };

  const loadConversations = async () => {
    if (!userId) return;

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_MESSAGING_SERVICE_URL || 'http://localhost:4050'}/api/conversations?userId=${userId}`
      );
      const data = await response.json();
      setConversations(data);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    }
  };

  return {
    messages,
    conversations,
    sendMessage,
    loadConversations,
    isConnected
  };
}
