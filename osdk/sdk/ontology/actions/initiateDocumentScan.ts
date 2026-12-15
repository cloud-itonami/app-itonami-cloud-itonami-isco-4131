import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDocumentScan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentTitle: {
      displayName: 'DocumentTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isScanned: {
      displayName: 'IsScanned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sensitivityLevel: {
      displayName: 'SensitivityLevel';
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
   * Dispatches the scanning robot to perform page scanning on a source document, gated by the governor for sensitivity level.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentTitle: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isScanned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pageCount: ActionParam.PrimitiveType<'integer'>;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sensitivityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches the scanning robot to perform page scanning on a source document, gated by the governor for sensitivity level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDocumentScan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDocumentScan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches the scanning robot to perform page scanning on a source document, gated by the governor for sensitivity level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentTitle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isScanned]
 * @param {ActionParam.PrimitiveType<"integer">} pageCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"string">} sensitivityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDocumentScan extends ActionDefinition<initiateDocumentScan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDocumentScan';
    description: 'Dispatches the scanning robot to perform page scanning on a source document, gated by the governor for sensitivity level.';
    displayName: 'Initiate Document Scan';
    modifiedEntities: {
      SourceDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDocumentScan.ParamsDefinition;
    rid: 'ri.action.initiate-document-scan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-document-scan';

    signatures: initiateDocumentScan.Signatures;
  };
  apiName: 'initiateDocumentScan';
  type: 'action';
  unsanitizedApiName: 'initiate-document-scan';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDocumentScan: initiateDocumentScan = {
  apiName: 'initiateDocumentScan',
  type: 'action',
  unsanitizedApiName: 'initiate-document-scan',
  osdkMetadata: $osdkMetadata,
};
