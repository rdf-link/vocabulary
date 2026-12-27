import type { INamespace } from "../type/i_namespace.js";

import { DCMITYPE as DCMITYPEVocabulary } from "../other/dcmitype.js";

export const DCMITYPE: INamespace<"http://purl.org/dc/dcmitype/", typeof DCMITYPEVocabulary> = {
  iri: "http://purl.org/dc/dcmitype/",
  prefix: "dcmitype",
  terms: DCMITYPEVocabulary
}
