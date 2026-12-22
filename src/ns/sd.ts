import type { INamespace } from "../type/i_namespace.js";

import { SD as SDVocabulary } from "../w3/sd.js";

export const SD: INamespace<"http://www.w3.org/ns/sparql-service-description#", typeof SDVocabulary> = {
  iri: "http://www.w3.org/ns/sparql-service-description#",
  prefix: "sd",
  terms: SDVocabulary
}
