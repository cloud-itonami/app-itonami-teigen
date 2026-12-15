import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitWithSignature {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    channelId: {
      displayName: 'ChannelId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanSignatureId: {
      displayName: 'HumanSignatureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    petitionId: {
      displayName: 'PetitionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    responseReceivedAt: {
      displayName: 'ResponseReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionId: {
      displayName: 'SubmissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit a governor-approved petition through a designated channel, requiring a human signature for live submission.
   */
  export interface Params {
    readonly channelId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanSignatureId: ActionParam.PrimitiveType<'string'>;

    readonly petitionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly responseReceivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly submissionId: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a governor-approved petition through a designated channel, requiring a human signature for live submission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitWithSignature.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitWithSignature.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a governor-approved petition through a designated channel, requiring a human signature for live submission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [channelId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} humanSignatureId
 * @param {ActionParam.PrimitiveType<"string">} [petitionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [responseReceivedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} submissionId
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitWithSignature extends ActionDefinition<submitWithSignature.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitWithSignature';
    description: 'Submit a governor-approved petition through a designated channel, requiring a human signature for live submission.';
    displayName: 'Submit Petition with Human Signature';
    modifiedEntities: {
      PetitionSubmission: {
        created: true;
        modified: false;
      };
    };
    parameters: submitWithSignature.ParamsDefinition;
    rid: 'ri.action.submit-with-signature';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-with-signature';

    signatures: submitWithSignature.Signatures;
  };
  apiName: 'submitWithSignature';
  type: 'action';
  unsanitizedApiName: 'submit-with-signature';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitWithSignature: submitWithSignature = {
  apiName: 'submitWithSignature',
  type: 'action',
  unsanitizedApiName: 'submit-with-signature',
  osdkMetadata: $osdkMetadata,
};
