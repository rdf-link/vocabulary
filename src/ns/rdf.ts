import type { INamespace } from "../type/i_namespace.js";

import { RDF as RDFVocabulary } from "../core/rdf.js";

// `a` is an alias of `type`, so it is the one term whose value does not end with its key
type RDFNamespace = INamespace<"http://www.w3.org/1999/02/22-rdf-syntax-ns#", Omit<typeof RDFVocabulary, "a">>
  & { terms: typeof RDFVocabulary };

export const RDF: RDFNamespace = {
  iri: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  prefix: "rdf",
  terms: RDFVocabulary
}
