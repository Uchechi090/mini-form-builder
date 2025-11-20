import { useState } from "react";

type InputField = {
  type: string;
  label?: string;
  id: number;
  options?: string[];
  buttonText?: string;
};

export const useFormBuilder = () => {
  const [inputFields, setInputFields] = useState<InputField[]>([]);
  const [pendingFieldType, setPendingFieldType] = useState<string | null>(null);
  const [fieldLabel, setFieldLabel] = useState("");
  const [buttonText, setButtonText] = useState("");

  const handleSubmitLabel = (e: React.FormEvent, options?: string[]) => {
    e.preventDefault();
    if (!pendingFieldType) return;

    if (
      (pendingFieldType === "dropdown" ||
        pendingFieldType === "checkbox" ||
        pendingFieldType === "radio") &&
      (!options || options.length === 0)
    )
      return;

    if (pendingFieldType === "button" || pendingFieldType === "switch") {
      if (!buttonText.trim()) return;
      setInputFields([
        ...inputFields,
        {
          type: pendingFieldType,
          id: Date.now(),
          buttonText: buttonText.trim(),
        },
      ]);
      setButtonText("");
    } else {
      if (!fieldLabel.trim()) return;
      setInputFields([
        ...inputFields,
        {
          type: pendingFieldType,
          label: fieldLabel.trim(),
          id: Date.now(),
          options,
        },
      ]);
      setFieldLabel("");
    }

    setPendingFieldType(null);
  };

  const deleteInputField = (id: number) => {
    setInputFields(inputFields.filter((inputField) => inputField.id !== id));
  };

  return {
    inputFields,
    setInputFields,
    pendingFieldType,
    setPendingFieldType,
    fieldLabel,
    setFieldLabel,
    buttonText,
    setButtonText,
    handleSubmitLabel,
    deleteInputField,
  };
}
