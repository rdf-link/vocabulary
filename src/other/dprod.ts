// See also: https://ekgf.org/dprod/
// Follows version 1.0, not the working draft, which has its own namespace
export const DPROD = {
    // Classes
    DataProduct: "https://www.omg.org/spec/DPROD/dprod/DataProduct",
    DataProductLifecycleStatus: "https://www.omg.org/spec/DPROD/dprod/DataProductLifecycleStatus",
    Enumeration: "https://www.omg.org/spec/DPROD/dprod/Enumeration",
    InformationSensitivityClassification: "https://www.omg.org/spec/DPROD/dprod/InformationSensitivityClassification",
    Protocol: "https://www.omg.org/spec/DPROD/dprod/Protocol",
    SecuritySchemaType: "https://www.omg.org/spec/DPROD/dprod/SecuritySchemaType",
    // Properties
    dataProductOwner: "https://www.omg.org/spec/DPROD/dprod/dataProductOwner",
    domain: "https://www.omg.org/spec/DPROD/dprod/domain",
    informationSensitivityClassification: "https://www.omg.org/spec/DPROD/dprod/informationSensitivityClassification",
    inputDataset: "https://www.omg.org/spec/DPROD/dprod/inputDataset",
    inputPort: "https://www.omg.org/spec/DPROD/dprod/inputPort",
    isAccessServiceOf: "https://www.omg.org/spec/DPROD/dprod/isAccessServiceOf",
    isDistributionOf: "https://www.omg.org/spec/DPROD/dprod/isDistributionOf",
    lifecycleStatus: "https://www.omg.org/spec/DPROD/dprod/lifecycleStatus",
    outputDataset: "https://www.omg.org/spec/DPROD/dprod/outputDataset",
    outputPort: "https://www.omg.org/spec/DPROD/dprod/outputPort",
    protocol: "https://www.omg.org/spec/DPROD/dprod/protocol",
    purpose: "https://www.omg.org/spec/DPROD/dprod/purpose",
    securitySchemaType: "https://www.omg.org/spec/DPROD/dprod/securitySchemaType",
} as const;
