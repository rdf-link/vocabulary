import type { INamespace } from "../type/i_namespace.js";

import { ADMS as ADMSVocabulary } from "../w3/adms.js";

export const ADMS: INamespace<"http://www.w3.org/ns/adms#", typeof ADMSVocabulary> = {
  iri: "http://www.w3.org/ns/adms#",
  prefix: "adms",
  terms: ADMSVocabulary
}
