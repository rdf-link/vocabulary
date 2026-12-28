import assert from "node:assert";
import { describe, it } from "node:test";

import type { INamespace, IVocabulary } from "@rdf-link/vocabulary";
import * as NS from "@rdf-link/vocabulary/ns";

// Compile-time checks: a term's value must be the base IRI followed by its key
const valid = { foo: "http://example.org/foo" } as const;
const invalid = { foo: "http://example.org/typo" } as const;
export type Valid = INamespace<"http://example.org/", typeof valid>;
// @ts-expect-error The value does not end with the key
export type InvalidNamespace = INamespace<"http://example.org/", typeof invalid>;
// @ts-expect-error The value does not end with the key
export const invalidVocabulary: IVocabulary<"http://example.org/", "foo"> = invalid;

describe("NS", async () => {
    it("has core RDF vocabulary", () => {
        assert.equal(NS.RDF.iri, "http://www.w3.org/1999/02/22-rdf-syntax-ns#");
        assert.equal(NS.RDF.prefix, "rdf");
        assert.equal(Object.keys(NS.RDF.terms).length, 23);
    })

    it("has core RDFS vocabulary", () => {
        assert.equal(NS.RDFS.iri, "http://www.w3.org/2000/01/rdf-schema#");
        assert.equal(NS.RDFS.prefix, "rdfs");
        assert.equal(Object.keys(NS.RDFS.terms).length, 15);
    })

    it("has core OWL vocabulary", () => {
        assert.equal(NS.OWL.iri, "http://www.w3.org/2002/07/owl#");
        assert.equal(NS.OWL.prefix, "owl");
        assert.equal(Object.keys(NS.OWL.terms).length, 77);
    })

    it("has core XSD vocabulary", () => {
        assert.equal(NS.XSD.iri, "http://www.w3.org/2001/XMLSchema#");
        assert.equal(NS.XSD.prefix, "xsd");
        assert.equal(Object.keys(NS.XSD.terms).length, 39);
    })

    it("has FOAF vocabulary", () => {
        assert.equal(NS.FOAF.iri, "http://xmlns.com/foaf/0.1/");
        assert.equal(NS.FOAF.prefix, "foaf");
        assert.equal(Object.keys(NS.FOAF.terms).length, 18);
    })

    it("has ACL vocabulary", () => {
        assert.equal(NS.ACL.iri, "http://www.w3.org/ns/auth/acl#");
        assert.equal(NS.ACL.prefix, "acl");
        assert.equal(Object.keys(NS.ACL.terms).length, 19);
    })

    it("has ACP vocabulary", () => {
        assert.equal(NS.ACP.iri, "http://www.w3.org/ns/solid/acp#");
        assert.equal(NS.ACP.prefix, "acp");
        assert.equal(Object.keys(NS.ACP.terms).length, 35);
    })

    it("has ADMS vocabulary", () => {
        assert.equal(NS.ADMS.iri, "http://www.w3.org/ns/adms#");
        assert.equal(NS.ADMS.prefix, "adms");
        assert.equal(Object.keys(NS.ADMS.terms).length, 17);
    })

    it("has AS vocabulary", () => {
        assert.equal(NS.AS.iri, "https://www.w3.org/ns/activitystreams#");
        assert.equal(NS.AS.prefix, "as");
        assert.equal(Object.keys(NS.AS.terms).length, 137);
    })

    it("has BSL vocabulary", () => {
        assert.equal(NS.BSL.iri, "https://www.w3.org/ns/credentials/status#");
        assert.equal(NS.BSL.prefix, "bsl");
        assert.equal(Object.keys(NS.BSL.terms).length, 14);
    })

    it("has CRED vocabulary", () => {
        assert.equal(NS.CRED.iri, "https://www.w3.org/2018/credentials#");
        assert.equal(NS.CRED.prefix, "cred");
        assert.equal(Object.keys(NS.CRED.terms).length, 32);
    })

    it("has CSVW vocabulary", () => {
        assert.equal(NS.CSVW.iri, "http://www.w3.org/ns/csvw#");
        assert.equal(NS.CSVW.prefix, "csvw");
        assert.equal(Object.keys(NS.CSVW.terms).length, 83);
    })

    it("has DCAT vocabulary", () => {
        assert.equal(NS.DCAT.iri, "http://www.w3.org/ns/dcat#");
        assert.equal(NS.DCAT.prefix, "dcat");
        assert.equal(Object.keys(NS.DCAT.terms).length, 52);
    })

    it("has DID vocabulary", () => {
        assert.equal(NS.DID.iri, "https://www.w3.org/ns/did#");
        assert.equal(NS.DID.prefix, "did");
        assert.equal(Object.keys(NS.DID.terms).length, 5);
    })

    it("has DQV vocabulary", () => {
        assert.equal(NS.DQV.iri, "http://www.w3.org/ns/dqv#");
        assert.equal(NS.DQV.prefix, "dqv");
        assert.equal(Object.keys(NS.DQV.terms).length, 21);
    })

    it("has EARL vocabulary", () => {
        assert.equal(NS.EARL.iri, "http://www.w3.org/ns/earl#");
        assert.equal(NS.EARL.prefix, "earl");
        assert.equal(Object.keys(NS.EARL.terms).length, 34);
    })

    it("has SKOS vocabulary", () => {
        assert.equal(NS.SKOS.iri, "http://www.w3.org/2004/02/skos/core#");
        assert.equal(NS.SKOS.prefix, "skos");
        assert.equal(Object.keys(NS.SKOS.terms).length, 32);
    })

    it("has SKOSXL vocabulary", () => {
        assert.equal(NS.SKOSXL.iri, "http://www.w3.org/2008/05/skos-xl#");
        assert.equal(NS.SKOSXL.prefix, "skosxl");
        assert.equal(Object.keys(NS.SKOSXL.terms).length, 6);
    })

    it("has SOLID vocabulary", () => {
        assert.equal(NS.SOLID.iri, "http://www.w3.org/ns/solid/terms#");
        assert.equal(NS.SOLID.prefix, "solid");
        assert.equal(Object.keys(NS.SOLID.terms).length, 32);
    })

    it("has SOSA vocabulary", () => {
        assert.equal(NS.SOSA.iri, "http://www.w3.org/ns/sosa/");
        assert.equal(NS.SOSA.prefix, "sosa");
        assert.equal(Object.keys(NS.SOSA.terms).length, 36);
    })

    it("has SSN vocabulary", () => {
        assert.equal(NS.SSN.iri, "http://www.w3.org/ns/ssn/");
        assert.equal(NS.SSN.prefix, "ssn");
        assert.equal(Object.keys(NS.SSN.terms).length, 21);
    })

    it("has SSN_SYSTEM vocabulary", () => {
        assert.equal(NS.SSN_SYSTEM.iri, "http://www.w3.org/ns/ssn/systems/");
        assert.equal(NS.SSN_SYSTEM.prefix, "ssn-system");
        assert.equal(Object.keys(NS.SSN_SYSTEM.terms).length, 31);
    })

    it("has SPACE vocabulary", () => {
        assert.equal(NS.SPACE.iri, "http://www.w3.org/ns/pim/space#");
        assert.equal(NS.SPACE.prefix, "space");
        assert.equal(Object.keys(NS.SPACE.terms).length, 16);
    })

    it("has TIME vocabulary", () => {
        assert.equal(NS.TIME.iri, "http://www.w3.org/2006/time#");
        assert.equal(NS.TIME.prefix, "time");
        assert.equal(Object.keys(NS.TIME.terms).length, 91);
    })

    it("has VCARD vocabulary", () => {
        assert.equal(NS.VCARD.iri, "http://www.w3.org/2006/vcard/ns#");
        assert.equal(NS.VCARD.prefix, "vcard");
        assert.equal(Object.keys(NS.VCARD.terms).length, 128);
    })

    it("has VOID vocabulary", () => {
        assert.equal(NS.VOID.iri, "http://rdfs.org/ns/void#");
        assert.equal(NS.VOID.prefix, "void");
        assert.equal(Object.keys(NS.VOID.terms).length, 31);
    })

    it("has VS vocabulary", () => {
        assert.equal(NS.VS.iri, "http://www.w3.org/2003/06/sw-vocab-status/ns#");
        assert.equal(NS.VS.prefix, "vs");
        assert.equal(Object.keys(NS.VS.terms).length, 3);
    })

    it("has BIBO vocabulary", () => {
        assert.equal(NS.BIBO.iri, "http://purl.org/ontology/bibo/");
        assert.equal(NS.BIBO.prefix, "bibo");
        assert.equal(Object.keys(NS.BIBO.terms).length, 137);
    })

    it("has CC vocabulary", () => {
        assert.equal(NS.CC.iri, "http://creativecommons.org/ns#");
        assert.equal(NS.CC.prefix, "cc");
        assert.equal(Object.keys(NS.CC.terms).length, 29);
    })

    it("has DC vocabulary", () => {
        assert.equal(NS.DC.iri, "http://purl.org/dc/terms/");
        assert.equal(NS.DC.prefix, "dc");
        assert.equal(Object.keys(NS.DC.terms).length, 98);
    })

    it("has DCMITYPE vocabulary", () => {
        assert.equal(NS.DCMITYPE.iri, "http://purl.org/dc/dcmitype/");
        assert.equal(NS.DCMITYPE.prefix, "dcmitype");
        assert.equal(Object.keys(NS.DCMITYPE.terms).length, 12);
    })

    it("has DOAP vocabulary", () => {
        assert.equal(NS.DOAP.iri, "http://usefulinc.com/ns/doap#");
        assert.equal(NS.DOAP.prefix, "doap");
        assert.equal(Object.keys(NS.DOAP.terms).length, 56);
    })

    it("has DPROD vocabulary", () => {
        assert.equal(NS.DPROD.iri, "https://www.omg.org/spec/DPROD/dprod/");
        assert.equal(NS.DPROD.prefix, "dprod");
        assert.equal(Object.keys(NS.DPROD.terms).length, 19);
    })

    it("has FILE vocabulary", () => {
        assert.equal(NS.FILE.iri, "https://ns.rdf.link/file/");
        assert.equal(NS.FILE.prefix, "file");
        assert.equal(Object.keys(NS.FILE.terms).length, 23);
    })

    it("has ONTOLOGY vocabulary", () => {
        assert.equal(NS.ONTOLOGY.iri, "https://ns.rdf.link/ontology/");
        assert.equal(NS.ONTOLOGY.prefix, "ontology");
        assert.equal(Object.keys(NS.ONTOLOGY.terms).length, 29);
    })

    it("has PAGE vocabulary", () => {
        assert.equal(NS.PAGE.iri, "https://ns.rdf.link/page/");
        assert.equal(NS.PAGE.prefix, "page");
        assert.equal(Object.keys(NS.PAGE.terms).length, 48);
    })

    it("has RESOURCE vocabulary", () => {
        assert.equal(NS.RESOURCE.iri, "https://ns.rdf.link/resource/");
        assert.equal(NS.RESOURCE.prefix, "resource");
        assert.equal(Object.keys(NS.RESOURCE.terms).length, 31);
    })

    it("has SITE vocabulary", () => {
        assert.equal(NS.SITE.iri, "https://ns.rdf.link/site/");
        assert.equal(NS.SITE.prefix, "site");
        assert.equal(Object.keys(NS.SITE.terms).length, 23);
    })

    it("has VALIDATION vocabulary", () => {
        assert.equal(NS.VALIDATION.iri, "https://ns.rdf.link/validation/");
        assert.equal(NS.VALIDATION.prefix, "validation");
        assert.equal(Object.keys(NS.VALIDATION.terms).length, 8);
    })

    it("has FORMATS vocabulary", () => {
        assert.equal(NS.FORMATS.iri, "http://www.w3.org/ns/formats/");
        assert.equal(NS.FORMATS.prefix, "formats");
        assert.equal(Object.keys(NS.FORMATS.terms).length, 26);
    })

    it("has GEO vocabulary", () => {
        assert.equal(NS.GEO.iri, "http://www.opengis.net/ont/geosparql#");
        assert.equal(NS.GEO.prefix, "geo");
        assert.equal(Object.keys(NS.GEO.terms).length, 65);
    })

    it("has GEOP vocabulary", () => {
        assert.equal(NS.GEOP.iri, "http://www.w3.org/2003/01/geo/wgs84_pos#");
        assert.equal(NS.GEOP.prefix, "geop");
        assert.equal(Object.keys(NS.GEOP.terms).length, 7);
    })

    it("has HYDRA vocabulary", () => {
        assert.equal(NS.HYDRA.iri, "http://www.w3.org/ns/hydra/core#");
        assert.equal(NS.HYDRA.prefix, "hydra");
        assert.equal(Object.keys(NS.HYDRA.terms).length, 66);
    })

    it("has LDP vocabulary", () => {
        assert.equal(NS.LDP.iri, "http://www.w3.org/ns/ldp#");
        assert.equal(NS.LDP.prefix, "ldp");
        assert.equal(Object.keys(NS.LDP.terms).length, 28);
    })

    it("has LOCN vocabulary", () => {
        assert.equal(NS.LOCN.iri, "http://www.w3.org/ns/locn#");
        assert.equal(NS.LOCN.prefix, "locn");
        assert.equal(Object.keys(NS.LOCN.terms).length, 17);
    })

    it("has MF vocabulary", () => {
        assert.equal(NS.MF.iri, "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#");
        assert.equal(NS.MF.prefix, "mf");
        assert.equal(Object.keys(NS.MF.terms).length, 37);
    })

    it("has OA vocabulary", () => {
        assert.equal(NS.OA.iri, "http://www.w3.org/ns/oa#");
        assert.equal(NS.OA.prefix, "oa");
        assert.equal(Object.keys(NS.OA.terms).length, 68);
    })

    it("has ODRL vocabulary", () => {
        assert.equal(NS.ODRL.iri, "http://www.w3.org/ns/odrl/2/");
        assert.equal(NS.ODRL.prefix, "odrl");
        assert.equal(Object.keys(NS.ODRL.terms).length, 165);
    })

    it("has ORG vocabulary", () => {
        assert.equal(NS.ORG.iri, "http://www.w3.org/ns/org#");
        assert.equal(NS.ORG.prefix, "org");
        assert.equal(Object.keys(NS.ORG.terms).length, 45);
    })

    it("has PROF vocabulary", () => {
        assert.equal(NS.PROF.iri, "http://www.w3.org/ns/dx/prof/");
        assert.equal(NS.PROF.prefix, "prof");
        assert.equal(Object.keys(NS.PROF.terms).length, 10);
    })

    it("has PROV vocabulary", () => {
        assert.equal(NS.PROV.iri, "http://www.w3.org/ns/prov#");
        assert.equal(NS.PROV.prefix, "prov");
        assert.equal(Object.keys(NS.PROV.terms).length, 80);
    })

    it("has SCHEMA vocabulary", () => {
        assert.equal(NS.SCHEMA.iri, "https://schema.org/");
        assert.equal(NS.SCHEMA.prefix, "schema");
        assert.equal(Object.keys(NS.SCHEMA.terms).length, 2928);
    })

    it("has QB vocabulary", () => {
        assert.equal(NS.QB.iri, "http://purl.org/linked-data/cube#");
        assert.equal(NS.QB.prefix, "qb");
        assert.equal(Object.keys(NS.QB.terms).length, 36);
    })

    it("has SDMX vocabulary", () => {
        assert.equal(NS.SDMX.iri, "http://purl.org/linked-data/sdmx#");
        assert.equal(NS.SDMX.prefix, "sdmx");
        assert.equal(Object.keys(NS.SDMX.terms).length, 14);
    })

    it("has SDMX_ATTRIBUTE vocabulary", () => {
        assert.equal(NS.SDMX_ATTRIBUTE.iri, "http://purl.org/linked-data/sdmx/2009/attribute#");
        assert.equal(NS.SDMX_ATTRIBUTE.prefix, "sdmx-attribute");
        assert.equal(Object.keys(NS.SDMX_ATTRIBUTE.terms).length, 125);
    })

    it("has SDMX_CODE vocabulary", () => {
        assert.equal(NS.SDMX_CODE.iri, "http://purl.org/linked-data/sdmx/2009/code#");
        assert.equal(NS.SDMX_CODE.prefix, "sdmx-code");
        assert.equal(Object.keys(NS.SDMX_CODE.terms).length, 84);
    })

    it("has SDMX_CONCEPT vocabulary", () => {
        assert.equal(NS.SDMX_CONCEPT.iri, "http://purl.org/linked-data/sdmx/2009/concept#");
        assert.equal(NS.SDMX_CONCEPT.prefix, "sdmx-concept");
        assert.equal(Object.keys(NS.SDMX_CONCEPT.terms).length, 136);
    })

    it("has SDMX_DIMENSION vocabulary", () => {
        assert.equal(NS.SDMX_DIMENSION.iri, "http://purl.org/linked-data/sdmx/2009/dimension#");
        assert.equal(NS.SDMX_DIMENSION.prefix, "sdmx-dimension");
        assert.equal(Object.keys(NS.SDMX_DIMENSION.terms).length, 10);
    })

    it("has SDMX_MEASURE vocabulary", () => {
        assert.equal(NS.SDMX_MEASURE.iri, "http://purl.org/linked-data/sdmx/2009/measure#");
        assert.equal(NS.SDMX_MEASURE.prefix, "sdmx-measure");
        assert.equal(Object.keys(NS.SDMX_MEASURE.terms).length, 7);
    })

    it("has SDMX_METADATA vocabulary", () => {
        assert.equal(NS.SDMX_METADATA.iri, "http://purl.org/linked-data/sdmx/2009/metadata#");
        assert.equal(NS.SDMX_METADATA.prefix, "sdmx-metadata");
        assert.equal(Object.keys(NS.SDMX_METADATA.terms).length, 136);
    })

    it("has SDMX_SUBJECT vocabulary", () => {
        assert.equal(NS.SDMX_SUBJECT.iri, "http://purl.org/linked-data/sdmx/2009/subject#");
        assert.equal(NS.SDMX_SUBJECT.prefix, "sdmx-subject");
        assert.equal(Object.keys(NS.SDMX_SUBJECT.terms).length, 42);
    })

    it("has SF vocabulary", () => {
        assert.equal(NS.SF.iri, "http://www.opengis.net/ont/sf#");
        assert.equal(NS.SF.prefix, "sf");
        assert.equal(Object.keys(NS.SF.terms).length, 20);
    })

    it("has SPDX vocabulary", () => {
        assert.equal(NS.SPDX.iri, "http://spdx.org/rdf/terms#");
        assert.equal(NS.SPDX.prefix, "spdx");
        assert.equal(Object.keys(NS.SPDX.terms).length, 215);
    })

    it("has VANN vocabulary", () => {
        assert.equal(NS.VANN.iri, "http://purl.org/vocab/vann/");
        assert.equal(NS.VANN.prefix, "vann");
        assert.equal(Object.keys(NS.VANN.terms).length, 6);
    })

    it("has RML vocabulary", () => {
        assert.equal(NS.RML.iri, "http://w3id.org/rml/");
        assert.equal(NS.RML.prefix, "rml");
        assert.equal(Object.keys(NS.RML.terms).length, 136);
    })

    it("has RR vocabulary", () => {
        assert.equal(NS.RR.iri, "http://www.w3.org/ns/r2rml#");
        assert.equal(NS.RR.prefix, "rr");
        assert.equal(Object.keys(NS.RR.terms).length, 42);
    })

    it("has SD vocabulary", () => {
        assert.equal(NS.SD.iri, "http://www.w3.org/ns/sparql-service-description#");
        assert.equal(NS.SD.prefix, "sd");
        assert.equal(Object.keys(NS.SD.terms).length, 41);
    })

    it("has SEC vocabulary", () => {
        assert.equal(NS.SEC.iri, "https://w3id.org/security#");
        assert.equal(NS.SEC.prefix, "sec");
        assert.equal(Object.keys(NS.SEC.terms).length, 54);
    })

    it("has SHACL vocabulary", () => {
        assert.equal(NS.SHACL.iri, "http://www.w3.org/ns/shacl#");
        assert.equal(NS.SHACL.prefix, "shacl");
        assert.equal(Object.keys(NS.SHACL.terms).length, 219);
    })

    it("has SHT vocabulary", () => {
        assert.equal(NS.SHT.iri, "http://www.w3.org/ns/shacl-test#");
        assert.equal(NS.SHT.prefix, "sht");
        assert.equal(Object.keys(NS.SHT.terms).length, 33);
    })

    it("has SRLT vocabulary", () => {
        assert.equal(NS.SRLT.iri, "http://www.w3.org/ns/sparql-rl-tests#");
        assert.equal(NS.SRLT.prefix, "srlt");
        assert.equal(Object.keys(NS.SRLT.terms).length, 10);
    })

    for (const [name, { iri, terms }] of Object.entries(NS)) {
        it(`${name} terms are the base IRI followed by their key`, () => {
            for (const [key, value] of Object.entries(terms)) {
                // RDF.a is an alias of RDF.type
                const term = name === "RDF" && key === "a" ? "type" : key;
                assert.equal(value, `${iri}${term}`);
            }
        })
    }
})
