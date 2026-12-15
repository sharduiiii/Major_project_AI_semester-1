export const STYLE_GUIDE_RULES = [
  'Always use simple and understandable language.',
  'Never blame the user.',
  'Avoid unnecessary technical terminology.',
  'Use a professional and reassuring tone.',
  'Keep messages concise.',
  'Give clear next steps.',
  'Never make unverified claims about transactions.',
  'Maintain consistent terminology throughout the application.',
  'Make messages accessible to different users.',
];

export const EMOTION_BEHAVIOR = {
  Worried:
    'The customer feels worried or anxious. Acknowledge their concern calmly, prioritize transparent status framing, and never speculate or make unverified promises about money movement.',
  Frustrated:
    'The customer feels frustrated. Respond patiently, eliminate every hint of blame, and give an immediate, low-friction recovery action.',
  Confused:
    'The customer feels confused. Explain what happened in plain cause-and-effect terms and give clear, easy-to-follow next steps.',
  Neutral:
    'The customer is in a neutral state. Keep the message crisp, clear, and helpful without unnecessary emotional padding.',
  Happy:
    'The customer is happy. Affirm the positive moment cleanly and offer a natural follow-up action.',
};

export const TONE_STYLE = {
  Simple:
    'Use short sentences, everyday words, and minimal punctuation—strip out all fluff while staying polite.',
  Professional:
    'Use respectful, polished, trustworthy banking phrasing with clear structure and balanced cadence.',
  Reassuring:
    'Use calm, supportive, patient language that lowers tension and highlights safe next steps.',
  Friendly:
    'Use warm, approachable, conversational wording with easy-to-follow instructions.',
  Formal:
    'Use official, dignified banking language without contractions or casual expressions.',
};

export const FACTUAL_ACCURACY_GUARDRAIL =
  'CRITICAL FACTUAL RULE: Never let tone or emotion alter the actual banking facts. Do not make unverified promises or claims about transaction status, settlement, or balances.';

/**
 * Builds the three-tier prompt comparison and structured prompt breakdown
 * so ClearCopy AI can both call Gemini and transparently show how
 * BOTH User Emotion and Desired Tone simultaneously shape the output.
 */
