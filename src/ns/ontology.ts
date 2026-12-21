import type { INamespace } from "../type/i_namespace.js";

import { ONTOLOGY as ONTOLOGYVocabulary } from "../other/ontology.js";

export const ONTOLOGY: INamespace<"https://ns.rdf.link/ontology/", typeof ONTOLOGYVocabulary> = {
  iri: "https://ns.rdf.link/ontology/",
  prefix: "ontology",
  terms: ONTOLOGYVocabulary
}
