import type { SemanticArtifactManifest } from "@cinatra-ai/sdk-extensions";

// The host's bridge registers @cinatra-ai/wordpress-artifacts:post-pointer
// from this pack's claim in package.json. The host has no separate registrar.
// An agent's step saves the pointer. The connector writes no pointers.
export const wordpressArtifactsManifest: SemanticArtifactManifest = {
  accepts: {
    connectorRef: {
      resolvedMimeTypes: ["text/html"],
    },
  },
};
