import assert from "node:assert/strict";
import test from "node:test";
import { createRequestHandler } from "react-router";
import * as build from "../build/server/index.js";

test("the home page renders the Auth0 loading state on the server", async () => {
  const handleRequest = createRequestHandler(build, "production");
  const response = await handleRequest(new Request("http://localhost/"));
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /Loading\.\.\./);
});
