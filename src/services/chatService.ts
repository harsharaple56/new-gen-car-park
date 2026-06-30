import { api } from './apiClient';
import { ChatMessage } from '../types';

export const chatService = {
  async getMessages(): Promise<ChatMessage[]> {
    return api.get<ChatMessage[]>('/chat/messages');
  },
  async send(text: string): Promise<ChatMessage> {
    return api.post<ChatMessage>('/chat/messages', { text });
  },
};
