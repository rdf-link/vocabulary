import type { INamespace } from "../type/i_namespace.js";

import { FILE as FILEVocabulary } from "../link/file.js";

export const FILE: INamespace<"https://ns.rdf.link/file/", typeof FILEVocabulary> = {
  iri: "https://ns.rdf.link/file/",
  prefix: "file",
  terms: FILEVocabulary
}
