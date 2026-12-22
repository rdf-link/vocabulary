import type { INamespace } from "../type/i_namespace.js";

import { CC as CCVocabulary } from "../other/cc.js";

export const CC: INamespace<"http://creativecommons.org/ns#", typeof CCVocabulary> = {
  iri: "http://creativecommons.org/ns#",
  prefix: "cc",
  terms: CCVocabulary
}
