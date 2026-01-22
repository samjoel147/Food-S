const express = require('express');
const router = express.Router();
const Food = require('../models/Food');
const { protect, admin } = require('../middleware/authMiddleware');

// Get all food items
router.get('/', async (req, res) => {
    try {
        const food = await Food.find({});
        res.json(food);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Add food item (Admin)
router.post('/', protect, admin, async (req, res) => {
    const { name, price, image, category } = req.body;
    try {
        const food = new Food({ name, price, image, category });
        const createdFood = await food.save();
        res.status(201).json(createdFood);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update food item (Admin)
router.put('/:id', protect, admin, async (req, res) => {
    const { name, price, image, category } = req.body;
    try {
        const food = await Food.findById(req.params.id);
        if (food) {
            food.name = name;
            food.price = price;
            food.image = image;
            food.category = category;
            const updatedFood = await food.save();
            res.json(updatedFood);
        } else {
            res.status(404).json({ message: 'Food not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Delete food item (Admin)
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);
        if (food) {
            await food.deleteOne();
            res.json({ message: 'Food removed' });
        } else {
            res.status(404).json({ message: 'Food not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
