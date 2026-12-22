import type { INamespace } from "../type/i_namespace.js";

import { ACP as ACPVocabulary } from "../w3/acp.js";

export const ACP: INamespace<"http://www.w3.org/ns/solid/acp#", typeof ACPVocabulary> = {
  iri: "http://www.w3.org/ns/solid/acp#",
  prefix: "acp",
  terms: ACPVocabulary
}
