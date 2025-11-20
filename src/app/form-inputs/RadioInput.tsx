import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type RadioInputProps = {
  inputField: {
    id: number;
    options?: string[];
  };
};

const RadioInput = ({ inputField }: RadioInputProps) => {
  return (
    <div className="flex gap-3">
      {inputField.options && inputField.options.length ? (
        inputField.options.map((option, i) => (
          <div className="flex w-full max-w-sm items-center gap-1" key={i}>
            <Input
              type="radio"
              name={`radio-${inputField.id}`}
              value={option}
            />{" "}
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

export default RadioInput
