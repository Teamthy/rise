# 🗺 Complete User Flow - Pact App

---

## 📊 Flow Overview

```
COMPLETE USER FLOW MAP

├── 1.  🌐 Landing & Discovery
├── 2.  📝 Registration & Onboarding
├── 3.  🔀 Mode Selection
├── 4.  🧘 Personal Mode Flows
│   ├── 4.1 Dashboard
│   ├── 4.2 Habit Tracking
│   ├── 4.3 Goal Setting
│   ├── 4.4 Journal
│   ├── 4.5 Mood Tracking
│   ├── 4.6 Focus Tools
│   ├── 4.7 Calendar
│   ├── 4.8 AI Coach
│   └── 4.9 Analytics
├── 5.  👥 Social Mode Flows
│   ├── 5.1 Home Feed
│   ├── 5.2 Create Space
│   ├── 5.3 Join Space
│   ├── 5.4 Space Dashboard
│   ├── 5.5 Shared Habits & Goals
│   ├── 5.6 Chat & Messaging
│   ├── 5.7 Video Calls
│   ├── 5.8 Watch Parties
│   ├── 5.9 Events & Calendar
│   ├── 5.10 Challenges
│   ├── 5.11 Nudge System
│   └── 5.12 Leaderboard
├── 6.  🔔 Notifications Flow
├── 7.  👤 Profile Flow
├── 8.  💳 Subscription & Billing
├── 9.  ⚙️  Settings Flow
├── 10. 🔐 Auth Edge Cases
└── 11. 🚨 Error & Edge Case Flows
```

---

# 1. 🌐 LANDING & DISCOVERY

```
ENTRY POINTS INTO THE APP

┌─────────────────────────────────────────────┐
│           HOW USERS FIND PACT               │
└─────────────────────────────────────────────┘

ENTRY POINT 1: Direct (Landing Page)
─────────────────────────────────────────
User visits pact.app
        │
        ▼
┌───────────────────────────────────┐
│         LANDING PAGE              │
│                                   │
│  Hero: "Grow alone. Thrive        │
│         together."                │
│                                   │
│  [Get Started Free]  [See How]   │
│                                   │
│  ↓ Scroll                        │
│  Problem statement                │
│  Solution overview                │
│  Feature highlights               │
│  Social proof                     │
│  Pricing preview                  │
│  Final CTA                        │
└───────────────────────────────────┘
        │
        ├── [Get Started Free] ──→ Register Flow
        ├── [See How] ──────────→ Demo Video Modal
        ├── [Login] ────────────→ Login Flow
        ├── [Pricing] ──────────→ Pricing Page
        └── [Blog] ────────────→ Blog

ENTRY POINT 2: Invite Link
─────────────────────────────────────────
User clicks: pact.app/join/abc123
        │
        ▼
┌───────────────────────────────────┐
│        INVITE LANDING PAGE        │
│                                   │
│  [Avatar] Alex invited you to    │
│  join "The Study Squad" on Pact  │
│                                   │
│  👥 4 members                     │
│  📚 Study Space                   │
│  🔥 Group streak: 12 days         │
│                                   │
│  "Join and get 1 month Pro FREE"  │
│                                   │
│  [Accept Invitation →]            │
│  [Learn more about Pact]          │
└───────────────────────────────────┘
        │
        ├── [Accept] ──→ Register Flow
        │               (invite code saved)
        └── [Learn more] → Landing Page

ENTRY POINT 3: Challenge Link
─────────────────────────────────────────
User clicks: pact.app/challenges/xyz
        │
        ▼
┌───────────────────────────────────┐
│       CHALLENGE PREVIEW PAGE      │
│                                   │
│  🏆 30-Day Morning Routine        │
│     Challenge                     │
│                                   │
│  📊 1,247 participants            │
│  📅 Ends in 18 days               │
│  🔥 Top streak: 28 days           │
│                                   │
│  Leaderboard preview (top 3)      │
│                                   │
│  [Join This Challenge →]          │
└───────────────────────────────────┘
        │
        └── [Join] ──→ Register Flow
                       (challenge saved)

ENTRY POINT 4: Share Card
─────────────────────────────────────────
User sees achievement card on Instagram
        │
        ▼
Clicks link in bio or story link
        │
        ▼
pact.app/u/alexsmith
        │
        ▼
┌───────────────────────────────────┐
│       PUBLIC PROFILE PAGE         │
│                                   │
│  [Avatar] Alex Smith              │
│  🏆 Level 7 Champion              │
│  🔥 45-day streak                 │
│  ⭐ 23 badges earned              │
│  ✅ 8 goals completed             │
│                                   │
│  Recent achievement:              │
│  "30-Day Fitness Streak 🔥"       │
│                                   │
│  [Join Pact - It's Free →]        │
└───────────────────────────────────┘
        │
        └── [Join Pact] ──→ Register Flow

ENTRY POINT 5: App Stores
─────────────────────────────────────────
User finds app in App Store / Play Store
        │
        ▼
Downloads app
        │
        ▼
Opens app for first time
        │
        ▼
Splash Screen (2 seconds)
        │
        ▼
Welcome Screen ──→ Register Flow
```

---

# 2. 📝 REGISTRATION & ONBOARDING

```
COMPLETE REGISTRATION FLOW

─────────────────────────────────────────
STEP 1: SIGN UP METHOD SELECTION
─────────────────────────────────────────
┌───────────────────────────────────┐
│           CREATE ACCOUNT          │
│                                   │
│  [G] Continue with Google         │
│  [🍎] Continue with Apple         │
│                                   │
│  ─────────── or ───────────       │
│                                   │
│  [📧] Continue with Email         │
│                                   │
│  Already have account? [Login]    │
└───────────────────────────────────┘
        │
        ├── Google OAuth ──→ Google Auth
        │                    ↓
        │                   Get profile data
        │                    ↓
        │                   Skip to Step 3
        │
        ├── Apple Sign In ─→ Apple Auth
        │                    ↓
        │                   Skip to Step 3
        │
        └── Email ─────────→ Step 2

─────────────────────────────────────────
STEP 2: EMAIL REGISTRATION
─────────────────────────────────────────
┌───────────────────────────────────┐
│        CREATE YOUR ACCOUNT        │
│                                   │
│  Full Name                        │
│  [                              ] │
│                                   │
│  Email Address                    │
│  [                              ] │
│                                   │
│  Password                         │
│  [                         👁   ] │
│  Must be 8+ chars, 1 number,      │
│  1 special character              │
│                                   │
│  ☐ I agree to Terms & Privacy    │
│                                   │
│  [Create Account →]               │
│                                   │
│  Already have account? [Login]    │
└───────────────────────────────────┘
        │
        ├── Validation errors ──→ Show inline errors
        │   ├── Name empty: "Please enter your name"
        │   ├── Invalid email: "Enter a valid email"
        │   ├── Weak password: "Password too weak"
        │   └── No terms: "Please accept terms"
        │
        └── Valid → API call → Step 3

─────────────────────────────────────────
STEP 3: EMAIL VERIFICATION
─────────────────────────────────────────
(Skip if Google/Apple OAuth)

┌───────────────────────────────────┐
│         CHECK YOUR EMAIL          │
│                                   │
│  📧                               │
│                                   │
│  We sent a code to               │
│  alex@gmail.com                   │
│                                   │
│  Enter 6-digit code:             │
│  [  ] [  ] [  ] [  ] [  ] [  ]  │
│                                   │
│  [Verify Email →]                 │
│                                   │
│  Didn't get it?                   │
│  [Resend code] (60s cooldown)     │
│  [Change email address]           │
└───────────────────────────────────┘
        │
        ├── Wrong code ──→ "Incorrect code. 
        │                   Try again (2 attempts left)"
        ├── Expired ────→ "Code expired. Resend?"
        └── Correct ───→ Step 4

─────────────────────────────────────────
STEP 4: USERNAME SELECTION
─────────────────────────────────────────
┌───────────────────────────────────┐
│         CHOOSE A USERNAME         │
│                                   │
│  This is your unique identity     │
│  on Pact                          │
│                                   │
│  @[                             ] │
│                                   │
│  ✅ alex_smith (available)        │
│  Suggestions:                     │
│  [alexsmith] [alex_s] [alex2024]  │
│                                   │
│  [Continue →]                     │
└───────────────────────────────────┘
        │
        ├── Username taken ──→ "Already taken.
        │                       Try these: [suggestions]"
        └── Available ──────→ Step 5

─────────────────────────────────────────
STEP 5: PROFILE SETUP
─────────────────────────────────────────
┌───────────────────────────────────┐
│          SET UP PROFILE           │
│         (Quick - 1 minute)        │
│                                   │
│  [  Upload Photo  ]               │
│  [  📷 Camera  ] [  🖼 Gallery  ] │
│  or skip for now                  │
│                                   │
│  Bio (optional)                   │
│  [                              ] │
│  "Describe yourself in a line"    │
│                                   │
│  Timezone                         │
│  [Auto-detected: WAT UTC+1    ▼]  │
│                                   │
│  [Continue →]                     │
│  [Skip for now]                   │
└───────────────────────────────────┘
        │
        └── Continue/Skip ──→ Step 6

─────────────────────────────────────────
STEP 6: MODE SELECTION (KEY MOMENT)
─────────────────────────────────────────
┌───────────────────────────────────┐
│      HOW WILL YOU USE PACT?       │
│                                   │
│  ┌─────────────────────────────┐  │
│  │      🧘 Personal Mode       │  │
│  │                             │  │
│  │  Just for me. Private.      │  │
│  │  Track habits, set goals,   │  │
│  │  journal & grow at my       │  │
│  │  own pace.                  │  │
│  │                             │  │
│  │  [Start Personal Mode →]    │  │
│  └─────────────────────────────┘  │
│                                   │
│  ┌─────────────────────────────┐  │
│  │      👥 Social Mode         │  │
│  │                             │  │
│  │  With others. Connected.    │  │
│  │  Stay accountable with      │  │
│  │  friends, family & team.    │  │
│  │                             │  │
│  │  [Start Social Mode →]      │  │
│  └─────────────────────────────┘  │
│                                   │
│  ✨ You can switch anytime        │
└───────────────────────────────────┘
        │
        ├── Personal ──→ Personal Onboarding
        └── Social ───→ Social Onboarding

─────────────────────────────────────────
STEP 7A: PERSONAL ONBOARDING
─────────────────────────────────────────

SCREEN 1: What to focus on
┌───────────────────────────────────┐
│    WHAT DO YOU WANT TO WORK ON?   │
│    (Select all that apply)        │
│                                   │
│  ☐ 💪 Build better habits        │
│  ☐ 🎯 Achieve my goals           │
│  ☐ 😊 Track my mood              │
│  ☐ 📔 Journal regularly          │
│  ☐ ⏱  Be more focused           │
│  ☐ 📅 Organize my time           │
│  ☐ 💼 Work productivity          │
│  ☐ 🏋️ Fitness & health           │
│                                   │
│  [Continue →] (select at least 1) │
└───────────────────────────────────┘
        │
        ▼

SCREEN 2: First habit (quick win)
┌───────────────────────────────────┐
│      CREATE YOUR FIRST HABIT      │
│                                   │
│  Popular habits to start with:    │
│                                   │
│  [🏃 Morning Run    ] ← tap to select
│  [💧 Drink Water   ]              │
│  [📚 Read 30 mins  ]              │
│  [🧘 Meditate      ]              │
│  [📝 Journal       ]              │
│  [💪 Workout       ]              │
│                                   │
│  [+ Create Custom Habit]          │
│                                   │
│  [Skip for now]                   │
└───────────────────────────────────┘
        │
        ├── Select template ──→ Quick config screen
        │   ┌─────────────────────────────────┐
        │   │  🏃 Morning Run                 │
        │   │  Frequency: Daily ▼             │
        │   │  Reminder: 7:00 AM 🔔           │
        │   │  [Add This Habit ✓]             │
        │   └─────────────────────────────────┘
        │
        └── Custom ──→ Full habit creation form
        │
        ▼

SCREEN 3: First goal
┌───────────────────────────────────┐
│       SET YOUR FIRST GOAL         │
│                                   │
│  What do you want to achieve      │
│  in the next 90 days?             │
│                                   │
│  Goal title                       │
│  [                              ] │
│  e.g. "Run a 5K"                  │
│                                   │
│  Category                         │
│  [💪 Fitness              ▼]      │
│                                   │
│  Target date                      │
│  [📅 3 months from today  ▼]      │
│                                   │
│  [Set This Goal →]                │
│  [Skip for now]                   │
└───────────────────────────────────┘
        │
        ▼

SCREEN 4: Enable notifications
┌───────────────────────────────────┐
│      STAY ON TRACK WITH           │
│        REMINDERS 🔔               │
│                                   │
│  Get notified to:                 │
│  ✅ Log your daily habits         │
│  ✅ Check your progress           │
│  ✅ Receive AI insights           │
│                                   │
│  [Enable Notifications →]         │
│  [Maybe Later]                    │
└───────────────────────────────────┘
        │
        ▼

SCREEN 5: All done! 🎉
┌───────────────────────────────────┐
│        YOU'RE ALL SET! 🎉         │
│                                   │
│  Here's what we've set up:       │
│  ✅ 1 habit ready to track        │
│  ✅ 1 goal to work toward         │
│  ✅ AI coach activated            │
│                                   │
│  🏆 You earned:                   │
│  "First Step" badge               │
│  +50 points                       │
│                                   │
│  [Go to Dashboard →]              │
└───────────────────────────────────┘
        │
        └── → Personal Dashboard

─────────────────────────────────────────
STEP 7B: SOCIAL ONBOARDING
─────────────────────────────────────────

SCREEN 1: Who do you want to connect with?
┌───────────────────────────────────┐
│   WHO DO YOU WANT TO GROW WITH?   │
│   (Select all that apply)         │
│                                   │
│  ☐ 👫 Friends                    │
│  ☐ 👔 Work team                  │
│  ☐ 👨‍👩‍👧 Family                  │
│  ☐ 📚 Study group                │
│  ☐ 💪 Fitness buddies            │
│  ☐ 💑 Partner/Spouse             │
│  ☐ 🎨 Creator community          │
│                                   │
│  [Continue →]                     │
└───────────────────────────────────┘
        │
        ▼

SCREEN 2: Create or join space
┌───────────────────────────────────┐
│   START WITH YOUR FIRST SPACE     │
│                                   │
│  ┌─────────────────────────────┐  │
│  │  ➕ Create a New Space      │  │
│  │  Set up a space and invite  │  │
│  │  your people                │  │
│  └─────────────────────────────┘  │
│                                   │
│  ┌─────────────────────────────┐  │
│  │  🔗 Join with Invite Link   │  │
│  │  Paste a link you received  │  │
│  └─────────────────────────────┘  │
│                                   │
│  [Set Up Later]                   │
└───────────────────────────────────┘
        │
        ├── Create ──→ Space Creation Flow
        ├── Join ────→ Paste link/code → Join space
        └── Later ───→ Social Home Feed

SCREEN 3: (If creating space)
┌───────────────────────────────────┐
│         CREATE YOUR SPACE         │
│                                   │
│  Space Name                       │
│  [                              ] │
│                                   │
│  Space Type                       │
│  [👫 Friends              ▼]      │
│                                   │
│  [Create Space →]                 │
└───────────────────────────────────┘
        │
        ▼

SCREEN 4: Invite members
┌───────────────────────────────────┐
│      INVITE YOUR PEOPLE 👥        │
│                                   │
│  The Squad is ready!              │
│  Now invite your crew:            │
│                                   │
│  [📋 Copy Invite Link]            │
│  [📱 Share via WhatsApp]          │
│  [📧 Send Email Invites]          │
│  [📷 Show QR Code]                │
│                                   │
│  Or search by username:           │
│  [@                             ] │
│                                   │
│  [Done - Go to Space →]           │
└───────────────────────────────────┘
        │
        └── → Social Home Feed / Space Dashboard

─────────────────────────────────────────
SPECIAL: ONBOARDING IF INVITED
─────────────────────────────────────────
User clicked invite link from friend

After registration (Steps 1-5):

┌───────────────────────────────────┐
│      YOU'VE BEEN INVITED! 🎉      │
│                                   │
│  [Avatar] Alex Smith              │
│  invited you to join              │
│                                   │
│  👥 "The Study Squad"             │
│  4 members · Study Space          │
│                                   │
│  You'll get 1 month Pro FREE      │
│  for joining via invite 🎁        │
│                                   │
│  [Join The Study Squad →]         │
│  [Maybe Later]                    │
└───────────────────────────────────┘
        │
        ├── Join ──→ Auto-join space
        │           → Space Dashboard
        │           → Pro activated
        └── Later → Mode Selection (Step 6)
```

