import type { INamespace } from "../type/i_namespace.js";

import { PROV as PROVVocabulary } from "../w3/prov.js";

export const PROV: INamespace<"http://www.w3.org/ns/prov#", typeof PROVVocabulary> = {
  iri: "http://www.w3.org/ns/prov#",
  prefix: "prov",
  terms: PROVVocabulary
}
