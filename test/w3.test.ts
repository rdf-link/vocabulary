import assert from "node:assert";
import { describe, it } from "node:test";

import { ACL, ACP, ADMS, AS, BSL, CRED, CSVW, DCAT, DID, DQV, EARL, FORMATS, GEOP, HYDRA, LDP, LOCN, MF, OA, ODRL, ORG, PROF, PROV, QB, RR, SD, SEC, SHACL, SHT, SKOS, SKOSXL, SOLID, SOSA, SPACE, SRLT, SSN, SSN_SYSTEM, TIME, VCARD, VOID, VS } from "@rdf-link/vocabulary/w3";

describe("W3 vocabularies", async () => {
    it("ACL has 19 terms", () => {
        assert.equal(Object.keys(ACL).length, 19);
    })

    it("ACP has 35 terms", () => {
        assert.equal(Object.keys(ACP).length, 35);
    })

    it("ADMS has 17 terms", () => {
        assert.equal(Object.keys(ADMS).length, 17);
    })

    it("AS has 137 terms", () => {
        assert.equal(Object.keys(AS).length, 137);
    })

    it("BSL has 14 terms", () => {
        assert.equal(Object.keys(BSL).length, 14);
    })

    it("CRED has 32 terms", () => {
        assert.equal(Object.keys(CRED).length, 32);
    })

    it("CSVW has 83 terms", () => {
        assert.equal(Object.keys(CSVW).length, 83);
    })

    it("DCAT has 52 terms", () => {
        assert.equal(Object.keys(DCAT).length, 52);
    })

    it("DID has 5 terms", () => {
        assert.equal(Object.keys(DID).length, 5);
    })

    it("DQV has 21 terms", () => {
        assert.equal(Object.keys(DQV).length, 21);
    })

    it("EARL has 34 terms", () => {
        assert.equal(Object.keys(EARL).length, 34);
    })

    it("SKOS has 32 terms", () => {
        assert.equal(Object.keys(SKOS).length, 32);
    })

    it("SKOSXL has 6 terms", () => {
        assert.equal(Object.keys(SKOSXL).length, 6);
    })

    it("SOLID has 32 terms", () => {
        assert.equal(Object.keys(SOLID).length, 32);
    })

    it("SOSA has 36 terms", () => {
        assert.equal(Object.keys(SOSA).length, 36);
    })

    it("SSN has 21 terms", () => {
        assert.equal(Object.keys(SSN).length, 21);
    })

    it("SSN_SYSTEM has 31 terms", () => {
        assert.equal(Object.keys(SSN_SYSTEM).length, 31);
    })

    it("SPACE has 16 terms", () => {
        assert.equal(Object.keys(SPACE).length, 16);
    })

    it("TIME has 91 terms", () => {
        assert.equal(Object.keys(TIME).length, 91);
    })

    it("VCARD has 128 terms", () => {
        assert.equal(Object.keys(VCARD).length, 128);
    })

    it("VOID has 31 terms", () => {
        assert.equal(Object.keys(VOID).length, 31);
    })

    it("VS has 3 terms", () => {
        assert.equal(Object.keys(VS).length, 3);
    })

    it("FORMATS has 26 terms", () => {
        assert.equal(Object.keys(FORMATS).length, 26);
    })

    it("GEOP has 7 terms", () => {
        assert.equal(Object.keys(GEOP).length, 7);
    })

    it("HYDRA has 66 terms", () => {
        assert.equal(Object.keys(HYDRA).length, 66);
    })

    it("LDP has 28 terms", () => {
        assert.equal(Object.keys(LDP).length, 28);
    })

    it("LOCN has 17 terms", () => {
        assert.equal(Object.keys(LOCN).length, 17);
    })

    it("MF has 37 terms", () => {
        assert.equal(Object.keys(MF).length, 37);
    })

    it("OA has 68 terms", () => {
        assert.equal(Object.keys(OA).length, 68);
    })

    it("ODRL has 165 terms", () => {
        assert.equal(Object.keys(ODRL).length, 165);
    })

    it("ORG has 45 terms", () => {
        assert.equal(Object.keys(ORG).length, 45);
    })

    it("PROF has 10 terms", () => {
        assert.equal(Object.keys(PROF).length, 10);
    })

    it("PROV has 80 terms", () => {
        assert.equal(Object.keys(PROV).length, 80);
    })

    it("QB has 36 terms", () => {
        assert.equal(Object.keys(QB).length, 36);
    })

    it("RR has 42 terms", () => {
        assert.equal(Object.keys(RR).length, 42);
    })

    it("SD has 41 terms", () => {
        assert.equal(Object.keys(SD).length, 41);
    })

    it("SEC has 54 terms", () => {
        assert.equal(Object.keys(SEC).length, 54);
    })

    it("SHACL has 219 terms", () => {
        assert.equal(Object.keys(SHACL).length, 219);
    })

    it("SHT has 33 terms", () => {
        assert.equal(Object.keys(SHT).length, 33);
    })

    it("SRLT has 10 terms", () => {
        assert.equal(Object.keys(SRLT).length, 10);
    })
})
