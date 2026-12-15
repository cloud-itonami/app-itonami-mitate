import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-mitate under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRhinitisIntake = defineObject({
  apiName: "RhinitisIntake",
  displayName: "Rhinitis Intake Record",
  pluralDisplayName: "Rhinitis Intake Records",
  description: "Initial patient intake record capturing symptom profile, duration, and environmental triggers for a rhinitis presentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    symptomOnsetDate: ts(),
    symptomSeverityScore: int(),
    environmentalTriggerList: str(),
    priorTreatmentHistory: bool(),
    intakeTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageVerdict = defineObject({
  apiName: "TriageVerdict",
  displayName: "Triage Verdict",
  pluralDisplayName: "Triage Verdicts",
  description: "Triage decision record that classifies the rhinitis presentation into one of the five condition sub-ADRs or flags for emergency escalation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conditionCode: str(),
    urgencyLevel: int(),
    triageTimestamp: ts(),
    isEmergencyEscalation: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticOrder = defineObject({
  apiName: "DiagnosticOrder",
  displayName: "Diagnostic Order",
  pluralDisplayName: "Diagnostic Orders",
  description: "Diagnostic order record specifying imaging, lab, or functional tests required to confirm or rule out a diagnosed condition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderTimestamp: ts(),
    testCategory: str(),
    isUrgent: bool(),
    estimatedTurnaroundHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticResult = defineObject({
  apiName: "DiagnosticResult",
  displayName: "Diagnostic Result",
  pluralDisplayName: "Diagnostic Results",
  description: "Result record from a completed diagnostic test, including findings, measurements, and clinical interpretation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resultTimestamp: ts(),
    clinicalFindings: str(),
    measurementValue: dbl(),
    isAbnormal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentPlan = defineObject({
  apiName: "TreatmentPlan",
  displayName: "Treatment Plan",
  pluralDisplayName: "Treatment Plans",
  description: "Treatment plan record outlining pharmacological, surgical, or behavioral interventions prescribed for the diagnosed condition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTimestamp: ts(),
    treatmentModality: str(),
    expectedDurationDays: int(),
    isReferredToSpecialist: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutcomeFollowup = defineObject({
  apiName: "OutcomeFollowup",
  displayName: "Outcome Follow-up",
  pluralDisplayName: "Outcome Follow-ups",
  description: "Follow-up record tracking patient outcomes after treatment initiation, including symptom trajectory and adherence assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    followupTimestamp: ts(),
    symptomImprovementScore: dbl(),
    treatmentAdherenceScore: int(),
    requiresEscalation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeToTriage = defineLink({
  apiName: "intakeToTriage",
  one: {
    object: objRhinitisIntake,
    metadata: {
      apiName: "triageVerdicts",
      displayName: "triageVerdicts",
      pluralDisplayName: "triageVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriageVerdict,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriageToDiagnosticOrder = defineLink({
  apiName: "triageToDiagnosticOrder",
  one: {
    object: objTriageVerdict,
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
      apiName: "triageVerdict",
      displayName: "triageVerdict",
      pluralDisplayName: "triageVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiagnosticOrderToResult = defineLink({
  apiName: "diagnosticOrderToResult",
  one: {
    object: objDiagnosticOrder,
    metadata: {
      apiName: "diagnosticResults",
      displayName: "diagnosticResults",
      pluralDisplayName: "diagnosticResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticResult,
    metadata: {
      apiName: "diagnosticOrder",
      displayName: "diagnosticOrder",
      pluralDisplayName: "diagnosticOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResultToTreatmentPlan = defineLink({
  apiName: "resultToTreatmentPlan",
  one: {
    object: objDiagnosticResult,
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
      apiName: "diagnosticResult",
      displayName: "diagnosticResult",
      pluralDisplayName: "diagnosticResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentPlanToFollowup = defineLink({
  apiName: "treatmentPlanToFollowup",
  one: {
    object: objTreatmentPlan,
    metadata: {
      apiName: "outcomeFollowups",
      displayName: "outcomeFollowups",
      pluralDisplayName: "outcomeFollowups",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutcomeFollowup,
    metadata: {
      apiName: "treatmentPlan",
      displayName: "treatmentPlan",
      pluralDisplayName: "treatmentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordRhinitisIntake = defineCreateObjectAction({
  objectType: objRhinitisIntake,
  apiName: "record-rhinitis-intake",
  displayName: "Record Rhinitis Intake",
  description: "Create a new rhinitis intake record capturing patient symptom profile and environmental triggers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    symptomOnsetDate: reqTs(),
    symptomSeverityScore: reqInt(),
    environmentalTriggerList: reqStr(),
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
  description: "Classify a rhinitis presentation into one of the five condition sub-ADRs and assign urgency level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conditionCode: reqStr(),
    urgencyLevel: reqInt(),
    triageTimestamp: reqTs(),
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
  description: "Order diagnostic tests (imaging, lab, allergen panel) to confirm or rule out a triaged condition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderTimestamp: reqTs(),
    testCategory: reqStr(),
    isUrgent: reqBool(),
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
  description: "Record the outcome of a completed diagnostic test including clinical findings and measurements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resultTimestamp: reqTs(),
    clinicalFindings: reqStr(),
    measurementValue: reqDbl(),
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
  description: "Formulate a treatment plan based on diagnostic results and condition-specific sub-ADR guidelines.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTimestamp: reqTs(),
    treatmentModality: reqStr(),
    expectedDurationDays: reqInt(),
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
  description: "Track patient outcomes post-treatment including symptom improvement and adherence assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    followupTimestamp: reqTs(),
    symptomImprovementScore: reqDbl(),
    treatmentAdherenceScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
