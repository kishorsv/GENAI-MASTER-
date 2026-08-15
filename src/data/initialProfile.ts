import { UserProfile, Certificate } from '../types';

export const INITIAL_USER_PROFILE: UserProfile = {
  id: 'usr-default',
  name: 'Alex Rivera',
  email: 'alex.rivera@ai-engineer.dev',
  role: 'AI Engineer Candidate',
  country: 'United States',
  language: 'en',
  goal: 'Become AI Engineer',
  xp: 1850,
  level: 4,
  streakDays: 7,
  lastActiveDate: new Date().toISOString(),
  completedLessonIds: ['l01-1', 'l01-2', 'l02-1', 'l03-1', 'l06-1'],
  completedProjectIds: ['proj-01-chatbot'],
  quizScores: {
    'q01': 100,
    'q02': 100,
    'q03': 100,
    'q06': 100
  },
  bookmarks: ['paper-01-attention', 'l06-1', 'proj-02-pdf-rag'],
  certificates: [
    {
      id: 'cert-genai-foundations-01',
      title: 'Certified Generative AI Foundations',
      courseName: 'Generative AI Foundations & Mathematics',
      recipientName: 'Alex Rivera',
      issueDate: '2026-08-10',
      verificationCode: 'GM-CERT-8842-FND',
      skills: ['Python 3.12', 'NumPy Vectorization', 'Linear Algebra', 'Calculus', 'Cross-Entropy Loss'],
      track: 'AI Engineering'
    }
  ],
  unlockedBadges: [
    '🏆 Python Master',
    '🏆 Mathematics Pioneer',
    '🏆 Transformer Initiate',
    '🔥 7-Day Streak Master'
  ],
  projectTasksStatus: {
    'proj-01-chatbot-t1': true,
    'proj-01-chatbot-t2': true,
    'proj-01-chatbot-t3': true,
    'proj-01-chatbot-t4': true
  }
};

const STORAGE_KEY = 'genai_master_user_profile_v2';

export function loadUserProfile(): UserProfile {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...INITIAL_USER_PROFILE, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error('Failed to load profile from localStorage', e);
  }
  return INITIAL_USER_PROFILE;
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile to localStorage', e);
  }
}

export function calculateLevel(xp: number): { level: number; currentXp: number; nextLevelXp: number; progressPercent: number } {
  // Level threshold: Level 1 = 0, Level 2 = 500, Level 3 = 1200, Level 4 = 2000, etc.
  const levelThresholds = [0, 500, 1200, 2000, 3000, 4500, 6500, 9000, 12000, 16000, 21000, 27000, 35000, 45000, 58000, 75000, 95000, 120000, 150000, 200000];
  let level = 1;
  for (let i = 0; i < levelThresholds.length; i++) {
    if (xp >= levelThresholds[i]) {
      level = i + 1;
    } else {
      break;
    }
  }
  const currentFloor = levelThresholds[level - 1] || 0;
  const nextCeil = levelThresholds[level] || currentFloor + 5000;
  const currentXp = xp - currentFloor;
  const neededXp = nextCeil - currentFloor;
  const progressPercent = Math.min(100, Math.max(0, Math.round((currentXp / neededXp) * 100)));

  return { level, currentXp, nextLevelXp: neededXp, progressPercent };
}
