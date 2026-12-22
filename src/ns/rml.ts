import type { INamespace } from "../type/i_namespace.js";

import { RML as RMLVocabulary } from "../other/rml.js";

export const RML: INamespace<"http://w3id.org/rml/", typeof RMLVocabulary> = {
  iri: "http://w3id.org/rml/",
  prefix: "rml",
  terms: RMLVocabulary
}
