import type { INamespace } from "../type/i_namespace.js";

import { DPROD as DPRODVocabulary } from "../other/dprod.js";

export const DPROD: INamespace<"https://www.omg.org/spec/DPROD/dprod/", typeof DPRODVocabulary> = {
  iri: "https://www.omg.org/spec/DPROD/dprod/",
  prefix: "dprod",
  terms: DPRODVocabulary
}
