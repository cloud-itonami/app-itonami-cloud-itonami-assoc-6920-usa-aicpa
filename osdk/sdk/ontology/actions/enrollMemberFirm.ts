import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollMemberFirm {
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
    firmName: {
      displayName: 'FirmName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    firmType: {
      displayName: 'FirmType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    foundedYear: {
      displayName: 'FoundedYear';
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
    membershipStatus: {
      displayName: 'MembershipStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new AICPA member firm and establishes its initial membership status and registration date.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firmName: ActionParam.PrimitiveType<'string'>;

    readonly firmType: ActionParam.PrimitiveType<'string'>;

    readonly foundedYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly membershipStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new AICPA member firm and establishes its initial membership status and registration date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollMemberFirm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollMemberFirm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new AICPA member firm and establishes its initial membership status and registration date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} firmName
 * @param {ActionParam.PrimitiveType<"string">} firmType
 * @param {ActionParam.PrimitiveType<"integer">} [foundedYear]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} membershipStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollMemberFirm extends ActionDefinition<enrollMemberFirm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollMemberFirm';
    description: 'Registers a new AICPA member firm and establishes its initial membership status and registration date.';
    displayName: 'Enroll Member Firm';
    modifiedEntities: {
      MemberFirm: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollMemberFirm.ParamsDefinition;
    rid: 'ri.action.enroll-member-firm';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-member-firm';

    signatures: enrollMemberFirm.Signatures;
  };
  apiName: 'enrollMemberFirm';
  type: 'action';
  unsanitizedApiName: 'enroll-member-firm';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollMemberFirm: enrollMemberFirm = {
  apiName: 'enrollMemberFirm',
  type: 'action',
  unsanitizedApiName: 'enroll-member-firm',
  osdkMetadata: $osdkMetadata,
};
