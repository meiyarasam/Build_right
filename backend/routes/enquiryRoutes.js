const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// @desc    Create a new enquiry
// @route   POST /api/enquiry
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, projectType, message } = req.body;

        if (!name || !email || !phone || !projectType || !message) {
            return res.status(400).json({ message: 'Please fill in all fields' });
        }

        const enquiry = await Enquiry.create({
            name,
            email,
            phone,
            projectType,
            message
        });

        res.status(201).json(enquiry);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Get all enquiries (For Admin)
// @route   GET /api/enquiry
// @access  Private (To be implemented)
router.get('/', async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });
        res.status(200).json(enquiries);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
