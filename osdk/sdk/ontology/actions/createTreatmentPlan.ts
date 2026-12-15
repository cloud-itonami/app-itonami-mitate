import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createTreatmentPlan {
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
    expectedDurationDays: {
      displayName: 'ExpectedDurationDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReferredToSpecialist: {
      displayName: 'IsReferredToSpecialist';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planTimestamp: {
      displayName: 'PlanTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    treatmentModality: {
      displayName: 'TreatmentModality';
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
   * Formulate a treatment plan based on diagnostic results and condition-specific sub-ADR guidelines.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedDurationDays: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReferredToSpecialist?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly treatmentModality: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formulate a treatment plan based on diagnostic results and condition-specific sub-ADR guidelines.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createTreatmentPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createTreatmentPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formulate a treatment plan based on diagnostic results and condition-specific sub-ADR guidelines.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} expectedDurationDays
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReferredToSpecialist]
 * @param {ActionParam.PrimitiveType<"timestamp">} planTimestamp
 * @param {ActionParam.PrimitiveType<"string">} treatmentModality
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createTreatmentPlan extends ActionDefinition<createTreatmentPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createTreatmentPlan';
    description: 'Formulate a treatment plan based on diagnostic results and condition-specific sub-ADR guidelines.';
    displayName: 'Create Treatment Plan';
    modifiedEntities: {
      TreatmentPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: createTreatmentPlan.ParamsDefinition;
    rid: 'ri.action.create-treatment-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-treatment-plan';

    signatures: createTreatmentPlan.Signatures;
  };
  apiName: 'createTreatmentPlan';
  type: 'action';
  unsanitizedApiName: 'create-treatment-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const createTreatmentPlan: createTreatmentPlan = {
  apiName: 'createTreatmentPlan',
  type: 'action',
  unsanitizedApiName: 'create-treatment-plan',
  osdkMetadata: $osdkMetadata,
};
