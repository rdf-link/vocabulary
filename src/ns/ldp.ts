import type { INamespace } from "../type/i_namespace.js";

import { LDP as LDPVocabulary } from "../w3/ldp.js";

export const LDP: INamespace<"http://www.w3.org/ns/ldp#", typeof LDPVocabulary> = {
  iri: "http://www.w3.org/ns/ldp#",
  prefix: "ldp",
  terms: LDPVocabulary
}
