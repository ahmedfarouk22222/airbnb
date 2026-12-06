import { devEnv } from './env-modes/dev.env.js';
import { prodEnv } from './env-modes/prod.env.js';
import { stagingEnv } from './env-modes/staging.env.js';
import { EnvironmentInterface } from './env.interface.js';

const environments: Record<string, () => EnvironmentInterface> = {
  dev: devEnv,
  staging: stagingEnv,
  prod: prodEnv,
};
export default (): EnvironmentInterface => {
  const nodeEnv = process.env.NODE_ENV || 'dev';
  const getEnvetoLoad = environments[nodeEnv];
  console.log(`Loaded environment: ${nodeEnv}`);
  console.log(`Port: ${getEnvetoLoad().PORT}`);

  return getEnvetoLoad();
};
