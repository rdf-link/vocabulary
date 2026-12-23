import assert from "node:assert";
import { describe, it } from "node:test";

import { ONTOLOGY, PAGE, SITE } from "@rdf-link/vocabulary/link";

describe("RDF Link vocabularies", async () => {
    it("ONTOLOGY has 29 terms", () => {
        assert.equal(Object.keys(ONTOLOGY).length, 29);
    })

    it("PAGE has 49 terms", () => {
        assert.equal(Object.keys(PAGE).length, 49);
    })

    it("SITE has 23 terms", () => {
        assert.equal(Object.keys(SITE).length, 23);
    })
})
