import assert from "node:assert";
import { describe, it } from "node:test";

import { ONTOLOGY, PAGE, SITE } from "@rdf-link/vocabulary/link";

describe("RDF Link vocabularies", async () => {
    it("ONTOLOGY has 29 terms", () => {
        assert.equal(Object.keys(ONTOLOGY).length, 29);
    })

    it("PAGE has 52 terms", () => {
        assert.equal(Object.keys(PAGE).length, 52);
    })

    it("SITE has 26 terms", () => {
        assert.equal(Object.keys(SITE).length, 26);
    })
})
