import { renderHook, act } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  useDeploymentFilters,
  type Deployment,
} from "./example2";

const mockDeployments: Deployment[] = [
  {
    id: "DEP-1001",
    application: "Customer Portal",
    version: "v4.2.1",
    environment: "Production",
    status: "Pending",
    requestedBy: "John Smith",
    requestedAt: "2026-07-18T09:30:00Z",
    scheduledAt: "2026-07-20T10:00:00Z",
    region: "US-East",
    priority: "High",
  },
  {
    id: "DEP-1002",
    application: "Payments API",
    version: "v2.8.0",
    environment: "QA",
    status: "In Progress",
    requestedBy: "Emily Davis",
    requestedAt: "2026-07-18T10:15:00Z",
    scheduledAt: "2026-07-20T11:30:00Z",
    region: "Europe",
    priority: "Critical",
  },
  {
    id: "DEP-1003",
    application: "Inventory Service",
    version: "v5.1.3",
    environment: "Development",
    status: "Completed",
    requestedBy: "Michael Lee",
    requestedAt: "2026-07-17T13:20:00Z",
    scheduledAt: "2026-07-19T09:00:00Z",
    region: "India",
    priority: "Medium",
  },
  {
    id: "DEP-1004",
    application: "Notification Service",
    version: "v3.4.0",
    environment: "Staging",
    status: "Pending",
    requestedBy: "Sophia Brown",
    requestedAt: "2026-07-18T15:10:00Z",
    scheduledAt: "2026-07-20T15:00:00Z",
    region: "US-West",
    priority: "High",
  },
];

describe("useDeploymentFilters", () => {
  it("should initialize with empty search text", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    expect(result.current.search).toBe("");
  });

  it("should return all deployments when search is empty", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    expect(result.current.filteredDeployments).toEqual(
      mockDeployments
    );
    expect(result.current.filteredDeployments).toHaveLength(4);
  });

  it("should filter deployments by application name", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("Payments");
    });

    expect(result.current.filteredDeployments).toHaveLength(1);
    expect(result.current.filteredDeployments[0].application).toBe(
      "Payments API"
    );
  });

  it("should filter with case-insensitive search", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("payments");
    });

    expect(result.current.filteredDeployments).toHaveLength(1);
    expect(result.current.filteredDeployments[0].id).toBe("DEP-1002");
  });

  it("should filter with uppercase search", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("CUSTOMER");
    });

    expect(result.current.filteredDeployments).toHaveLength(1);
    expect(result.current.filteredDeployments[0].application).toBe(
      "Customer Portal"
    );
  });

  it("should return empty array when no matches found", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("NonExistent");
    });

    expect(result.current.filteredDeployments).toHaveLength(0);
  });

  it("should handle partial text matching", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("Service");
    });

    expect(result.current.filteredDeployments).toHaveLength(2);
    expect(result.current.filteredDeployments[0].application).toBe(
      "Inventory Service"
    );
    expect(result.current.filteredDeployments[1].application).toBe(
      "Notification Service"
    );
  });

  it("should trim whitespace from search", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("  Customer  ");
    });

    expect(result.current.filteredDeployments).toHaveLength(1);
    expect(result.current.filteredDeployments[0].application).toBe(
      "Customer Portal"
    );
  });

  it("should return all deployments when search is only whitespace", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("   ");
    });

    expect(result.current.filteredDeployments).toEqual(
      mockDeployments
    );
  });

  it("should update search state correctly", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("Portal");
    });

    expect(result.current.search).toBe("Portal");
  });

  it("should memoize filteredDeployments when dependencies don't change", () => {
    const { result, rerender } = renderHook(
      ({ deployments }) =>
        useDeploymentFilters(deployments),
      {
        initialProps: { deployments: mockDeployments },
      }
    );

    act(() => {
      result.current.setSearch("API");
    });

    const firstResult = result.current.filteredDeployments;

    rerender({ deployments: mockDeployments });

    const secondResult = result.current.filteredDeployments;

    expect(firstResult).toBe(secondResult);
  });

  it("should handle empty deployment array", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters([])
    );

    expect(result.current.filteredDeployments).toHaveLength(0);

    act(() => {
      result.current.setSearch("Test");
    });

    expect(result.current.filteredDeployments).toHaveLength(0);
  });

  it("should clear filters when search is cleared", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("Payments");
    });

    expect(result.current.filteredDeployments).toHaveLength(1);

    act(() => {
      result.current.setSearch("");
    });

    expect(result.current.filteredDeployments).toEqual(
      mockDeployments
    );
  });

  it("should find deployment by partial application name", () => {
    const { result } = renderHook(() =>
      useDeploymentFilters(mockDeployments)
    );

    act(() => {
      result.current.setSearch("Inv");
    });

    expect(result.current.filteredDeployments).toHaveLength(1);
    expect(result.current.filteredDeployments[0].application).toBe(
      "Inventory Service"
    );
  });
});
