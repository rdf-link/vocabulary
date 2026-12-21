// See also: http://www.w3.org/2001/sw/DataAccess/tests/test-manifest
// Adds assumedTestBase, which W3C test suites use but the vocabulary does not define
export const MF = {
    // Classes
    Manifest: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#Manifest",
    ManifestDocument: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#ManifestDocument",
    ManifestEntry: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#ManifestEntry",
    NegativeSyntaxTest: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#NegativeSyntaxTest",
    NegativeSyntaxTest11: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#NegativeSyntaxTest11",
    NegativeUpdateSyntaxTest11: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#NegativeUpdateSyntaxTest11",
    Notable: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#Notable",
    PositiveSyntaxTest: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#PositiveSyntaxTest",
    PositiveSyntaxTest11: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#PositiveSyntaxTest11",
    PositiveUpdateSyntaxTest11: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#PositiveUpdateSyntaxTest11",
    QueryEvaluationTest: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#QueryEvaluationTest",
    Requirement: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#Requirement",
    ResultCardinality: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#ResultCardinality",
    TestStatus: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#TestStatus",
    UpdateEvaluationTest: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#UpdateEvaluationTest",
    // Properties
    action: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#action",
    assumedTestBase: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#assumedTestBase",
    entailmentRegime: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#entailmentRegime",
    entries: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#entries",
    include: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#include",
    name: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#name",
    notable: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#notable",
    recognizedDatatypes: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#recognizedDatatypes",
    requires: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#requires",
    result: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#result",
    resultCardinality: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#resultCardinality",
    status: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#status",
    unrecognizedDatatypes: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#unrecognizedDatatypes",
    // Instances of TestStatus
    accepted: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#accepted",
    proposed: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#proposed",
    rejected: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#rejected",
    // Instances of ResultCardinality
    LaxCardinality: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#LaxCardinality",
    // Instances of Requirement
    KnownTypesDefault2Neq: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#KnownTypesDefault2Neq",
    LangTagAwareness: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#LangTagAwareness",
    StringSimpleLiteralCmp: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#StringSimpleLiteralCmp",
    XsdDateOperations: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#XsdDateOperations",
    // Instances of Notable
    IllFormedLiterals: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#IllFormedLiterals",
} as const;
