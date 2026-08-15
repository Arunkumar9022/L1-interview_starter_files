// /**
//  * ============================================================================
//  * Exercise 3 - Deployment Queue
//  * ============================================================================
//  *
//  * Scenario
//  * --------
//  *
//  * Congratulations!
//  *
//  * The DeploymentCard component and search functionality have been completed.
//  *
//  * Your next task is to build the Deployment Queue page by integrating the
//  * previous exercises.
//  *
//  * ============================================================================
//  *
//  * Requirements
//  *
//  * Build a Deployment Queue page using the supplied mock API response.
//  *
//  * The page should display all deployments using the DeploymentCard component
//  * created in Exercise 1.
//  *
//  * Use the custom hook created in Exercise 2 for searching deployments.
//  *
//  * ============================================================================
//  *
//  * Functional Requirements
//  *
//  * 1. Fetch deployments using React Query.
//  *
//  * 2. Display all deployments.
//  *
//  * 3. Search deployments by Application Name.
//  *
//  * 4. Display the following summary:
//  *
//  *      Total Deployments
//  *
//  * 5. Add a Status filter.
//  *
//  *      All
//  *      Pending
//  *      In Progress
//  *      Completed
//  *      Failed
//  *
//  * 6. Display an Empty State when no deployments match the search/filter.
//  *
//  * 7. Display a Loading State while data is loading.
//  *
//  * 8. Display an Error State when the request fails.
//  *
//  * ============================================================================
//  *
//  * Technical Expectations
//  *
//  * • React Query
//  *
//  * • TypeScript
//  *
//  * • Reusable Components
//  *
//  * • Clean Folder Structure
//  *
//  * • Avoid duplicated logic
//  *
//  * • Use the custom hook from Exercise 2
//  *
//  * ============================================================================
//  *
//  * Bonus (Optional)
//  *
//  * If time permits, implement one or more of the following:
//  *
//  * • Sort deployments by Scheduled Date
//  *
//  * • Display deployment counts grouped by Status
//  *
//  * • Display the number of filtered deployments
//  *
//  * • Highlight the matched search text
//  *
//  * ============================================================================
//  *
//  * Notes
//  *
//  * • You may create additional components if needed.
//  *
//  * • You may extend the custom hook created in Exercise 2.
//  *
//  * • Focus on clean architecture over visual appearance.
//  *
//  * ============================================================================
//  *
//  * Evaluation
//  *
//  * ✓ React
//  * ✓ React Query
//  * ✓ TypeScript
//  * ✓ Component Composition
//  * ✓ Hooks
//  * ✓ State Management
//  * ✓ Code Organization
//  * ✓ Reusability
//  * ✓ Tailwind CSS
//  *
//  * ============================================================================
//  */

// import { useQuery } from "@tanstack/react-query";

// /**
//  * TODO
//  *
//  * Build the Deployment Queue page.
//  *
//  * Expected flow:
//  *
//  * React Query
//  *        ↓
//  * Deployment Data
//  *        ↓
//  * useDeploymentSearch()
//  *        ↓
//  * DeploymentCard[]
//  */

// export default function Example3() {
//  // This is a placeholder component to demonstrate the usage of the useQuery hook.

//   return <div className="container mx-auto p-6">
//     // You can use the useQuery hook to fetch deployments and display them using the DeploymentCard component.
//   </div>;
// }
/**
 * ============================================================================
 * Exercise 3 - Deployment Queue
 * ============================================================================
 */
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import DeploymentCard, {
  type Deployment,
} from "./DeploymentCard";

import { useDeploymentFilters } from "./example2";

import { data } from "@/data/MOCK_DATA";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type StatusFilter =
  | "All"
  | "Pending"
  | "In Progress"
  | "Completed"
  | "Failed";

const fetchDeployments = async (): Promise<Deployment[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return data as Deployment[];
};

export default function Example3() {
  const {
    data: deployments = [],
    isLoading,
    isError,
    error,
  } = useQuery<Deployment[], Error>({
    queryKey: ["deployments"],
    queryFn: fetchDeployments,
  });

 const {
    search,
    setSearch,
    filteredDeployments,
  } = useDeploymentFilters(deployments);

 const [statusFilter, setStatusFilter] =
  useState<StatusFilter>("All");

  const finalDeployments =
    statusFilter === "All"
      ? filteredDeployments
      : filteredDeployments.filter(
          (deployment) =>
            deployment.status === statusFilter
        );

  if (isLoading) {
    return (
      <div className="container mx-auto flex min-h-screen items-center justify-center p-6">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black" />

          <h2 className="text-xl font-semibold">
            Loading deployments...
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Please wait while deployments are being loaded.
          </p>
        </div>
      </div>
    );
  }
  if (isError) {
    return (
      <div className="container mx-auto flex min-h-screen items-center justify-center p-6">
        <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center">
          <h2 className="text-xl font-semibold text-red-700">
            Failed to load deployments
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error?.message ||
              "Something went wrong while fetching deployments."}
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="container mx-auto min-h-screen space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Deployment Queue
        </h1>

        <p className="mt-2 text-muted-foreground">
          Monitor and manage application deployments.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg border bg-card p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Total Deployments
          </p>

          <p className="mt-2 text-3xl font-bold">
            {deployments.length}
          </p>
        </div>

        <div className="rounded-lg border bg-card p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Filtered Deployments
          </p>

          <p className="mt-2 text-3xl font-bold">
            {finalDeployments.length}
          </p>
        </div>
      </div>
      <div className="space-y-2">
        <label
          htmlFor="deployment-search"
          className="text-sm font-medium"
        >
          Search Application
        </label>

        <Input
          id="deployment-search"
          value={search}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            setSearch(event.target.value)
          }
          placeholder="Search by application name..."
        />
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">
            Filter by Status
          </p>

          <Badge variant="secondary">
            {statusFilter}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              "All",
              "Pending",
              "In Progress",
              "Completed",
              "Failed",
            ] as StatusFilter[]
          ).map((status) => (
            <Button
              key={status}
              size="sm"
              variant={
                statusFilter === status
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                setStatusFilter(status)
              }
            >
              {status}
            </Button>
          ))}
        </div>
      </div>
      {finalDeployments.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center">
          <h2 className="text-xl font-semibold">
            No deployments found
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            No deployments match your current search
            or status filter.
          </p>

          <div className="mt-4 flex justify-center gap-2">
            {search && (
              <Button
                variant="outline"
                onClick={() => setSearch("")}
              >
                Clear Search
              </Button>
            )}

            {statusFilter !== "All" && (
              <Button
                variant="outline"
                onClick={() =>
                  setStatusFilter("All")
                }
              >
                Clear Status
              </Button>
            )}
          </div>
        </div>
      ) : (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {finalDeployments.map((deployment) => (
            <DeploymentCard
              key={deployment.id}
              deployment={deployment}
              onAdvance={(deployment) => {
                console.log(
                  "Advance deployment:",
                  deployment.id
                );
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}