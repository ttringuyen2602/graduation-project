import { MessageCircle } from 'lucide-react';
import { Button } from '@/shadcn/components/ui/button.tsx';

export function ChatLauncher({ onClick }: { onClick: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {/* Bubble */}
      <div
        onClick={onClick}
        className="
          relative cursor-pointer
          bg-white
          px-4 py-3
          rounded-2xl
          shadow-md
          border border-gray-200
          text-sm text-gray-700
          leading-snug
          max-w-[200px]
          hover:bg-gray-50
          transition
        "
      >
        <div className="font-medium">
          Không biết ăn gì?
        </div>
        <div className="text-xs text-gray-400 mt-0.5">
          Nhấn để được gợi ý
        </div>

        {/* Arrow */}
        <div
          className="
            absolute right-[-6px] bottom-4
            w-3 h-3
            bg-white
            border-r border-b border-gray-200
            rotate-[-45deg]
          "
        />
      </div>

      {/* Chat button */}
      <Button
        onClick={onClick}
        className="
          h-14 w-16 rounded-full
          bg-app-primary hover:brightness-110
          shadow-lg
        "
      >
        <MessageCircle className="h-10 w-10 text-white" />
      </Button>
    </div>
  )
}
