import type { INamespace } from "../type/i_namespace.js";

import { SITE as SITEVocabulary } from "../link/site.js";

export const SITE: INamespace<"https://ns.rdf.link/site/", typeof SITEVocabulary> = {
  iri: "https://ns.rdf.link/site/",
  prefix: "site",
  terms: SITEVocabulary
}
