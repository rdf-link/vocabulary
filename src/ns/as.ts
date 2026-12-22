import type { INamespace } from "../type/i_namespace.js";

import { AS as ASVocabulary } from "../w3/as.js";

export const AS: INamespace<"https://www.w3.org/ns/activitystreams#", typeof ASVocabulary> = {
  iri: "https://www.w3.org/ns/activitystreams#",
  prefix: "as",
  terms: ASVocabulary
}
