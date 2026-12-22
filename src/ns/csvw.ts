import type { INamespace } from "../type/i_namespace.js";

import { CSVW as CSVWVocabulary } from "../w3/csvw.js";

export const CSVW: INamespace<"http://www.w3.org/ns/csvw#", typeof CSVWVocabulary> = {
  iri: "http://www.w3.org/ns/csvw#",
  prefix: "csvw",
  terms: CSVWVocabulary
}
