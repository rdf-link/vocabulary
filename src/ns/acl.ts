import type { INamespace } from "../type/i_namespace.js";

import { ACL as ACLVocabulary } from "../w3/acl.js";

export const ACL: INamespace<"http://www.w3.org/ns/auth/acl#", typeof ACLVocabulary> = {
  iri: "http://www.w3.org/ns/auth/acl#",
  prefix: "acl",
  terms: ACLVocabulary
}