---

# 3. 🔀 MODE SWITCHING FLOW

```
SWITCHING BETWEEN MODES

─────────────────────────────────────────
SWITCHING FROM PERSONAL → SOCIAL
─────────────────────────────────────────
User taps "👥 Social" in mode switcher
        │
        ▼
┌──────────────────────────────────────┐
│  (If first time switching to Social) │
│                                      │
│  👥 WELCOME TO SOCIAL MODE           │
│                                      │
│  Connect and grow with the           │
│  people who matter most.             │
│                                      │
│  ✅ Create spaces for every          │
│     circle of your life              │
│  ✅ Track habits together            │
│  ✅ Video calls & watch parties      │
│  ✅ Friendly challenges              │
│                                      │
│  [Set Up Social Mode →]              │
│  [Explore First]                     │
└──────────────────────────────────────┘
        │
        ├── Set Up → Social Onboarding
        └── Explore → Social Home Feed
                      (empty state with CTAs)

SWITCHING FROM SOCIAL → PERSONAL
─────────────────────────────────────────
User taps "🧘 Personal" in mode switcher
        │
        ▼
Instant switch (no confirmation needed)
        │
        ▼
Personal Dashboard loads
(with subtle animation)

SWITCHING ANIMATION:
─────────────────────────────────────────
Personal → Social: Slide right
Social → Personal: Slide left
Duration: 300ms ease-in-out
Color shift: Personal (deep purple)
             → Social (deep blue)
```

---

# 4. 🧘 PERSONAL MODE FLOWS

## 4.1 Personal Dashboard

```
PERSONAL DASHBOARD FLOW

Open app → Personal Mode
        │
        ▼
┌───────────────────────────────────────────┐
│  PERSONAL DASHBOARD                       │
│  ─────────────────────────────────────── │
│  Good morning, Alex ☀️  Monday Nov 18     │
│                                           │
│  STATS ROW                                │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌─────────┐ │
│  │🔥 23 │ │3/5 ✅│ │4 🎯  │ │😊 7/10 │ │
│  │streak│ │today │ │goals │ │ mood   │ │
│  └──────┘ └──────┘ └──────┘ └─────────┘ │
│                                           │
│  TODAY'S HABITS                           │
│  ✅ Morning Run     [logged 7:23 AM]      │
│  ✅ Read 30 mins    [logged 8:15 AM]      │
│  ⬜ Drink 8 glasses [Tap to log]          │
│  ⬜ Meditate        [Tap to log]          │
│  ⬜ Journal         [Tap to log]          │
│                                           │
│  ACTIVE GOALS                             │
│  🎯 Run 5K      ████████░░ 80%           │
│  📚 Read 12 bks ████░░░░░░ 40%           │
│                                           │
│  AI COACH SAYS 🤖                         │
│  "You're doing great! Meditate before     │
│   5PM - your mood peaks after it."        │
│  [Chat with Coach →]                      │
│                                           │
│  UPCOMING                                 │
│  📅 Today 3PM: Team standup               │
│  📅 Thu: Goal deadline - Read 12 books   │
└───────────────────────────────────────────┘
        │
        ├── Tap habit ──────→ Habit Log Flow
        ├── Tap goal ───────→ Goal Detail Flow
        ├── Tap AI Coach ───→ AI Coach Flow
        ├── Tap upcoming ───→ Calendar Flow
        └── Tap stats ──────→ Analytics Flow
```

## 4.2 Habit Tracking Flow

