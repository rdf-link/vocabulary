import type { INamespace } from "../type/i_namespace.js";

import { OA as OAVocabulary } from "../w3/oa.js";

export const OA: INamespace<"http://www.w3.org/ns/oa#", typeof OAVocabulary> = {
  iri: "http://www.w3.org/ns/oa#",
  prefix: "oa",
  terms: OAVocabulary
}
