// // // import DeploymentCard from "./exercise/example1";

// // // const App = () => {
// // // //   return <h1 className="flex justify-center items-center h-screen text-3xl font-bold">
// // // //  Please go to the exercise folder and open the example1.tsx file to complete the exercise.
// // // //   </h1>;
// // // return(
// // //   <>
// // //   <DeploymentCard deployment={deploymentData} />
// // //   </>
// // // )
// // // };

// // // export default App;


// // import DeploymentCard from "./exercise/example1";
// // import { data } from "./data/MOCK_DATA";

// // function App() {
// //   return (
// //     <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 lg:grid-cols-3">
// //       {data.map((deployment) => (
// //         <DeploymentCard
// //           key={deployment.id}
// //           deployment={deployment}
// //           onAdvance={(deployment) => {
// //             console.log("Advance:", deployment.id);
// //           }}
// //         />
// //       ))}
// //     </div>
// //   );
// // }

// // export default App;

// import { useDeploymentFilters } from "./exercise/example2";
// import { data } from "./data/MOCK_DATA";

// function App() {
//   const {
//     search,
//     setSearch,
//     filteredDeployments,
//   } = useDeploymentFilters(data);

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="mx-auto max-w-7xl">

//         {/* Header */}
//         <h1 className="mb-2 text-3xl font-bold">
//           Deployment Queue
//         </h1>

//         <p className="mb-6 text-gray-600">
//           Search and filter deployments by application name
//         </p>

//         {/* Search Box */}
//         <input
//           type="text"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Search application..."
//           className="mb-6 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
//         />

//         {/* Result Count */}
//         <p className="mb-5 text-sm text-gray-600">
//           Showing{" "}
//           <span className="font-semibold text-black">
//             {filteredDeployments.length}
//           </span>{" "}
//           of{" "}
//           <span className="font-semibold text-black">
//             {data.length}
//           </span>{" "}
//           deployments
//         </p>

//         {/* Deployment Cards */}
//         {filteredDeployments.length > 0 ? (
//           <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

//             {filteredDeployments.map((deployment) => (
//               <div
//                 key={deployment.id}
//                 className="rounded-xl border border-gray-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
//               >
//                 {/* Application */}
//                 <div className="mb-4">
//                   <h2 className="text-xl font-bold text-gray-900">
//                     {deployment.application}
//                   </h2>

//                   <p className="mt-1 text-sm text-gray-500">
//                     {deployment.id}
//                   </p>
//                 </div>

//                 {/* Deployment Details */}
//                 <div className="space-y-3">

//                   <div className="flex justify-between">
//                     <span className="text-gray-500">
//                       Version
//                     </span>

//                     <span className="font-medium">
//                       {deployment.version}
//                     </span>
//                   </div>

//                   <div className="flex justify-between">
//                     <span className="text-gray-500">
//                       Environment
//                     </span>

//                     <span className="font-medium">
//                       {deployment.environment}
//                     </span>
//                   </div>

//                   <div className="flex justify-between">
//                     <span className="text-gray-500">
//                       Status
//                     </span>

//                     <span className="font-medium">
//                       {deployment.status}
//                     </span>
//                   </div>

//                   <div className="flex justify-between">
//                     <span className="text-gray-500">
//                       Priority
//                     </span>

//                     <span className="font-medium">
//                       {deployment.priority}
//                     </span>
//                   </div>

//                   <div className="flex justify-between">
//                     <span className="text-gray-500">
//                       Region
//                     </span>

//                     <span className="font-medium">
//                       {deployment.region}
//                     </span>
//                   </div>

//                   <div className="flex justify-between">
//                     <span className="text-gray-500">
//                       Requested By
//                     </span>

//                     <span className="font-medium">
//                       {deployment.requestedBy}
//                     </span>
//                   </div>

//                 </div>
//               </div>
//             ))}

//           </div>
//         ) : (
//           /* Empty State */
//           <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
//             <h2 className="text-xl font-semibold">
//               No deployments found
//             </h2>

//             <p className="mt-2 text-gray-500">
//               Try searching with a different application name.
//             </p>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import DeploymentCard, {
  type Deployment,
} from "./exercise/DeploymentCard";
import { useDeploymentFilters } from "./exercise/example2";
import { data } from "./data/MOCK_DATA";

type StatusFilter =
  | "All"
  | "Pending"
  | "In Progress"
  | "Completed"
  | "Failed";

// Mock API function
const fetchDeployments = async (): Promise<Deployment[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return data as Deployment[];
};

function App() {
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("All");

  // React Query
  const {
    data: deployments = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["deployments"],
    queryFn: fetchDeployments,
  });

  // Exercise 2 - Search
  const {
    search,
    setSearch,
    filteredDeployments,
  } = useDeploymentFilters(deployments);

  // Status filter
  const finalDeployments =
    statusFilter === "All"
      ? filteredDeployments
      : filteredDeployments.filter(
          (deployment) =>
            deployment.status === statusFilter
        );

  // Loading
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-black" />

          <h2 className="text-xl font-semibold">
            Loading deployments...
          </h2>
        </div>
      </div>
    );
  }

  // Error
  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center">
          <h2 className="text-xl font-semibold text-red-700">
            Failed to load deployments
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error instanceof Error
              ? error.message
              : "Something went wrong"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">
            Deployment Queue
          </h1>

          <p className="mt-2 text-gray-600">
            Monitor and manage application deployments
          </p>
        </div>

        {/* Summary */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">

          {/* Total */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Deployments
            </p>

            <p className="mt-2 text-3xl font-bold">
              {deployments.length}
            </p>
          </div>

          {/* Filtered */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Filtered Deployments
            </p>

            <p className="mt-2 text-3xl font-bold">
              {finalDeployments.length}
            </p>
          </div>

        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search application name..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Status Filter */}
        <div className="mb-6">
          <p className="mb-3 text-sm font-semibold">
            Filter by Status
          </p>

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
              <button
                key={status}
                onClick={() =>
                  setStatusFilter(status)
                }
                className={`rounded-lg px-4 py-2 text-sm font-medium ${
                  statusFilter === status
                    ? "bg-black text-white"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {status}
              </button>
            ))}

          </div>
        </div>

        {/* Result Count */}
        <div className="mb-5">
          <p className="text-sm text-gray-600">
            Showing{" "}
            <span className="font-semibold text-black">
              {finalDeployments.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-black">
              {deployments.length}
            </span>{" "}
            deployments
          </p>
        </div>

        {/* Deployment Cards */}
        {finalDeployments.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

            {finalDeployments.map((deployment) => (
              <DeploymentCard
                key={deployment.id}
                deployment={deployment}
                onAdvance={(deployment) => {
                  console.log(
                    "Advance:",
                    deployment.id
                  );
                }}
              />
            ))}

          </div>
        ) : (

          /* Empty State */
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">

            <h2 className="text-xl font-semibold">
              No deployments found
            </h2>

            <p className="mt-2 text-gray-500">
              No deployments match your search or
              status filter.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
              }}
              className="mt-5 rounded-lg bg-black px-5 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              Clear Filters
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

export default App;