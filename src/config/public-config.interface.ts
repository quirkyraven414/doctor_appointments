export interface PublicConfig {
  app: {
    port: number;
    environment: string;
  };
  database: {
    host: string;
    port: number;
    database: string;
    dialect: string;
    logging: boolean;
  };
}
