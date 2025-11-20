import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";

type TitleDialogProps = {
  showTitleDialog: boolean;
  setShowTitleDialog: (value: boolean) => void;
  pendingTitle: string;
  setPendingTitle: (value: string) => void;
  completePublish: (title: string) => void;
};

const TitleDialog = ({
  showTitleDialog,
  pendingTitle,
  setPendingTitle,
  setShowTitleDialog,
  completePublish,
}: TitleDialogProps) => {
  return (
    <>
      <AlertDialog open={showTitleDialog} onOpenChange={setShowTitleDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Form Title</AlertDialogTitle>
            <AlertDialogDescription>
              Please enter a title for your form before publishing.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="mt-2">
            <Input
              value={pendingTitle}
              onChange={(e) => setPendingTitle(e.target.value)}
              placeholder="Form title"
              className="w-full"
            />
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <AlertDialogCancel onClick={() => setShowTitleDialog(false)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!pendingTitle.trim()) return;
                completePublish(pendingTitle.trim());
              }}
            >
              Publish
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default TitleDialog;
