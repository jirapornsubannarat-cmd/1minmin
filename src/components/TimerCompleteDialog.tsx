import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { completionMessages, getRandomMessage } from "@/data/motivation";
import { useMemo } from "react";

interface Props {
  open: boolean;
  onContinue: () => void;
  onRest: () => void;
}

const TimerCompleteDialog = ({ open, onContinue, onRest }: Props) => {
  const message = useMemo(
    () => getRandomMessage(completionMessages),
    [open] // eslint-disable-line react-hooks/exhaustive-deps
  );

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="max-w-xs rounded-2xl text-center" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader className="items-center">
          <div className="mb-2 text-5xl">🎉</div>
          <DialogTitle className="text-xl">{message}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            อยากทำต่ออีก 1 นาทีไหม?
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 pt-2">
          <Button onClick={onContinue} className="rounded-xl">
            ทำต่ออีก 1 นาที 💪
          </Button>
          <Button onClick={onRest} variant="outline" className="rounded-xl">
            พักก่อนนะ ☕
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TimerCompleteDialog;
