import type { INamespace } from "../type/i_namespace.js";

import { SEC as SECVocabulary } from "../w3/sec.js";

export const SEC: INamespace<"https://w3id.org/security#", typeof SECVocabulary> = {
  iri: "https://w3id.org/security#",
  prefix: "sec",
  terms: SECVocabulary
}