```
COMPLETE HABIT FLOW

─────────────────────────────────────────
VIEWING HABITS LIST
─────────────────────────────────────────
Personal → Habits tab
        │
        ▼
┌───────────────────────────────────┐
│  MY HABITS                   [+] │
│  ─────────────────────────────── │
│  FILTER: [All▼] [Today] [Weekly] │
│                                   │
│  TODAY'S HABITS                   │
│  ─────────────────────────────── │
│  ✅ Morning Run                   │
│  🔥 23 days  📈 95%  [Details →]  │
│                                   │
│  ✅ Read 30 mins                  │
│  🔥 15 days  📈 87%  [Details →]  │
│                                   │
│  ⬜ Drink 8 glasses               │
│  🔥 7 days   📈 70%  [Log Now →]  │
│                                   │
│  ⬜ Meditate                      │
│  🔥 5 days   📈 60%  [Log Now →]  │
│                                   │
│  ALL HABITS (5 more)              │
│  [Show all habits ▼]              │
│                                   │
│  CATEGORIES                       │
│  💪 Fitness (2) 📚 Learning (1)  │
│  🧘 Wellness (2)                  │
└───────────────────────────────────┘
        │
        ├── [+] ──────────────→ Create Habit Flow
        ├── Tap habit ────────→ Habit Detail Flow
        └── [Log Now] ─────────→ Quick Log Flow

─────────────────────────────────────────
CREATE HABIT FLOW
─────────────────────────────────────────
Tap [+] on habits page
        │
        ▼
┌───────────────────────────────────┐
│      CREATE NEW HABIT             │
│                                   │
│  SCREEN 1: Basic Info             │
│                                   │
│  Habit Name                       │
│  [Morning Meditation            ] │
│                                   │
│  Description (optional)           │
│  [10 minutes of mindfulness     ] │
│                                   │
│  Icon  [🧘]  Color [●]           │
│  (icon picker popup)              │
│                                   │
│  Category                         │
│  [🧘 Wellness                 ▼] │
│                                   │
│  Difficulty                       │
│  ○ ★☆☆☆☆  ○ ★★☆☆☆  ● ★★★☆☆   │
│  Easy       Medium     Hard       │
│                                   │
│  [Next →]                         │
└───────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────┐
│      SCREEN 2: Schedule           │
│                                   │
│  Frequency                        │
│  ● Daily                          │
│  ○ Specific days                  │
│    [M][T][W][T][F][S][S]          │
│  ○ X times per week               │
│    [3 ▼] times                    │
│  ○ Monthly                        │
│                                   │
│  Target Type                      │
│  ● Simple (yes/no check-in)       │
│  ○ Count (e.g. drink 8 glasses)   │
│  ○ Duration (e.g. 30 minutes)     │
│  ○ Measurement (e.g. run 5km)     │
│                                   │
│  [Next →]  [← Back]               │
└───────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────┐
│      SCREEN 3: Reminders          │
│                                   │
│  Set a reminder?                  │
│  ● Yes  ○ No                      │
│                                   │
│  Reminder Time                    │
│  [  07  ] : [  00  ] [AM ▼]      │
│                                   │
│  Habit Stack (optional)           │
│  "Do this AFTER..."               │
│  [Select an existing habit ▼]     │
│  e.g. After Morning Run           │
│                                   │
│  [Next →]  [← Back]               │
└───────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────┐
│      SCREEN 4: Review & Create    │
│                                   │
│  🧘 Morning Meditation            │
│                                   │
│  📅 Daily                         │
│  🎯 Simple check-in               │
│  🔔 Reminder: 7:00 AM             │
│  🔗 After: Morning Run            │
│  ⭐ Difficulty: Medium            │
│                                   │
│  [Create Habit ✓]                 │
│  [← Edit]                         │
└───────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────┐
│        HABIT CREATED! 🎉          │
│                                   │
│  🧘 Morning Meditation            │
│  is ready to track                │
│                                   │
│  +10 points earned                │
│                                   │
│  [View Habit]  [Add Another]      │
│  [Back to Habits]                 │
└───────────────────────────────────┘

─────────────────────────────────────────
QUICK LOG FLOW (Most common action)
─────────────────────────────────────────
User taps habit to log (from dashboard
or habits list)
        │
        ▼

SIMPLE HABIT (yes/no):
┌───────────────────────────────────┐
│         LOG HABIT                 │
│                                   │
│  🧘 Morning Meditation            │
│                                   │
│  Did you do it today?             │
│                                   │
│  [✅ Yes, I did it!]              │
│                                   │
│  Add a note? (optional)           │
│  [                              ] │
│                                   │
│  Mood after?                      │
│  😢  😕  😐  🙂  😄              │
│                                   │
│  [Log & Close]                    │
└───────────────────────────────────┘
        │
        ▼
SUCCESS ANIMATION:
├── Checkmark bounce animation ✅
├── Streak counter increases 🔥
├── Points animation +10 ⭐
└── If milestone: Badge popup 🏆

MEASURABLE HABIT (count/duration):
┌───────────────────────────────────┐
│  💧 Drink 8 glasses               │
│                                   │
│  How many glasses today?          │
│                                   │
│  [- ] [ 6 ] [ +]                  │
│  ████████░░  6/8 glasses          │
│                                   │
│  [Log 6 glasses]                  │
└───────────────────────────────────┘

─────────────────────────────────────────
HABIT DETAIL FLOW
─────────────────────────────────────────
Tap habit → Details screen
        │
        ▼
┌───────────────────────────────────┐
│  ← Morning Run              [···]│
│                                   │
│  🏃 MORNING RUN                   │
│                                   │
│  🔥 23-day streak                 │
│  🏆 Best: 45 days                 │
│  📈 95% completion rate           │
│                                   │
│  THIS WEEK                        │
│  M  T  W  T  F  S  S             │
│  ✅ ✅ ✅ ✅ ✅ ⬜ ⬜            │
│                                   │
│  LAST 365 DAYS (Heatmap)          │
│  [GitHub-style contribution grid] │
│                                   │
│  RECENT LOGS                      │
│  Today 7:23 AM ✅ "Felt great!"   │
│  Yesterday 7:15 AM ✅             │
│  Nov 16 7:30 AM ✅ "Rainy but did"│
│                                   │
│  ANALYTICS                        │
│  Best day: Tuesday (98%)          │
│  Best time: 6-8 AM               │
│                                   │
│  [Log Today] [Share Streak]       │
└───────────────────────────────────┘
        │
        ├── [···] menu ──→ Edit / Share / Archive / Delete
        ├── [Log Today] → Quick Log Flow
        └── [Share Streak] → Share Card generated
                            → Share sheet opens
```

## 4.3 Goal Setting Flow

```
COMPLETE GOAL FLOW

─────────────────────────────────────────
GOALS LIST
─────────────────────────────────────────
┌───────────────────────────────────┐
│  MY GOALS                    [+] │
│                                   │
│  VIEW: [Board▼] [List] [Timeline] │
│                                   │
│  IN PROGRESS (3)                  │
│  ─────────────────────────────── │
│  🎯 Run a 5K race                 │
│  Due: Dec 15 · 80% ████████░░    │
│                                   │
│  📚 Read 12 books this year       │
│  Due: Dec 31 · 42% ████░░░░░░    │
│                                   │
│  💪 Lose 10kg                     │
│  Due: Mar 1  · 30% ███░░░░░░░    │
│                                   │
│  COMPLETED (5) [Show ▼]           │
│  NOT STARTED (2) [Show ▼]         │
│                                   │
│  [+ Add New Goal]                 │
└───────────────────────────────────┘

─────────────────────────────────────────
CREATE GOAL FLOW
─────────────────────────────────────────
[+] Add New Goal
        │
        ▼
SCREEN 1: What's the goal?
┌───────────────────────────────────┐
│        CREATE A GOAL              │
│                                   │
│  Goal Title                       │
│  [Run a 5K race                 ] │
│                                   │
│  Goal Type                        │
│  ● Outcome  (achieve a result)    │
│  ○ Process  (build a habit)       │
│  ○ Learning (gain a skill)        │
│  ○ Project  (complete something)  │
│                                   │
│  Category                         │
│  [💪 Fitness                  ▼] │
│                                   │
│  Priority                         │
│  ○ 🔴 High  ● 🟡 Medium  ○ 🟢 Low│
│                                   │
│  [Next →]                         │
└───────────────────────────────────┘
        │
        ▼
SCREEN 2: Why & When?
┌───────────────────────────────────┐
│  Why does this matter to you?     │
│  [I want to prove I can do it   ] │
│  [and improve my health         ] │
│                                   │
│  Success looks like:              │
│  [Crossing the finish line of   ] │
│  [my first 5K race              ] │
│                                   │
│  Start Date    Target Date        │
│  [Today      ] [Dec 15, 2024  ]   │
│                                   │
│  [Next →]  [← Back]               │
└───────────────────────────────────┘
        │
        ▼
SCREEN 3: Milestones
┌───────────────────────────────────┐
│    BREAK IT INTO MILESTONES       │
│    (optional but recommended)     │
│                                   │
│  Milestone 1                      │
│  [Run 1km without stopping     ]  │
│  📅 [Nov 30                    ]  │
│                                   │
│  Milestone 2                      │
│  [Run 3km in 20 minutes        ]  │
│  📅 [Dec 10                    ]  │
│                                   │
│  [+ Add Another Milestone]        │
│                                   │
│  [Next →]  [← Back]               │
│  [Skip milestones]                │
└───────────────────────────────────┘
        │
        ▼
SCREEN 4: Link habits
┌───────────────────────────────────┐
│    LINK SUPPORTING HABITS         │
│                                   │
│  Which habits support this goal?  │
│                                   │
│  ✅ 🏃 Morning Run (already exists)│
│  ☐  💪 Strength Training          │
│  ☐  💧 Drink 8 glasses            │
│                                   │
│  [+ Create New Supporting Habit]  │
│                                   │
│  [Create Goal ✓]  [← Back]        │
└───────────────────────────────────┘
        │
        ▼
Goal created → Goal Detail Page

─────────────────────────────────────────
GOAL DETAIL FLOW
─────────────────────────────────────────
┌───────────────────────────────────┐
│  ← Run a 5K Race           [···] │
│                                   │
│  💪 FITNESS · HIGH PRIORITY       │
│  Due: December 15, 2024           │
│  27 days remaining                │
│                                   │
│  PROGRESS                         │
│  ████████░░ 80%                   │
│  [Update Progress]                │
│                                   │
│  MILESTONES                       │
│  ✅ Run 1km without stopping      │
│     Completed Nov 28              │
│  ✅ Run 3km in 20 minutes         │
│     Completed Dec 5               │
│  ⬜ Run full 5K                   │
│     Due Dec 15                    │
│                                   │
│  LINKED HABITS                    │
│  🏃 Morning Run - 🔥 23 days      │
│                                   │
│  JOURNAL ENTRIES (2)              │
│  "Ran 4km today! Almost there"    │
│  "Had a tough week but kept going"│
│  [+ Add Entry]                    │
│                                   │
│  WHY THIS MATTERS TO ME:         │
│  "I want to prove I can do it"   │
│                                   │
│  [Mark Complete] [Update Progress]│
└───────────────────────────────────┘
```

## 4.4 Journal Flow

