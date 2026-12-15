import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSubmissionChannel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    channelId: {
      displayName: 'ChannelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    channelType: {
      displayName: 'ChannelType';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    targetAgency: {
      displayName: 'TargetAgency';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Register a new regulatory reform submission channel (public comment, reform hotline, or operational request).
   */
  export interface Params {
    readonly channelId: ActionParam.PrimitiveType<'string'>;

    readonly channelType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly targetAgency: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new regulatory reform submission channel (public comment, reform hotline, or operational request).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSubmissionChannel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSubmissionChannel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new regulatory reform submission channel (public comment, reform hotline, or operational request).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} channelId
 * @param {ActionParam.PrimitiveType<"string">} channelType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} targetAgency
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSubmissionChannel extends ActionDefinition<registerSubmissionChannel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSubmissionChannel';
    description: 'Register a new regulatory reform submission channel (public comment, reform hotline, or operational request).';
    displayName: 'Register Submission Channel';
    modifiedEntities: {
      SubmissionChannel: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSubmissionChannel.ParamsDefinition;
    rid: 'ri.action.register-submission-channel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-submission-channel';

    signatures: registerSubmissionChannel.Signatures;
  };
  apiName: 'registerSubmissionChannel';
  type: 'action';
  unsanitizedApiName: 'register-submission-channel';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSubmissionChannel: registerSubmissionChannel = {
  apiName: 'registerSubmissionChannel',
  type: 'action',
  unsanitizedApiName: 'register-submission-channel',
  osdkMetadata: $osdkMetadata,
};
