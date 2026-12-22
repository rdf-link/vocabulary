import type { INamespace } from "../type/i_namespace.js";

import { DID as DIDVocabulary } from "../w3/did.js";

export const DID: INamespace<"https://www.w3.org/ns/did#", typeof DIDVocabulary> = {
  iri: "https://www.w3.org/ns/did#",
  prefix: "did",
  terms: DIDVocabulary
}
