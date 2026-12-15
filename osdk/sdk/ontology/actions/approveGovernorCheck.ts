import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    petitionId: {
      displayName: 'PetitionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rejectionReason: {
      displayName: 'RejectionReason';
      multiplicity: false;
      nullable: true;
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
   * Record a governor (G1–G10) approval or rejection decision for a petition draft.
   */
  export interface Params {
    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly approvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly petitionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rejectionReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a governor (G1–G10) approval or rejection decision for a petition draft.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a governor (G1–G10) approval or rejection decision for a petition draft.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"string">} [petitionId]
 * @param {ActionParam.PrimitiveType<"string">} [rejectionReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorCheck extends ActionDefinition<approveGovernorCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorCheck';
    description: 'Record a governor (G1–G10) approval or rejection decision for a petition draft.';
    displayName: 'Approve Governor Check';
    modifiedEntities: {
      GovernorApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorCheck.ParamsDefinition;
    rid: 'ri.action.approve-governor-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-check';

    signatures: approveGovernorCheck.Signatures;
  };
  apiName: 'approveGovernorCheck';
  type: 'action';
  unsanitizedApiName: 'approve-governor-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorCheck: approveGovernorCheck = {
  apiName: 'approveGovernorCheck',
  type: 'action',
  unsanitizedApiName: 'approve-governor-check',
  osdkMetadata: $osdkMetadata,
};
