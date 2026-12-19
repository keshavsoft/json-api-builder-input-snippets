import test from "node:test";
import assert from "node:assert/strict";
import v1 from "../../src/v1/index.js";

const entries = [
    ["app", "import", "ImportDeclaration"],
    ["app", "mount", "ExpressionStatement"],
    ["routes", "import", "ImportDeclaration"],
    ["routes", "mount", "ExpressionStatement"],
    ["endPoints", "import", "ImportDeclaration"],
    ["endPoints", "mount", "ExpressionStatement"]
];

test("v1 exposes every snippet with expected ESTree node type", () => {
    assert.equal(v1.version, "v1");

    for (const [group, kind, expectedType] of entries) {
        const node = v1.snippets[group]?.[kind];
        assert.equal(
            node?.type,
            expectedType,
            `${group}.${kind} should be ${expectedType}`
        );
    }
});
