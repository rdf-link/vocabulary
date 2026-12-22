import type { INamespace } from "../type/i_namespace.js";

import { ORG as ORGVocabulary } from "../w3/org.js";

export const ORG: INamespace<"http://www.w3.org/ns/org#", typeof ORGVocabulary> = {
  iri: "http://www.w3.org/ns/org#",
  prefix: "org",
  terms: ORGVocabulary
}
