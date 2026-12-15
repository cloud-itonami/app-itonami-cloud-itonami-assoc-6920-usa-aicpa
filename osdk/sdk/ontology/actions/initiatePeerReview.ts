import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiatePeerReview {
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
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewCode: {
      displayName: 'ReviewCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewEndDate: {
      displayName: 'ReviewEndDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewStartDate: {
      displayName: 'ReviewStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewType: {
      displayName: 'ReviewType';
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
   * Creates a new PeerReviewRecord for a member firm and sets the review start date and type.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewCode: ActionParam.PrimitiveType<'string'>;

    readonly reviewEndDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new PeerReviewRecord for a member firm and sets the review start date and type.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiatePeerReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiatePeerReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new PeerReviewRecord for a member firm and sets the review start date and type.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [findingsCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} reviewCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewEndDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewStartDate
 * @param {ActionParam.PrimitiveType<"string">} reviewType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiatePeerReview extends ActionDefinition<initiatePeerReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiatePeerReview';
    description: 'Creates a new PeerReviewRecord for a member firm and sets the review start date and type.';
    displayName: 'Initiate Peer Review';
    modifiedEntities: {
      PeerReviewRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiatePeerReview.ParamsDefinition;
    rid: 'ri.action.initiate-peer-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-peer-review';

    signatures: initiatePeerReview.Signatures;
  };
  apiName: 'initiatePeerReview';
  type: 'action';
  unsanitizedApiName: 'initiate-peer-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiatePeerReview: initiatePeerReview = {
  apiName: 'initiatePeerReview',
  type: 'action',
  unsanitizedApiName: 'initiate-peer-review',
  osdkMetadata: $osdkMetadata,
};
