import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import FormInputField from "./FormInputField";

describe("FormInputField", () => {
  it("should render text input field", () => {
    const inputField = { type: "text", label: "Name", id: 1 };

    render(<FormInputField inputField={inputField} />);

    expect(screen.getByText("Name")).toBeInTheDocument();
  });

  it("should render dropdown field with options", () => {
    const inputField = {
      type: "dropdown",
      label: "Country",
      id: 2,
      options: ["USA", "Canada"],
    };

    render(<FormInputField inputField={inputField} />);

    expect(screen.getByText("Country")).toBeInTheDocument();
  });

  it("should render checkbox field", () => {
    const inputField = {
      type: "checkbox",
      label: "Preferences",
      id: 3,
      options: ["Option 1", "Option 2"],
    };

    render(<FormInputField inputField={inputField} />);

    expect(screen.getByText("Preferences")).toBeInTheDocument();
  });

  it("should render radio field", () => {
    const inputField = {
      type: "radio",
      label: "Gender",
      id: 4,
      options: ["Male", "Female"],
    };

    render(<FormInputField inputField={inputField} />);

    expect(screen.getByText("Gender")).toBeInTheDocument();
  });

  it("should render button field", () => {
    const inputField = { type: "button", id: 5, buttonText: "Submit" };

    render(<FormInputField inputField={inputField} />);

    expect(screen.getByText("Submit")).toBeInTheDocument();
  });

  it("should call deleteInputField when trash icon is clicked", async () => {
    const deleteInputField = vi.fn();
    const inputField = { type: "text", label: "Email", id: 6 };

    const { container } = render(
      <FormInputField
        inputField={inputField}
        deleteInputField={deleteInputField}
      />
    );

    const deleteButton = container.querySelector("svg.lucide-trash-2");
    expect(deleteButton).toBeInTheDocument();

    if (deleteButton) {
      await userEvent.click(deleteButton);
      expect(deleteInputField).toHaveBeenCalledWith(6);
    }
  });

  it("should not show delete button in viewOnly mode", () => {
    const deleteInputField = vi.fn();
    const inputField = { type: "text", label: "Name", id: 7 };

    const { container } = render(
      <FormInputField
        inputField={inputField}
        deleteInputField={deleteInputField}
        viewOnly={true}
      />
    );

    const deleteButton = container.querySelector("svg.lucide-trash-2");
    expect(deleteButton).not.toBeInTheDocument();
  });

  it("should render textarea field", () => {
    const inputField = { type: "textarea", label: "Comments", id: 8 };

    render(<FormInputField inputField={inputField} />);

    expect(screen.getByText("Comments")).toBeInTheDocument();
  });

  it("should render date field", () => {
    const inputField = { type: "date", label: "Birth Date", id: 9 };

    render(<FormInputField inputField={inputField} />);

    expect(screen.getByText("Birth Date")).toBeInTheDocument();
  });

  it("should render file input field", () => {
    const inputField = { type: "file", label: "Upload", id: 10 };

    render(<FormInputField inputField={inputField} />);

    expect(screen.getByText("Upload")).toBeInTheDocument();
  });

  it("should render switch field", () => {
    const inputField = { type: "switch", id: 11, buttonText: "Toggle" };

    render(<FormInputField inputField={inputField} />);

    expect(screen.getByText("Toggle")).toBeInTheDocument();
  });

  it("should not render label for button type", () => {
    const inputField = { type: "button", id: 12, buttonText: "Click Me" };

    const { container } = render(<FormInputField inputField={inputField} />);

    const labels = container.querySelectorAll("label");
    expect(labels).toHaveLength(0);
  });

  it("should not render label for text-underlined type", () => {
    const inputField = { type: "text-underlined", label: "Placeholder", id: 13 };

    const { container } = render(<FormInputField inputField={inputField} />);

    const labels = container.querySelectorAll("label");
    expect(labels).toHaveLength(0);
  });
});
