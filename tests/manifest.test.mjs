import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const pkg = JSON.parse(read("package.json"));
const { artifact } = pkg.cinatra;
const [claim] = artifact.objectTypes;

test("claims only the WordPress post pointer in this package's namespace", () => {
  assert.equal(artifact.objectTypes.length, 1);
  assert.equal(claim.type, "@cinatra-ai/wordpress-artifacts:post-pointer");
  assert.equal(claim.type, `${pkg.name}:post-pointer`);
  assert.equal(claim.claim, "dedicated");
});

test("omits the retired type id from the manifest, source and README", () => {
  for (const path of ["package.json", "src/index.ts", "README.md"]) {
    assert.doesNotMatch(read(path), /@cinatra-ai\/wordpress:post(?![A-Za-z0-9_-])/, path);
  }
});

test("keeps the post pointer dispositions", () => {
  assert.deepEqual(claim.dispositions, {
    projection: "artifact-safe",
    pinnable: false,
    snapshotPolicy: "metadata",
    sensitivity: "normal",
    mutability: "external",
  });
});

test("keeps the post pointer row schema", () => {
  const string = { type: "string" };
  const nonempty = { type: "string", minLength: 1 };
  assert.deepEqual(claim.schema, {
    type: "object",
    properties: {
      artifactType: { type: "string", const: "connector-ref" },
      originKind: { type: "string", const: "external_link" },
      mime: nonempty,
      title: string,
      excerpt: string,
      connectorRef: {
        type: "object",
        properties: {
          url: nonempty,
          connectorId: nonempty,
          externalId: nonempty,
          resolver: nonempty,
          resolvedMimeType: nonempty,
          state: { type: "string", enum: ["linked", "stale", "dangling"] },
          lastVerifiedAt: nonempty,
          remoteVersion: nonempty,
          title: string,
          excerpt: string,
        },
        required: ["url", "connectorId", "externalId", "state"],
        additionalProperties: false,
      },
    },
    required: ["artifactType", "originKind", "mime", "connectorRef"],
    additionalProperties: true,
  });
});

test("accepts only HTML connector references and has no renderer or extension dependencies", () => {
  assert.equal(pkg.cinatra.kind, "artifact");
  assert.equal(artifact.ui, undefined);
  assert.deepEqual(pkg.cinatra.dependencies, []);
  assert.deepEqual(artifact.accepts, { connectorRef: { resolvedMimeTypes: ["text/html"] } });
  assert.match(read("src/index.ts"), /accepts:\s*\{\s*connectorRef:\s*\{\s*resolvedMimeTypes:\s*\["text\/html"\],?\s*\},?\s*\}/);
});
