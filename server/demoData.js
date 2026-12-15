import { analyzeQuality } from './qualityAnalyzer.js';
import { buildMicrocopyPrompts } from './promptBuilder.js';

/**
 * Core verified banking facts per situation (never altered by emotion or tone,
 * and never making unverified promises about transaction settlement).
 */
const SITUATION_FACTS = {
  'Payment Failed': {
    poor: 'Error 502! Your payment failed. Check your details and retry.',
    acceptable: 'Your payment could not be completed. Please verify your payment method and try again.',
    poorReason:
      'Exposes raw technical jargon ("Error 502"), sounds abrupt, and gives zero emotional care.',
    acceptableReason:
      'States the basic status politely, but ignores the user’s emotional state and desired communication style.',
    coreIssue: 'your payment did not go through',
    simpleIssue: 'Your payment did not go through.',
    reassuringIssue: "your payment didn't complete",
    formalIssue: 'Your payment was not completed.',
    nextStepSimple: 'Check your card details and recent activity, then try again.',
    nextStepFriendly: 'First check your card details and recent activity, then give it another try.',
    nextStepReassuring: 'Check your recent activity, then try again when ready.',
    nextStepProfessional: 'Please review your payment details and recent activity before retrying.',
    nextStepFormal: 'Please review your account activity and payment details before retrying.',
    buttonByTone: {
      Simple: 'Try Again',
      Friendly: 'Give It Another Try',
      Reassuring: 'Check & Try Again',
      Professional: 'Review & Retry',
      Formal: 'Review Payment Details',
    },
  },
  'Incorrect Password': {
    poor: 'Wrong password! You entered invalid credentials.',
    acceptable: 'The password you entered is incorrect. Please try again.',
    poorReason: 'Blames the user ("Wrong password!") and uses technical jargon ("invalid credentials").',
    acceptableReason: 'Polite and clear, yet misses emotional support and recovery guidance.',
    coreIssue: "that password didn't match our records",
    simpleIssue: "That password didn't match.",
    reassuringIssue: "that password didn't match right now",
    formalIssue: 'The password entered does not match our records.',
    nextStepSimple: 'Try again or tap Forgot Password.',
    nextStepFriendly: 'Give it another try, or tap Forgot Password and we will help you reset it.',
    nextStepReassuring: 'Try again calmly, or tap Forgot Password to reset it safely.',
    nextStepProfessional: 'Please try again or select Forgot Password to reset your access.',
    nextStepFormal: 'Please re-enter your password or select Forgot Password to reset access.',
    buttonByTone: {
      Simple: 'Reset Password',
      Friendly: 'Help Me Sign In',
      Reassuring: 'Reset Password Safely',
      Professional: 'Forgot Password',
      Formal: 'Initiate Password Reset',
    },
  },
  'Account Temporarily Locked': {
    poor: 'Account locked! Too many bad attempts by you.',
    acceptable: 'Your account has been temporarily locked for security reasons. Try again later.',
    poorReason: 'Accusatory ("by you") and alarming without explaining why or how to unlock.',
    acceptableReason: 'Mentions security, but "try again later" is too vague for a stressed user.',
    coreIssue: 'sign-in was paused after multiple attempts to protect your security',
    simpleIssue: 'Your account is temporarily locked for security.',
    reassuringIssue: 'we paused sign-in for your security after multiple attempts',
    formalIssue: 'Account access has been temporarily restricted following multiple sign-in attempts.',
    nextStepSimple: 'Reset your password or wait 15 minutes.',
    nextStepFriendly: 'You can reset your password now or check back in 15 minutes.',
    nextStepReassuring: 'Reset your password anytime, or wait 15 minutes to sign in.',
    nextStepProfessional: 'Please reset your password or wait 15 minutes before retrying.',
    nextStepFormal: 'Please reset your password or wait 15 minutes before attempting sign-in.',
    buttonByTone: {
      Simple: 'Reset Password',
      Friendly: 'Unlock My Account',
      Reassuring: 'Verify & Unlock',
      Professional: 'Reset Access',
      Formal: 'Proceed to Verification',
    },
  },
  'Transaction Successful': {
    poor: 'Done. Money sent.',
    acceptable: 'Your transaction was completed successfully.',
    poorReason: 'Too casual and lacks confirmation details a banking user expects.',
    acceptableReason: 'Clear and accurate, though misses helpful follow-up info like receipt location.',
    coreIssue: 'your transaction has been submitted and recorded',
    simpleIssue: 'Your transaction is complete.',
    reassuringIssue: 'your transaction went through smoothly',
    formalIssue: 'Your transaction has been completed.',
    nextStepSimple: 'View your receipt in Activity.',
    nextStepFriendly: 'You can view your receipt anytime in your Activity tab.',
    nextStepReassuring: 'Your receipt is saved safely in your Activity history.',
    nextStepProfessional: 'A confirmation receipt is available in your account activity.',
    nextStepFormal: 'A transaction receipt has been recorded in your account activity.',
    buttonByTone: {
      Simple: 'View Receipt',
      Friendly: 'See Your Receipt',
      Reassuring: 'View Confirmation',
      Professional: 'View Activity',
      Formal: 'Download Receipt',
    },
  },
  'Insufficient Balance': {
    poor: 'Error: You do not have enough money.',
    acceptable: 'Insufficient balance to complete this transaction. Please add funds or use another account.',
    poorReason: 'Blunt phrasing with no helpful next steps.',
    acceptableReason: 'Clear, though "insufficient balance" feels rigid without emotional care.',
    coreIssue: 'your available balance is below the amount for this payment',
    simpleIssue: 'Your available balance is too low for this payment.',
    reassuringIssue: 'your balance is below this payment amount',
    formalIssue: 'Your available account balance is insufficient for this transaction.',
    nextStepSimple: 'Add funds or pick another payment method.',
    nextStepFriendly: 'Try adding funds or picking another card to finish up.',
    nextStepReassuring: 'You can add funds or choose another payment method.',
    nextStepProfessional: 'Please add funds or select an alternate payment method.',
    nextStepFormal: 'Please add funds or select an alternate payment method to proceed.',
    buttonByTone: {
      Simple: 'Switch Method',
      Friendly: 'Use Another Card',
      Reassuring: 'Choose Payment Method',
      Professional: 'Change Payment Method',
      Formal: 'Select Alternate Account',
    },
  },
  'OTP Verification Failed': {
    poor: 'Invalid OTP!! Verification failed.',
    acceptable: 'The verification code is incorrect or expired. Please request a new code.',
    poorReason: 'Harsh punctuation, unexplained acronym, and no recovery path.',
    acceptableReason: 'Accurate, though ignores emotional stress during 2-step verification.',
    coreIssue: 'that verification code did not match or has expired',
    simpleIssue: 'That code did not match or expired.',
    reassuringIssue: "that 6-digit code didn't match or expired",
    formalIssue: 'The verification code could not be validated or has expired.',
    nextStepSimple: 'Request a new 6-digit code.',
    nextStepFriendly: 'Tap Resend Code and we will send a fresh 6-digit code right away.',
    nextStepReassuring: 'Request a fresh 6-digit code whenever you are ready.',
    nextStepProfessional: 'Please request a new 6-digit verification code to continue.',
    nextStepFormal: 'Please request a new 6-digit verification code to proceed.',
    buttonByTone: {
      Simple: 'Resend Code',
      Friendly: 'Send a New Code',
      Reassuring: 'Get Fresh Code',
      Professional: 'Request New Code',
      Formal: 'Issue New Verification Code',
    },
  },
  'Bank Server Unavailable': {
    poor: 'Server 503 down. Try later.',
    acceptable: 'Our banking servers are currently unavailable. Please try again in a few minutes.',
    poorReason: 'Exposes HTTP 503 code and creates anxiety.',
    acceptableReason: 'Polite, yet misses calm framing for worried or frustrated users.',
    coreIssue: 'we are temporarily unable to reach our banking service',
    simpleIssue: 'We cannot connect right now.',
    reassuringIssue: 'our banking service is temporarily unreachable',
    formalIssue: 'Our banking service is temporarily unavailable.',
    nextStepSimple: 'Wait a few minutes, then try again.',
    nextStepFriendly: 'Give it a few minutes and try again—check Activity for recent status.',
    nextStepReassuring: 'Please try again in a few minutes or check Activity for status.',
    nextStepProfessional: 'Please wait a few minutes before retrying, or check Activity.',
    nextStepFormal: 'Please attempt your request again shortly and review Activity for status.',
    buttonByTone: {
      Simple: 'Try Later',
      Friendly: 'Refresh Now',
      Reassuring: 'Check Status',
      Professional: 'Retry Connection',
      Formal: 'Refresh Service Status',
    },
  },
  'Money Transfer Pending': {
    poor: 'Transfer stuck in pending state.',
    acceptable: 'Your money transfer is currently pending and will be processed shortly.',
    poorReason: '"Stuck" creates panic and gives zero guidance against duplicate transfers.',
    acceptableReason: 'Accurate, though misses guidance on avoiding duplicate payments.',
    coreIssue: 'your money transfer is currently processing',
    simpleIssue: 'Your transfer is still processing.',
    reassuringIssue: 'your transfer is still in progress',
    formalIssue: 'Your money transfer is currently in progress and awaiting completion.',
    nextStepSimple: 'Wait for an update before sending again.',
    nextStepFriendly: 'Hold off on sending again—check Activity for updates shortly.',
    nextStepReassuring: 'Wait for the Activity update before resending to avoid duplicates.',
    nextStepProfessional: 'Please check Activity for updates before resending to avoid duplicates.',
    nextStepFormal: 'Please await confirmation in account activity before initiating another transfer.',
    buttonByTone: {
      Simple: 'View Status',
      Friendly: 'Track Transfer',
      Reassuring: 'Check Transfer Status',
      Professional: 'View Activity',
      Formal: 'Inspect Transfer Status',
    },
  },
};

