import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

type AlertPopupProps = {
  alertMessage: string;
}

const AlertPopup = ({ alertMessage }: AlertPopupProps) => {
  return (
    <div className="mb-3">
      <Alert>
        <AlertTitle className="text-green-700">{alertMessage}</AlertTitle>
        <AlertDescription />
      </Alert>
    </div>
  );
}

export default AlertPopup
