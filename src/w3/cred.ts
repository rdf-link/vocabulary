// See also: https://www.w3.org/TR/vc-data-model-2.0/
// Includes exchangeData from version 2.1, still under development
// Excludes deprecated terms
export const CRED = {
    // Classes
    ConfidenceMethod: "https://www.w3.org/2018/credentials#ConfidenceMethod",
    CredentialEvidence: "https://www.w3.org/2018/credentials#CredentialEvidence",
    CredentialSchema: "https://www.w3.org/2018/credentials#CredentialSchema",
    CredentialStatus: "https://www.w3.org/2018/credentials#CredentialStatus",
    EnvelopedVerifiableCredential: "https://www.w3.org/2018/credentials#EnvelopedVerifiableCredential",
    EnvelopedVerifiablePresentation: "https://www.w3.org/2018/credentials#EnvelopedVerifiablePresentation",
    JsonSchema: "https://www.w3.org/2018/credentials#JsonSchema",
    JsonSchemaCredential: "https://www.w3.org/2018/credentials#JsonSchemaCredential",
    RefreshService: "https://www.w3.org/2018/credentials#RefreshService",
    RenderMethod: "https://www.w3.org/2018/credentials#RenderMethod",
    TermsOfUse: "https://www.w3.org/2018/credentials#TermsOfUse",
    VerifiableCredential: "https://www.w3.org/2018/credentials#VerifiableCredential",
    VerifiableCredentialGraph: "https://www.w3.org/2018/credentials#VerifiableCredentialGraph",
    VerifiablePresentation: "https://www.w3.org/2018/credentials#VerifiablePresentation",
    // Datatypes
    sriString: "https://www.w3.org/2018/credentials#sriString",
    // Properties
    confidenceMethod: "https://www.w3.org/2018/credentials#confidenceMethod",
    credentialSchema: "https://www.w3.org/2018/credentials#credentialSchema",
    credentialStatus: "https://www.w3.org/2018/credentials#credentialStatus",
    credentialSubject: "https://www.w3.org/2018/credentials#credentialSubject",
    digestSRI: "https://www.w3.org/2018/credentials#digestSRI",
    evidence: "https://www.w3.org/2018/credentials#evidence",
    exchangeData: "https://www.w3.org/2018/credentials#exchangeData",
    holder: "https://www.w3.org/2018/credentials#holder",
    issuer: "https://www.w3.org/2018/credentials#issuer",
    jsonSchema: "https://www.w3.org/2018/credentials#jsonSchema",
    refreshService: "https://www.w3.org/2018/credentials#refreshService",
    relatedResource: "https://www.w3.org/2018/credentials#relatedResource",
    renderMethod: "https://www.w3.org/2018/credentials#renderMethod",
    termsOfUse: "https://www.w3.org/2018/credentials#termsOfUse",
    validFrom: "https://www.w3.org/2018/credentials#validFrom",
    validUntil: "https://www.w3.org/2018/credentials#validUntil",
    verifiableCredential: "https://www.w3.org/2018/credentials#verifiableCredential",
} as const;
