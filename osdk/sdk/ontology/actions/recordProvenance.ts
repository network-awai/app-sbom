import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordProvenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildEnvironmentHash: {
      displayName: 'BuildEnvironmentHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    builderIdentity: {
      displayName: 'BuilderIdentity';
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
    isReproducible: {
      displayName: 'IsReproducible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenanceTimestamp: {
      displayName: 'ProvenanceTimestamp';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Capture and store provenance metadata for a WASM build artifact including builder identity and environment hash.
   */
  export interface Params {
    readonly buildEnvironmentHash: ActionParam.PrimitiveType<'string'>;

    readonly builderIdentity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReproducible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Capture and store provenance metadata for a WASM build artifact including builder identity and environment hash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordProvenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordProvenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Capture and store provenance metadata for a WASM build artifact including builder identity and environment hash.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildEnvironmentHash
 * @param {ActionParam.PrimitiveType<"string">} builderIdentity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReproducible]
 * @param {ActionParam.PrimitiveType<"timestamp">} provenanceTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordProvenance extends ActionDefinition<recordProvenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordProvenance';
    description: 'Capture and store provenance metadata for a WASM build artifact including builder identity and environment hash.';
    displayName: 'Record Provenance';
    modifiedEntities: {
      ProvenanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordProvenance.ParamsDefinition;
    rid: 'ri.action.record-provenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-provenance';

    signatures: recordProvenance.Signatures;
  };
  apiName: 'recordProvenance';
  type: 'action';
  unsanitizedApiName: 'record-provenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordProvenance: recordProvenance = {
  apiName: 'recordProvenance',
  type: 'action',
  unsanitizedApiName: 'record-provenance',
  osdkMetadata: $osdkMetadata,
};
