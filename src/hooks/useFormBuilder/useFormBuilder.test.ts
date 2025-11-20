import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";

import { useFormBuilder } from "./useFormBuilder";

describe("useFormBuilder", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it("should render empty state", () => {
    const { result } = renderHook(() => useFormBuilder());

    expect(result.current.inputFields).toEqual([]);
    expect(result.current.pendingFieldType).toBeNull();
    expect(result.current.fieldLabel).toBe("");
    expect(result.current.buttonText).toBe("");
  });

  it("should add text field with label", () => {
    const { result } = renderHook(() => useFormBuilder());

    act(() => {
      result.current.setPendingFieldType("text");
      result.current.setFieldLabel("Name");
    });

    const mockEvent = { preventDefault: vi.fn() } as any;
    act(() => {
      result.current.handleSubmitLabel(mockEvent);
    });

    expect(result.current.inputFields).toHaveLength(1);
    expect(result.current.inputFields[0].type).toBe("text");
    expect(result.current.inputFields[0].label).toBe("Name");
    expect(result.current.pendingFieldType).toBeNull();
    expect(result.current.fieldLabel).toBe("");
  });

  it("should add button field with buttonText", () => {
    const { result } = renderHook(() => useFormBuilder());

    act(() => {
      result.current.setPendingFieldType("button");
      result.current.setButtonText("Submit");
    });

    const mockEvent = { preventDefault: vi.fn() } as any;
    act(() => {
      result.current.handleSubmitLabel(mockEvent);
    });

    expect(result.current.inputFields).toHaveLength(1);
    expect(result.current.inputFields[0].type).toBe("button");
    expect(result.current.inputFields[0].buttonText).toBe("Submit");
    expect(result.current.buttonText).toBe("");
  });

  it("should require options for dropdown fields", () => {
    const { result } = renderHook(() => useFormBuilder());

    act(() => {
      result.current.setPendingFieldType("dropdown");
      result.current.setFieldLabel("Select");
    });

    const mockEvent = { preventDefault: vi.fn() } as any;
    act(() => {
      result.current.handleSubmitLabel(mockEvent);
    });

    expect(result.current.inputFields).toHaveLength(0);
  });

  it("should add dropdown field with options", () => {
    const { result } = renderHook(() => useFormBuilder());

    act(() => {
      result.current.setPendingFieldType("dropdown");
      result.current.setFieldLabel("Country");
    });

    const mockEvent = { preventDefault: vi.fn() } as any;
    const options = ["USA", "Canada"];
    act(() => {
      result.current.handleSubmitLabel(mockEvent, options);
    });

    expect(result.current.inputFields).toHaveLength(1);
    expect(result.current.inputFields[0].options).toEqual(options);
  });

  it("should delete input field by id", () => {
    const { result } = renderHook(() => useFormBuilder());

    act(() => {
      result.current.setPendingFieldType("text");
      result.current.setFieldLabel("Field 1");
    });

    const mockEvent = { preventDefault: vi.fn() } as any;
    act(() => {
      result.current.handleSubmitLabel(mockEvent);
    });

    const fieldId = result.current.inputFields[0].id;

    act(() => {
      result.current.deleteInputField(fieldId);
    });

    expect(result.current.inputFields).toHaveLength(0);
  });

  it("should not add field with empty label", () => {
    const { result } = renderHook(() => useFormBuilder());

    act(() => {
      result.current.setPendingFieldType("text");
      result.current.setFieldLabel("   ");
    });

    const mockEvent = { preventDefault: vi.fn() } as any;
    act(() => {
      result.current.handleSubmitLabel(mockEvent);
    });

    expect(result.current.inputFields).toHaveLength(0);
  });
});
