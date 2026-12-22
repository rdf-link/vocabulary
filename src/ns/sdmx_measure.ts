import type { INamespace } from "../type/i_namespace.js";

import { SDMX_MEASURE as SDMX_MEASUREVocabulary } from "../other/sdmx_measure.js";

export const SDMX_MEASURE: INamespace<"http://purl.org/linked-data/sdmx/2009/measure#", typeof SDMX_MEASUREVocabulary> = {
  iri: "http://purl.org/linked-data/sdmx/2009/measure#",
  prefix: "sdmx-measure",
  terms: SDMX_MEASUREVocabulary
}
