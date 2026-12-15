import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueTriageVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conditionCode: {
      displayName: 'ConditionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isEmergencyEscalation: {
      displayName: 'IsEmergencyEscalation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    triageTimestamp: {
      displayName: 'TriageTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Classify a rhinitis presentation into one of the five condition sub-ADRs and assign urgency level.
   */
  export interface Params {
    readonly conditionCode: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEmergencyEscalation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly triageTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Classify a rhinitis presentation into one of the five condition sub-ADRs and assign urgency level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueTriageVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueTriageVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Classify a rhinitis presentation into one of the five condition sub-ADRs and assign urgency level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} conditionCode
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEmergencyEscalation]
 * @param {ActionParam.PrimitiveType<"timestamp">} triageTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} urgencyLevel
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueTriageVerdict extends ActionDefinition<issueTriageVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueTriageVerdict';
    description: 'Classify a rhinitis presentation into one of the five condition sub-ADRs and assign urgency level.';
    displayName: 'Issue Triage Verdict';
    modifiedEntities: {
      TriageVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: issueTriageVerdict.ParamsDefinition;
    rid: 'ri.action.issue-triage-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-triage-verdict';

    signatures: issueTriageVerdict.Signatures;
  };
  apiName: 'issueTriageVerdict';
  type: 'action';
  unsanitizedApiName: 'issue-triage-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueTriageVerdict: issueTriageVerdict = {
  apiName: 'issueTriageVerdict',
  type: 'action',
  unsanitizedApiName: 'issue-triage-verdict',
  osdkMetadata: $osdkMetadata,
};
