import type { INamespace } from "../type/i_namespace.js";

import { SDMX_CODE as SDMX_CODEVocabulary } from "../other/sdmx_code.js";

export const SDMX_CODE: INamespace<"http://purl.org/linked-data/sdmx/2009/code#", typeof SDMX_CODEVocabulary> = {
  iri: "http://purl.org/linked-data/sdmx/2009/code#",
  prefix: "sdmx-code",
  terms: SDMX_CODEVocabulary
}
