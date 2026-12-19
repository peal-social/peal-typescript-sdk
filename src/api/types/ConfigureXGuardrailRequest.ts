import * as core from '../../core';
import { ConsistencyMode, consistencyMode } from './ConsistencyMode';
import {
  ConfigureXGuardrailInput,
  configureXGuardrailInput,
  configureXGuardrailInputRequest,
  configureXGuardrailInputResponse,
} from './ConfigureXGuardrailInput';

/**
 * Configure X API spend guardrail
 */
export interface ConfigureXGuardrailRequest {
  /** Optional client-generated idempotency key so retries safely deduplicate. */
  commandId?: string | null;
  /** Read-your-writes consistency mode (`strong` waits for projection catch-up; `eventual` returns immediately). */
  consistency?: ConsistencyMode | null;
  input: ConfigureXGuardrailInput;
}

/**
 * Cast schema for the ConfigureXGuardrailRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configureXGuardrailRequest = core.cast.identity<ConfigureXGuardrailRequest>();

/**
 * Cast schema for mapping API responses to the ConfigureXGuardrailRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configureXGuardrailRequestResponse = core.cast.object(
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
        raw['input'] == null ? raw['input'] : configureXGuardrailInputResponse.parse(raw['input']),
    };
  },
  ['input'],
);

/**
 * Cast schema for mapping the ConfigureXGuardrailRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configureXGuardrailRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      commandId: raw['commandId'],
      consistency: raw['consistency'],
      input:
        raw['input'] == null ? raw['input'] : configureXGuardrailInputRequest.parse(raw['input']),
    };
  },
  ['input'],
);
