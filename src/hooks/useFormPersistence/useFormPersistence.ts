import { useState } from "react";

export type InputField = {
  type: string;
  label?: string;
  id: number;
  options?: string[];
  buttonText?: string;
};

export const useFormPersistence = () => {
  const [editingFormId, setEditingFormId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState<string>("");

  const Publish = (title: string, inputFields: InputField[]) => {
    const listOfSavedForms = localStorage.getItem("savedForms");
    const forms = listOfSavedForms ? JSON.parse(listOfSavedForms) : [];

    const newForm = {
      id: editingFormId || Date.now().toString(),
      title: title.trim(),
      createdAt: new Date().toISOString(),
      fields: inputFields,
    };

    if (editingFormId) {
      const formToEdit = forms.findIndex(
        (form: any) => form.id === editingFormId
      );
      if (formToEdit !== -1) {
        forms[formToEdit] = newForm;
      } else {
        forms.push(newForm);
      }
    } else {
      forms.push(newForm);
    }

    localStorage.setItem("savedForms", JSON.stringify(forms));
  };

  return {
    editingFormId,
    setEditingFormId,
    formTitle,
    setFormTitle,
    Publish,
  };
}
