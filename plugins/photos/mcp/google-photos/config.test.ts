import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { readConfig } from "./config.ts"

const HOME = "/Users/ana"

describe("readConfig", () => {
  it("uses a folder inside Pictures when none is set", () => {
    assert.equal(readConfig({}, HOME).folder, "/Users/ana/Pictures/google-photos")
  })

  it("expands the home folder", () => {
    assert.equal(readConfig({ GOOGLE_PHOTOS_FOLDER: "~/Fotos/loja" }, HOME).folder, "/Users/ana/Fotos/loja")
  })

  it("reads the client id", () => {
    assert.equal(readConfig({ GOOGLE_PHOTOS_CLIENT_ID: " abc.apps.googleusercontent.com " }, HOME).clientId, "abc.apps.googleusercontent.com")
  })

  for (const folder of ["fotos", "/", "~", "/Users/ana", "/Users", "~/.ssh", "~/Fotos/../.ssh", "/Users/ana/.config/fotos", "/users/ANA"]) {
    it(`refuses the folder ${folder}`, () => {
      assert.throws(() => readConfig({ GOOGLE_PHOTOS_FOLDER: folder }, HOME), /GOOGLE_PHOTOS_FOLDER/)
    })
  }
})
