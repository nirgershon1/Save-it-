import React, { useState, useEffect, useMemo, useCallback, createContext, useContext, memo } from 'react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  LineChart, Line, XAxis, YAxis, Tooltip, RadialBarChart, RadialBar,
} from 'recharts';
import {
  Plus, Minus, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, X, Loader2, Check,
  Sparkles, Crown, Wallet, TrendingUp, TrendingDown, Activity,
  Menu, Search, ArrowRight, ArrowUpRight, ArrowDownRight, MoreVertical,
  Send, Trash2, Pencil, RefreshCw, Download, Share2, Filter,
  AlertTriangle, CheckCircle2, Clock, Info,
  Calendar, CalendarDays, Repeat,
  CreditCard, Banknote, PiggyBank, Receipt as ReceiptIcon, LineChart as LineChartIcon,
  Newspaper, ShoppingCart, Settings as SettingsIcon, BarChart3, FileText,
  Tag, Bell, Heart, Star, Target, Flame, Award, MapPin, Percent,
  User, Users, Baby, Languages, Moon, Sun, Shield, HelpCircle, Mail, LogOut,
  Home as HomeIcon, UtensilsCrossed, Car, Receipt, Film, ShoppingBag,
  BookOpen, Gift, Plane, Dog, Dumbbell, Palette, Gamepad2,
  Coffee, Bike, Pill as PillIcon, MoreHorizontal, Sprout, Briefcase, GraduationCap,
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════════════
// THEME — refined for premium fintech feel
// ═══════════════════════════════════════════════════════════════════════════
const PALETTES = {
  light: {
    name: 'light',
    bg: '#F2F5EC',
    bgGrad: 'linear-gradient(180deg, #F4F7EF 0%, #E9EFE2 100%)',
    surface: '#FFFFFF',
    surfaceWarm: '#F7FAF2',
    surfaceElevated: '#FFFFFF',
    surface2: '#EEF3E8',
    ink: '#0A1F17',
    inkSoft: '#39584A',
    inkMid: '#5A7365',
    muted: '#87998C',
    border: '#DEE6D8',
    borderSoft: '#EAF0E4',
    divider: '#E6ECDF',
    emerald: '#186449',
    emeraldDark: '#0A2E21',
    emeraldLight: '#2D8563',
    emeraldGlow: 'rgba(24, 100, 73, 0.09)',
    gold: '#C2933F',
    goldDark: '#A17A32',
    goldLight: '#E4C177',
    coral: '#D45F4B',
    coralSoft: '#F9E4DD',
    plum: '#7B5E8C',
    teal: '#477D8C',
    sage: '#94B894',
    sageDark: '#3D6047',
    mint: '#DCEDDD',
    success: '#2D8563',
    successSoft: '#DCEDDD',
    warning: '#C2933F',
    warningSoft: '#F4EAD1',
    danger: '#D45F4B',
    dangerSoft: '#F9E4DD',
    info: '#477D8C',
    infoSoft: '#DCE9EE',
    heroGrad: 'linear-gradient(150deg, #071E15 0%, #0F4530 52%, #1B6A4B 100%)',
    heroOverlay: 'radial-gradient(circle at 82% 12%, rgba(228, 193, 119, 0.24) 0%, transparent 52%), radial-gradient(circle at 8% 95%, rgba(45, 133, 99, 0.5) 0%, transparent 55%)',
    aiCard: '#0A2E21',
    aiText: '#FFFFFF',
    aiTextSoft: '#B7CBBE',
    shadow: '0 1px 2px rgba(10, 31, 23, 0.03), 0 2px 10px rgba(10, 31, 23, 0.04)',
    shadowMd: '0 1px 2px rgba(10, 31, 23, 0.04), 0 8px 22px -6px rgba(10, 31, 23, 0.10)',
    shadowLg: '0 4px 8px -2px rgba(10, 31, 23, 0.07), 0 20px 48px -16px rgba(10, 31, 23, 0.18)',
    shadowXl: '0 8px 24px -4px rgba(10, 31, 23, 0.10), 0 36px 80px -24px rgba(10, 31, 23, 0.28)',
    goldLine: 'linear-gradient(90deg, transparent 0%, rgba(228, 193, 119, 0.65) 50%, transparent 100%)',
    tabBarBg: 'rgba(252, 253, 250, 0.9)',
    tabBarBlur: 'saturate(180%) blur(20px)',
  },
  dark: {
    name: 'dark',
    bg: '#070D0B',
    bgGrad: 'linear-gradient(180deg, #081010 0%, #060B0A 100%)',
    surface: '#0E1815',
    surfaceWarm: '#122019',
    surfaceElevated: '#16241E',
    surface2: '#0B1411',
    ink: '#F2F7F3',
    inkSoft: '#AFC4B7',
    inkMid: '#84998C',
    muted: '#5F7269',
    border: '#1E2E27',
    borderSoft: '#152119',
    divider: '#132019',
    emerald: '#3FE8A8',
    emeraldDark: '#17694B',
    emeraldLight: '#7CF4C7',
    emeraldGlow: 'rgba(63, 232, 168, 0.28)',
    gold: '#E8C270',
    goldDark: '#C09B4C',
    goldLight: '#F5DCA0',
    coral: '#FF8570',
    coralSoft: '#3A211C',
    plum: '#B695CC',
    teal: '#6FCBDD',
    sage: '#8FBAA0',
    sageDark: '#BFE3CC',
    mint: '#102E22',
    success: '#3FE8A8',
    successSoft: '#0F2E22',
    warning: '#E8C270',
    warningSoft: '#2C2413',
    danger: '#FF8570',
    dangerSoft: '#3A211C',
    info: '#6FCBDD',
    infoSoft: '#14282D',
    heroGrad: 'linear-gradient(150deg, #0C3626 0%, #17694B 55%, #1FA173 100%)',
    heroOverlay: 'radial-gradient(circle at 82% 10%, rgba(245, 220, 160, 0.28) 0%, transparent 50%), radial-gradient(circle at 8% 95%, rgba(63, 232, 168, 0.35) 0%, transparent 55%)',
    aiCard: '#0C1A15',
    aiText: '#F2F7F3',
    aiTextSoft: '#AFC4B7',
    shadow: '0 1px 2px rgba(0, 0, 0, 0.3), 0 4px 14px rgba(0, 0, 0, 0.35)',
    shadowMd: '0 1px 2px rgba(0, 0, 0, 0.3), 0 10px 26px -6px rgba(0, 0, 0, 0.5)',
    shadowLg: '0 4px 10px -2px rgba(0, 0, 0, 0.4), 0 24px 56px -16px rgba(0, 0, 0, 0.6)',
    shadowXl: '0 8px 24px -4px rgba(0, 0, 0, 0.5), 0 36px 84px -24px rgba(0, 0, 0, 0.7)',
    goldLine: 'linear-gradient(90deg, transparent 0%, rgba(245, 220, 160, 0.75) 50%, transparent 100%)',
    tabBarBg: 'rgba(11, 20, 17, 0.72)',
    tabBarBlur: 'saturate(180%) blur(24px)',
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// i18n
// ═══════════════════════════════════════════════════════════════════════════
const I18N = {
  he: {
    appName: 'Save It', greeting: 'שלום, דניאל', month: 'יוני 2026',
    // Tabs
    dashboard: 'בית', money: 'כספים', shopping: 'קניות', plan: 'תכנון', more: 'עוד',
    // Common
    add: 'הוסף', save: 'שמור', cancel: 'ביטול', delete: 'מחק', confirm: 'אישור',
    today: 'היום', yesterday: 'אתמול', thisWeek: 'השבוע', thisMonth: 'החודש',
    viewAll: 'הצג הכל', seeMore: 'עוד', edit: 'ערוך', loading: 'טוען...',
    // Dashboard
    balance: 'יתרה זמינה', spentToday: 'הוצאו היום', spentWeek: 'השבוע',
    saved: 'חיסכון', upcomingBills: 'תשלומים קרובים', recentActivity: 'פעילות אחרונה',
    quickActions: 'פעולות מהירות', aiInsight: 'תובנה חכמה', onTrack: 'בכיוון טוב',
    overBudget: 'מעל התקציב', ahead: 'מקדים את היעד', behind: 'מאחור ביעד',
    ofBudget: 'מהתקציב', remaining: 'נותרו', remainingMo: 'נשארו החודש',
    spent: 'הוצאו', income: 'הכנסה',
    // Money hub
    expenses: 'הוצאות', incomes: 'הכנסות', bills: 'חיובים קבועים',
    budgets: 'תקציבים', goals: 'יעדים',
    // Shopping
    compare: 'השוואה', deals: 'מבצעים', alerts: 'התראות', basket: 'הסל הקבוע',
    cheapestBasket: 'הסל הזול ביותר', nearbyStores: 'חנויות בקרבתי',
    weeklyDeals: 'מבצעי השבוע', priceAlerts: 'התראות מחיר', savingsTracker: 'מעקב חיסכון',
    // Plan / AI
    aiAdvisor: 'יועץ AI', investmentPlanner: 'מתכנן השקעות', savingsGoals: 'יעדי חיסכון',
    askMeAnything: 'שאל אותי על כל דבר פיננסי',
    examplesLabel: 'דוגמאות',
    // Reports
    reports: 'דוחות ואנליטיקה', cashFlow: 'תזרים מזומנים', monthlyTrends: 'מגמות חודשיות',
    yearlyTrends: 'מגמות שנתיות', categoryBreakdown: 'פילוח לפי קטגוריה',
    spendingForecast: 'תחזית הוצאות', incomeForecast: 'תחזית הכנסה',
    // News
    news: 'חדשות', refresh: 'רענן',
    // Settings / Drawer
    settings: 'הגדרות', darkMode: 'מצב כהה', language: 'שפה', notifications: 'התראות',
    currency: 'מטבע', account: 'חשבון', profile: 'פרופיל',
    privacy: 'פרטיות', subscription: 'מנוי', support: 'תמיכה',
    help: 'עזרה', contact: 'צור קשר', rateUs: 'דרגו אותנו', terms: 'תנאי שימוש',
    privacyPolicy: 'מדיניות פרטיות', signOut: 'התנתקות',
    proActive: 'Save It Pro פעיל', upgradeBtn: 'שדרג ל-Pro',
    proDesc: 'AI חכם יותר · ללא מגבלות · מסכים מתקדמים',
    savedThisYear: 'חסכת השנה', madeWith: 'נבנה באהבה',
    // Categories
    categories: 'קטגוריות', template: 'תבנית',
    deleteCategory: 'מחק קטגוריה', logExpense: 'רישום הוצאה', addCategory: 'הוסף קטגוריה',
    newCategory: 'קטגוריה חדשה', categoryName: 'שם', monthlyBudget: 'תקציב חודשי (₪)',
    iconLabel: 'אייקון', colorLabel: 'צבע', createCategory: 'צור קטגוריה',
    deleteCategoryTitle: 'מחיקת קטגוריה', historyKept: 'ההיסטוריה תישמר.',
    // Recurring
    recurringTitle: 'תשלומים קבועים', recurringPerMonth: 'לחודש',
    recurringItems: 'פריטים', recurringPending: 'ממתינות', recurringPaid: 'שולם',
    recurringPendingBadge: 'ממתין', recurringDayOf: 'כל ה',
    addRecurring: 'הוסף תשלום קבוע', recurringApproveBtn: 'אישור', recurringCancelBtn: 'בטל',
    upcoming: 'בקרוב', overdue: 'באיחור',
    // Transactions
    transactions: 'עסקאות', noTransactions: 'אין עסקאות עדיין', noTransactionsDesc: 'הוצאות שתרשום יופיעו כאן',
    description: 'תיאור', amount: 'סכום', date: 'תאריך', addTransaction: 'הוסף עסקה',
    expenseIn: 'הוצאה ב', subcategoryLabel: 'תת-קטגוריה', amountLabel: 'סכום (₪)',
    sourceManual: 'ידני', sourceRecurring: 'חוזר', sourceVoice: 'קולי',
    // Income
    addIncome: 'הוסף הכנסה', incomeSources: 'מקורות הכנסה', salary: 'משכורת',
    freelance: 'פרילנס', dividends: 'דיבידנדים', other: 'אחר',
    netIncome: 'הכנסה חודשית נטו (₪)', incomeHint: 'הסכום אחרי מס וניכויים',
    editIncome: 'עריכת הכנסה', monthlyIncome: 'הכנסה חודשית',
    // Budget
    budgetUsed: 'נוצל', budgetLeft: 'נותר', overBy: 'חרגה ב',
    // Goals
    newGoal: 'יעד חדש', goalName: 'שם היעד', targetAmount: 'סכום יעד',
    targetDate: 'תאריך יעד', currentAmount: 'סכום נוכחי',
    monthlyContribution: 'הפקדה חודשית', completedAt: 'הושלם',
    addGoal: 'הוסף יעד', priority: 'עדיפות',
    high: 'גבוהה', medium: 'בינונית', low: 'נמוכה',
    estimatedCompletion: 'השלמה משוערת', percentComplete: 'הושלמו',
    months: 'חודשים', noGoals: 'עדיין אין יעדים', noGoalsDesc: 'הוסף יעד חיסכון ראשון',
    // Forecast
    overBudgetMsg: 'בקצב הזה תעבור את התקציב ב-', daysLeft: 'נותרו', days: 'ימים',
    underBudgetMsg: 'בכיוון טוב. צפי לסיים את החודש עם', insideBudget: 'בתוך התקציב',
    // Plans
    fast: 'מהיר', balanced: 'מאוזן', easy: 'נינוח', perMonth: 'לחודש',
    newQuestion: 'שאלה חדשה',
    // Investment
    monthlyAmount: 'סכום חודשי', annualReturn: 'תשואה שנתית (%)',
    investmentIntro: 'S&P 500 היסטורי ~10%, מדדים ישראלים ~7%.',
    growthOver: 'צמיחה לאורך 20 שנה',
    getInsight: 'תובנה אישית מהיועץ', newInsight: 'תובנה חדשה',
    // Common subcategory names
    presets: {
      single: { label: 'רווק/ה', desc: 'גר/ה לבד' },
      couple: { label: 'זוג', desc: 'תקציב משותף' },
      family: { label: 'משפחה', desc: 'הורים וילדים' },
      freelance: { label: 'עצמאי/ת', desc: 'הכנסה משתנה' },
    },
    presetTitle: 'תבנית מהירה', presetDesc: 'בחר תבנית שתתאים למצב שלך.',
    presetWarn: 'החלפה תאפס נתונים קיימים', applyPreset: 'החל תבנית',
    in: 'ב', of: 'מתוך', brand: 'מותג',
    ringTime: 'זמן שחלף', ringSpend: 'תקציב נוצל',
    hello: 'שלום', welcomeBack: 'ברוך שובך', authTagline: 'החיסכון שלך מחכה לך',
    signInCta: 'התחברות', signUpCta: 'הרשמה', email: 'אימייל', password: 'סיסמה',
    continueApple: 'המשך עם Apple', noAccount: 'אין לך חשבון?', haveAccount: 'כבר יש חשבון?',
    fullName: 'שם מלא', or: 'או',
    notifTitle: 'התראות', markAllRead: 'סמן הכל כנקרא', noNotifications: 'אין התראות חדשות',
    proMonthly: 'חודשי', proYearly: 'שנתי', startTrial: 'התחל ניסיון חינם',
    trialNote: '7 ימים חינם · בטל בכל עת', proThanks: 'ברוך הבא ל-Pro! 🎉',
    managePlan: 'ניהול מנוי', cancelPlan: 'בטל מנוי', planActive: 'המנוי פעיל',
    proFeature1: 'שאלות AI ללא הגבלה', proFeature2: 'התראות מחיר חכמות', proFeature3: 'דוחות מתקדמים וייצוא',
    close: 'סגור', send: 'שלח', messagePh: 'איך נוכל לעזור?', messageSent: 'ההודעה נשלחה!',
    thanksRate: 'תודה על הדירוג! ⭐', rateQuestion: 'איך החוויה שלך עם Save It?',
    myAlerts: 'ההתראות שלי', productName: 'שם מוצר', targetPrice: 'מחיר יעד (₪)',
    createAlert: 'צור התראה', alertWhenBelow: 'נתריע כשהמחיר יורד מתחת ליעד', setAlert: 'התראה',
    helpBody: 'רשום הוצאות דרך מסך הכספים, עקוב אחרי היעדים שלך במסך התכנון, והשווה מחירי סופר במסך הקניות. היועץ החכם מכיר את כל הנתונים שלך ויכול לענות על כל שאלה פיננסית.',
    termsBody: 'השימוש ב-Save It כפוף לתנאי השימוש. האפליקציה מספקת מידע פיננסי כללי ואינה מהווה ייעוץ השקעות, ייעוץ מס או ייעוץ פנסיוני מוסמך.',
    privacyBody: 'הנתונים הפיננסיים שלך מוצפנים ונשמרים בצורה מאובטחת. איננו משתפים את המידע שלך עם צדדים שלישיים ללא הסכמתך המפורשת.',
    // News
    israel: 'ישראל', world: 'עולם', loadingNews: 'טוען חדשות עדכניות...',
    newsError: 'לא הצלחנו לטעון חדשות.', noNewsCategory: 'אין כתבות בקטגוריה זו',
    all: 'הכל',
    // Shopping
    shoppingTitle: 'השוואת סופר', cartCount: 'בעגלה', allProducts: 'כל המוצרים',
    favBasket: 'הסל הקבוע', searchProduct: 'חפש מוצר או מותג...',
    addAllFavs: 'הוסף את כל הסל הקבוע לעגלה', cheapestLabel: 'הזול ביותר',
    cartSavings: 'חיסכון', noFavsYet: 'עדיין אין מוצרים מועדפים', noFavsTip: 'סמן ❤ ליד מוצרים שאתה קונה קבוע',
    noResults: 'לא נמצאו מוצרים', yourBasketAt: 'הסל שלך ב-{n} רשתות',
    basedOnChp: 'מבוסס על חוק שקיפות מחירים (chp.co.il)',
    savedPct: 'נחסכו', subcatsCount: 'תת-קטגוריות', budgetLabel: 'תקציב',
    name: 'שם', dayOfMonth: 'יום בחודש', recurringNamePh: 'שם (לדוגמה: ביטוח)',
    amountPh: 'סכום ₪',
    advisor: 'היועץ', savingsMode: 'חיסכון', investmentMode: 'השקעה',
    askPlaceholder: 'אייפון 15, טיול ליוון...', advisorIntro: 'על מה אתה חולם?',
  },
  en: {
    appName: 'Save It', greeting: 'Hi, Daniel', month: 'June 2026',
    dashboard: 'Home', money: 'Money', shopping: 'Shop', plan: 'Plan', more: 'More',
    add: 'Add', save: 'Save', cancel: 'Cancel', delete: 'Delete', confirm: 'Confirm',
    today: 'Today', yesterday: 'Yesterday', thisWeek: 'This week', thisMonth: 'This month',
    viewAll: 'View all', seeMore: 'More', edit: 'Edit', loading: 'Loading...',
    balance: 'Available balance', spentToday: 'Spent today', spentWeek: 'This week',
    saved: 'Saved', upcomingBills: 'Upcoming bills', recentActivity: 'Recent activity',
    quickActions: 'Quick actions', aiInsight: 'Smart insight', onTrack: 'On track',
    overBudget: 'Over budget', ahead: 'Ahead of plan', behind: 'Behind on plan',
    ofBudget: 'of budget', remaining: 'left', remainingMo: 'left this month',
    spent: 'Spent', income: 'Income',
    expenses: 'Expenses', incomes: 'Income', bills: 'Bills',
    budgets: 'Budgets', goals: 'Goals',
    compare: 'Compare', deals: 'Deals', alerts: 'Alerts', basket: 'Basket',
    cheapestBasket: 'Cheapest basket', nearbyStores: 'Nearby stores',
    weeklyDeals: 'Weekly deals', priceAlerts: 'Price alerts', savingsTracker: 'Savings tracker',
    aiAdvisor: 'AI Advisor', investmentPlanner: 'Investment Planner', savingsGoals: 'Savings Goals',
    askMeAnything: 'Ask me anything financial', examplesLabel: 'Examples',
    reports: 'Reports & analytics', cashFlow: 'Cash flow', monthlyTrends: 'Monthly trends',
    yearlyTrends: 'Yearly trends', categoryBreakdown: 'Category breakdown',
    spendingForecast: 'Spending forecast', incomeForecast: 'Income forecast',
    news: 'News', refresh: 'Refresh',
    settings: 'Settings', darkMode: 'Dark mode', language: 'Language', notifications: 'Notifications',
    currency: 'Currency', account: 'Account', profile: 'Profile',
    privacy: 'Privacy', subscription: 'Subscription', support: 'Support',
    help: 'Help', contact: 'Contact', rateUs: 'Rate us', terms: 'Terms',
    privacyPolicy: 'Privacy policy', signOut: 'Sign out',
    proActive: 'Save It Pro active', upgradeBtn: 'Upgrade to Pro',
    proDesc: 'Smarter AI · No limits · Advanced screens',
    savedThisYear: 'Saved this year', madeWith: 'Made with care',
    categories: 'Categories', template: 'Template',
    deleteCategory: 'Delete category', logExpense: 'Log expense', addCategory: 'Add category',
    newCategory: 'New category', categoryName: 'Name', monthlyBudget: 'Monthly budget (₪)',
    iconLabel: 'Icon', colorLabel: 'Color', createCategory: 'Create category',
    deleteCategoryTitle: 'Delete category', historyKept: 'History will be kept.',
    recurringTitle: 'Recurring bills', recurringPerMonth: '/ mo',
    recurringItems: 'items', recurringPending: 'pending', recurringPaid: 'paid',
    recurringPendingBadge: 'pending', recurringDayOf: 'every',
    addRecurring: 'Add recurring bill', recurringApproveBtn: 'Confirm', recurringCancelBtn: 'Undo',
    upcoming: 'Upcoming', overdue: 'Overdue',
    transactions: 'Transactions', noTransactions: 'No transactions yet', noTransactionsDesc: 'Expenses you log will appear here',
    description: 'Description', amount: 'Amount', date: 'Date', addTransaction: 'Add transaction',
    expenseIn: 'Expense in ', subcategoryLabel: 'Subcategory', amountLabel: 'Amount (₪)',
    sourceManual: 'manual', sourceRecurring: 'recurring', sourceVoice: 'voice',
    addIncome: 'Add income', incomeSources: 'Income sources', salary: 'Salary',
    freelance: 'Freelance', dividends: 'Dividends', other: 'Other',
    netIncome: 'Net monthly income (₪)', incomeHint: 'After tax & deductions',
    editIncome: 'Edit income', monthlyIncome: 'Monthly income',
    budgetUsed: 'used', budgetLeft: 'left', overBy: 'over by',
    newGoal: 'New goal', goalName: 'Goal name', targetAmount: 'Target amount',
    targetDate: 'Target date', currentAmount: 'Current amount',
    monthlyContribution: 'Monthly contribution', completedAt: 'Completed',
    addGoal: 'Add goal', priority: 'Priority',
    high: 'High', medium: 'Medium', low: 'Low',
    estimatedCompletion: 'Est. completion', percentComplete: 'complete',
    months: 'months', noGoals: 'No goals yet', noGoalsDesc: 'Add your first savings goal',
    overBudgetMsg: 'At this pace you\'ll overshoot by ~', daysLeft: '', days: 'days left',
    underBudgetMsg: 'You\'re on track. Forecast to end with', insideBudget: 'under budget',
    fast: 'Fast', balanced: 'Balanced', easy: 'Easy', perMonth: '/ mo',
    newQuestion: 'New question',
    monthlyAmount: 'Monthly amount', annualReturn: 'Annual return (%)',
    investmentIntro: 'S&P 500 historical ~10%, Israeli indices ~7%.',
    growthOver: 'Growth over 20 years',
    getInsight: 'Personal insight from advisor', newInsight: 'New insight',
    presets: {
      single: { label: 'Single', desc: 'Living alone' },
      couple: { label: 'Couple', desc: 'Joint budget' },
      family: { label: 'Family', desc: 'Parents & kids' },
      freelance: { label: 'Freelance', desc: 'Variable income' },
    },
    presetTitle: 'Quick template', presetDesc: 'Pick a template that matches you.',
    presetWarn: 'Switching will reset existing data', applyPreset: 'Apply template',
    in: 'in', brand: 'Brand', of: 'of',
    ringTime: 'Time elapsed', ringSpend: 'Budget used',
    hello: 'Hi', welcomeBack: 'Welcome back', authTagline: 'Your savings are waiting',
    signInCta: 'Sign in', signUpCta: 'Sign up', email: 'Email', password: 'Password',
    continueApple: 'Continue with Apple', noAccount: "Don't have an account?", haveAccount: 'Already have an account?',
    fullName: 'Full name', or: 'or',
    notifTitle: 'Notifications', markAllRead: 'Mark all read', noNotifications: 'No new notifications',
    proMonthly: 'Monthly', proYearly: 'Yearly', startTrial: 'Start free trial',
    trialNote: '7 days free · cancel anytime', proThanks: 'Welcome to Pro! 🎉',
    managePlan: 'Manage plan', cancelPlan: 'Cancel plan', planActive: 'Plan active',
    proFeature1: 'Unlimited AI questions', proFeature2: 'Smart price alerts', proFeature3: 'Advanced reports & export',
    close: 'Close', send: 'Send', messagePh: 'How can we help?', messageSent: 'Message sent!',
    thanksRate: 'Thanks for rating! ⭐', rateQuestion: 'How is your Save It experience?',
    myAlerts: 'My alerts', productName: 'Product name', targetPrice: 'Target price (₪)',
    createAlert: 'Create alert', alertWhenBelow: "We'll alert you when the price drops below target", setAlert: 'Alert',
    helpBody: 'Log expenses in the Money screen, track your goals in Plan, and compare grocery prices in Shop. The AI advisor knows all your data and can answer any financial question.',
    termsBody: 'Use of Save It is subject to the terms of service. The app provides general financial information and does not constitute licensed investment, tax, or pension advice.',
    privacyBody: 'Your financial data is encrypted and stored securely. We never share your information with third parties without your explicit consent.',
    israel: 'Israel', world: 'World', loadingNews: 'Fetching latest news...',
    newsError: 'Couldn\'t load news.', noNewsCategory: 'No articles in this category',
    all: 'All',
    shoppingTitle: 'Grocery comparison', cartCount: 'in cart', allProducts: 'All products',
    favBasket: 'Regular basket', searchProduct: 'Search product or brand...',
    addAllFavs: 'Add entire regular basket to cart', cheapestLabel: 'Cheapest',
    cartSavings: 'Savings', noFavsYet: 'No favorites yet', noFavsTip: 'Tap ❤ on products you buy regularly',
    noResults: 'No products found', yourBasketAt: 'Your basket at {n} chains',
    basedOnChp: 'Based on Israeli price transparency law (chp.co.il)',
    savedPct: 'saved', subcatsCount: 'subcategories', budgetLabel: 'budget',
    name: 'Name', dayOfMonth: 'Day of month', recurringNamePh: 'Name (e.g. Insurance)',
    amountPh: 'Amount ₪',
    advisor: 'Advisor', savingsMode: 'Savings', investmentMode: 'Investing',
    askPlaceholder: 'iPhone 15, trip to Greece...', advisorIntro: 'What are you saving for?',
  },
};

const NAME_TRANSLATIONS = {
  he: { food: 'אוכל', transport: 'תחבורה', bills: 'חשבונות', fun: 'בילויים', savings: 'חיסכון',
    kids: 'ילדים', tax_provisions: 'מס והפרשות', business: 'עסק', savings_pension: 'חיסכון ופנסיה',
    restaurants: 'מסעדות', supermarket: 'סופר', coffee: 'קפה', fuel: 'דלק', rent: 'שכר דירה',
    utilities: 'חשבונות בית', going_out: 'יציאות', subs: 'מנויים', emergency: 'קרן חירום',
    investments: 'השקעות', insurance: 'ביטוח', mortgage_rent: 'משכנתא/שכ"ד', date_nights: 'יציאות זוגיות',
    joint_goal: 'יעד משותף', school_clubs: 'גן וחוגים', clothing: 'בגדים', misc: 'שונות',
    mortgage: 'משכנתא', phone_internet: 'סלולר ואינטרנט', kids_savings: 'חיסכון לילדים',
    income_tax: 'מקדמות מס', vat: 'מע"מ', social_security: 'ביטוח לאומי', tools: 'תוכנות',
    marketing: 'שיווק', accountant: 'רואה חשבון', pension: 'פנסיה', bad_months: 'חודשים רעים' },
  en: { food: 'Food', transport: 'Transport', bills: 'Bills', fun: 'Fun', savings: 'Savings',
    kids: 'Kids', tax_provisions: 'Tax', business: 'Business', savings_pension: 'Savings & pension',
    restaurants: 'Restaurants', supermarket: 'Groceries', coffee: 'Coffee', fuel: 'Fuel', rent: 'Rent',
    utilities: 'Utilities', going_out: 'Going out', subs: 'Subscriptions', emergency: 'Emergency',
    investments: 'Investments', insurance: 'Insurance', mortgage_rent: 'Mortgage/Rent', date_nights: 'Date nights',
    joint_goal: 'Joint goal', school_clubs: 'School/Clubs', clothing: 'Clothing', misc: 'Misc',
    mortgage: 'Mortgage', phone_internet: 'Phone/Internet', kids_savings: 'Kids savings',
    income_tax: 'Income tax', vat: 'VAT', social_security: 'Social security', tools: 'Tools',
    marketing: 'Marketing', accountant: 'Accountant', pension: 'Pension', bad_months: 'Lean months' },
};
const tn = (key, lang) => NAME_TRANSLATIONS[lang]?.[key] || key;

// ═══════════════════════════════════════════════════════════════════════════
// CONTEXT
// ═══════════════════════════════════════════════════════════════════════════
const AppContext = createContext(null);
const useApp = () => useContext(AppContext);

// ═══════════════════════════════════════════════════════════════════════════
// ICONS
// ═══════════════════════════════════════════════════════════════════════════
const ICON_MAP = {
  food: UtensilsCrossed, car: Car, bills: Receipt, home: HomeIcon, film: Film, target: Target,
  shopping: ShoppingBag, health: Heart, books: BookOpen, gift: Gift, travel: Plane,
  baby: Baby, pets: Dog, fitness: Dumbbell, art: Palette, gaming: Gamepad2,
  coffee: Coffee, bike: Bike, pharmacy: PillIcon, other: MoreHorizontal, sprout: Sprout,
  briefcase: Briefcase, education: GraduationCap,
};
const ICON_OPTIONS = Object.keys(ICON_MAP);

// ═══════════════════════════════════════════════════════════════════════════
// MONEY HELPERS
// ═══════════════════════════════════════════════════════════════════════════
const MONTHLY_INCOME_DEFAULT = 17000_00;
const toNIS = (a) => Math.round(a / 100);
const fmt = (a) => toNIS(a).toLocaleString();
const fmtFull = (a, currency = '₪') => `${fmt(a)} ${currency}`;

// ═══════════════════════════════════════════════════════════════════════════
// PRESETS
// ═══════════════════════════════════════════════════════════════════════════
const buildPresets = (palette) => ({
  single: { incomeAmount: 9500_00, IconC: HomeIcon, categories: [
    { id: 'p-food', nameKey: 'food', iconName: 'food', color: palette.coral, monthlyBudget: 1500_00, subs: [{ id: 'p-rest', nameKey: 'restaurants', budget: 500_00 }, { id: 'p-super', nameKey: 'supermarket', budget: 800_00 }, { id: 'p-coffee', nameKey: 'coffee', budget: 200_00 }] },
    { id: 'p-trans', nameKey: 'transport', iconName: 'car', color: palette.gold, monthlyBudget: 500_00, subs: [{ id: 'p-gas', nameKey: 'fuel', budget: 500_00 }] },
    { id: 'p-bills', nameKey: 'bills', iconName: 'bills', color: palette.plum, monthlyBudget: 3500_00, subs: [{ id: 'p-rent', nameKey: 'rent', budget: 3000_00 }, { id: 'p-util', nameKey: 'utilities', budget: 500_00 }] },
    { id: 'p-fun', nameKey: 'fun', iconName: 'film', color: palette.teal, monthlyBudget: 800_00, subs: [{ id: 'p-out', nameKey: 'going_out', budget: 500_00 }, { id: 'p-subs', nameKey: 'subs', budget: 300_00 }] },
    { id: 'p-save', nameKey: 'savings', iconName: 'target', color: palette.sage, isSaving: true, monthlyBudget: 2000_00, subs: [{ id: 'p-emerg', nameKey: 'emergency', budget: 1000_00 }, { id: 'p-invest', nameKey: 'investments', budget: 1000_00 }] },
  ]},
  couple: { incomeAmount: 17000_00, IconC: Users, categories: [
    { id: 'c-food', nameKey: 'food', iconName: 'food', color: palette.coral, monthlyBudget: 2800_00, subs: [{ id: 'c-rest', nameKey: 'restaurants', budget: 800_00 }, { id: 'c-super', nameKey: 'supermarket', budget: 1800_00 }, { id: 'c-coffee', nameKey: 'coffee', budget: 200_00 }] },
    { id: 'c-trans', nameKey: 'transport', iconName: 'car', color: palette.gold, monthlyBudget: 1500_00, subs: [{ id: 'c-gas', nameKey: 'fuel', budget: 900_00 }, { id: 'c-car', nameKey: 'insurance', budget: 600_00 }] },
    { id: 'c-bills', nameKey: 'bills', iconName: 'bills', color: palette.plum, monthlyBudget: 5800_00, subs: [{ id: 'c-rent', nameKey: 'mortgage_rent', budget: 5000_00 }, { id: 'c-util', nameKey: 'utilities', budget: 800_00 }] },
    { id: 'c-fun', nameKey: 'fun', iconName: 'film', color: palette.teal, monthlyBudget: 1500_00, subs: [{ id: 'c-out', nameKey: 'date_nights', budget: 1000_00 }, { id: 'c-subs', nameKey: 'subs', budget: 500_00 }] },
    { id: 'c-save', nameKey: 'savings', iconName: 'target', color: palette.sage, isSaving: true, monthlyBudget: 4000_00, subs: [{ id: 'c-emerg', nameKey: 'emergency', budget: 2000_00 }, { id: 'c-goal', nameKey: 'joint_goal', budget: 2000_00 }] },
  ]},
  family: { incomeAmount: 22000_00, IconC: Baby, categories: [
    { id: 'f-food', nameKey: 'food', iconName: 'food', color: palette.coral, monthlyBudget: 4500_00, subs: [{ id: 'f-super', nameKey: 'supermarket', budget: 3500_00 }, { id: 'f-rest', nameKey: 'restaurants', budget: 700_00 }, { id: 'f-coffee', nameKey: 'coffee', budget: 300_00 }] },
    { id: 'f-kids', nameKey: 'kids', iconName: 'baby', color: palette.teal, monthlyBudget: 3000_00, subs: [{ id: 'f-edu', nameKey: 'school_clubs', budget: 2000_00 }, { id: 'f-cloth', nameKey: 'clothing', budget: 600_00 }, { id: 'f-other', nameKey: 'misc', budget: 400_00 }] },
    { id: 'f-trans', nameKey: 'transport', iconName: 'car', color: palette.gold, monthlyBudget: 1800_00, subs: [{ id: 'f-gas', nameKey: 'fuel', budget: 1100_00 }, { id: 'f-car', nameKey: 'insurance', budget: 700_00 }] },
    { id: 'f-bills', nameKey: 'bills', iconName: 'bills', color: palette.plum, monthlyBudget: 7500_00, subs: [{ id: 'f-mortgage', nameKey: 'mortgage', budget: 6000_00 }, { id: 'f-util', nameKey: 'utilities', budget: 1100_00 }, { id: 'f-cell', nameKey: 'phone_internet', budget: 400_00 }] },
    { id: 'f-save', nameKey: 'savings', iconName: 'target', color: palette.sage, isSaving: true, monthlyBudget: 3500_00, subs: [{ id: 'f-emerg', nameKey: 'emergency', budget: 1500_00 }, { id: 'f-kid-save', nameKey: 'kids_savings', budget: 1000_00 }, { id: 'f-invest', nameKey: 'investments', budget: 1000_00 }] },
  ]},
  freelance: { incomeAmount: 18000_00, IconC: Sprout, categories: [
    { id: 'fr-tax', nameKey: 'tax_provisions', iconName: 'bills', color: palette.plum, monthlyBudget: 5400_00, subs: [{ id: 'fr-incometax', nameKey: 'income_tax', budget: 2700_00 }, { id: 'fr-vat', nameKey: 'vat', budget: 1800_00 }, { id: 'fr-bituach', nameKey: 'social_security', budget: 900_00 }] },
    { id: 'fr-biz', nameKey: 'business', iconName: 'sprout', color: palette.teal, monthlyBudget: 1500_00, subs: [{ id: 'fr-tools', nameKey: 'tools', budget: 500_00 }, { id: 'fr-market', nameKey: 'marketing', budget: 500_00 }, { id: 'fr-account', nameKey: 'accountant', budget: 500_00 }] },
    { id: 'fr-food', nameKey: 'food', iconName: 'food', color: palette.coral, monthlyBudget: 1800_00, subs: [{ id: 'fr-rest', nameKey: 'restaurants', budget: 600_00 }, { id: 'fr-super', nameKey: 'supermarket', budget: 1000_00 }, { id: 'fr-coffee', nameKey: 'coffee', budget: 200_00 }] },
    { id: 'fr-bills', nameKey: 'bills', iconName: 'home', color: palette.gold, monthlyBudget: 3500_00, subs: [{ id: 'fr-rent', nameKey: 'mortgage_rent', budget: 3000_00 }, { id: 'fr-util', nameKey: 'utilities', budget: 500_00 }] },
    { id: 'fr-save', nameKey: 'savings_pension', iconName: 'target', color: palette.sage, isSaving: true, monthlyBudget: 3000_00, subs: [{ id: 'fr-pension', nameKey: 'pension', budget: 1800_00 }, { id: 'fr-emerg', nameKey: 'bad_months', budget: 1200_00 }] },
  ]},
});

// ═══════════════════════════════════════════════════════════════════════════
// SAMPLE DATA
// ═══════════════════════════════════════════════════════════════════════════
const buildInitial = (palette) => {
  const presets = buildPresets(palette);
  return presets.couple.categories.map(c => ({
    ...c,
    subcategories: c.subs.map(s => ({ id: s.id, nameKey: s.nameKey, budget: s.budget })),
  }));
};

const buildInitialTransactions = (categories) => {
  const txns = [];
  let id = 1000;
  const today = new Date();
  categories.forEach(cat => {
    cat.subcategories.forEach(sub => {
      const totalToSpend = Math.round(sub.budget * (0.3 + Math.random() * 0.5));
      const numTxns = 2 + Math.floor(Math.random() * 3);
      let remaining = totalToSpend;
      for (let i = 0; i < numTxns; i++) {
        const amount = i === numTxns - 1 ? remaining : Math.round(remaining * (0.3 + Math.random() * 0.4));
        remaining -= amount;
        if (amount <= 0) continue;
        const day = Math.max(1, today.getDate() - Math.floor(Math.random() * (today.getDate() - 1)));
        const date = new Date(today.getFullYear(), today.getMonth(), day);
        txns.push({
          id: `t${id++}`, subcategoryId: sub.id, categoryId: cat.id, amount,
          description: '', date: date.toISOString(), source: 'manual',
        });
      }
    });
  });
  return txns;
};

const initialRecurring = [
  { id: 'r1', name: 'שכר דירה', nameEn: 'Rent', amount: 5000_00, dayOfMonth: 1, status: 'paid', iconName: 'home', categoryId: 'c-bills', subcategoryId: 'c-rent' },
  { id: 'r2', name: 'חדר כושר', nameEn: 'Gym', amount: 150_00, dayOfMonth: 5, status: 'paid', iconName: 'fitness', categoryId: 'c-fun', subcategoryId: 'c-out' },
  { id: 'r3', name: 'סלולר ואינטרנט', nameEn: 'Phone & internet', amount: 189_00, dayOfMonth: 10, status: 'pending', iconName: 'bills', categoryId: 'c-bills', subcategoryId: 'c-util' },
  { id: 'r4', name: 'נטפליקס', nameEn: 'Netflix', amount: 65_00, dayOfMonth: 15, status: 'upcoming', iconName: 'film', categoryId: 'c-fun', subcategoryId: 'c-subs' },
  { id: 'r5', name: 'ספוטיפיי', nameEn: 'Spotify', amount: 22_00, dayOfMonth: 18, status: 'upcoming', iconName: 'film', categoryId: 'c-fun', subcategoryId: 'c-subs' },
  { id: 'r6', name: 'ביטוח רכב', nameEn: 'Car insurance', amount: 320_00, dayOfMonth: 25, status: 'upcoming', iconName: 'car', categoryId: 'c-trans', subcategoryId: 'c-car' },
];

const initialIncomes = [
  { id: 'inc1', source: 'salary', name: 'משכורת', nameEn: 'Salary', amount: 12000_00, dayOfMonth: 10, recurring: true },
  { id: 'inc2', source: 'freelance', name: 'פרילנס', nameEn: 'Freelance', amount: 5000_00, dayOfMonth: 25, recurring: true },
];

const initialGoals = [
  { id: 'g1', name: 'טיול ליפן', nameEn: 'Trip to Japan', iconName: 'travel', targetAmount: 25000_00, currentAmount: 8400_00, targetDate: '2026-12-15', monthlyContribution: 2500_00, priority: 'high', color: '#D9624F' },
  { id: 'g2', name: 'קרן חירום', nameEn: 'Emergency fund', iconName: 'target', targetAmount: 60000_00, currentAmount: 32000_00, targetDate: '2027-06-01', monthlyContribution: 2000_00, priority: 'high', color: '#1B5E47' },
  { id: 'g3', name: 'אייפון 16', nameEn: 'iPhone 16', iconName: 'gift', targetAmount: 5500_00, currentAmount: 1200_00, targetDate: '2026-10-01', monthlyContribution: 800_00, priority: 'medium', color: '#C9A961' },
];

// 10 Israeli Supermarket Chains
const SUPERMARKETS = ['רמי לוי', 'יוחננוף', 'שופרסל', 'ויקטורי', 'יינות ביתן', 'AM:PM', 'מגה', 'חצי חינם', 'אושר עד', 'טיב טעם'];
const CHAIN_MULT = [0.83, 0.92, 1.00, 0.95, 0.94, 1.20, 0.97, 0.84, 0.86, 0.93];
const px = (base) => CHAIN_MULT.map((m) => Math.round(base * m * 100) / 100);

const PRODUCTS = [
  { id: 'milk_tnuva_3', name: 'חלב 3% תנובה 1ל', nameEn: 'Tnuva 3% Milk 1L', category: 'מוצרי חלב', categoryEn: 'Dairy', brand: 'תנובה', brandEn: 'Tnuva', prices: px(7.90) },
  { id: 'milk_yotvata_3', name: 'חלב 3% יטבתה 1ל', nameEn: 'Yotvata 3% Milk 1L', category: 'מוצרי חלב', categoryEn: 'Dairy', brand: 'יטבתה', brandEn: 'Yotvata', prices: px(8.50) },
  { id: 'milk_tara_3', name: 'חלב 3% טרה 1ל', nameEn: 'Tara 3% Milk 1L', category: 'מוצרי חלב', categoryEn: 'Dairy', brand: 'טרה', brandEn: 'Tara', prices: px(8.20) },
  { id: 'cream_tnuva', name: 'שמנת מתוקה 38% 250מ"ל', nameEn: 'Cream 38% 250ml', category: 'מוצרי חלב', categoryEn: 'Dairy', brand: 'תנובה', brandEn: 'Tnuva', prices: px(9.90) },
  { id: 'yogurt_tnuva', name: 'יוגורט טבעי 200ג', nameEn: 'Plain Yogurt 200g', category: 'מוצרי חלב', categoryEn: 'Dairy', brand: 'תנובה', brandEn: 'Tnuva', prices: px(5.90) },
  { id: 'cottage_tnuva', name: 'קוטג׳ 5% תנובה 250ג', nameEn: 'Cottage 5% Tnuva 250g', category: 'מוצרי חלב', categoryEn: 'Dairy', brand: 'תנובה', brandEn: 'Tnuva', prices: px(8.20) },
  { id: 'cottage_tara', name: 'קוטג׳ 5% טרה 250ג', nameEn: 'Cottage 5% Tara 250g', category: 'מוצרי חלב', categoryEn: 'Dairy', brand: 'טרה', brandEn: 'Tara', prices: px(7.80) },
  { id: 'eggs', name: 'ביצים L (12)', nameEn: 'Large Eggs (12)', category: 'מוצרי חלב', categoryEn: 'Dairy', brand: '—', brandEn: '—', prices: px(21.90) },
  { id: 'bread_angel', name: 'לחם פרוס אנג׳ל', nameEn: 'Angel Sliced Bread', category: 'לחם ומאפים', categoryEn: 'Bread', brand: 'אנג׳ל', brandEn: 'Angel', prices: px(7.90) },
  { id: 'bread_berman', name: 'לחם פרוס ברמן', nameEn: 'Berman Sliced Bread', category: 'לחם ומאפים', categoryEn: 'Bread', brand: 'ברמן', brandEn: 'Berman', prices: px(8.50) },
  { id: 'pita_berman', name: 'פיתות ברמן (5)', nameEn: 'Berman Pita (5)', category: 'לחם ומאפים', categoryEn: 'Bread', brand: 'ברמן', brandEn: 'Berman', prices: px(6.20) },
  { id: 'rice_sugat', name: 'אורז סוגת 1ק"ג', nameEn: 'Sugat Rice 1kg', category: 'מזווה', categoryEn: 'Pantry', brand: 'סוגת', brandEn: 'Sugat', prices: px(11.90) },
  { id: 'rice_osem', name: 'אורז אסם 1ק"ג', nameEn: 'Osem Rice 1kg', category: 'מזווה', categoryEn: 'Pantry', brand: 'אסם', brandEn: 'Osem', prices: px(12.90) },
  { id: 'pasta_barilla', name: 'פסטה ברילה 500ג', nameEn: 'Barilla Pasta 500g', category: 'מזווה', categoryEn: 'Pantry', brand: 'ברילה', brandEn: 'Barilla', prices: px(7.50) },
  { id: 'pasta_osem', name: 'פסטה אסם 500ג', nameEn: 'Osem Pasta 500g', category: 'מזווה', categoryEn: 'Pantry', brand: 'אסם', brandEn: 'Osem', prices: px(5.90) },
  { id: 'olive_oil', name: 'שמן זית 750מ"ל', nameEn: 'Olive Oil 750ml', category: 'מזווה', categoryEn: 'Pantry', brand: 'יד מרדכי', brandEn: 'Yad Mordechai', prices: px(36.90) },
  { id: 'sugar', name: 'סוכר 1ק"ג', nameEn: 'Sugar 1kg', category: 'מזווה', categoryEn: 'Pantry', brand: 'סוגת', brandEn: 'Sugat', prices: px(6.20) },
  { id: 'tuna', name: 'טונה סטארקיסט (5)', nameEn: 'StarKist Tuna (5)', category: 'מזווה', categoryEn: 'Pantry', brand: 'סטארקיסט', brandEn: 'StarKist', prices: px(28.90) },
  { id: 'coke', name: 'קוקה קולה 1.5ל', nameEn: 'Coca Cola 1.5L', category: 'משקאות', categoryEn: 'Beverages', brand: 'קוקה קולה', brandEn: 'Coca Cola', prices: px(8.90) },
  { id: 'water_6pk', name: 'מים מינרליים 6X1.5ל', nameEn: 'Water 6x1.5L', category: 'משקאות', categoryEn: 'Beverages', brand: 'מי עדן', brandEn: 'Mey Eden', prices: px(22.90) },
  { id: 'oj_prigat', name: 'מיץ תפוזים פריגת 1.5ל', nameEn: 'Prigat OJ 1.5L', category: 'משקאות', categoryEn: 'Beverages', brand: 'פריגת', brandEn: 'Prigat', prices: px(13.90) },
  { id: 'beer_goldstar', name: 'בירה גולדסטאר (6)', nameEn: 'Goldstar Beer (6)', category: 'משקאות', categoryEn: 'Beverages', brand: 'גולדסטאר', brandEn: 'Goldstar', prices: px(42.90) },
  { id: 'coffee_nescafe', name: 'קפה נמס נסקפה 200ג', nameEn: 'Nescafé 200g', category: 'משקאות', categoryEn: 'Beverages', brand: 'נסקפה', brandEn: 'Nescafé', prices: px(36.90) },
  { id: 'bamba', name: 'במבה אסם 80ג', nameEn: 'Bamba 80g', category: 'חטיפים', categoryEn: 'Snacks', brand: 'אסם', brandEn: 'Osem', prices: px(4.90) },
  { id: 'bissli', name: 'ביסלי גריל 70ג', nameEn: 'Bissli Grill 70g', category: 'חטיפים', categoryEn: 'Snacks', brand: 'אסם', brandEn: 'Osem', prices: px(4.50) },
  { id: 'choco_para', name: 'שוקולד פרה עלית', nameEn: 'Para Chocolate', category: 'חטיפים', categoryEn: 'Snacks', brand: 'עלית', brandEn: 'Elite', prices: px(9.90) },
  { id: 'tomato', name: 'עגבניות 1ק"ג', nameEn: 'Tomatoes 1kg', category: 'פירות וירקות', categoryEn: 'Produce', brand: '—', brandEn: '—', prices: px(7.90) },
  { id: 'cucumber', name: 'מלפפונים 1ק"ג', nameEn: 'Cucumbers 1kg', category: 'פירות וירקות', categoryEn: 'Produce', brand: '—', brandEn: '—', prices: px(6.50) },
  { id: 'onion', name: 'בצל 1ק"ג', nameEn: 'Onions 1kg', category: 'פירות וירקות', categoryEn: 'Produce', brand: '—', brandEn: '—', prices: px(4.90) },
  { id: 'potato', name: 'תפוחי אדמה 1ק"ג', nameEn: 'Potatoes 1kg', category: 'פירות וירקות', categoryEn: 'Produce', brand: '—', brandEn: '—', prices: px(5.90) },
  { id: 'banana', name: 'בננות 1ק"ג', nameEn: 'Bananas 1kg', category: 'פירות וירקות', categoryEn: 'Produce', brand: '—', brandEn: '—', prices: px(8.90) },
  { id: 'apple', name: 'תפוחים 1ק"ג', nameEn: 'Apples 1kg', category: 'פירות וירקות', categoryEn: 'Produce', brand: '—', brandEn: '—', prices: px(11.90) },
  { id: 'chicken_breast', name: 'חזה עוף 1ק"ג', nameEn: 'Chicken Breast 1kg', category: 'בשר ועוף', categoryEn: 'Meat', brand: 'עוף טוב', brandEn: 'Of Tov', prices: px(46.90) },
  { id: 'ground_beef', name: 'בקר טחון 1ק"ג', nameEn: 'Ground Beef 1kg', category: 'בשר ועוף', categoryEn: 'Meat', brand: 'תנא', brandEn: 'Tnaa', prices: px(64.90) },
  { id: 'salmon', name: 'סלמון 1ק"ג', nameEn: 'Salmon 1kg', category: 'בשר ועוף', categoryEn: 'Meat', brand: 'דגי בית הדייג', brandEn: 'Fisherman', prices: px(89.90) },
  { id: 'shampoo_hs', name: 'שמפו הד אנד שולדרס', nameEn: 'H&S Shampoo', category: 'טואלטיקה', categoryEn: 'Toiletries', brand: 'הד אנד שולדרס', brandEn: 'Head & Shoulders', prices: px(29.90) },
  { id: 'toothpaste_colgate', name: 'משחת שיניים קולגייט', nameEn: 'Colgate Toothpaste', category: 'טואלטיקה', categoryEn: 'Toiletries', brand: 'קולגייט', brandEn: 'Colgate', prices: px(15.90) },
  { id: 'tp_32', name: 'נייר טואלט 32 גלילים', nameEn: 'Toilet Paper 32', category: 'ניקיון', categoryEn: 'Cleaning', brand: 'מולט', brandEn: 'Molett', prices: px(48.90) },
  { id: 'laundry_ariel', name: 'אבקת כביסה אריאל 4ק"ג', nameEn: 'Ariel Powder 4kg', category: 'ניקיון', categoryEn: 'Cleaning', brand: 'אריאל', brandEn: 'Ariel', prices: px(74.90) },
];

const WEEKLY_DEALS = [
  { id: 'd1', product: 'במבה אסם', productEn: 'Bamba', oldPrice: 4.90, newPrice: 2.90, discount: 41, chain: 'רמי לוי', endsIn: 3 },
  { id: 'd2', product: 'חזה עוף טרי', productEn: 'Chicken breast', oldPrice: 46.90, newPrice: 32.90, discount: 30, chain: 'יוחננוף', endsIn: 2 },
  { id: 'd3', product: 'שמן זית 750מ"ל', productEn: 'Olive oil 750ml', oldPrice: 36.90, newPrice: 24.90, discount: 32, chain: 'שופרסל', endsIn: 5 },
  { id: 'd4', product: 'קוקה קולה 1.5ל', productEn: 'Coca Cola 1.5L', oldPrice: 8.90, newPrice: 5.90, discount: 33, chain: 'חצי חינם', endsIn: 4 },
];

const initialNotifications = [
  { id: 'n1', title: 'חיוב מתקרב', titleEn: 'Bill coming up', body: 'ביטוח רכב · 320 ₪ · ב-25 לחודש', bodyEn: 'Car insurance · 320 ₪ · on the 25th', time: 'לפני שעה', timeEn: '1h ago', read: false },
  { id: 'n2', title: 'מבצע על הסל שלך', titleEn: 'Deal on your basket', body: 'שמן זית ב-32% הנחה בשופרסל', bodyEn: 'Olive oil 32% off at Shufersal', time: 'היום', timeEn: 'Today', read: false },
  { id: 'n3', title: 'כל הכבוד! 🎯', titleEn: 'Nice work! 🎯', body: 'עברת 30% מהיעד לטיול ליפן', bodyEn: 'You passed 30% of your Japan goal', time: 'אתמול', timeEn: 'Yesterday', read: true },
];


// ═══════════════════════════════════════════════════════════════════════════
// SHARED UI PRIMITIVES — premium fintech building blocks
// ═══════════════════════════════════════════════════════════════════════════
function CategoryIcon({ iconName, color, size = 'md' }) {
  const Icon = ICON_MAP[iconName] || MoreHorizontal;
  const sizes = { sm: { box: 'w-8 h-8', icon: 14 }, md: { box: 'w-10 h-10', icon: 18 }, lg: { box: 'w-12 h-12', icon: 22 } };
  const s = sizes[size];
  return (
    <div className={`${s.box} rounded-xl flex items-center justify-center shrink-0`} style={{ background: `${color}22`, color }}>
      <Icon size={s.icon} strokeWidth={1.75} />
    </div>
  );
}

// Premium card primitive used everywhere
const Card = memo(function Card({ children, className = '', elevated = false, padding = 'md', style: customStyle, onClick, ...rest }) {
  const { palette } = useApp();
  const pad = padding === 'none' ? '' : padding === 'sm' ? 'p-3' : padding === 'lg' ? 'p-6' : 'p-4';
  return (
    <div onClick={onClick} className={`rounded-[20px] ${pad} ${className}`} style={{ background: palette.surface, border: `1px solid ${palette.borderSoft}`, boxShadow: elevated ? palette.shadowMd : palette.shadow, ...customStyle }} {...rest}>
      {children}
    </div>
  );
});

// Pill/Tag component
function Pill({ children, color, soft = true, icon: Icon, className = '' }) {
  const { palette } = useApp();
  const c = color || palette.emerald;
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-semibold ${className}`} style={{ background: soft ? `${c}22` : c, color: soft ? c : '#FFFFFF' }}>
      {Icon && <Icon size={10} strokeWidth={2.2} />}
      {children}
    </span>
  );
}

// Display number — for hero numbers
function DisplayNum({ value, currency = '₪', size = 'xl', className = '' }) {
  const { palette, displayFont } = useApp();
  const sizes = { md: { num: 28, cur: 14 }, lg: { num: 44, cur: 18 }, xl: { num: 56, cur: 22 } };
  const s = sizes[size];
  return (
    <span className={`inline-flex items-end gap-1 ${className}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
      <span style={{ fontFamily: displayFont, fontSize: s.num, fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.03em' }}>
        {typeof value === 'number' ? fmt(value) : value}
      </span>
      <span style={{ fontSize: s.cur, paddingBottom: 4, opacity: 0.7 }}>{currency}</span>
    </span>
  );
}

// Soft icon button (top bar etc)
function IconButton({ Icon, onClick, label, active = false }) {
  const { palette } = useApp();
  return (
    <button onClick={onClick} aria-label={label} className="w-9 h-9 flex items-center justify-center rounded-full transition active:scale-95" style={{ background: active ? palette.ink : palette.surface, color: active ? palette.bg : palette.inkSoft, boxShadow: palette.shadow }}>
      <Icon size={16} strokeWidth={2} />
    </button>
  );
}

// Skeleton loader
function Skeleton({ width = '100%', height = 16, className = '' }) {
  const { palette } = useApp();
  return <div className={`rounded-lg animate-pulse ${className}`} style={{ width, height, background: palette.borderSoft }} />;
}

// Empty state
function EmptyState({ Icon, title, description, action }) {
  const { palette } = useApp();
  return (
    <div className="text-center py-10 px-6">
      <div className="w-14 h-14 mx-auto mb-3 rounded-2xl flex items-center justify-center" style={{ background: palette.surfaceWarm, color: palette.muted }}>
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <p className="text-sm font-semibold mb-1" style={{ color: palette.ink }}>{title}</p>
      {description && <p className="text-xs mb-4" style={{ color: palette.muted }}>{description}</p>}
      {action}
    </div>
  );
}

// Segmented control
function Segmented({ options, value, onChange }) {
  const { palette } = useApp();
  return (
    <div className="flex gap-0.5 p-0.5 rounded-2xl overflow-x-auto" style={{ background: palette.surfaceWarm, scrollbarWidth: 'none' }}>
      {options.map((opt) => {
        const isActive = value === opt.value;
        return (
          <button key={opt.value} onClick={() => onChange(opt.value)} className="flex-1 min-w-fit px-3 py-1.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition flex items-center justify-center gap-1.5"
            style={{ background: isActive ? palette.surface : 'transparent', color: isActive ? palette.ink : palette.inkSoft, boxShadow: isActive ? palette.shadow : 'none' }}>
            {opt.icon && <opt.icon size={12} strokeWidth={isActive ? 2.2 : 1.75} />}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

// Section header
function SectionHeader({ title, action }) {
  const { palette } = useApp();
  return (
    <div className="flex items-center justify-between mb-3 px-1">
      <h2 className="text-sm font-bold tracking-tight" style={{ color: palette.ink }}>{title}</h2>
      {action}
    </div>
  );
}

// Page title (large)
function PageTitle({ title, subtitle, action }) {
  const { palette, displayFont } = useApp();
  return (
    <div className="flex items-end justify-between mb-5 relative" style={{ zIndex: 1 }}>
      <div>
        <h1 style={{ fontFamily: displayFont, fontSize: 28, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.1, color: palette.ink }}>{title}</h1>
        {subtitle && <p className="text-xs mt-1 font-medium" style={{ color: palette.muted }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// Primary button
function PrimaryButton({ children, onClick, disabled, icon: Icon, full = true, size = 'md' }) {
  const { palette } = useApp();
  const sizes = { sm: 'py-2 px-4 text-xs', md: 'py-3 px-5 text-sm', lg: 'py-3.5 px-6 text-base' };
  const darkText = palette.name === 'dark';
  return (
    <button onClick={onClick} disabled={disabled} className={`${sizes[size]} rounded-full font-bold flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-40 ${full ? 'w-full' : ''}`}
      style={{ background: palette.emerald, color: darkText ? '#052018' : '#FFFFFF', boxShadow: `0 8px 28px -8px ${palette.emeraldGlow}, 0 2px 8px -2px ${palette.emeraldGlow}` }}>
      {Icon && <Icon size={14} strokeWidth={2.2} />}
      {children}
    </button>
  );
}

function SecondaryButton({ children, onClick, disabled, icon: Icon, full = true, size = 'md' }) {
  const { palette } = useApp();
  const sizes = { sm: 'py-2 px-4 text-xs', md: 'py-3 px-5 text-sm', lg: 'py-3.5 px-6 text-base' };
  return (
    <button onClick={onClick} disabled={disabled} className={`${sizes[size]} rounded-full font-semibold flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-40 ${full ? 'w-full' : ''}`}
      style={{ background: palette.surface, color: palette.ink, border: `1px solid ${palette.border}`, boxShadow: palette.shadow }}>
      {Icon && <Icon size={14} strokeWidth={2} />}
      {children}
    </button>
  );
}

// Modal shell (premium)
function ModalShell({ title, subtitle, onClose, children, size = 'md' }) {
  const { palette, dir } = useApp();
  const widths = { sm: 'max-w-xs', md: 'max-w-sm', lg: 'max-w-md' };
  return (
    <div dir={dir} className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 animate-in fade-in" style={{ background: 'rgba(15, 45, 36, 0.5)', backdropFilter: 'blur(8px)' }} onClick={onClose}>
      <div className={`w-full ${widths[size]} rounded-3xl p-6 max-h-[88vh] overflow-y-auto`} style={{ background: palette.surface, boxShadow: palette.shadowXl }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <h3 className="text-lg font-bold tracking-tight" style={{ color: palette.ink }}>{title}</h3>
            {subtitle && <p className="text-xs mt-0.5" style={{ color: palette.muted }}>{subtitle}</p>}
          </div>
          <button onClick={onClose} className="w-7 h-7 -mt-1 -me-1 rounded-full flex items-center justify-center" style={{ background: palette.surfaceWarm, color: palette.inkSoft }}>
            <X size={14} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════════════════
// MAIN APP & PROVIDER
// ═══════════════════════════════════════════════════════════════════════════
export default function SaveIt() {
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('he');
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    const linkId = 'save-it-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.href = 'https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=Suez+One&display=swap';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
  }, []);

  const palette = PALETTES[theme];
  const t = useCallback((key) => I18N[lang][key] || key, [lang]);
  const dir = lang === 'he' ? 'rtl' : 'ltr';
  const fontFamily = lang === 'he' ? "'Heebo', system-ui, sans-serif" : "'Inter', system-ui, sans-serif";
  const displayFont = lang === 'he' ? "'Heebo', system-ui, sans-serif" : "'Space Grotesk', system-ui, sans-serif";

  const value = useMemo(() => ({ theme, setTheme, lang, setLang, palette, t, dir, fontFamily, displayFont, notifications, setNotifications }), [theme, lang, palette, t, dir, fontFamily, displayFont, notifications]);

  return (
    <AppContext.Provider value={value}>
      <SaveItInner />
    </AppContext.Provider>
  );
}

function SaveItInner() {
  const { palette, dir, fontFamily, lang } = useApp();
  const [authed, setAuthed] = useState(true);
  const [user, setUser] = useState({ name: 'דניאל לוי', email: 'daniel@example.com' });
  const [isPro, setIsPro] = useState(false);
  const [notifs, setNotifs] = useState(initialNotifications);
  const [notifOpen, setNotifOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [categories, setCategories] = useState(() => buildInitial(palette));
  const [transactions, setTransactions] = useState(() => buildInitialTransactions(buildInitial(palette)));
  const [monthlyIncome, setMonthlyIncome] = useState(MONTHLY_INCOME_DEFAULT);
  const [recurring, setRecurring] = useState(initialRecurring);
  const [incomes, setIncomes] = useState(initialIncomes);
  const [goals, setGoals] = useState(initialGoals);

  useEffect(() => {
    setCategories((prev) => {
      const presets = buildPresets(palette);
      const colorMap = {};
      Object.values(presets).forEach((p) => p.categories.forEach((c) => { colorMap[c.id] = c.color; }));
      return prev.map((c) => ({ ...c, color: colorMap[c.id] || c.color }));
    });
  }, [palette]);

  const applyPreset = (key) => {
    const presets = buildPresets(palette);
    const p = presets[key];
    const newCats = p.categories.map((c) => ({ ...c, subcategories: c.subs.map((s) => ({ id: s.id, nameKey: s.nameKey, budget: s.budget })) }));
    setCategories(newCats);
    setTransactions(buildInitialTransactions(newCats));
    setMonthlyIncome(p.incomeAmount);
  };

  const addTransaction = useCallback((data) => {
    const tx = { id: `t-${Date.now()}-${Math.random()}`, source: 'manual', recurringId: null, description: '', date: new Date().toISOString(), ...data };
    setTransactions((prev) => [tx, ...prev]);
    return tx;
  }, []);
  const deleteTransaction = useCallback((id) => setTransactions((prev) => prev.filter((tx) => tx.id !== id)), []);

  const toggleRecurringPaid = useCallback((rid) => {
    setRecurring((prevR) => {
      const r = prevR.find((x) => x.id === rid);
      if (!r) return prevR;
      if (r.status === 'paid') {
        setTransactions((prev) => prev.filter((tx) => tx.recurringId !== rid));
        return prevR.map((x) => x.id === rid ? { ...x, status: 'pending' } : x);
      } else {
        const tx = { id: `t-${Date.now()}-${Math.random()}`, subcategoryId: r.subcategoryId, categoryId: r.categoryId, amount: r.amount, description: r.name, date: new Date().toISOString(), source: 'recurring', recurringId: r.id };
        setTransactions((prev) => [tx, ...prev]);
        return prevR.map((x) => x.id === rid ? { ...x, status: 'paid' } : x);
      }
    });
  }, []);

  const dataLayer = {
    categories, setCategories,
    transactions, setTransactions, addTransaction, deleteTransaction,
    monthlyIncome, setMonthlyIncome,
    recurring, setRecurring, toggleRecurringPaid,
    incomes, setIncomes,
    goals, setGoals,
    applyPreset,
  };

  const unread = notifs.some((n) => !n.read);

  return (
    <div dir={dir} className="min-h-screen w-full flex justify-center transition-colors duration-300" style={{ background: palette.bgGrad, fontFamily, color: palette.ink }}>
      <div className="w-full max-w-md relative" style={{ minHeight: '100vh' }}>
        {!authed ? (
          <AuthScreen onSignIn={() => setAuthed(true)} />
        ) : (
          <>
            <AppHeader onMenuClick={() => setDrawerOpen(true)} onBellClick={() => setNotifOpen(true)} unread={unread} />
            <main className="px-5 pb-32 pt-2">
              {activeTab === 'dashboard' && <DashboardScreen {...dataLayer} onNavigate={setActiveTab} userName={user.name} />}
              {activeTab === 'money' && <MoneyScreen {...dataLayer} />}
              {activeTab === 'shopping' && <ShoppingScreen />}
              {activeTab === 'plan' && <PlanScreen {...dataLayer} />}
              {activeTab === 'more' && <MoreScreen {...dataLayer} onNavigate={setActiveTab} onOpenSettings={() => setDrawerOpen(true)} />}
            </main>
            <BottomTabBar active={activeTab} onChange={setActiveTab} />
            {drawerOpen && (
              <SideDrawer
                onClose={() => setDrawerOpen(false)}
                onSignOut={() => { setDrawerOpen(false); setAuthed(false); }}
                user={user} setUser={setUser}
                isPro={isPro} setIsPro={setIsPro}
              />
            )}
            {notifOpen && <NotificationsPanel notifs={notifs} setNotifs={setNotifs} onClose={() => setNotifOpen(false)} />}
          </>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// APP HEADER (top bar)
// ═══════════════════════════════════════════════════════════════════════════
function AppHeader({ onMenuClick, onBellClick, unread }) {
  const { palette, t } = useApp();
  return (
    <header className="sticky top-0 z-30 px-5 pt-6 pb-3" style={{ background: palette.tabBarBg, backdropFilter: palette.tabBarBlur }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center relative overflow-hidden" style={{ background: palette.heroGrad, boxShadow: palette.shadowMd }}>
            <div style={{ position: 'absolute', top: 0, left: 4, right: 4, height: 1, background: palette.goldLine }} />
            <Sprout size={17} strokeWidth={2} color={palette.goldLight} />
          </div>
          <div>
            <p style={{ fontFamily: "'Suez One', serif", fontSize: 17, lineHeight: 1, color: palette.ink, letterSpacing: '0.01em' }}>Save It</p>
            <p className="text-[11px] mt-0.5 font-medium" style={{ color: palette.muted }}>{t('month')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative">
            <IconButton Icon={Bell} onClick={onBellClick} label="notifications" />
            {unread && <span aria-hidden style={{ position: 'absolute', top: 6, insetInlineEnd: 7, width: 8, height: 8, borderRadius: 99, background: palette.coral, border: `2px solid ${palette.surface}` }} />}
          </span>
          <IconButton Icon={Menu} onClick={onMenuClick} label="menu" />
        </div>
      </div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// BOTTOM TAB BAR (5 tabs)
// ═══════════════════════════════════════════════════════════════════════════
function BottomTabBar({ active, onChange }) {
  const { palette, t } = useApp();
  const tabs = [
    { id: 'dashboard', label: t('dashboard'), Icon: HomeIcon },
    { id: 'money', label: t('money'), Icon: Wallet },
    { id: 'shopping', label: t('shopping'), Icon: ShoppingCart },
    { id: 'plan', label: t('plan'), Icon: Sparkles },
    { id: 'more', label: t('more'), Icon: BarChart3 },
  ];
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] max-w-[400px]">
      <div className="flex items-center rounded-[28px] px-2 py-2" style={{ background: palette.tabBarBg, backdropFilter: palette.tabBarBlur, border: `1px solid ${palette.border}`, boxShadow: palette.shadowLg }}>
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button key={tab.id} onClick={() => onChange(tab.id)} className="flex-1 flex flex-col items-center gap-0.5 py-1.5 rounded-3xl transition active:scale-95"
              aria-label={tab.label} aria-current={isActive ? 'page' : undefined}
              style={{ background: isActive ? palette.mint : 'transparent' }}>
              <tab.Icon size={18} strokeWidth={isActive ? 2.2 : 1.75} style={{ color: isActive ? palette.emerald : palette.muted, filter: isActive ? `drop-shadow(0 0 8px ${palette.emeraldGlow})` : 'none' }} />
              <span className="text-[9.5px] font-bold tracking-tight" style={{ color: isActive ? palette.emerald : palette.muted }}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}


// ═══════════════════════════════════════════════════════════════════════════
// AURORA — ambient luminous mesh behind the dashboard. The 2026 signature.
// ═══════════════════════════════════════════════════════════════════════════
function Aurora() {
  const { palette } = useApp();
  const dim = palette.name === 'dark' ? 1 : 0.45;
  return (
    <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 460, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      <div style={{ position: 'absolute', top: -120, insetInlineStart: -60, width: 340, height: 340, borderRadius: '50%', background: palette.emerald, opacity: 0.16 * dim, filter: 'blur(90px)' }} />
      <div style={{ position: 'absolute', top: -60, insetInlineEnd: -80, width: 300, height: 300, borderRadius: '50%', background: palette.gold, opacity: 0.12 * dim, filter: 'blur(90px)' }} />
      <div style={{ position: 'absolute', top: 140, insetInlineStart: '30%', width: 260, height: 260, borderRadius: '50%', background: palette.teal, opacity: 0.08 * dim, filter: 'blur(100px)' }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// GROWTH RINGS — the signature element. Two rings: time elapsed
// vs budget used. Gold behind the pace ring = you're winning the month.
// ═══════════════════════════════════════════════════════════════════════════
function GrowthRings({ spendPct, timePct, size = 104 }) {
  const { palette } = useApp();
  const c = size / 2;
  const rOuter = c - 5;
  const rInner = c - 16;
  const circ = (r) => 2 * Math.PI * r;
  const arc = (r, pct) => `${(circ(r) * Math.min(100, Math.max(0, pct))) / 100} ${circ(r)}`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }} aria-hidden>
      <defs>
        <linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.goldLight} />
          <stop offset="100%" stopColor={palette.gold} />
        </linearGradient>
        <linearGradient id="ringMint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.emeraldLight} />
          <stop offset="100%" stopColor={palette.emerald} />
        </linearGradient>
      </defs>
      <circle cx={c} cy={c} r={rOuter} fill="none" stroke={palette.border} strokeWidth="3.5" />
      <circle cx={c} cy={c} r={rOuter} fill="none" stroke="url(#ringMint)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={arc(rOuter, timePct)} style={{ filter: `drop-shadow(0 0 6px ${palette.emeraldGlow})` }} />
      <circle cx={c} cy={c} r={rInner} fill="none" stroke={palette.border} strokeWidth="7" opacity="0.6" />
      <circle cx={c} cy={c} r={rInner} fill="none" stroke="url(#ringGold)" strokeWidth="7" strokeLinecap="round" strokeDasharray={arc(rInner, spendPct)} />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// DASHBOARD SCREEN — instant-answer overview
// ═══════════════════════════════════════════════════════════════════════════
function DashboardScreen({ categories, transactions, monthlyIncome, recurring, goals, addTransaction, onNavigate, userName }) {
  const { palette, t, lang, displayFont } = useApp();
  const [period, setPeriod] = useState('month');
  const firstName = (userName || '').split(' ')[0];

  // Compute spending breakdowns
  const stats = useMemo(() => {
    const now = new Date();
    const today0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const weekStart = today0 - (now.getDay() * 86400000);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

    let spentToday = 0, spentWeek = 0, spentMonth = 0;
    transactions.forEach((tx) => {
      const d = new Date(tx.date).getTime();
      if (d >= monthStart) spentMonth += tx.amount;
      if (d >= weekStart) spentWeek += tx.amount;
      if (d >= today0) spentToday += tx.amount;
    });

    const totalBudget = categories.reduce((a, c) => a + c.monthlyBudget, 0);
    const savingCat = categories.find((c) => c.isSaving);
    const monthlySaving = savingCat ? savingCat.subcategories.reduce((a, s) => {
      const subSpent = transactions.filter((tx) => tx.subcategoryId === s.id).reduce((b, tx) => b + tx.amount, 0);
      return a + subSpent;
    }, 0) : 0;
    const available = monthlyIncome - spentMonth;
    const savingsRate = Math.round((monthlySaving / monthlyIncome) * 100);

    // Forecast: are we ahead/behind?
    const dayOfMonth = now.getDate();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const expectedSpentByNow = (totalBudget * dayOfMonth) / daysInMonth;
    const aheadAmount = expectedSpentByNow - spentMonth;
    const status = aheadAmount > 0 ? 'ahead' : 'behind';

    return { spentToday, spentWeek, spentMonth, available, monthlySaving, savingsRate, status, aheadAmount: Math.abs(aheadAmount), daysInMonth, dayOfMonth, totalBudget };
  }, [transactions, categories, monthlyIncome]);

  // Top categories for pie/bar
  const topCategories = useMemo(() => {
    return categories.map((cat) => {
      const spent = cat.subcategories.reduce((sum, sub) => sum + transactions.filter((tx) => tx.subcategoryId === sub.id).reduce((s, tx) => s + tx.amount, 0), 0);
      return { id: cat.id, name: tn(cat.nameKey, lang), color: cat.color, spent, budget: cat.monthlyBudget, iconName: cat.iconName };
    }).filter((c) => c.spent > 0).sort((a, b) => b.spent - a.spent).slice(0, 4);
  }, [categories, transactions, lang]);

  // Upcoming bills (pending + next upcoming)
  const upcomingBills = useMemo(() => {
    return [...recurring].filter((r) => r.status !== 'paid').sort((a, b) => a.dayOfMonth - b.dayOfMonth).slice(0, 3);
  }, [recurring]);

  // Recent activity
  const recentTxns = useMemo(() => {
    return [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
  }, [transactions]);

  // Top goals for quick view
  const activeGoals = useMemo(() => goals.slice(0, 2), [goals]);

  return (
    <>
      <PageTitle title={`${t('hello')}, ${firstName}`} subtitle={t('month')} />

      {/* === Hero — cardless, floating on the aurora === */}
      <Aurora />
      <section className="relative mb-5" style={{ zIndex: 1 }}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] uppercase tracking-wider font-bold" style={{ color: palette.muted, letterSpacing: '0.16em' }}>{t('balance')}</span>
          <span className="text-[10px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1" style={{ background: palette.mint, color: palette.emerald, border: `1px solid ${palette.emerald}33` }}>
            <Sparkles size={9} /> {stats.savingsRate}% {t('savedPct')}
          </span>
        </div>

        <div className="flex items-center gap-5 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-end gap-2">
              <span style={{
                fontFamily: displayFont, fontSize: 68, fontWeight: 800, lineHeight: 0.92,
                letterSpacing: '-0.035em', fontVariantNumeric: 'tabular-nums',
                backgroundImage: `linear-gradient(135deg, ${palette.ink} 30%, ${palette.emerald} 110%)`,
                WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                filter: `drop-shadow(0 0 22px ${palette.emeraldGlow})`,
              }}>
                {fmt(stats.available)}
              </span>
              <span className="text-2xl pb-1.5 font-medium" style={{ color: palette.inkMid }}>₪</span>
            </div>
            <div className="flex items-center gap-2 mt-3">
              {stats.status === 'ahead' ? <CheckCircle2 size={13} style={{ color: palette.emerald }} /> : <AlertTriangle size={13} style={{ color: palette.coral }} />}
              <span className="text-xs font-semibold" style={{ color: palette.inkSoft }}>
                {stats.status === 'ahead' ? t('ahead') : t('behind')}
              </span>
              <span className="text-xs font-bold" style={{ color: stats.status === 'ahead' ? palette.emerald : palette.coral, fontVariantNumeric: 'tabular-nums' }}>
                {stats.status === 'ahead' ? '+' : '−'}{toNIS(stats.aheadAmount).toLocaleString()} ₪
              </span>
            </div>
          </div>

          <div className="relative shrink-0">
            <GrowthRings spendPct={(stats.spentMonth / Math.max(1, stats.totalBudget)) * 100} timePct={(stats.dayOfMonth / stats.daysInMonth) * 100} size={104} />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sprout size={20} strokeWidth={1.8} style={{ color: palette.gold }} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-2">
          <Card padding="sm">
            <p className="text-[10px] mb-1 font-medium" style={{ color: palette.muted }}>{t('spentToday')}</p>
            <p className="text-sm font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(stats.spentToday)} ₪</p>
          </Card>
          <Card padding="sm">
            <p className="text-[10px] mb-1 font-medium" style={{ color: palette.muted }}>{t('spentWeek')}</p>
            <p className="text-sm font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(stats.spentWeek)} ₪</p>
          </Card>
          <Card padding="sm" style={{ borderColor: `${palette.gold}44` }}>
            <p className="text-[10px] mb-1 font-medium" style={{ color: palette.muted }}>{t('saved')}</p>
            <p className="text-sm font-bold" style={{ color: palette.gold, fontVariantNumeric: 'tabular-nums' }}>{fmt(stats.monthlySaving)} ₪</p>
          </Card>
        </div>

        <div className="flex items-center justify-center gap-4">
          <span className="flex items-center gap-1.5 text-[10px]" style={{ color: palette.muted }}>
            <span style={{ width: 7, height: 7, borderRadius: 99, background: palette.emerald, display: 'inline-block' }} /> {t('ringTime')}
          </span>
          <span className="flex items-center gap-1.5 text-[10px]" style={{ color: palette.muted }}>
            <span style={{ width: 7, height: 7, borderRadius: 99, background: palette.gold, display: 'inline-block' }} /> {t('ringSpend')}
          </span>
        </div>
      </section>

      {/* === Quick AI insight === */}
      <DashboardAIInsight stats={stats} categories={categories} />

      {/* === Upcoming bills === */}
      {upcomingBills.length > 0 && (
        <section className="mb-5">
          <SectionHeader title={t('upcomingBills')} action={
            <button onClick={() => onNavigate('money')} className="text-xs font-semibold flex items-center gap-1" style={{ color: palette.emerald }}>
              {t('viewAll')} <ChevronRight size={12} />
            </button>
          } />
          <div className="space-y-2">
            {upcomingBills.map((r) => (
              <Card key={r.id} className="flex items-center gap-3">
                <CategoryIcon iconName={r.iconName || 'bills'} color={palette.plum} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: palette.ink }}>{lang === 'he' ? r.name : (r.nameEn || r.name)}</p>
                  <p className="text-[11px]" style={{ color: palette.muted }}>{t('recurringDayOf')}-{r.dayOfMonth}</p>
                </div>
                <span className="text-sm font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(r.amount)} ₪</span>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* === Top categories spending === */}
      {topCategories.length > 0 && (
        <section className="mb-5">
          <SectionHeader title={t('thisMonth')} action={
            <button onClick={() => onNavigate('money')} className="text-xs font-semibold flex items-center gap-1" style={{ color: palette.emerald }}>
              {t('viewAll')} <ChevronRight size={12} />
            </button>
          } />
          <Card padding="md">
            <div className="space-y-3">
              {topCategories.map((c) => {
                const pct = Math.min(100, (c.spent / c.budget) * 100);
                return (
                  <div key={c.id} className="flex items-center gap-3">
                    <CategoryIcon iconName={c.iconName} color={c.color} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between mb-1">
                        <span className="text-xs font-semibold" style={{ color: palette.ink }}>{c.name}</span>
                        <span className="text-[11px]" style={{ color: palette.muted, fontVariantNumeric: 'tabular-nums' }}>{fmt(c.spent)} / {fmt(c.budget)}</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: palette.borderSoft }}>
                        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${c.color} 0%, ${c.color}CC 100%)` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </section>
      )}

      {/* === Goals quick view === */}
      {activeGoals.length > 0 && (
        <section className="mb-5">
          <SectionHeader title={t('savingsGoals')} action={
            <button onClick={() => onNavigate('plan')} className="text-xs font-semibold flex items-center gap-1" style={{ color: palette.emerald }}>
              {t('viewAll')} <ChevronRight size={12} />
            </button>
          } />
          <div className="grid grid-cols-2 gap-2">
            {activeGoals.map((g) => {
              const pct = Math.min(100, (g.currentAmount / g.targetAmount) * 100);
              return (
                <Card key={g.id} padding="md" className="overflow-hidden">
                  <div className="flex items-center gap-2 mb-2">
                    <CategoryIcon iconName={g.iconName} color={g.color} size="sm" />
                    <span className="text-xs font-bold truncate" style={{ color: palette.ink }}>{lang === 'he' ? g.name : (g.nameEn || g.name)}</span>
                  </div>
                  <p className="text-base font-bold mb-1" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{Math.round(pct)}%</p>
                  <div className="h-1 rounded-full overflow-hidden mb-1" style={{ background: palette.borderSoft }}>
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: g.color }} />
                  </div>
                  <p className="text-[10px]" style={{ color: palette.muted, fontVariantNumeric: 'tabular-nums' }}>{fmt(g.currentAmount)} / {fmt(g.targetAmount)} ₪</p>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {/* === Recent activity === */}
      {recentTxns.length > 0 && (
        <section className="mb-5">
          <SectionHeader title={t('recentActivity')} action={
            <button onClick={() => onNavigate('money')} className="text-xs font-semibold flex items-center gap-1" style={{ color: palette.emerald }}>
              {t('viewAll')} <ChevronRight size={12} />
            </button>
          } />
          <Card padding="md">
            <div className="space-y-2.5">
              {recentTxns.map((tx) => {
                const cat = categories.find((c) => c.id === tx.categoryId);
                const sub = cat?.subcategories.find((s) => s.id === tx.subcategoryId);
                const d = new Date(tx.date);
                const today = new Date();
                const isToday = d.toDateString() === today.toDateString();
                const dateStr = isToday ? t('today') : `${d.getDate()}.${d.getMonth() + 1}`;
                return (
                  <div key={tx.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${cat?.color || palette.muted}1A`, color: cat?.color || palette.muted }}>
                      {tx.source === 'recurring' ? <Repeat size={12} /> : <ReceiptIcon size={12} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate" style={{ color: palette.ink }}>{tx.description || (sub ? tn(sub.nameKey, lang) : '—')}</p>
                      <p className="text-[10px]" style={{ color: palette.muted }}>{cat ? tn(cat.nameKey, lang) : '—'} · {dateStr}</p>
                    </div>
                    <span className="text-sm font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>−{fmt(tx.amount)} ₪</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </section>
      )}
    </>
  );
}

// AI insight for dashboard
function DashboardAIInsight({ stats, categories }) {
  const { palette, t } = useApp();
  const insight = useMemo(() => {
    if (stats.status === 'ahead') return { text: `אתה מקדים את היעד ב-${toNIS(stats.aheadAmount).toLocaleString()} ₪. אם תמשיך בקצב הזה, תסגור את החודש עם חיסכון נוסף.`, type: 'positive' };
    return { text: `הוצאת ${toNIS(stats.aheadAmount).toLocaleString()} ₪ מעל הקצב הצפוי. שווה לבדוק את הקטגוריות הגדולות.`, type: 'warning' };
  }, [stats]);

  return (
    <Card className="mb-3 relative overflow-hidden" padding="md" style={{
      background: `linear-gradient(${palette.aiCard}, ${palette.aiCard}) padding-box, linear-gradient(135deg, ${palette.emerald}66, ${palette.gold}55) border-box`,
      border: '1px solid transparent',
      color: palette.aiText,
      boxShadow: palette.shadowMd,
    }}>
      <div className="flex items-start gap-3 relative">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${palette.emerald}1F`, color: palette.emerald, boxShadow: `0 0 16px ${palette.emeraldGlow}` }}>
          <Sparkles size={14} strokeWidth={2} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] uppercase tracking-wider font-bold mb-1" style={{ color: palette.emerald, letterSpacing: '0.14em' }}>{t('aiInsight')}</p>
          <p className="text-xs leading-relaxed" style={{ color: palette.aiText }}>{insight.text}</p>
        </div>
      </div>
    </Card>
  );
}


// ═══════════════════════════════════════════════════════════════════════════
// MONEY SCREEN — Expenses / Income / Bills / Budgets / Goals
// ═══════════════════════════════════════════════════════════════════════════
function MoneyScreen(props) {
  const { palette, t } = useApp();
  const [segment, setSegment] = useState('expenses');

  const segments = [
    { value: 'expenses', label: t('expenses'), icon: ReceiptIcon },
    { value: 'incomes', label: t('incomes'), icon: Banknote },
    { value: 'bills', label: t('bills'), icon: Repeat },
    { value: 'budgets', label: t('budgets'), icon: Target },
    { value: 'goals', label: t('goals'), icon: Flame },
  ];

  return (
    <>
      <PageTitle title={t('money')} />
      <div className="mb-4 -mx-1">
        <Segmented options={segments} value={segment} onChange={setSegment} />
      </div>

      {segment === 'expenses' && <ExpensesView {...props} />}
      {segment === 'incomes' && <IncomesView {...props} />}
      {segment === 'bills' && <BillsView {...props} />}
      {segment === 'budgets' && <BudgetsView {...props} />}
      {segment === 'goals' && <GoalsView {...props} />}
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPENSES VIEW
// ═══════════════════════════════════════════════════════════════════════════
function ExpensesView({ categories, setCategories, transactions, addTransaction, deleteTransaction, applyPreset }) {
  const { palette, t, lang, dir } = useApp();
  const [expandedId, setExpandedId] = useState(null);
  const [addCatOpen, setAddCatOpen] = useState(false);
  const [logExpenseFor, setLogExpenseFor] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [presetOpen, setPresetOpen] = useState(false);
  const [transactionsFor, setTransactionsFor] = useState(null);

  const spentBySub = useMemo(() => {
    const map = {};
    transactions.forEach((tx) => { map[tx.subcategoryId] = (map[tx.subcategoryId] || 0) + tx.amount; });
    return map;
  }, [transactions]);
  const subSpent = (subId) => spentBySub[subId] || 0;
  const catSpent = (cat) => cat.subcategories.reduce((a, s) => a + subSpent(s.id), 0);

  const handleAddCategory = (cat) => { setCategories([...categories, { ...cat, subcategories: [] }]); setAddCatOpen(false); };
  const handleDeleteCategory = (id) => {
    setCategories(categories.filter((c) => c.id !== id));
    setDeleteConfirm(null);
    if (expandedId === id) setExpandedId(null);
  };

  return (
    <>
      <div className="flex justify-end gap-2 mb-3">
        <SecondaryButton size="sm" full={false} icon={RefreshCw} onClick={() => setPresetOpen(true)}>{t('template')}</SecondaryButton>
        <PrimaryButton size="sm" full={false} icon={Plus} onClick={() => setAddCatOpen(true)}>{t('add')}</PrimaryButton>
      </div>

      <div className="space-y-2.5">
        {categories.map((cat) => {
          const spent = catSpent(cat);
          const pct = Math.min(100, (spent / cat.monthlyBudget) * 100);
          const isOpen = expandedId === cat.id;
          return (
            <Card key={cat.id} padding="none" elevated={isOpen}>
              <button onClick={() => setExpandedId(isOpen ? null : cat.id)} className="w-full p-4 text-start">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-3">
                    <CategoryIcon iconName={cat.iconName} color={cat.color} />
                    <span className="text-sm font-bold" style={{ color: palette.ink }}>{tn(cat.nameKey, lang)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium" style={{ color: palette.inkSoft, fontVariantNumeric: 'tabular-nums' }}>{fmt(spent)} / {fmt(cat.monthlyBudget)}</span>
                    <ChevronDown size={16} style={{ color: palette.muted, transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
                  </div>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: palette.borderSoft }}>
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${cat.color} 0%, ${cat.color}DD 100%)` }} />
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1" style={{ borderTop: `1px dashed ${palette.divider}` }}>
                  <div className="pt-3 space-y-2">
                    {cat.subcategories.map((sub) => {
                      const sSpent = subSpent(sub.id);
                      const subPct = Math.min(100, (sSpent / sub.budget) * 100);
                      return (
                        <button key={sub.id} onClick={() => setTransactionsFor({ categoryId: cat.id, subcategoryId: sub.id })} className="flex items-center gap-3 py-1 w-full text-start rounded-lg px-1">
                          <div className="w-1 self-stretch rounded-full" style={{ background: cat.color, opacity: 0.4 }} />
                          <div className="flex-1">
                            <div className="flex items-baseline justify-between mb-1">
                              <span className="text-xs font-semibold flex items-center gap-1" style={{ color: palette.inkSoft }}>
                                {tn(sub.nameKey, lang)}
                                <ArrowRight size={9} style={{ color: palette.muted, transform: dir === 'rtl' ? 'rotate(180deg)' : 'none' }} />
                              </span>
                              <span className="text-[11px]" style={{ color: palette.muted, fontVariantNumeric: 'tabular-nums' }}>{fmt(sSpent)} / {fmt(sub.budget)}</span>
                            </div>
                            <div className="h-1 rounded-full overflow-hidden" style={{ background: palette.borderSoft }}>
                              <div className="h-full rounded-full" style={{ width: `${subPct}%`, background: cat.color, opacity: 0.7 }} />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: `1px dashed ${palette.divider}` }}>
                    <button onClick={() => setDeleteConfirm(cat)} className="text-xs flex items-center gap-1 px-2 py-1.5 rounded-lg font-medium" style={{ color: palette.coral }}>
                      <Trash2 size={12} /> {t('deleteCategory')}
                    </button>
                    <button onClick={() => setLogExpenseFor({ categoryId: cat.id })} className="text-xs flex items-center gap-1 px-3 py-1.5 rounded-full font-semibold" style={{ background: palette.ink, color: palette.bg }}>
                      <Plus size={12} /> {t('logExpense')}
                    </button>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {addCatOpen && <AddCategoryModal onClose={() => setAddCatOpen(false)} onAdd={handleAddCategory} />}
      {logExpenseFor && <LogExpenseModal category={categories.find((c) => c.id === logExpenseFor.categoryId)} preselectedSubId={logExpenseFor.subcategoryId} onClose={() => setLogExpenseFor(null)} onLog={({ amount, subcategoryId, description, date }) => { addTransaction({ categoryId: logExpenseFor.categoryId, subcategoryId, amount, description, date }); setLogExpenseFor(null); }} />}
      {deleteConfirm && <DeleteConfirmModal category={deleteConfirm} onClose={() => setDeleteConfirm(null)} onConfirm={() => handleDeleteCategory(deleteConfirm.id)} />}
      {presetOpen && <PresetModal onClose={() => setPresetOpen(false)} onApply={(key) => { applyPreset(key); setPresetOpen(false); }} />}
      {transactionsFor && (
        <TransactionsModal
          category={categories.find((c) => c.id === transactionsFor.categoryId)}
          subcategory={categories.find((c) => c.id === transactionsFor.categoryId)?.subcategories.find((s) => s.id === transactionsFor.subcategoryId)}
          transactions={transactions.filter((tx) => tx.subcategoryId === transactionsFor.subcategoryId)}
          spent={subSpent(transactionsFor.subcategoryId)}
          onAdd={(amount, description, date) => addTransaction({ categoryId: transactionsFor.categoryId, subcategoryId: transactionsFor.subcategoryId, amount, description, date })}
          onDelete={deleteTransaction}
          onClose={() => setTransactionsFor(null)}
        />
      )}
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// INCOMES VIEW
// ═══════════════════════════════════════════════════════════════════════════
function IncomesView({ incomes, setIncomes, monthlyIncome, setMonthlyIncome }) {
  const { palette, t, lang } = useApp();
  const [addOpen, setAddOpen] = useState(false);
  const [editIncomeOpen, setEditIncomeOpen] = useState(false);

  const total = incomes.reduce((a, i) => a + i.amount, 0);

  const sourceIcons = { salary: Briefcase, freelance: Sprout, dividends: TrendingUp, other: MoreHorizontal };

  return (
    <>
      <Card className="mb-4 relative overflow-hidden" padding="lg" style={{ background: palette.heroGrad, color: '#FFFFFF', boxShadow: palette.shadowMd }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: palette.goldLine }} />
        <button onClick={() => setEditIncomeOpen(true)} aria-label={t('editIncome')} className="absolute top-4 end-4 w-8 h-8 rounded-full flex items-center justify-center transition active:scale-95" style={{ background: 'rgba(255,255,255,0.14)', color: '#FFFFFF', backdropFilter: 'blur(8px)' }}>
          <Pencil size={13} strokeWidth={2} />
        </button>
        <div className="relative">
          <p className="text-[11px] uppercase tracking-wider font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.7)', letterSpacing: '0.14em' }}>{t('monthlyIncome')}</p>
          <div className="flex items-baseline gap-1 mb-1">
            <DisplayNum value={total} className="!text-white" />
          </div>
          <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.7)' }}>{incomes.length} {t('incomeSources')}</p>
        </div>
      </Card>

      <div className="flex justify-end mb-3">
        <PrimaryButton size="sm" full={false} icon={Plus} onClick={() => setAddOpen(true)}>{t('addIncome')}</PrimaryButton>
      </div>

      <div className="space-y-2 mb-4">
        {incomes.map((inc) => {
          const Icon = sourceIcons[inc.source] || MoreHorizontal;
          return (
            <Card key={inc.id} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${palette.emerald}1F`, color: palette.emerald }}>
                <Icon size={18} strokeWidth={1.75} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate" style={{ color: palette.ink }}>{lang === 'he' ? inc.name : (inc.nameEn || inc.name)}</p>
                <p className="text-[11px]" style={{ color: palette.muted }}>{t(inc.source)} · {t('recurringDayOf')}-{inc.dayOfMonth}</p>
              </div>
              <div className="text-end">
                <p className="text-sm font-bold" style={{ color: palette.emerald, fontVariantNumeric: 'tabular-nums' }}>+{fmt(inc.amount)} ₪</p>
              </div>
              <button onClick={() => setIncomes(incomes.filter((i) => i.id !== inc.id))} className="p-1" style={{ color: palette.muted }}>
                <Trash2 size={14} />
              </button>
            </Card>
          );
        })}
      </div>

      {addOpen && <AddIncomeModal onClose={() => setAddOpen(false)} onAdd={(item) => { setIncomes([...incomes, { ...item, id: `inc-${Date.now()}`, recurring: true }]); setAddOpen(false); }} />}
      {editIncomeOpen && <EditIncomeModal current={monthlyIncome} onClose={() => setEditIncomeOpen(false)} onSave={(v) => { setMonthlyIncome(v); setEditIncomeOpen(false); }} />}
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// BILLS VIEW (Recurring)
// ═══════════════════════════════════════════════════════════════════════════
function BillsView({ recurring, setRecurring, toggleRecurringPaid }) {
  const { palette, t, lang } = useApp();
  const [adding, setAdding] = useState(false);

  const pending = recurring.filter((r) => r.status === 'pending');
  const upcoming = recurring.filter((r) => r.status === 'upcoming');
  const paid = recurring.filter((r) => r.status === 'paid');
  const monthlyTotal = recurring.reduce((a, r) => a + r.amount, 0);

  const handleDelete = (id) => setRecurring(recurring.filter((r) => r.id !== id));
  const handleAdd = (item) => { setRecurring([...recurring, { ...item, id: `r-${Date.now()}`, status: 'upcoming' }]); setAdding(false); };

  return (
    <>
      <Card className="mb-4" padding="lg">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider font-semibold mb-1" style={{ color: palette.muted, letterSpacing: '0.14em' }}>{t('recurringTitle')}</p>
            <DisplayNum value={monthlyTotal} size="lg" />
          </div>
          <div className="text-end">
            <p className="text-[11px]" style={{ color: palette.muted }}>{recurring.length} {t('recurringItems')}</p>
            {pending.length > 0 && <Pill icon={Clock} color={palette.coral} className="mt-1">{pending.length} {t('recurringPending')}</Pill>}
          </div>
        </div>
      </Card>

      <div className="flex justify-end mb-3">
        <PrimaryButton size="sm" full={false} icon={Plus} onClick={() => setAdding(true)}>{t('addRecurring')}</PrimaryButton>
      </div>

      {adding && (
        <div className="mb-3">
          <AddRecurringForm onCancel={() => setAdding(false)} onSave={handleAdd} />
        </div>
      )}

      <div className="space-y-2">
        {[...pending, ...upcoming, ...paid].map((r) => <RecurringRow key={r.id} r={r} onToggle={() => toggleRecurringPaid(r.id)} onDelete={() => handleDelete(r.id)} />)}
      </div>

      {recurring.length === 0 && <EmptyState Icon={Repeat} title={t('recurringTitle')} description={t('addRecurring')} />}
    </>
  );
}

function RecurringRow({ r, onToggle, onDelete }) {
  const { palette, t, lang } = useApp();
  const Icon = ICON_MAP[r.iconName] || Repeat;
  const isPaid = r.status === 'paid';
  const isPending = r.status === 'pending';
  const name = lang === 'he' ? r.name : (r.nameEn || r.name);
  return (
    <Card padding="md" className="flex items-center gap-3" style={{ opacity: isPaid ? 0.65 : 1, border: isPending ? `1px solid ${palette.coral}` : 'none' }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${palette.emerald}1F`, color: palette.emerald }}>
        <Icon size={16} strokeWidth={1.75} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between mb-0.5">
          <span className="text-sm font-bold" style={{ color: palette.ink, textDecoration: isPaid ? 'line-through' : 'none' }}>{name}</span>
          <span className="text-sm font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(r.amount)} ₪</span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span style={{ color: palette.muted }}>{t('recurringDayOf')}-{r.dayOfMonth}</span>
          {isPending && <Pill icon={Clock} color={palette.coral}>{t('recurringPendingBadge')}</Pill>}
          {isPaid && <Pill icon={CheckCircle2} color={palette.success}>{t('recurringPaid')}</Pill>}
        </div>
      </div>
      <div className="flex flex-col gap-1 shrink-0">
        <button onClick={onToggle} className="text-[10px] px-2 py-1 rounded-full font-bold" style={{ background: isPaid ? palette.surfaceWarm : palette.ink, color: isPaid ? palette.inkSoft : palette.bg, border: `1px solid ${palette.border}` }}>
          {isPaid ? t('recurringCancelBtn') : t('recurringApproveBtn')}
        </button>
        <button onClick={onDelete} className="text-[10px] p-1 rounded-full self-center" style={{ color: palette.coral }}>
          <Trash2 size={12} />
        </button>
      </div>
    </Card>
  );
}

function AddRecurringForm({ onCancel, onSave }) {
  const { palette, t, lang } = useApp();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [dayOfMonth, setDayOfMonth] = useState('1');
  const submit = () => {
    if (!name.trim() || !amount || !dayOfMonth) return;
    onSave({ name: name.trim(), nameEn: name.trim(), amount: Math.round(Number(amount) * 100), dayOfMonth: Number(dayOfMonth), iconName: 'bills' });
  };
  return (
    <Card padding="md" style={{ border: `1px solid ${palette.border}` }}>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('recurringNamePh')} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none mb-2" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
      <div className="grid grid-cols-2 gap-2 mb-3">
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={t('amountPh')} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
        <select value={dayOfMonth} onChange={(e) => setDayOfMonth(e.target.value)} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }}>
          {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => <option key={d} value={d}>{lang === 'he' ? `ה-${d} לחודש` : `Day ${d}`}</option>)}
        </select>
      </div>
      <div className="flex gap-2">
        <SecondaryButton onClick={onCancel}>{t('cancel')}</SecondaryButton>
        <PrimaryButton onClick={submit} disabled={!name.trim() || !amount}>{t('save')}</PrimaryButton>
      </div>
    </Card>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// BUDGETS VIEW
// ═══════════════════════════════════════════════════════════════════════════
function BudgetsView({ categories, transactions, monthlyIncome }) {
  const { palette, t, lang } = useApp();
  const spentBySub = useMemo(() => {
    const map = {};
    transactions.forEach((tx) => { map[tx.subcategoryId] = (map[tx.subcategoryId] || 0) + tx.amount; });
    return map;
  }, [transactions]);
  const catSpent = (cat) => cat.subcategories.reduce((a, s) => a + (spentBySub[s.id] || 0), 0);
  const totalBudget = categories.reduce((a, c) => a + c.monthlyBudget, 0);
  const totalSpent = categories.reduce((a, c) => a + catSpent(c), 0);
  const unallocated = Math.max(0, monthlyIncome - totalBudget);

  return (
    <>
      <Card className="mb-4" padding="lg">
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div>
            <p className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: palette.muted, letterSpacing: '0.12em' }}>{t('monthlyIncome')}</p>
            <p className="text-base font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(monthlyIncome)}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: palette.muted, letterSpacing: '0.12em' }}>{t('spent')}</p>
            <p className="text-base font-bold" style={{ color: palette.coral, fontVariantNumeric: 'tabular-nums' }}>{fmt(totalSpent)}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider font-semibold mb-1" style={{ color: palette.muted, letterSpacing: '0.12em' }}>{t('remaining')}</p>
            <p className="text-base font-bold" style={{ color: palette.emerald, fontVariantNumeric: 'tabular-nums' }}>{fmt(monthlyIncome - totalSpent)}</p>
          </div>
        </div>
        <div className="h-3 rounded-full overflow-hidden flex" style={{ background: palette.borderSoft }}>
          {categories.map((c) => {
            const w = (c.monthlyBudget / monthlyIncome) * 100;
            return <div key={c.id} style={{ width: `${w}%`, background: c.color }} title={tn(c.nameKey, lang)} />;
          })}
          {unallocated > 0 && <div style={{ width: `${(unallocated / monthlyIncome) * 100}%`, background: palette.borderSoft }} />}
        </div>
      </Card>

      <div className="space-y-2.5">
        {categories.map((cat) => {
          const spent = catSpent(cat);
          const pct = Math.min(100, (spent / cat.monthlyBudget) * 100);
          const isOver = spent > cat.monthlyBudget;
          return (
            <Card key={cat.id}>
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-3">
                  <CategoryIcon iconName={cat.iconName} color={cat.color} />
                  <div>
                    <p className="text-sm font-bold" style={{ color: palette.ink }}>{tn(cat.nameKey, lang)}</p>
                    <p className="text-[11px]" style={{ color: palette.muted }}>{cat.subcategories.length} {t('subcatsCount')}</p>
                  </div>
                </div>
                <div className="text-end">
                  <p className="text-sm font-bold" style={{ color: isOver ? palette.coral : palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(spent)} ₪</p>
                  <p className="text-[11px]" style={{ color: palette.muted, fontVariantNumeric: 'tabular-nums' }}>{Math.round(pct)}% {t('budgetUsed')}</p>
                </div>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: palette.borderSoft }}>
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${cat.color} 0%, ${cat.color}DD 100%)` }} />
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}


// ═══════════════════════════════════════════════════════════════════════════
// GOALS VIEW — savings goals with progress
// ═══════════════════════════════════════════════════════════════════════════
function GoalsView({ goals, setGoals }) {
  const { palette, t, lang } = useApp();
  const [addOpen, setAddOpen] = useState(false);

  const totalTarget = goals.reduce((a, g) => a + g.targetAmount, 0);
  const totalCurrent = goals.reduce((a, g) => a + g.currentAmount, 0);
  const overallPct = totalTarget > 0 ? Math.round((totalCurrent / totalTarget) * 100) : 0;

  const handleContribute = (goalId, amount) => {
    setGoals(goals.map((g) => g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g));
  };

  return (
    <>
      <Card className="mb-4 relative overflow-hidden" padding="lg" style={{ background: palette.heroGrad, color: '#FFFFFF' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: palette.goldLine }} />
        <div className="relative">
          <p className="text-[11px] uppercase tracking-wider font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.7)', letterSpacing: '0.14em' }}>{t('savingsGoals')}</p>
          <DisplayNum value={totalCurrent} className="!text-white" />
          <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.7)', fontVariantNumeric: 'tabular-nums' }}>
            {t('of')} {fmt(totalTarget)} ₪ · {overallPct}% {t('percentComplete')}
          </p>
        </div>
      </Card>

      <div className="flex justify-end mb-3">
        <PrimaryButton size="sm" full={false} icon={Plus} onClick={() => setAddOpen(true)}>{t('addGoal')}</PrimaryButton>
      </div>

      {goals.length === 0 ? (
        <EmptyState Icon={Flame} title={t('noGoals')} description={t('noGoalsDesc')} action={<PrimaryButton icon={Plus} onClick={() => setAddOpen(true)}>{t('addGoal')}</PrimaryButton>} />
      ) : (
        <div className="space-y-3">
          {goals.map((g) => <GoalCard key={g.id} goal={g} onContribute={(amt) => handleContribute(g.id, amt)} onDelete={() => setGoals(goals.filter((x) => x.id !== g.id))} />)}
        </div>
      )}

      {addOpen && <AddGoalModal onClose={() => setAddOpen(false)} onAdd={(item) => { setGoals([...goals, { ...item, id: `g-${Date.now()}` }]); setAddOpen(false); }} />}
    </>
  );
}

function GoalCard({ goal, onContribute, onDelete }) {
  const { palette, t, lang } = useApp();
  const [showContribute, setShowContribute] = useState(false);
  const [contribAmt, setContribAmt] = useState('');

  const pct = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
  const remaining = goal.targetAmount - goal.currentAmount;
  const monthsToGoal = goal.monthlyContribution > 0 ? Math.ceil(remaining / goal.monthlyContribution) : 0;
  const completed = goal.currentAmount >= goal.targetAmount;

  const priorityColors = { high: palette.coral, medium: palette.gold, low: palette.muted };
  const priorityLabels = { high: t('high'), medium: t('medium'), low: t('low') };

  const targetDate = new Date(goal.targetDate);
  const today = new Date();
  const monthsUntilTarget = Math.max(0, Math.round((targetDate - today) / (30 * 86400000)));
  const onTrack = monthsToGoal <= monthsUntilTarget;

  const submit = () => {
    const n = Number(contribAmt);
    if (!isFinite(n) || n <= 0) return;
    onContribute(Math.round(n * 100));
    setContribAmt('');
    setShowContribute(false);
  };

  return (
    <Card padding="lg" elevated className="relative overflow-hidden">
      {completed && (
        <div className="absolute top-3 end-3">
          <Pill icon={Award} color={palette.gold} soft={false}>{t('completedAt')}</Pill>
        </div>
      )}
      <div className="flex items-start gap-3 mb-4">
        <CategoryIcon iconName={goal.iconName} color={goal.color} size="lg" />
        <div className="flex-1 min-w-0">
          <p className="text-base font-bold mb-0.5" style={{ color: palette.ink }}>{lang === 'he' ? goal.name : (goal.nameEn || goal.name)}</p>
          <div className="flex items-center gap-1.5">
            <Pill color={priorityColors[goal.priority]}>{priorityLabels[goal.priority]}</Pill>
            <span className="text-[10px]" style={{ color: palette.muted }}>{t('targetDate')}: {targetDate.toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-US', { month: 'short', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <div className="flex items-baseline justify-between mb-1.5">
          <span className="text-sm font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(goal.currentAmount)} ₪</span>
          <span className="text-xs" style={{ color: palette.muted, fontVariantNumeric: 'tabular-nums' }}>{t('of')} {fmt(goal.targetAmount)} ₪</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: palette.borderSoft }}>
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${goal.color} 0%, ${goal.color}DD 100%)` }} />
        </div>
        <div className="flex items-baseline justify-between mt-1.5">
          <span className="text-[11px] font-semibold" style={{ color: goal.color }}>{Math.round(pct)}% {t('percentComplete')}</span>
          {goal.monthlyContribution > 0 && (
            <span className="text-[11px]" style={{ color: onTrack ? palette.success : palette.coral }}>
              {onTrack ? <CheckCircle2 size={10} className="inline" /> : <AlertTriangle size={10} className="inline" />} {monthsToGoal} {t('months')}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
        <div className="rounded-xl p-2.5" style={{ background: palette.surfaceWarm }}>
          <p className="text-[10px] mb-0.5" style={{ color: palette.muted }}>{t('monthlyContribution')}</p>
          <p className="font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(goal.monthlyContribution)} ₪</p>
        </div>
        <div className="rounded-xl p-2.5" style={{ background: palette.surfaceWarm }}>
          <p className="text-[10px] mb-0.5" style={{ color: palette.muted }}>{t('estimatedCompletion')}</p>
          <p className="font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>
            {monthsToGoal > 0 ? new Date(today.getFullYear(), today.getMonth() + monthsToGoal).toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-US', { month: 'short', year: 'numeric' }) : '—'}
          </p>
        </div>
      </div>

      {!showContribute ? (
        <div className="flex gap-2">
          <SecondaryButton size="sm" onClick={onDelete}><Trash2 size={12} /></SecondaryButton>
          <PrimaryButton size="sm" icon={Plus} onClick={() => setShowContribute(true)}>{t('add')} ₪</PrimaryButton>
        </div>
      ) : (
        <div className="flex gap-2">
          <input type="number" value={contribAmt} onChange={(e) => setContribAmt(e.target.value)} placeholder="₪" autoFocus className="flex-1 rounded-xl px-3 py-2 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
          <SecondaryButton size="sm" onClick={() => setShowContribute(false)} full={false}>{t('cancel')}</SecondaryButton>
          <PrimaryButton size="sm" onClick={submit} disabled={!contribAmt} full={false}>{t('save')}</PrimaryButton>
        </div>
      )}
    </Card>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SHOPPING SCREEN — Compare / Deals / Alerts
// ═══════════════════════════════════════════════════════════════════════════
function ShoppingScreen() {
  const { palette, t } = useApp();
  const [segment, setSegment] = useState('compare');
  const [alerts, setAlerts] = useState([]);
  const segments = [
    { value: 'compare', label: t('compare'), icon: Percent },
    { value: 'deals', label: t('deals'), icon: Flame },
    { value: 'alerts', label: t('alerts'), icon: Bell },
  ];

  const createAlertFromDeal = (deal, lang) => {
    setAlerts((prev) => [...prev, { id: `a-${Date.now()}`, product: deal.product, productEn: deal.productEn, target: deal.newPrice, active: true }]);
    setSegment('alerts');
  };

  return (
    <>
      <PageTitle title={t('shopping')} />
      <div className="mb-4">
        <Segmented options={segments} value={segment} onChange={setSegment} />
      </div>
      {segment === 'compare' && <CompareView />}
      {segment === 'deals' && <DealsView onCreateAlert={createAlertFromDeal} alerts={alerts} />}
      {segment === 'alerts' && <AlertsView alerts={alerts} setAlerts={setAlerts} />}
    </>
  );
}

function CompareView() {
  const { palette, t, lang } = useApp();
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState({});
  const [favorites, setFavorites] = useState(new Set());
  const [view, setView] = useState('all');

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (view === 'favorites') list = list.filter((p) => favorites.has(p.id));
    if (search) list = list.filter((p) => {
      const n = lang === 'he' ? p.name : p.nameEn;
      const c = lang === 'he' ? p.category : p.categoryEn;
      const b = lang === 'he' ? p.brand : p.brandEn;
      const q = search.toLowerCase();
      return n.toLowerCase().includes(q) || c.toLowerCase().includes(q) || (b && b.toLowerCase().includes(q));
    });
    return list;
  }, [search, view, favorites, lang]);

  const grouped = useMemo(() => {
    const g = {};
    for (const p of filtered) {
      const k = lang === 'he' ? p.category : p.categoryEn;
      if (!g[k]) g[k] = [];
      g[k].push(p);
    }
    return g;
  }, [filtered, lang]);

  const totals = useMemo(() => {
    return SUPERMARKETS.map((name, idx) => {
      let total = 0;
      for (const [pid, qty] of Object.entries(cart)) {
        const product = PRODUCTS.find((p) => p.id === pid);
        if (product) total += product.prices[idx] * qty;
      }
      return { name, total };
    }).sort((a, b) => a.total - b.total);
  }, [cart]);

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cheapest = totals[0];
  const mostExpensive = totals[totals.length - 1];
  const savings = mostExpensive.total - cheapest.total;

  const updateQty = (id, delta) => setCart((prev) => { const n = { ...prev }; const c = n[id] || 0; const nq = c + delta; if (nq <= 0) delete n[id]; else n[id] = nq; return n; });
  const toggleFav = (id) => setFavorites((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const addAllFavsToCart = () => setCart((prev) => { const n = { ...prev }; favorites.forEach((id) => { n[id] = (n[id] || 0) + 1; }); return n; });

  return (
    <>
      <div className="flex gap-1 p-1 rounded-2xl mb-3" style={{ background: palette.surface, boxShadow: palette.shadow }}>
        <button onClick={() => setView('all')} className="flex-1 py-2 rounded-xl text-xs font-bold transition" style={{ background: view === 'all' ? palette.ink : 'transparent', color: view === 'all' ? palette.bg : palette.inkSoft }}>{t('allProducts')}</button>
        <button onClick={() => setView('favorites')} className="flex-1 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5" style={{ background: view === 'favorites' ? palette.ink : 'transparent', color: view === 'favorites' ? palette.bg : palette.inkSoft }}>
          <Heart size={12} fill={view === 'favorites' ? 'currentColor' : 'none'} strokeWidth={1.75} />
          {t('favBasket')} ({favorites.size})
        </button>
      </div>

      <div className="relative mb-4">
        <Search size={16} className="absolute top-1/2 -translate-y-1/2" style={{ color: palette.muted, [lang === 'he' ? 'right' : 'left']: 16 }} />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t('searchProduct')} className="w-full rounded-2xl py-3 text-sm outline-none" style={{ background: palette.surface, color: palette.ink, boxShadow: palette.shadow, paddingInlineStart: '44px', paddingInlineEnd: '16px' }} />
      </div>

      {view === 'favorites' && favorites.size > 0 && (
        <button onClick={addAllFavsToCart} className="w-full mb-4 py-3 rounded-2xl text-sm font-bold flex items-center justify-center gap-2" style={{ background: palette.emerald, color: '#FFFFFF' }}>
          <Plus size={14} /> {t('addAllFavs')}
        </button>
      )}

      {cartCount > 0 && (
        <Card className="mb-4 relative overflow-hidden" padding="lg" style={{ background: palette.aiCard, color: palette.aiText }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: palette.goldLine }} />
          <div className="flex items-center justify-between mb-3 relative">
            <span className="text-xs" style={{ color: palette.aiTextSoft }}>{t('yourBasketAt').replace('{n}', SUPERMARKETS.length)}</span>
            <Pill icon={Sparkles} color={palette.gold} soft={false}>
              {t('cartSavings')}: {savings.toFixed(0)} ₪
            </Pill>
          </div>
          <div className="space-y-1.5 relative">
            {totals.map((tt, i) => {
              const isCheapest = i === 0;
              const diff = tt.total - cheapest.total;
              return (
                <div key={tt.name} className="flex items-center justify-between rounded-xl px-3 py-2.5" style={{ background: isCheapest ? palette.gold : 'rgba(255,255,255,0.06)', color: isCheapest ? palette.aiCard : palette.aiText }}>
                  <div className="flex items-center gap-2">
                    {isCheapest && <Pill color={palette.aiCard} soft={false}>{t('cheapestLabel')}</Pill>}
                    <span className="text-sm font-bold">{tt.name}</span>
                  </div>
                  <div className="text-end">
                    <span className="text-sm font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>{tt.total.toFixed(2)} ₪</span>
                    {!isCheapest && <span className="text-[10px] block" style={{ color: palette.aiTextSoft, fontVariantNumeric: 'tabular-nums' }}>+{diff.toFixed(2)}</span>}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-[10px] mt-3 text-center" style={{ color: palette.aiTextSoft, opacity: 0.6 }}>{t('basedOnChp')}</p>
        </Card>
      )}

      <div className="space-y-4">
        {Object.entries(grouped).map(([cat, products]) => (
          <div key={cat}>
            <h3 className="text-[10px] font-bold mb-2 px-1 uppercase tracking-wider" style={{ color: palette.muted, letterSpacing: '0.12em' }}>{cat}</h3>
            <div className="space-y-2">
              {products.map((p) => {
                const min = Math.min(...p.prices);
                const max = Math.max(...p.prices);
                const minIdx = p.prices.indexOf(min);
                const qty = cart[p.id] || 0;
                const isFav = favorites.has(p.id);
                const brand = lang === 'he' ? p.brand : p.brandEn;
                return (
                  <Card key={p.id} padding="md" className="flex items-center gap-3">
                    <button onClick={() => toggleFav(p.id)} className="shrink-0 transition" style={{ color: isFav ? palette.coral : palette.muted }}>
                      <Heart size={18} fill={isFav ? 'currentColor' : 'none'} strokeWidth={1.75} />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <p className="text-sm font-semibold truncate" style={{ color: palette.ink }}>{lang === 'he' ? p.name : p.nameEn}</p>
                        {brand && brand !== '—' && <span className="text-[9px] px-1.5 py-0.5 rounded-full shrink-0 font-bold" style={{ background: palette.surfaceWarm, color: palette.muted }}>{brand}</span>}
                      </div>
                      <div className="flex items-baseline gap-1.5 text-[11px]" style={{ color: palette.muted }}>
                        <span style={{ color: palette.sageDark, fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>{min.toFixed(2)} ₪</span>
                        <span>{SUPERMARKETS[minIdx]}</span>
                        <span>·</span>
                        <span style={{ fontVariantNumeric: 'tabular-nums' }}>{max.toFixed(2)}</span>
                      </div>
                    </div>
                    {qty === 0 ? (
                      <button onClick={() => updateQty(p.id, 1)} className="rounded-full w-8 h-8 flex items-center justify-center" style={{ background: palette.ink, color: palette.bg }}>
                        <Plus size={14} />
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 rounded-full" style={{ background: palette.surfaceWarm, border: `1px solid ${palette.border}` }}>
                        <button onClick={() => updateQty(p.id, -1)} className="w-7 h-7 flex items-center justify-center" style={{ color: palette.inkSoft }}>−</button>
                        <span className="text-xs font-bold min-w-[16px] text-center" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{qty}</span>
                        <button onClick={() => updateQty(p.id, 1)} className="w-7 h-7 flex items-center justify-center" style={{ color: palette.inkSoft }}>+</button>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <EmptyState Icon={view === 'favorites' ? Heart : Search} title={view === 'favorites' ? t('noFavsYet') : t('noResults')} description={view === 'favorites' ? t('noFavsTip') : ''} />
      )}
    </>
  );
}

function DealsView({ onCreateAlert, alerts }) {
  const { palette, t, lang } = useApp();
  const hasAlert = (d) => alerts.some((a) => a.product === d.product);
  return (
    <>
      <Card className="mb-4" padding="lg" style={{ background: palette.heroGrad, color: '#FFFFFF' }}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(217, 189, 122, 0.25)', color: palette.gold }}>
            <Flame size={20} strokeWidth={2} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold">{t('weeklyDeals')}</p>
            <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.7)' }}>{WEEKLY_DEALS.length} {t('deals')}</p>
          </div>
        </div>
      </Card>

      <div className="space-y-2">
        {WEEKLY_DEALS.map((d) => {
          const alerted = hasAlert(d);
          return (
            <Card key={d.id} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm shrink-0" style={{ background: `${palette.coral}1F`, color: palette.coral }}>
                −{d.discount}%
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate" style={{ color: palette.ink }}>{lang === 'he' ? d.product : d.productEn}</p>
                <p className="text-[11px]" style={{ color: palette.muted }}>{d.chain} · {d.endsIn} {t('days')}</p>
              </div>
              <div className="text-end shrink-0">
                <p className="text-xs line-through" style={{ color: palette.muted, fontVariantNumeric: 'tabular-nums' }}>{d.oldPrice.toFixed(2)} ₪</p>
                <p className="text-base font-bold" style={{ color: palette.coral, fontVariantNumeric: 'tabular-nums' }}>{d.newPrice.toFixed(2)} ₪</p>
              </div>
              <button onClick={() => !alerted && onCreateAlert(d, lang)} aria-label={t('setAlert')} className="transition active:scale-95 w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: alerted ? palette.mint : palette.surfaceWarm, color: alerted ? palette.emerald : palette.muted, border: `1px solid ${alerted ? palette.emerald + '44' : palette.border}` }}>
                {alerted ? <CheckCircle2 size={15} strokeWidth={2.2} /> : <Bell size={14} strokeWidth={2} />}
              </button>
            </Card>
          );
        })}
      </div>
    </>
  );
}

function AlertsView({ alerts, setAlerts }) {
  const { palette, t, lang } = useApp();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');

  const add = () => {
    if (!name.trim() || !target) return;
    setAlerts([...alerts, { id: `a-${Date.now()}`, product: name.trim(), productEn: name.trim(), target: Number(target), active: true }]);
    setName(''); setTarget(''); setAdding(false);
  };
  const toggle = (id) => setAlerts(alerts.map((a) => a.id === id ? { ...a, active: !a.active } : a));
  const remove = (id) => setAlerts(alerts.filter((a) => a.id !== id));

  return (
    <>
      {!adding && (
        <div className="flex justify-end mb-3">
          <PrimaryButton size="sm" full={false} icon={Plus} onClick={() => setAdding(true)}>{t('createAlert')}</PrimaryButton>
        </div>
      )}

      {adding && (
        <Card padding="md" className="mb-4 space-y-2" style={{ border: `1px solid ${palette.border}` }}>
          <div>
            <label className="text-[10px] mb-1 block font-semibold" style={{ color: palette.muted }}>{t('productName')}</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoFocus className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
          </div>
          <div>
            <label className="text-[10px] mb-1 block font-semibold" style={{ color: palette.muted }}>{t('targetPrice')}</label>
            <input type="number" value={target} onChange={(e) => setTarget(e.target.value)} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
          </div>
          <p className="text-[10px]" style={{ color: palette.muted }}>{t('alertWhenBelow')}</p>
          <div className="flex gap-2 pt-1">
            <SecondaryButton onClick={() => { setAdding(false); setName(''); setTarget(''); }}>{t('cancel')}</SecondaryButton>
            <PrimaryButton onClick={add} disabled={!name.trim() || !target}>{t('save')}</PrimaryButton>
          </div>
        </Card>
      )}

      {alerts.length === 0 && !adding ? (
        <EmptyState
          Icon={Bell}
          title={t('priceAlerts')}
          description={t('alertWhenBelow')}
          action={<PrimaryButton icon={Plus} full={false} onClick={() => setAdding(true)}>{t('createAlert')}</PrimaryButton>}
        />
      ) : (
        <div className="space-y-2">
          {alerts.map((a) => (
            <Card key={a.id} className="flex items-center gap-3" style={{ opacity: a.active ? 1 : 0.55 }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: a.active ? palette.mint : palette.surfaceWarm, color: a.active ? palette.emerald : palette.muted }}>
                <Bell size={15} strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate" style={{ color: palette.ink }}>{lang === 'he' ? a.product : a.productEn}</p>
                <p className="text-[11px]" style={{ color: palette.muted, fontVariantNumeric: 'tabular-nums' }}>{t('targetPrice')}: {a.target.toFixed(2)}</p>
              </div>
              <button onClick={() => toggle(a.id)} className="relative w-10 h-6 rounded-full transition shrink-0" style={{ background: a.active ? palette.emerald : palette.border }} aria-label="toggle">
                <span className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all" style={{ left: a.active ? '20px' : '2px', boxShadow: '0 1px 3px rgba(0,0,0,0.25)' }} />
              </button>
              <button onClick={() => remove(a.id)} className="p-1 shrink-0" style={{ color: palette.coral, opacity: 0.75 }} aria-label={t('delete')}>
                <Trash2 size={14} />
              </button>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}


// ═══════════════════════════════════════════════════════════════════════════
// PLAN SCREEN — AI Advisor + Investment Planner + Goals
// ═══════════════════════════════════════════════════════════════════════════
function PlanScreen({ categories, transactions, monthlyIncome, recurring, goals, incomes, setGoals }) {
  const { palette, t } = useApp();
  const [segment, setSegment] = useState('advisor');
  const segments = [
    { value: 'advisor', label: t('aiAdvisor'), icon: Sparkles },
    { value: 'investment', label: t('investmentPlanner'), icon: TrendingUp },
    { value: 'goals', label: t('goals'), icon: Flame },
  ];

  return (
    <>
      <PageTitle title={t('plan')} />
      <div className="mb-4">
        <Segmented options={segments} value={segment} onChange={setSegment} />
      </div>

      {segment === 'advisor' && <AIAdvisor categories={categories} transactions={transactions} monthlyIncome={monthlyIncome} recurring={recurring} goals={goals} incomes={incomes} />}
      {segment === 'investment' && <InvestmentPlanner monthlyIncome={monthlyIncome} />}
      {segment === 'goals' && <GoalsView goals={goals} setGoals={setGoals} />}
    </>
  );
}

// === AI Advisor (enhanced with full context) ===
function AIAdvisor({ categories, transactions, monthlyIncome, recurring, goals, incomes }) {
  const { palette, t, lang } = useApp();
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);

  // Calculate full financial context
  const ctx = useMemo(() => {
    const totalBudget = categories.reduce((a, c) => a + c.monthlyBudget, 0);
    const totalSpent = transactions.reduce((a, tx) => a + tx.amount, 0);
    const savingCat = categories.find((c) => c.isSaving);
    const monthlySaving = savingCat ? savingCat.subcategories.reduce((a, s) => a + transactions.filter((tx) => tx.subcategoryId === s.id).reduce((b, tx) => b + tx.amount, 0), 0) : 0;
    const savingsRate = Math.round((monthlySaving / monthlyIncome) * 100);
    const topCategories = categories.map((c) => ({ name: tn(c.nameKey, lang), spent: c.subcategories.reduce((sum, sub) => sum + transactions.filter((tx) => tx.subcategoryId === sub.id).reduce((s, tx) => s + tx.amount, 0), 0) })).sort((a, b) => b.spent - a.spent).slice(0, 3);
    const subscriptions = recurring.filter((r) => r.subcategoryId === 'c-subs' || r.iconName === 'film');
    const totalSubsCost = subscriptions.reduce((a, r) => a + r.amount, 0);

    return {
      income: toNIS(monthlyIncome),
      totalBudget: toNIS(totalBudget),
      totalSpent: toNIS(totalSpent),
      monthlySaving: toNIS(monthlySaving),
      savingsRate,
      freeToSaveExtra: toNIS(Math.max(0, monthlyIncome - totalBudget)),
      topCategories: topCategories.map((c) => ({ name: c.name, spent: toNIS(c.spent) })),
      activeGoals: goals.map((g) => ({ name: lang === 'he' ? g.name : (g.nameEn || g.name), target: toNIS(g.targetAmount), current: toNIS(g.currentAmount), monthly: toNIS(g.monthlyContribution) })),
      subscriptionCount: subscriptions.length,
      totalSubsCost: toNIS(totalSubsCost),
    };
  }, [categories, transactions, monthlyIncome, recurring, goals, lang]);

  const ask = async (question) => {
    if (!question.trim() || loading) return;
    setLoading(true);
    setAnswer(null);
    const langInst = lang === 'he' ? 'בעברית' : 'in English';
    const prompt = `You are a sophisticated financial advisor in "Save It" app. Reply ${langInst}, warm and concise.

USER'S FINANCIAL PROFILE (NIS/month):
- Income: ${ctx.income.toLocaleString()}
- Total budget: ${ctx.totalBudget.toLocaleString()}
- Currently spent: ${ctx.totalSpent.toLocaleString()}
- Monthly savings: ${ctx.monthlySaving.toLocaleString()} (${ctx.savingsRate}%)
- Extra savings capacity: ${ctx.freeToSaveExtra.toLocaleString()}
- Top spending: ${ctx.topCategories.map((c) => `${c.name} ${c.spent}`).join(', ')}
- Subscriptions: ${ctx.subscriptionCount} active, ${ctx.totalSubsCost} NIS/mo
- Active goals: ${ctx.activeGoals.map((g) => `${g.name} (${g.current}/${g.target}, +${g.monthly}/mo)`).join('; ') || 'none'}

USER ASKS: "${question}"

Analyze this question against their REAL financial position. Estimate realistic Israel 2026 price. Suggest 3 timeline plans. Recommend specific spending reductions if needed. Suggest investment vehicles if relevant.

JSON ONLY ${langInst} for text fields:
{
  "product": "what they want",
  "estimatedPrice": NIS amount as number,
  "feasibility": "high|medium|low",
  "plans": [
    {"label": "${lang === 'he' ? 'מהיר' : 'Fast'}", "monthly": n, "months": n, "tradeoff": "what they'd give up"},
    {"label": "${lang === 'he' ? 'מאוזן' : 'Balanced'}", "monthly": n, "months": n, "tradeoff": "..."},
    {"label": "${lang === 'he' ? 'נינוח' : 'Easy'}", "monthly": n, "months": n, "tradeoff": "..."}
  ],
  "reductions": [{"category": "...", "amount": n, "tip": "..."}],
  "recommendation": "personal recommendation in 1-2 sentences"
}`;
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 1500, messages: [{ role: 'user', content: prompt }] }) });
      const d = await r.json();
      const text = d.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim().replace(/^```json\s*|\s*```$/g, '');
      setAnswer(JSON.parse(text));
    } catch { setAnswer({ error: 'Error. Try again.' }); }
    finally { setLoading(false); }
  };

  const examples = lang === 'he' 
    ? ['אני רוצה לטוס ליפן', 'אני רוצה לקנות טסלה', 'אני רוצה לקנות דירה ראשונה', 'אני רוצה לפרוש בגיל 55']
    : ['I want to travel to Japan', 'I want to buy a Tesla', 'I want to buy my first home', 'I want to retire at 55'];

  return (
    <>
      {/* Context summary card */}
      <Card className="mb-4" padding="md">
        <p className="text-[10px] uppercase tracking-wider font-bold mb-2" style={{ color: palette.muted, letterSpacing: '0.12em' }}>{lang === 'he' ? 'הקשר שלי' : 'My context'}</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-base font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{ctx.income.toLocaleString()}</p>
            <p className="text-[10px]" style={{ color: palette.muted }}>{t('income')}</p>
          </div>
          <div>
            <p className="text-base font-bold" style={{ color: palette.emerald, fontVariantNumeric: 'tabular-nums' }}>{ctx.monthlySaving.toLocaleString()}</p>
            <p className="text-[10px]" style={{ color: palette.muted }}>{t('saved')}</p>
          </div>
          <div>
            <p className="text-base font-bold" style={{ color: palette.gold, fontVariantNumeric: 'tabular-nums' }}>{goals.length}</p>
            <p className="text-[10px]" style={{ color: palette.muted }}>{t('goals')}</p>
          </div>
        </div>
      </Card>

      {/* AI conversation */}
      <Card className="mb-4 relative overflow-hidden" padding="lg" style={{ background: palette.aiCard, color: palette.aiText }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: palette.goldLine }} />
        <div className="flex items-center gap-2 mb-3 relative">
          <Sparkles size={18} style={{ color: palette.gold }} />
          <span className="text-sm font-bold">{t('aiAdvisor')}</span>
        </div>
        <p className="text-xs mb-4 leading-relaxed" style={{ color: palette.aiTextSoft }}>{t('askMeAnything')}</p>

        <div className="flex gap-2 mb-3">
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && ask(query)} placeholder={t('askPlaceholder')} className="flex-1 rounded-2xl px-4 py-3 text-sm outline-none" style={{ background: 'rgba(255,255,255,0.08)', color: palette.aiText, border: '1px solid rgba(255,255,255,0.12)' }} />
          <button onClick={() => ask(query)} disabled={!query.trim() || loading} className="rounded-2xl px-4 transition disabled:opacity-40" style={{ background: palette.gold, color: palette.aiCard }}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          </button>
        </div>

        {!answer && !loading && (
          <div>
            <p className="text-[10px] uppercase tracking-wider font-bold mb-2" style={{ color: palette.aiTextSoft, letterSpacing: '0.12em' }}>{t('examplesLabel')}</p>
            <div className="flex flex-wrap gap-1.5">
              {examples.map((s) => (
                <button key={s} onClick={() => { setQuery(s); ask(s); }} className="text-xs px-3 py-1.5 rounded-full transition" style={{ background: 'rgba(255,255,255,0.06)', color: palette.aiTextSoft, border: '1px solid rgba(255,255,255,0.08)' }}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="flex items-center gap-2 text-xs" style={{ color: palette.aiTextSoft }}>
            <Loader2 size={14} className="animate-spin" /> {t('loading')}
          </div>
        )}

        {answer && !answer.error && (
          <div className="space-y-3">
            <div className="rounded-2xl p-4" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-xs font-semibold" style={{ color: palette.aiTextSoft }}>{answer.product}</span>
                <span className="text-base font-bold" style={{ color: palette.gold, fontVariantNumeric: 'tabular-nums' }}>~{answer.estimatedPrice?.toLocaleString()} ₪</span>
              </div>
              {answer.feasibility && (
                <Pill color={answer.feasibility === 'high' ? palette.success : answer.feasibility === 'medium' ? palette.gold : palette.coral}>
                  {answer.feasibility === 'high' ? (lang === 'he' ? 'אפשרי' : 'Feasible') : answer.feasibility === 'medium' ? (lang === 'he' ? 'מאתגר' : 'Challenging') : (lang === 'he' ? 'קשה' : 'Difficult')}
                </Pill>
              )}
            </div>

            {answer.plans?.length > 0 && (
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold mb-2" style={{ color: palette.aiTextSoft, letterSpacing: '0.12em' }}>{lang === 'he' ? 'תוכניות' : 'Plans'}</p>
                <div className="space-y-1.5">
                  {answer.plans.map((p, i) => (
                    <div key={i} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold" style={{ color: palette.aiText }}>{p.label}</span>
                        <span className="text-xs font-bold" style={{ color: palette.gold, fontVariantNumeric: 'tabular-nums' }}>{p.monthly?.toLocaleString()} ₪/{lang === 'he' ? 'ח' : 'mo'} · {p.months} {lang === 'he' ? 'ח' : 'mo'}</span>
                      </div>
                      {p.tradeoff && <p className="text-[10px]" style={{ color: palette.aiTextSoft }}>{p.tradeoff}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {answer.reductions?.length > 0 && (
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold mb-2" style={{ color: palette.aiTextSoft, letterSpacing: '0.12em' }}>{lang === 'he' ? 'הצעות לחיסכון' : 'Suggested reductions'}</p>
                <div className="space-y-1.5">
                  {answer.reductions.map((r, i) => (
                    <div key={i} className="rounded-xl p-2.5 flex items-start gap-2" style={{ background: 'rgba(255,255,255,0.05)' }}>
                      <TrendingDown size={12} className="mt-0.5 shrink-0" style={{ color: palette.coral }} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs font-bold" style={{ color: palette.aiText }}>{r.category}</span>
                          <span className="text-xs font-bold" style={{ color: palette.coral, fontVariantNumeric: 'tabular-nums' }}>−{r.amount?.toLocaleString()} ₪</span>
                        </div>
                        {r.tip && <p className="text-[10px] mt-0.5" style={{ color: palette.aiTextSoft }}>{r.tip}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl p-3" style={{ background: 'rgba(217, 189, 122, 0.1)', border: '1px solid rgba(217, 189, 122, 0.2)' }}>
              <p className="text-xs leading-relaxed" style={{ color: palette.aiText }}>{answer.recommendation}</p>
            </div>

            <button onClick={() => { setAnswer(null); setQuery(''); }} className="text-[11px] underline" style={{ color: palette.aiTextSoft }}>{t('newQuestion')}</button>
          </div>
        )}

        {answer?.error && <p className="text-sm" style={{ color: palette.coralSoft }}>{answer.error}</p>}
      </Card>
    </>
  );
}

// === Investment Planner ===
function InvestmentPlanner({ monthlyIncome }) {
  const { palette, t, lang, displayFont } = useApp();
  const [monthly, setMonthly] = useState(1000);
  const [annualReturn, setAnnualReturn] = useState(7);
  const [aiInsight, setAiInsight] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const yearsLbl = lang === 'he' ? 'שנה' : 'yrs';

  const calculate = (years) => {
    const r = annualReturn / 100; const months = years * 12; const mr = r / 12;
    const fv = mr === 0 ? monthly * months : monthly * ((Math.pow(1 + mr, months) - 1) / mr);
    return { years, invested: Math.round(monthly * months), futureValue: Math.round(fv), profit: Math.round(fv - monthly * months) };
  };
  const projections = useMemo(() => [10, 15, 20].map(calculate), [monthly, annualReturn]);
  const chartData = useMemo(() => {
    const r = annualReturn / 100; const mr = r / 12; const points = [];
    for (let y = 0; y <= 20; y++) {
      const months = y * 12;
      const fv = mr === 0 ? monthly * months : monthly * ((Math.pow(1 + mr, months) - 1) / mr);
      points.push({ year: y, invested: monthly * months, value: Math.round(fv) });
    }
    return points;
  }, [monthly, annualReturn]);

  const requestInsight = async () => {
    setAiLoading(true); setAiInsight(null);
    const langText = lang === 'he' ? 'in Hebrew' : 'in English';
    const prompt = `Investment advisor. Reply ${langText}, simple+warm.
User: ${monthly} NIS/mo at ${annualReturn}% annual. After 20yr: ${projections[2].futureValue} NIS (profit ${projections[2].profit}).
Income: ${toNIS(monthlyIncome)} NIS/mo.
One insight (2-3 sentences): is this realistic in Israel?, tools (S&P 500 funds, Israeli indices, IRA), soft volatility warning. One paragraph.`;
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 400, messages: [{ role: 'user', content: prompt }] }) });
      const d = await r.json();
      setAiInsight(d.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim());
    } catch { setAiInsight('Error.'); }
    finally { setAiLoading(false); }
  };

  return (
    <>
      <Card className="mb-3" padding="lg">
        <p className="text-xs mb-4 leading-relaxed" style={{ color: palette.inkSoft }}>{t('investmentIntro')}</p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="text-[11px] mb-1 block font-semibold" style={{ color: palette.muted }}>{t('monthlyAmount')}</label>
            <input type="number" value={monthly} onChange={(e) => setMonthly(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
          </div>
          <div>
            <label className="text-[11px] mb-1 block font-semibold" style={{ color: palette.muted }}>{t('annualReturn')}</label>
            <input type="number" step="0.5" value={annualReturn} onChange={(e) => setAnnualReturn(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {projections.map((p) => (
            <div key={p.years} className="rounded-2xl p-3 text-center" style={{ background: palette.surfaceWarm }}>
              <div className="text-[10px] mb-1 font-semibold" style={{ color: palette.muted }}>{p.years} {yearsLbl}</div>
              <div style={{ fontFamily: displayFont, fontSize: '20px', color: palette.emerald, fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>
                {p.futureValue >= 1_000_000 ? `${(p.futureValue / 1_000_000).toFixed(1)}M` : `${Math.round(p.futureValue / 1000)}K`}
              </div>
              <div className="text-[10px] mt-0.5 font-semibold" style={{ color: palette.gold, fontVariantNumeric: 'tabular-nums' }}>
                +{p.profit >= 1_000_000 ? `${(p.profit / 1_000_000).toFixed(1)}M` : `${Math.round(p.profit / 1000)}K`}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-3" style={{ background: palette.surfaceWarm }}>
          <div className="text-[10px] mb-2 font-semibold" style={{ color: palette.muted }}>{t('growthOver')}</div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={palette.emerald} stopOpacity={0.4} />
                    <stop offset="100%" stopColor={palette.emerald} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" tick={{ fill: palette.muted, fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip contentStyle={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 8, fontSize: 11 }} labelStyle={{ color: palette.ink }} formatter={(v) => [`${v.toLocaleString()} ₪`, '']} labelFormatter={(l) => `${yearsLbl} ${l}`} />
                <Area type="monotone" dataKey="invested" stroke={palette.muted} strokeWidth={1} strokeDasharray="3 3" fill="none" />
                <Area type="monotone" dataKey="value" stroke={palette.emerald} strokeWidth={2.5} fill="url(#gradVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>

      {!aiInsight && (
        <PrimaryButton icon={Sparkles} onClick={requestInsight} disabled={aiLoading}>
          {aiLoading ? t('loading') : t('getInsight')}
        </PrimaryButton>
      )}
      {aiInsight && (
        <Card padding="lg" style={{ background: `${palette.gold}14`, border: `1px solid ${palette.gold}40` }}>
          <p className="text-xs leading-relaxed mb-2" style={{ color: palette.ink }}>{aiInsight}</p>
          <button onClick={() => setAiInsight(null)} className="text-[11px] underline font-semibold" style={{ color: palette.gold }}>{t('newInsight')}</button>
        </Card>
      )}
    </>
  );
}


// ═══════════════════════════════════════════════════════════════════════════
// MORE SCREEN — Reports / News / Settings
// ═══════════════════════════════════════════════════════════════════════════
function MoreScreen({ categories, transactions, monthlyIncome, recurring, goals, onOpenSettings }) {
  const { palette, t } = useApp();
  const [segment, setSegment] = useState('reports');
  const segments = [
    { value: 'reports', label: t('reports'), icon: BarChart3 },
    { value: 'news', label: t('news'), icon: Newspaper },
    { value: 'settings', label: t('settings'), icon: SettingsIcon },
  ];

  return (
    <>
      <PageTitle title={t('more')} />
      <div className="mb-4">
        <Segmented options={segments} value={segment} onChange={setSegment} />
      </div>
      {segment === 'reports' && <ReportsView categories={categories} transactions={transactions} monthlyIncome={monthlyIncome} />}
      {segment === 'news' && <NewsView />}
      {segment === 'settings' && <SettingsView onOpenDrawer={onOpenSettings} />}
    </>
  );
}

// === Reports ===
function ReportsView({ categories, transactions, monthlyIncome }) {
  const { palette, t, lang, displayFont } = useApp();

  // Generate 12-month spending trend (mock for past months)
  const monthlyData = useMemo(() => {
    const data = [];
    const today = new Date();
    for (let i = 11; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthName = d.toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-US', { month: 'short' });
      // For current month, use actual data; for past, simulate
      let monthSpent;
      if (i === 0) {
        monthSpent = toNIS(transactions.reduce((a, tx) => a + tx.amount, 0));
      } else {
        const baseTotalBudget = toNIS(categories.reduce((a, c) => a + c.monthlyBudget, 0));
        monthSpent = Math.round(baseTotalBudget * (0.65 + Math.random() * 0.3));
      }
      const income = toNIS(monthlyIncome);
      data.push({ month: monthName, spent: monthSpent, income, savings: Math.max(0, income - monthSpent) });
    }
    return data;
  }, [transactions, categories, monthlyIncome, lang]);

  // Category breakdown
  const categoryData = useMemo(() => {
    return categories.map((cat) => {
      const spent = cat.subcategories.reduce((sum, sub) => sum + transactions.filter((tx) => tx.subcategoryId === sub.id).reduce((s, tx) => s + tx.amount, 0), 0);
      return { name: tn(cat.nameKey, lang), value: toNIS(spent), color: cat.color };
    }).filter((c) => c.value > 0);
  }, [categories, transactions, lang]);

  // Forecasts
  const totalIncome = monthlyData.reduce((a, m) => a + m.income, 0);
  const totalSpent = monthlyData.reduce((a, m) => a + m.spent, 0);
  const totalSaved = monthlyData.reduce((a, m) => a + m.savings, 0);
  const avgMonthlySaving = Math.round(totalSaved / 12);
  const nextMonthForecast = Math.round(monthlyData.slice(-3).reduce((a, m) => a + m.spent, 0) / 3);

  return (
    <>
      {/* === Summary cards === */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <Card padding="md">
          <p className="text-[10px] uppercase tracking-wider font-bold mb-1" style={{ color: palette.muted, letterSpacing: '0.1em' }}>{lang === 'he' ? 'הכנסה שנתית' : 'Yearly income'}</p>
          <p className="text-sm font-bold" style={{ color: palette.emerald, fontVariantNumeric: 'tabular-nums' }}>{totalIncome >= 1000000 ? `${(totalIncome / 1000000).toFixed(1)}M` : `${Math.round(totalIncome / 1000)}K`}</p>
        </Card>
        <Card padding="md">
          <p className="text-[10px] uppercase tracking-wider font-bold mb-1" style={{ color: palette.muted, letterSpacing: '0.1em' }}>{lang === 'he' ? 'הוצאות' : 'Spent'}</p>
          <p className="text-sm font-bold" style={{ color: palette.coral, fontVariantNumeric: 'tabular-nums' }}>{totalSpent >= 1000000 ? `${(totalSpent / 1000000).toFixed(1)}M` : `${Math.round(totalSpent / 1000)}K`}</p>
        </Card>
        <Card padding="md">
          <p className="text-[10px] uppercase tracking-wider font-bold mb-1" style={{ color: palette.muted, letterSpacing: '0.1em' }}>{lang === 'he' ? 'נחסך' : 'Saved'}</p>
          <p className="text-sm font-bold" style={{ color: palette.gold, fontVariantNumeric: 'tabular-nums' }}>{totalSaved >= 1000000 ? `${(totalSaved / 1000000).toFixed(1)}M` : `${Math.round(totalSaved / 1000)}K`}</p>
        </Card>
      </div>

      {/* === Cash flow chart === */}
      <Card className="mb-4" padding="lg">
        <SectionHeader title={t('cashFlow')} />
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={palette.emerald} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={palette.emerald} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gSpent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={palette.coral} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={palette.coral} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: palette.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 10, fontSize: 11 }} formatter={(v) => [`${v.toLocaleString()} ₪`, '']} />
              <Area type="monotone" dataKey="income" stroke={palette.emerald} strokeWidth={2.5} fill="url(#gIncome)" name={t('income')} />
              <Area type="monotone" dataKey="spent" stroke={palette.coral} strokeWidth={2.5} fill="url(#gSpent)" name={t('spent')} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* === Monthly trends bar === */}
      <Card className="mb-4" padding="lg">
        <SectionHeader title={t('monthlyTrends')} />
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <XAxis dataKey="month" tick={{ fill: palette.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 10, fontSize: 11 }} formatter={(v) => [`${v.toLocaleString()} ₪`, '']} />
              <Bar dataKey="savings" fill={palette.emerald} radius={[8, 8, 0, 0]} name={t('saved')} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* === Category breakdown === */}
      {categoryData.length > 0 && (
        <Card className="mb-4" padding="lg">
          <SectionHeader title={t('categoryBreakdown')} />
          <div className="h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value" startAngle={90} endAngle={-270} stroke="none">
                  {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 10, fontSize: 11 }} formatter={(v) => [`${v.toLocaleString()} ₪`, '']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {categoryData.map((c) => (
              <div key={c.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: c.color }} />
                <span className="text-[11px] flex-1 truncate" style={{ color: palette.inkSoft }}>{c.name}</span>
                <span className="text-[11px] font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{c.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* === Forecasts === */}
      <Card padding="lg" style={{ background: palette.aiCard, color: palette.aiText }}>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} style={{ color: palette.gold }} />
          <span className="text-sm font-bold">{lang === 'he' ? 'תחזיות' : 'Forecasts'}</span>
        </div>
        <div className="space-y-2">
          <div className="rounded-xl p-3 flex items-center justify-between" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-2">
              <TrendingDown size={14} style={{ color: palette.coral }} />
              <span className="text-xs" style={{ color: palette.aiText }}>{t('spendingForecast')}</span>
            </div>
            <span className="text-sm font-bold" style={{ color: palette.gold, fontVariantNumeric: 'tabular-nums' }}>~{nextMonthForecast.toLocaleString()} ₪</span>
          </div>
          <div className="rounded-xl p-3 flex items-center justify-between" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-2">
              <PiggyBank size={14} style={{ color: palette.emerald }} />
              <span className="text-xs" style={{ color: palette.aiText }}>{lang === 'he' ? 'חיסכון חודשי ממוצע' : 'Avg monthly savings'}</span>
            </div>
            <span className="text-sm font-bold" style={{ color: palette.gold, fontVariantNumeric: 'tabular-nums' }}>{avgMonthlySaving.toLocaleString()} ₪</span>
          </div>
        </div>
      </Card>
    </>
  );
}

function SettingsView({ onOpenDrawer }) {
  const { palette, t } = useApp();
  return (
    <Card padding="lg">
      <button onClick={onOpenDrawer} className="w-full flex items-center gap-3 py-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${palette.emerald}1F`, color: palette.emerald }}>
          <SettingsIcon size={16} strokeWidth={1.75} />
        </div>
        <div className="flex-1 text-start">
          <p className="text-sm font-bold" style={{ color: palette.ink }}>{t('settings')}</p>
          <p className="text-[11px]" style={{ color: palette.muted }}>{t('darkMode')} · {t('language')} · {t('notifications')}</p>
        </div>
        <ChevronRight size={16} style={{ color: palette.muted }} />
      </button>
    </Card>
  );
}

// === News View ===
function NewsView() {
  const { palette, t, lang } = useApp();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const fetchNews = async () => {
    setLoading(true); setError(null);
    const langText = lang === 'he' ? 'בעברית' : 'in English';
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6', max_tokens: 3000,
          messages: [{ role: 'user', content: `Use web_search to find 8 most important financial news from last 2 weeks - 4 Israeli, 4 international. Return ALL text ${langText}.\n\nFor each: title, summary (1-2 sentences), source, date (YYYY-MM-DD), region ("israel"/"world"), category (one word ${langText}), url.\n\nJSON ONLY: {"items":[{"title":"...","summary":"...","source":"...","date":"YYYY-MM-DD","region":"israel","category":"...","url":"..."}]}` }],
          tools: [{ type: 'web_search_20250305', name: 'web_search' }],
        }),
      });
      const d = await r.json();
      const text = d.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n');
      const m = text.match(/\{[\s\S]*\}/);
      if (!m) throw new Error('no_json');
      setNews(JSON.parse(m[0]).items || []);
    } catch { setError(t('newsError')); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchNews(); }, [lang]);

  const categories = useMemo(() => news ? [...new Set(news.map((n) => n.category))] : [], [news]);
  const filtered = useMemo(() => !news ? [] : (activeCategory === 'all' ? news : news.filter((n) => n.category === activeCategory)), [news, activeCategory]);

  return (
    <>
      <div className="flex justify-end mb-3">
        <SecondaryButton size="sm" full={false} icon={loading ? Loader2 : RefreshCw} onClick={fetchNews} disabled={loading}>{t('refresh')}</SecondaryButton>
      </div>

      {loading && !news && (
        <Card padding="lg" className="flex flex-col items-center gap-3 py-8">
          <Loader2 size={24} className="animate-spin" style={{ color: palette.emerald }} />
          <p className="text-xs" style={{ color: palette.muted }}>{t('loadingNews')}</p>
        </Card>
      )}

      {error && !news && (
        <Card padding="md" style={{ background: palette.coralSoft, border: `1px solid ${palette.coral}` }}>
          <div className="flex items-center gap-3">
            <AlertTriangle size={18} style={{ color: palette.coral }} />
            <p className="text-xs flex-1" style={{ color: palette.ink }}>{error}</p>
          </div>
        </Card>
      )}

      {news && categories.length > 0 && (
        <div className="mb-4 -mx-5 px-5 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          <div className="flex gap-1.5 pb-1">
            <button onClick={() => setActiveCategory('all')} className="text-xs px-3 py-1.5 rounded-full whitespace-nowrap font-bold transition" style={{ background: activeCategory === 'all' ? palette.ink : palette.surface, color: activeCategory === 'all' ? palette.bg : palette.inkSoft, boxShadow: palette.shadow }}>
              {t('all')} ({news.length})
            </button>
            {categories.map((cat) => {
              const count = news.filter((n) => n.category === cat).length;
              const isActive = activeCategory === cat;
              return (
                <button key={cat} onClick={() => setActiveCategory(cat)} className="text-xs px-3 py-1.5 rounded-full whitespace-nowrap font-bold transition" style={{ background: isActive ? palette.ink : palette.surface, color: isActive ? palette.bg : palette.inkSoft, boxShadow: palette.shadow }}>
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {news && filtered.length > 0 && (
        <div className="space-y-2">
          {filtered.map((item, i) => (
            <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="block">
              <Card>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Pill color={palette.emerald}>{item.category}</Pill>
                  <span className="text-[10px]" style={{ color: palette.muted, fontVariantNumeric: 'tabular-nums' }}>{item.date}</span>
                </div>
                <h3 className="text-sm font-bold leading-snug mb-1.5" style={{ color: palette.ink }}>{item.title}</h3>
                <p className="text-xs leading-relaxed mb-2" style={{ color: palette.inkSoft }}>{item.summary}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px]" style={{ color: palette.muted }}>{item.source}</span>
                  <ArrowUpRight size={12} style={{ color: palette.muted }} />
                </div>
              </Card>
            </a>
          ))}
        </div>
      )}
    </>
  );
}


// ═══════════════════════════════════════════════════════════════════════════
// SIDE DRAWER (Settings)
// ═══════════════════════════════════════════════════════════════════════════
function SideDrawer({ onClose, onSignOut, user, setUser, isPro, setIsPro }) {
  const { palette, t, dir, theme, setTheme, lang, setLang, notifications, setNotifications } = useApp();
  const isRTL = dir === 'rtl';
  const [profileOpen, setProfileOpen] = useState(false);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [rateOpen, setRateOpen] = useState(false);
  const [infoModal, setInfoModal] = useState(null);

  return (
    <>
      <div className="fixed inset-0 z-40" style={{ background: 'rgba(5, 15, 11, 0.6)', backdropFilter: 'blur(8px)' }} onClick={onClose} />
      <div dir={dir} className="fixed top-0 h-full w-[85%] max-w-[340px] z-50 overflow-y-auto"
        style={{ background: palette.surface, boxShadow: palette.shadowXl, color: palette.ink, [isRTL ? 'right' : 'left']: 0 }}>
        <div className="sticky top-0 z-10 flex justify-end p-4" style={{ background: palette.surface }}>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: palette.surfaceWarm, color: palette.inkSoft }} aria-label={t('close')}>
            <X size={16} />
          </button>
        </div>

        <div className="px-5 pb-8">
          <Card padding="lg" className="mb-4 relative overflow-hidden" style={{ background: palette.heroGrad }}>
            <div style={{ position: 'absolute', inset: 0, background: palette.heroOverlay, pointerEvents: 'none' }} />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg" style={{ background: palette.gold, color: '#0A2E21' }}>{(user.name || 'א')[0]}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-base font-bold truncate" style={{ color: '#FFFFFF' }}>{user.name}</p>
                  <p className="text-[11px] truncate" style={{ color: 'rgba(255,255,255,0.7)' }}>{user.email}</p>
                </div>
                {isPro && <Crown size={16} style={{ color: palette.goldLight }} />}
              </div>
              <div className="rounded-2xl p-3" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-[10px] uppercase tracking-wider font-bold" style={{ color: 'rgba(255,255,255,0.7)' }}>{t('savedThisYear')}</span>
                  <span className="text-xs font-bold" style={{ color: palette.goldLight, fontVariantNumeric: 'tabular-nums' }}>18,400 ₪</span>
                </div>
                <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.15)' }}>
                  <div className="h-full rounded-full" style={{ width: '65%', background: palette.goldLight }} />
                </div>
              </div>
            </div>
          </Card>

          {isPro ? (
            <button onClick={() => setPaywallOpen(true)} className="w-full text-start rounded-2xl p-4 mb-5 flex items-center gap-3 transition active:scale-95" style={{ background: palette.mint, border: `1px solid ${palette.emerald}55` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: palette.emerald, color: palette.name === 'dark' ? '#052018' : '#FFFFFF' }}>
                <Crown size={18} strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold" style={{ color: palette.ink }}>{t('proActive')}</p>
                <p className="text-[10px] truncate" style={{ color: palette.inkSoft }}>{t('managePlan')}</p>
              </div>
              <ChevronLeft size={14} style={{ color: palette.muted, transform: isRTL ? 'rotate(0)' : 'rotate(180deg)' }} />
            </button>
          ) : (
            <button onClick={() => setPaywallOpen(true)} className="w-full text-start rounded-2xl p-4 mb-5 flex items-center gap-3 transition active:scale-95" style={{ background: `${palette.gold}1F`, border: `1px solid ${palette.gold}66` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: palette.gold, color: '#0A2E21' }}>
                <Crown size={18} strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold" style={{ color: palette.ink }}>{t('upgradeBtn')}</p>
                <p className="text-[10px] truncate" style={{ color: palette.inkSoft }}>{t('proDesc')}</p>
              </div>
              <ChevronLeft size={14} style={{ color: palette.muted, transform: isRTL ? 'rotate(0)' : 'rotate(180deg)' }} />
            </button>
          )}

          <DrawerSection title={t('settings')}>
            <DrawerToggle Icon={Moon} label={t('darkMode')} value={theme === 'dark'} onChange={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
            <DrawerItem Icon={Languages} label={t('language')}>
              <div className="flex gap-0.5 p-0.5 rounded-full" style={{ background: palette.surfaceWarm }}>
                <button onClick={() => setLang('he')} className="text-[10px] px-2.5 py-1 rounded-full font-bold" style={{ background: lang === 'he' ? palette.ink : 'transparent', color: lang === 'he' ? palette.bg : palette.inkSoft }}>עברית</button>
                <button onClick={() => setLang('en')} className="text-[10px] px-2.5 py-1 rounded-full font-bold" style={{ background: lang === 'en' ? palette.ink : 'transparent', color: lang === 'en' ? palette.bg : palette.inkSoft }}>EN</button>
              </div>
            </DrawerItem>
            <DrawerToggle Icon={Bell} label={t('notifications')} value={notifications} onChange={() => setNotifications(!notifications)} />
            <DrawerItem Icon={CreditCard} label={t('currency')}>
              <span className="text-xs font-bold" style={{ color: palette.inkSoft }}>₪ ILS</span>
            </DrawerItem>
          </DrawerSection>

          <DrawerSection title={t('account')}>
            <DrawerItem Icon={User} label={t('profile')} chevron onClick={() => setProfileOpen(true)} />
            <DrawerItem Icon={Shield} label={t('privacy')} chevron onClick={() => setInfoModal({ title: t('privacy'), body: t('privacyBody') })} />
            <DrawerItem Icon={CreditCard} label={t('subscription')} chevron onClick={() => setPaywallOpen(true)} />
          </DrawerSection>

          <DrawerSection title={t('support')}>
            <DrawerItem Icon={HelpCircle} label={t('help')} chevron onClick={() => setInfoModal({ title: t('help'), body: t('helpBody') })} />
            <DrawerItem Icon={Mail} label={t('contact')} chevron onClick={() => setContactOpen(true)} />
            <DrawerItem Icon={Star} label={t('rateUs')} chevron onClick={() => setRateOpen(true)} />
            <DrawerItem Icon={FileText} label={t('terms')} chevron onClick={() => setInfoModal({ title: t('terms'), body: t('termsBody') })} />
            <DrawerItem Icon={Shield} label={t('privacyPolicy')} chevron onClick={() => setInfoModal({ title: t('privacyPolicy'), body: t('privacyBody') })} />
          </DrawerSection>

          <button onClick={onSignOut} className="w-full mt-2 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition active:scale-95" style={{ background: `${palette.coral}18`, color: palette.coral, border: `1px solid ${palette.coral}33` }}>
            <LogOut size={14} />
            {t('signOut')}
          </button>

          <div className="mt-6 text-center">
            <p className="text-[10px]" style={{ color: palette.muted }}>Save It v0.3.0</p>
            <p className="text-[10px] mt-0.5" style={{ color: palette.muted }}>{t('madeWith')} ❤</p>
          </div>
        </div>
      </div>

      {profileOpen && <ProfileModal user={user} onClose={() => setProfileOpen(false)} onSave={(u) => { setUser(u); setProfileOpen(false); }} />}
      {paywallOpen && <PaywallModal isPro={isPro} onClose={() => setPaywallOpen(false)} onSubscribe={() => setIsPro(true)} onCancel={() => setIsPro(false)} />}
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      {rateOpen && <RateModal onClose={() => setRateOpen(false)} />}
      {infoModal && <InfoModal title={infoModal.title} body={infoModal.body} onClose={() => setInfoModal(null)} />}
    </>
  );
}

function DrawerSection({ title, children }) {
  const { palette } = useApp();
  return (
    <div className="mb-5">
      <h3 className="text-[10px] uppercase tracking-widest font-bold mb-2 px-2" style={{ color: palette.muted, letterSpacing: '0.14em' }}>{title}</h3>
      <Card padding="none">{children}</Card>
    </div>
  );
}

function DrawerItem({ Icon, label, children, chevron, onClick }) {
  const { palette, dir } = useApp();
  const inner = (
    <>
      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${palette.emerald}1F`, color: palette.emerald }}>
        <Icon size={14} strokeWidth={1.75} />
      </div>
      <span className="text-sm flex-1 font-medium text-start" style={{ color: palette.ink }}>{label}</span>
      {children}
      {chevron && <ChevronLeft size={14} style={{ color: palette.muted, transform: dir === 'rtl' ? 'rotate(0)' : 'rotate(180deg)' }} />}
    </>
  );
  if (onClick) {
    return (
      <button onClick={onClick} className="w-full flex items-center gap-3 px-3.5 py-3 transition active:scale-95" style={{ borderBottom: `1px solid ${palette.borderSoft}`, background: 'transparent' }}>
        {inner}
      </button>
    );
  }
  return (
    <div className="flex items-center gap-3 px-3.5 py-3" style={{ borderBottom: `1px solid ${palette.borderSoft}` }}>
      {inner}
    </div>
  );
}

function DrawerToggle({ Icon, label, value, onChange }) {
  const { palette } = useApp();
  return (
    <DrawerItem Icon={Icon} label={label}>
      <button onClick={onChange} className="relative w-10 h-6 rounded-full transition" style={{ background: value ? palette.emerald : palette.border }}>
        <span className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all" style={{ left: value ? '20px' : '2px', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
      </button>
    </DrawerItem>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MODALS — all preserved + new ones for goals/income
// ═══════════════════════════════════════════════════════════════════════════
function PresetModal({ onClose, onApply }) {
  const { palette, t, lang } = useApp();
  const [selected, setSelected] = useState(null);
  const presets = buildPresets(palette);
  return (
    <ModalShell title={t('presetTitle')} onClose={onClose}>
      <p className="text-xs mb-4 leading-relaxed" style={{ color: palette.inkSoft }}>{t('presetDesc')}</p>
      <div className="space-y-2 mb-5">
        {Object.entries(presets).map(([key, p]) => {
          const isSelected = selected === key;
          const Icon = p.IconC;
          const presetMeta = I18N[lang].presets[key];
          return (
            <button key={key} onClick={() => setSelected(key)} className="w-full flex items-start gap-3 p-3.5 rounded-2xl text-start transition"
              style={{ background: isSelected ? `${palette.emerald}14` : palette.surfaceWarm, border: `1.5px solid ${isSelected ? palette.emerald : 'transparent'}` }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${palette.emerald}1F`, color: palette.emerald }}>
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between mb-0.5">
                  <span className="text-sm font-bold" style={{ color: palette.ink }}>{presetMeta.label}</span>
                  <span className="text-[11px]" style={{ color: palette.muted, fontVariantNumeric: 'tabular-nums' }}>{toNIS(p.incomeAmount).toLocaleString()} ₪</span>
                </div>
                <p className="text-xs mb-1.5" style={{ color: palette.inkSoft }}>{presetMeta.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {p.categories.slice(0, 5).map((c, i) => (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold" style={{ background: `${c.color}22`, color: c.color }}>{tn(c.nameKey, lang)}</span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-[10px] mb-3 text-center" style={{ color: palette.muted }}>{t('presetWarn')}</p>
      <PrimaryButton onClick={() => selected && onApply(selected)} disabled={!selected}>{t('applyPreset')}</PrimaryButton>
    </ModalShell>
  );
}

function AddCategoryModal({ onClose, onAdd }) {
  const { palette, t } = useApp();
  const [name, setName] = useState('');
  const [iconName, setIconName] = useState('shopping');
  const [budget, setBudget] = useState('');
  const [color, setColor] = useState(palette.coral);
  const colors = [palette.coral, palette.gold, palette.plum, palette.teal, palette.sage];
  const submit = () => {
    if (!name.trim() || !budget) return;
    onAdd({ id: `cat-${Date.now()}`, name: name.trim(), nameKey: name.trim(), iconName, monthlyBudget: Number(budget) * 100, color });
  };
  return (
    <ModalShell title={t('newCategory')} onClose={onClose}>
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('categoryName')}</label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-4" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('monthlyBudget')}</label>
      <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="500" className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-4" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
      <label className="block text-xs mb-2 font-semibold" style={{ color: palette.muted }}>{t('iconLabel')}</label>
      <div className="grid grid-cols-7 gap-2 mb-4">
        {ICON_OPTIONS.map((key) => {
          const Icon = ICON_MAP[key];
          const active = iconName === key;
          return (
            <button key={key} onClick={() => setIconName(key)} className="aspect-square rounded-xl flex items-center justify-center transition" style={{ background: active ? color + '22' : palette.surfaceWarm, color: active ? color : palette.inkSoft, border: `1px solid ${active ? color : palette.border}` }}>
              <Icon size={16} strokeWidth={1.75} />
            </button>
          );
        })}
      </div>
      <label className="block text-xs mb-2 font-semibold" style={{ color: palette.muted }}>{t('colorLabel')}</label>
      <div className="flex gap-2 mb-6">
        {colors.map((c) => (
          <button key={c} onClick={() => setColor(c)} className="w-8 h-8 rounded-full transition" style={{ background: c, outline: color === c ? `2px solid ${palette.ink}` : 'none', outlineOffset: '2px' }} />
        ))}
      </div>
      <PrimaryButton onClick={submit} disabled={!name.trim() || !budget}>{t('createCategory')}</PrimaryButton>
    </ModalShell>
  );
}

function EditIncomeModal({ current, onClose, onSave }) {
  const { palette, t } = useApp();
  const [value, setValue] = useState(toNIS(current).toString());
  const submit = () => { const n = Number(value); if (!isFinite(n) || n < 0) return; onSave(Math.round(n * 100)); };
  return (
    <ModalShell title={t('editIncome')} onClose={onClose}>
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('netIncome')}</label>
      <input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="w-full rounded-xl px-4 py-3 text-base outline-none mb-2" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} autoFocus />
      <p className="text-[11px] mb-6" style={{ color: palette.muted }}>{t('incomeHint')}</p>
      <PrimaryButton onClick={submit}>{t('save')}</PrimaryButton>
    </ModalShell>
  );
}

function AddIncomeModal({ onClose, onAdd }) {
  const { palette, t } = useApp();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('salary');
  const [dayOfMonth, setDayOfMonth] = useState('10');
  const sources = ['salary', 'freelance', 'dividends', 'other'];
  const submit = () => {
    if (!name.trim() || !amount) return;
    onAdd({ source, name: name.trim(), nameEn: name.trim(), amount: Math.round(Number(amount) * 100), dayOfMonth: Number(dayOfMonth) });
  };
  return (
    <ModalShell title={t('addIncome')} onClose={onClose}>
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('name')}</label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-3" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('amount')} (₪)</label>
      <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-3" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('dayOfMonth')}</label>
      <input type="number" min="1" max="28" value={dayOfMonth} onChange={(e) => setDayOfMonth(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-3" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
      <label className="block text-xs mb-2 font-semibold" style={{ color: palette.muted }}>Source</label>
      <div className="grid grid-cols-4 gap-2 mb-6">
        {sources.map((s) => (
          <button key={s} onClick={() => setSource(s)} className="py-2 rounded-xl text-xs font-bold" style={{ background: source === s ? palette.emerald : palette.surfaceWarm, color: source === s ? '#FFFFFF' : palette.inkSoft }}>{t(s)}</button>
        ))}
      </div>
      <PrimaryButton onClick={submit} disabled={!name.trim() || !amount}>{t('save')}</PrimaryButton>
    </ModalShell>
  );
}

function AddGoalModal({ onClose, onAdd }) {
  const { palette, t } = useApp();
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [monthlyContribution, setMonthlyContribution] = useState('');
  const [iconName, setIconName] = useState('target');
  const [priority, setPriority] = useState('medium');
  const [color, setColor] = useState(palette.emerald);
  const colors = [palette.emerald, palette.coral, palette.gold, palette.plum, palette.teal];
  const submit = () => {
    if (!name.trim() || !targetAmount || !targetDate) return;
    onAdd({
      name: name.trim(), nameEn: name.trim(), iconName, color, priority,
      targetAmount: Math.round(Number(targetAmount) * 100),
      currentAmount: 0,
      targetDate,
      monthlyContribution: monthlyContribution ? Math.round(Number(monthlyContribution) * 100) : 0,
    });
  };
  return (
    <ModalShell title={t('newGoal')} onClose={onClose}>
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('goalName')}</label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-3" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('targetAmount')} (₪)</label>
          <input type="number" value={targetAmount} onChange={(e) => setTargetAmount(e.target.value)} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
        </div>
        <div>
          <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('targetDate')}</label>
          <input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
        </div>
      </div>
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('monthlyContribution')} (₪)</label>
      <input type="number" value={monthlyContribution} onChange={(e) => setMonthlyContribution(e.target.value)} placeholder="500" className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-3" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
      <label className="block text-xs mb-2 font-semibold" style={{ color: palette.muted }}>{t('priority')}</label>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {['high', 'medium', 'low'].map((p) => (
          <button key={p} onClick={() => setPriority(p)} className="py-2 rounded-xl text-xs font-bold" style={{ background: priority === p ? palette.ink : palette.surfaceWarm, color: priority === p ? palette.bg : palette.inkSoft }}>{t(p)}</button>
        ))}
      </div>
      <label className="block text-xs mb-2 font-semibold" style={{ color: palette.muted }}>{t('iconLabel')}</label>
      <div className="grid grid-cols-7 gap-2 mb-3">
        {ICON_OPTIONS.slice(0, 14).map((key) => {
          const Icon = ICON_MAP[key];
          const active = iconName === key;
          return (
            <button key={key} onClick={() => setIconName(key)} className="aspect-square rounded-xl flex items-center justify-center" style={{ background: active ? color + '22' : palette.surfaceWarm, color: active ? color : palette.inkSoft, border: `1px solid ${active ? color : palette.border}` }}>
              <Icon size={16} strokeWidth={1.75} />
            </button>
          );
        })}
      </div>
      <label className="block text-xs mb-2 font-semibold" style={{ color: palette.muted }}>{t('colorLabel')}</label>
      <div className="flex gap-2 mb-6">
        {colors.map((c) => (
          <button key={c} onClick={() => setColor(c)} className="w-8 h-8 rounded-full" style={{ background: c, outline: color === c ? `2px solid ${palette.ink}` : 'none', outlineOffset: '2px' }} />
        ))}
      </div>
      <PrimaryButton onClick={submit} disabled={!name.trim() || !targetAmount || !targetDate}>{t('addGoal')}</PrimaryButton>
    </ModalShell>
  );
}

function LogExpenseModal({ category, preselectedSubId, onClose, onLog }) {
  const { palette, t, lang } = useApp();
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [subId, setSubId] = useState(preselectedSubId || category.subcategories[0]?.id);
  const submit = () => {
    const n = Number(amount);
    if (!isFinite(n) || n <= 0 || !subId) return;
    const dateISO = new Date(date + 'T12:00:00').toISOString();
    onLog({ amount: Math.round(n * 100), subcategoryId: subId, description: description.trim(), date: dateISO });
  };
  return (
    <ModalShell title={`${t('expenseIn')}${tn(category.nameKey, lang)}`} onClose={onClose}>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('amountLabel')}</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="35" className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} autoFocus />
        </div>
        <div>
          <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('date')}</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} max={new Date().toISOString().slice(0, 10)} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
        </div>
      </div>
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('description')}</label>
      <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-3" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
      <label className="block text-xs mb-2 font-semibold" style={{ color: palette.muted }}>{t('subcategoryLabel')}</label>
      <div className="space-y-1.5 mb-6">
        {category.subcategories.map((s) => (
          <button key={s.id} onClick={() => setSubId(s.id)} className="w-full flex items-center justify-between text-sm px-4 py-2.5 rounded-xl text-start" style={{ background: subId === s.id ? category.color + '22' : palette.surfaceWarm, color: palette.ink, border: `1px solid ${subId === s.id ? category.color : palette.border}` }}>
            <span className="font-medium">{tn(s.nameKey, lang)}</span>
          </button>
        ))}
      </div>
      <PrimaryButton onClick={submit} disabled={!amount || !subId}>{t('logExpense')}</PrimaryButton>
    </ModalShell>
  );
}

function DeleteConfirmModal({ category, onClose, onConfirm }) {
  const { palette, t, lang } = useApp();
  return (
    <ModalShell title={t('deleteCategoryTitle')} onClose={onClose}>
      <div className="flex items-center gap-3 mb-4 p-3 rounded-2xl" style={{ background: palette.surfaceWarm }}>
        <CategoryIcon iconName={category.iconName} color={category.color} />
        <div>
          <p className="text-sm font-bold" style={{ color: palette.ink }}>{tn(category.nameKey, lang)}</p>
          <p className="text-xs" style={{ color: palette.muted }}>{category.subcategories.length} {t('subcatsCount')} · {fmt(category.monthlyBudget)} ₪ {t('budgetLabel')}</p>
        </div>
      </div>
      <p className="text-sm mb-6" style={{ color: palette.inkSoft, lineHeight: 1.5 }}>{t('historyKept')}</p>
      <div className="flex gap-2">
        <SecondaryButton onClick={onClose}>{t('cancel')}</SecondaryButton>
        <button onClick={onConfirm} className="flex-1 py-3 rounded-2xl font-bold text-sm" style={{ background: palette.coral, color: '#FFFFFF' }}>{t('delete')}</button>
      </div>
    </ModalShell>
  );
}

function TransactionsModal({ category, subcategory, transactions, spent, onAdd, onDelete, onClose }) {
  const { palette, t, lang } = useApp();
  const [adding, setAdding] = useState(false);
  const [newAmount, setNewAmount] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDate, setNewDate] = useState(new Date().toISOString().slice(0, 10));

  const pct = Math.min(100, (spent / subcategory.budget) * 100);
  const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  const submit = () => {
    const n = Number(newAmount);
    if (!isFinite(n) || n <= 0) return;
    const dateISO = new Date(newDate + 'T12:00:00').toISOString();
    onAdd(Math.round(n * 100), newDesc.trim(), dateISO);
    setNewAmount(''); setNewDesc(''); setNewDate(new Date().toISOString().slice(0, 10)); setAdding(false);
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return t('today');
    const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
    if (d.toDateString() === yesterday.toDateString()) return t('yesterday');
    return `${d.getDate()}.${d.getMonth() + 1}`;
  };

  return (
    <ModalShell title={tn(subcategory.nameKey, lang)} subtitle={`${t('in')} ${tn(category.nameKey, lang)}`} onClose={onClose}>
      <div className="rounded-2xl p-4 mb-4" style={{ background: palette.surfaceWarm }}>
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-xs font-semibold" style={{ color: palette.muted }}>{t('spent')}</span>
          <span className="text-sm font-bold" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(spent)} / {fmt(subcategory.budget)} ₪</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: palette.border }}>
          <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${category.color} 0%, ${category.color}DD 100%)` }} />
        </div>
      </div>

      {!adding ? (
        <PrimaryButton icon={Plus} onClick={() => setAdding(true)}>{t('addTransaction')}</PrimaryButton>
      ) : (
        <Card padding="md" className="space-y-2" style={{ background: palette.surfaceWarm, border: `1px solid ${palette.border}` }}>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] mb-1 block font-semibold" style={{ color: palette.muted }}>{t('amount')}</label>
              <input type="number" value={newAmount} onChange={(e) => setNewAmount(e.target.value)} placeholder="₪" autoFocus className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surface, color: palette.ink, border: `1px solid ${palette.border}`, fontVariantNumeric: 'tabular-nums' }} />
            </div>
            <div>
              <label className="text-[10px] mb-1 block font-semibold" style={{ color: palette.muted }}>{t('date')}</label>
              <input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} max={new Date().toISOString().slice(0, 10)} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surface, color: palette.ink, border: `1px solid ${palette.border}` }} />
            </div>
          </div>
          <div>
            <label className="text-[10px] mb-1 block font-semibold" style={{ color: palette.muted }}>{t('description')}</label>
            <input type="text" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} className="w-full rounded-xl px-3 py-2.5 text-sm outline-none" style={{ background: palette.surface, color: palette.ink, border: `1px solid ${palette.border}` }} />
          </div>
          <div className="flex gap-2 pt-1">
            <SecondaryButton onClick={() => { setAdding(false); setNewAmount(''); setNewDesc(''); setNewDate(new Date().toISOString().slice(0, 10)); }}>{t('cancel')}</SecondaryButton>
            <PrimaryButton onClick={submit} disabled={!newAmount}>{t('save')}</PrimaryButton>
          </div>
        </Card>
      )}

      {sorted.length === 0 ? (
        <EmptyState Icon={ReceiptIcon} title={t('noTransactions')} description={t('noTransactionsDesc')} />
      ) : (
        <div className="space-y-1.5 mt-3">
          {sorted.map((tx) => (
            <div key={tx.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: palette.surfaceWarm, opacity: tx.source === 'recurring' ? 0.85 : 1 }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${category.color}1A`, color: category.color }}>
                {tx.source === 'recurring' ? <Repeat size={11} strokeWidth={2} /> : <ReceiptIcon size={11} strokeWidth={2} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold truncate" style={{ color: palette.ink }}>
                    {tx.description || (tx.source === 'recurring' ? t('sourceRecurring') : '—')}
                  </span>
                  <span className="text-sm font-bold shrink-0" style={{ color: palette.ink, fontVariantNumeric: 'tabular-nums' }}>{fmt(tx.amount)} ₪</span>
                </div>
                <span className="text-[10px]" style={{ color: palette.muted }}>{formatDate(tx.date)}</span>
              </div>
              {tx.source !== 'recurring' && (
                <button onClick={() => onDelete(tx.id)} className="p-1 shrink-0" style={{ color: palette.coral, opacity: 0.7 }}>
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </ModalShell>
  );
}


// ═══════════════════════════════════════════════════════════════════════════
// AUTH SCREEN — sign in / sign up
// ═══════════════════════════════════════════════════════════════════════════
function AuthScreen({ onSignIn }) {
  const { palette, t, displayFont } = useApp();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  return (
    <div className="relative min-h-screen flex flex-col justify-center px-7 pb-10">
      <Aurora />
      <div className="relative" style={{ zIndex: 1 }}>
        <div className="flex flex-col items-center mb-9">
          <div className="w-16 h-16 rounded-3xl flex items-center justify-center relative overflow-hidden mb-4" style={{ background: palette.heroGrad, boxShadow: `0 12px 36px -8px ${palette.emeraldGlow}` }}>
            <div style={{ position: 'absolute', top: 0, left: 6, right: 6, height: 1, background: palette.goldLine }} />
            <Sprout size={26} strokeWidth={2} color={palette.goldLight} />
          </div>
          <p style={{ fontFamily: "'Suez One', serif", fontSize: 28, color: palette.ink }}>Save It</p>
          <p className="text-xs mt-1" style={{ color: palette.muted }}>{t('authTagline')}</p>
        </div>

        <h1 className="mb-5 text-center" style={{ fontFamily: displayFont, fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: palette.ink }}>
          {mode === 'signin' ? t('welcomeBack') : t('signUpCta')}
        </h1>

        <div className="space-y-2.5 mb-4">
          {mode === 'signup' && (
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('fullName')} className="w-full rounded-2xl px-4 py-3.5 text-sm outline-none" style={{ background: palette.surface, color: palette.ink, border: `1px solid ${palette.border}` }} />
          )}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('email')} className="w-full rounded-2xl px-4 py-3.5 text-sm outline-none" style={{ background: palette.surface, color: palette.ink, border: `1px solid ${palette.border}` }} />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t('password')} onKeyDown={(e) => e.key === 'Enter' && onSignIn()} className="w-full rounded-2xl px-4 py-3.5 text-sm outline-none" style={{ background: palette.surface, color: palette.ink, border: `1px solid ${palette.border}` }} />
        </div>

        <PrimaryButton onClick={onSignIn} size="lg">
          {mode === 'signin' ? t('signInCta') : t('signUpCta')}
        </PrimaryButton>

        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px" style={{ background: palette.border }} />
          <span className="text-[11px]" style={{ color: palette.muted }}>{t('or')}</span>
          <div className="flex-1 h-px" style={{ background: palette.border }} />
        </div>

        <button onClick={onSignIn} className="w-full py-3.5 rounded-full text-sm font-bold transition active:scale-95" style={{ background: palette.ink, color: palette.bg }}>
          {t('continueApple')}
        </button>

        <p className="text-center text-xs mt-6" style={{ color: palette.muted }}>
          {mode === 'signin' ? t('noAccount') : t('haveAccount')}{' '}
          <button onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')} className="font-bold underline" style={{ color: palette.emerald }}>
            {mode === 'signin' ? t('signUpCta') : t('signInCta')}
          </button>
        </p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// NOTIFICATIONS PANEL
// ═══════════════════════════════════════════════════════════════════════════
function NotificationsPanel({ notifs, setNotifs, onClose }) {
  const { palette, t, lang } = useApp();
  const markAll = () => setNotifs(notifs.map((n) => ({ ...n, read: true })));
  const toggleRead = (id) => setNotifs(notifs.map((n) => n.id === id ? { ...n, read: true } : n));
  const unreadCount = notifs.filter((n) => !n.read).length;

  return (
    <ModalShell title={t('notifTitle')} subtitle={unreadCount > 0 ? `${unreadCount} ${lang === 'he' ? 'חדשות' : 'new'}` : undefined} onClose={onClose}>
      {notifs.length === 0 ? (
        <EmptyState Icon={Bell} title={t('noNotifications')} />
      ) : (
        <>
          {unreadCount > 0 && (
            <button onClick={markAll} className="w-full mb-3 py-2 rounded-full text-xs font-bold transition active:scale-95" style={{ background: palette.mint, color: palette.emerald }}>
              {t('markAllRead')}
            </button>
          )}
          <div className="space-y-2">
            {notifs.map((n) => (
              <button key={n.id} onClick={() => toggleRead(n.id)} className="w-full text-start flex items-start gap-3 p-3.5 rounded-2xl transition active:scale-95" style={{ background: n.read ? palette.surfaceWarm : palette.mint, border: `1px solid ${n.read ? palette.borderSoft : palette.emerald + '33'}` }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: n.read ? palette.surface : `${palette.emerald}22`, color: n.read ? palette.muted : palette.emerald }}>
                  <Bell size={14} strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-bold truncate" style={{ color: palette.ink }}>{lang === 'he' ? n.title : n.titleEn}</p>
                    <span className="text-[10px] shrink-0" style={{ color: palette.muted }}>{lang === 'he' ? n.time : n.timeEn}</span>
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: palette.inkSoft }}>{lang === 'he' ? n.body : n.bodyEn}</p>
                </div>
                {!n.read && <span className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: palette.emerald }} />}
              </button>
            ))}
          </div>
        </>
      )}
    </ModalShell>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PROFILE / PAYWALL / INFO / CONTACT / RATE MODALS
// ═══════════════════════════════════════════════════════════════════════════
function ProfileModal({ user, onClose, onSave }) {
  const { palette, t } = useApp();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  return (
    <ModalShell title={t('profile')} onClose={onClose}>
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('fullName')}</label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-3" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
      <label className="block text-xs mb-1.5 font-semibold" style={{ color: palette.muted }}>{t('email')}</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-6" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} />
      <PrimaryButton onClick={() => onSave({ name: name.trim() || user.name, email: email.trim() || user.email })}>{t('save')}</PrimaryButton>
    </ModalShell>
  );
}

function PaywallModal({ isPro, onClose, onSubscribe, onCancel }) {
  const { palette, t, lang } = useApp();
  const [plan, setPlan] = useState('yearly');
  const [done, setDone] = useState(false);

  if (isPro && !done) {
    return (
      <ModalShell title={t('managePlan')} onClose={onClose}>
        <div className="rounded-2xl p-4 mb-4 flex items-center gap-3" style={{ background: palette.mint, border: `1px solid ${palette.emerald}44` }}>
          <Crown size={20} style={{ color: palette.emerald }} />
          <div>
            <p className="text-sm font-bold" style={{ color: palette.ink }}>{t('planActive')}</p>
            <p className="text-[11px]" style={{ color: palette.inkSoft }}>Save It Pro · {lang === 'he' ? 'שנתי' : 'Yearly'}</p>
          </div>
        </div>
        <SecondaryButton onClick={() => { onCancel(); onClose(); }}>{t('cancelPlan')}</SecondaryButton>
      </ModalShell>
    );
  }

  if (done) {
    return (
      <ModalShell title=" " onClose={onClose}>
        <div className="text-center py-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: palette.mint, color: palette.emerald, boxShadow: `0 0 32px ${palette.emeraldGlow}` }}>
            <Crown size={26} strokeWidth={2} />
          </div>
          <p className="text-lg font-bold mb-2" style={{ color: palette.ink }}>{t('proThanks')}</p>
          <p className="text-xs mb-6" style={{ color: palette.muted }}>{t('trialNote')}</p>
          <PrimaryButton onClick={onClose}>{t('close')}</PrimaryButton>
        </div>
      </ModalShell>
    );
  }

  const plans = [
    { id: 'monthly', label: t('proMonthly'), price: '₪19.90', per: lang === 'he' ? '/ חודש' : '/ mo' },
    { id: 'yearly', label: t('proYearly'), price: '₪149.90', per: lang === 'he' ? '/ שנה' : '/ yr', badge: lang === 'he' ? 'חיסכון 37%' : 'Save 37%' },
  ];

  return (
    <ModalShell title="Save It Pro" onClose={onClose}>
      <div className="space-y-2 mb-4">
        {[t('proFeature1'), t('proFeature2'), t('proFeature3')].map((f) => (
          <div key={f} className="flex items-center gap-2.5">
            <CheckCircle2 size={15} style={{ color: palette.emerald }} />
            <span className="text-sm" style={{ color: palette.ink }}>{f}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 mb-5">
        {plans.map((p) => {
          const active = plan === p.id;
          return (
            <button key={p.id} onClick={() => setPlan(p.id)} className="rounded-2xl p-3.5 text-start transition active:scale-95 relative" style={{ background: active ? palette.mint : palette.surfaceWarm, border: `1.5px solid ${active ? palette.emerald : palette.border}` }}>
              {p.badge && <span className="absolute -top-2 start-3 text-[9px] px-2 py-0.5 rounded-full font-bold" style={{ background: palette.gold, color: '#0A2E21' }}>{p.badge}</span>}
              <p className="text-xs font-bold mb-1" style={{ color: palette.ink }}>{p.label}</p>
              <p className="text-base font-bold" style={{ color: active ? palette.emerald : palette.ink, fontVariantNumeric: 'tabular-nums' }}>{p.price}<span className="text-[10px] font-medium" style={{ color: palette.muted }}> {p.per}</span></p>
            </button>
          );
        })}
      </div>
      <PrimaryButton icon={Crown} onClick={() => { onSubscribe(); setDone(true); }}>{t('startTrial')}</PrimaryButton>
      <p className="text-center text-[10px] mt-3" style={{ color: palette.muted }}>{t('trialNote')}</p>
    </ModalShell>
  );
}

function InfoModal({ title, body, onClose }) {
  const { palette, t } = useApp();
  return (
    <ModalShell title={title} onClose={onClose}>
      <p className="text-sm leading-relaxed mb-6" style={{ color: palette.inkSoft }}>{body}</p>
      <SecondaryButton onClick={onClose}>{t('close')}</SecondaryButton>
    </ModalShell>
  );
}

function ContactModal({ onClose }) {
  const { palette, t } = useApp();
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <ModalShell title=" " onClose={onClose}>
        <div className="text-center py-6">
          <div className="w-14 h-14 mx-auto mb-3 rounded-full flex items-center justify-center" style={{ background: palette.mint, color: palette.emerald }}>
            <CheckCircle2 size={24} strokeWidth={2} />
          </div>
          <p className="text-base font-bold mb-5" style={{ color: palette.ink }}>{t('messageSent')}</p>
          <PrimaryButton onClick={onClose}>{t('close')}</PrimaryButton>
        </div>
      </ModalShell>
    );
  }
  return (
    <ModalShell title={t('contact')} onClose={onClose}>
      <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={t('messagePh')} rows={4} className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-4 resize-none" style={{ background: palette.surfaceWarm, color: palette.ink, border: `1px solid ${palette.border}` }} autoFocus />
      <PrimaryButton icon={Send} onClick={() => msg.trim() && setSent(true)} disabled={!msg.trim()}>{t('send')}</PrimaryButton>
    </ModalShell>
  );
}

function RateModal({ onClose }) {
  const { palette, t } = useApp();
  const [stars, setStars] = useState(0);
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <ModalShell title=" " onClose={onClose}>
        <div className="text-center py-6">
          <p className="text-3xl mb-3">{'⭐'.repeat(stars)}</p>
          <p className="text-base font-bold mb-5" style={{ color: palette.ink }}>{t('thanksRate')}</p>
          <PrimaryButton onClick={onClose}>{t('close')}</PrimaryButton>
        </div>
      </ModalShell>
    );
  }
  return (
    <ModalShell title={t('rateUs')} onClose={onClose}>
      <p className="text-sm text-center mb-5" style={{ color: palette.inkSoft }}>{t('rateQuestion')}</p>
      <div className="flex justify-center gap-2 mb-6" dir="ltr">
        {[1, 2, 3, 4, 5].map((s) => (
          <button key={s} onClick={() => setStars(s)} className="transition active:scale-110" aria-label={`${s} stars`}>
            <Star size={32} strokeWidth={1.5} fill={s <= stars ? palette.gold : 'none'} style={{ color: s <= stars ? palette.gold : palette.muted }} />
          </button>
        ))}
      </div>
      <PrimaryButton onClick={() => stars > 0 && setDone(true)} disabled={stars === 0}>{t('send')}</PrimaryButton>
    </ModalShell>
  );
}
