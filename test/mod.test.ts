import assert from "node:assert";
import { describe, it } from "node:test";

import { NS, RDF, RDFS, OWL, XSD, FOAF, SKOS, SKOSXL, VCARD, VOID, VS, ACL, ACP, ADMS, AS, BSL, CRED, CSVW, DCAT, DID, DQV, EARL, BIBO, CC, DC, DCMITYPE, DOAP, DPROD, GEO, FILE, ONTOLOGY, PAGE, RESOURCE, SITE, VALIDATION, RML, SCHEMA, SDMX, SDMX_ATTRIBUTE, SDMX_CODE, SDMX_CONCEPT, SDMX_DIMENSION, SDMX_MEASURE, SDMX_METADATA, SDMX_SUBJECT, SF, SPDX, VANN, FORMATS, GEOP, HYDRA, LDP, LOCN, MF, OA, ODRL, ORG, PROF, PROV, QB, RR, SD, SEC, SHACL, SHT, SOLID, SOSA, SPACE, SRLT, SSN, SSN_SYSTEM, TIME, DATATYPE, DEFAULT_DATATYPE } from "@rdf-link/vocabulary";

describe("@rdf-link/vocabulary", async () => {
    it("exports NS", () => {
        assert.equal(Object.keys(NS).length, 71);
    })

    it("exports core vocabularies", () => {
        assert.equal(Object.keys(RDF).length, 23);
        assert.equal(Object.keys(RDFS).length, 15);
        assert.equal(Object.keys(OWL).length, 77);
        assert.equal(Object.keys(XSD).length, 39);
    })

    it("exports link vocabularies", () => {
        assert.equal(Object.keys(FILE).length, 23);
        assert.equal(Object.keys(ONTOLOGY).length, 29);
        assert.equal(Object.keys(PAGE).length, 48);
        assert.equal(Object.keys(RESOURCE).length, 31);
        assert.equal(Object.keys(SITE).length, 23);
        assert.equal(Object.keys(VALIDATION).length, 8);
    })

    it("export other vocabularies", () => {
        assert.equal(Object.keys(FOAF).length, 18);
        assert.equal(Object.keys(BIBO).length, 137);
        assert.equal(Object.keys(CC).length, 29);
        assert.equal(Object.keys(DC).length, 98);
        assert.equal(Object.keys(DCMITYPE).length, 12);
        assert.equal(Object.keys(DOAP).length, 56);
        assert.equal(Object.keys(DPROD).length, 19);
        assert.equal(Object.keys(GEO).length, 65);
        assert.equal(Object.keys(RML).length, 136);
        assert.equal(Object.keys(SCHEMA).length, 2928);
        assert.equal(Object.keys(SDMX).length, 14);
        assert.equal(Object.keys(SDMX_ATTRIBUTE).length, 125);
        assert.equal(Object.keys(SDMX_CODE).length, 84);
        assert.equal(Object.keys(SDMX_CONCEPT).length, 136);
        assert.equal(Object.keys(SDMX_DIMENSION).length, 10);
        assert.equal(Object.keys(SDMX_MEASURE).length, 7);
        assert.equal(Object.keys(SDMX_METADATA).length, 136);
        assert.equal(Object.keys(SDMX_SUBJECT).length, 42);
        assert.equal(Object.keys(SF).length, 20);
        assert.equal(Object.keys(SPDX).length, 215);
        assert.equal(Object.keys(VANN).length, 6);
    })

    it("export w3 vocabularies", () => {
        assert.equal(Object.keys(ACL).length, 19);
        assert.equal(Object.keys(ACP).length, 35);
        assert.equal(Object.keys(ADMS).length, 17);
        assert.equal(Object.keys(AS).length, 137);
        assert.equal(Object.keys(BSL).length, 14);
        assert.equal(Object.keys(CRED).length, 32);
        assert.equal(Object.keys(CSVW).length, 83);
        assert.equal(Object.keys(DCAT).length, 52);
        assert.equal(Object.keys(DID).length, 5);
        assert.equal(Object.keys(DQV).length, 21);
        assert.equal(Object.keys(EARL).length, 34);
        assert.equal(Object.keys(SKOS).length, 32);
        assert.equal(Object.keys(SKOSXL).length, 6);
        assert.equal(Object.keys(SOLID).length, 32);
        assert.equal(Object.keys(SOSA).length, 36);
        assert.equal(Object.keys(SSN).length, 21);
        assert.equal(Object.keys(SSN_SYSTEM).length, 31);
        assert.equal(Object.keys(SPACE).length, 16);
        assert.equal(Object.keys(TIME).length, 91);
        assert.equal(Object.keys(VCARD).length, 128);
        assert.equal(Object.keys(VOID).length, 31);
        assert.equal(Object.keys(VS).length, 3);
        assert.equal(Object.keys(FORMATS).length, 26);
        assert.equal(Object.keys(GEOP).length, 7);
        assert.equal(Object.keys(HYDRA).length, 66);
        assert.equal(Object.keys(LDP).length, 28);
        assert.equal(Object.keys(LOCN).length, 17);
        assert.equal(Object.keys(MF).length, 37);
        assert.equal(Object.keys(OA).length, 68);
        assert.equal(Object.keys(ODRL).length, 165);
        assert.equal(Object.keys(ORG).length, 45);
        assert.equal(Object.keys(PROF).length, 10);
        assert.equal(Object.keys(PROV).length, 80);
        assert.equal(Object.keys(QB).length, 36);
        assert.equal(Object.keys(RR).length, 42);
        assert.equal(Object.keys(SD).length, 41);
        assert.equal(Object.keys(SEC).length, 54);
        assert.equal(Object.keys(SHACL).length, 219);
        assert.equal(Object.keys(SHT).length, 33);
        assert.equal(Object.keys(SRLT).length, 10);
    })

    it("exports datatype and default datatype utils", () => {
        assert.equal(Object.keys(DATATYPE).length, 2);
        assert.equal(DEFAULT_DATATYPE, "http://www.w3.org/2001/XMLSchema#string");
    })
})
