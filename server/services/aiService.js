/**
 * AuraHealth AI Service
 * Handles AI generation for symptoms analysis and wellness reports.
 * Falls back to a mock rule-based generator if GEMINI_API_KEY is not defined.
 */

// Simple keyword-based educational fallback generator
const getMockSymptomResponse = (symptoms, duration, age, conditions) => {
  const sym = symptoms.toLowerCase();
  let suggestions = "Ensure you stay well-hydrated, get adequate rest, and monitor your symptoms closely.";
  let safetyAdvice = "If your symptoms persist, worsen, or cause you concern, please consult a qualified healthcare professional.";
  
  if (sym.includes('fever') || sym.includes('temp')) {
    suggestions = "Rest in a cool room, drink plenty of water to prevent dehydration, and consider cool compresses on the forehead.";
  } else if (sym.includes('headache') || sym.includes('migraine')) {
    suggestions = "Rest in a quiet, dark room, ensure you're hydrated, reduce screen time, and try gentle temple massages.";
  } else if (sym.includes('cough') || sym.includes('throat') || sym.includes('cold')) {
    suggestions = "Stay hydrated with warm fluids (like herbal tea or warm water with honey), use a humidifier, and rest your voice.";
  } else if (sym.includes('stomach') || sym.includes('belly') || sym.includes('nausea') || sym.includes('diarrhea')) {
    suggestions = "Stick to bland foods (BRAT diet: bananas, rice, applesauce, toast), drink electrolyte fluids, and avoid greasy or spicy foods.";
  } else if (sym.includes('chest') || sym.includes('breath') || sym.includes('heart')) {
    return `### Educational Awareness\nChest discomfort or shortness of breath can range from minor issues to urgent conditions.\n\n### Suggestions\n- Rest in an upright, comfortable position.\n- Avoid physical exertion immediately.\n\n> [!CAUTION]\n> **IMMEDIATE ATTENTION REQUIRED**: Chest pain or difficulty breathing can be signs of a medical emergency. If these symptoms are severe, crushing, or accompanied by pain radiating to your arm or jaw, please seek immediate emergency medical care.`;
  }

  return `### Educational Awareness
Symptoms of "${symptoms}" lasting "${duration}" for an individual of age ${age} can occur due to various reasons, such as minor viral infections, fatigue, or stress.

### Wellness Suggestions
- **Hydration**: Drink sufficient water throughout the day.
- **Rest**: Aim for 7-8 hours of quality sleep to help your body recover.
- **Lifestyle**: ${suggestions}

### Next Steps & Safety Warning
> [!IMPORTANT]
> This information is educational and does not constitute medical advice or diagnosis. ${safetyAdvice}`;
};

// Simple keyword-based report fallback generator
const getMockReportSummary = (logs) => {
  if (!logs || logs.length === 0) {
    return "No recent wellness logs found. Please start logging your daily water, sleep, and exercise to generate a health trend summary.";
  }

  // Calculate averages
  let totalSleep = 0;
  let totalWater = 0;
  let totalExercise = 0;
  let moodCounts = {};

  logs.forEach(log => {
    totalSleep += log.sleepHours;
    totalWater += log.waterIntake;
    totalExercise += log.exerciseMinutes;
    moodCounts[log.mood] = (moodCounts[log.mood] || 0) + 1;
  });

  const count = logs.length;
  const avgSleep = (totalSleep / count).toFixed(1);
  const avgWater = (totalWater / count).toFixed(0);
  const avgExercise = (totalExercise / count).toFixed(0);

  // Find dominant mood
  let dominantMood = 'Neutral';
  let maxMoodCount = 0;
  Object.entries(moodCounts).forEach(([mood, cnt]) => {
    if (cnt > maxMoodCount) {
      maxMoodCount = cnt;
      dominantMood = mood;
    }
  });

  let analysis = `Based on your last ${count} logged days, your average sleep was **${avgSleep} hours**, average water intake was **${avgWater} ml**, and average daily exercise was **${avgExercise} minutes**. Your dominant mood has been **${dominantMood}**.`;
  
  let recommendations = [];
  if (avgSleep < 7) {
    recommendations.push("Your sleep duration is lower than the recommended 7-9 hours. Consider establishing a relaxing bedtime routine and reducing screen usage before sleep.");
  } else {
    recommendations.push("Excellent work maintaining a healthy sleep pattern!");
  }

  if (avgWater < 2000) {
    recommendations.push("Hydration levels are a bit low. Try keeping a reusable water bottle near you and sipping water periodically to hit at least 2,000ml daily.");
  } else {
    recommendations.push("Great job staying hydrated. Consistent water intake supports energy levels and digestion.");
  }

  if (avgExercise < 30) {
    recommendations.push("You log less than 30 minutes of physical activity on average. Adding a 15-minute brisk walk or light stretching can significantly boost cardiovascular health.");
  } else {
    recommendations.push("Fantastic commitment to physical fitness!");
  }

  return `### Weekly Health Summary (AI-Generated Insights)

${analysis}

### Lifestyle Guidance
${recommendations.map(rec => `- ${rec}`).join('\n')}

> [!NOTE]
> These suggestions are driven by basic wellness statistics and are meant to encourage healthy habits. They are not clinical diagnoses.`;
};

