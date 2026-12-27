import { describe, expect, it } from "vitest";
import { alarmsLearningPath, alarmsPath } from "./alarm-routes";

describe("alarm-routes", () => {
  it("builds the alarms page path", () => {
    expect(alarmsPath()).toBe("/alarms");
  });

  it("builds the learning report path", () => {
    expect(alarmsLearningPath()).toBe("/alarms/learning");
  });
});
