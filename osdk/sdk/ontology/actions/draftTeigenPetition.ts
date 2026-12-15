import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftTeigenPetition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    burdenDescription: {
      displayName: 'BurdenDescription';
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
    draftedAt: {
      displayName: 'DraftedAt';
      multiplicity: false;
      nullable: true;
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
    isDraft: {
      displayName: 'IsDraft';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    petitionId: {
      displayName: 'PetitionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulatoryBasis: {
      displayName: 'RegulatoryBasis';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Deterministically compose a petition draft from regulatory burden facts and shomen :ask-* classification, without LLM involvement.
   */
  export interface Params {
    readonly burdenDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDraft?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly petitionId: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryBasis: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deterministically compose a petition draft from regulatory burden facts and shomen :ask-* classification, without LLM involvement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftTeigenPetition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftTeigenPetition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deterministically compose a petition draft from regulatory burden facts and shomen :ask-* classification, without LLM involvement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} burdenDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [draftedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDraft]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} petitionId
 * @param {ActionParam.PrimitiveType<"string">} regulatoryBasis
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftTeigenPetition extends ActionDefinition<draftTeigenPetition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftTeigenPetition';
    description: 'Deterministically compose a petition draft from regulatory burden facts and shomen :ask-* classification, without LLM involvement.';
    displayName: 'Draft Teigen Petition';
    modifiedEntities: {
      TeigenPetition: {
        created: true;
        modified: false;
      };
    };
    parameters: draftTeigenPetition.ParamsDefinition;
    rid: 'ri.action.draft-teigen-petition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-teigen-petition';

    signatures: draftTeigenPetition.Signatures;
  };
  apiName: 'draftTeigenPetition';
  type: 'action';
  unsanitizedApiName: 'draft-teigen-petition';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftTeigenPetition: draftTeigenPetition = {
  apiName: 'draftTeigenPetition',
  type: 'action',
  unsanitizedApiName: 'draft-teigen-petition',
  osdkMetadata: $osdkMetadata,
};
