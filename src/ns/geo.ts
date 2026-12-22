import type { INamespace } from "../type/i_namespace.js";

import { GEO as GEOVocabulary } from "../other/geo.js";

export const GEO: INamespace<"http://www.opengis.net/ont/geosparql#", typeof GEOVocabulary> = {
  iri: "http://www.opengis.net/ont/geosparql#",
  prefix: "geo",
  terms: GEOVocabulary
}
