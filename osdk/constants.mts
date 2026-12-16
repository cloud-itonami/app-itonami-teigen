export const REPO_FULL_NAME = "cloud-itonami/app-itonami-teigen" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-teigen-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.teigengovernedactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTeigen" as const;
export const ONTOLOGY_DISPLAY_NAME = "Teigen Governed Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for teigen (提言), a governed actor that deterministically drafts petitions seeking review of regulatory paperwork, revenue-stamp, and appearance requirements on behalf of the operating busines" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "teigenGovernedActorToRepositoryAnchor",
    "fromObject": "TeigenPetition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "teigenGovernedActorToCanonicalParent",
    "fromObject": "TeigenPetition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/teigen-governed-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TeigenPetition": "entityId",
  "OperatorEntity": "entityId",
  "GovernorApproval": "entityId",
  "SubmissionChannel": "entityId",
  "PetitionSubmission": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-teigen-petition": {
    "objectType": "TeigenPetition",
    "primaryKey": "entityId"
  },
  "approve-governor-check": {
    "objectType": "GovernorApproval",
    "primaryKey": "entityId"
  },
  "register-submission-channel": {
    "objectType": "SubmissionChannel",
    "primaryKey": "entityId"
  },
  "submit-with-signature": {
    "objectType": "PetitionSubmission",
    "primaryKey": "entityId"
  },
  "activate-operator-consent": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
