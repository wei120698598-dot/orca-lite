import type { HostRpcResultByMethod } from '../../../../shared/rpc-contract/rpc-result-by-method'
import type { RegisteredRpcMethod } from '../methods/rpc-method-registry'

type IsAny<T> = 0 extends 1 & T ? true : false

type HostResults = {
  [Method in RegisteredRpcMethod as Method['name']]: Awaited<ReturnType<Method['handler']>>
}

type MismatchedResult = {
  [Name in keyof HostRpcResultByMethod]: Name extends keyof HostResults
    ? IsAny<HostResults[Name]> extends true
      ? Name
      : [HostResults[Name]] extends [HostRpcResultByMethod[Name]]
        ? never
        : Name
    : Name
}[keyof HostRpcResultByMethod]

type AssertNever<T extends never> = T

/** Every reply in HostRpcResultByMethod is one its registered handler can give. */
export type RpcResultTypeParity = AssertNever<MismatchedResult>
