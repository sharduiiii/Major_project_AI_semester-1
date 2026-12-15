const HISTORY_KEY = 'clearcopy_ai_history_v1';
const INITIALIZED_KEY = 'clearcopy_ai_initialized_v1';

const SEED_HISTORY = [
  {
    id: 'seed-1',
    createdAt: new Date(Date.now() - 1000 * 60 * 48).toISOString(),
    mode: 'demo',
    isDemo: true,
    isSampleSeed: true,
    input: {
      messageType: 'Error Message',
      situation: 'Payment Failed',
      emotion: 'Worried',
      tone: 'Reassuring',
      characterLimit: 140,
      additionalInstructions: 'Confirm no money was deducted',
    },
    versions: {
      poor: {
        level: 1,
        label: 'Poor',
        message: 'Error 502! Your payment failed. Check your details and retry.',
        explanation: 'Exposes raw technical jargon ("Error 502"), sounds abrupt, and leaves the user worried about their money.',
        toneUsed: 'Abrupt / Technical',
        characterCount: 63,
        improvementsFromPrevious: 'Baseline unengineered output — contains UX friction and technical jargon.',
        promptUsed: 'Write a error message for a banking app when "Payment Failed" happens.',
        quality: {
          overallScore: 63,
          metrics: {
            clarity: 48,
            toneConsistency: 52,
            grammar: 76,
            characterLimit: 98,
            accessibility: 55,
            userReassurance: 36,
            actionability: 79,
          },
          suggestions: [
            'Remove technical jargon or error codes (e.g., HTTP/timeout/gateway) and explain in plain language.',
            'Include reassurance when relevant (for example, confirming whether money was deducted or stays safe).',
          ],
          disclaimer:
            'Automated scores are heuristic UX writing indicators only and do not guarantee banking or regulatory compliance.',
        },
      },
      acceptable: {
        level: 2,
        label: 'Acceptable',
        message: 'Your payment could not be completed. Please verify your payment method and try again.',
        explanation: 'States the issue politely and suggests retrying, but fails to reassure the user about their balance.',
        toneUsed: 'Neutral Corporate',
        characterCount: 87,
        improvementsFromPrevious: 'Removed technical error codes and abrupt tone.',
        promptUsed:
          'Write a professional error message for a banking app.\nSituation: Payment Failed.\nTone: Reassuring.',
        quality: {
          overallScore: 85,
          metrics: {
            clarity: 86,
            toneConsistency: 74,
            grammar: 92,
            characterLimit: 98,
            accessibility: 89,
            userReassurance: 62,
            actionability: 94,
          },
          suggestions: ['Include reassurance when relevant (for example, confirming whether money was deducted or stays safe).'],
          disclaimer:
            'Automated scores are heuristic UX writing indicators only and do not guarantee banking or regulatory compliance.',
        },
      },
      best: {
        level: 3,
        label: 'Best',
        message:
          'We understand this can feel concerning—your payment did not go through. Please review your payment details and recent account activity before trying again.',
        explanation:
          'Synthesizes "Worried" emotional sensitivity with "Reassuring" tone while keeping verified banking facts unchanged (no unverified promises).',
        toneUsed: 'Reassuring (Worried Context)',
        characterCount: 155,
        improvementsFromPrevious:
          'Adapted emotional framing for "Worried" and sentence style for "Reassuring" without altering banking facts.',
        promptUsed: 'Full ClearCopy AI Engineered Prompt (with Role, Emotion, Tone, Limit, Accessibility & 9 Rules)',
        quality: {
          overallScore: 92,
          metrics: {
            clarity: 86,
            toneConsistency: 88,
            grammar: 92,
            characterLimit: 98,
            accessibility: 89,
            userReassurance: 95,
            actionability: 94,
          },
          suggestions: ['Strong UX microcopy: clear, empathetic, concise, and actionable within your target limit.'],
          disclaimer:
            'Automated scores are heuristic UX writing indicators only and do not guarantee banking or regulatory compliance.',
        },
      },
    },
  },
  {
    id: 'seed-2',
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    mode: 'demo',
    isDemo: true,
    isSampleSeed: true,
    input: {
      messageType: 'Error Message',
      situation: 'Account Temporarily Locked',
      emotion: 'Frustrated',
      tone: 'Reassuring',
      characterLimit: 140,
      additionalInstructions: '',
    },
    versions: {
      poor: {
        level: 1,
        label: 'Poor',
        message: 'Account locked! Too many bad attempts by you.',
        explanation: 'Accusatory ("by you") and alarming without explaining why or how to unlock.',
        toneUsed: 'Blaming / Abrupt',
        characterCount: 46,
        improvementsFromPrevious: 'Baseline unengineered output — blames the user and gives no next step.',
        promptUsed: 'Write a error message for a banking app when "Account Temporarily Locked" happens.',
        quality: {
          overallScore: 58,
          metrics: {
            clarity: 68,
            toneConsistency: 53,
            grammar: 92,
            characterLimit: 98,
            accessibility: 82,
            userReassurance: 44,
            actionability: 65,
          },
          suggestions: ['Avoid blaming the user.', 'Provide a clear next step to unlock the account.'],
          disclaimer:
            'Automated scores are heuristic UX writing indicators only and do not guarantee banking or regulatory compliance.',
        },
      },
      acceptable: {
        level: 2,
        label: 'Acceptable',
        message: 'Your account has been temporarily locked for security reasons. Try again later.',
        explanation: 'Mentions security, but "try again later" is too vague for an anxious customer.',
        toneUsed: 'Neutral Corporate',
        characterCount: 79,
        improvementsFromPrevious: 'Removed blaming phrasing and added security reason.',
        promptUsed: 'Write a professional error message for a banking app.\nSituation: Account Temporarily Locked.',
        quality: {
          overallScore: 80,
          metrics: {
            clarity: 84,
            toneConsistency: 76,
            grammar: 92,
            characterLimit: 98,
            accessibility: 86,
            userReassurance: 68,
            actionability: 84,
          },
          suggestions: ['Give a specific timeframe or password reset option.'],
          disclaimer:
            'Automated scores are heuristic UX writing indicators only and do not guarantee banking or regulatory compliance.',
        },
      },
      best: {
        level: 3,
        label: 'Best',
        message:
          'We temporarily locked your account after multiple sign-in attempts to keep your money safe. Reset your password or wait 15 minutes.',
        explanation: 'Frames the lock as protective, stays calm and non-blaming, and gives exact recovery choices.',
        toneUsed: 'Reassuring',
        characterCount: 131,
        improvementsFromPrevious: 'Reframed lock as protective, added safety reassurance, and gave exact recovery options.',
        promptUsed: 'Full ClearCopy AI Engineered Prompt (with Role, Emotion, Tone, Limit, Accessibility & 9 Rules)',
        quality: {
          overallScore: 94,
          metrics: {
            clarity: 91,
            toneConsistency: 94,
            grammar: 95,
            characterLimit: 95,
            accessibility: 92,
            userReassurance: 96,
            actionability: 95,
          },
          suggestions: ['Strong UX microcopy: clear, empathetic, concise, and actionable within your target limit.'],
          disclaimer:
            'Automated scores are heuristic UX writing indicators only and do not guarantee banking or regulatory compliance.',
        },
      },
    },
  },
];

export function loadHistory() {
  try {
    const initialized = localStorage.getItem(INITIALIZED_KEY);
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!initialized && !raw) {
      localStorage.setItem(INITIALIZED_KEY, '1');
      localStorage.setItem(HISTORY_KEY, JSON.stringify(SEED_HISTORY));
      return SEED_HISTORY;
    }
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveHistoryList(items) {
  try {
    localStorage.setItem(INITIALIZED_KEY, '1');
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota issues
  }
}

export function addHistoryEntry(entry) {
  const existing = loadHistory();
  const next = [entry, ...existing].slice(0, 50);
  saveHistoryList(next);
  return next;
}

export function deleteHistoryEntry(id) {
  const existing = loadHistory();
  const next = existing.filter((item) => item.id !== id);
  saveHistoryList(next);
  return next;
}

export function clearAllHistory() {
  saveHistoryList([]);
  return [];
}
