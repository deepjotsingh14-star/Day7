const app = require('./src/app');
const connectDB = require('./src/config/database');
require('dotenv').config();


connectDB();
app.listen(8080, () => {
    console.log('Server is running on port 8080');
});