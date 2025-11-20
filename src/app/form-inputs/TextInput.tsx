import { Input } from "@/components/ui/input";

type TextInputProps = {
  label: string;
};

const TextInput = ({ label }: TextInputProps) => {
  return (
    <>
      <Input className="w-[400px]" type="text" placeholder={label} />
    </>
  );
};

export default TextInput;
