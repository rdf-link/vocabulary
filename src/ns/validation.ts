import type { INamespace } from "../type/i_namespace.js";

import { VALIDATION as VALIDATIONVocabulary } from "../link/validation.js";

export const VALIDATION: INamespace<"https://ns.rdf.link/validation/", typeof VALIDATIONVocabulary> = {
  iri: "https://ns.rdf.link/validation/",
  prefix: "validation",
  terms: VALIDATIONVocabulary
}
