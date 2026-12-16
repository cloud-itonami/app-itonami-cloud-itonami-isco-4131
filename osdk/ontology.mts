import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSourceDocument = defineObject({
  apiName: "SourceDocument",
  displayName: "Source Document",
  pluralDisplayName: "Source Documents",
  description: "A physical or digital source document submitted for transcription, tracked through the scanning and filing pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    pageCount: int(),
    sensitivityLevel: str(),
    receivedAt: ts(),
    isScanned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTranscriptionJob = defineObject({
  apiName: "TranscriptionJob",
  displayName: "Transcription Job",
  pluralDisplayName: "Transcription Jobs",
  description: "A unit of transcription work linking a source document to a typed output, governed by the Typing Transcription Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobStatus: str(),
    priorityTier: str(),
    estimatedHours: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTypedOutput = defineObject({
  apiName: "TypedOutput",
  displayName: "Typed Output",
  pluralDisplayName: "Typed Outputs",
  description: "The final typed text produced from a transcription job, stored in the practice's own processing records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outputFormat: str(),
    wordCount: int(),
    qualityScore: dbl(),
    producedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance checkpoint managed by the Typing Transcription Governor that gates actor-proposed actions, requiring human sign-off for high or safety-critical operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateLevel: str(),
    requiresHumanSignoff: bool(),
    lastEvaluatedAt: ts(),
    decisionOutcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScanningRobot = defineObject({
  apiName: "ScanningRobot",
  displayName: "Scanning Robot",
  pluralDisplayName: "Scanning Robots",
  description: "The document-scanning robot that performs physical page scanning and filing of source materials under governor-gated actor control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotModel: str(),
    totalScansCompleted: int(),
    lastMaintenanceAt: ts(),
    isOperational: bool(),
    calibrationDrift: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the practice's audit ledger capturing a governance decision, robot action, or transcription event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceDocumentHasTranscriptionJob = defineLink({
  apiName: "sourceDocumentHasTranscriptionJob",
  one: {
    object: objSourceDocument,
    metadata: {
      apiName: "transcriptionJobs",
      displayName: "transcriptionJobs",
      pluralDisplayName: "transcriptionJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTranscriptionJob,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTranscriptionJobProducesTypedOutput = defineLink({
  apiName: "transcriptionJobProducesTypedOutput",
  one: {
    object: objTranscriptionJob,
    metadata: {
      apiName: "typedOutputs",
      displayName: "typedOutputs",
      pluralDisplayName: "typedOutputs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTypedOutput,
    metadata: {
      apiName: "transcriptionJob",
      displayName: "transcriptionJob",
      pluralDisplayName: "transcriptionJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScanningRobotProcessesSourceDocument = defineLink({
  apiName: "scanningRobotProcessesSourceDocument",
  one: {
    object: objScanningRobot,
    metadata: {
      apiName: "processedSourceDocuments",
      displayName: "processedSourceDocuments",
      pluralDisplayName: "processedSourceDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceDocument,
    metadata: {
      apiName: "scanningRobot",
      displayName: "scanningRobot",
      pluralDisplayName: "scanningRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGateGovernsTranscriptionJob = defineLink({
  apiName: "governorGateGovernsTranscriptionJob",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "governedTranscriptionJobs",
      displayName: "governedTranscriptionJobs",
      pluralDisplayName: "governedTranscriptionJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTranscriptionJob,
    metadata: {
      apiName: "governorGate",
      displayName: "governorGate",
      pluralDisplayName: "governorGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntryRecordsGovernorGate = defineLink({
  apiName: "auditLedgerEntryRecordsGovernorGate",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedGovernorGates",
      displayName: "recordedGovernorGates",
      pluralDisplayName: "recordedGovernorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "auditLedgerEntry",
      displayName: "auditLedgerEntry",
      pluralDisplayName: "auditLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateDocumentScan = defineCreateObjectAction({
  objectType: objSourceDocument,
  apiName: "initiate-document-scan",
  displayName: "Initiate Document Scan",
  description: "Dispatches the scanning robot to perform page scanning on a source document, gated by the governor for sensitivity level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    pageCount: reqInt(),
    sensitivityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Records human sign-off on a governor gate evaluation, permitting high or safety-critical actions to proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    lastEvaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteTranscriptionJob = defineCreateObjectAction({
  objectType: objTranscriptionJob,
  apiName: "complete-transcription-job",
  displayName: "Complete Transcription Job",
  description: "Marks a transcription job as completed and triggers generation of the typed output record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobStatus: reqStr(),
    priorityTier: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagTypedOutputForReview = defineCreateObjectAction({
  objectType: objTypedOutput,
  apiName: "flag-typed-output-for-review",
  displayName: "Flag Typed Output for Review",
  description: "Sets a typed output back to pending review status when quality score falls below threshold or governor flags an anomaly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputFormat: reqStr(),
    wordCount: reqInt(),
    qualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "log-audit-ledger-entry",
  displayName: "Log Audit Ledger Entry",
  description: "Appends an immutable entry to the practice's audit ledger capturing a governance decision, robot action, or transcription event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
