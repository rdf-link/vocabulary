import type { INamespace } from "../type/i_namespace.js";

import { MF as MFVocabulary } from "../w3/mf.js";

export const MF: INamespace<"http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#", typeof MFVocabulary> = {
  iri: "http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#",
  prefix: "mf",
  terms: MFVocabulary
}
