import type { INamespace } from "../type/i_namespace.js";

import { SOLID as SOLIDVocabulary } from "../w3/solid.js";

export const SOLID: INamespace<"http://www.w3.org/ns/solid/terms#", typeof SOLIDVocabulary> = {
  iri: "http://www.w3.org/ns/solid/terms#",
  prefix: "solid",
  terms: SOLIDVocabulary
}
