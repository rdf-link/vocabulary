import assert from "node:assert";
import { describe, it } from "node:test";

import { BIBO, CC, DC, DOAP, DPROD, FOAF, GEO, ONTOLOGY, RML, SCHEMA, SDMX, SDMX_ATTRIBUTE, SDMX_CODE, SDMX_CONCEPT, SDMX_DIMENSION, SDMX_MEASURE, SDMX_METADATA, SDMX_SUBJECT, SF, SPDX, VANN } from "@rdf-link/vocabulary/other";

describe("Other vocabularies", async () => {
    it("FOAF has 17 terms", () => {
        assert.equal(Object.keys(FOAF).length, 17);
    })

    it("BIBO has 137 terms", () => {
        assert.equal(Object.keys(BIBO).length, 137);
    })

    it("CC has 29 terms", () => {
        assert.equal(Object.keys(CC).length, 29);
    })

    it("DC has 98 terms", () => {
        assert.equal(Object.keys(DC).length, 98);
    })

    it("DOAP has 56 terms", () => {
        assert.equal(Object.keys(DOAP).length, 56);
    })

    it("DPROD has 19 terms", () => {
        assert.equal(Object.keys(DPROD).length, 19);
    })

    it("GEO has 65 terms", () => {
        assert.equal(Object.keys(GEO).length, 65);
    })

    it("ONTOLOGY has 19 terms", () => {
        assert.equal(Object.keys(ONTOLOGY).length, 19);
    })

    it("RML has 136 terms", () => {
        assert.equal(Object.keys(RML).length, 136);
    })

    it("SCHEMA has 2928 terms", () => {
        assert.equal(Object.keys(SCHEMA).length, 2928);
    })

    it("SDMX has 14 terms", () => {
        assert.equal(Object.keys(SDMX).length, 14);
    })

    it("SDMX_ATTRIBUTE has 125 terms", () => {
        assert.equal(Object.keys(SDMX_ATTRIBUTE).length, 125);
    })

    it("SDMX_CODE has 84 terms", () => {
        assert.equal(Object.keys(SDMX_CODE).length, 84);
    })

    it("SDMX_CONCEPT has 136 terms", () => {
        assert.equal(Object.keys(SDMX_CONCEPT).length, 136);
    })

    it("SDMX_DIMENSION has 10 terms", () => {
        assert.equal(Object.keys(SDMX_DIMENSION).length, 10);
    })

    it("SDMX_MEASURE has 7 terms", () => {
        assert.equal(Object.keys(SDMX_MEASURE).length, 7);
    })

    it("SDMX_METADATA has 136 terms", () => {
        assert.equal(Object.keys(SDMX_METADATA).length, 136);
    })

    it("SDMX_SUBJECT has 42 terms", () => {
        assert.equal(Object.keys(SDMX_SUBJECT).length, 42);
    })

    it("SF has 20 terms", () => {
        assert.equal(Object.keys(SF).length, 20);
    })

    it("SPDX has 215 terms", () => {
        assert.equal(Object.keys(SPDX).length, 215);
    })

    it("VANN has 6 terms", () => {
        assert.equal(Object.keys(VANN).length, 6);
    })
})
