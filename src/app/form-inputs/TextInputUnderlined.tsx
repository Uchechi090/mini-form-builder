import { Input } from "@/components/ui/input";

type TextInputUnderlinedProps = {
  placeholder?: string;
};

const TextInputUnderlined = ({ placeholder }: TextInputUnderlinedProps) => {
  return (
    <>
      <Input
        className="w-[400px] border-0 border-b border-gray-300 rounded-none bg-transparent px-0 py-2 focus:outline-none focus-visible:ring-0 focus-visible:border-b focus-visible:border-gray-300"
        type="text"
        placeholder={placeholder}
      />
    </>
  );
};

export default TextInputUnderlined;
