import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";

const MyForms = () => {
  const navigate = useNavigate();
  const [forms, setForms] = useState<any[]>([]);

  useEffect(() => {
    const listOfSavedForms = localStorage.getItem("savedForms");
    const formsArr = listOfSavedForms ? JSON.parse(listOfSavedForms) : [];
    setForms(formsArr.reverse());
  }, []);

  const handleCreateNewForm = () => {
    navigate("/create-forms");
  };

  const openForm = (id: string) => {
    navigate(`/forms/${id}`);
  };

  const deleteForm = (id: string) => {
    const listOfForms = localStorage.getItem("savedForms");
    const formsArr = listOfForms ? JSON.parse(listOfForms) : [];
    const filteredForms = formsArr.filter((item: any) => item.id !== id);
    localStorage.setItem("savedForms", JSON.stringify(filteredForms));
    setForms(filteredForms.reverse());
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold">My Forms</h1>
        <Button
          variant="outline"
          className="w-[200px] cursor-pointer justify-between bg-sky-600 text-white hover:bg-sky-700 hover:text-white"
          onClick={handleCreateNewForm}
        >
          Create New Form
        </Button>
      </div>

      {forms.length ? (
        <ul className="space-y-2">
          {forms.map((form) => (
            <li key={form.id} className="p-3 border rounded">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{form.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(form.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openForm(form.id)}
                    className="cursor-pointer"
                  >
                    View
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate(`/create-forms?id=${form.id}`)}
                    className="cursor-pointer"
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteForm(form.id)}
                    className="cursor-pointer"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div>No forms yet</div>
      )}
    </div>
  );
};

export default MyForms;
