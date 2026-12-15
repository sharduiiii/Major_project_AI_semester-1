import { STYLE_GUIDE_RULES } from '../data/styleGuide.js';
import { EMOTION_GUIDANCE, TONE_GUIDANCE, describeEmotionTonePair } from '../data/bankingOptions.js';

export function buildClientPromptPreview({
  messageType = 'Error Message',
  situation = 'Payment Failed',
  emotion = 'Worried',
  tone = 'Reassuring',
  characterLimit = 140,
  additionalInstructions = '',
}) {
  const cleanInstructions = additionalInstructions?.trim() || 'None specified.';
  const emotionNote = EMOTION_GUIDANCE[emotion] || `Respond appropriately to "${emotion}".`;
  const toneNote = TONE_GUIDANCE[tone] || `Apply a ${tone} style.`;
  const pairSummary = describeEmotionTonePair(emotion, tone);
  const factualGuardrail =
    'CRITICAL FACTUAL RULE: Never let tone or emotion alter the actual banking facts. Do not make unverified promises or claims about transaction status.';

  const structured = {
    assignedRole:
      'You are a Senior Banking UX Writer and Accessibility Specialist creating high-trust microcopy for a retail mobile banking app.',
    bankingSituation: `${situation} (Message Type: ${messageType})`,
    userEmotion: `Emotion = "${emotion}" (Emotional Context): ${emotionNote}`,
    toneRequirements: `Tone = "${tone}" (Language Style): ${toneNote} Combined effect: ${pairSummary}`,
    characterLimit: `Strictly ${characterLimit} characters or fewer for the final Best Version message.`,
    accessibilityRequirements:
      'Write at a 6th–8th grade reading level (plain English), avoid idioms, ensure screen-reader clarity, and keep action verbs explicit.',
    restrictions: [...STYLE_GUIDE_RULES.map((r) => r.title), factualGuardrail],
    expectedOutputFormat:
      'Valid JSON with keys "poor", "acceptable", and "best" containing "message", "explanation", "toneUsed", and "improvementsFromPrevious".',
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
    emotionNote,
    ``,
    `[2. DESIRED TONE — VOCABULARY, SENTENCE STRUCTURE & STYLE]`,
    `Selected Tone: ${tone}`,
    toneNote,
    ``,
    `[COMBINED EMOTION × TONE SYNTHESIS]`,
    pairSummary,
    ``,
    `[NON-NEGOTIABLE FACTUAL ACCURACY GUARDRAIL]`,
    factualGuardrail,
    ``,
    `[CHARACTER LIMIT]`,
    `Maximum ${characterLimit} characters (strictly enforced for the Best Version).`,
    ``,
    `[ACCESSIBILITY REQUIREMENTS]`,
    structured.accessibilityRequirements,
    ``,
    `[BRAND STYLE GUIDE RESTRICTIONS]`,
    ...STYLE_GUIDE_RULES.map((rule, i) => `${i + 1}. ${rule.title}`),
    ``,
    `[ADDITIONAL INSTRUCTIONS]`,
    cleanInstructions,
    ``,
    `[EXPECTED OUTPUT FORMAT]`,
    structured.expectedOutputFormat,
  ].join('\n');

  return { poorPrompt, acceptablePrompt, bestPrompt, structured };
}
