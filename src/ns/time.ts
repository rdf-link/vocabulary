import type { INamespace } from "../type/i_namespace.js";

import { TIME as TIMEVocabulary } from "../w3/time.js";

export const TIME: INamespace<"http://www.w3.org/2006/time#", typeof TIMEVocabulary> = {
  iri: "http://www.w3.org/2006/time#",
  prefix: "time",
  terms: TIMEVocabulary
}
