import mongoose from 'mongoose';

const wellnessLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    sleepHours: {
      type: Number,
      min: 0,
      max: 24,
      required: [true, 'Sleep duration is required'],
    },
    waterIntake: {
      type: Number, // in ml
      min: 0,
      required: [true, 'Water intake is required'],
    },
    exerciseMinutes: {
      type: Number, // in minutes
      min: 0,
      required: [true, 'Exercise duration is required'],
    },
    mood: {
      type: String,
      enum: ['Excellent', 'Good', 'Neutral', 'Bad', 'Terrible'],
      required: [true, 'Mood description is required'],
    },
    wellnessScore: {
      type: Number, // calculated scale of 1-100
      default: 70,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to ensure unique log per user per date (optional, let's just query by date ranges)
wellnessLogSchema.index({ userId: 1, date: 1 });

const WellnessLog = mongoose.model('WellnessLog', wellnessLogSchema);
export default WellnessLog;
