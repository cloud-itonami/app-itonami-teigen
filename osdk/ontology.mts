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
  description: "Common governed interface for cloud-itonami/app-itonami-teigen under ADR-2608130100 and ADR-0093.",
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

export const objTeigenPetition = defineObject({
  apiName: "TeigenPetition",
  displayName: "Teigen Petition",
  pluralDisplayName: "Teigen Petitions",
  description: "A deterministic petition draft composed from regulatory burden facts, targeting ministry or agency procedural reform.",
  primaryKeyPropertyApiName: "petitionId",
  titlePropertyApiName: "petitionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    petitionId: str(),
    title: str(),
    regulatoryBasis: str(),
    burdenDescription: str(),
    draftedAt: ts(),
    isDraft: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "The business operator (jigyou-sha) that is the principal of the teigen actor and the source of the petition's voice.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    orgName: str(),
    consentSignedAt: ts(),
    isConsentActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApproval = defineObject({
  apiName: "GovernorApproval",
  displayName: "Governor Approval",
  pluralDisplayName: "Governor Approvals",
  description: "An approval record from one of the G1–G10 governors validating a petition before submission.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    governorId: str(),
    approvedAt: ts(),
    isApproved: bool(),
    rejectionReason: str(),
    petitionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubmissionChannel = defineObject({
  apiName: "SubmissionChannel",
  displayName: "Submission Channel",
  pluralDisplayName: "Submission Channels",
  description: "A regulatory reform submission route (public comment, reform hotline, operational request) through which a petition is filed.",
  primaryKeyPropertyApiName: "channelId",
  titlePropertyApiName: "channelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    channelId: str(),
    channelType: str(),
    targetAgency: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPetitionSubmission = defineObject({
  apiName: "PetitionSubmission",
  displayName: "Petition Submission",
  pluralDisplayName: "Petition Submissions",
  description: "A record of a petition that has been submitted through a channel, tracking its lifecycle and outcome.",
  primaryKeyPropertyApiName: "submissionId",
  titlePropertyApiName: "submissionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    submissionId: str(),
    submittedAt: ts(),
    humanSignatureId: str(),
    status: str(),
    responseReceivedAt: ts(),
    petitionId: str(),
    channelId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorPetitions = defineLink({
  apiName: "operatorPetitions",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "petitions",
      displayName: "petitions",
      pluralDisplayName: "petitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTeigenPetition,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkPetitionGovernorApprovals = defineLink({
  apiName: "petitionGovernorApprovals",
  one: {
    object: objTeigenPetition,
    metadata: {
      apiName: "governorApprovals",
      displayName: "governorApprovals",
      pluralDisplayName: "governorApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorApproval,
    metadata: {
      apiName: "petition",
      displayName: "petition",
      pluralDisplayName: "petition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "petitionId",
});

export const linkPetitionSubmissions = defineLink({
  apiName: "petitionSubmissions",
  one: {
    object: objTeigenPetition,
    metadata: {
      apiName: "submissions",
      displayName: "submissions",
      pluralDisplayName: "submissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPetitionSubmission,
    metadata: {
      apiName: "petition",
      displayName: "petition",
      pluralDisplayName: "petition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "petitionId",
});

export const linkSubmissionChannels = defineLink({
  apiName: "submissionChannels",
  one: {
    object: objSubmissionChannel,
    metadata: {
      apiName: "submissions",
      displayName: "submissions",
      pluralDisplayName: "submissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPetitionSubmission,
    metadata: {
      apiName: "channel",
      displayName: "channel",
      pluralDisplayName: "channel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "channelId",
});

export const actionDraftTeigenPetition = defineCreateObjectAction({
  objectType: objTeigenPetition,
  apiName: "draft-teigen-petition",
  displayName: "Draft Teigen Petition",
  description: "Deterministically compose a petition draft from regulatory burden facts and shomen :ask-* classification, without LLM involvement.",
  status: "active",
  parameterConfiguration: {
    petitionId: reqStr(),
    title: reqStr(),
    regulatoryBasis: reqStr(),
    burdenDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorApproval,
  apiName: "approve-governor-check",
  displayName: "Approve Governor Check",
  description: "Record a governor (G1–G10) approval or rejection decision for a petition draft.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    governorId: reqStr(),
    approvedAt: reqTs(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitWithSignature = defineCreateObjectAction({
  objectType: objPetitionSubmission,
  apiName: "submit-with-signature",
  displayName: "Submit Petition with Human Signature",
  description: "Submit a governor-approved petition through a designated channel, requiring a human signature for live submission.",
  status: "active",
  parameterConfiguration: {
    submissionId: reqStr(),
    submittedAt: reqTs(),
    humanSignatureId: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateOperatorConsent = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "activate-operator-consent",
  displayName: "Activate Operator Consent",
  description: "Record the operator's signed consent to participate in teigen actor governance.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    orgName: reqStr(),
    consentSignedAt: reqTs(),
    isConsentActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSubmissionChannel = defineCreateObjectAction({
  objectType: objSubmissionChannel,
  apiName: "register-submission-channel",
  displayName: "Register Submission Channel",
  description: "Register a new regulatory reform submission channel (public comment, reform hotline, or operational request).",
  status: "active",
  parameterConfiguration: {
    channelId: reqStr(),
    channelType: reqStr(),
    targetAgency: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
