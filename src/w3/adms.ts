// See also: https://semiceu.github.io/ADMS/releases/2.00/
// Excludes schemeAgency, deprecated in https://www.w3.org/ns/adms in favour of schemaAgency
export const ADMS = {
    // Classes
    Asset: "http://www.w3.org/ns/adms#Asset",
    AssetDistribution: "http://www.w3.org/ns/adms#AssetDistribution",
    AssetRepository: "http://www.w3.org/ns/adms#AssetRepository",
    Identifier: "http://www.w3.org/ns/adms#Identifier",
    // Properties
    identifier: "http://www.w3.org/ns/adms#identifier",
    includedAsset: "http://www.w3.org/ns/adms#includedAsset",
    interoperabilityLevel: "http://www.w3.org/ns/adms#interoperabilityLevel",
    last: "http://www.w3.org/ns/adms#last",
    next: "http://www.w3.org/ns/adms#next",
    prev: "http://www.w3.org/ns/adms#prev",
    representationTechnique: "http://www.w3.org/ns/adms#representationTechnique",
    sample: "http://www.w3.org/ns/adms#sample",
    schemaAgency: "http://www.w3.org/ns/adms#schemaAgency",
    status: "http://www.w3.org/ns/adms#status",
    supportedSchema: "http://www.w3.org/ns/adms#supportedSchema",
    translation: "http://www.w3.org/ns/adms#translation",
    versionNotes: "http://www.w3.org/ns/adms#versionNotes",
} as const;
