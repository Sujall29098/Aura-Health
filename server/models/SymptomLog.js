import mongoose from 'mongoose';

const symptomLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    symptomInput: {
      type: String,
      required: [true, 'Symptom input is required'],
      trim: true,
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
    },
    generalConditions: {
      type: String,
      trim: true,
      default: 'None',
    },
    aiResponse: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const SymptomLog = mongoose.model('SymptomLog', symptomLogSchema);
export default SymptomLog;
