import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';
import { VM } from './VM.js';
import { Patch } from './Patch.js';

export const Compliance = sequelize.define('Compliance', {
  status: DataTypes.STRING,
  checkedAt: DataTypes.DATE
});

Compliance.belongsTo(VM, { foreignKey: 'vmId' });
Compliance.belongsTo(Patch, { foreignKey: 'patchId' });
