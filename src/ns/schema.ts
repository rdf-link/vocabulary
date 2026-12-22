import type { INamespace } from "../type/i_namespace.js";

import { SCHEMA as SCHEMAVocabulary } from "../other/schema.js";

export const SCHEMA: INamespace<"https://schema.org/", typeof SCHEMAVocabulary> = {
  iri: "https://schema.org/",
  prefix: "schema",
  terms: SCHEMAVocabulary
}
