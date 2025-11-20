import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";

type InputField = {
  type: string;
  label?: string;
  id: number;
  options?: string[];
  buttonText?: string;
};

type SavedForm = {
  id: string;
  title: string;
  createdAt: string;
  fields: InputField[];
};

export const useFormLoader = (onFormLoad: (form: SavedForm) => void) => {
  const [searchParams] = useSearchParams();
  const onFormLoadRef = useRef(onFormLoad);

  useEffect(() => {
    onFormLoadRef.current = onFormLoad;
  }, [onFormLoad]);

  useEffect(() => {
    const id = searchParams.get("id");
    if (!id) return;
    const listOfSavedForms = localStorage.getItem("savedForms");
    const formsArr: SavedForm[] = listOfSavedForms ? JSON.parse(listOfSavedForms) : [];
    const filteredForm = formsArr.find((form: any) => form.id === id);
    if (filteredForm) {
      onFormLoadRef.current(filteredForm);
    }
  }, [searchParams]);
}
