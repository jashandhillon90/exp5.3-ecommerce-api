import 'dotenv/config'; // Sabse pehli line yahi honi chahiye
import express from 'express';
import connectDB from './src/config/db.js';
import categoryRoutes from './src/routes/categoryRoutes.js';
import productRoutes from './src/routes/productRoutes.js';

const app = express();
app.use(express.json());

// Debugging ke liye check karein terminal mein kya aata hai
console.log("Checking URI Connection..."); 

app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 5000;
// index.js mein routes se pehle add karein
app.use(express.static('public'));
// Yahan connect hone ke baad hi server start hoga
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Server listening on port ${PORT}`);
    });
}).catch(err => {
    console.error("Failed to start server:", err.message);
});