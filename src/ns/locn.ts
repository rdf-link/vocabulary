import type { INamespace } from "../type/i_namespace.js";

import { LOCN as LOCNVocabulary } from "../w3/locn.js";

export const LOCN: INamespace<"http://www.w3.org/ns/locn#", typeof LOCNVocabulary> = {
  iri: "http://www.w3.org/ns/locn#",
  prefix: "locn",
  terms: LOCNVocabulary
}
