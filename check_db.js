
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const PGListing = require('./models/PGListing');
const AuditLog = require('./models/AuditLog');

dotenv.config();

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');

        const userCount = await User.countDocuments();
        const listingCount = await PGListing.countDocuments();
        const logCount = await AuditLog.countDocuments();

        console.log(`Users: ${userCount}`);
        console.log(`Listings: ${listingCount}`);
        console.log(`Audit Logs: ${logCount}`);

        const topLogs = await AuditLog.find().limit(5).populate('adminId', 'email');
        console.log('Top 5 Logs:', JSON.stringify(topLogs, null, 2));

        await mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
    }
};

checkDB();
