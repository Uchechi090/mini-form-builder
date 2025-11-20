import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";

import { useFormPersistence } from "./useFormPersistence";

describe("useFormPersistence", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should render with default values", () => {
    const { result } = renderHook(() => useFormPersistence());

    expect(result.current.editingFormId).toBeNull();
    expect(result.current.formTitle).toBe("");
  });

  it("should publish new form to localStorage", () => {
    const { result } = renderHook(() => useFormPersistence());

    const inputFields = [{ type: "text", label: "Name", id: 1 }];

    act(() => {
      result.current.Publish("Test Form", inputFields);
    });

    const savedForms = JSON.parse(localStorage.getItem("savedForms") || "[]");
    expect(savedForms).toHaveLength(1);
    expect(savedForms[0].title).toBe("Test Form");
    expect(savedForms[0].fields).toEqual(inputFields);
  });

  it("should update existing form when editingFormId is set", () => {
    const existingForm = {
      id: "123",
      title: "Old Title",
      createdAt: "2024-01-01",
      fields: [],
    };

    localStorage.setItem("savedForms", JSON.stringify([existingForm]));

    const { result } = renderHook(() => useFormPersistence());

    act(() => {
      result.current.setEditingFormId("123");
    });

    const newFields = [{ type: "text", label: "Email", id: 2 }];

    act(() => {
      result.current.Publish("Updated Title", newFields);
    });

    const savedForms = JSON.parse(localStorage.getItem("savedForms") || "[]");
    expect(savedForms).toHaveLength(1);
    expect(savedForms[0].id).toBe("123");
    expect(savedForms[0].title).toBe("Updated Title");
    expect(savedForms[0].fields).toEqual(newFields);
  });

  it("should add new form if editingFormId does not exist", () => {
    const { result } = renderHook(() => useFormPersistence());

    act(() => {
      result.current.setEditingFormId("999");
    });

    const inputFields = [{ type: "text", label: "Name", id: 1 }];

    act(() => {
      result.current.Publish("New Form", inputFields);
    });

    const savedForms = JSON.parse(localStorage.getItem("savedForms") || "[]");
    expect(savedForms).toHaveLength(1);
    expect(savedForms[0].id).toBe("999");
  });

  it("should set formTitle state", () => {
    const { result } = renderHook(() => useFormPersistence());

    act(() => {
      result.current.setFormTitle("My Form");
    });

    expect(result.current.formTitle).toBe("My Form");
  });
});
