import type { INamespace } from "../type/i_namespace.js";

import { VS as VSVocabulary } from "../w3/vs.js";

export const VS: INamespace<"http://www.w3.org/2003/06/sw-vocab-status/ns#", typeof VSVocabulary> = {
  iri: "http://www.w3.org/2003/06/sw-vocab-status/ns#",
  prefix: "vs",
  terms: VSVocabulary
}
