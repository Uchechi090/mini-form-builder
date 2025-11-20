import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type CheckboxInputProps = {
  inputField: {
    id: number;
    options?: string[];
  };
};

const CheckboxInput = ({ inputField }: CheckboxInputProps) => {
  return (
    <div className="flex gap-3">
      {inputField.options && inputField.options.length ? (
        inputField.options.map((option, i) => (
          <div className="flex w-full max-w-sm items-center gap-1" key={i}>
            <Input type="checkbox" name={`checkbox-${inputField.id}-${i}`} />{" "}
            <Label key={i} className="block">
              {option}
            </Label>
          </div>
        ))
      ) : (
        <div>No options</div>
      )}
    </div>
  );
}

export default CheckboxInput
