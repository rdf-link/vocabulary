import type { INamespace } from "../type/i_namespace.js";

import { VOID as VOIDVocabulary } from "../w3/void.js";

export const VOID: INamespace<"http://rdfs.org/ns/void#", typeof VOIDVocabulary> = {
  iri: "http://rdfs.org/ns/void#",
  prefix: "void",
  terms: VOIDVocabulary
}
