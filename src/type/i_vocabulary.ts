export type IVocabulary<BaseIri extends string, Term extends string = string> = {
    [K in Term]: `${BaseIri}${K}`
}
