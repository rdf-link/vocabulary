import type { INamespace } from "../type/i_namespace.js";

import { SDMX_SUBJECT as SDMX_SUBJECTVocabulary } from "../other/sdmx_subject.js";

export const SDMX_SUBJECT: INamespace<"http://purl.org/linked-data/sdmx/2009/subject#", typeof SDMX_SUBJECTVocabulary> = {
  iri: "http://purl.org/linked-data/sdmx/2009/subject#",
  prefix: "sdmx-subject",
  terms: SDMX_SUBJECTVocabulary
}
