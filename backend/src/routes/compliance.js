import express from 'express';
import { Compliance } from '../models/Compliance.js';
import { VM } from '../models/VM.js';
import { Patch } from '../models/Patch.js';

const router = express.Router();

// Get all compliance records
router.get('/', async (req, res) => {
  const records = await Compliance.findAll({ include: [VM, Patch] });
  res.json(records);
});

// Create a compliance record
router.post('/', async (req, res) => {
  const record = await Compliance.create(req.body);
  res.status(201).json(record);
});

// Update a compliance record
router.put('/:id', async (req, res) => {
  const record = await Compliance.findByPk(req.params.id);
  if (!record) return res.status(404).end();
  await record.update(req.body);
  res.json(record);
});

// Delete a compliance record
router.delete('/:id', async (req, res) => {
  const record = await Compliance.findByPk(req.params.id);
  if (!record) return res.status(404).end();
  await record.destroy();
  res.status(204).end();
});

export default router;
