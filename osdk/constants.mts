export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mitate" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mitate-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mitatediagnosticrouting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMitate" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mitate Diagnostic & Treatment Routing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the mitate (見立て) Tier-B actor that routes allergic-rhinitis and related ENT conditions through diagnostic intake, triage, treatment planning, and outcome follow-up workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mitate-diagnostic-routing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RhinitisIntake": "entityId",
  "TriageVerdict": "entityId",
  "DiagnosticOrder": "entityId",
  "DiagnosticResult": "entityId",
  "TreatmentPlan": "entityId",
  "OutcomeFollowup": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-rhinitis-intake": {
    "objectType": "RhinitisIntake",
    "primaryKey": "entityId"
  },
  "issue-triage-verdict": {
    "objectType": "TriageVerdict",
    "primaryKey": "entityId"
  },
  "place-diagnostic-order": {
    "objectType": "DiagnosticOrder",
    "primaryKey": "entityId"
  },
  "log-diagnostic-result": {
    "objectType": "DiagnosticResult",
    "primaryKey": "entityId"
  },
  "create-treatment-plan": {
    "objectType": "TreatmentPlan",
    "primaryKey": "entityId"
  },
  "record-outcome-followup": {
    "objectType": "OutcomeFollowup",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
