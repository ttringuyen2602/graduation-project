import { useState } from 'react';
import { ChatLauncher } from '@/components/MenuRecommendationChat/ChatLauncher.tsx';
import { ChatDialog } from '@/components/MenuRecommendationChat/ChatDialog.tsx';

export function MenuRecommendationChat() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <ChatLauncher onClick={() => setOpen(!open)} />
      {open && <ChatDialog open={open} onOpenChange={setOpen} />}
    </>
  )
}
