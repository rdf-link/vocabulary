// See also: https://solidproject.org/TR/wac
// Excludes defaultForNew, obsolete in https://www.w3.org/ns/auth/acl in favour of default
export const ACL = {
    // Classes
    Access: "http://www.w3.org/ns/auth/acl#Access",
    Append: "http://www.w3.org/ns/auth/acl#Append",
    AuthenticatedAgent: "http://www.w3.org/ns/auth/acl#AuthenticatedAgent",
    Authorization: "http://www.w3.org/ns/auth/acl#Authorization",
    Control: "http://www.w3.org/ns/auth/acl#Control",
    Origin: "http://www.w3.org/ns/auth/acl#Origin",
    Read: "http://www.w3.org/ns/auth/acl#Read",
    Write: "http://www.w3.org/ns/auth/acl#Write",
    // Properties
    accessControl: "http://www.w3.org/ns/auth/acl#accessControl",
    accessTo: "http://www.w3.org/ns/auth/acl#accessTo",
    accessToClass: "http://www.w3.org/ns/auth/acl#accessToClass",
    agent: "http://www.w3.org/ns/auth/acl#agent",
    agentClass: "http://www.w3.org/ns/auth/acl#agentClass",
    agentGroup: "http://www.w3.org/ns/auth/acl#agentGroup",
    default: "http://www.w3.org/ns/auth/acl#default",
    delegates: "http://www.w3.org/ns/auth/acl#delegates",
    mode: "http://www.w3.org/ns/auth/acl#mode",
    origin: "http://www.w3.org/ns/auth/acl#origin",
    owner: "http://www.w3.org/ns/auth/acl#owner",
} as const;
