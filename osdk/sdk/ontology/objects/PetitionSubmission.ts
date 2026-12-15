import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TeigenPetition } from './TeigenPetition.js';
import type { SubmissionChannel } from './SubmissionChannel.js';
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

export namespace PetitionSubmission {
  export type PropertyKeys =
    | 'channelId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'humanSignatureId'
    | 'petitionId'
    | 'responseReceivedAt'
    | 'status'
    | 'submissionId'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly channel: $SingleLinkAccessor<SubmissionChannel>;
    readonly petition: $SingleLinkAccessor<TeigenPetition>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChannelId'
     */
    readonly channelId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'HumanSignatureId'
     */
    readonly humanSignatureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PetitionId'
     */
    readonly petitionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponseReceivedAt'
     */
    readonly responseReceivedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionId'
     */
    readonly submissionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PetitionSubmission, PetitionSubmission.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PetitionSubmission.Props = keyof PetitionSubmission.Props,
  > = $Osdk.Instance<PetitionSubmission, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PetitionSubmission.Props = keyof PetitionSubmission.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PetitionSubmission extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PetitionSubmission';
  primaryKeyApiName: 'submissionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PetitionSubmission.ObjectSet;
    props: PetitionSubmission.Props;
    linksType: PetitionSubmission.Links;
    strictProps: PetitionSubmission.StrictProps;
    requiredProps: 'submissionId';
    apiName: 'PetitionSubmission';
    description: 'A record of a petition that has been submitted through a channel, tracking its lifecycle and outcome.';
    displayName: 'Petition Submission';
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
      channel: $ObjectMetadata.Link<SubmissionChannel, false>;
      petition: $ObjectMetadata.Link<TeigenPetition, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'submissionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChannelId'
       */
      channelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'HumanSignatureId'
       */
      humanSignatureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PetitionId'
       */
      petitionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseReceivedAt'
       */
      responseReceivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionId'
       */
      submissionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.PetitionSubmission';
    status: 'ACTIVE';
    titleProperty: 'submissionId';
    type: 'object';
    visibility: undefined;
  };
}

export const PetitionSubmission = {
  type: 'object',
  apiName: 'PetitionSubmission',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'submissionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PetitionSubmission',
  },
} satisfies PetitionSubmission & { internalDoNotUseMetadata: { rid: string } } as PetitionSubmission;
