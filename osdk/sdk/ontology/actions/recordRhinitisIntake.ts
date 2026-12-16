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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    conditionCode: {
      displayName: 'ConditionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentObtained: {
      displayName: 'ConsentObtained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    priorTreatmentCount: {
      displayName: 'PriorTreatmentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    symptomOnset: {
      displayName: 'SymptomOnset';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    symptomSeverity: {
      displayName: 'SymptomSeverity';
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
   * Creates a new RhinitisIntake record capturing patient symptom profile, condition code, and consent status for the mitate diagnostic routing pipeline.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly conditionCode: ActionParam.PrimitiveType<'string'>;

    readonly consentObtained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly priorTreatmentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly symptomOnset: ActionParam.PrimitiveType<'timestamp'>;

    readonly symptomSeverity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new RhinitisIntake record capturing patient symptom profile, condition code, and consent status for the mitate diagnostic routing pipeline.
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
 * Creates a new RhinitisIntake record capturing patient symptom profile, condition code, and consent status for the mitate diagnostic routing pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} conditionCode
 * @param {ActionParam.PrimitiveType<"boolean">} [consentObtained]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [priorTreatmentCount]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} symptomOnset
 * @param {ActionParam.PrimitiveType<"integer">} symptomSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordRhinitisIntake extends ActionDefinition<recordRhinitisIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRhinitisIntake';
    description: 'Creates a new RhinitisIntake record capturing patient symptom profile, condition code, and consent status for the mitate diagnostic routing pipeline.';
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
