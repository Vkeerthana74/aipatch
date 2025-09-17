import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

export const Patch = sequelize.define('Patch', {
  name: DataTypes.STRING,
  description: DataTypes.STRING,
  releaseDate: DataTypes.DATE,
  severity: DataTypes.STRING,
  complianceStatus: DataTypes.STRING
});
