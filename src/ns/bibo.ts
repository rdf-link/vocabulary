import type { INamespace } from "../type/i_namespace.js";

import { BIBO as BIBOVocabulary } from "../other/bibo.js";

export const BIBO: INamespace<"http://purl.org/ontology/bibo/", typeof BIBOVocabulary> = {
  iri: "http://purl.org/ontology/bibo/",
  prefix: "bibo",
  terms: BIBOVocabulary
}
