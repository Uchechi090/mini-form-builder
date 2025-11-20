import { useState, useCallback } from "react";

import FormInputField from "../app/FormInputField";
import BreadcrumbNavigation from "@/app/BreadcrumbNavigation";
import AddInputFieldLabel from "@/app/AddInputFieldLabel";
import AddField from "@/app/AddField";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import TitleDialog from "@/app/TitleDialog";
import AlertPopup from "@/app/AlertPopup";
import { useFormBuilder } from "@/hooks/useFormBuilder";
import { useFormPersistence, type InputField } from "@/hooks/useFormPersistence";
import { useFormLoader } from "@/hooks/useFormLoader";
import { useAlert } from "@/hooks/useAlert";

const CreateForms = () => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [showTitleDialog, setShowTitleDialog] = useState(false);
  const [pendingTitle, setPendingTitle] = useState("");

  const {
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
  } = useFormBuilder();

  const {
    editingFormId,
    setEditingFormId,
    formTitle,
    setFormTitle,
    Publish,
  } = useFormPersistence();

  const { showAlert, setShowAlert, alertMessage, setAlertMessage } = useAlert();

  const completePublish = (title: string) => {
    Publish(title, inputFields as InputField[]);
    setShowTitleDialog(false);
    setShowAlert(true);
    setAlertMessage("Form published!");
    setInputFields([]);
    setEditingFormId(null);
    setFormTitle("");
  };

  const handleSelectFieldType = (fieldType: string) => {
    setValue(fieldType);
    setPendingFieldType(fieldType);
    setFieldLabel("");
    setOpen(false);
  };

  const handlePublishForm = () => {
    if (!inputFields || inputFields.length === 0) {
      setAlertMessage("Add at least one field before publishing the form.");
      setShowAlert(true);
      return;
    }

    for (const field of inputFields) {
      if (
        (field.type === "dropdown" ||
          field.type === "checkbox" ||
          field.type === "radio") &&
        (!field.options || field.options.length === 0)
      ) {
        setAlertMessage(
          "All dropdown/checkbox/radio fields must have at least one option."
        );
        setShowAlert(true);
        return;
      }
    }

    if (formTitle && formTitle.trim()) {
      completePublish(formTitle.trim());
      return;
    }

    setPendingTitle("");
    setShowTitleDialog(true);
  };

  const handleFormLoad = useCallback(
    (form: { id: string; title: string; createdAt: string; fields: any[] }) => {
      setEditingFormId(form.id);
      setFormTitle(form.title || "");
      setInputFields(form.fields || []);
    },
    [setEditingFormId, setFormTitle, setInputFields]
  );

  useFormLoader(handleFormLoad);

  return (
    <div>
      <div>
        <div className="flex">
          <div>
            <h1>
              <b>Create New Form</b>
            </h1>
            <div className="mt-3 mb-4">
              <BreadcrumbNavigation />
            </div>
            {showAlert && <AlertPopup alertMessage={alertMessage} />}
            {editingFormId ? (
              <div className="mb-3">
                <Input
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Form title"
                  className="w-[400px]"
                />
              </div>
            ) : null}
          </div>
          <Button
            onClick={handlePublishForm}
            className="ml-126 bg-sky-600 cursor-pointer"
          >
            Publish Form
          </Button>
        </div>
        <br />
        <div className="flex justify-left gap-6">
          <Card className="w-[560px] p-6">
            {inputFields.map((inputField) => (
              <>
                <FormInputField
                  key={inputField.id}
                  inputField={inputField}
                  deleteInputField={deleteInputField}
                />
              </>
            ))}
            <br />
            <AddField
              open={open}
              value={value}
              pendingFieldType={pendingFieldType}
              setOpen={setOpen}
              setFieldLabel={setFieldLabel}
              handleSelectFieldType={handleSelectFieldType}
            />
            {pendingFieldType && (
              <AddInputFieldLabel
                buttonText={buttonText}
                setButtonText={setButtonText}
                handleSubmitLabel={handleSubmitLabel}
                setFieldLabel={setFieldLabel}
                setPendingFieldType={setPendingFieldType}
                fieldLabel={fieldLabel}
                pendingFieldType={pendingFieldType}
              />
            )}
          </Card>
          <TitleDialog
            pendingTitle={pendingTitle}
            setPendingTitle={setPendingTitle}
            showTitleDialog={showTitleDialog}
            setShowTitleDialog={setShowTitleDialog}
            completePublish={completePublish}
          />
        </div>
      </div>
    </div>
  );
};

export default CreateForms;