const EMOTION_MODIFIERS = {
  Worried: {
    Simple: 'Stay calm—',
    Friendly: "Don't worry, ",
    Reassuring: "We're here to help—",
    Professional: 'We understand your concern. ',
    Formal: 'We acknowledge your concern. ',
  },
  Frustrated: {
    Simple: 'Sorry for the wait. ',
    Friendly: "We're sorry for the hassle—",
    Reassuring: 'We appreciate your patience—',
    Professional: 'Thank you for your patience. ',
    Formal: 'We regret any inconvenience caused. ',
  },
  Confused: {
    Simple: "Here's what happened: ",
    Friendly: 'Heads up—',
    Reassuring: 'To clarify clearly: ',
    Professional: 'For clarity: ',
    Formal: 'Please note: ',
  },
  Neutral: {
    Simple: '',
    Friendly: 'Quick update: ',
    Reassuring: 'Account update: ',
    Professional: '',
    Formal: '',
  },
  Happy: {
    Simple: 'Good news: ',
    Friendly: 'Great news! ',
    Reassuring: 'Everything looks good—',
    Professional: 'Confirmation: ',
    Formal: 'Notice: ',
  },
};

function buildCustomFactSet(situation) {
  const clean = situation.trim() || 'Banking Action';
  const lower = clean.toLowerCase();
  return {
    poor: `Error: ${clean} failed! Check your input.`,
    acceptable: `We could not complete "${clean}". Please check your details and try again.`,
    poorReason: 'Abrupt phrasing with no emotional awareness or tailored tone.',
    acceptableReason: 'Polite baseline copy, but does not adapt to user emotion or communication style.',
    coreIssue: `your "${lower}" request could not be completed`,
    simpleIssue: `Your ${lower} request didn't go through.`,
    formalIssue: `Your "${clean}" request could not be completed at this time.`,
    nextStepSimple: 'Check your details and try again.',
    nextStepFriendly: 'Double-check your details and give it another try.',
    nextStepProfessional: 'Please review your details and recent activity before trying again.',
    nextStepFormal: 'Please review your account details and recent activity prior to retrying.',
    buttonByTone: {
      Simple: 'Try Again',
      Friendly: 'Give It Another Try',
      Reassuring: 'Review & Try Again',
      Professional: 'Review & Retry',
      Formal: 'Review Request Details',
    },
  };
}

