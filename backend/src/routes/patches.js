import express from 'express';
import { Patch } from '../models/Patch.js';

const router = express.Router();

// Get all patches
router.get('/', async (req, res) => {
  const patches = await Patch.findAll();
  res.json(patches);
});

// Create a patch
router.post('/', async (req, res) => {
  const patch = await Patch.create(req.body);
  res.status(201).json(patch);
});

// Update a patch
router.put('/:id', async (req, res) => {
  const patch = await Patch.findByPk(req.params.id);
  if (!patch) return res.status(404).end();
  await patch.update(req.body);
  res.json(patch);
});

// Delete a patch
router.delete('/:id', async (req, res) => {
  const patch = await Patch.findByPk(req.params.id);
  if (!patch) return res.status(404).end();
  await patch.destroy();
  res.status(204).end();
});

export default router;
