import type { INamespace } from "../type/i_namespace.js";

import { FORMATS as FORMATSVocabulary } from "../w3/formats.js";

export const FORMATS: INamespace<"http://www.w3.org/ns/formats/", typeof FORMATSVocabulary> = {
  iri: "http://www.w3.org/ns/formats/",
  prefix: "formats",
  terms: FORMATSVocabulary
}
