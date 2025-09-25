import 'reflect-metadata';

import { Application } from '@app/Application';

import { env } from '@config/env';

const app = new Application();

const run = async () => {
  await app.init();
};

run().then(() => app.listen(env.PORT));
