import type { INamespace } from "../type/i_namespace.js";

import { RESOURCE as RESOURCEVocabulary } from "../link/resource.js";

export const RESOURCE: INamespace<"https://ns.rdf.link/resource/", typeof RESOURCEVocabulary> = {
  iri: "https://ns.rdf.link/resource/",
  prefix: "resource",
  terms: RESOURCEVocabulary
}
