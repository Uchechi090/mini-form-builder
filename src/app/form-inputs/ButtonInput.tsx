import { Button } from "@/components/ui/button";

type ButtonInputProps = {
  buttonText?: string;
};

const ButtonInput = ({ buttonText }: ButtonInputProps) => {
  return (
    <>
      <Button variant="outline">{buttonText ?? "Button text"}</Button>
    </>
  );
};

export default ButtonInput;
