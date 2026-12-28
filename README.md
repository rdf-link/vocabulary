# RDF Vocabulary

[![npm version](https://img.shields.io/npm/v/@rdf-link/vocabulary)](https://www.npmjs.com/package/@rdf-link/vocabulary)
[![CI](https://github.com/rdf-link/vocabulary/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/rdf-link/vocabulary/actions/workflows/ci.yml?query=branch%3Amain)
[![MIT license](https://img.shields.io/npm/l/@rdf-link/vocabulary)](https://github.com/rdf-link/vocabulary/blob/main/LICENSE)

The `@rdf-link/vocabulary` JavaScript library:
- gives access to well-known RDF vocabularies' terms as constants;
- defines namespaces' base IRIs and commonly used prefixes;
- bundles type declarations developed for convenient code completion.

## Vocabularies

The `core` module contains the [RDF](https://www.w3.org/TR/rdf11-concepts/), [RDFS](https://www.w3.org/TR/rdf-schema/), [OWL](https://www.w3.org/TR/owl2-overview/) and [XSD](https://www.w3.org/TR/xmlschema11-2/) vocabularies. XSD is limited to the [datatypes recommended for use in RDF](https://www.w3.org/TR/rdf11-concepts/#xsd-datatypes), so it leaves out types such as `QName`, `ID` and `ENTITY`.

```ts
import { RDF, RDFS, OWL, XSD } from "@rdf-link/vocabulary/core";

// Logs: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
console.log(RDF.type);
```

The `link` module contains the RDF Link vocabularies:
- FILE, the RDF Link file vocabulary for describing files and their formats;
- ONTOLOGY, the RDF Link ontology vocabulary;
- PAGE, the RDF Link page vocabulary for describing web pages, such as in their front matter;
- RESOURCE, the RDF Link resource vocabulary for what resources have in common, such as identifiers, addresses, dates, titles, languages, references and versions;
- SITE, the RDF Link site vocabulary for describing websites, such as in their configuration;
- VALIDATION, the RDF Link validation vocabulary for describing data validation tests.

```ts
import { FILE, ONTOLOGY, PAGE, RESOURCE, SITE, VALIDATION } from "@rdf-link/vocabulary/link";

// Logs: https://ns.rdf.link/ontology/Ontology
console.log(ONTOLOGY.Ontology);
```

The `other` module contains:
- BIBO, the [Bibliographic Ontology](https://www.dublincore.org/specifications/bibo/bibo/), without deprecated terms;
- CC, the [Creative Commons Rights Expression Language](https://creativecommons.org/ns);
- DC, the [DCMI Metadata Terms](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/) (`http://purl.org/dc/terms/`, often prefixed `dcterms`), not the legacy `http://purl.org/dc/elements/1.1/`;
- DCMITYPE, the [DCMI Type Vocabulary](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/#section-7), such as `Collection` and `Dataset`;
- DOAP, the [Description of a Project](https://github.com/ewilderj/doap) vocabulary;
- DPROD, the [Data Product Ontology](https://ekgf.org/dprod/) (version 1.0), which extends `DCAT` to describe data products;
- FOAF, the [Friend of a Friend](http://xmlns.com/foaf/spec/) vocabulary, limited to terms with status "stable", `name` and `depiction`;
- GEO, the OGC [GeoSPARQL](https://docs.ogc.org/is/22-047r1/22-047r1.html) 1.1 ontology, without its function and rule vocabularies, which have their own namespaces. Its Simple Features geometry types are in `SF`;
- RML, the [RDF Mapping Language](https://kg-construct.github.io/rml-core/spec/docs/) (`http://w3id.org/rml/`), still under development, not the earlier `http://semweb.mmlab.be/ns/rml#`;
- SCHEMA, the [Schema.org](https://schema.org/docs/schemas.html) 30.1 vocabulary, including pending terms but not superseded ones. It uses `https://schema.org/`, the form Schema.org prefers, whereas the Schema.org JSON-LD context expands terms to `http://schema.org/`;
- SDMX, the [SDMX-RDF](https://github.com/UKGovLD/publishing-statistical-data) vocabulary for statistical data, which extends the RDF Data Cube vocabulary (`QB`), and its companion vocabularies, each with its own namespace: SDMX_ATTRIBUTE, SDMX_CODE, SDMX_CONCEPT, SDMX_DIMENSION, SDMX_MEASURE, SDMX_METADATA and SDMX_SUBJECT;
- SF, the OGC [Simple Features](https://docs.ogc.org/is/22-047r1/22-047r1.html) geometry types, for use with GeoSPARQL (`GEO`);
- SPDX, the [Software Package Data Exchange](https://spdx.org/rdf/terms/) 2.3 vocabulary, without deprecated terms;
- VANN, the [vocabulary for annotating vocabulary descriptions](https://vocab.org/vann/), such as their preferred prefix.

```ts
import { BIBO, CC, DC, DCMITYPE, DOAP, DPROD, FOAF, GEO, RML, SCHEMA, SDMX, SDMX_ATTRIBUTE, SDMX_CODE, SDMX_CONCEPT, SDMX_DIMENSION, SDMX_MEASURE, SDMX_METADATA, SDMX_SUBJECT, SF, SPDX, VANN } from "@rdf-link/vocabulary/other";

// Logs: http://xmlns.com/foaf/0.1/knows
console.log(FOAF.knows);
```

The `w3` module contains:
- ACL, the access control vocabulary used by [Web Access Control](https://solidproject.org/TR/wac), without obsolete terms;
- ACP, the Solid [Access Control Policy](https://solidproject.org/TR/acp) language;
- ADMS, the [Asset Description Metadata Schema](https://semiceu.github.io/ADMS/releases/2.00/) (version 2.00), without deprecated terms;
- AS, the [Activity Streams 2.0](https://www.w3.org/TR/activitystreams-vocabulary/) vocabulary, including [ActivityPub](https://www.w3.org/TR/activitypub/) terms (excludes deprecated terms);
- BSL, the [Bitstring Status List](https://www.w3.org/TR/vc-bitstring-status-list/) vocabulary for the status of verifiable credentials (`CRED`);
- CRED, the [Verifiable Credentials](https://www.w3.org/TR/vc-data-model-2.0/) vocabulary, including a [version 2.1](https://www.w3.org/TR/vc-data-model-2.1/) term still under development, without deprecated terms;
- CSVW, the [CSV on the Web](https://www.w3.org/ns/csvw) vocabulary;
- DCAT, the [Data Catalog Vocabulary](https://www.w3.org/TR/vocab-dcat-3/) (version 3);
- DID, the [Decentralized Identifiers](https://www.w3.org/TR/did-core/) vocabulary, which relies on `SEC` for verification methods;
- DQV, the [Data Quality Vocabulary](https://www.w3.org/TR/vocab-dqv/);
- EARL, the [Evaluation and Report Language](https://www.w3.org/TR/EARL10-Schema/);
- FORMATS, the W3C [file formats](https://www.w3.org/ns/formats/), such as Turtle and JSON-LD;
- GEOP, the [WGS84 Geo Positioning](https://www.w3.org/2003/01/geo/) vocabulary (`http://www.w3.org/2003/01/geo/wgs84_pos#`), often prefixed `geo`, which this library uses for OGC GeoSPARQL;
- HYDRA, the [Hydra Core Vocabulary](https://www.hydra-cg.com/spec/latest/core/) for describing web APIs, still under development, without archaic terms;
- LDP, the [Linked Data Platform](https://www.w3.org/TR/ldp/) vocabulary, including [paging](https://www.w3.org/TR/ldp-paging/) and [Linked Data Notifications](https://www.w3.org/TR/ldn/) terms, without archaic terms;
- LOCN, the [Core Location Vocabulary](https://semiceu.github.io/Core-Location-Vocabulary/releases/2.1.1/);
- MF, the W3C [test manifest](https://www.w3.org/2001/sw/DataAccess/tests/test-manifest) vocabulary;
- OA, the [Web Annotation](https://www.w3.org/TR/annotation-vocab/) vocabulary;
- ODRL, the [Open Digital Rights Language](https://www.w3.org/TR/odrl-vocab/) (version 2.2), without deprecated terms;
- ORG, the [Organization Ontology](https://www.w3.org/TR/vocab-org/);
- PROF, the [Profiles Vocabulary](https://www.w3.org/TR/dx-prof/);
- PROV, limited to the classes and properties of the [PROV-O](https://www.w3.org/TR/prov-o/) provenance ontology;
- QB, the [RDF Data Cube](https://www.w3.org/TR/vocab-data-cube/) vocabulary;
- RR, the [R2RML](https://www.w3.org/TR/r2rml/) vocabulary for mapping relational databases to RDF;
- SD, the [SPARQL Service Description](https://www.w3.org/TR/sparql11-service-description/) vocabulary, including [SPARQL 1.2](https://www.w3.org/TR/sparql12-service-description/) terms still under development;
- SEC, the [Security Vocabulary](https://www.w3.org/TR/vc-data-integrity/) for proofs and verification methods, without deprecated terms;
- SHACL, the [Shapes Constraint Language](https://www.w3.org/TR/shacl/), including [SHACL 1.2](https://www.w3.org/TR/shacl12-core/) terms still under development;
- SHT and SRLT, the [SHACL](https://github.com/w3c/data-shapes) and [SPARQL-RL](https://github.com/w3c/data-shapes/tree/gh-pages/shacl12-test-suite/tests/sparql-rl) test suite vocabularies, which have no published definition and follow the terms used by the test suites;
- SKOS, the [Simple Knowledge Organization System](https://www.w3.org/TR/skos-reference/), and SKOSXL, its [extension for labels](https://www.w3.org/TR/skos-reference/#xl);
- SOLID, the [Solid Terms](https://www.w3.org/ns/solid/terms) vocabulary, without deprecated terms;
- SPACE, the [Workspace Ontology](https://www.w3.org/ns/pim/space), used by Solid to describe storage;
- SSN, the [Semantic Sensor Network Ontology](https://www.w3.org/TR/vocab-ssn/), with its core terms in SOSA and its system capabilities in SSN_SYSTEM, each with its own namespace;
- TIME, the [OWL-Time](https://www.w3.org/TR/owl-time/) ontology, without deprecated terms;
- VCARD, the [vCard ontology](https://www.w3.org/TR/vcard-rdf/), without deprecated terms;
- VOID, the [Vocabulary of Interlinked Datasets](https://www.w3.org/TR/void/);
- VS, the [vocabulary for the status of vocabulary terms](https://www.w3.org/2003/06/sw-vocab-status/note), such as stable or testing.

```ts
import { ACL, ACP, ADMS, AS, BSL, CRED, CSVW, DCAT, DID, DQV, EARL, FORMATS, GEOP, HYDRA, LDP, LOCN, MF, OA, ODRL, ORG, PROF, PROV, QB, RR, SD, SEC, SHACL, SHT, SKOS, SKOSXL, SOLID, SOSA, SPACE, SRLT, SSN, SSN_SYSTEM, TIME, VCARD, VOID, VS } from "@rdf-link/vocabulary/w3";

// Logs: http://www.w3.org/2004/02/skos/core#broader
console.log(SKOS.broader);
```

## Namespaces

The `ns` module contains all vocabularies available in this library each with associated base IRI, prefix and terms.

```ts
import * as NS from "@rdf-link/vocabulary/ns";

// Logs: http://www.w3.org/2000/01/rdf-schema#
console.log(NS.RDFS.iri);

// Logs: rdfs
console.log(NS.RDFS.prefix);

// Logs: http://www.w3.org/2000/01/rdf-schema#label
console.log(NS.RDFS.terms.label);
```

## Utils

The `DATATYPE` constant is a collection of [RDF datatypes](https://www.w3.org/TR/rdf11-concepts/#section-Datatypes) and the `DEFAULT_DATATYPE` constant is the default datatype for RDF literals.

```ts
import { DATATYPE, DEFAULT_DATATYPE } from "@rdf-link/vocabulary/utils";

// Logs: http://www.w3.org/1999/02/22-rdf-syntax-ns#langString
console.log(DATATYPE.RDF.langString)

// Logs: http://www.w3.org/2001/XMLSchema#string
console.log(DEFAULT_DATATYPE)
```

## Type definitions

A vocabulary is a Record where keys are strings and corresponding values are the key prefixed by the vocabulary's base IRI. Pass the terms as the second type parameter to check each value against its key; without it, only the base IRI is checked.

```ts
export type IVocabulary<BaseIri extends string, Term extends string = string> = {
    [K in Term]: `${BaseIri}${K}`
}
```

A namespace has a base IRI, an associated prefix (by convention for [abbreviated IRI form](https://www.w3.org/TR/rdf11-concepts/#vocabularies)) and terms.

```ts
export interface INamespace<BaseIri extends string, Vocabulary extends IVocabulary<BaseIri, Extract<keyof Vocabulary, string>>> {
    iri: BaseIri;
    prefix: string;
    terms: Vocabulary;
}
```

