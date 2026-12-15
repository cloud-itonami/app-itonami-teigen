export const REPO_FULL_NAME = "cloud-itonami/app-itonami-teigen" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-teigen-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.teigenteigenactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTeigen" as const;
export const ONTOLOGY_DISPLAY_NAME = "Teigen — Operator Petition Actor" as const;
export const ONTOLOGY_SUMMARY = "Governed actor ontology for operator-initiated regulatory reform petitions (teigen), covering petition drafting, governor approval, and submission tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/teigen-teigen-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TeigenPetition": "petitionId",
  "OperatorEntity": "operatorId",
  "GovernorApproval": "approvalId",
  "SubmissionChannel": "channelId",
  "PetitionSubmission": "submissionId"
} as const;
export const ACTION_BINDINGS = {
  "draft-teigen-petition": {
    "objectType": "TeigenPetition",
    "primaryKey": "petitionId"
  },
  "approve-governor-check": {
    "objectType": "GovernorApproval",
    "primaryKey": "approvalId"
  },
  "submit-with-signature": {
    "objectType": "PetitionSubmission",
    "primaryKey": "submissionId"
  },
  "activate-operator-consent": {
    "objectType": "OperatorEntity",
    "primaryKey": "operatorId"
  },
  "register-submission-channel": {
    "objectType": "SubmissionChannel",
    "primaryKey": "channelId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
