import type { INamespace } from "../type/i_namespace.js";

import { PAGE as PAGEVocabulary } from "../link/page.js";

export const PAGE: INamespace<"https://ns.rdf.link/page/", typeof PAGEVocabulary> = {
  iri: "https://ns.rdf.link/page/",
  prefix: "page",
  terms: PAGEVocabulary
}
