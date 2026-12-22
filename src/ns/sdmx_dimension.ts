import type { INamespace } from "../type/i_namespace.js";

import { SDMX_DIMENSION as SDMX_DIMENSIONVocabulary } from "../other/sdmx_dimension.js";

export const SDMX_DIMENSION: INamespace<"http://purl.org/linked-data/sdmx/2009/dimension#", typeof SDMX_DIMENSIONVocabulary> = {
  iri: "http://purl.org/linked-data/sdmx/2009/dimension#",
  prefix: "sdmx-dimension",
  terms: SDMX_DIMENSIONVocabulary
}
