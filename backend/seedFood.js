const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Food = require('./models/Food');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await Food.deleteMany();

        const foods = [
            {
                name: 'Butter Chicken',
                price: 350,
                image: 'https://cdn.pixabay.com/photo/2019/08/17/13/21/butter-chicken-4412211_1280.jpg',
                category: 'Main Course'
            },
            {
                name: 'Chicken Biryani',
                price: 280,
                image: 'https://cdn.pixabay.com/photo/2022/02/12/15/01/biryani-7009110_1280.jpg',
                category: 'Rice'
            },
            {
                name: 'Paneer Tikka',
                price: 220,
                image: 'https://cdn.pixabay.com/photo/2019/11/04/12/16/paneer-tikka-4601053_1280.jpg',
                category: 'Starters'
            },
            {
                name: 'Masala Dosa',
                price: 150,
                image: 'https://cdn.pixabay.com/photo/2021/04/05/16/16/dosa-6153673_1280.jpg',
                category: 'South Indian'
            },
            {
                name: 'Samosa',
                price: 40,
                image: 'https://cdn.pixabay.com/photo/2021/06/15/07/58/samosa-6337851_1280.jpg',
                category: 'Snacks'
            }
        ];

        await Food.insertMany(foods);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
