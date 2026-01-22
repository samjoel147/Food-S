const mongoose = require('mongoose');
const Config = require('./models/Config');
const dotenv = require('dotenv');

dotenv.config();

const checkKey = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const config = await Config.findOne({ key: 'ADMIN_SECRET_KEY' });
        console.log('CURRENT_ADMIN_KEY:', config ? config.value : 'Not Set (Using Default)');
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkKey();
