import type { INamespace } from "../type/i_namespace.js";

import { SPDX as SPDXVocabulary } from "../other/spdx.js";

export const SPDX: INamespace<"http://spdx.org/rdf/terms#", typeof SPDXVocabulary> = {
  iri: "http://spdx.org/rdf/terms#",
  prefix: "spdx",
  terms: SPDXVocabulary
}
