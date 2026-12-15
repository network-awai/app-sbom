export const REPO_FULL_NAME = "network-awai/app-sbom" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-sbom-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appsbom" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppSbom" as const;
export const ONTOLOGY_DISPLAY_NAME = "Application SBOM" as const;
export const ONTOLOGY_SUMMARY = "Ontology for software bill-of-materials generation, dependency matching, and SLA compliance tracking across ClojureScript/WASM application builds." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-sbom-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SbomDocument": "entityId",
  "DependencyComponent": "entityId",
  "MatchResult": "entityId",
  "SlaPolicy": "entityId",
  "WasmBuildArtifact": "entityId",
  "ProvenanceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-sbom": {
    "objectType": "SbomDocument",
    "primaryKey": "entityId"
  },
  "run-dependency-match": {
    "objectType": "MatchResult",
    "primaryKey": "entityId"
  },
  "evaluate-sla-compliance": {
    "objectType": "SlaPolicy",
    "primaryKey": "entityId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmBuildArtifact",
    "primaryKey": "entityId"
  },
  "record-provenance": {
    "objectType": "ProvenanceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
