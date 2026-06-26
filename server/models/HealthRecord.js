import mongoose from 'mongoose';

const healthRecordSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    height: {
      type: Number, // in cm
      required: [true, 'Height is required'],
    },
    weight: {
      type: Number, // in kg
      required: [true, 'Weight is required'],
    },
    bloodGroup: {
      type: String,
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'],
      default: 'Unknown',
    },
    allergies: {
      type: [String],
      default: [],
    },
    medicalNotes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const HealthRecord = mongoose.model('HealthRecord', healthRecordSchema);
export default HealthRecord;
