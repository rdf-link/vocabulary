import type { INamespace } from "../type/i_namespace.js";

import { BSL as BSLVocabulary } from "../w3/bsl.js";

export const BSL: INamespace<"https://www.w3.org/ns/credentials/status#", typeof BSLVocabulary> = {
  iri: "https://www.w3.org/ns/credentials/status#",
  prefix: "bsl",
  terms: BSLVocabulary
}
