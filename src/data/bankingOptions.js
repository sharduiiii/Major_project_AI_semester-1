export const MESSAGE_TYPES = [
  'Error Message',
  'Button Label',
  'Success Message',
  'Notification',
  'User Story',
];

export const BANKING_SITUATIONS = [
  'Payment Failed',
  'Incorrect Password',
  'Account Temporarily Locked',
  'Transaction Successful',
  'Insufficient Balance',
  'OTP Verification Failed',
  'Bank Server Unavailable',
  'Money Transfer Pending',
];

export const USER_EMOTIONS = [
  { label: 'Worried', hint: 'Anxious about funds or account safety' },
  { label: 'Frustrated', hint: 'Repeated failures or unexpected blocks' },
  { label: 'Confused', hint: 'Unsure what happened or what to do next' },
  { label: 'Neutral', hint: 'Routine banking task or check-in' },
  { label: 'Happy', hint: 'Completed payment or positive milestone' },
];

export const TONES = [
  { label: 'Reassuring', desc: 'Calm, protective, reduces anxiety' },
  { label: 'Professional', desc: 'Clear, trustworthy, respectful' },
  { label: 'Friendly', desc: 'Warm, approachable, conversational' },
  { label: 'Simple', desc: 'Direct plain English, zero fluff' },
  { label: 'Formal', desc: 'Structured, official banking voice' },
];

export const EMOTION_GUIDANCE = {
  Worried: 'Acknowledge concern immediately, prioritize clarity around account/payment status, and reduce fear without making unverified promises.',
  Frustrated: 'Validate patience gently, avoid any blaming language, and remove extra friction by giving a direct path forward.',
  Confused: 'Orient the user with clear cause-and-effect framing and easy-to-follow step-by-step guidance.',
  Neutral: 'Stay concise, factual, and scannable without unnecessary emotional filler.',
  Happy: 'Match positive momentum calmly and confirm the outcome and next helpful action.',
};

export const TONE_GUIDANCE = {
  Reassuring: 'Use supportive, calming phrasing and protective reassurance while keeping banking facts strictly accurate.',
  Professional: 'Use polished, respectful, trustworthy language with balanced sentence structure.',
  Friendly: 'Use warm, approachable, conversational wording (e.g., contractions where appropriate) with easy-to-follow instructions.',
  Simple: 'Use short sentences, everyday vocabulary, and direct action verbs with zero fluff.',
  Formal: 'Use dignified, official banking prose without contractions or casual idioms.',
};

export function describeEmotionTonePair(emotion, tone) {
  const pairKey = `${emotion}+${tone}`;
  const exactPairs = {
    'Worried+Simple': 'Short, clear, calming language that eases anxiety without altering banking facts.',
    'Worried+Professional': 'Respectful, polished language that acknowledges the concern calmly and accurately.',
    'Worried+Reassuring': 'Calm, protective, empathetic wording focused on keeping the customer grounded and informed.',
    'Worried+Friendly': 'Warm, gentle, approachable wording that softens tension while giving clear next steps.',
    'Worried+Formal': 'Official, composed banking prose that addresses customer concern with precision.',
    'Frustrated+Reassuring': 'Patient, supportive language that avoids blame and points to a safe recovery step.',
    'Frustrated+Simple': 'Brief, zero-blame, straight-to-the-fix wording that respects the user’s time.',
    'Frustrated+Professional': 'Calm, respectful acknowledgement with a structured, friction-free resolution.',
    'Confused+Friendly': 'Approachable language with easy-to-follow instructions and plain explanations.',
    'Confused+Simple': 'Crystal-clear, step-by-step plain English that removes all ambiguity.',
  };
  return (
    exactPairs[pairKey] ||
    `${emotion} emotional sensitivity paired with ${tone.toLowerCase()} vocabulary and sentence structure — always preserving exact banking facts.`
  );
}

export const CHARACTER_LIMIT_PRESETS = [40, 80, 140, 200, 280];

export const WORKFLOW_STAGES = [
  { step: 1, title: 'User Input', desc: 'Situation, emotion, tone & limit' },
  { step: 2, title: 'Prompt Engineering', desc: 'Role, rules & accessibility' },
  { step: 3, title: 'AI Generation', desc: 'Gemini API or Demo Engine' },
  { step: 4, title: '3-Level Comparison', desc: 'Poor vs Acceptable vs Best' },
  { step: 5, title: 'Quality Evaluation', desc: '7 UX & accessibility metrics' },
  { step: 6, title: 'Final Microcopy', desc: 'Ready-to-ship banking copy' },
];