```
COMPLETE JOURNAL FLOW

─────────────────────────────────────────
JOURNAL HOME
─────────────────────────────────────────
┌───────────────────────────────────┐
│  MY JOURNAL                  [+] │
│                                   │
│  VIEW: [Timeline▼] [Calendar]     │
│                                   │
│  🔍 Search entries...             │
│                                   │
│  TODAY                            │
│  ─────────────────────────────── │
│  [No entry yet]                   │
│  [Write today's reflection 📝]    │
│                                   │
│  YESTERDAY - Nov 17               │
│  🌙 Evening Check-in              │
│  "Had a productive day. Finally   │
│   completed the big project..."   │
│  😊 Mood: Great · 245 words       │
│  [Read more →]                    │
│                                   │
│  NOV 16                           │
│  📝 Free Write                    │
│  "Thinking about my goals for..." │
│  😐 Mood: Okay · 180 words        │
│  [Read more →]                    │
│                                   │
│  JOURNALING STREAK: 🔥 8 days     │
│  TOTAL ENTRIES: 47                │
└───────────────────────────────────┘

─────────────────────────────────────────
CREATE JOURNAL ENTRY
─────────────────────────────────────────
Tap [+] or [Write today's reflection]
        │
        ▼
┌───────────────────────────────────┐
│    WHAT KIND OF ENTRY?            │
│                                   │
│  [📝 Free Write        ]         │
│  Blank canvas                     │
│                                   │
│  [🌅 Daily Reflection  ]         │
│  Guided prompts                   │
│                                   │
│  [🌙 Evening Check-in  ]         │
│  Quick end of day                 │
│                                   │
│  [📅 Weekly Review     ]         │
│  Deep reflection                  │
│                                   │
│  [🙏 Gratitude Log     ]         │
│  3 things grateful for            │
│                                   │
│  [💡 Idea Capture      ]         │
│  Quick thought/idea               │
└───────────────────────────────────┘
        │
        ├── Free Write ──→ Blank editor
        │
        └── Daily Reflection ──→ Guided entry

GUIDED DAILY REFLECTION:
┌───────────────────────────────────┐
│  🌅 DAILY REFLECTION              │
│  Monday, November 18              │
│                                   │
│  3 things I'm grateful for:       │
│  1. [                           ] │
│  2. [                           ] │
│  3. [                           ] │
│                                   │
│  Best thing about today:          │
│  [                              ] │
│                                   │
│  What I learned:                  │
│  [                              ] │
│                                   │
│  Tomorrow I'll focus on:          │
│  [                              ] │
│                                   │
│  Today's mood: 😢 😕 😐 🙂 😄   │
│                                   │
│  Tags: [+ add tag]                │
│                                   │
│  [Save Entry 🔒]                  │
└───────────────────────────────────┘
        │
        ▼
Entry saved (encrypted)
        │
        ▼
┌───────────────────────────────────┐
│  ENTRY SAVED 🔒                   │
│                                   │
│  Your thoughts are private        │
│  and encrypted.                   │
│                                   │
│  📊 47 word count                 │
│  🔥 Journal streak: 9 days        │
│                                   │
│  [Back to Journal]                │
│  [Write Another Entry]            │
└───────────────────────────────────┘
```

## 4.5 Mood Tracking Flow

```
MOOD TRACKING FLOW

─────────────────────────────────────────
DAILY MOOD CHECK-IN (triggered by reminder
or accessed from dashboard)
─────────────────────────────────────────
┌───────────────────────────────────┐
│      HOW ARE YOU FEELING?         │
│      Monday, November 18          │
│                                   │
│  OVERALL MOOD                     │
│  😢    😕    😐    🙂    😄       │
│  Awful  Bad   Okay  Good  Great   │
│         [Tap to select]           │
│                                   │
│  ENERGY LEVEL                     │
│  Low ──────────●────── High       │
│                7/10               │
│                                   │
│  STRESS LEVEL                     │
│  Low ──────●────────── High       │
│            4/10                   │
│                                   │
│  SLEEP QUALITY (last night)       │
│  Poor ─────────●───── Great       │
│                 7/10              │
│                                   │
│  WHAT INFLUENCED TODAY?           │
│  (Select all that apply)          │
│  [💪 Exercised] [😴 Slept well]   │
│  [🥗 Healthy food] [👥 Friends]   │
│  [💼 Work stress] [💰 Money]      │
│  [+ Custom]                       │
│                                   │
│  Quick note (optional)            │
│  [Feeling energized after run   ] │
│                                   │
│  [Save Mood Log]                  │
└───────────────────────────────────┘
        │
        ▼
Saved → Show quick insight
┌───────────────────────────────────┐
│  MOOD LOGGED ✅                   │
│                                   │
│  💡 AI INSIGHT                    │
│  "Your mood is 40% higher on      │
│   days you exercise. Keep it up!" │
│                                   │
│  7-day average: 😊 7.2/10         │
│                                   │
│  [View Mood Analytics]            │
│  [Done]                           │
└───────────────────────────────────┘

─────────────────────────────────────────
MOOD ANALYTICS
─────────────────────────────────────────
┌───────────────────────────────────┐
│  ← MOOD ANALYTICS                 │
│                                   │
│  PERIOD: [This Month ▼]           │
│                                   │
│  AVERAGE MOOD: 😊 7.1/10          │
│                                   │
│  MOOD OVER TIME (line chart)      │
│  [Beautiful line chart]           │
│                                   │
│  MOOD CALENDAR                    │
│  [Color-coded calendar heatmap]   │
│  Dark green = best days           │
│                                   │
│  WHAT HELPS YOUR MOOD:            │
│  💪 Exercise    +2.3 pts          │
│  😴 Good sleep  +1.8 pts          │
│  👥 Social time +1.5 pts          │
│                                   │
│  WHAT HURTS YOUR MOOD:            │
│  💼 Work stress -2.1 pts          │
│  💰 Money worry -1.6 pts          │
│                                   │
│  BEST DAY: Wednesday (avg 8.2)    │
│  WORST DAY: Sunday (avg 5.8)      │
└───────────────────────────────────┘
```

## 4.6 Focus Tools Flow

```
FOCUS TOOLS FLOW

─────────────────────────────────────────
FOCUS HOME
─────────────────────────────────────────
┌───────────────────────────────────┐
│  FOCUS MODE                       │
│                                   │
│  TODAY'S FOCUS                    │
│  ⏱ 2h 30m focused                │
│  🍅 6 pomodoros completed         │
│  🎯 Goal: 4 hours                 │
│                                   │
│  START A SESSION                  │
│  ─────────────────────────────── │
│  Task for this session:           │
│  [Write chapter 3 of my book    ] │
│                                   │
│  SESSION TYPE                     │
│  ● 🍅 Pomodoro (25/5 min)         │
│  ○ 🔥 Extended (50/10 min)        │
│  ○ ⏱  Custom                     │
│                                   │
│  Ambient Sound                    │
│  [🌧 Rain              ▼]         │
│                                   │
│  [Start Focus Session →]          │
│                                   │
│  RECENT SESSIONS                  │
│  Yesterday: 3h 15m (8 pomodoros)  │
│  Nov 16: 1h 45m (4 pomodoros)     │
└───────────────────────────────────┘

─────────────────────────────────────────
ACTIVE FOCUS SESSION
─────────────────────────────────────────
[Full screen, minimal UI]
┌───────────────────────────────────┐
│  FOCUS SESSION                  ✕ │
│                                   │
│  Write chapter 3 of my book      │
│                                   │
│         ┌──────────┐              │
│         │  24:35   │              │
│         └──────────┘              │
│                                   │
│  ████████████████░░░░ Pomodoro 3  │
│                                   │
│  🌧 [Rain sound playing softly]   │
│  [🔇 Mute]  [⏸ Pause]  [⏭ Skip] │
│                                   │
│  DND: Notifications blocked 🔕    │
└───────────────────────────────────┘

        When timer ends:
        ▼
┌───────────────────────────────────┐
│  POMODORO COMPLETE! 🍅            │
│                                   │
│  Great work! Take a 5-min break  │
│                                   │
│  ┌──────────────────────────────┐ │
│  │     BREAK TIMER    5:00      │ │
│  └──────────────────────────────┘ │
│                                   │
│  Suggestions:                     │
│  • Stretch your legs              │
│  • Grab some water 💧             │
│  • Rest your eyes                 │
│                                   │
│  [Skip Break → Start Next]        │
│  [End Session]                    │
└───────────────────────────────────┘

        After 4 pomodoros:
        ▼
┌───────────────────────────────────┐
│  AMAZING FOCUS SESSION! 🔥        │
│                                   │
│  You completed 4 pomodoros        │
│  Time focused: 1h 40m            │
│  Task: Write chapter 3            │
│                                   │
│  Take a long break (15-30 min)    │
│                                   │
│  +40 points earned                │
│                                   │
│  [End Session] [Keep Going]       │
└───────────────────────────────────┘
```

---

# 5. 👥 SOCIAL MODE FLOWS

## 5.1 Social Home Feed

```
SOCIAL HOME FEED FLOW

─────────────────────────────────────────
SOCIAL HOME
─────────────────────────────────────────
┌───────────────────────────────────────────┐
│  👥 SOCIAL MODE          [🔍] [+ Space]  │
│                                           │
│  ACTIVITY FEED                            │
│  ─────────────────────────────────────── │
│  ┌────────────────────────────────────┐  │
│  │ [Avatar] Sarah Kim           2m ago│  │
│  │ 🔥 Hit a 30-day streak!            │  │
│  │ Morning Run · The Squad            │  │
│  │ [👏 12] [💪 8] [🔥 23]             │  │
│  │ [React] [Comment] [Celebrate]      │  │
│  └────────────────────────────────────┘  │
│                                           │
│  ┌────────────────────────────────────┐  │
│  │ [Avatar] Mike Okafor        15m ago│  │
│  │ ✅ Completed 5/5 habits today!     │  │
│  │ Work Team Space                    │  │
│  │ [🔥 5] [⭐ 3]                      │  │
│  │ [React] [Comment]                  │  │
│  └────────────────────────────────────┘  │
│                                           │
│  ┌────────────────────────────────────┐  │
│  │ 📅 NEW EVENT - 1hr ago            │  │
│  │ "Study Session" Thu 7PM           │  │
│  │ Study Group · 3 going             │  │
│  │ [✅ Going] [❌ No] [🤔 Maybe]     │  │
│  └────────────────────────────────────┘  │
│                                           │
│  ┌────────────────────────────────────┐  │
│  │ ⚡ James nudged you!              │  │
│  │ "Get off that couch! 😤"          │  │
│  │ [💪 Log habit now] [😏 Respond]   │  │
│  └────────────────────────────────────┘  │
│                                           │
│  MY SPACES                               │
│  ─────────────────────────────────────── │
│  [Squad🔥] [Work📊] [Family❤️] [Study📚] │
│                                           │
└───────────────────────────────────────────┘

Interactions:
├── [React] ──────────→ Emoji picker appears
│                       Select reaction
│                       Reaction added instantly
├── [Comment] ─────────→ Comment input opens
├── [Celebrate] ───────→ Special celebration sent
│                       + push notification to them
├── [Log habit now] ───→ Quick log modal
├── [Respond to nudge] → Nudge response flow
├── [RSVP buttons] ────→ RSVP saved + confirmation
└── Space bubbles ─────→ Open that space dashboard
```

## 5.2 Create Space Flow

