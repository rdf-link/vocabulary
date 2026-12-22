import type { INamespace } from "../type/i_namespace.js";

import { GEOP as GEOPVocabulary } from "../w3/geop.js";

export const GEOP: INamespace<"http://www.w3.org/2003/01/geo/wgs84_pos#", typeof GEOPVocabulary> = {
  iri: "http://www.w3.org/2003/01/geo/wgs84_pos#",
  prefix: "geop",
  terms: GEOPVocabulary
}
