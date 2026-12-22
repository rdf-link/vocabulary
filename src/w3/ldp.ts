// See also: https://www.w3.org/TR/ldp/
// Follows https://www.w3.org/ns/ldp, which adds terms from https://www.w3.org/TR/ldp-paging/ and https://www.w3.org/TR/ldn/
// Excludes PreferEmptyContainer, an archaic alias of PreferMinimalContainer
export const LDP = {
    // Classes
    BasicContainer: "http://www.w3.org/ns/ldp#BasicContainer",
    Container: "http://www.w3.org/ns/ldp#Container",
    DirectContainer: "http://www.w3.org/ns/ldp#DirectContainer",
    IndirectContainer: "http://www.w3.org/ns/ldp#IndirectContainer",
    NonRDFSource: "http://www.w3.org/ns/ldp#NonRDFSource",
    Page: "http://www.w3.org/ns/ldp#Page",
    PageSortCriterion: "http://www.w3.org/ns/ldp#PageSortCriterion",
    RDFSource: "http://www.w3.org/ns/ldp#RDFSource",
    Resource: "http://www.w3.org/ns/ldp#Resource",
    // Properties
    constrainedBy: "http://www.w3.org/ns/ldp#constrainedBy",
    contains: "http://www.w3.org/ns/ldp#contains",
    hasMemberRelation: "http://www.w3.org/ns/ldp#hasMemberRelation",
    inbox: "http://www.w3.org/ns/ldp#inbox",
    insertedContentRelation: "http://www.w3.org/ns/ldp#insertedContentRelation",
    isMemberOfRelation: "http://www.w3.org/ns/ldp#isMemberOfRelation",
    member: "http://www.w3.org/ns/ldp#member",
    membershipResource: "http://www.w3.org/ns/ldp#membershipResource",
    pageSequence: "http://www.w3.org/ns/ldp#pageSequence",
    pageSortCollation: "http://www.w3.org/ns/ldp#pageSortCollation",
    pageSortCriteria: "http://www.w3.org/ns/ldp#pageSortCriteria",
    pageSortOrder: "http://www.w3.org/ns/ldp#pageSortOrder",
    pageSortPredicate: "http://www.w3.org/ns/ldp#pageSortPredicate",
    // Individuals
    Ascending: "http://www.w3.org/ns/ldp#Ascending",
    Descending: "http://www.w3.org/ns/ldp#Descending",
    MemberSubject: "http://www.w3.org/ns/ldp#MemberSubject",
    PreferContainment: "http://www.w3.org/ns/ldp#PreferContainment",
    PreferMembership: "http://www.w3.org/ns/ldp#PreferMembership",
    PreferMinimalContainer: "http://www.w3.org/ns/ldp#PreferMinimalContainer",
} as const;
