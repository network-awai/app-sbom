import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateSlaCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowedLicenses: {
      displayName: 'AllowedLicenses';
      multiplicity: false;
      nullable: false;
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
    enforcementEnabled: {
      displayName: 'EnforcementEnabled';
      multiplicity: false;
      nullable: true;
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
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxVulnerabilityScore: {
      displayName: 'MaxVulnerabilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    policyName: {
      displayName: 'PolicyName';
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
   * Run the sbom_sla WASM module to evaluate whether current dependencies meet the SLA policy thresholds.
   */
  export interface Params {
    readonly allowedLicenses: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxVulnerabilityScore: ActionParam.PrimitiveType<'double'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the sbom_sla WASM module to evaluate whether current dependencies meet the SLA policy thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateSlaCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateSlaCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the sbom_sla WASM module to evaluate whether current dependencies meet the SLA policy thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedLicenses
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [enforcementEnabled]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"double">} maxVulnerabilityScore
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateSlaCompliance extends ActionDefinition<evaluateSlaCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateSlaCompliance';
    description: 'Run the sbom_sla WASM module to evaluate whether current dependencies meet the SLA policy thresholds.';
    displayName: 'Evaluate SLA Compliance';
    modifiedEntities: {
      SlaPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateSlaCompliance.ParamsDefinition;
    rid: 'ri.action.evaluate-sla-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-sla-compliance';

    signatures: evaluateSlaCompliance.Signatures;
  };
  apiName: 'evaluateSlaCompliance';
  type: 'action';
  unsanitizedApiName: 'evaluate-sla-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateSlaCompliance: evaluateSlaCompliance = {
  apiName: 'evaluateSlaCompliance',
  type: 'action',
  unsanitizedApiName: 'evaluate-sla-compliance',
  osdkMetadata: $osdkMetadata,
};
