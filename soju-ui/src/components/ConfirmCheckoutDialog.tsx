import { CheckCircle2 } from "lucide-react";
import {Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle} from "@/shadcn/components/ui/dialog.tsx";
import {Button} from "@/shadcn/components/ui/button.tsx";

type Props = {
  open: boolean;
  onClose: () => void;
};

export const ConfirmCheckoutDialog = ({ open, onClose }: Props) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[420px] text-center">
        <DialogHeader>
          <div className="flex justify-center mb-2">
            <CheckCircle2 className="w-12 h-12 text-app-primary" />
          </div>

          <DialogTitle className="text-lg">
            Yêu cầu thanh toán đã được gửi
          </DialogTitle>

          <DialogDescription className="text-sm text-muted-foreground mt-2">
            Nhân viên sẽ ra tính tiền cho bạn trong giây lát.
            <br />
            Vui lòng chờ tại bàn.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4">
          <Button
            className="w-full bg-app-primary"
            onClick={onClose}
          >
            Đã hiểu
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