function fitToCharacterLimit(text, limit) {
  if (!text || text.length <= limit) return text;
  if (limit <= 25) return text.slice(0, Math.max(10, limit - 3)).trimEnd() + '...';

  const slice = text.slice(0, limit - 1);
  const lastPeriod = slice.lastIndexOf('.');
  if (lastPeriod > limit * 0.52) {
    return slice.slice(0, lastPeriod + 1);
  }
  const lastSpace = slice.lastIndexOf(' ');
  if (lastSpace > limit * 0.5) {
    return slice.slice(0, lastSpace).replace(/[,;:\-—]+$/, '') + '.';
  }
  return slice.trimEnd() + '.';
}

function capitalizeFirst(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function composeBestMessage({ messageType, situation, emotion, tone, characterLimit, additionalInstructions }) {
  const facts = SITUATION_FACTS[situation] || buildCustomFactSet(situation);
  const lead = EMOTION_MODIFIERS[emotion]?.[tone] ?? '';

  if (messageType === 'Button Label') {
    const baseBtn = facts.buttonByTone?.[tone] || 'Try Again';
    const emotionPrefix =
      emotion === 'Worried' && tone === 'Reassuring'
        ? 'Safely '
        : emotion === 'Confused' && tone === 'Friendly'
        ? 'See Steps: '
        : '';
    const candidate = `${emotionPrefix}${baseBtn}`.trim();
    return {
      facts,
      bestMsg: fitToCharacterLimit(candidate, characterLimit),
    };
  }

  if (messageType === 'User Story') {
    const toneStyleClause = {
      Simple: 'short, plain-English',
      Professional: 'respectful, clear',
      Reassuring: 'calm, supportive',
      Friendly: 'warm, easy-to-follow',
      Formal: 'official, structured',
    }[tone] || tone.toLowerCase();

    const story = `As a ${emotion.toLowerCase()} banking user facing ${situation.toLowerCase()}, I want a ${toneStyleClause} update with accurate status facts so I know my safe next step.`;
    return {
      facts,
      bestMsg: fitToCharacterLimit(story, characterLimit),
    };
  }

  let body = '';
  if (tone === 'Simple') {
    const simpleIssue = lead.endsWith('—')
      ? facts.simpleIssue.charAt(0).toLowerCase() + facts.simpleIssue.slice(1)
      : facts.simpleIssue;
    body = `${lead}${simpleIssue} ${facts.nextStepSimple}`;
  } else if (tone === 'Friendly') {
    const needsCap = !lead || lead.endsWith('. ') || lead.endsWith('! ');
    const issue = needsCap ? capitalizeFirst(facts.coreIssue) : facts.coreIssue;
    body = `${lead}${issue}. ${facts.nextStepFriendly}`;
  } else if (tone === 'Reassuring') {
    const rIssue = facts.reassuringIssue || facts.coreIssue;
    const rNext = facts.nextStepReassuring || facts.nextStepProfessional;
    body = lead ? `${lead}${rIssue}. ${rNext}` : `${capitalizeFirst(rIssue)}. ${rNext}`;
  } else if (tone === 'Formal') {
    body = `${lead}${facts.formalIssue} ${facts.nextStepFormal}`;
  } else {
    // Professional (default)
    const needsCap = !lead || lead.endsWith('. ') || lead.endsWith('! ');
    const profIssue = needsCap ? capitalizeFirst(facts.coreIssue) : facts.coreIssue;
    body = lead
      ? `${lead}${profIssue}. ${facts.nextStepProfessional}`
      : `${capitalizeFirst(facts.formalIssue)} ${facts.nextStepProfessional}`;
  }

  body = capitalizeFirst(body.replace(/\s+/g, ' ').trim());

  if (additionalInstructions?.trim()) {
    const note = additionalInstructions.trim();
    if (/support|help|chat/i.test(note) && !/support|help/i.test(body)) {
      const candidate = `${body.replace(/\.$/, '')} or contact support.`;
      if (candidate.length <= characterLimit) {
        body = candidate;
      }
    }
  }

  return {
    facts,
    bestMsg: fitToCharacterLimit(body, characterLimit),
  };
}

export function generateDemoMicrocopy(params) {
  const {
    messageType = 'Error Message',
    situation = 'Payment Failed',
    emotion = 'Worried',
    tone = 'Reassuring',
    characterLimit = 140,
    additionalInstructions = '',
  } = params;

  const limit = Number(characterLimit) || 140;
  const prompts = buildMicrocopyPrompts({ ...params, characterLimit: limit });
  const { facts, bestMsg } = composeBestMessage({
    messageType,
    situation,
    emotion,
    tone,
    characterLimit: limit,
    additionalInstructions,
  });

  const poorMsg = facts.poor;
  const acceptableMsg = facts.acceptable;

  const versions = {
    poor: {
      level: 1,
      label: 'Poor',
      message: poorMsg,
      explanation: facts.poorReason,
      toneUsed: 'Abrupt / Technical',
      characterCount: poorMsg.length,
      improvementsFromPrevious:
        'Baseline unengineered output — ignores user emotion, tone, and banking style rules.',
      promptUsed: prompts.poorPrompt,
      quality: analyzeQuality(poorMsg, { characterLimit: limit, messageType, tone }),
    },
    acceptable: {
      level: 2,
      label: 'Acceptable',
      message: acceptableMsg,
      explanation: facts.acceptableReason,
      toneUsed: 'Neutral Corporate',
      characterCount: acceptableMsg.length,
      improvementsFromPrevious:
        'Removed technical error codes and blaming language; added a basic instruction.',
      promptUsed: prompts.acceptablePrompt,
      quality: analyzeQuality(acceptableMsg, { characterLimit: limit, messageType, tone }),
    },
    best: {
      level: 3,
      label: 'Best',
      message: bestMsg,
      explanation: `Synthesizes "${emotion}" emotional sensitivity with "${tone}" language style while keeping verified banking facts unchanged (no unverified promises).`,
      toneUsed: `${tone} (${emotion} Context)`,
      characterCount: bestMsg.length,
      improvementsFromPrevious: `Simultaneously adapted emotional framing for "${emotion}" and sentence style for "${tone}", enforced factual accuracy guardrails, and stayed within ${limit} characters.`,
      promptUsed: prompts.bestPrompt,
      quality: analyzeQuality(bestMsg, { characterLimit: limit, messageType, tone }),
    },
  };

  return {
    mode: 'demo',
    isDemo: true,
    model: 'Demo Mode (Built-in Sample Engine)',
    input: {
      messageType,
      situation,
      emotion,
      tone,
      characterLimit: limit,
      additionalInstructions,
    },
    prompts,
    versions,
  };
}

const DEMO_USER_STORIES = {
  'Payment Failed': {
    story:
      'As a banking app user, I want to receive a clear payment failure notification that accurately states the status and next step so that I understand what happened without false promises.',
    acceptanceCriteria: [
      'State clearly that the payment did not complete without guessing unverified settlement status.',
      'Explain the issue in plain English without exposing HTTP or gateway error codes.',
      'Guide the user to review recent activity and offer "Try Again" or "Choose Another Method".',
      'Adapt tone and emotional framing to match the customer state while preserving facts.',
    ],
    recommendedMicrocopy:
      'We understand this can feel concerning—your payment did not go through. Please review your payment details and recent account activity before trying again.',
    uxRationale:
      'Leading with calm acknowledgement and pointing directly to recent activity builds trust without making unverified balance claims.',
  },
  'Account Temporarily Locked': {
    story:
      'As a concerned customer whose account was locked, I want to know why it was paused and how to regain access safely so that I feel protected rather than blamed.',
    acceptanceCriteria: [
      'Frame the temporary lock as a security measure protecting the customer.',
      'State the exact cooldown duration or offer an immediate "Reset Password" path.',
      'Avoid blaming phrases like "you entered too many wrong passwords".',
    ],
    recommendedMicrocopy:
      'We appreciate your patience—we paused account sign-in after multiple attempts to protect your security. Please reset your password or wait 15 minutes before signing in again.',
    uxRationale:
      'Reframing security lockouts as active protection builds trust while giving users control over unlocking their account.',
  },
  'OTP Verification Failed': {
    story:
      'As a user trying to verify a transaction with a one-time code, I want clear guidance when a code does not work so that I can request a fresh code without abandoning my payment.',
    acceptanceCriteria: [
      'Clarify that the code may be mistyped or expired.',
      'Provide a single-tap "Resend Code" button with a visible cooldown timer.',
      'Ensure screen readers announce the error and focus moves to the code input.',
    ],
    recommendedMicrocopy:
      'Heads up—that verification code did not match or has expired. Tap Resend Code and we will send a fresh 6-digit code right away.',
    uxRationale:
      'Combining clear cause with an instant resend action reduces drop-off during two-factor verification.',
  },
  'Money Transfer Pending': {
    story:
      'As a customer waiting for a bank transfer to clear, I want an honest pending status update so that I do not accidentally send the money twice.',
    acceptanceCriteria: [
      'Clearly distinguish "Pending / Processing" from "Completed" or "Failed".',
      'Direct users to Activity for verified status updates rather than guessing arrival time.',
      'Warn gently against re-sending while the transfer is in progress.',
    ],
    recommendedMicrocopy:
      'Your money transfer is currently processing and has not finalized yet. Please wait for your status update in Activity before retrying to avoid duplicate transfers.',
    uxRationale:
      'Honest pending copy prevents duplicate transactions and avoids unverified promises about arrival.',
  },
};

export function generateDemoUserStory({
  scenario = 'Payment Failed',
  userPersona = 'Everyday mobile banking customer',
  emotion = 'Worried',
  goal = 'Understand what happened and take the right next step',
}) {
  const preset = DEMO_USER_STORIES[scenario];
  if (preset) {
    return {
      mode: 'demo',
      isDemo: true,
      model: 'Demo Mode (Built-in Sample Engine)',
      ...preset,
    };
  }

  return {
    mode: 'demo',
    isDemo: true,
    model: 'Demo Mode (Built-in Sample Engine)',
    story: `As a ${userPersona.toLowerCase()} feeling ${emotion.toLowerCase()} during "${scenario}", I want clear, factually accurate banking guidance so that I can ${goal.toLowerCase()}.`,
    acceptanceCriteria: [
      'Use plain, accessible language free of technical banking jargon.',
      'Match emotional sensitivity and desired tone without altering verified banking facts.',
      'Provide one clear primary next step with explicit action verbs.',
    ],
    recommendedMicrocopy: `Account update: your "${scenario.toLowerCase()}" request is being reviewed. Please check your recent activity for current status before taking your next step.`,
    uxRationale:
      'Aligns agile product requirements with empathy-first UX writing and strict factual accuracy.',
  };
}
