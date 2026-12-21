import type { INamespace } from "../type/i_namespace.js";

import { DC as DCVocabulary } from "../other/dc.js";

export const DC: INamespace<"http://purl.org/dc/terms/", typeof DCVocabulary> = {
  iri: "http://purl.org/dc/terms/",
  prefix: "dc",
  terms: DCVocabulary
}
