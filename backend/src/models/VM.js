import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

export const VM = sequelize.define('VM', {
  name: DataTypes.STRING,
  os: DataTypes.STRING,
  ip: DataTypes.STRING,
  status: DataTypes.STRING,
  lastPatched: DataTypes.DATE
});
