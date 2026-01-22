const mongoose = require('mongoose');

const configSchema = new mongoose.Schema({
    key: { type: String, required: true, unique: true }, // e.g., 'ADMIN_SECRET_KEY'
    value: { type: String, required: true }
});

module.exports = mongoose.model('Config', configSchema);
