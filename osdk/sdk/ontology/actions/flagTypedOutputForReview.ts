import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagTypedOutputForReview {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outputFormat: {
      displayName: 'OutputFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    producedAt: {
      displayName: 'ProducedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    qualityScore: {
      displayName: 'QualityScore';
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
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Sets a typed output back to pending review status when quality score falls below threshold or governor flags an anomaly.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outputFormat: ActionParam.PrimitiveType<'string'>;

    readonly producedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly qualityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a typed output back to pending review status when quality score falls below threshold or governor flags an anomaly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagTypedOutputForReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagTypedOutputForReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a typed output back to pending review status when quality score falls below threshold or governor flags an anomaly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} outputFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [producedAt]
 * @param {ActionParam.PrimitiveType<"double">} qualityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} wordCount
 */
export interface flagTypedOutputForReview extends ActionDefinition<flagTypedOutputForReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagTypedOutputForReview';
    description: 'Sets a typed output back to pending review status when quality score falls below threshold or governor flags an anomaly.';
    displayName: 'Flag Typed Output for Review';
    modifiedEntities: {
      TypedOutput: {
        created: true;
        modified: false;
      };
    };
    parameters: flagTypedOutputForReview.ParamsDefinition;
    rid: 'ri.action.flag-typed-output-for-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-typed-output-for-review';

    signatures: flagTypedOutputForReview.Signatures;
  };
  apiName: 'flagTypedOutputForReview';
  type: 'action';
  unsanitizedApiName: 'flag-typed-output-for-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagTypedOutputForReview: flagTypedOutputForReview = {
  apiName: 'flagTypedOutputForReview',
  type: 'action',
  unsanitizedApiName: 'flag-typed-output-for-review',
  osdkMetadata: $osdkMetadata,
};
