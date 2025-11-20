import { Switch } from "@/components/ui/switch";
import { Label } from "@radix-ui/react-label";

type SwitchInputProps = {
    label?: string;
};

export const SwitchInput = ({ label }: SwitchInputProps) => {
  return (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">{label ?? "Toggle Switch"}</Label>
    </div>
  );
}
