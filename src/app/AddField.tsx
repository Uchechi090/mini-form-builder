import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type AddFieldProps = {
  pendingFieldType: string | null;
  open: boolean;
  value: string;
  setOpen: (open: boolean) => void;
  setFieldLabel: (label: string) => void;
  handleSelectFieldType: (fieldType: string) => void;
};

const fields = [
  {
    value: "text",
    label: "Textfield",
  },
  {
    value: "text-underlined",
    label: "TextfieldUnderlined",
  },
  {
    value: "dropdown",
    label: "Dropdown",
  },
  {
    value: "checkbox",
    label: "Checkbox",
  },
  {
    value: "radio",
    label: "Radio",
  },
  {
    value: "textarea",
    label: "Textarea",
  },
  {
    value: "date",
    label: "Date",
  },
  {
    value: "file",
    label: "File",
  },
  {
    value: "button",
    label: "Button",
  },
  {
    value: "switch",
    label: "Switch",
  },
];

const AddField = ({ open, value, pendingFieldType, setOpen, handleSelectFieldType }: AddFieldProps) => {
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] cursor-pointer justify-between border-dashed border-blue-500 text-blue-500 hover:text-blue-700 hover:bg-gray-50"
          disabled={!!pendingFieldType}
        >
          + Add New Field
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[350px] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search field..." className="h-9" />
          <CommandList>
            <CommandEmpty>No field found.</CommandEmpty>
            <CommandGroup>
              {fields.map((field) => (
                <CommandItem
                  key={field.value}
                  value={field.value}
                  onSelect={() => handleSelectFieldType(field.value)}
                >
                  {field.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === field.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default AddField;
