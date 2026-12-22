import type { INamespace } from "../type/i_namespace.js";

import { RR as RRVocabulary } from "../w3/rr.js";

export const RR: INamespace<"http://www.w3.org/ns/r2rml#", typeof RRVocabulary> = {
  iri: "http://www.w3.org/ns/r2rml#",
  prefix: "rr",
  terms: RRVocabulary
}