// Generative AI content handler (Gemini 1.5 Flash via REST)
const generateWithGemini = async (prompt) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key') {
    throw new Error('Gemini API key is not configured');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt }
          ]
        }
      ],
      generationConfig: {
        maxOutputTokens: 800,
        temperature: 0.2,
      }
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API Error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Empty response from Gemini API');
  }

  return text.trim();
};

export const analyzeSymptoms = async ({ symptomInput, duration, age, generalConditions }) => {
  const systemPrompt = `You are AuraHealth, a safe educational AI wellness assistant.
Provide helpful, educational wellness guidance about symptoms, but adhere strictly to these rules:
1. NEVER diagnose a clinical condition or tell the user they definitely have a specific disease.
2. NEVER prescribe medication, dosages, or tell them what medicine to take.
3. NEVER provide emergency advice. If symptoms suggest a serious emergency (e.g. chest pain, severe breathing difficulty), instruct them to call local emergency services immediately.
4. Keep the tone calm, structured, and informative.
5. Always advise the user to consult a licensed medical professional for proper assessment.

User Symptoms Context:
- Symptoms: ${symptomInput}
- Duration: ${duration}
- Age: ${age}
- General Conditions: ${generalConditions}

Format the response using clean Markdown with sections:
- Educational Awareness (what general issues might cause this)
- Wellness Suggestions (basic habits like rest, hydration, diet)
- Safety Guidance (when to see a doctor or seek immediate care)`;

  try {
    return await generateWithGemini(systemPrompt);
  } catch (error) {
    console.warn('AI Service falling back to rule-based generation due to:', error.message);
    return getMockSymptomResponse(symptomInput, duration, age, generalConditions);
  }
};

export const generateHealthSummary = async (wellnessLogs) => {
  const logsText = wellnessLogs.map(log => 
    `Date: ${new Date(log.date).toDateString()}, Sleep: ${log.sleepHours} hrs, Water: ${log.waterIntake} ml, Exercise: ${log.exerciseMinutes} mins, Mood: ${log.mood}`
  ).join('\n');

  const systemPrompt = `You are AuraHealth, a wellness insights AI. 
Review the following user wellness logs and generate a health summary.
Analyze the patterns of sleep, hydration (water), exercise, and mood.
Suggest positive lifestyle changes and encourage healthy habits.
Adhere to the rule that you do not diagnose conditions or give medical treatment.

Wellness logs history:
${logsText}

Format the response using clean Markdown with sections:
- Weekly Health Summary (narrative summary of habits)
- Lifestyle Guidance (concrete steps to improve sleep, water intake, exercise, or mood)
- Disclaimer (educational intent notice)`;

  try {
    return await generateWithGemini(systemPrompt);
  } catch (error) {
    console.warn('AI Service falling back to rule-based summary due to:', error.message);
    return getMockReportSummary(wellnessLogs);
  }
};
