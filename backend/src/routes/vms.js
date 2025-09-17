import express from 'express';
import { VM } from '../models/VM.js';
import { Op } from 'sequelize';

const router = express.Router();

// Get all VMs
router.get('/', async (req, res) => {
  const vms = await VM.findAll();
  res.json(vms);
});

// Create a VM
router.post('/', async (req, res) => {
  const vm = await VM.create(req.body);
  res.status(201).json(vm);
});

// Update a VM
router.put('/:id', async (req, res) => {
  const vm = await VM.findByPk(req.params.id);
  if (!vm) return res.status(404).end();
  await vm.update(req.body);
  res.json(vm);
});

// Delete a VM
router.delete('/:id', async (req, res) => {
  const vm = await VM.findByPk(req.params.id);
  if (!vm) return res.status(404).end();
  await vm.destroy();
  res.status(204).end();
});

// Search VMs by hostname
router.get('/search', async (req, res) => {
  const { hostname } = req.query;
  if (!hostname) return res.status(400).json({ error: 'hostname query param required' });
  const vms = await VM.findAll({
    where: {
      name: {
        [Op.iLike]: `%${hostname}%`
      }
    }
  });
  res.json(vms);
});

export default router;
