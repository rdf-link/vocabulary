import type { INamespace } from "../type/i_namespace.js";

import { SSN as SSNVocabulary } from "../w3/ssn.js";

export const SSN: INamespace<"http://www.w3.org/ns/ssn/", typeof SSNVocabulary> = {
  iri: "http://www.w3.org/ns/ssn/",
  prefix: "ssn",
  terms: SSNVocabulary
}
