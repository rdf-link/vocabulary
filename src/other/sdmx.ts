// SDMX-RDF, which extends the RDF Data Cube vocabulary (QB) and has no W3C specification of its own
// See also: http://purl.org/linked-data/sdmx
export const SDMX = {
    // Classes
    CodeList: "http://purl.org/linked-data/sdmx#CodeList",
    Concept: "http://purl.org/linked-data/sdmx#Concept",
    ConceptRole: "http://purl.org/linked-data/sdmx#ConceptRole",
    CountRole: "http://purl.org/linked-data/sdmx#CountRole",
    DataStructureDefinition: "http://purl.org/linked-data/sdmx#DataStructureDefinition",
    EntityRole: "http://purl.org/linked-data/sdmx#EntityRole",
    FrequencyRole: "http://purl.org/linked-data/sdmx#FrequencyRole",
    IdentityRole: "http://purl.org/linked-data/sdmx#IdentityRole",
    MeasureTypeRole: "http://purl.org/linked-data/sdmx#MeasureTypeRole",
    NonObsTimeRole: "http://purl.org/linked-data/sdmx#NonObsTimeRole",
    PrimaryMeasureRole: "http://purl.org/linked-data/sdmx#PrimaryMeasureRole",
    TimeRole: "http://purl.org/linked-data/sdmx#TimeRole",
    // Properties
    primaryMeasure: "http://purl.org/linked-data/sdmx#primaryMeasure",
    // Concepts
    measureTypeConcept: "http://purl.org/linked-data/sdmx#measureTypeConcept",
} as const;
