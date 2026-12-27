import { describe, expect, it } from "vitest";
import { alarmsPath } from "./alarm-routes";

describe("alarm-routes", () => {
  it("builds the alarms page path", () => {
    expect(alarmsPath()).toBe("/alarms");
  });
});