```
CREATE SPACE FLOW

Tap [+ Space] button
        │
        ▼
SCREEN 1: Space Type
┌───────────────────────────────────┐
│      WHAT KIND OF SPACE?          │
│                                   │
│  [👫 Friends    ] Fun, social     │
│  [👔 Work Team  ] Professional    │
│  [👨‍👩‍👧 Family   ] Warm, caring    │
│  [📚 Study Group] Focus, learning │
│  [💪 Fitness    ] Health, workout │
│  [💑 Couple     ] Intimate goals  │
│  [🎨 Creator    ] Content, collab │
│  [⚙️ Custom     ] Any purpose    │
│                                   │
│  [Next →]                         │
└───────────────────────────────────┘
        │
        ▼
SCREEN 2: Space Details
┌───────────────────────────────────┐
│       NAME YOUR SPACE             │
│                                   │
│  Space Name                       │
│  [The Accountability Squad      ] │
│                                   │
│  Description (optional)           │
│  [Friends keeping each other    ] │
│  [accountable since 2024        ] │
│                                   │
│  Space Avatar                     │
│  [📷 Upload Image] [🎨 Choose emoji]│
│                                   │
│  Privacy                          │
│  ● 🔒 Private (invite only)       │
│  ○ 🌐 Public (anyone can find)    │
│                                   │
│  [Create Space →]  [← Back]       │
└───────────────────────────────────┘
        │
        ▼
SCREEN 3: Invite Members
┌───────────────────────────────────┐
│   INVITE YOUR PEOPLE 🎉           │
│                                   │
│  "The Accountability Squad"       │
│  is ready! Now add your crew:     │
│                                   │
│  [📋 Copy Invite Link]            │
│       pact.app/join/abc123        │
│                                   │
│  [📱 Share via WhatsApp]          │
│  [📲 Share via Messages]          │
│  [📧 Send Email Invites]          │
│       [email1@...] [+ Add more]   │
│  [📷 Show QR Code]                │
│                                   │
│  Search by username:              │
│  [@                             ] │
│  → [@sarah_kim → Invite]          │
│                                   │
│  [Done - Go to Space →]           │
│  [Skip for now]                   │
└───────────────────────────────────┘
        │
        ▼
Space Dashboard (new, empty state)
```

## 5.3 Space Dashboard Flow

```
SPACE DASHBOARD FLOW

─────────────────────────────────────────
SPACE DASHBOARD
─────────────────────────────────────────
┌─────────────────────────────────────────┐
│  ← The Accountability Squad      [···] │
│  👫 Friends · 5 members                 │
│                                         │
│  TABS: [Home][Habits][Goals][Chat]      │
│        [Calendar][Members][More▼]       │
│                                         │
│  ─── HOME TAB ────────────────────────  │
│                                         │
│  GROUP SCORE THIS WEEK                  │
│  ████████████████████ 87% 🔥            │
│                                         │
│  WHO'S CHECKED IN TODAY                 │
│  ✅[Alex] ✅[Sarah] ✅[Mike]            │
│  ⬜[James] ⬜[Emma]                     │
│                                         │
│  LEADERBOARD (This Week)               │
│  🥇 Alex    - 950 pts 🔥 23 days       │
│  🥈 Sarah   - 820 pts 🔥 30 days       │
│  🥉 Mike    - 750 pts 🔥 12 days       │
│  4. James   - 600 pts 🔥 8 days        │
│  5. Emma    - 450 pts 🔥 3 days        │
│                                         │
│  RECENT ACTIVITY                        │
│  Sarah logged Morning Run 2m ago       │
│  Mike completed goal milestone  5m ago │
│                                         │
│  UPCOMING                               │
│  📅 Thu: Study Session 7PM             │
│  🎬 Fri: Movie Night 9PM               │
│                                         │
│  QUICK ACTIONS                         │
│  [💬 Chat] [📞 Call] [👊 Nudge]        │
└─────────────────────────────────────────┘

TAB NAVIGATION:
├── Home ──────→ Dashboard shown above
├── Habits ────→ Space Habits Flow
├── Goals ─────→ Space Goals Flow
├── Chat ──────→ Chat Flow
├── Calendar ──→ Shared Calendar Flow
├── Members ───→ Members List Flow
└── More ──────→ Challenges / Watch /
                 Leaderboard / Settings
```

## 5.4 Chat Flow

```
COMPLETE CHAT FLOW

─────────────────────────────────────────
GROUP CHAT
─────────────────────────────────────────
Space → Chat Tab
        │
        ▼
┌───────────────────────────────────────┐
│  ← The Accountability Squad  [📞][+] │
│  ─────────────────────────────────── │
│                                       │
│  [Nov 18] ─────────────────────────  │
│                                       │
│  ┌──────────────────────────────┐    │
│  │[A] Alex           9:23 AM   │    │
│  │ Morning run done! 🏃‍♂️ 5.2km  │    │
│  │ new personal best!          │    │
│  │ 🔥12  💪8  👏5              │    │
│  └──────────────────────────────┘    │
│                                       │
│           ┌────────────────────────┐  │
│           │ Sarah        9:45 AM  │  │
│           │ Crushing it Alex! 🔥  │  │
│           │ I'm going at lunch    │  │
│           └────────────────────────┘  │
│                                       │
│  ┌──────────────────────────────┐    │
│  │[M] Mike           10:02 AM  │    │
│  │ Just logged meditation ✅    │    │
│  │ 15 day streak baby! 🔥      │    │
│  │ 🎉 18 reactions             │    │
│  └──────────────────────────────┘    │
│                                       │
│  📌 PINNED: Study session Thu 7PM    │
│                                       │
│  ─────────────────────────────────── │
│  [📎][😊] [Type a message...    ] [→]│
└───────────────────────────────────────┘

MESSAGE INTERACTIONS:
Long-press message ──→ Context menu
┌─────────────────────────┐
│  😀 React               │
│  💬 Reply               │
│  📌 Pin message         │
│  📋 Copy text           │
│  🔗 Share               │
│  🚩 Report              │
│  (if own message:)      │
│  ✏️ Edit                │
│  🗑 Delete              │
└─────────────────────────┘

SEND MESSAGE:
Type message → [→] send
        │
        ▼
Message appears instantly
(optimistic update)
→ Server confirms
→ Others see it in real-time

ATTACHMENTS:
[📎] tap ──→
┌─────────────────────────┐
│  📷 Photo/Camera        │
│  🖼 Gallery             │
│  📄 File/Document       │
│  🎤 Voice Note          │
│  😊 GIF                 │
└─────────────────────────┘

─────────────────────────────────────────
DIRECT MESSAGES (DMs)
─────────────────────────────────────────
Social → Messages icon
        │
        ▼
┌───────────────────────────────────┐
│  MESSAGES                    [+] │
│                                   │
│  [🔍 Search conversations]        │
│                                   │
│  [A] Alex Smith          Now     │
│  "Did you see Sarah's streak? 🔥" │
│                                   │
│  [S] Sarah Kim         2h ago    │
│  "Let's study together Thursday" │
│                                   │
│  [M] Mike Okafor       Yesterday │
│  "Great run today!"               │
└───────────────────────────────────┘
        │
        ├── Tap conversation → DM chat view
        └── [+] → New message (search users)
```

## 5.5 Video Call Flow

```
VIDEO CALL FLOW

─────────────────────────────────────────
STARTING A CALL
─────────────────────────────────────────
From Space Dashboard tap [📞 Call]
OR from Chat tap [📞] icon
        │
        ▼
┌───────────────────────────────────┐
│      START A CALL                 │
│                                   │
│  The Accountability Squad         │
│                                   │
│  ● 📹 Video Call                  │
│  ○ 🎙 Voice Only                  │
│                                   │
│  Notify members? ✅               │
│  "Alex started a call - join!"    │
│                                   │
│  [Start Call →]                   │
│  [Schedule for later]             │
└───────────────────────────────────┘
        │
        ▼
Call starts → Members get notification
        │
        ▼
┌───────────────────────────────────────┐
│  ACTIVE VIDEO CALL                    │
│  The Accountability Squad             │
│                                       │
│  ┌────────┐ ┌────────┐ ┌──────────┐  │
│  │ ALEX   │ │ SARAH  │ │  MIKE    │  │
│  │ [video]│ │ [video]│ │ [video]  │  │
│  │        │ │        │ │          │  │
│  └────────┘ └────────┘ └──────────┘  │
│                                       │
│  ┌────────┐ ┌────────┐               │
│  │ JAMES  │ │  YOU   │               │
│  │ [video]│ │ [video]│               │
│  └────────┘ └────────┘               │
│                                       │
│  REACTIONS: 🙌 ❤️ 😂 👏 🔥          │
│                                       │
│  ─────────────────────────────────   │
│  [🎤Mute] [📹Off] [💬Chat] [👥List] │
│  [🖥Share] [⚙️] [✋Raise] [📞 End]  │
└───────────────────────────────────────┘

JOINING A CALL:
Members receive push notification
"📞 Alex started a call in The Squad"
        │
        ├── [Join Call] ──→ Camera/mic permission
        │                   → Join active call
        └── [Dismiss] ────→ Notification dismissed
```

## 5.6 Watch Party Flow

```
WATCH PARTY FLOW

─────────────────────────────────────────
CREATE WATCH PARTY
─────────────────────────────────────────
Space → More → Watch Party → [+ New]
        │
        ▼
┌───────────────────────────────────┐
│      CREATE WATCH PARTY 🎬        │
│                                   │
│  What are you watching?           │
│  [Paste YouTube URL             ] │
│                                   │
│  OR choose from suggestions:      │
│  🎬 The Social Network            │
│  📺 YouTube: Ali Abdaal latest    │
│  🎞 TED Talk: Habit science       │
│                                   │
│  Schedule                         │
│  ● Now (start immediately)        │
│  ○ Schedule for later             │
│    [📅 Date] [⏰ Time]            │
│                                   │
│  Title (auto-filled)              │
│  [Movie Night: The Social Network]│
│                                   │
│  [Create Watch Party →]           │
└───────────────────────────────────┘
        │
        ▼
Members notified:
"🎬 Alex started a watch party!"
        │
        ▼
─────────────────────────────────────────
ACTIVE WATCH PARTY
─────────────────────────────────────────
┌───────────────────────────────────────┐
│  🎬 WATCH PARTY - The Social Network  │
│  ─────────────────────────────────── │
│                                       │
│  ┌───────────────────────────────┐   │
│  │                               │   │
│  │    [VIDEO PLAYER - YouTube]   │   │
│  │                               │   │
│  │    ▶ 0:23:45 ─────────── 2:02│   │
│  │    [⏮][⏪][▶][⏩][⏭]         │   │
│  └───────────────────────────────┘   │
│                                       │
│  👥 4 watching: Alex, Sarah, Mike,    │
│                 James                 │
│                                       │
│  REACTIONS (floating on video):      │
│  😂  🔥  ❤️  (animated bubbles)      │
│                                       │
│  LIVE CHAT                           │
│  Sarah: This is so good! 😮          │
│  Mike: I can't believe he did that   │
│  [Type reaction...]    [😂🔥❤️👏]    │
└───────────────────────────────────────┘

Controls (host only):
├── Play/Pause (syncs for all) ──→ Everyone pauses
├── Seek ──────────────────────→ Everyone seeks
└── End party ─────────────────→ Confirm end
                                  → Summary shown
```

## 5.7 Nudge System Flow

