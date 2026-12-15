import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateOperatorConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentSignedAt: {
      displayName: 'ConsentSignedAt';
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
    isConsentActive: {
      displayName: 'IsConsentActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orgName: {
      displayName: 'OrgName';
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
   * Record the operator's signed consent to participate in teigen actor governance.
   */
  export interface Params {
    readonly consentSignedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsentActive: ActionParam.PrimitiveType<'boolean'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly orgName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the operator's signed consent to participate in teigen actor governance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateOperatorConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateOperatorConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the operator's signed consent to participate in teigen actor governance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} consentSignedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isConsentActive
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} orgName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateOperatorConsent extends ActionDefinition<activateOperatorConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateOperatorConsent';
    description: "Record the operator's signed consent to participate in teigen actor governance.";
    displayName: 'Activate Operator Consent';
    modifiedEntities: {
      OperatorEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: activateOperatorConsent.ParamsDefinition;
    rid: 'ri.action.activate-operator-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-operator-consent';

    signatures: activateOperatorConsent.Signatures;
  };
  apiName: 'activateOperatorConsent';
  type: 'action';
  unsanitizedApiName: 'activate-operator-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateOperatorConsent: activateOperatorConsent = {
  apiName: 'activateOperatorConsent',
  type: 'action',
  unsanitizedApiName: 'activate-operator-consent',
  osdkMetadata: $osdkMetadata,
};
