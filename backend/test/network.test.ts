import { describe, expect, it } from "vitest";
import { isIP } from "../src/utils/network";

describe("isIP", () => {
  it("detects v4, v6 and hostnames", () => {
    expect(isIP("10.0.0.1")).toBe(4);
    expect(isIP("256.1.1.1")).toBe(0);
    expect(isIP("::1")).toBe(6);
    expect(isIP("fe80::1")).toBe(6);
    expect(isIP("example.com")).toBe(0);
  });
});