```
COMPLETE NUDGE FLOW

─────────────────────────────────────────
SENDING A NUDGE
─────────────────────────────────────────
Space Home → See James hasn't checked in
        │
        ▼
Tap James's avatar (grey = not checked in)
        │
        ▼
┌───────────────────────────────────┐
│  JAMES HASN'T CHECKED IN TODAY    │
│  Last active: 3 hours ago         │
│                                   │
│  Send a nudge?                    │
│                                   │
│  Quick messages:                  │
│  [😤 Get off the couch!]          │
│  [🔥 Don't break the streak!]     │
│  [💪 You've got this!]            │
│  [👊 Your turn!]                  │
│                                   │
│  OR write custom:                 │
│  [                              ] │
│                                   │
│  [Send Nudge 👊]                  │
│  [Cancel]                         │
└───────────────────────────────────┘
        │
        ▼
Nudge sent → James gets push notification

─────────────────────────────────────────
RECEIVING A NUDGE
─────────────────────────────────────────
James receives:
Push notification: "👊 Alex nudged you!
                    'Get off the couch!'"
        │
        ▼
James opens app → Notification banner:

┌───────────────────────────────────┐
│  👊 ALEX NUDGED YOU!              │
│                                   │
│  "Get off the couch! 😤"          │
│                                   │
│  You haven't logged any habits    │
│  today yet.                       │
│                                   │
│  [Log Habits Now →]               │
│  [Respond to Alex]                │
│  [Dismiss]                        │
└───────────────────────────────────┘
        │
        ├── [Log Now] ──→ Quick habit log
        │                → After logging:
        │                → Option to tell squad
        │                  "James just checked in!"
        │
        └── [Respond] ──→
            ┌───────────────────────────────┐
            │  RESPOND TO ALEX              │
            │                               │
            │  [💪 Thanks for the push!]    │
            │  [😤 Challenge accepted!]     │
            │  [😏 Your turn to keep up!]   │
            │  [Write custom response]      │
            └───────────────────────────────┘
```

## 5.8 Challenges Flow

```
CHALLENGES FLOW

─────────────────────────────────────────
BROWSE CHALLENGES
─────────────────────────────────────────
Social → More → Challenges
        │
        ▼
┌───────────────────────────────────┐
│  CHALLENGES                  [+] │
│                                   │
│  FILTER: [All▼] [Active] [Joined] │
│                                   │
│  MY ACTIVE CHALLENGES             │
│  ─────────────────────────────── │
│  🏆 30-Day Morning Routine        │
│  Day 18/30 · 🔥 18-day streak     │
│  847 participants                 │
│  You're #23 on leaderboard        │
│  [View Challenge →]               │
│                                   │
│  FEATURED CHALLENGES              │
│  ─────────────────────────────── │
│  🎯 No-Excuse November            │
│  1,247 participants · 12 days left│
│  [Join Challenge →]               │
│                                   │
│  💪 Fitness Streak December       │
│  Starting Dec 1 · 432 joined      │
│  [Join Challenge →]               │
│                                   │
│  FROM YOUR SPACES                 │
│  ─────────────────────────────── │
│  📚 The Squad: Study Week         │
│  Created by Sarah · 5 members     │
│  [Join Challenge →]               │
└───────────────────────────────────┘

─────────────────────────────────────────
CHALLENGE DETAIL & JOIN
─────────────────────────────────────────
Tap challenge ──→
┌───────────────────────────────────┐
│  🏆 30-DAY MORNING ROUTINE        │
│                                   │
│  Complete a morning routine       │
│  every day for 30 days            │
│                                   │
│  📅 Dec 1 - Dec 31                │
│  👥 1,247 participants            │
│  🔥 Top streak: 30 days           │
│                                   │
│  RULES:                           │
│  • Log before 12PM daily          │
│  • Must include: Exercise OR      │
│    meditation OR journaling       │
│                                   │
│  LEADERBOARD (top 5)              │
│  🥇 Sarah K.   - 30 days          │
│  🥈 Alex M.    - 29 days          │
│  🥉 Mike O.    - 28 days          │
│  4. Emma L.    - 27 days          │
│  5. You        - 18 days          │
│                                   │
│  [Join Challenge →]               │
│  (Already joined: [Check In ✅])  │
└───────────────────────────────────┘
```

---

# 6. 🔔 NOTIFICATIONS FLOW

```
COMPLETE NOTIFICATION FLOW

─────────────────────────────────────────
NOTIFICATION CENTER
─────────────────────────────────────────
Tap bell icon (header) ──→

┌───────────────────────────────────┐
│  NOTIFICATIONS            [Mark all read]
│                                   │
│  TODAY                            │
│  ─────────────────────────────── │
│  ⚡ 5min ago                      │
│  James nudged you!                │
│  "Get off the couch! 😤"          │
│  [Log Now] [Respond]              │
│                                   │
│  🔥 12min ago                     │
│  You hit a 25-day streak!         │
│  Morning Run · Personal           │
│  [Share Achievement]              │
│                                   │
│  💬 1hr ago                       │
│  Sarah replied in The Squad       │
│  "This is so good! 😮"            │
│  [View Chat]                      │
│                                   │
│  📅 2hr ago                       │
│  Reminder: Study Session          │
│  Tonight 7PM · Study Group        │
│  [RSVP] [Add to Calendar]         │
│                                   │
│  YESTERDAY                        │
│  ─────────────────────────────── │
│  🏆 Achievement Unlocked!         │
│  "Social Butterfly" badge earned  │
│  [View Badge]                     │
│                                   │
│  [Load more]                      │
└───────────────────────────────────┘

─────────────────────────────────────────
PUSH NOTIFICATION FLOWS
─────────────────────────────────────────
HABIT REMINDER:
Push: "⏰ Time for Morning Run! 🏃"
User taps ──→ Opens quick log screen
              Direct to habit log
              No extra navigation

STREAK AT RISK:
Push: "🔥 Log your habit before
       midnight to save your
       23-day streak!"
User taps ──→ Opens habit directly
              One tap to log

MESSAGE NOTIFICATION:
Push: "💬 Sarah: Did you finish
       the chapter?"
User taps ──→ Opens that specific chat
              Keyboard opens ready to reply

NUDGE NOTIFICATION:
Push: "👊 Alex nudged you!
       Get off the couch! 😤"
User taps ──→ Opens nudge response screen
              Shows habit log CTA

EVENT REMINDER:
Push: "📅 Study Session starts
       in 1 hour! (7PM)"
User taps ──→ Opens event detail
              Shows join call button
```

---

# 7. 👤 PROFILE FLOW

```
PROFILE FLOW

─────────────────────────────────────────
OWN PROFILE
─────────────────────────────────────────
Tap avatar (any screen) ──→

┌───────────────────────────────────┐
│  MY PROFILE                  [✏️] │
│                                   │
│  [Avatar Photo]                   │
│  Alex Smith  @alexsmith           │
│  "Building better habits daily"   │
│                                   │
│  STATS                            │
│  ┌──────┐ ┌──────┐ ┌──────┐      │
│  │ 🔥   │ │ ⭐   │ │ 🏆   │      │
│  │ 23   │ │ 2,450│ │ 18   │      │
│  │streak│ │ pts  │ │badges│      │
│  └──────┘ └──────┘ └──────┘      │
│                                   │
│  LEVEL 7: CHAMPION                │
│  ████████████░░░░ 2,450/3,000     │
│                                   │
│  RECENT BADGES                    │
│  🔥 30-Day Streak                 │
│  ⭐ Goal Getter                   │
│  👥 Space Builder                 │
│  [View all 18 badges →]           │
│                                   │
│  MY SPACES (5)                    │
│  [Squad] [Work] [Family] [+more]  │
│                                   │
│  [⚙️ Settings]  [📤 Share Profile]│
└───────────────────────────────────┘

─────────────────────────────────────────
PUBLIC PROFILE (viewing others)
─────────────────────────────────────────
Tap member's name in space ──→

┌───────────────────────────────────┐
│  ← SARAH KIM                     │
│  @sarah_kim                       │
│                                   │
│  [Avatar]                         │
│  "Fitness enthusiast & student"   │
│                                   │
│  PUBLIC STATS                     │
│  🔥 30-day streak                 │
│  🏆 Level 8: Elite                │
│  ⭐ 25 badges                     │
│                                   │
│  SHARED SPACES (2 in common)      │
│  [The Squad] [Study Group]        │
│                                   │
│  PUBLIC ACHIEVEMENTS              │
│  🏆 100-Day Habit Streak          │
│  🎯 Goal Crusher (10 goals done)  │
│  🏅 Challenge Champion            │
│                                   │
│  [💬 Send DM]  [👊 Nudge]         │
└───────────────────────────────────┘

─────────────────────────────────────────
EDIT PROFILE FLOW
─────────────────────────────────────────
Profile → [✏️ Edit]
        │
        ▼
┌───────────────────────────────────┐
│  EDIT PROFILE                     │
│                                   │
│  [📷 Change Photo]                │
│  [Avatar preview]                 │
│                                   │
│  Full Name                        │
│  [Alex Smith                    ] │
│                                   │
│  Username                         │
│  [@alexsmith                    ] │
│                                   │
│  Bio                              │
│  [Building better habits daily  ] │
│  [                              ] │
│  45/150 characters                │
│                                   │
│  Timezone                         │
│  [WAT - West Africa Time      ▼]  │
│                                   │
│  [Save Changes]  [Cancel]         │
└───────────────────────────────────┘
```

---

# 8. 💳 SUBSCRIPTION & BILLING FLOW

