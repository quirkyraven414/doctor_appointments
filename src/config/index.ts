import merge from 'lodash.merge';
import { PublicConfig } from './public-config.interface';
import { SecretConfig } from './secret-config.interface';

type AppConfig = PublicConfig & SecretConfig;

const environment = process.env.NODE_ENV || 'local';

let publicConfig: PublicConfig;

switch (environment) {
  case 'production':
    publicConfig = require('./production-config.json');
    break;
  case 'staging':
    publicConfig = require('./staging-config.json');
    break;
  case 'development':
    publicConfig = require('./development-config.json');
    break;
  default:
    publicConfig = require('./local-config.json');
    break;
}

const secretConfig: SecretConfig = require('./secrets/config.json');

export const appConfig: AppConfig = merge({}, publicConfig, secretConfig);
