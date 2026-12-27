import { reportBuildDiagnostics } from "./diagnostics.ts";

reportBuildDiagnostics();

export { defineEnv } from "./env.ts";

export type {
  Preset,
  Environment,
  CreateEnvOptions,
  ResolvedEnvironment,
  EnvResolveOptions,
} from "./types.ts";
