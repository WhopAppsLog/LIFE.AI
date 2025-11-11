import React, { useState, useEffect } from 'react';
import { Flame, Zap, Award, BookOpen, DollarSign, Heart, Briefcase, Home, Users, Brain, ChevronRight, Star, TrendingUp, Lock, ChevronDown, Loader2, Sparkles, Target, CheckCircle2, Circle } from 'lucide-react';

export default function LifeAI() {
  const [user, setUser] = useState({
    xp: 0,
    level: 1,
    streak: 0,
    badges: 0
  });

  const [activeTab, setActiveTab] = useState('learn');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [completedTasks, setCompletedTasks] = useState({});
  const [expandedHowTo, setExpandedHowTo] = useState(null);
  const [loadingHowTo, setLoadingHowTo] = useState(null);
  const [howToContent, setHowToContent] = useState({});
  const [thinkingProcess, setThinkingProcess] = useState({});

  const calculateLevel = (xp) => {
    let level = 1;
    let xpRequired = 100;
    let totalXp = 0;
    
    while (totalXp + xpRequired <= xp) {
      totalXp += xpRequired;
      level++;
      xpRequired = Math.floor(100 * Math.pow(1.15, level - 1));
    }
    
    return { level, currentLevelXp: xp - totalXp, xpRequired };
  };

  const gainXP = (amount) => {
    const newXp = user.xp + amount;
    const { level: newLevel } = calculateLevel(newXp);
    const oldLevel = user.level;
    
    setUser(prev => ({
      ...prev,
      xp: newXp,
      level: newLevel
    }));

    if (newLevel > oldLevel) {
      setUser(prev => ({ ...prev, badges: prev.badges + 1 }));
    }
  };

  const completeTask = (categoryId, skillIndex, taskIndex) => {
    const taskKey = `${categoryId}-${skillIndex}-${taskIndex}`;
    if (completedTasks[taskKey]) return;
    
    setCompletedTasks(prev => ({ ...prev, [taskKey]: true }));
    gainXP(50);
    setUser(prev => ({ ...prev, streak: prev.streak + 1 }));
  };

  const fetchHowTo = async (categoryId, skillIndex, taskIndex, taskName, categoryTitle) => {
    const howToKey = `${categoryId}-${skillIndex}-${taskIndex}`;
    
    if (howToContent[howToKey]) {
      setExpandedHowTo(expandedHowTo === howToKey ? null : howToKey);
      return;
    }

    setLoadingHowTo(howToKey);
    setExpandedHowTo(howToKey);
    setThinkingProcess(prev => ({ ...prev, [howToKey]: 'Analyzing your learning needs...' }));

    setTimeout(() => {
      setThinkingProcess(prev => ({ ...prev, [howToKey]: 'Researching best practices and methods...' }));
    }, 800);

    setTimeout(() => {
      setThinkingProcess(prev => ({ ...prev, [howToKey]: 'Creating personalized learning guide...' }));
    }, 1600);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          temperature: 0.7,
          messages: [
            { 
              role: "user", 
              content: `You are a practical life skills educator. Create a comprehensive, actionable guide for: "${taskName}" in the context of ${categoryTitle}.

Structure your response as follows:
1. Brief overview (1-2 sentences explaining why this skill matters)
2. Step-by-step instructions (4-6 clear, actionable steps)
3. Pro tips (2-3 insider tips that make a real difference)
4. Common mistakes to avoid (2-3 pitfalls)
5. Next steps (1 sentence on how to continue improving)

Keep it practical, encouraging, and under 250 words. Use a friendly, conversational tone.` 
            }
          ],
        })
      });

      const data = await response.json();
      const content = data.content.find(item => item.type === "text")?.text || "Unable to load guide. Please try again.";
      
      setHowToContent(prev => ({ ...prev, [howToKey]: content }));
      setThinkingProcess(prev => ({ ...prev, [howToKey]: null }));
    } catch (error) {
      setHowToContent(prev => ({ 
        ...prev, 
        [howToKey]: "Unable to load guide at this time. Please check your connection and try again." 
      }));
      setThinkingProcess(prev => ({ ...prev, [howToKey]: null }));
    } finally {
      setLoadingHowTo(null);
    }
  };

  const categories = [
    {
      id: 'finance',
      icon: DollarSign,
      title: 'Financial Literacy',
      color: 'from-emerald-500 to-teal-600',
      unlockLevel: 1,
      skills: [
        {
          name: 'Budgeting Basics',
          tasks: ['Create your first budget', 'Track expenses for a week', 'Identify spending patterns'],
          unlockLevel: 1
        },
        {
          name: 'Credit Scores',
          tasks: ['Learn what affects credit', 'Check your credit report', 'Set up payment reminders'],
          unlockLevel: 3
        },
        {
          name: 'Investing 101',
          tasks: ['Understand stocks vs bonds', 'Learn about compound interest', 'Research index funds'],
          unlockLevel: 5
        },
        {
          name: 'Taxes Made Simple',
          tasks: ['Understand tax brackets', 'Learn about deductions', 'File a practice return'],
          unlockLevel: 7
        },
        {
          name: 'Saving Strategies',
          tasks: ['Set up emergency fund', 'Automate your savings', 'Create financial goals'],
          unlockLevel: 10
        },
        {
          name: 'Retirement Planning',
          tasks: ['Learn about 401k vs IRA', 'Calculate retirement needs', 'Start contribution plan'],
          unlockLevel: 15
        },
        {
          name: 'Real Estate Basics',
          tasks: ['Understand mortgages', 'Learn about property investment', 'Calculate ROI'],
          unlockLevel: 20
        },
        {
          name: 'Advanced Investing',
          tasks: ['Diversify portfolio', 'Research ETFs', 'Understand market cycles'],
          unlockLevel: 25
        },
        {
          name: 'Debt Management',
          tasks: ['Create debt payoff plan', 'Understand good vs bad debt', 'Negotiate lower rates'],
          unlockLevel: 30
        },
        {
          name: 'Insurance Literacy',
          tasks: ['Compare insurance policies', 'Understand coverage types', 'Calculate adequate coverage'],
          unlockLevel: 35
        }
      ],
      description: 'Master your money, secure your future'
    },
    {
      id: 'mental',
      icon: Brain,
      title: 'Mental Wellness',
      color: 'from-purple-500 to-pink-600',
      unlockLevel: 1,
      skills: [
        {
          name: 'Stress Management',
          tasks: ['Practice deep breathing', 'Try progressive muscle relaxation', 'Identify stress triggers'],
          unlockLevel: 1
        },
        {
          name: 'Mindfulness',
          tasks: ['Complete 5-minute meditation', 'Practice mindful eating', 'Do a body scan'],
          unlockLevel: 4
        },
        {
          name: 'Emotional Intelligence',
          tasks: ['Name your emotions', 'Practice empathy exercise', 'Journal your feelings'],
          unlockLevel: 6
        },
        {
          name: 'Building Resilience',
          tasks: ['Reframe negative thoughts', 'Set small achievable goals', 'Celebrate small wins'],
          unlockLevel: 9
        },
        {
          name: 'Sleep Optimization',
          tasks: ['Create bedtime routine', 'Optimize sleep environment', 'Track sleep patterns'],
          unlockLevel: 12
        },
        {
          name: 'Anxiety Management',
          tasks: ['Identify anxiety triggers', 'Practice grounding techniques', 'Challenge anxious thoughts'],
          unlockLevel: 16
        },
        {
          name: 'Self-Compassion',
          tasks: ['Practice positive self-talk', 'Forgive past mistakes', 'Treat yourself kindly'],
          unlockLevel: 20
        },
        {
          name: 'Mindful Living',
          tasks: ['Practice present moment awareness', 'Reduce digital distractions', 'Engage senses daily'],
          unlockLevel: 25
        },
        {
          name: 'Mental Health Advocacy',
          tasks: ['Educate others about mental health', 'Recognize warning signs', 'Connect people to resources'],
          unlockLevel: 30
        }
      ],
      description: 'Build emotional strength and self-awareness'
    },
    {
      id: 'career',
      icon: Briefcase,
      title: 'Career Skills',
      color: 'from-blue-500 to-cyan-600',
      unlockLevel: 2,
      skills: [
        {
          name: 'Resume Building',
          tasks: ['Write achievement-focused bullets', 'Optimize for ATS systems', 'Get peer feedback'],
          unlockLevel: 2
        },
        {
          name: 'Interview Mastery',
          tasks: ['Practice STAR method', 'Prepare questions to ask', 'Do mock interview'],
          unlockLevel: 5
        },
        {
          name: 'Networking',
          tasks: ['Update LinkedIn profile', 'Reach out to 3 contacts', 'Attend networking event'],
          unlockLevel: 8
        },
        {
          name: 'Salary Negotiation',
          tasks: ['Research market rates', 'Practice negotiation script', 'Know your walk-away point'],
          unlockLevel: 11
        },
        {
          name: 'Personal Branding',
          tasks: ['Define your unique value', 'Create online portfolio', 'Share your expertise'],
          unlockLevel: 14
        },
        {
          name: 'Leadership Fundamentals',
          tasks: ['Learn delegation skills', 'Practice giving feedback', 'Develop team vision'],
          unlockLevel: 18
        },
        {
          name: 'Project Management',
          tasks: ['Create project timeline', 'Manage stakeholders', 'Track deliverables'],
          unlockLevel: 22
        },
        {
          name: 'Professional Writing',
          tasks: ['Write clear emails', 'Create effective reports', 'Master business communication'],
          unlockLevel: 26
        },
        {
          name: 'Career Pivoting',
          tasks: ['Identify transferable skills', 'Research new industries', 'Create transition plan'],
          unlockLevel: 30
        },
        {
          name: 'Entrepreneurship Basics',
          tasks: ['Validate business idea', 'Create business plan', 'Understand basic accounting'],
          unlockLevel: 35
        }
      ],
      description: 'Navigate your professional journey with confidence'
    },
    {
      id: 'relationships',
      icon: Heart,
      title: 'Relationships',
      color: 'from-rose-500 to-red-600',
      unlockLevel: 3,
      skills: [
        {
          name: 'Communication Skills',
          tasks: ['Practice "I" statements', 'Ask open-ended questions', 'Avoid assumptions'],
          unlockLevel: 3
        },
        {
          name: 'Conflict Resolution',
          tasks: ['Stay calm during disagreement', 'Find common ground', 'Apologize effectively'],
          unlockLevel: 6
        },
        {
          name: 'Active Listening',
          tasks: ['Listen without interrupting', 'Reflect back what you hear', 'Ask clarifying questions'],
          unlockLevel: 9
        },
        {
          name: 'Setting Boundaries',
          tasks: ['Identify your limits', 'Communicate boundaries clearly', 'Maintain consistency'],
          unlockLevel: 12
        },
        {
          name: 'Building Trust',
          tasks: ['Keep your commitments', 'Be vulnerable appropriately', 'Show consistency'],
          unlockLevel: 15
        },
        {
          name: 'Romantic Relationships',
          tasks: ['Understand love languages', 'Maintain healthy independence', 'Navigate difficult conversations'],
          unlockLevel: 19
        },
        {
          name: 'Family Dynamics',
          tasks: ['Set family boundaries', 'Navigate family conflicts', 'Balance obligations'],
          unlockLevel: 23
        },
        {
          name: 'Friendship Maintenance',
          tasks: ['Prioritize quality time', 'Support friends in crisis', 'Keep in touch regularly'],
          unlockLevel: 27
        },
        {
          name: 'Forgiveness & Healing',
          tasks: ['Process betrayal healthily', 'Practice forgiveness', 'Move forward from hurt'],
          unlockLevel: 32
        }
      ],
      description: 'Cultivate meaningful connections'
    },
    {
      id: 'home',
      icon: Home,
      title: 'Adulting Essentials',
      color: 'from-orange-500 to-amber-600',
      unlockLevel: 1,
      skills: [
        {
          name: 'Cooking Basics',
          tasks: ['Master 3 simple recipes', 'Learn knife skills', 'Meal prep for the week'],
          unlockLevel: 1
        },
        {
          name: 'Home Maintenance',
          tasks: ['Change air filter', 'Fix a leaky faucet', 'Basic tool identification'],
          unlockLevel: 4
        },
        {
          name: 'Time Management',
          tasks: ['Use time blocking', 'Prioritize with Eisenhower Matrix', 'Eliminate time wasters'],
          unlockLevel: 7
        },
        {
          name: 'Laundry & Cleaning',
          tasks: ['Sort clothes properly', 'Remove common stains', 'Create cleaning schedule'],
          unlockLevel: 10
        },
        {
          name: 'First Aid',
          tasks: ['Learn CPR basics', 'Treat minor wounds', 'Stock first aid kit'],
          unlockLevel: 13
        },
        {
          name: 'Car Maintenance',
          tasks: ['Change a tire', 'Check fluid levels', 'Understand warning lights'],
          unlockLevel: 17
        },
        {
          name: 'Home Organization',
          tasks: ['Declutter systematically', 'Create storage systems', 'Maintain order daily'],
          unlockLevel: 21
        },
        {
          name: 'Basic Repairs',
          tasks: ['Patch drywall', 'Fix running toilet', 'Replace light fixtures'],
          unlockLevel: 25
        },
        {
          name: 'Grocery Shopping',
          tasks: ['Plan meals weekly', 'Shop on budget', 'Reduce food waste'],
          unlockLevel: 29
        },
        {
          name: 'Home Safety',
          tasks: ['Install smoke detectors', 'Create emergency plan', 'Childproof home'],
          unlockLevel: 33
        }
      ],
      description: 'Master the practical skills of independence'
    },
    {
      id: 'social',
      icon: Users,
      title: 'Social Intelligence',
      color: 'from-indigo-500 to-violet-600',
      unlockLevel: 4,
      skills: [
        {
          name: 'Reading Body Language',
          tasks: ['Identify closed vs open posture', 'Notice micro-expressions', 'Match tone to context'],
          unlockLevel: 4
        },
        {
          name: 'Small Talk Mastery',
          tasks: ['Start conversations naturally', 'Find common interests', 'Exit gracefully'],
          unlockLevel: 7
        },
        {
          name: 'Public Speaking',
          tasks: ['Structure a 3-minute talk', 'Practice power poses', 'Manage speaking anxiety'],
          unlockLevel: 10
        },
        {
          name: 'Empathy Building',
          tasks: ['Practice perspective-taking', 'Validate others feelings', 'Suspend judgment'],
          unlockLevel: 13
        },
        {
          name: 'Social Confidence',
          tasks: ['Challenge negative thoughts', 'Practice self-compassion', 'Take social risks'],
          unlockLevel: 16
        },
        {
          name: 'Influence & Persuasion',
          tasks: ['Learn reciprocity principle', 'Build genuine rapport', 'Present compelling arguments'],
          unlockLevel: 20
        },
        {
          name: 'Networking Events',
          tasks: ['Work the room effectively', 'Follow up professionally', 'Build lasting connections'],
          unlockLevel: 24
        },
        {
          name: 'Difficult Conversations',
          tasks: ['Address issues directly', 'Stay calm under pressure', 'Find win-win solutions'],
          unlockLevel: 28
        },
        {
          name: 'Cultural Intelligence',
          tasks: ['Learn about other cultures', 'Avoid cultural faux pas', 'Communicate cross-culturally'],
          unlockLevel: 32
        }
      ],
      description: 'Navigate social situations with ease'
    }
  ];

  const availableCategories = categories.filter(cat => user.level >= cat.unlockLevel);
  const lockedCategories = categories.filter(cat => user.level < cat.unlockLevel);

  const getAvailableSkills = (category) => {
    return category.skills.filter(skill => user.level >= skill.unlockLevel);
  };

  const getLockedSkills = (category) => {
    return category.skills.filter(skill => user.level < skill.unlockLevel);
  };

  const levelInfo = calculateLevel(user.xp);
  const xpToNextLevel = levelInfo.xpRequired;
  const xpProgress = (levelInfo.currentLevelXp / xpToNextLevel) * 100;

  const tabs = [
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'achievements', label: 'Achievements', icon: Award }
  ];

  const completedTasksCount = Object.keys(completedTasks).length;
  const totalTasks = categories.reduce((acc, cat) => 
    acc + cat.skills.reduce((sum, skill) => sum + skill.tasks.length, 0), 0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <style>{`
        @keyframes ripple {
          0% {
            transform: scale(0);
            opacity: 0.6;
          }
          100% {
            transform: scale(4);
            opacity: 0;
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        
        .animate-ripple {
          animation: ripple 0.8s cubic-bezier(0, 0, 0.2, 1);
        }
        
        .animate-slideDown {
          animation: slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .animate-pulse-slow {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }

        .ripple-container {
          position: relative;
          overflow: hidden;
        }

        .ripple-effect {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, currentColor 0%, transparent 70%);
          pointer-events: none;
        }

        .glass-effect {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(148, 163, 184, 0.1);
        }

        .hover-lift {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }

        .hover-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
        }
      `}</style>

      {/* Header */}
      <div className="glass-effect sticky top-0 z-50 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-3xl flex items-center justify-center text-4xl shadow-2xl shadow-cyan-500/40">
                  🎓
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-sm font-bold border-4 border-slate-900 shadow-xl">
                  {user.level}
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight mb-1">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                    LIFE.AI
                  </span>
                </h1>
                <p className="text-slate-400 text-sm">The skills school never taught you</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="glass-effect px-5 py-3 rounded-2xl hover-lift">
                <div className="text-xs text-slate-400 mb-1 font-medium">Total XP</div>
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  {user.xp}
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`ripple-container flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xl shadow-cyan-500/30'
                      : 'glass-effect text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {activeTab === 'learn' && (
          <>
            {/* Stats Cards */}
            <div className="flex gap-4 mb-8">
              <div className="glass-effect rounded-2xl p-4 hover-lift border-yellow-500/20 flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-slate-400 font-medium">Level {user.level}</div>
                    <div className="w-full bg-slate-800/50 rounded-full h-1.5 mt-1 mb-1">
                      <div 
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 h-1.5 rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${xpProgress}%` }}
                      />
                    </div>
                    <div className="text-xs text-slate-500">
                      {levelInfo.currentLevelXp} / {xpToNextLevel} XP
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-effect rounded-2xl p-4 hover-lift border-red-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Flame className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Streak</div>
                    <div className="text-xl font-bold text-red-400">{user.streak} Days 🔥</div>
                  </div>
                </div>
              </div>

              <div className="glass-effect rounded-2xl p-4 hover-lift border-purple-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Badges</div>
                    <div className="text-xl font-bold text-purple-400">{user.badges} 🏆</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Categories Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
              {availableCategories.map((category) => {
                const Icon = category.icon;
                const availableSkills = getAvailableSkills(category);
                const lockedSkills = getLockedSkills(category);
                const isExpanded = selectedCategory === category.id;
                
                return (
                  <div
                    key={category.id}
                    className={`glass-effect rounded-3xl overflow-hidden transition-all duration-500 ${
                      isExpanded ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div 
                      onClick={() => setSelectedCategory(isExpanded ? null : category.id)}
                      className="ripple-container p-8 cursor-pointer hover:bg-slate-800/30 transition-all"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300`}>
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold mb-1">{category.title}</h3>
                            <p className="text-slate-400 text-sm">{category.description}</p>
                          </div>
                        </div>
                        <ChevronRight className={`w-6 h-6 text-slate-500 transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`} />
                      </div>
                      
                      <div className="flex items-center gap-6 text-sm mt-6">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          <span className="font-semibold text-emerald-400">{availableSkills.length} Available</span>
                        </div>
                        {lockedSkills.length > 0 && (
                          <div className="flex items-center gap-2">
                            <Lock className="w-5 h-5 text-slate-500" />
                            <span className="text-slate-500">{lockedSkills.length} Locked</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-slate-800/50 bg-slate-900/50 p-6 animate-slideDown">
                        <div className={isExpanded && availableSkills.length > 3 ? 'grid md:grid-cols-2 gap-6' : 'space-y-4'}>
                          {availableSkills.map((skill, skillIdx) => {
                            const actualSkillIdx = category.skills.indexOf(skill);
                            const skillExpanded = selectedSkill === `${category.id}-${actualSkillIdx}`;
                            
                            return (
                              <div key={actualSkillIdx} className="glass-effect rounded-2xl overflow-hidden">
                                <button
                                  onClick={() => setSelectedSkill(skillExpanded ? null : `${category.id}-${actualSkillIdx}`)}
                                  className="ripple-container w-full flex items-center justify-between p-5 hover:bg-slate-800/50 transition-all"
                                >
                                  <div className="flex items-center gap-3">
                                    <Star className="w-5 h-5 text-yellow-400" />
                                    <span className="text-base font-bold">{skill.name}</span>
                                  </div>
                                  <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${skillExpanded ? 'rotate-180' : ''}`} />
                                </button>
                                
                                {skillExpanded && (
                                  <div className="px-5 pb-5 space-y-3 animate-slideDown">
                                    {skill.tasks.map((task, taskIdx) => {
                                      const taskKey = `${category.id}-${actualSkillIdx}-${taskIdx}`;
                                      const isCompleted = completedTasks[taskKey];
                                      const howToKey = taskKey;
                                      const isExpanded = expandedHowTo === howToKey;
                                      const isLoading = loadingHowTo === howToKey;
                                      const thinking = thinkingProcess[howToKey];
                                      
                                      return (
                                        <div key={taskIdx} className="space-y-3">
                                          <button
                                            onClick={() => !isCompleted && completeTask(category.id, actualSkillIdx, taskIdx)}
                                            disabled={isCompleted}
                                            className={`ripple-container w-full flex items-center gap-4 p-4 rounded-xl text-sm transition-all ${
                                              isCompleted 
                                                ? 'bg-emerald-500/20 border-2 border-emerald-500/30' 
                                                : 'bg-slate-800/40 hover:bg-slate-800/70 hover-lift border-2 border-slate-700/50'
                                            }`}
                                          >
                                            <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                              isCompleted ? 'bg-emerald-500 border-emerald-400 shadow-lg shadow-emerald-500/50' : 'border-slate-600'
                                            }`}>
                                              {isCompleted ? <CheckCircle2 className="w-4 h-4 text-white" /> : <Circle className="w-4 h-4 text-slate-600" />}
                                            </div>
                                            <span className={`flex-1 text-left font-medium ${isCompleted ? 'line-through text-emerald-300' : 'text-slate-200'}`}>{task}</span>
                                            {!isCompleted && (
                                              <span className="text-yellow-400 font-bold text-xs px-3 py-1.5 bg-yellow-400/10 rounded-lg border border-yellow-400/30">
                                                +50 XP
                                              </span>
                                            )}
                                          </button>

                                          {!isCompleted && (
                                            <button
                                              onClick={() => fetchHowTo(category.id, actualSkillIdx, taskIdx, task, category.title)}
                                              className="ripple-container ml-10 flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 hover:from-blue-500/30 hover:to-cyan-500/30 text-blue-400 text-sm font-semibold rounded-xl transition-all hover-lift border border-blue-500/30"
                                            >
                                              {isLoading ? (
                                                <>
                                                  <Loader2 className="w-4 h-4 animate-spin" />
                                                  <span className="animate-pulse-slow">Generating guide...</span>
                                                </>
                                              ) : (
                                                <>
                                                  <BookOpen className="w-4 h-4" />
                                                  AI Learning Guide
                                                  <Sparkles className="w-4 h-4" />
                                                </>
                                              )}
                                            </button>
                                          )}

                                          {thinking && (
                                            <div className="ml-10 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20 animate-slideDown">
                                              <div className="flex items-center gap-3">
                                                <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                                                <span className="text-sm text-blue-400 font-medium animate-pulse-slow">{thinking}</span>
                                              </div>
                                            </div>
                                          )}

                                          {isExpanded && howToContent[howToKey] && !thinking && (
                                            <div className="ml-10 glass-effect rounded-2xl p-6 border-2 border-blue-500/30 animate-slideDown">
                                              <div className="flex items-start gap-4 mb-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                                  <BookOpen className="w-6 h-6 text-white" />
                                                </div>
                                                <div className="flex-1">
                                                  <h4 className="text-lg font-bold text-blue-400 mb-1">How to: {task}</h4>
                                                  <p className="text-xs text-slate-400">AI-powered learning guide</p>
                                                </div>
                                              </div>
                                              <div className="prose prose-invert prose-sm max-w-none">
                                                <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                                                  {howToContent[howToKey]}
                                                </div>
                                              </div>
                                            </div>
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        
                        {lockedSkills.length > 0 && (
                          <div className="mt-8 pt-6 border-t border-slate-800/50">
                            <div className="text-sm text-slate-500 font-bold mb-4 flex items-center gap-2">
                              <Lock className="w-4 h-4" />
                              LOCKED SKILLS - Level up to unlock
                            </div>
                            <div className="grid md:grid-cols-2 gap-3">
                              {lockedSkills.map((skill, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-800/50 opacity-60"
                                >
                                  <div className="flex items-center gap-3">
                                    <Lock className="w-5 h-5 text-slate-600" />
                                    <span className="text-sm font-medium text-slate-500">{skill.name}</span>
                                  </div>
                                  <span className="text-xs text-slate-600 font-bold bg-slate-800/50 px-3 py-1 rounded-lg">
                                    Level {skill.unlockLevel}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
              
              {/* Locked Categories */}
              {lockedCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <div
                    key={category.id}
                    className="glass-effect rounded-3xl p-8 opacity-50 relative overflow-hidden"
                  >
                    <div className="absolute top-4 right-4 bg-slate-800/90 px-4 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm">
                      <Lock className="w-4 h-4 text-slate-400" />
                      <span className="text-sm font-bold text-slate-400">Level {category.unlockLevel}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} opacity-50 flex items-center justify-center`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-600 mb-1">{category.title}</h3>
                        <p className="text-slate-600 text-sm">{category.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-slate-600 mt-6">
                      <Target className="w-5 h-5" />
                      <span>{category.skills.length} Skills to unlock</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-8">
            <div className="glass-effect rounded-3xl p-10">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-cyan-400" />
                Your Learning Journey
              </h2>
              
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="glass-effect rounded-2xl p-6">
                    <div className="text-sm text-slate-400 mb-3 font-medium">Total Progress</div>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-5xl font-bold text-cyan-400">{completedTasksCount}</span>
                      <span className="text-slate-500 text-lg">/ {totalTasks} tasks</span>
                    </div>
                    <div className="w-full bg-slate-800/50 rounded-full h-4 mb-2">
                      <div 
                        className="bg-gradient-to-r from-cyan-400 to-blue-500 h-4 rounded-full transition-all duration-700"
                        style={{ width: `${(completedTasksCount / totalTasks) * 100}%` }}
                      />
                    </div>
                    <div className="text-sm text-slate-500">
                      {Math.round((completedTasksCount / totalTasks) * 100)}% Complete
                    </div>
                  </div>

                  <div className="glass-effect rounded-2xl p-6">
                    <div className="text-sm text-slate-400 mb-4 font-medium">Categories Unlocked</div>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-5xl font-bold text-purple-400">{availableCategories.length}</span>
                      <span className="text-slate-500 text-lg">/ {categories.length}</span>
                    </div>
                    <div className="space-y-2">
                      {availableCategories.slice(0, 4).map(cat => (
                        <div key={cat.id} className="flex items-center gap-3 text-sm text-slate-400">
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${cat.color}`} />
                          <span>{cat.title}</span>
                        </div>
                      ))}
                      {availableCategories.length > 4 && (
                        <div className="text-sm text-slate-500 pl-6">
                          +{availableCategories.length - 4} more categories
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/30 rounded-2xl p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <Zap className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-slate-400 font-medium">Current Level</div>
                        <div className="text-3xl font-bold text-yellow-400">Level {user.level}</div>
                      </div>
                    </div>
                    <div className="text-sm text-slate-400 mb-3">Progress to Level {user.level + 1}</div>
                    <div className="w-full bg-slate-800/50 rounded-full h-4 mb-2">
                      <div 
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 h-4 rounded-full transition-all duration-700"
                        style={{ width: `${xpProgress}%` }}
                      />
                    </div>
                    <div className="text-sm text-slate-500">
                      {levelInfo.currentLevelXp} / {xpToNextLevel} XP ({Math.round(xpProgress)}%)
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 border-2 border-red-500/30 rounded-2xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-red-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <Flame className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-slate-400 font-medium">Current Streak</div>
                        <div className="text-3xl font-bold text-red-400">{user.streak} Days 🔥</div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 mt-4">
                      Keep learning daily to maintain your streak!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-effect rounded-3xl p-10">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Target className="w-7 h-7 text-yellow-400" />
                Next Unlocks
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {lockedCategories.slice(0, 4).map((cat) => {
                  const Icon = cat.icon;
                  const levelsToGo = cat.unlockLevel - user.level;
                  return (
                    <div key={cat.id} className="flex items-center justify-between p-5 glass-effect rounded-2xl hover-lift">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} opacity-50 flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-slate-300">{cat.title}</div>
                          <div className="text-xs text-slate-500">{cat.skills.length} skills</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-slate-400">Level {cat.unlockLevel}</div>
                        <div className="text-xs text-slate-600">{levelsToGo} levels</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="space-y-8">
            <div className="glass-effect rounded-3xl p-10">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Award className="w-8 h-8 text-purple-400" />
                Your Achievements
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6 mb-10">
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-500/30 rounded-2xl p-8 text-center hover-lift">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-4xl shadow-2xl">
                    🏆
                  </div>
                  <div className="text-4xl font-bold text-purple-400 mb-2">{user.badges}</div>
                  <div className="text-sm text-slate-400 font-medium">Total Badges</div>
                </div>

                <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/30 rounded-2xl p-8 text-center hover-lift">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-4xl shadow-2xl">
                    ⚡
                  </div>
                  <div className="text-4xl font-bold text-cyan-400 mb-2">{completedTasksCount}</div>
                  <div className="text-sm text-slate-400 font-medium">Tasks Completed</div>
                </div>

                <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border-2 border-emerald-500/30 rounded-2xl p-8 text-center hover-lift">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-4xl shadow-2xl">
                    📚
                  </div>
                  <div className="text-4xl font-bold text-emerald-400 mb-2">{availableCategories.length}</div>
                  <div className="text-sm text-slate-400 font-medium">Categories Mastered</div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-300 mb-6">Recent Milestones</h3>
                
                {user.level >= 5 && (
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-2 border-yellow-500/20 rounded-2xl hover-lift">
                    <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl shadow-lg">
                      🌟
                    </div>
                    <div>
                      <div className="font-bold text-yellow-400 text-lg mb-1">Rising Star</div>
                      <div className="text-sm text-slate-400">Reached Level 5 - You're building momentum!</div>
                    </div>
                  </div>
                )}

                {completedTasksCount >= 10 && (
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-2 border-emerald-500/20 rounded-2xl hover-lift">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl shadow-lg">
                      ✅
                    </div>
                    <div>
                      <div className="font-bold text-emerald-400 text-lg mb-1">Task Master</div>
                      <div className="text-sm text-slate-400">Completed 10+ tasks - Keep up the great work!</div>
                    </div>
                  </div>
                )}

                {user.streak >= 7 && (
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-red-500/10 to-orange-500/10 border-2 border-red-500/20 rounded-2xl hover-lift">
                    <div className="w-14 h-14 bg-gradient-to-br from-red-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl shadow-lg">
                      🔥
                    </div>
                    <div>
                      <div className="font-bold text-red-400 text-lg mb-1">Week Warrior</div>
                      <div className="text-sm text-slate-400">7-day streak - Your dedication is inspiring!</div>
                    </div>
                  </div>
                )}

                {availableCategories.length >= 3 && (
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-2 border-purple-500/20 rounded-2xl hover-lift">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl shadow-lg">
                      🎯
                    </div>
                    <div>
                      <div className="font-bold text-purple-400 text-lg mb-1">Well-Rounded</div>
                      <div className="text-sm text-slate-400">Unlocked 3+ categories - You're diversifying your skills!</div>
                    </div>
                  </div>
                )}

                {user.level === 1 && completedTasksCount === 0 && (
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-2 border-cyan-500/20 rounded-2xl hover-lift">
                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl shadow-lg">
                      🚀
                    </div>
                    <div>
                      <div className="font-bold text-cyan-400 text-lg mb-1">Just Getting Started</div>
                      <div className="text-sm text-slate-400">Complete your first task to begin your learning journey!</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
                            