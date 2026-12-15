import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StaffShiftProposal } from './StaffShiftProposal.js';
import type { ReferralLogisticsRecord } from './ReferralLogisticsRecord.js';
import type { MaintenanceTask } from './MaintenanceTask.js';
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

export namespace GovernanceAuditEntry {
  export type PropertyKeys =
    | 'actionIdentifier'
    | 'actorRole'
    | 'auditNotes'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'entryTimestamp'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompliant'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly maintenanceTask: $SingleLinkAccessor<MaintenanceTask>;
    readonly referralRecord: $SingleLinkAccessor<ReferralLogisticsRecord>;
    readonly shiftProposal: $SingleLinkAccessor<StaffShiftProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActionIdentifier'
     */
    readonly actionIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ActorRole'
     */
    readonly actorRole: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditNotes'
     */
    readonly auditNotes: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EntryTimestamp'
     */
    readonly entryTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsCompliant'
     */
    readonly isCompliant: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernanceAuditEntry, GovernanceAuditEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceAuditEntry.Props = keyof GovernanceAuditEntry.Props,
  > = $Osdk.Instance<GovernanceAuditEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceAuditEntry.Props = keyof GovernanceAuditEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernanceAuditEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernanceAuditEntry';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernanceAuditEntry.ObjectSet;
    props: GovernanceAuditEntry.Props;
    linksType: GovernanceAuditEntry.Links;
    strictProps: GovernanceAuditEntry.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GovernanceAuditEntry';
    description: 'An immutable audit ledger entry recording governance actions within the facility administration scope.';
    displayName: 'Governance Audit Entry';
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
      maintenanceTask: $ObjectMetadata.Link<MaintenanceTask, false>;
      referralRecord: $ObjectMetadata.Link<ReferralLogisticsRecord, false>;
      shiftProposal: $ObjectMetadata.Link<StaffShiftProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActionIdentifier'
       */
      actionIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActorRole'
       */
      actorRole: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditNotes'
       */
      auditNotes: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryTimestamp'
       */
      entryTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsCompliant'
       */
      isCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.GovernanceAuditEntry';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernanceAuditEntry = {
  type: 'object',
  apiName: 'GovernanceAuditEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernanceAuditEntry',
  },
} satisfies GovernanceAuditEntry & { internalDoNotUseMetadata: { rid: string } } as GovernanceAuditEntry;
