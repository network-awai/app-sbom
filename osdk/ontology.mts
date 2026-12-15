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
  description: "Common governed interface for network-awai/app-sbom under ADR-2608130100 and ADR-0093.",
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

export const objSbomDocument = defineObject({
  apiName: "SbomDocument",
  displayName: "SBOM Document",
  pluralDisplayName: "SBOM Documents",
  description: "A generated software bill-of-materials artifact describing the full dependency tree of an application build.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentFormat: str(),
    generatedAt: ts(),
    totalComponents: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyComponent = defineObject({
  apiName: "DependencyComponent",
  displayName: "Dependency Component",
  pluralDisplayName: "Dependency Components",
  description: "An individual library or package dependency tracked within an SBOM.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageName: str(),
    packageVersion: str(),
    licenseIdentifier: str(),
    vulnerabilityScore: dbl(),
    hasKnownVulnerability: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatchResult = defineObject({
  apiName: "MatchResult",
  displayName: "SBOM Match Result",
  pluralDisplayName: "SBOM Match Results",
  description: "Result of matching a dependency component against a known vulnerability or license database.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matchConfidence: dbl(),
    matchSource: str(),
    matchedAt: ts(),
    isExactMatch: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSlaPolicy = defineObject({
  apiName: "SlaPolicy",
  displayName: "SLA Policy",
  pluralDisplayName: "SLA Policys",
  description: "A service-level agreement policy governing dependency quality, vulnerability thresholds, and compliance requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    maxVulnerabilityScore: dbl(),
    allowedLicenses: str(),
    enforcementEnabled: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmBuildArtifact = defineObject({
  apiName: "WasmBuildArtifact",
  displayName: "WASM Build Artifact",
  pluralDisplayName: "WASM Build Artifacts",
  description: "A compiled WebAssembly binary produced from ClojureScript source, with provenance and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    buildTimestamp: ts(),
    binarySizeBytes: int(),
    isPublished: bool(),
    sourceCommitHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceRecord = defineObject({
  apiName: "ProvenanceRecord",
  displayName: "Provenance Record",
  pluralDisplayName: "Provenance Records",
  description: "Provenance metadata tracking the origin, build environment, and reproducibility of a WASM artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    builderIdentity: str(),
    buildEnvironmentHash: str(),
    provenanceTimestamp: ts(),
    isReproducible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsComponent = defineLink({
  apiName: "containsComponent",
  one: {
    object: objSbomDocument,
    metadata: {
      apiName: "parentDocument",
      displayName: "parentDocument",
      pluralDisplayName: "parentDocument",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyComponent,
    metadata: {
      apiName: "componentEntries",
      displayName: "componentEntries",
      pluralDisplayName: "componentEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchedAgainst = defineLink({
  apiName: "matchedAgainst",
  one: {
    object: objDependencyComponent,
    metadata: {
      apiName: "parentComponent",
      displayName: "parentComponent",
      pluralDisplayName: "parentComponent",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchResult,
    metadata: {
      apiName: "matchResults",
      displayName: "matchResults",
      pluralDisplayName: "matchResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByPolicy = defineLink({
  apiName: "governedByPolicy",
  one: {
    object: objDependencyComponent,
    metadata: {
      apiName: "parentComponentViaGovernedByPolicy",
      displayName: "parentComponentViaGovernedByPolicy",
      pluralDisplayName: "parentComponentViaGovernedByPolicy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSlaPolicy,
    metadata: {
      apiName: "applicablePolicies",
      displayName: "applicablePolicies",
      pluralDisplayName: "applicablePolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedArtifact = defineLink({
  apiName: "producedArtifact",
  one: {
    object: objSbomDocument,
    metadata: {
      apiName: "parentDocumentViaProducedArtifact",
      displayName: "parentDocumentViaProducedArtifact",
      pluralDisplayName: "parentDocumentViaProducedArtifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmBuildArtifact,
    metadata: {
      apiName: "buildArtifacts",
      displayName: "buildArtifacts",
      pluralDisplayName: "buildArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasProvenance = defineLink({
  apiName: "hasProvenance",
  one: {
    object: objWasmBuildArtifact,
    metadata: {
      apiName: "parentArtifact",
      displayName: "parentArtifact",
      pluralDisplayName: "parentArtifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceRecord,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateSbom = defineCreateObjectAction({
  objectType: objSbomDocument,
  apiName: "generate-sbom",
  displayName: "Generate SBOM",
  description: "Trigger generation of a new SBOM document by analyzing the dependency tree of a WASM build.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentFormat: reqStr(),
    generatedAt: reqTs(),
    totalComponents: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunDependencyMatch = defineCreateObjectAction({
  objectType: objMatchResult,
  apiName: "run-dependency-match",
  displayName: "Run Dependency Match",
  description: "Execute the sbom_match WASM module to match a dependency component against vulnerability and license databases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matchConfidence: reqDbl(),
    matchSource: reqStr(),
    matchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateSlaCompliance = defineCreateObjectAction({
  objectType: objSlaPolicy,
  apiName: "evaluate-sla-compliance",
  displayName: "Evaluate SLA Compliance",
  description: "Run the sbom_sla WASM module to evaluate whether current dependencies meet the SLA policy thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    maxVulnerabilityScore: reqDbl(),
    allowedLicenses: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishWasmArtifact = defineCreateObjectAction({
  objectType: objWasmBuildArtifact,
  apiName: "publish-wasm-artifact",
  displayName: "Publish WASM Artifact",
  description: "Mark a compiled WASM artifact as published and record its publication metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    buildTimestamp: reqTs(),
    binarySizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProvenance = defineCreateObjectAction({
  objectType: objProvenanceRecord,
  apiName: "record-provenance",
  displayName: "Record Provenance",
  description: "Capture and store provenance metadata for a WASM build artifact including builder identity and environment hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    builderIdentity: reqStr(),
    buildEnvironmentHash: reqStr(),
    provenanceTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
