import type { INamespace } from "../type/i_namespace.js";

import { SDMX_METADATA as SDMX_METADATAVocabulary } from "../other/sdmx_metadata.js";

export const SDMX_METADATA: INamespace<"http://purl.org/linked-data/sdmx/2009/metadata#", typeof SDMX_METADATAVocabulary> = {
  iri: "http://purl.org/linked-data/sdmx/2009/metadata#",
  prefix: "sdmx-metadata",
  terms: SDMX_METADATAVocabulary
}
