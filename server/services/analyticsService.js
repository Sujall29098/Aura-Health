import WellnessLog from '../models/WellnessLog.js';

export const getWellnessStats = async (userId, days = 7) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  // Retrieve logs in date range
  const logs = await WellnessLog.find({
    userId,
    date: { $gte: startDate },
  }).sort({ date: 1 });

  if (logs.length === 0) {
    return {
      averageSleep: 0,
      averageWater: 0,
      averageExercise: 0,
      currentWellnessScore: 0,
      logs: [],
    };
  }

  // Calculate averages
  let totalSleep = 0;
  let totalWater = 0;
  let totalExercise = 0;
  let totalScore = 0;

  logs.forEach((log) => {
    totalSleep += log.sleepHours;
    totalWater += log.waterIntake;
    totalExercise += log.exerciseMinutes;
    totalScore += log.wellnessScore;
  });

  const count = logs.length;

  return {
    averageSleep: (totalSleep / count).toFixed(1),
    averageWater: (totalWater / count).toFixed(0),
    averageExercise: (totalExercise / count).toFixed(0),
    currentWellnessScore: (totalScore / count).toFixed(0),
    logs,
  };
};

export const calculateWellnessScore = (sleepHours, waterIntake, exerciseMinutes, mood) => {
  // Simple heuristic score calculation (0 - 100)
  let score = 0;

  // Sleep: 8 hours is optimal (35 pts)
  if (sleepHours >= 7 && sleepHours <= 9) score += 35;
  else if (sleepHours >= 6 || sleepHours === 10) score += 25;
  else if (sleepHours > 4) score += 15;
  else score += 5;

  // Water: 2500 ml is optimal (30 pts)
  if (waterIntake >= 2500) score += 30;
  else if (waterIntake >= 2000) score += 25;
  else if (waterIntake >= 1500) score += 20;
  else if (waterIntake >= 1000) score += 10;
  else score += 5;

  // Exercise: 30+ minutes is optimal (20 pts)
  if (exerciseMinutes >= 45) score += 20;
  else if (exerciseMinutes >= 30) score += 15;
  else if (exerciseMinutes >= 15) score += 10;
  else if (exerciseMinutes > 0) score += 5;

  // Mood: (15 pts)
  const moodPoints = {
    Excellent: 15,
    Good: 12,
    Neutral: 9,
    Bad: 5,
    Terrible: 2,
  };
  score += moodPoints[mood] || 9;

  return score;
};
