import merge from 'lodash.merge';
import { PublicConfig } from './public-config.interface';
import { SecretConfig } from './secret-config.interface';

type AppConfig = PublicConfig & SecretConfig;

const isDocker = process.env.DOCKER === 'true';

let publicConfig: PublicConfig;
if (isDocker) {
  publicConfig = require('./docker-config.json');
} else {
  publicConfig = require('./development-config.json');
}

const secretConfig: SecretConfig = require('./secrets/config.json');

export const appConfig: AppConfig = merge({}, publicConfig, secretConfig);
