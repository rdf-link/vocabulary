import { XSD } from "../core/xsd.js";

export const DATATYPE = {
  RDF: {
    HTML: "http://www.w3.org/1999/02/22-rdf-syntax-ns#HTML",
    JSON: "http://www.w3.org/1999/02/22-rdf-syntax-ns#JSON",
    langString: "http://www.w3.org/1999/02/22-rdf-syntax-ns#langString",
    PlainLiteral: "http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral",
    XMLLiteral: "http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral",
  },
  XSD,
} as const;
