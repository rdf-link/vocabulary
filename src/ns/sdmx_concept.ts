import type { INamespace } from "../type/i_namespace.js";

import { SDMX_CONCEPT as SDMX_CONCEPTVocabulary } from "../other/sdmx_concept.js";

export const SDMX_CONCEPT: INamespace<"http://purl.org/linked-data/sdmx/2009/concept#", typeof SDMX_CONCEPTVocabulary> = {
  iri: "http://purl.org/linked-data/sdmx/2009/concept#",
  prefix: "sdmx-concept",
  terms: SDMX_CONCEPTVocabulary
}
