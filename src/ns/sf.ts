import type { INamespace } from "../type/i_namespace.js";

import { SF as SFVocabulary } from "../other/sf.js";

export const SF: INamespace<"http://www.opengis.net/ont/sf#", typeof SFVocabulary> = {
  iri: "http://www.opengis.net/ont/sf#",
  prefix: "sf",
  terms: SFVocabulary
}
