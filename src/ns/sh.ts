import type { INamespace } from "../type/i_namespace.js";

import { SH as SHVocabulary } from "../w3/sh.js";

export const SH: INamespace<"http://www.w3.org/ns/shacl#", typeof SHVocabulary> = {
  iri: "http://www.w3.org/ns/shacl#",
  prefix: "sh",
  terms: SHVocabulary
}
