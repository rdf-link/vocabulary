import assert from "node:assert";
import { describe, it } from "node:test";

import { DC, DOAP, FOAF, GEO, ONTOLOGY, SCHEMA } from "@rdf-link/vocabulary/other";

describe("Other vocabularies", async () => {
    it("FOAF has 17 terms", () => {
        assert.equal(Object.keys(FOAF).length, 17);
    })

    it("DC has 98 terms", () => {
        assert.equal(Object.keys(DC).length, 98);
    })

    it("DOAP has 56 terms", () => {
        assert.equal(Object.keys(DOAP).length, 56);
    })

    it("GEO has 65 terms", () => {
        assert.equal(Object.keys(GEO).length, 65);
    })

    it("ONTOLOGY has 19 terms", () => {
        assert.equal(Object.keys(ONTOLOGY).length, 19);
    })

    it("SCHEMA has 2928 terms", () => {
        assert.equal(Object.keys(SCHEMA).length, 2928);
    })
})
