import type { INamespace } from "../type/i_namespace.js";

import { SPACE as SPACEVocabulary } from "../w3/space.js";

export const SPACE: INamespace<"http://www.w3.org/ns/pim/space#", typeof SPACEVocabulary> = {
  iri: "http://www.w3.org/ns/pim/space#",
  prefix: "space",
  terms: SPACEVocabulary
}
