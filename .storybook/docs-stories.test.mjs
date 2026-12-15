/**
 * Guard custom docs pages against legacy inline stories after CSF 4 migration.
 * Run with: node --test .storybook\docs-stories.test.mjs
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { parse } from "@babel/parser";
import traverse from "@babel/traverse";

const storiesRoot = fileURLToPath(new URL("../stories/", import.meta.url));
const storyFiles = readdirSync(storiesRoot, { recursive: true }).filter(
  (file) => /\.stories\.[jt]sx?$/.test(file),
);

for (const file of storyFiles) {
  const source = readFileSync(path.join(storiesRoot, file), "utf8");
  if (!source.includes("preview.meta(")) continue;

  test(`${file}: docs canvases reference exported CSF 4 stories`, () => {
    const ast = parse(source, { sourceType: "module", plugins: ["jsx"] });
    const exportedStories = new Set();
    const references = [];

    traverse(ast, {
      ExportNamedDeclaration({ node }) {
        for (const declaration of node.declaration?.declarations || []) {
          const initializer = declaration.init;
          if (
            initializer?.type === "CallExpression" &&
            initializer.callee.type === "MemberExpression" &&
            initializer.callee.object.name === "meta" &&
            initializer.callee.property.name === "story"
          ) {
            exportedStories.add(declaration.id.name);
          }
        }
      },
      JSXOpeningElement({ node }) {
        assert.notEqual(
          node.name.name,
          "Story",
          "Replace inline <Story> with <Canvas of={ExportedStory} />",
        );
        if (node.name.name !== "Canvas") return;

        assert.ok(
          node.selfClosing,
          "Canvas must reference a story, not receive legacy children",
        );
        const of = node.attributes.find(
          (attribute) => attribute.name?.name === "of",
        );
        if (!of) return; // A bare Canvas renders the primary story.
        const reference = of.value?.expression;
        if (
          reference?.type === "MemberExpression" &&
          reference.property.name === "input"
        ) {
          references.push(reference.object.name);
        } else {
          assert.equal(
            reference?.type,
            "Identifier",
            "Canvas must reference an exported story",
          );
          references.push(reference.name);
        }
      },
    });

    for (const reference of references) {
      assert.ok(
        exportedStories.has(reference),
        `Canvas references missing story: ${reference}`,
      );
    }
  });
}
