import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernanceAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionIdentifier: {
      displayName: 'ActionIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorRole: {
      displayName: 'ActorRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditNotes: {
      displayName: 'AuditNotes';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryTimestamp: {
      displayName: 'EntryTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Appends an immutable audit ledger entry recording a governance action within the facility administration scope.
   */
  export interface Params {
    readonly actionIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly actorRole: ActionParam.PrimitiveType<'string'>;

    readonly auditNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit ledger entry recording a governance action within the facility administration scope.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernanceAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernanceAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit ledger entry recording a governance action within the facility administration scope.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionIdentifier
 * @param {ActionParam.PrimitiveType<"string">} actorRole
 * @param {ActionParam.PrimitiveType<"string">} [auditNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} entryTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernanceAudit extends ActionDefinition<recordGovernanceAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernanceAudit';
    description: 'Appends an immutable audit ledger entry recording a governance action within the facility administration scope.';
    displayName: 'Record Governance Audit';
    modifiedEntities: {
      GovernanceAuditEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernanceAudit.ParamsDefinition;
    rid: 'ri.action.record-governance-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governance-audit';

    signatures: recordGovernanceAudit.Signatures;
  };
  apiName: 'recordGovernanceAudit';
  type: 'action';
  unsanitizedApiName: 'record-governance-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernanceAudit: recordGovernanceAudit = {
  apiName: 'recordGovernanceAudit',
  type: 'action',
  unsanitizedApiName: 'record-governance-audit',
  osdkMetadata: $osdkMetadata,
};
