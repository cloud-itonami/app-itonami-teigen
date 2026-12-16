<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-teigen — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-teigen-v1`
- **Display Name**: Teigen Governed Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `teigenGovernedActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `teigenGovernedActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `TeigenPetition` (PK: `entityId`) — A deterministically drafted petition seeking review of a regulatory burden (paperwork, revenue stamps, or appearance requirements) identified by shomen's :ask-* classification.
- `OperatorEntity` (PK: `entityId`) — The business operator (G1 principal) whose regulatory burden motivates a teigen petition; distinct from the citizen-submitter in moushibumi.
- `GovernorApproval` (PK: `entityId`) — An approval record issued by one of the ten independent governors (G1–G10) governing a teigen action, including the approveGovernorCheck step.
- `SubmissionChannel` (PK: `entityId`) — A registered government submission channel (public comment, regulatory reform hotline, operational request) through which teigen petitions may be filed.
- `PetitionSubmission` (PK: `entityId`) — A concrete submission event linking a drafted TeigenPetition to a SubmissionChannel, carrying the operator's signature and execution-mode state.
