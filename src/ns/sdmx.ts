import type { INamespace } from "../type/i_namespace.js";

import { SDMX as SDMXVocabulary } from "../other/sdmx.js";

export const SDMX: INamespace<"http://purl.org/linked-data/sdmx#", typeof SDMXVocabulary> = {
  iri: "http://purl.org/linked-data/sdmx#",
  prefix: "sdmx",
  terms: SDMXVocabulary
}