```
COMPLETE BILLING FLOW

─────────────────────────────────────────
HIT FREE LIMIT → UPGRADE PROMPT
─────────────────────────────────────────
User tries to create 3rd space (free limit)
        │
        ▼
┌───────────────────────────────────┐
│  YOU'VE REACHED YOUR LIMIT 🔒     │
│                                   │
│  Free plan includes 2 spaces.     │
│  Upgrade to create unlimited      │
│  spaces and unlock:               │
│                                   │
│  ✅ Unlimited spaces              │
│  ✅ Unlimited members             │
│  ✅ Video calls                   │
│  ✅ Watch parties                 │
│  ✅ AI coach insights             │
│  ✅ Advanced analytics            │
│                                   │
│  [See All Plans →]                │
│  [Maybe Later]                    │
└───────────────────────────────────┘
        │
        └── [See Plans] → Pricing Page

─────────────────────────────────────────
PRICING PAGE
─────────────────────────────────────────
┌─────────────────────────────────────────┐
│  CHOOSE YOUR PLAN                       │
│                                         │
│  BILLING: [Monthly] [Annual - Save 33%] │
│                                         │
│  ┌──────────────────────────────────┐   │
│  │          FREE                    │   │
│  │          $0/month                │   │
│  │                                  │   │
│  │  ✅ 2 spaces                     │   │
│  │  ✅ 5 habits                     │   │
│  │  ✅ 3 goals                      │   │
│  │  ✅ Basic chat                   │   │
│  │                                  │   │
│  │  [Current Plan]                  │   │
│  └──────────────────────────────────┘   │
│                                         │
│  ┌──────────────────────────────────┐   │
│  │  🧘 PERSONAL PRO                 │   │
│  │     $6.99/month                  │   │
│  │                                  │   │
│  │  Everything free +               │   │
│  │  ✅ Unlimited habits & goals     │   │
│  │  ✅ Full journal history         │   │
│  │  ✅ AI coach & insights          │   │
│  │  ✅ Focus tools (all sounds)     │   │
│  │  ✅ Advanced analytics           │   │
│  │                                  │   │
│  │  [Get Personal Pro →]            │   │
│  └──────────────────────────────────┘   │
│                                         │
│  ┌──────────────────────────────────┐   │
│  │  ⭐ FULL PRO  [MOST POPULAR]     │   │
│  │     $12.99/month                 │   │
│  │                                  │   │
│  │  Everything in both modes +      │   │
│  │  ✅ Unlimited spaces & members   │   │
│  │  ✅ Video calls & watch parties  │   │
│  │  ✅ Cross-mode AI insights       │   │
│  │  ✅ Unified analytics            │   │
│  │  ✅ Priority support             │   │
│  │                                  │   │
│  │  [Get Full Pro →]                │   │
│  └──────────────────────────────────┘   │
│                                         │
│  ┌──────────────────────────────────┐   │
│  │  👔 TEAM                         │   │
│  │     $15.99/user/month            │   │
│  │     Min. 3 users                 │   │
│  │                                  │   │
│  │  Everything in Full Pro +        │   │
│  │  ✅ Admin dashboard              │   │
│  │  ✅ Team analytics               │   │
│  │  ✅ Custom roles                 │   │
│  │  ✅ Integrations                 │   │
│  │                                  │   │
│  │  [Get Team Plan →]               │   │
│  └──────────────────────────────────┘   │
│                                         │
│  [💬 Contact for Enterprise]            │
└─────────────────────────────────────────┘

─────────────────────────────────────────
CHECKOUT FLOW (Stripe)
─────────────────────────────────────────
Select plan → [Get Full Pro]
        │
        ▼
┌───────────────────────────────────┐
│  CHECKOUT                         │
│                                   │
│  Full Pro Plan                    │
│  $12.99/month                     │
│                                   │
│  Email: alex@gmail.com            │
│                                   │
│  Card number                      │
│  [                    ] [MM/YY]   │
│  [CVV]                            │
│                                   │
│  ☐ Save card for future           │
│                                   │
│  Total: $12.99/month              │
│  Cancel anytime                   │
│                                   │
│  [Subscribe Now →]                │
│                                   │
│  🔒 Secured by Stripe             │
└───────────────────────────────────┘
        │
        ├── Payment fails ──→ Error message
        │   "Card declined. Please try
        │    another payment method."
        │   [Try Another Card]
        │
        └── Payment succeeds ──→
            ┌───────────────────────────────┐
            │  WELCOME TO FULL PRO! 🎉       │
            │                               │
            │  ⭐ You're now a Pro member    │
            │                               │
            │  UNLOCKED:                    │
            │  ✅ Unlimited everything      │
            │  ✅ Video calls               │
            │  ✅ Watch parties             │
            │  ✅ AI cross-mode insights    │
            │                               │
            │  +500 bonus points! 🌟        │
            │                               │
            │  [Start Exploring →]          │
            └───────────────────────────────┘

─────────────────────────────────────────
MANAGE SUBSCRIPTION
─────────────────────────────────────────
Settings → Billing
        │
        ▼
┌───────────────────────────────────┐
│  BILLING & SUBSCRIPTION           │
│                                   │
│  CURRENT PLAN                     │
│  ⭐ Full Pro                      │
│  $12.99/month                     │
│  Next billing: Dec 18, 2024       │
│                                   │
│  [Upgrade to Team]                │
│  [Change to Annual -33%]          │
│  [Cancel Subscription]            │
│                                   │
│  PAYMENT METHOD                   │
│  Visa •••• 4242                   │
│  [Update Card]                    │
│                                   │
│  INVOICES                         │
│  Nov 18 - $12.99 [Download PDF]   │
│  Oct 18 - $12.99 [Download PDF]   │
│  Sep 18 - $12.99 [Download PDF]   │
│                                   │
│  [Manage in Stripe Portal →]      │
└───────────────────────────────────┘

─────────────────────────────────────────
CANCELLATION FLOW
─────────────────────────────────────────
[Cancel Subscription]
        │
        ▼
┌───────────────────────────────────┐
│  BEFORE YOU GO... 😢              │
│                                   │
│  Tell us why you're cancelling:   │
│  ○ Too expensive                  │
│  ○ Not using it enough            │
│  ○ Missing features I need        │
│  ○ Found a better alternative     │
│  ○ Technical issues               │
│  ○ Other: [                     ] │
│                                   │
│  [Continue to Cancel]             │
│  [Keep My Subscription ←]         │
└───────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────┐
│  WAIT - HERE'S AN OFFER 🎁        │
│                                   │
│  Stay for 1 month at 50% off?     │
│                                   │
│  $6.50 instead of $12.99          │
│  This offer expires in 10:00      │
│                                   │
│  [Accept Offer ✓]                 │
│  [No thanks, cancel anyway]       │
└───────────────────────────────────┘
        │
        ├── Accept offer → Discount applied
        │                   → Stay subscribed
        │
        └── Cancel anyway →
            ┌───────────────────────────────┐
            │  SUBSCRIPTION CANCELLED       │
            │                               │
            │  Your Pro access continues    │
            │  until Dec 18, 2024           │
            │                               │
            │  After that, you'll be on     │
            │  the free plan.               │
            │                               │
            │  Changed your mind?           │
            │  [Reactivate Subscription]    │
            │                               │
            │  [Back to App]                │
            └───────────────────────────────┘
```

---

# 9. ⚙️ SETTINGS FLOW

```
COMPLETE SETTINGS FLOW

─────────────────────────────────────────
SETTINGS HOME
─────────────────────────────────────────
Profile → Settings
        │
        ▼
┌───────────────────────────────────┐
│  ← SETTINGS                       │
│                                   │
│  ACCOUNT                          │
│  [👤] Edit Profile           [→]  │
│  [🔒] Password & Security    [→]  │
│  [📧] Email Preferences      [→]  │
│  [🔗] Connected Accounts     [→]  │
│                                   │
│  APP PREFERENCES                  │
│  [🌙] Dark / Light Mode      [→]  │
│  [🌍] Language               [→]  │
│  [🕐] Timezone               [→]  │
│  [♿] Accessibility           [→]  │
│                                   │
│  NOTIFICATIONS                    │
│  [🔔] Push Notifications     [→]  │
│  [📧] Email Notifications    [→]  │
│  [🔕] Quiet Hours            [→]  │
│                                   │
│  PRIVACY                          │
│  [🔒] Privacy Settings       [→]  │
│  [📊] Data & Analytics       [→]  │
│  [📤] Export My Data         [→]  │
│                                   │
│  PERSONAL MODE                    │
│  [🤖] AI Coach Settings      [→]  │
│  [🔐] Journal Encryption     [→]  │
│  [😊] Mood Tracking          [→]  │
│                                   │
│  SOCIAL MODE                      │
│  [👥] Space Preferences      [→]  │
│  [💬 ] Chat Settings         [→]  │
│  [👊] Nudge Settings         [→]  │
│                                   │
│  BILLING                          │
│  [💳] Subscription & Billing [→]  │
│  [🎁] Referral Program       [→]  │
│                                   │
│  SUPPORT                          │
│  [❓] Help Center             [→]  │
│  [💬] Contact Support         [→]  │
│  [⭐] Rate the App            [→]  │
│  [🐛] Report a Bug            [→]  │
│                                   │
│  ABOUT                            │
│  [ℹ️] About Pact              [→]  │
│  [📄] Terms of Service        [→]  │
│  [🔒] Privacy Policy          [→]  │
│  Version 1.0.0                    │
│                                   │
│  [🚪 Sign Out]                    │
│  [🗑 Delete Account]              │
└───────────────────────────────────┘

─────────────────────────────────────────
NOTIFICATION SETTINGS
─────────────────────────────────────────
Settings → Push Notifications
        │
        ▼
┌───────────────────────────────────┐
│  ← NOTIFICATIONS                  │
│                                   │
│  PERSONAL MODE                    │
│  Habit Reminders         [ON  ●]  │
│  Streak Alerts           [ON  ●]  │
│  Goal Deadlines          [ON  ●]  │
│  AI Insights             [ON  ●]  │
│  Journal Prompts         [OFF ○]  │
│  Mood Check-in           [ON  ●]  │
│                                   │
│  SOCIAL MODE                      │
│  New Messages            [ON  ●]  │
│  Nudges Received         [ON  ●]  │
│  Friend Milestones       [ON  ●]  │
│  Event Reminders         [ON  ●]  │
│  Space Activity          [OFF ○]  │
│  Leaderboard Changes     [OFF ○]  │
│  New Space Members       [ON  ●]  │
│                                   │
│  QUIET HOURS                      │
│  [ON  ●]                          │
│  From: [10:00 PM] To: [7:00 AM]   │
│                                   │
│  NOTIFICATION STYLE               │
│  ● All notifications              │
│  ○ Important only                 │
│  ○ Daily digest only              │
└───────────────────────────────────┘

─────────────────────────────────────────
PRIVACY SETTINGS
─────────────────────────────────────────
Settings → Privacy Settings
        │
        ▼
┌───────────────────────────────────┐
│  ← PRIVACY                        │
│                                   │
│  PROFILE VISIBILITY               │
│  Who can see my profile?          │
│  ● Everyone                       │
│  ○ Space members only             │
│  ○ Nobody                         │
│                                   │
│  Who can DM me?                   │
│  ● Everyone                       │
│  ○ Space members only             │
│  ○ Nobody                         │
│                                   │
│  Who can invite me to spaces?     │
│  ● Everyone                       │
│  ○ Friends only                   │
│  ○ Nobody                         │
│                                   │
│  WHAT TO SHOW PUBLICLY            │
│  Streak count           [ON  ●]   │
│  Badge collection       [ON  ●]   │
│  Goals completed count  [OFF ○]   │
│  Online status          [ON  ●]   │
│  Level & points         [ON  ●]   │
│                                   │
│  PERSONAL MODE PRIVACY            │
│  Journal is always private 🔒     │
│  Mood data is always private 🔒   │
│  AI conversations private 🔒      │
│                                   │
│  [Save Settings]                  │
└───────────────────────────────────┘

─────────────────────────────────────────
DELETE ACCOUNT FLOW
─────────────────────────────────────────
Settings → Delete Account
        │
        ▼
┌───────────────────────────────────┐
│  ⚠️ DELETE ACCOUNT                │
│                                   │
│  This will permanently delete:    │
│  ❌ All your habits & logs        │
│  ❌ All your goals & milestones   │
│  ❌ All journal entries           │
│  ❌ All mood data                 │
│  ❌ Your profile & achievements   │
│  ❌ Your spaces (if admin)        │
│                                   │
│  Before deleting, consider:       │
│  [📤 Export My Data First]        │
│                                   │
│  Type your email to confirm:      │
│  [alex@gmail.com                ] │
│                                   │
│  [Cancel] [Delete My Account 🗑]  │
└───────────────────────────────────┘
        │
        ├── Cancel → Back to Settings
        └── Delete →
            ┌───────────────────────────────┐
            │  ACCOUNT DELETED              │
            │                               │
            │  Your account has been        │
            │  permanently deleted.         │
            │                               │
            │  All data will be removed     │
            │  within 30 days per GDPR.     │
            │                               │
            │  We're sorry to see you go.   │
            │                               │
            │  [Back to Home Page]          │
            └───────────────────────────────┘
```

