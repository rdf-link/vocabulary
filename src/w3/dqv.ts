// See also: https://www.w3.org/TR/vocab-dqv/
export const DQV = {
    // Classes
    Category: "http://www.w3.org/ns/dqv#Category",
    Dimension: "http://www.w3.org/ns/dqv#Dimension",
    Metric: "http://www.w3.org/ns/dqv#Metric",
    QualityAnnotation: "http://www.w3.org/ns/dqv#QualityAnnotation",
    QualityCertificate: "http://www.w3.org/ns/dqv#QualityCertificate",
    QualityMeasurement: "http://www.w3.org/ns/dqv#QualityMeasurement",
    QualityMeasurementDataset: "http://www.w3.org/ns/dqv#QualityMeasurementDataset",
    QualityMetadata: "http://www.w3.org/ns/dqv#QualityMetadata",
    QualityPolicy: "http://www.w3.org/ns/dqv#QualityPolicy",
    UserQualityFeedback: "http://www.w3.org/ns/dqv#UserQualityFeedback",
    // Properties
    computedOn: "http://www.w3.org/ns/dqv#computedOn",
    expectedDataType: "http://www.w3.org/ns/dqv#expectedDataType",
    hasQualityAnnotation: "http://www.w3.org/ns/dqv#hasQualityAnnotation",
    hasQualityMeasurement: "http://www.w3.org/ns/dqv#hasQualityMeasurement",
    hasQualityMetadata: "http://www.w3.org/ns/dqv#hasQualityMetadata",
    inCategory: "http://www.w3.org/ns/dqv#inCategory",
    inDimension: "http://www.w3.org/ns/dqv#inDimension",
    isMeasurementOf: "http://www.w3.org/ns/dqv#isMeasurementOf",
    value: "http://www.w3.org/ns/dqv#value",
    // Instances of Dimension
    precision: "http://www.w3.org/ns/dqv#precision",
    // Instances of oa:Motivation
    qualityAssessment: "http://www.w3.org/ns/dqv#qualityAssessment",
} as const;
