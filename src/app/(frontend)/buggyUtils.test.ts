import assert from "node:assert/strict"
import test from "node:test"

import { getUppercaseNickname } from "./buggyUtils.ts"

test("returns undefined when the profile is missing", () => {
  assert.equal(getUppercaseNickname(), undefined)
})

test("returns undefined when the nickname is missing", () => {
  assert.equal(getUppercaseNickname({}), undefined)
})

test("preserves an empty nickname", () => {
  assert.equal(getUppercaseNickname({ nickname: "" }), "")
})

test("uppercases an existing nickname", () => {
  assert.equal(getUppercaseNickname({ nickname: "layer caker" }), "LAYER CAKER")
})
