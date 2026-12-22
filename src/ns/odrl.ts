import type { INamespace } from "../type/i_namespace.js";

import { ODRL as ODRLVocabulary } from "../w3/odrl.js";

export const ODRL: INamespace<"http://www.w3.org/ns/odrl/2/", typeof ODRLVocabulary> = {
  iri: "http://www.w3.org/ns/odrl/2/",
  prefix: "odrl",
  terms: ODRLVocabulary
}
