import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";

import CreateForms from "./CreateForms";

describe("CreateForms", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  const wrapper = ({ children }: any) => (
    <MemoryRouter>{children}</MemoryRouter>
  );

  it("should render create form page", () => {
    render(<CreateForms />, { wrapper });

    expect(screen.getAllByText(/create new form/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: /publish form/i })).toBeInTheDocument();
  });

  it("should show alert when trying to publish without fields", async () => {
    render(<CreateForms />, { wrapper });

    const publishButton = screen.getByRole("button", { name: /publish form/i });
    await userEvent.click(publishButton);

    expect(
      await screen.findByText(/add at least one field before publishing/i)
    ).toBeInTheDocument();
  });

  it("should show form title input when editing existing form", () => {
    const savedForm = {
      id: "123",
      title: "My Form",
      createdAt: new Date().toISOString(),
      fields: [{ type: "text", label: "Name", id: 1 }],
    };

    localStorage.setItem("savedForms", JSON.stringify([savedForm]));

    render(<CreateForms />, {
      wrapper: ({ children }: any) => (
        <MemoryRouter initialEntries={["/?id=123"]}>{children}</MemoryRouter>
      ),
    });

    const titleInput = screen.getByPlaceholderText("Form title");
    expect(titleInput).toBeInTheDocument();
    expect(titleInput).toHaveValue("My Form");
  });
});
