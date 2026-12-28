import assert from "node:assert";
import { describe, it } from "node:test";

import { FILE, ONTOLOGY, PAGE, RESOURCE, SITE, VALIDATION } from "@rdf-link/vocabulary/link";

describe("RDF Link vocabularies", async () => {
    it("FILE has 24 terms", () => {
        assert.equal(Object.keys(FILE).length, 23);
    })

    it("ONTOLOGY has 29 terms", () => {
        assert.equal(Object.keys(ONTOLOGY).length, 29);
    })

    it("PAGE has 48 terms", () => {
        assert.equal(Object.keys(PAGE).length, 48);
    })

    it("RESOURCE has 31 terms", () => {
        assert.equal(Object.keys(RESOURCE).length, 31);
    })

    it("SITE has 23 terms", () => {
        assert.equal(Object.keys(SITE).length, 23);
    })

    it("VALIDATION has 8 terms", () => {
        assert.equal(Object.keys(VALIDATION).length, 8);
    })
})
