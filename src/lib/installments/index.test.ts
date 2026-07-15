import { describe, expect, it } from "vitest";
import { bestPlan, planFor, planLabel, shortPlanLabel } from "./index";

describe("installments", () => {
  it("picks 3 cuotas for small prices", () => {
    const plan = bestPlan({ amount: 12000, currency: "ARS" });
    expect(plan.count).toBe(3);
  });

  it("picks 6 cuotas for mid prices", () => {
    const plan = bestPlan({ amount: 60000, currency: "ARS" });
    expect(plan.count).toBe(6);
  });

  it("picks 12 cuotas for big-ticket items", () => {
    const plan = bestPlan({ amount: 300000, currency: "ARS" });
    expect(plan.count).toBe(12);
  });

  it("splits the price evenly", () => {
    const plan = planFor({ amount: 30000, currency: "ARS" }, 3, true);
    expect(plan.perInstallment).toBe(10000);
  });

  it("rounds the per-installment amount to a whole peso", () => {
    const plan = planFor({ amount: 10000, currency: "ARS" }, 3, true);
    expect(plan.perInstallment).toBe(3333);
  });

  it("formats a full label for an interest-free plan", () => {
    const label = planLabel({ amount: 30000, currency: "ARS" }, 3, true);
    expect(label).toMatch(/3 cuotas sin interés/);
    expect(label).toMatch(/10\.000/);
  });

  it("formats a label for a plan with interest", () => {
    const label = planLabel({ amount: 30000, currency: "ARS" }, 3, false);
    expect(label).not.toMatch(/sin interés/);
    expect(label).toMatch(/3 cuotas de/);
  });

  it("compact short label uses the best plan", () => {
    const label = shortPlanLabel({ amount: 30000, currency: "ARS" }, "ARS");
    expect(label).toMatch(/3x \$/);
  });
});
