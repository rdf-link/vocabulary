import type { INamespace } from "../type/i_namespace.js";

import { VANN as VANNVocabulary } from "../other/vann.js";

export const VANN: INamespace<"http://purl.org/vocab/vann/", typeof VANNVocabulary> = {
  iri: "http://purl.org/vocab/vann/",
  prefix: "vann",
  terms: VANNVocabulary
}
