import { describe, expect, it } from "vitest";
import { questions } from "@/app/data/questions";
import { typeMetas } from "@/lib/question-utils";

describe("expanded question bank", () => {
  it("keeps every question fully typed and clearly marked by origin", () => {
    expect(questions.length).toBeGreaterThanOrEqual(120);
    expect(
      questions.every(
        (question) =>
          (question.origin === "verified_recall" || question.origin === "simulated") &&
          question.referenceAnswer &&
          question.referenceAnswer.length >= 120 &&
          (question.origin === "verified_recall"
            ? Boolean(question.sourceUrl && question.sourceName)
            : /模拟题风格/.test(question.content))
      )
    ).toBe(true);
  });

  it("only keeps simulated questions when they are explicitly labeled", () => {
    expect(
      questions
        .filter((question) => question.origin === "simulated")
        .every((question) => /模拟题风格/.test(question.content))
    ).toBe(true);
  });

  it("keeps every question aligned with the configured type metadata", () => {
    const namesByType = new Map(typeMetas.map((type) => [type.slug, type.name]));

    expect(
      questions.every((question) => namesByType.get(question.type) === question.typeName)
    ).toBe(true);
  });

  it("uses stable unique ids for every question detail route", () => {
    const ids = questions.map((question) => question.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps the bank balanced across all six interview question types", () => {
    const types = new Set(questions.map((question) => question.type));

    expect(types).toEqual(new Set(typeMetas.map((type) => type.slug)));
  });

  it("includes the latest public batch in the aggregated question list", () => {
    expect(questions.some((question) => question.id === "real-2025-haiguan-017")).toBe(true);
    expect(questions.some((question) => question.id === "sim-2026-policy-040")).toBe(true);
  });
});
