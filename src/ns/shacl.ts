import type { INamespace } from "../type/i_namespace.js";

import { SHACL as SHACLVocabulary } from "../w3/shacl.js";

export const SHACL: INamespace<"http://www.w3.org/ns/shacl#", typeof SHACLVocabulary> = {
  iri: "http://www.w3.org/ns/shacl#",
  prefix: "shacl",
  terms: SHACLVocabulary
}
