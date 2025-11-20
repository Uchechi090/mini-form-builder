import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";

import { useAlert } from "./useAlert";

describe("useAlert", () => {
  it("should render with default values", () => {
    const { result } = renderHook(() => useAlert());

    expect(result.current.showAlert).toBe(false);
    expect(result.current.alertMessage).toBe("");
  });

  it("should update alert message", () => {
    const { result } = renderHook(() => useAlert());

    act(() => {
      result.current.setAlertMessage("Test message");
    });

    expect(result.current.alertMessage).toBe("Test message");
  });

  it("should show and hide alert", () => {
    const { result } = renderHook(() => useAlert());

    act(() => {
      result.current.setShowAlert(true);
    });
    expect(result.current.showAlert).toBe(true);

    act(() => {
      result.current.setShowAlert(false);
    });
    expect(result.current.showAlert).toBe(false);
  });
});
