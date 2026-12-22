import type { INamespace } from "../type/i_namespace.js";

import { PROF as PROFVocabulary } from "../w3/prof.js";

export const PROF: INamespace<"http://www.w3.org/ns/dx/prof/", typeof PROFVocabulary> = {
  iri: "http://www.w3.org/ns/dx/prof/",
  prefix: "prof",
  terms: PROFVocabulary
}
