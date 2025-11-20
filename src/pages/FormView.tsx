import { useParams, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import FormInputField from "@/app/FormInputField";
import { Card } from "@/components/ui/card";

const FormView = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const listOfSavedForms = localStorage.getItem("savedForms");
  const forms = listOfSavedForms ? JSON.parse(listOfSavedForms) : [];
  const form = forms.find((form: any) => form.id === id);

  if (!form) {
    return (
      <div>
        <p>Form not found.</p>
        <Button className="cursor-pointer" onClick={() => navigate('/')}>Back</Button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">{form.title}</h1>
        <Button className="cursor-pointer" variant="outline" onClick={() => navigate('/')}>
          Back
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Created: {new Date(form.createdAt).toLocaleString()}
      </p>
      <div className="mt-6 flex justify-left px-4">
        <Card className="w-full max-w-[560px] p-6">
          {form.fields && form.fields.length ? (
            form.fields.map((field: any) => (
              <div key={field.id} className="mb-4">
                <FormInputField inputField={field} />
              </div>
            ))
          ) : (
            <div>No fields in this form</div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default FormView;
