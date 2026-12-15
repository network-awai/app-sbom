import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishWasmArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactName: {
      displayName: 'ArtifactName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    binarySizeBytes: {
      displayName: 'BinarySizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceCommitHash: {
      displayName: 'SourceCommitHash';
      multiplicity: false;
      nullable: true;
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
   * Mark a compiled WASM artifact as published and record its publication metadata.
   */
  export interface Params {
    readonly artifactName: ActionParam.PrimitiveType<'string'>;

    readonly binarySizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceCommitHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a compiled WASM artifact as published and record its publication metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishWasmArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishWasmArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a compiled WASM artifact as published and record its publication metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactName
 * @param {ActionParam.PrimitiveType<"integer">} binarySizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [sourceCommitHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishWasmArtifact extends ActionDefinition<publishWasmArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishWasmArtifact';
    description: 'Mark a compiled WASM artifact as published and record its publication metadata.';
    displayName: 'Publish WASM Artifact';
    modifiedEntities: {
      WasmBuildArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: publishWasmArtifact.ParamsDefinition;
    rid: 'ri.action.publish-wasm-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-wasm-artifact';

    signatures: publishWasmArtifact.Signatures;
  };
  apiName: 'publishWasmArtifact';
  type: 'action';
  unsanitizedApiName: 'publish-wasm-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishWasmArtifact: publishWasmArtifact = {
  apiName: 'publishWasmArtifact',
  type: 'action',
  unsanitizedApiName: 'publish-wasm-artifact',
  osdkMetadata: $osdkMetadata,
};
