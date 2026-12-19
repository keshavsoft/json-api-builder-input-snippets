import test from "node:test";
import assert from "node:assert/strict";
import v2 from "../../src/v2/index.js";

const cases = [
    ["app", "sendInput", "app", true],
    ["app", "simple", "app", false],
    ["routes", "sendInput", "routes", true],
    ["routes", "simple", "hono", false],
    ["endPoints", "sendInput", "routes", true]
];

test("v2 exposes sendInput and simple flavors with exact mount targets", () => {
    assert.equal(v2.version, "v2");

    for (const [group, flavor, expectedObject, expectsCall] of cases) {
        const pair = v2.snippets[group]?.[flavor];
        assert.equal(pair?.import?.type, "ImportDeclaration", `${group}.${flavor}.import`);
        assert.equal(pair?.mount?.type, "ExpressionStatement", `${group}.${flavor}.mount`);
        assert.equal(
            pair.mount.expression.callee.object.name,
            expectedObject,
            `${group}.${flavor}.mount callee object`
        );
        assert.equal(
            pair.mount.expression.arguments[1].type,
            expectsCall ? "CallExpression" : "Identifier",
            `${group}.${flavor}.mount second arg`
        );
    }
});