---

# 10. 🔐 AUTH EDGE CASES

```
AUTH EDGE CASE FLOWS

─────────────────────────────────────────
FORGOT PASSWORD FLOW
─────────────────────────────────────────
Login → [Forgot Password?]
        │
        ▼
┌───────────────────────────────────┐
│  RESET YOUR PASSWORD              │
│                                   │
│  Enter your email address         │
│  [alex@gmail.com                ] │
│                                   │
│  [Send Reset Link →]              │
│  [← Back to Login]                │
└───────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────┐
│  CHECK YOUR EMAIL ✉️              │
│                                   │
│  We sent a reset link to          │
│  alex@gmail.com                   │
│                                   │
│  Link expires in 1 hour           │
│                                   │
│  Didn't get it?                   │
│  [Resend Email] (60s cooldown)    │
│  [Try different email]            │
└───────────────────────────────────┘
        │
        User clicks link in email
        │
        ▼
┌───────────────────────────────────┐
│  CREATE NEW PASSWORD              │
│                                   │
│  New Password                     │
│  [                         👁   ] │
│                                   │
│  Confirm New Password             │
│  [                         👁   ] │
│                                   │
│  Password strength:               │
│  ████████████░░ Strong            │
│                                   │
│  [Reset Password →]               │
└───────────────────────────────────┘
        │
        ▼
Password reset → Redirect to login
"Password changed! Please log in."

─────────────────────────────────────────
SESSION EXPIRED FLOW
─────────────────────────────────────────
User's access token expires
App tries API call → 401 response
        │
        ▼
Auto-refresh attempt
(with refresh token)
        │
        ├── Refresh success → Continue seamlessly
        │   (user doesn't notice)
        │
        └── Refresh fails (refresh expired) →
            ┌───────────────────────────────┐
            │  SESSION EXPIRED              │
            │                               │
            │  Please log in again to       │
            │  continue.                    │
            │                               │
            │  [Log In Again →]             │
            │                               │
            │  Don't worry - your data      │
            │  is safe ✅                   │
            └───────────────────────────────┘

─────────────────────────────────────────
ACCOUNT LOCKED (Too many failed logins)
─────────────────────────────────────────
5 failed login attempts
        │
        ▼
┌───────────────────────────────────┐
│  ACCOUNT TEMPORARILY LOCKED 🔒    │
│                                   │
│  Too many failed attempts.        │
│  Your account is locked for       │
│  15 minutes.                      │
│                                   │
│  ⏱ Try again in: 14:32           │
│                                   │
│  If this wasn't you:              │
│  [Reset Password →]               │
│  [Contact Support]                │
└───────────────────────────────────┘

─────────────────────────────────────────
NEW DEVICE / SUSPICIOUS LOGIN
─────────────────────────────────────────
Login from new device/location
        │
        ▼
Email sent to user:
"New login detected"
Device: Chrome/Windows
Location: Lagos, Nigeria
Time: Nov 18, 2024 9:23 AM

[This was me - OK] [This wasn't me - Secure Account]

If "This wasn't me":
        │
        ▼
All sessions invalidated
Password reset email sent
Account secured
```

---

# 11. 🚨 ERROR & EDGE CASE FLOWS

```
ERROR FLOWS

─────────────────────────────────────────
NETWORK ERROR
─────────────────────────────────────────
User loses internet connection
        │
        ▼
Offline banner appears (top of screen):
┌───────────────────────────────────┐
│  🔴 No internet connection        │
│  Some features may not work       │
└───────────────────────────────────┘

What still works (cached):
├── View habits (show cached data)
├── Log habits (saved locally, sync later)
├── Read journal entries (cached)
├── View goals (cached)
└── See analytics (last cached data)

What shows error:
├── Chat (can't send/receive)
│   "Messages will send when
│    you're back online"
├── Video calls (unavailable)
├── AI coach (unavailable)
└── Real-time updates paused

When back online:
"🟢 Back online! Syncing..."
→ Offline actions sync to server
→ Real-time updates resume

─────────────────────────────────────────
API ERROR FLOWS
─────────────────────────────────────────
Action fails (server error):
        │
        ▼
┌───────────────────────────────────┐
│  😕 Something went wrong          │
│                                   │
│  We couldn't complete your        │
│  request. Please try again.       │
│                                   │
│  Error code: 500                  │
│                                   │
│  [Try Again]  [Report Issue]      │
└───────────────────────────────────┘

FORM VALIDATION ERRORS:
Show inline, immediate feedback:
├── Empty required field: Red border
│   "This field is required"
├── Invalid email: "Enter a valid email"
├── Username taken: "Already taken"
│   + Show alternatives
├── Weak password: Strength meter
└── File too large: "Max 5MB"

─────────────────────────────────────────
EMPTY STATES (Not errors, but important)
─────────────────────────────────────────
NEW USER - No habits yet:
┌───────────────────────────────────┐
│        NO HABITS YET              │
│                                   │
│  🌱                               │
│                                   │
│  Start building your first habit  │
│  Small steps lead to big changes  │
│                                   │
│  [+ Create First Habit]           │
│  [Browse Templates]               │
└───────────────────────────────────┘

NEW SPACE - No chat yet:
┌───────────────────────────────────┐
│     NO MESSAGES YET 💬            │
│                                   │
│  Be the first to say something!   │
│                                   │
│  [👋 Send a greeting]             │
└───────────────────────────────────┘

NO NOTIFICATIONS:
┌───────────────────────────────────┐
│  ALL CAUGHT UP! ✅                 │
│                                   │
│  No new notifications             │
│  Check back later                 │
└───────────────────────────────────┘

SEARCH - No results:
┌───────────────────────────────────┐
│  NO RESULTS FOR "xyz"             │
│                                   │
│  Try a different search term      │
│  or create a new habit            │
│                                   │
│  [+ Create New Habit]             │
└───────────────────────────────────┘
```

---

# 12. 🔄 COMPLETE USER JOURNEY MAPS

```
JOURNEY 1: SOLO PERSONAL USER
─────────────────────────────────────────
Day 1:  Discovers Pact (SEO/social media)
        → Lands on landing page
        → Signs up (email)
        → Verifies email
        → Chooses Personal Mode
        → Creates first habit (template)
        → Sets first goal
        → Enables notifications
        → Logs first habit ✅
        → "First Step" badge earned 🏆
        → AI Coach introduces itself

Day 2:  Morning notification fires
        → Opens app
        → Logs morning habit ✅
        → 2-day streak starts 🔥
        → Starts journal entry

Day 3:  Day 3 check-in email arrives
        → Opens app
        → Mood check-in (30 seconds)
        → AI insight appears
        → Sets another goal

Day 7:  7-day streak milestone 🔥
        → Badge earned: "First Week"
        → AI weekly summary
        → Prompt: "Invite a friend?"
        → [Maybe Later] - not ready

Day 14: Journal streak: 10 days
        → Full journal history locked
        → Upgrade prompt appears
        → Views pricing
        → [Maybe Later]

Day 21: AI insight: "You're 80% more
         consistent on days you wake
         before 7AM"
        → Wow moment 💡
        → Decides to upgrade

Day 22: Upgrades to Personal Pro
        → $6.99/month
        → Unlocks AI Coach chat
        → Unlocks full analytics
        → Streak protection enabled

Day 30: 30-day streak! 🔥🏆
        → Epic celebration animation
        → "Consistency Champion" badge
        → Share card generated
        → Posts to Instagram Stories
        → Friend sees it → asks about app
        → Sends them invite link
        → Friend joins → User gets
          1 month free upgrade credit

Month 2: Friend joins space together
         → Discovers Social Mode
         → Now uses BOTH modes

─────────────────────────────────────────
JOURNEY 2: SOCIAL FIRST USER
─────────────────────────────────────────
Day 1:  Friend shares invite link
        → Lands on invite page
        → "Join The Study Squad"
        → Signs up (Google OAuth)
        → Profile setup (2 minutes)
        → Joins The Study Squad space
        → Gets 1 month Pro FREE 🎁
        → Explores space dashboard
        → Sees friend's habit streaks
        → Adds their own habits to space

Day 2:  Gets nudged by friend 👊
        → Opens app to respond
        → Logs habit → sends back
        → "Ha! Your turn! 😏"
        → Natural engagement loop

Day 3:  First group study session
        → Joins video call
        → All doing pomodoro together
        → 4 people × 25 minutes = focus

Day 7:  Sees "Personal Mode" tab
        → Explores it
        → "Whoa, I can journal privately?"
        → Starts evening check-in habit
        → Mood tracking begins

Day 14: AI cross-mode insight
        "You study 50% better on days
         you engage with your study group"
        → Sees value of both modes
        → Upgrades to Full Pro

Day 30: Power user
        → Using both modes daily
        → Morning: Personal dashboard
        → Daytime: Work/Study spaces
        → Evening: Journal + mood log
        → Refers 3 friends (gets Pro credit)

─────────────────────────────────────────
JOURNEY 3: TEAM/WORK USER
─────────────────────────────────────────
Week 1: Team lead discovers Pact
        → Sees "Work Space" feature
        → Creates team space
        → Invites 8 team members
        → Sets team accountability habits
        → Schedules Monday standup call

Week 2: Team using it daily
        → Manager sees dashboard
        → "Who's behind on tasks?"
        → Sends nudge to struggling member
        → Team challenges each other

Week 3: Productivity visibly improves
        → Manager wants more features
        → Upgrades to Team Plan
        → $15.99 × 8 = $127.92/month

Month 2: Team expanding
         → Invites more team members
         → Now 15 people on Team plan
         → $15.99 × 15 = $239.85/month

Month 6: Company adopts it
         → Multiple teams using it
         → Enterprise conversation starts
         → Custom pricing negotiated
```

---

## 📊 Flow Statistics Summary

```
KEY USER FLOW METRICS TO OPTIMIZE

REGISTRATION FUNNEL:
Landing → Sign up click:     30%
Sign up → Verify email:      85%
Verify → Mode selection:     95%
Mode → First habit:          80%
First habit → Day 2 return:  60%
Target: 40% Day-7 retention

CONVERSION FUNNEL:
Free → See upgrade prompt:   100%
See prompt → View pricing:   40%
View pricing → Start trial:  25%
Trial → Convert to paid:     60%
Target: 5-8% free → paid

VIRAL FUNNEL:
User → Sends invite:         35%
Invite → Friend opens link:  60%
Friend opens → Signs up:     45%
Overall K-factor target:     1.3

ENGAGEMENT FUNNEL:
Daily active users:          40% of MAU
Habits logged per DAU:       3.2 avg
Sessions per DAU:            2.1 avg
Session length:              8 minutes avg
Target: 40%+ DAU/MAU ratio
```

---

**This is the COMPLETE user flow for every part of Pact.**


```