import { describe, expect, it } from "@jest/globals";
import { helloWorld } from "../src/utils/hello.js";

describe("helloWorld", () => {
  it("DEVE RETORNAR A SAUDAÇÃO", () => {
    expect(helloWorld()).toBe("hello, app-casa");
  });
});
