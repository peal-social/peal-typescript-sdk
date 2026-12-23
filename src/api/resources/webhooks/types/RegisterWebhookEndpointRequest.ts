import * as core from '../../../../core';
import { ConsistencyMode, consistencyMode } from '../../../types/ConsistencyMode';
import {
  RegisterWebhookEndpointInput,
  registerWebhookEndpointInput,
  registerWebhookEndpointInputRequest,
  registerWebhookEndpointInputResponse,
} from '../../../types/RegisterWebhookEndpointInput';

/**
 * Add a webhook
 */
export interface RegisterWebhookEndpointRequest {
  /** Makes retries safe. Send the same ID with the same input and Peal applies it once. */
  commandId?: string | null;
  /** `strong` waits until lists include this change. `eventual` returns right away. */
  consistency?: ConsistencyMode | null;
  input: RegisterWebhookEndpointInput;
}

/**
 * Cast schema for the RegisterWebhookEndpointRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const registerWebhookEndpointRequest = core.cast.identity<RegisterWebhookEndpointRequest>();

/**
 * Cast schema for mapping API responses to the RegisterWebhookEndpointRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const registerWebhookEndpointRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['commandId', 'consistency', 'input']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      commandId: raw['commandId'],
      consistency: raw['consistency'],
      input:
        raw['input'] == null
          ? raw['input']
          : registerWebhookEndpointInputResponse.parse(raw['input']),
    };
  },
  ['input'],
);

/**
 * Cast schema for mapping the RegisterWebhookEndpointRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const registerWebhookEndpointRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      commandId: raw['commandId'],
      consistency: raw['consistency'],
      input:
        raw['input'] == null
          ? raw['input']
          : registerWebhookEndpointInputRequest.parse(raw['input']),
    };
  },
  ['input'],
);
