import { Dialog, DialogContent, DialogTitle } from '@/shadcn/components/ui/dialog.tsx';
import { ChatWindow } from '@/components/MenuRecommendationChat/ChatWindow.tsx';

export function ChatDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="
          max-w-[960px]
          overflow-hidden
          w-[95vw]
          h-[90vh]
          p-0
          sm:w-[85vw]
          sm:h-[85vh]
        "
      >
        <DialogTitle className={'hidden'}>Chat tư vấn món ăn</DialogTitle>
        <ChatWindow onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