export function buildMicrocopyPrompts({
  messageType = 'Error Message',
  situation = 'Payment Failed',
  emotion = 'Worried',
  tone = 'Reassuring',
  characterLimit = 140,
  additionalInstructions = '',
}) {
  const cleanInstructions = additionalInstructions?.trim() || 'None specified.';
  const emotionDirective =
    EMOTION_BEHAVIOR[emotion] ||
    `The user feels "${emotion}". Respond with appropriate emotional sensitivity.`;
  const toneDirective =
    TONE_STYLE[tone] ||
    `Write in a ${tone} style, matching vocabulary and sentence structure to this voice.`;

  const structured = {
    assignedRole:
      'You are a Senior Banking UX Writer and Accessibility Specialist creating high-trust microcopy for a retail mobile banking app.',
    bankingSituation: `${situation} (Message Type: ${messageType})`,
    userEmotion: `Emotion = "${emotion}". Determines emotional context & sensitivity: ${emotionDirective}`,
    toneRequirements: `Tone = "${tone}". Determines vocabulary, sentence structure & style: ${toneDirective} BOTH Emotion ("${emotion}") and Tone ("${tone}") must visibly shape the Best Version simultaneously.`,
    characterLimit: `Strictly ${characterLimit} characters or fewer for the final Best Version message.`,
    accessibilityRequirements:
      'Write at a 6th–8th grade reading level (plain English), avoid idioms, ensure screen-reader clarity, and keep action verbs explicit.',
    restrictions: [...STYLE_GUIDE_RULES, FACTUAL_ACCURACY_GUARDRAIL],
    expectedOutputFormat: `Return valid JSON containing three progressive versions ("poor", "acceptable", "best"), each with "message", "explanation", "toneUsed", and "improvementsFromPrevious".`,
  };

  const poorPrompt = `Write a ${messageType.toLowerCase()} for a banking app when "${situation}" happens.`;

  const acceptablePrompt = [
    `Write a ${tone.toLowerCase()} ${messageType.toLowerCase()} for a banking app.`,
    `Situation: ${situation}.`,
    `Keep it under ${characterLimit} characters and tell the user what to do.`,
  ].join('\n');

  const bestPrompt = [
    `[ASSIGNED AI ROLE]`,
    structured.assignedRole,
    ``,
    `[BANKING SITUATION & MESSAGE TYPE]`,
    `Situation: ${situation}`,
    `Message Type: ${messageType}`,
    ``,
    `[1. USER EMOTION — EMOTIONAL CONTEXT & SENSITIVITY]`,
    `Selected Emotion: ${emotion}`,
    emotionDirective,
    ``,
    `[2. DESIRED TONE — VOCABULARY, SENTENCE STRUCTURE & STYLE]`,
    `Selected Tone: ${tone}`,
    toneDirective,
    ``,
    `[COMBINED EMOTION × TONE SYNTHESIS]`,
    `Synthesize BOTH "${emotion}" (emotional sensitivity) and "${tone}" (language style) simultaneously so changing either parameter noticeably changes the wording, pacing, and empathy framing.`,
    `Examples of how pairs behave:`,
    `- Worried + Simple = Short, clear, calming language.`,
    `- Worried + Professional = Formal, respectful language that acknowledges the concern.`,
    `- Frustrated + Reassuring = Patient, supportive language that avoids blame.`,
    `- Confused + Friendly = Approachable language with easy-to-follow instructions.`,
    ``,
    `[NON-NEGOTIABLE FACTUAL ACCURACY GUARDRAIL]`,
    FACTUAL_ACCURACY_GUARDRAIL,
    ``,
    `[CHARACTER LIMIT]`,
    `Maximum ${characterLimit} characters (strictly enforced for the Best Version).`,
    ``,
    `[ACCESSIBILITY REQUIREMENTS]`,
    structured.accessibilityRequirements,
    ``,
    `[BRAND STYLE GUIDE RESTRICTIONS]`,
    ...STYLE_GUIDE_RULES.map((rule, i) => `${i + 1}. ${rule}`),
    ``,
    `[ADDITIONAL INSTRUCTIONS]`,
    cleanInstructions,
    ``,
    `[EXPECTED OUTPUT FORMAT]`,
    `Return ONLY a JSON object with keys "poor", "acceptable", and "best".`,
    `Each key must contain: { "message": string, "explanation": string, "toneUsed": string, "improvementsFromPrevious": string }.`,
    `- "poor": A realistic bad example (casual, technical jargon, blaming, or incomplete).`,
    `- "acceptable": A standard corporate message that shares basic facts without adapting to the "${emotion}" emotion.`,
    `- "best": High-trust microcopy within ${characterLimit} characters that fuses "${emotion}" sensitivity + "${tone}" style, obeys every Brand Style Guide rule, and preserves exact banking facts.`,
  ].join('\n');

  return {
    poorPrompt,
    acceptablePrompt,
    bestPrompt,
    structured,
  };
}

export function buildUserStoryPrompt({
  scenario = 'Payment Failed',
  userPersona = 'Everyday mobile banking customer',
  emotion = 'Worried',
  goal = 'Understand what happened to the transaction and what safe next step to take',
  additionalContext = '',
}) {
  return [
    `[ASSIGNED AI ROLE]`,
    `You are a Lead Product Designer and Agile UX Writer for a digital banking app.`,
    ``,
    `[TASK]`,
    `Generate a clear, actionable banking UX User Story along with acceptance criteria and microcopy guidance.`,
    ``,
    `[INPUT CONTEXT]`,
    `Scenario: ${scenario}`,
    `User Persona: ${userPersona}`,
    `User Emotion: ${emotion}`,
    `Primary Goal: ${goal}`,
    `Additional Context: ${additionalContext?.trim() || 'None'}`,
    ``,
    `[BRAND STYLE GUIDE RULES TO APPLY]`,
    ...STYLE_GUIDE_RULES.map((rule, i) => `${i + 1}. ${rule}`),
    `10. ${FACTUAL_ACCURACY_GUARDRAIL}`,
    ``,
    `[EXPECTED OUTPUT FORMAT]`,
    `Return ONLY valid JSON with keys:`,
    `- "story": string (Format: "As a [user], I want to [action/message] so that [benefit].")`,
    `- "acceptanceCriteria": string[] (3-4 clear, testable UX acceptance criteria)`,
    `- "recommendedMicrocopy": string (Example in-app message fulfilling the story without unverified transaction claims)`,
    `- "uxRationale": string (Short explanation of why this reduces user anxiety and improves clarity)`,
  ].join('\n');
}
