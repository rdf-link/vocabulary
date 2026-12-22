import type { INamespace } from "../type/i_namespace.js";

import { SSN_SYSTEM as SSN_SYSTEMVocabulary } from "../w3/ssn_system.js";

export const SSN_SYSTEM: INamespace<"http://www.w3.org/ns/ssn/systems/", typeof SSN_SYSTEMVocabulary> = {
  iri: "http://www.w3.org/ns/ssn/systems/",
  prefix: "ssn-system",
  terms: SSN_SYSTEMVocabulary
}
