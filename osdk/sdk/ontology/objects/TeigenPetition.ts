import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
import type { GovernorApproval } from './GovernorApproval.js';
import type { PetitionSubmission } from './PetitionSubmission.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TeigenPetition {
  export type PropertyKeys =
    | 'burdenDescription'
    | 'createdAt'
    | 'draftedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDraft'
    | 'operatorId'
    | 'petitionId'
    | 'regulatoryBasis'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governorApprovals: GovernorApproval.ObjectSet;
    readonly operator: $SingleLinkAccessor<OperatorEntity>;
    readonly submissions: PetitionSubmission.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BurdenDescription'
     */
    readonly burdenDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DraftedAt'
     */
    readonly draftedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDraft'
     */
    readonly isDraft: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PetitionId'
     */
    readonly petitionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegulatoryBasis'
     */
    readonly regulatoryBasis: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TeigenPetition, TeigenPetition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TeigenPetition.Props = keyof TeigenPetition.Props,
  > = $Osdk.Instance<TeigenPetition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TeigenPetition.Props = keyof TeigenPetition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TeigenPetition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TeigenPetition';
  primaryKeyApiName: 'petitionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TeigenPetition.ObjectSet;
    props: TeigenPetition.Props;
    linksType: TeigenPetition.Links;
    strictProps: TeigenPetition.StrictProps;
    requiredProps: 'petitionId';
    apiName: 'TeigenPetition';
    description: 'A deterministic petition draft composed from regulatory burden facts, targeting ministry or agency procedural reform.';
    displayName: 'Teigen Petition';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governorApprovals: $ObjectMetadata.Link<GovernorApproval, true>;
      operator: $ObjectMetadata.Link<OperatorEntity, false>;
      submissions: $ObjectMetadata.Link<PetitionSubmission, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'petitionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BurdenDescription'
       */
      burdenDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftedAt'
       */
      draftedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDraft'
       */
      isDraft: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PetitionId'
       */
      petitionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulatoryBasis'
       */
      regulatoryBasis: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TeigenPetition';
    status: 'ACTIVE';
    titleProperty: 'petitionId';
    type: 'object';
    visibility: undefined;
  };
}

export const TeigenPetition = {
  type: 'object',
  apiName: 'TeigenPetition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'petitionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TeigenPetition',
  },
} satisfies TeigenPetition & { internalDoNotUseMetadata: { rid: string } } as TeigenPetition;
