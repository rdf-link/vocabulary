// No published definition: terms are those used by the SPARQL-RL test suite
// See also: https://github.com/w3c/data-shapes/tree/gh-pages/shacl12-test-suite/tests/sparql-rl
export const SRLT = {
    // Test types
    RulesEvalTest: "http://www.w3.org/ns/sparql-rl-tests#RulesEvalTest",
    RulesNegativeStratificationTest: "http://www.w3.org/ns/sparql-rl-tests#RulesNegativeStratificationTest",
    RulesNegativeSyntaxTest: "http://www.w3.org/ns/sparql-rl-tests#RulesNegativeSyntaxTest",
    RulesNegativeWellFormednessTest: "http://www.w3.org/ns/sparql-rl-tests#RulesNegativeWellFormednessTest",
    RulesPositiveStratificationTest: "http://www.w3.org/ns/sparql-rl-tests#RulesPositiveStratificationTest",
    RulesPositiveSyntaxTest: "http://www.w3.org/ns/sparql-rl-tests#RulesPositiveSyntaxTest",
    RulesPositiveTranslationTest: "http://www.w3.org/ns/sparql-rl-tests#RulesPositiveTranslationTest",
    RulesPositiveWellFormednessTest: "http://www.w3.org/ns/sparql-rl-tests#RulesPositiveWellFormednessTest",
    // Properties
    data: "http://www.w3.org/ns/sparql-rl-tests#data",
    ruleset: "http://www.w3.org/ns/sparql-rl-tests#ruleset",
} as const;
