import express from 'express';
import cors from 'cors';
import { sequelize } from './models/index.js';
import patchesRouter from './routes/patches.js';
import vmsRouter from './routes/vms.js';
import alertsRouter from './routes/alerts.js';
import complianceRouter from './routes/compliance.js';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Test DB connection and sync models
sequelize.authenticate()
  .then(() => {
    console.log('PostgreSQL connected');
    return sequelize.sync();
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('PostgreSQL connection error:', err);
  });

app.get('/', (req, res) => {
  res.send('AI Patch Backend Running');
});

app.use('/api/patches', patchesRouter);
app.use('/api/vms', vmsRouter);
app.use('/api/alerts', alertsRouter);
app.use('/api/compliance', complianceRouter);
