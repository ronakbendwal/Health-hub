const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
    name: { type: String, required: true },
    generic_name: { type: String, required: true },
    manufacturer: { type: String, required: true },
    composition: { type: String, required: true },
    description: { type: String, required: true },
    indication: { type: String },
    contraindications: { type: String },
    side_effects: { type: String },
    dosage: { type: String },
    prescription_requirements: { type: Boolean, default: false },
    pricing: {  
        original_price: { type: Number, required: true },
        discount: { type: Number, default: 0 }
    },
    stock_management: {  
        stock_available: { type: Number, required: true },
        batch_info: { type: String },
        expiry_date: { type: Date, required: true }
    },
    category: { type: String },
    reviews: [{
        rating: { type: Number, min: 1, max: 5 },
        text: { type: String }
    }]
}, { timestamps: true });

// Add text indexing to fields for search functionality
MedicineSchema.index({ name: 'text', generic_name: 'text', description: 'text', indications: 'text', contraindications: 'text' });

const Medicine = mongoose.model('Medicine', MedicineSchema);
module.exports = Medicine;