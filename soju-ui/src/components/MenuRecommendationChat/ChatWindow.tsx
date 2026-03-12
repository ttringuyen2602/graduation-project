import { Card } from '@/shadcn/components/ui/card.tsx';
import { Button } from '@/shadcn/components/ui/button.tsx';
import { Send, Trash2, X } from 'lucide-react';
import { Input } from '@/shadcn/components/ui/input.tsx';
import { Message } from '@/types/message.ts';
import { useEffect, useRef, useState } from 'react';
import { useChat } from '@/hooks/chat-hook.tsx';
import MenuItemCard from '@/components/MenuItemCard.tsx';
import SkeletonCard from '@/components/SkeletonCard.tsx';

export const ChatWindow = ({ onClose }: { onClose: () => void }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(() => {
    const data = localStorage.getItem('chat_messages');
    return data ? JSON.parse(data) : [];
  });
  const {
    mutate: chatMtt,
    isPending: isChatResponding,
    data: RcmData,
  } = useChat();
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    localStorage.setItem('chat_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isChatResponding]);

  useEffect(() => {
    if (!RcmData) return;

    const botMsg: Message = {
      id: crypto.randomUUID(),
      role: 'bot',
      content: 'Dưới đây là một số món được đề xuất',
      items: RcmData,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, botMsg]);
  }, [RcmData]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim(),
      createdAt: Date.now(),
    };

    chatMtt({ message: input });
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
  };

  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem('chat_messages');
  };

  return (
    <Card className="h-full flex flex-col bg-muted/30">
      <div className="flex items-center justify-between h-[48px] px-4 border-b bg-background">
        {/* Clear chat */}
        <button
          onClick={clearChat}
          disabled={isChatResponding}
          title="Xoá cuộc trò chuyện"
          className="flex items-center gap-1 text-muted-foreground hover:text-destructive disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" />
          <span className="text-sm hidden sm:inline">Xoá đoạn chat</span>
        </button>

        {/* Close dialog */}
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 px-10 py-6 space-y-5 overflow-y-scroll max-h-[680px] text-sm">
        {/* Bot message */}
        <div className="flex max-w-[85%]">
          <div className="bg-background inline-block w-fit max-w-full px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed">
            <p>Chào bạn!</p>
            <p>Bạn đang muốn ăn gì để mình gợi ý nhé.</p>
          </div>
        </div>
        {messages.map((msg) =>
          msg.role === 'bot' ? (
            <div key={msg.id} className="flex w-full justify-start">
              <div className="space-y-3 w-full">
                {msg.content && (
                  <div className="bg-background px-4 py-3 rounded-2xl shadow-sm inline-block max-w-[70%]">
                    <p>{msg.content}</p>
                  </div>
                )}

                <div className="flex justify-center w-full">
                  <div className="grid grid-cols-3 gap-6 max-w-[720px] w-full">
                    {msg.items?.length ? (
                      msg.items.slice(0, 9).map((item) => (
                        <MenuItemCard key={item.id} menuItem={item} />
                      ))
                    ) : (
                      <span className="col-span-full text-center text-gray-500">
                        Không tìm thấy món nào.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div key={msg.id} className="flex justify-end">
              <div className="bg-primary text-primary-foreground inline-block max-w-[70%] px-4 py-3 rounded-2xl rounded-br-md text-sm break-words">
                {msg.content}
              </div>
            </div>
          ),
        )}

        {isChatResponding && (
          <div className="flex items-center gap-2 px-2">
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-10 py-3 border-t bg-background">
        <div className="flex h-11 items-center rounded-full border bg-background overflow-hidden">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendMessage();
            }}
            placeholder="VD: Tôi muốn ăn nhẹ, 2 người, không cay"
            className="flex-1 h-full border-0 rounded-none bg-transparent px-4 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
          />

          <Button
            disabled={isChatResponding}
            size="icon"
            className="h-full w-14 rounded-none border-0 bg-transparent text-app-primary hover:bg-muted flex items-center justify-center"
            onClick={sendMessage}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
