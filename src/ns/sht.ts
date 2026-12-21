import type { INamespace } from "../type/i_namespace.js";

import { SHT as SHTVocabulary } from "../w3/sht.js";

export const SHT: INamespace<"http://www.w3.org/ns/shacl-test#", typeof SHTVocabulary> = {
  iri: "http://www.w3.org/ns/shacl-test#",
  prefix: "sht",
  terms: SHTVocabulary
}
