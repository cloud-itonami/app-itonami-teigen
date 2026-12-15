import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace SubmissionChannel {
  export type PropertyKeys =
    | 'channelId'
    | 'channelType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'targetAgency'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly submissions: PetitionSubmission.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChannelId'
     */
    readonly channelId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChannelType'
     */
    readonly channelType: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetAgency'
     */
    readonly targetAgency: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SubmissionChannel, SubmissionChannel.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubmissionChannel.Props = keyof SubmissionChannel.Props,
  > = $Osdk.Instance<SubmissionChannel, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubmissionChannel.Props = keyof SubmissionChannel.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SubmissionChannel extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SubmissionChannel';
  primaryKeyApiName: 'channelId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SubmissionChannel.ObjectSet;
    props: SubmissionChannel.Props;
    linksType: SubmissionChannel.Links;
    strictProps: SubmissionChannel.StrictProps;
    requiredProps: 'channelId';
    apiName: 'SubmissionChannel';
    description: 'A regulatory reform submission route (public comment, reform hotline, operational request) through which a petition is filed.';
    displayName: 'Submission Channel';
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
      submissions: $ObjectMetadata.Link<PetitionSubmission, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'channelId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChannelId'
       */
      channelId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChannelType'
       */
      channelType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetAgency'
       */
      targetAgency: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SubmissionChannel';
    status: 'ACTIVE';
    titleProperty: 'channelId';
    type: 'object';
    visibility: undefined;
  };
}

export const SubmissionChannel = {
  type: 'object',
  apiName: 'SubmissionChannel',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'channelId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SubmissionChannel',
  },
} satisfies SubmissionChannel & { internalDoNotUseMetadata: { rid: string } } as SubmissionChannel;
