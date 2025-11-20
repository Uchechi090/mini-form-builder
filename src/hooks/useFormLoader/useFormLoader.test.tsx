import { renderHook } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";

import { useFormLoader } from "./useFormLoader";

describe("useFormLoader", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  const wrapper = ({ children, initialEntries = ["/"] }: any) => (
    <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
  );

  it("should not load form when id is not in URL", () => {
    const onFormLoad = vi.fn();

    renderHook(() => useFormLoader(onFormLoad), { wrapper });

    expect(onFormLoad).not.toHaveBeenCalled();
  });

  it("should load form from localStorage when id is in URL", () => {
    const mockForm = {
      id: "123",
      title: "Test Form",
      createdAt: "2024-01-01",
      fields: [{ type: "text", label: "Name", id: 1 }],
    };

    localStorage.setItem("savedForms", JSON.stringify([mockForm]));

    const onFormLoad = vi.fn();

    renderHook(() => useFormLoader(onFormLoad), {
      wrapper: ({ children }: any) => wrapper({ children, initialEntries: ["/?id=123"] }),
    });

    expect(onFormLoad).toHaveBeenCalledWith(mockForm);
  });

  it("should not call onFormLoad if form not found", () => {
    localStorage.setItem("savedForms", JSON.stringify([]));

    const onFormLoad = vi.fn();

    renderHook(() => useFormLoader(onFormLoad), {
      wrapper: ({ children }: any) => wrapper({ children, initialEntries: ["/?id=999"] }),
    });

    expect(onFormLoad).not.toHaveBeenCalled();
  });

  it("should handle missing localStorage data", () => {
    const onFormLoad = vi.fn();

    renderHook(() => useFormLoader(onFormLoad), {
      wrapper: ({ children }: any) => wrapper({ children, initialEntries: ["/?id=123"] }),
    });

    expect(onFormLoad).not.toHaveBeenCalled();
  });
});
