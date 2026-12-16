import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordOutcomeFollowup {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adverseEventOccurred: {
      displayName: 'AdverseEventOccurred';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    followupTimestamp: {
      displayName: 'FollowupTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outcomeNotes: {
      displayName: 'OutcomeNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planAdherenceScore: {
      displayName: 'PlanAdherenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    symptomResolutionScore: {
      displayName: 'SymptomResolutionScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Logs a post-treatment follow-up record tracking symptom resolution, adverse events, and plan adherence for the associated treatment plan.
   */
  export interface Params {
    readonly adverseEventOccurred: ActionParam.PrimitiveType<'boolean'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followupTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outcomeNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly planAdherenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly symptomResolutionScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a post-treatment follow-up record tracking symptom resolution, adverse events, and plan adherence for the associated treatment plan.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordOutcomeFollowup.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordOutcomeFollowup.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a post-treatment follow-up record tracking symptom resolution, adverse events, and plan adherence for the associated treatment plan.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} adverseEventOccurred
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} followupTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [outcomeNotes]
 * @param {ActionParam.PrimitiveType<"double">} [planAdherenceScore]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} symptomResolutionScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordOutcomeFollowup extends ActionDefinition<recordOutcomeFollowup.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordOutcomeFollowup';
    description: 'Logs a post-treatment follow-up record tracking symptom resolution, adverse events, and plan adherence for the associated treatment plan.';
    displayName: 'Record Outcome Follow-up';
    modifiedEntities: {
      OutcomeFollowup: {
        created: true;
        modified: false;
      };
    };
    parameters: recordOutcomeFollowup.ParamsDefinition;
    rid: 'ri.action.record-outcome-followup';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-outcome-followup';

    signatures: recordOutcomeFollowup.Signatures;
  };
  apiName: 'recordOutcomeFollowup';
  type: 'action';
  unsanitizedApiName: 'record-outcome-followup';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordOutcomeFollowup: recordOutcomeFollowup = {
  apiName: 'recordOutcomeFollowup',
  type: 'action',
  unsanitizedApiName: 'record-outcome-followup',
  osdkMetadata: $osdkMetadata,
};
