import { Sequelize } from 'sequelize-typescript';
import { appConfig } from '../config';
import { User } from '../users/models/user.model';
import { Book } from '../books/models/book.model';
import { Borrowing } from '../borrowings/models/borrowing.model';

export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async () => {
      const sequelize = new Sequelize({
        dialect: appConfig.database.dialect as any,
        host: appConfig.database.host,
        port: appConfig.database.port,
        username: appConfig.database.username,
        password: appConfig.database.password,
        database: appConfig.database.database,
        logging: appConfig.database.logging ? console.log : false,
      });

      sequelize.addModels([User, Book, Borrowing]);
      await sequelize.sync();
      return sequelize;
    },
  },
];
