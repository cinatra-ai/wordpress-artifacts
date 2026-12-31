# WordPress Artifacts

The WordPress artifact pack for Cinatra. It adds one artifact type to your library: a WordPress post. The post stays in WordPress, and the library keeps its address, id, connector, title and excerpt.

Install this pack via the Cinatra marketplace and connect a WordPress site with the WordPress MCP connector. An agent saves the row in one of its steps; the connector itself saves none. The type is `@cinatra-ai/wordpress-artifacts:post`, and this pack's manifest declares it. Every pull request runs the shared extension conformance check (the `extension-conformance-gate` workflow); confirm it passes before submitting to the marketplace.

Blog content written in Cinatra is a different thing and stays a `blog-post-artifact`, the draft that your blog pipeline publishes.

## Works with

- WordPress MCP connector (reads the post on the connected site)

## Capabilities

- Keep a WordPress post in your library without copying its body into Cinatra
- Open the post in WordPress from its library row
