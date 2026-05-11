import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    email: { type: String, required: true, lowercase: true, trim: true, unique: true, index: true },
    phone: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true, index: true },
    position: { type: String, required: true, trim: true },
    salary: { type: Number, required: true, min: 0, index: true },
    status: { type: String, enum: ['active', 'inactive', 'on_leave'], default: 'active', index: true },
    profileImage: { type: String, default: null },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

employeeSchema.index({ name: 'text', email: 'text' });

export const Employee = mongoose.model('Employee', employeeSchema);
