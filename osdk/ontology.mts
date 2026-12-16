import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRhinitisIntake = defineObject({
  apiName: "RhinitisIntake",
  displayName: "Rhinitis Intake Record",
  pluralDisplayName: "Rhinitis Intake Records",
  description: "Initial patient intake record capturing symptom profile, duration, and prior-treatment history for one of the five mitate conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    symptomOnset: ts(),
    conditionCode: str(),
    symptomSeverity: int(),
    priorTreatmentCount: int(),
    consentObtained: bool(),
    intakeTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticOrder = defineObject({
  apiName: "DiagnosticOrder",
  displayName: "Diagnostic Order",
  pluralDisplayName: "Diagnostic Orders",
  description: "Order placed by the mitate actor to request specific diagnostic tests based on triage verdict and condition sub-ADR.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderTimestamp: ts(),
    testPanelCode: str(),
    urgencyLevel: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticResult = defineObject({
  apiName: "DiagnosticResult",
  displayName: "Diagnostic Result",
  pluralDisplayName: "Diagnostic Results",
  description: "Result record returned from diagnostic testing, containing findings, biomarker values, and clinician interpretation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resultTimestamp: ts(),
    biomarkerValue: dbl(),
    findingsSummary: str(),
    isAbnormal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageVerdict = defineObject({
  apiName: "TriageVerdict",
  displayName: "Triage Verdict",
  pluralDisplayName: "Triage Verdicts",
  description: "Clinical triage decision issued by the mitate actor determining routing path, urgency, and condition classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictTimestamp: ts(),
    routingPath: str(),
    conditionClassification: str(),
    escalationRequired: bool(),
    confidenceScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentPlan = defineObject({
  apiName: "TreatmentPlan",
  displayName: "Treatment Plan",
  pluralDisplayName: "Treatment Plans",
  description: "Treatment plan generated by the mitate actor specifying therapeutic interventions, medication regimens, and follow-up intervals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTimestamp: ts(),
    medicationRegimen: str(),
    followUpIntervalDays: int(),
    silenMitateReviewRequired: bool(),
    treatmentDurationDays: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutcomeFollowup = defineObject({
  apiName: "OutcomeFollowup",
  displayName: "Outcome Follow-up Record",
  pluralDisplayName: "Outcome Follow-up Records",
  description: "Post-treatment follow-up record tracking patient outcomes, symptom resolution, and whether the treatment plan achieved its goals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    followupTimestamp: ts(),
    symptomResolutionScore: dbl(),
    adverseEventOccurred: bool(),
    outcomeNotes: str(),
    planAdherenceScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeHasDiagnosticOrder = defineLink({
  apiName: "intakeHasDiagnosticOrder",
  one: {
    object: objRhinitisIntake,
    metadata: {
      apiName: "diagnosticOrders",
      displayName: "diagnosticOrders",
      pluralDisplayName: "diagnosticOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticOrder,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiagnosticOrderYieldsResult = defineLink({
  apiName: "diagnosticOrderYieldsResult",
  one: {
    object: objDiagnosticOrder,
    metadata: {
      apiName: "results",
      displayName: "results",
      pluralDisplayName: "results",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticResult,
    metadata: {
      apiName: "sourceOrder",
      displayName: "sourceOrder",
      pluralDisplayName: "sourceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiagnosticResultInformsVerdict = defineLink({
  apiName: "diagnosticResultInformsVerdict",
  one: {
    object: objDiagnosticResult,
    metadata: {
      apiName: "informedVerdicts",
      displayName: "informedVerdicts",
      pluralDisplayName: "informedVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriageVerdict,
    metadata: {
      apiName: "sourceResult",
      displayName: "sourceResult",
      pluralDisplayName: "sourceResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriageVerdictDrivesTreatment = defineLink({
  apiName: "triageVerdictDrivesTreatment",
  one: {
    object: objTriageVerdict,
    metadata: {
      apiName: "treatmentPlans",
      displayName: "treatmentPlans",
      pluralDisplayName: "treatmentPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentPlan,
    metadata: {
      apiName: "drivingVerdict",
      displayName: "drivingVerdict",
      pluralDisplayName: "drivingVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentPlanTracksOutcome = defineLink({
  apiName: "treatmentPlanTracksOutcome",
  one: {
    object: objTreatmentPlan,
    metadata: {
      apiName: "followupRecords",
      displayName: "followupRecords",
      pluralDisplayName: "followupRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutcomeFollowup,
    metadata: {
      apiName: "trackedPlan",
      displayName: "trackedPlan",
      pluralDisplayName: "trackedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mitateDiagnosticRoutingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mitateDiagnosticRoutingGovernedRecords",
      displayName: "mitateDiagnosticRoutingGovernedRecords",
      pluralDisplayName: "mitateDiagnosticRoutingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRhinitisIntake,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mitateDiagnosticRoutingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mitateDiagnosticRoutingDomainItems",
      displayName: "mitateDiagnosticRoutingDomainItems",
      pluralDisplayName: "mitateDiagnosticRoutingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRhinitisIntake,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordRhinitisIntake = defineCreateObjectAction({
  objectType: objRhinitisIntake,
  apiName: "record-rhinitis-intake",
  displayName: "Record Rhinitis Intake",
  description: "Creates a new RhinitisIntake record capturing patient symptom profile, condition code, and consent status for the mitate diagnostic routing pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    symptomOnset: reqTs(),
    conditionCode: reqStr(),
    symptomSeverity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceDiagnosticOrder = defineCreateObjectAction({
  objectType: objDiagnosticOrder,
  apiName: "place-diagnostic-order",
  displayName: "Place Diagnostic Order",
  description: "Issues a diagnostic order linked to a triage verdict, specifying the test panel and urgency level under the governed execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderTimestamp: reqTs(),
    testPanelCode: reqStr(),
    urgencyLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogDiagnosticResult = defineCreateObjectAction({
  objectType: objDiagnosticResult,
  apiName: "log-diagnostic-result",
  displayName: "Log Diagnostic Result",
  description: "Records a diagnostic result including biomarker values and findings summary, binding the validation digest for execution-mode admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resultTimestamp: reqTs(),
    biomarkerValue: reqDbl(),
    findingsSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueTriageVerdict = defineCreateObjectAction({
  objectType: objTriageVerdict,
  apiName: "issue-triage-verdict",
  displayName: "Issue Triage Verdict",
  description: "Issues a triage verdict that classifies the patient condition, determines routing path, and flags whether emergency escalation is required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictTimestamp: reqTs(),
    routingPath: reqStr(),
    conditionClassification: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateTreatmentPlan = defineCreateObjectAction({
  objectType: objTreatmentPlan,
  apiName: "create-treatment-plan",
  displayName: "Create Treatment Plan",
  description: "Generates a treatment plan with medication regimen, follow-up intervals, and optional Silen mitate review requirement based on the triage verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTimestamp: reqTs(),
    medicationRegimen: reqStr(),
    followUpIntervalDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordOutcomeFollowup = defineCreateObjectAction({
  objectType: objOutcomeFollowup,
  apiName: "record-outcome-followup",
  displayName: "Record Outcome Follow-up",
  description: "Logs a post-treatment follow-up record tracking symptom resolution, adverse events, and plan adherence for the associated treatment plan.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    followupTimestamp: reqTs(),
    symptomResolutionScore: reqDbl(),
    adverseEventOccurred: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
