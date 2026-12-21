import type { IVocabulary } from "./i_vocabulary.js";

export interface INamespace<BaseIri extends string, Vocabulary extends IVocabulary<BaseIri, Extract<keyof Vocabulary, string>>> {
    iri: BaseIri;
    prefix: string;
    terms: Vocabulary;
}
