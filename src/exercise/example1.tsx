

// /**
//  * ============================================================================
//  * Exercise 1 - Deployment Card
//  * ============================================================================
//  *
//  * Scenario
//  * --------
//  *
//  * Your team is building an internal Deployment Queue application used by
//  * Release Engineers to monitor application deployments.
//  *
//  * A mock API response has been provided in src/data/MOCK_DATA.ts.
//  *
//  * In this exercise, your task is to build a reusable DeploymentCard component.
//  *
//  * ============================================================================
//  *
//  * ## Requirements

// ### 1. Component Setup

// - Create a `DeploymentCard` component.
// - Keep the provided imports unchanged.
// - Use React with TypeScript.
// - Use the existing Shadcn UI components:
//   - Card
//   - Badge
//   - Button
//   - Separator

// ---
// ### 2. Deployment Interface

// Create the `Deployment` interface with the mockdata properties:
// make sure 
// environment: "Production" | "QA" | "Development" | "Staging";
// status: "Pending" | "In Progress" | "Completed";
// priority: "Low" | "Medium" | "High" | "Critical";



//  * ============================================================================
//  *
//  * UI Requirements
//  *
//  * • Use the provided shadcn/ui components where appropriate.
//  *
//  * • Environment and Status should be displayed using badges.
//  *
//  * • Display a "advance to [next status]" button at the bottom of the card.
//  *
//  * • Use appropriate spacing and visual hierarchy.
//  *
//  * • The component should remain responsive.
//  *
//  * ============================================================================
//  *
//  * Technical Expectations
//  *
//  * • Use TypeScript.
//  *
//  * • Define appropriate interfaces/types.
//  *
//  * • Keep the component reusable.
//  *
//  * • Do not hardcode values.
//  *
//  * • Avoid unnecessary duplication.
//  *
//  * • Write clean, maintainable code.
//  *
//  * ============================================================================
//  *
//  * Evaluation
//  *
//  * We will evaluate:
//  *
//  * ✓ React Fundamentals
//  * ✓ Component Composition
//  * ✓ TypeScript
//  * ✓ Code Organization
//  * ✓ Reusability
//  * ✓ Tailwind CSS
//  *
//  * ============================================================================
//  *
//  * Note
//  *
//  * This exercise focuses only on the DeploymentCard component.
//  *
//  * Additional requirements will be introduced in later exercises.
//  *
//  * ============================================================================
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export interface Deployment {
  id: string;
  application: string;
  version: string;
  environment: "Production" | "QA" | "Development" | "Staging";
  status: "Pending" | "In Progress" | "Completed";
  requestedBy: string;
  requestedAt: string;
  scheduledAt: string;
  region: string;
  priority: "Low" | "Medium" | "High" | "Critical";
}

interface DeploymentCardProps {
  deployment: Deployment;
  onAdvance?: (deployment: Deployment) => void;
}

const getNextStatus = (
  status: Deployment["status"]
): Deployment["status"] | null => {
  const statusMap: Record<
    Deployment["status"],
    Deployment["status"] | null
  > = {
    Pending: "In Progress",
    "In Progress": "Completed",
    Completed: null,
  };

  return statusMap[status];
};

const DeploymentCard = ({
  deployment,
  onAdvance,
}: DeploymentCardProps) => {
  const nextStatus = getNextStatus(deployment.status);

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <CardTitle className="text-lg">
              {deployment.application}
            </CardTitle>

            <CardDescription className="mt-1">
              {deployment.id} • {deployment.version}
            </CardDescription>
          </div>

          <Badge variant="outline">
            {deployment.environment}
          </Badge>
        </div>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-5 pt-5">
        <div className="flex flex-wrap gap-2">
          <Badge>
            {deployment.status}
          </Badge>

          <Badge variant="secondary">
            Priority: {deployment.priority}
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">
              Requested By
            </p>

            <p className="font-medium">
              {deployment.requestedBy}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Region
            </p>

            <p className="font-medium">
              {deployment.region}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Requested At
            </p>

            <p className="font-medium">
              {new Date(
                deployment.requestedAt
              ).toLocaleString()}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Scheduled At
            </p>

            <p className="font-medium">
              {new Date(
                deployment.scheduledAt
              ).toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>

      <Separator />

      <CardFooter className="pt-5">
        {nextStatus ? (
          <Button
            className="w-full"
            onClick={() => onAdvance?.(deployment)}
          >
            Advance to {nextStatus}
          </Button>
        ) : (
          <Button
            className="w-full"
            disabled
          >
            Deployment Completed
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default DeploymentCard;