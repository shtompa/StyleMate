import "@testing-library/jest-dom/vitest";
import { afterAll, afterEach, beforeAll, expect } from "vitest";
import { cleanup } from "@testing-library/react";
import * as matchers from "vitest-axe/matchers";
import { server } from "./mocks/server";
import { resetMockStores } from "./mocks/handlers";

expect.extend(matchers);

beforeAll(() => server.listen({ onUnhandledFrame: "bypass" }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetMockStores();
});
afterAll(() => server.close());
