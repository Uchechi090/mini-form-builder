import { Trash2 } from "lucide-react";

import { Label } from "@/components/ui/label";
import { DateInput } from "../form-inputs/DateInput";
import { FileInput } from "../form-inputs/FileInput";
import { SwitchInput } from "../form-inputs/SwitchInput";
import ButtonInput from "../form-inputs/ButtonInput";
import TextareaInput from "../form-inputs/TextareaInput";
import RadioInput from "../form-inputs/RadioInput";
import CheckboxInput from "../form-inputs/CheckboxInput";
import SelectInput from "../form-inputs/SelectInput";
import TextInput from "../form-inputs/TextInput";
import TextInputUnderlined from "../form-inputs/TextInputUnderlined";

type FormInputFieldProps = {
  inputField: {
    type: string;
    label?: string;
    id: number;
    options?: string[];
    buttonText?: string;
    switchButtonText?: string;
  };
  deleteInputField?: (id: number) => void;
  viewOnly?: boolean;
};

const FormInputField = ({
  inputField,
  deleteInputField,
  viewOnly,
}: FormInputFieldProps) => {
  let inputFieldElement;

  switch (inputField.type) {
    case "text":
      inputFieldElement = <TextInput label={inputField.label ?? ""} />;
      break;
    case "text-underlined":
      inputFieldElement = (
        <TextInputUnderlined placeholder={inputField.label} />
      );
      break;
    case "dropdown":
      inputFieldElement = (
        <SelectInput
          inputField={{ id: inputField.id, options: inputField.options }}
        />
      );
      break;
    case "checkbox":
      inputFieldElement = (
        <CheckboxInput
          inputField={{ id: inputField.id, options: inputField.options }}
        />
      );
      break;
    case "radio":
      inputFieldElement = (
        <RadioInput
          inputField={{ id: inputField.id, options: inputField.options }}
        />
      );
      break;
    case "textarea":
      inputFieldElement = <TextareaInput />;
      break;
    case "date":
      inputFieldElement = <DateInput />;
      break;
    case "file":
      inputFieldElement = <FileInput />;
      break;
    case "button":
      inputFieldElement = <ButtonInput buttonText={inputField.buttonText} />;
      break;
    case "switch":
      inputFieldElement = <SwitchInput label={inputField.buttonText} />;
      break;
    default:
      inputFieldElement = null;
  }

  return (
    <div className="grid w-full max-w-sm items-center gap-2">
      {inputField.type !== "button" &&
        inputField.type !== "text-underlined" && (
          <Label>{inputField.label}</Label>
        )}
      <div
        className={viewOnly ? "flex gap-4 pointer-events-none" : "flex gap-4"}
      >
        {inputFieldElement}
        {!viewOnly && deleteInputField && (
          <Trash2
            style={{ color: "indianred" }}
            className="cursor-pointer self-center"
            onClick={() => deleteInputField && deleteInputField(inputField.id)}
          />
        )}
      </div>
    </div>
  );
};

export default FormInputField;
