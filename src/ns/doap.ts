import type { INamespace } from "../type/i_namespace.js";

import { DOAP as DOAPVocabulary } from "../other/doap.js";

export const DOAP: INamespace<"http://usefulinc.com/ns/doap#", typeof DOAPVocabulary> = {
  iri: "http://usefulinc.com/ns/doap#",
  prefix: "doap",
  terms: DOAPVocabulary
}
