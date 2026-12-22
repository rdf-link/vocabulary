import type { INamespace } from "../type/i_namespace.js";

import { QB as QBVocabulary } from "../w3/qb.js";

export const QB: INamespace<"http://purl.org/linked-data/cube#", typeof QBVocabulary> = {
  iri: "http://purl.org/linked-data/cube#",
  prefix: "qb",
  terms: QBVocabulary
}
