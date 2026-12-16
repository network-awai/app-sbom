export const REPO_FULL_NAME = "network-awai/app-sbom" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-sbom-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appsbomwasmsupplychain" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppSbom" as const;
export const ONTOLOGY_DISPLAY_NAME = "App SBOM WASM Supply Chain" as const;
export const ONTOLOGY_SUMMARY = "Ontology for governing WASM-compiled SBOM matching and SLA compliance artifacts within the network-awai/app-sbom supply-chain verification pipeline." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appSbomWasmSupplyChainToRepositoryAnchor",
    "fromObject": "WasmArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appSbomWasmSupplyChainToCanonicalParent",
    "fromObject": "WasmArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-sbom-wasm-supply-chain-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WasmArtifact": "entityId",
  "ProvenanceRecord": "entityId",
  "SbomMatchRule": "entityId",
  "SlaPolicy": "entityId",
  "AppViewBundle": "entityId",
  "PublicationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "verify-provenance": {
    "objectType": "ProvenanceRecord",
    "primaryKey": "entityId"
  },
  "publish-artifact": {
    "objectType": "PublicationRecord",
    "primaryKey": "entityId"
  },
  "enforce-sla-policy": {
    "objectType": "SlaPolicy",
    "primaryKey": "entityId"
  },
  "deploy-app-view": {
    "objectType": "AppViewBundle",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
