import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordRhinitisIntake {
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
    environmentalTriggerList: {
      displayName: 'EnvironmentalTriggerList';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    priorTreatmentHistory: {
      displayName: 'PriorTreatmentHistory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    symptomOnsetDate: {
      displayName: 'SymptomOnsetDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    symptomSeverityScore: {
      displayName: 'SymptomSeverityScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Create a new rhinitis intake record capturing patient symptom profile and environmental triggers.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly environmentalTriggerList: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly priorTreatmentHistory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly symptomOnsetDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly symptomSeverityScore: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new rhinitis intake record capturing patient symptom profile and environmental triggers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordRhinitisIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordRhinitisIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new rhinitis intake record capturing patient symptom profile and environmental triggers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} environmentalTriggerList
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [priorTreatmentHistory]
 * @param {ActionParam.PrimitiveType<"timestamp">} symptomOnsetDate
 * @param {ActionParam.PrimitiveType<"integer">} symptomSeverityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordRhinitisIntake extends ActionDefinition<recordRhinitisIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRhinitisIntake';
    description: 'Create a new rhinitis intake record capturing patient symptom profile and environmental triggers.';
    displayName: 'Record Rhinitis Intake';
    modifiedEntities: {
      RhinitisIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: recordRhinitisIntake.ParamsDefinition;
    rid: 'ri.action.record-rhinitis-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-rhinitis-intake';

    signatures: recordRhinitisIntake.Signatures;
  };
  apiName: 'recordRhinitisIntake';
  type: 'action';
  unsanitizedApiName: 'record-rhinitis-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordRhinitisIntake: recordRhinitisIntake = {
  apiName: 'recordRhinitisIntake',
  type: 'action',
  unsanitizedApiName: 'record-rhinitis-intake',
  osdkMetadata: $osdkMetadata,
};
