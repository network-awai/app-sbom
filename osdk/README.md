<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-sbom — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-sbom-v1`
- **Display Name**: App SBOM WASM Supply Chain
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appSbomWasmSupplyChainToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appSbomWasmSupplyChainToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WasmArtifact` (PK: `entityId`) — A compiled WebAssembly binary produced from ClojureScript source, representing either the SBOM matcher or SLA evaluator.
- `ProvenanceRecord` (PK: `entityId`) — EDN-encoded provenance metadata binding a WASM artifact to its source commit, build environment, and toolchain version.
- `SbomMatchRule` (PK: `entityId`) — A declarative rule set (aiueos/sbom-match.edn) governing how dependency SBOM entries are matched against known vulnerability databases.
- `SlaPolicy` (PK: `entityId`) — A service-level agreement policy (aiueos/sbom-sla.edn) defining compliance thresholds and escalation criteria for SBOM verification pipelines.
- `AppViewBundle` (PK: `entityId`) — A deployable application view (appview/etzhayyim-wasm-sbom-sb0m001x) containing the ClojureScript runtime, React DOM bindings, and public-facing HTML shell.
- `PublicationRecord` (PK: `entityId`) — EDN-encoded publication metadata recording when and where a WASM artifact was published to the artifact registry.
