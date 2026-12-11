import assert from "node:assert";
import { describe, it } from "node:test";

import { isNone, isSome, none, type Option, some } from "../src/option.js";

describe("Option", () => {
  describe("some", () => {
    const v = some(123);

    it("is some", () => assert(isSome(v)));
    it("is not none", () => assert(!isNone(v)));
    it("has value", () => assert.deepStrictEqual(v.value, 123));
  });

  describe("none", () => {
    const v = none();

    it("is none", () => assert(isNone(v)));
    it("is not some", () => assert(!isSome(v)));
    it("does not have a value", () => {
      // @ts-expect-error None does not have a .value
      assert.deepStrictEqual(undefined, v.value);
    });
  });

  describe("type predicates for Option", () => {
    // This code is never actually run, we simply verify that it compiles
    const _fn = (e: Option<string>) => {
      // @ts-expect-error Either does not have a .value
      it("does not have a left", e.value);

      describe("isSome (static)", () => {
        if (isSome(e)) {
          const _v = e.value;
        } else {
          // @ts-expect-error None has no .value
          const _v = e.value;
        }
      });

      describe("isNone (static)", () => {
        if (isNone(e)) {
          // @ts-expect-error None has no .value
          const _v = e.value;
        } else {
          const _v = e.value;
        }
      });
    };
  });
});
