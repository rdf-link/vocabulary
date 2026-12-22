import type { INamespace } from "../type/i_namespace.js";

import { HYDRA as HYDRAVocabulary } from "../w3/hydra.js";

export const HYDRA: INamespace<"http://www.w3.org/ns/hydra/core#", typeof HYDRAVocabulary> = {
  iri: "http://www.w3.org/ns/hydra/core#",
  prefix: "hydra",
  terms: HYDRAVocabulary
}
