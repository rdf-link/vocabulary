import type { INamespace } from "../type/i_namespace.js";

import { DCAT as DCATVocabulary } from "../w3/dcat.js";

export const DCAT: INamespace<"http://www.w3.org/ns/dcat#", typeof DCATVocabulary> = {
  iri: "http://www.w3.org/ns/dcat#",
  prefix: "dcat",
  terms: DCATVocabulary
}
