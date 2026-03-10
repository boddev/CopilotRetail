/**
 * Churn prediction scoring engine.
 *
 * Analyses customer behaviour signals to produce a churn risk score
 * and suggested retention actions.
 */

import { Customer } from "@copilot-retail/shared-types";
import { CHURN_SCORE_THRESHOLD } from "../config";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Individual signal contributing to the churn score. */
export interface ChurnSignal {
  name: string;
  weight: number;
  value: number;
  description: string;
}

/** Suggested action to retain a customer identified as at-risk. */
export interface RetentionAction {
  actionType:
    | "personalised-offer"
    | "loyalty-bonus"
    | "win-back-email"
    | "vip-invitation"
    | "manager-outreach";
  description: string;
  estimatedImpact: number; // 0-1 probability of retention
  priority: "high" | "medium" | "low";
}

/** Full churn prediction result for a single customer. */
export interface ChurnPrediction {
  customerId: string;
  churnScore: number; // 0 (no risk) to 1 (certain churn)
  riskLevel: "critical" | "high" | "medium" | "low";
  signals: ChurnSignal[];
  suggestedActions: RetentionAction[];
  predictedAt: string;
}

/** Batch churn analysis result. */
export interface ChurnAnalysisResult {
  totalCustomers: number;
  atRiskCount: number;
  averageChurnScore: number;
  predictions: ChurnPrediction[];
  analysedAt: string;
}

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

/**
 * Predict churn risk for a single customer.
 *
 * TODO: Replace with a real ML model (e.g., Azure ML endpoint or
 * a scikit-learn model served via ONNX runtime).
 */
export async function predictChurn(
  customer: Customer,
): Promise<ChurnPrediction> {
  const signals = computeChurnSignals(customer);
  const churnScore = aggregateSignals(signals);
  const riskLevel = scoreToRiskLevel(churnScore);
  const suggestedActions = generateRetentionActions(riskLevel, customer);

  return {
    customerId: customer.customerId,
    churnScore,
    riskLevel,
    signals,
    suggestedActions,
    predictedAt: new Date().toISOString(),
  };
}

/**
 * Run batch churn prediction across a list of customers.
 */
export async function predictChurnBatch(
  customers: Customer[],
): Promise<ChurnAnalysisResult> {
  const predictions = await Promise.all(customers.map(predictChurn));
  const atRisk = predictions.filter((p) => p.churnScore >= CHURN_SCORE_THRESHOLD);
  const avgScore =
    predictions.length > 0
      ? predictions.reduce((sum, p) => sum + p.churnScore, 0) / predictions.length
      : 0;

  return {
    totalCustomers: customers.length,
    atRiskCount: atRisk.length,
    averageChurnScore: Math.round(avgScore * 100) / 100,
    predictions,
    analysedAt: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------
// Internal helpers (stub implementations)
// ---------------------------------------------------------------------------

/**
 * Compute individual churn signals from customer data.
 * TODO: Replace with feature engineering pipeline.
 */
function computeChurnSignals(customer: Customer): ChurnSignal[] {
  const daysSinceLastPurchase = customer.lastPurchaseDate
    ? Math.floor(
        (Date.now() - new Date(customer.lastPurchaseDate).getTime()) /
          (1000 * 60 * 60 * 24),
      )
    : 999;

  return [
    {
      name: "recency",
      weight: 0.35,
      value: Math.min(daysSinceLastPurchase / 365, 1),
      description: `${daysSinceLastPurchase} days since last purchase`,
    },
    {
      name: "frequency",
      weight: 0.25,
      value: customer.totalOrders > 10 ? 0 : 1 - customer.totalOrders / 10,
      description: `${customer.totalOrders} total orders`,
    },
    {
      name: "monetary",
      weight: 0.2,
      value: customer.lifetimeValue > 5000 ? 0 : 1 - customer.lifetimeValue / 5000,
      description: `$${customer.lifetimeValue} lifetime value`,
    },
    {
      name: "engagement",
      weight: 0.2,
      value: customer.optInEmail || customer.optInSms ? 0.2 : 0.8,
      description: customer.optInEmail
        ? "Opted in to communications"
        : "Not opted in to communications",
    },
  ];
}

function aggregateSignals(signals: ChurnSignal[]): number {
  const weighted = signals.reduce(
    (sum, s) => sum + s.weight * s.value,
    0,
  );
  return Math.round(weighted * 100) / 100;
}

function scoreToRiskLevel(
  score: number,
): ChurnPrediction["riskLevel"] {
  if (score >= 0.8) return "critical";
  if (score >= 0.6) return "high";
  if (score >= 0.4) return "medium";
  return "low";
}

function generateRetentionActions(
  riskLevel: ChurnPrediction["riskLevel"],
  _customer: Customer,
): RetentionAction[] {
  // TODO: Personalise based on customer segment and purchase history
  const actions: RetentionAction[] = [];

  if (riskLevel === "critical" || riskLevel === "high") {
    actions.push({
      actionType: "personalised-offer",
      description: "Send a personalised discount offer based on past purchases",
      estimatedImpact: 0.35,
      priority: "high",
    });
    actions.push({
      actionType: "manager-outreach",
      description: "Schedule a personal outreach call from a store manager",
      estimatedImpact: 0.25,
      priority: "high",
    });
  }

  if (riskLevel === "medium") {
    actions.push({
      actionType: "loyalty-bonus",
      description: "Award bonus loyalty points to re-engage the customer",
      estimatedImpact: 0.2,
      priority: "medium",
    });
  }

  actions.push({
    actionType: "win-back-email",
    description: "Add to the automated win-back email sequence",
    estimatedImpact: 0.15,
    priority: "low",
  });

  return actions;
}
