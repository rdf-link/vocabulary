import type { INamespace } from "../type/i_namespace.js";

import { DQV as DQVVocabulary } from "../w3/dqv.js";

export const DQV: INamespace<"http://www.w3.org/ns/dqv#", typeof DQVVocabulary> = {
  iri: "http://www.w3.org/ns/dqv#",
  prefix: "dqv",
  terms: DQVVocabulary
}
