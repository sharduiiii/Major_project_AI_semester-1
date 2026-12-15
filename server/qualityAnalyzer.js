const BLAMING_PATTERNS = [
  /\byour fault\b/i,
  /\byou failed\b/i,
  /\byou entered (the )?wrong\b/i,
  /\binvalid input\b/i,
  /\byou made a mistake\b/i,
  /\bbad request\b/i,
  /\byou didn't\b/i,
  /\byou forgot\b/i,
];

const JARGON_PATTERNS = [
  /\berror\s*\d{3,4}\b/i,
  /\bhttp\b/i,
  /\btimeout\b/i,
  /\bgateway\b/i,
  /\bnull\b/i,
  /\bexception\b/i,
  /\b50[0-9]\b/,
  /\b40[0-9]\b/,
  /\bapi\b/i,
  /\bserver crash/i,
  /\bbackend\b/i,
  /\bauth token\b/i,
];

const REASSURING_SIGNALS = [
  /\bsafe\b/i,
  /\bsecure\b/i,
  /\bsecurity\b/i,
  /\bprotect\b/i,
  /\bprotected\b/i,
  /\bstay calm\b/i,
  /\bunderstand\b/i,
  /\backnowledge\b/i,
  /\bpatience\b/i,
  /\bsorry\b/i,
  /\bregret\b/i,
  /\bdon't worry\b/i,
  /\bthank you\b/i,
  /\bsuccessfully\b/i,
  /\bconfirmed\b/i,
  /\bconfirmation\b/i,
  /\bcomplete\b/i,
  /\bcompleted\b/i,
  /\btemporarily\b/i,
  /\brecent (account )?activity\b/i,
  /\bfor clarity\b/i,
  /\bhere's what\b/i,
  /\bgood news\b/i,
  /\bgreat news\b/i,
  /\bno (money|amount|funds)\b/i,
  /\bnot (been )?charged\b/i,
];

const ACTION_SIGNALS = [
  /\btry again\b/i,
  /\banother try\b/i,
  /\bcheck\b/i,
  /\breset\b/i,
  /\bcontact\b/i,
  /\bwait\b/i,
  /\bawait\b/i,
  /\brequest\b/i,
  /\bresend\b/i,
  /\bverify\b/i,
  /\bretry\b/i,
  /\bretrying\b/i,
  /\bre-enter\b/i,
  /\bupdate\b/i,
  /\bview\b/i,
  /\btap\b/i,
  /\bselect\b/i,
  /\bchoose\b/i,
  /\badd funds\b/i,
  /\bcontinue\b/i,
  /\bproceed\b/i,
  /\bpay\b/i,
  /\bconfirm\b/i,
  /\bsend\b/i,
  /\breview\b/i,
];

const CASUAL_OR_ABRUPT = [
  /\boops\b/i,
  /\buh oh\b/i,
  /\bwhoops\b/i,
  /\bsomething went wrong\b/i,
  /\bwtf\b/i,
  /\blol\b/i,
  /!{2,}/,
  /\?\?+/,
];

function clamp(val, min = 15, max = 100) {
  return Math.max(min, Math.min(max, Math.round(val)));
}

/**
 * Evaluates banking UX microcopy across 7 quality and accessibility dimensions.
 * Note: Automated scores provide heuristic guidance only and do not guarantee compliance.
 */
