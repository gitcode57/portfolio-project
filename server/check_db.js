const mongoose = require('mongoose');
require('dotenv').config();
const Profile = require('./models/Profile');

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const profile = await Profile.findOne();
        if (profile) {
            console.log('SUCCESS: Data found in DB');
            console.log('Name:', profile.name);
        } else {
            console.log('FAILURE: No profile found in DB');
        }
        process.exit(0);
    } catch (err) {
        console.error('ERROR:', err.message);
        process.exit(1);
    }
};

checkDB();
