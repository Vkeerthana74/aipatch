import express from 'express';
import { Alert } from '../models/Alert.js';

const router = express.Router();

// Get all alerts
router.get('/', async (req, res) => {
  const alerts = await Alert.findAll();
  res.json(alerts);
});

// Create an alert
router.post('/', async (req, res) => {
  const alert = await Alert.create(req.body);
  res.status(201).json(alert);
});

// Delete an alert
router.delete('/:id', async (req, res) => {
  const alert = await Alert.findByPk(req.params.id);
  if (!alert) return res.status(404).end();
  await alert.destroy();
  res.status(204).end();
});

export default router;