export function analyzeQuality(message, options = {}) {
  const text = (message || '').trim();
  const limit = Number(options.characterLimit) || 140;
  const messageType = options.messageType || 'Error Message';
  const tone = (options.tone || 'Reassuring').toLowerCase();
  const isButton = messageType === 'Button Label';

  if (!text) {
    return {
      overallScore: 0,
      metrics: {
        clarity: 0,
        toneConsistency: 0,
        grammar: 0,
        characterLimit: 0,
        accessibility: 0,
        userReassurance: 0,
        actionability: 0,
      },
      suggestions: ['Enter a message to analyze its UX quality and accessibility.'],
      disclaimer:
        'Automated scores are heuristic UX writing indicators only and do not guarantee banking or regulatory compliance.',
    };
  }

  const suggestions = [];
  const words = text.split(/\s+/).filter(Boolean);
  const avgWordLen = words.reduce((acc, w) => acc + w.replace(/[^a-zA-Z]/g, '').length, 0) / Math.max(1, words.length);
  const hasBlame = BLAMING_PATTERNS.some((rx) => rx.test(text));
  const hasJargon = JARGON_PATTERNS.some((rx) => rx.test(text));
  const hasReassurance = REASSURING_SIGNALS.some((rx) => rx.test(text));
  const hasAction = ACTION_SIGNALS.some((rx) => rx.test(text));
  const hasCasual = CASUAL_OR_ABRUPT.some((rx) => rx.test(text));

  // 1. Clarity
  let clarity = 86;
  if (hasJargon) {
    clarity -= 38;
    suggestions.push('Remove technical jargon or error codes (e.g., HTTP/timeout/gateway) and explain in plain language.');
  }
  if (hasCasual) {
    clarity -= 24;
    suggestions.push('Replace vague or overly casual phrasing like "Oops" or "Something went wrong" with specific context.');
  }
  if (!isButton && words.length < 4) {
    clarity -= 24;
    suggestions.push('Add brief context so the user clearly understands what happened.');
  }
  if (avgWordLen > 6.5) {
    clarity -= 10;
  }

  // 2. Tone Consistency
  let toneConsistency = 88;
  if (hasBlame) {
    toneConsistency -= 42;
    suggestions.push('Avoid blaming the user ("your fault", "you failed", "wrong"); use neutral, supportive phrasing.');
  }
  if (hasJargon) {
    toneConsistency -= 22;
  }
  if (hasCasual) {
    toneConsistency -= 25;
  }
  if (tone === 'reassuring' && !hasReassurance && !isButton) {
    toneConsistency -= 14;
  }
  if (tone === 'formal' && /'/.test(text)) {
    toneConsistency -= 6;
  }

  // 3. Grammar
  let grammar = 92;
  if (!isButton && !/[.!?]$/.test(text)) {
    grammar -= 14;
    suggestions.push('End full-sentence notifications and error messages with proper punctuation.');
  }
  if (/^[a-z]/.test(text)) {
    grammar -= 16;
    suggestions.push('Start the message with a capitalized first letter.');
  }
  if (/\s{2,}/.test(text)) {
    grammar -= 8;
  }
  if (/!{1,}/.test(text) && (hasJargon || hasBlame || hasCasual)) {
    grammar -= 16;
  }

  // 4. Character Limit
  let characterLimitScore = 100;
  if (text.length > limit) {
    const overBy = text.length - limit;
    characterLimitScore = clamp(100 - overBy * 1.6, 20, 95);
    suggestions.push(`Shorten by ${overBy} character${overBy === 1 ? '' : 's'} to stay within the ${limit}-character limit.`);
  } else if (text.length <= limit * 0.92) {
    characterLimitScore = 98;
  } else {
    characterLimitScore = 93;
  }

  // 5. Accessibility
  let accessibility = 89;
  if (hasJargon) accessibility -= 34;
  if (avgWordLen > 6.3) {
    accessibility -= 12;
    suggestions.push('Use shorter, simpler everyday words for better readability and screen-reader comprehension.');
  }
  if (!isButton && words.length > 35) {
    accessibility -= 12;
    suggestions.push('Break long copy into shorter sentences so users can scan quickly under stress.');
  }
  if (text === text.toUpperCase() && text.length > 4) {
    accessibility -= 22;
    suggestions.push('Avoid ALL CAPS text, which hurts readability and screen-reader pronunciation.');
  }

  // 6. User Reassurance
  let userReassurance = isButton ? 85 : 62;
  if (hasReassurance) userReassurance += 33;
  if (hasBlame) userReassurance -= 36;
  if (hasJargon) userReassurance -= 26;
  if (hasCasual) userReassurance -= 18;
  if (!isButton && !hasReassurance && messageType !== 'Button Label') {
    suggestions.push('Include reassurance when relevant (for example, confirming whether money was deducted or stays safe).');
  }

  // 7. Actionability
  let actionability = isButton ? (hasAction ? 94 : 68) : 64;
  if (hasAction) actionability += 30;
  if (hasJargon) actionability -= 15;
  if (!hasAction && !isButton) {
    suggestions.push('Provide a clear next step (such as retrying, checking details, or contacting support).');
  }

  const metrics = {
    clarity: clamp(clarity),
    toneConsistency: clamp(toneConsistency),
    grammar: clamp(grammar),
    characterLimit: clamp(characterLimitScore),
    accessibility: clamp(accessibility),
    userReassurance: clamp(userReassurance),
    actionability: clamp(actionability),
  };

  const overallScore = Math.round(
    (metrics.clarity +
      metrics.toneConsistency +
      metrics.grammar +
      metrics.characterLimit +
      metrics.accessibility +
      metrics.userReassurance +
      metrics.actionability) /
      7
  );

  if (suggestions.length === 0) {
    suggestions.push('Strong UX microcopy: clear, empathetic, concise, and actionable within your target limit.');
  }

  return {
    overallScore,
    metrics,
    suggestions: [...new Set(suggestions)].slice(0, 4),
    disclaimer:
      'Automated scores are heuristic UX writing indicators only and do not guarantee banking or regulatory compliance.',
  };
}
