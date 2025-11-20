import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SelectInputProps = {
  inputField: {
    id: number;
    options?: string[];
  };
};

const SelectInput = ({ inputField }: SelectInputProps) => {
  return (
    <>
      <Select>
        <SelectTrigger className="w-[250px]">
          <SelectValue
            placeholder={
              inputField.options && inputField.options.length
                ? "Select an option..."
                : "No options"
            }
          />
        </SelectTrigger>
        <SelectContent>
          {inputField.options && inputField.options.length ? (
            inputField.options.map((option, i) => (
              <SelectItem key={i} value={option}>
                {option}
              </SelectItem>
            ))
          ) : (
            <SelectItem value="">No options</SelectItem>
          )}
        </SelectContent>
      </Select>
    </>
  );
}

export default SelectInput
