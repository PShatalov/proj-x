import dotenv from 'dotenv';
import { cleanEnv, str, num } from 'envalid';

import { NODE_ENV_TYPE } from '@app/constants/env';

dotenv.config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

export const env = cleanEnv(process.env, {
  NODE_ENV: str({
    desc: 'The node environment type',
    choices: Object.values(NODE_ENV_TYPE),
  }),
  PORT: num({
    desc: 'Application port',
  }),
  LOG_LEVEL: str({
    desc: 'Log level',
    default: 'info',
  }),
});
