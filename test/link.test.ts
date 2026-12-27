import assert from "node:assert";
import { describe, it } from "node:test";

import { FILE, ONTOLOGY, PAGE, SITE } from "@rdf-link/vocabulary/link";

describe("RDF Link vocabularies", async () => {
    it("FILE has 24 terms", () => {
        assert.equal(Object.keys(FILE).length, 24);
    })

    it("ONTOLOGY has 29 terms", () => {
        assert.equal(Object.keys(ONTOLOGY).length, 29);
    })

    it("PAGE has 63 terms", () => {
        assert.equal(Object.keys(PAGE).length, 63);
    })

    it("SITE has 27 terms", () => {
        assert.equal(Object.keys(SITE).length, 27);
    })
})
