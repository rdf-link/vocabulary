// No published definition: terms are those used by the SHACL test suites
// See also: https://github.com/w3c/data-shapes
export const SHT = {
    // Test types
    EvalNodeExpr: "http://www.w3.org/ns/shacl-test#EvalNodeExpr",
    EvalOrder: "http://www.w3.org/ns/shacl-test#EvalOrder",
    Infer: "http://www.w3.org/ns/shacl-test#Infer",
    Validate: "http://www.w3.org/ns/shacl-test#Validate",
    // Results
    Failure: "http://www.w3.org/ns/shacl-test#Failure",
    // Statuses
    approved: "http://www.w3.org/ns/shacl-test#approved",
    proposed: "http://www.w3.org/ns/shacl-test#proposed",
    rejected: "http://www.w3.org/ns/shacl-test#rejected",
    // Conformance criteria
    Core: "http://www.w3.org/ns/shacl-test#Core",
    InferenceRules: "http://www.w3.org/ns/shacl-test#InferenceRules",
    NodeExpr: "http://www.w3.org/ns/shacl-test#NodeExpr",
    SPARQL: "http://www.w3.org/ns/shacl-test#SPARQL",
    SPARQLCustomFunctions: "http://www.w3.org/ns/shacl-test#SPARQLCustomFunctions",
    SPARQLNodeExpr: "http://www.w3.org/ns/shacl-test#SPARQLNodeExpr",
    SPARQLValidation: "http://www.w3.org/ns/shacl-test#SPARQLValidation",
    SRLEvaluation: "http://www.w3.org/ns/shacl-test#SRLEvaluation",
    SRLSyntax: "http://www.w3.org/ns/shacl-test#SRLSyntax",
    // Ordering contexts
    PresentationOrder: "http://www.w3.org/ns/shacl-test#PresentationOrder",
    RoleSelection: "http://www.w3.org/ns/shacl-test#RoleSelection",
    TableColumnOrder: "http://www.w3.org/ns/shacl-test#TableColumnOrder",
    // EARL outcome for partial compliance
    partial: "http://www.w3.org/ns/shacl-test#partial",
    // Properties
    compliance: "http://www.w3.org/ns/shacl-test#compliance",
    dataGraph: "http://www.w3.org/ns/shacl-test#dataGraph",
    focusNode: "http://www.w3.org/ns/shacl-test#focusNode",
    group: "http://www.w3.org/ns/shacl-test#group",
    ignoreOrder: "http://www.w3.org/ns/shacl-test#ignoreOrder",
    members: "http://www.w3.org/ns/shacl-test#members",
    nodeExpr: "http://www.w3.org/ns/shacl-test#nodeExpr",
    nodeShape: "http://www.w3.org/ns/shacl-test#nodeShape",
    orderingContext: "http://www.w3.org/ns/shacl-test#orderingContext",
    propertyRole: "http://www.w3.org/ns/shacl-test#propertyRole",
    propertyShape: "http://www.w3.org/ns/shacl-test#propertyShape",
    shapesGraph: "http://www.w3.org/ns/shacl-test#shapesGraph",
} as const;
