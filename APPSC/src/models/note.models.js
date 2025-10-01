import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    completed: {
        type: Boolean,
        default: false  // ← NUEVO CAMPO IMPORTANTE
    },
    date: {
        type: Date,
        default: Date.now
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true  // ← Corregí "require" por "required"
    }
}, {
    timestamps: true,
});

// ↓↓↓ CORREGIR: Exportar noteSchema, NO userSchema ↓↓↓
export default mongoose.model('Note', noteSchema);
