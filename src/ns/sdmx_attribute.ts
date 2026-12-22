import type { INamespace } from "../type/i_namespace.js";

import { SDMX_ATTRIBUTE as SDMX_ATTRIBUTEVocabulary } from "../other/sdmx_attribute.js";

export const SDMX_ATTRIBUTE: INamespace<"http://purl.org/linked-data/sdmx/2009/attribute#", typeof SDMX_ATTRIBUTEVocabulary> = {
  iri: "http://purl.org/linked-data/sdmx/2009/attribute#",
  prefix: "sdmx-attribute",
  terms: SDMX_ATTRIBUTEVocabulary
}
