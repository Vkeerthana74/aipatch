import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

export const Alert = sequelize.define('Alert', {
  message: DataTypes.STRING,
  type: DataTypes.STRING,
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});
