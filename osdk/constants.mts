export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4131" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-413-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.typingtranscriptionisco4131" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4131" as const;
export const ONTOLOGY_DISPLAY_NAME = "Typing Transcription Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent typist and word-processing practice (ISCO-08 4131) where a document-scanning robot performs physical page scanning and filing under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/typing-transcription-isco-4131-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SourceDocument": "entityId",
  "TranscriptionJob": "entityId",
  "TypedOutput": "entityId",
  "GovernorGate": "entityId",
  "ScanningRobot": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-document-scan": {
    "objectType": "SourceDocument",
    "primaryKey": "entityId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "complete-transcription-job": {
    "objectType": "TranscriptionJob",
    "primaryKey": "entityId"
  },
  "flag-typed-output-for-review": {
    "objectType": "TypedOutput",
    "primaryKey": "entityId"
  },
  "log-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
