import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(
  process.env.POSTGRES_URI || 'postgres://postgres:postgres@localhost:5432/aipatch',
  {
    dialect: 'postgres',
    logging: false,
  }
);
