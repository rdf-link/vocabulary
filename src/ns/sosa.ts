import type { INamespace } from "../type/i_namespace.js";

import { SOSA as SOSAVocabulary } from "../w3/sosa.js";

export const SOSA: INamespace<"http://www.w3.org/ns/sosa/", typeof SOSAVocabulary> = {
  iri: "http://www.w3.org/ns/sosa/",
  prefix: "sosa",
  terms: SOSAVocabulary
}
