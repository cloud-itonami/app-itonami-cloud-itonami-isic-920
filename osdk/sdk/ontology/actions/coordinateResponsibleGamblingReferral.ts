import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateResponsibleGamblingReferral {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    followUpScheduled: {
      displayName: 'FollowUpScheduled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralDate: {
      displayName: 'ReferralDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    referralStatus: {
      displayName: 'ReferralStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    referralTrigger: {
      displayName: 'ReferralTrigger';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supportResourceCode: {
      displayName: 'SupportResourceCode';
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
   * Initiates administrative logistics connecting a patron to support resources. Triggered by patron request or independent flag. Never determines whether someone has a gambling proble
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followUpScheduled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly referralDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly referralStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly referralTrigger: ActionParam.PrimitiveType<'string'>;

    readonly supportResourceCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates administrative logistics connecting a patron to support resources. Triggered by patron request or independent flag. Never determines whether someone has a gambling proble
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateResponsibleGamblingReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateResponsibleGamblingReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates administrative logistics connecting a patron to support resources. Triggered by patron request or independent flag. Never determines whether someone has a gambling proble
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [followUpScheduled]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} referralDate
 * @param {ActionParam.PrimitiveType<"string">} [referralStatus]
 * @param {ActionParam.PrimitiveType<"string">} referralTrigger
 * @param {ActionParam.PrimitiveType<"string">} supportResourceCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateResponsibleGamblingReferral extends ActionDefinition<coordinateResponsibleGamblingReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateResponsibleGamblingReferral';
    description: 'Initiates administrative logistics connecting a patron to support resources. Triggered by patron request or independent flag. Never determines whether someone has a gambling proble';
    displayName: 'Coordinate Responsible-Gambling Referral';
    modifiedEntities: {
      ReferralLogisticsRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateResponsibleGamblingReferral.ParamsDefinition;
    rid: 'ri.action.coordinate-responsible-gambling-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-responsible-gambling-referral';

    signatures: coordinateResponsibleGamblingReferral.Signatures;
  };
  apiName: 'coordinateResponsibleGamblingReferral';
  type: 'action';
  unsanitizedApiName: 'coordinate-responsible-gambling-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateResponsibleGamblingReferral: coordinateResponsibleGamblingReferral = {
  apiName: 'coordinateResponsibleGamblingReferral',
  type: 'action',
  unsanitizedApiName: 'coordinate-responsible-gambling-referral',
  osdkMetadata: $osdkMetadata,
};
