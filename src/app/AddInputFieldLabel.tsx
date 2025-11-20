import React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AddInputFieldLabelProps = {
  fieldLabel: string;
  buttonText: string;
  pendingFieldType?: string | null;
  setFieldLabel: (label: string) => void;
  setButtonText: (text: string) => void;
  handleSubmitLabel: (e: React.FormEvent, options?: string[]) => void;
  setPendingFieldType: (type: string | null) => void;
};

const AddInputFieldLabel = ({
  fieldLabel,
  buttonText,
  pendingFieldType,
  handleSubmitLabel,
  setButtonText,
  setFieldLabel,
  setPendingFieldType,
}: AddInputFieldLabelProps) => {
  const [options, setOptions] = React.useState<string[]>([]);
  const [optionText, setOptionText] = React.useState("");

  const addOption = () => {
    const newOption = optionText.trim();
    if (!newOption) return;
    setOptions((options) => [...options, newOption]);
    setOptionText("");
  };

  const removeOption = (index: number) =>
    setOptions((options) => options.filter((_, idx) => idx !== index));

  const onSubmit = (e: React.FormEvent) =>
    handleSubmitLabel(e, options.length ? options : undefined);

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2 mt-2">
      {!["button", "switch"].includes(pendingFieldType ?? "") && (
        <div className="flex items-center gap-2">
          <Input
            type="text"
            className="w-[200px] border rounded px-2 py-1"
            placeholder="Enter label for this field"
            value={fieldLabel}
            onChange={(e) => setFieldLabel(e.target.value)}
            autoFocus
          />
          <Button
            type="submit"
            size="sm"
            variant="outline"
            disabled={!fieldLabel.trim()}
          >
            Add
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setPendingFieldType(null);
              setFieldLabel("");
              setOptions([]);
              setOptionText("");
              // Remove any button text in the parent when cancelling
              // so that setButtonText is provided by parent only when adding a button field
              if (typeof (setButtonText as any) === "function") {
                try {
                  (setButtonText as any)("");
                } catch {}
              }
            }}
          >
            Cancel
          </Button>
        </div>
      )}

      {["dropdown", "checkbox", "radio"].includes(pendingFieldType ?? "") && (
        <div className="flex flex-col gap-2">
          <Label className="text-sm">Options</Label>
          <div className="flex gap-2">
            <Input
              type="text"
              className="w-[200px] border rounded px-2 py-1"
              placeholder="Option text"
              value={optionText}
              onChange={(e) => setOptionText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addOption();
                }
              }}
            />
            <Button type="button" size="sm" onClick={addOption} disabled={!options.length}>
              Add option
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {options.map((option, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-gray-100 rounded-lg flex items-center gap-2"
              >
                <span>{option}</span>
                <Button
                  type="button"
                  onClick={() => removeOption(i)}
                  className="text-red-600 bg-transparent hover:bg-gray-200 cursor-pointer"
                >
                  ×
                </Button>
              </span>
            ))}
          </div>
        </div>
      )}
      {["button", "switch"].includes(pendingFieldType ?? "") && (
        <div className="flex gap-2">
          <Input
            type="text"
            className="w-[200px] border rounded px-2 py-1"
            placeholder="Enter button text"
            value={buttonText}
            onChange={(e) => setButtonText(e.target.value)}
            autoFocus
          />
          <Button
            type="submit"
            size="sm"
            variant="outline"
            disabled={!buttonText.trim()}
          >
            Add Text
          </Button>
        </div>
      )}
    </form>
  );
};

export default AddInputFieldLabel;
