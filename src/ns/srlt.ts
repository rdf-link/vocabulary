import type { INamespace } from "../type/i_namespace.js";

import { SRLT as SRLTVocabulary } from "../w3/srlt.js";

export const SRLT: INamespace<"http://www.w3.org/ns/sparql-rl-tests#", typeof SRLTVocabulary> = {
  iri: "http://www.w3.org/ns/sparql-rl-tests#",
  prefix: "srlt",
  terms: SRLTVocabulary
}
