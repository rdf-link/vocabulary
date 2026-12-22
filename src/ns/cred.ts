import type { INamespace } from "../type/i_namespace.js";

import { CRED as CREDVocabulary } from "../w3/cred.js";

export const CRED: INamespace<"https://www.w3.org/2018/credentials#", typeof CREDVocabulary> = {
  iri: "https://www.w3.org/2018/credentials#",
  prefix: "cred",
  terms: CREDVocabulary
}
