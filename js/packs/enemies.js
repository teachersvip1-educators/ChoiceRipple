/* ChoiceLabs — Loving difficult people (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js enemies */
CRData.pack({
 "topic": "enemies",
 "scenarios": [
  {
   "id": "enemies-markers",
   "title": "Rosa, for the fourth time",
   "place": "Kitchen table · after school",
   "verse": {
    "ref": "1 Corinthians 13:4–5",
    "usfm": "1CO.13.4-5"
   },
   "text": "Your poster is due tomorrow, and your little sister Rosa has grabbed your markers for the fourth time this hour. “Play with me,” she begs, leaning on your page. This happens every afternoon. Your jaw tightens as a smudge spreads through your best letter.",
   "ask": "Rosa is waiting for an answer. What do you do?",
   "alt": "At a kitchen table, your little sister leans in hopefully and reaches out to you while you stand with your hands on your hips.",
   "talk": "Who in your family is hardest for you to be patient with? What helps you love them on a long day?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "hip"
    ],
    "them": [
     [
      "k7",
      "hopeful",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "mom",
     "kind": "mixed",
     "act": "tell",
     "label": "Call, “Mom, can you make Rosa leave me alone?”",
     "impact": "Asking for help instead of exploding is a good instinct, and Mom might step in. But Rosa only hears that you want her gone, and tomorrow she will probably be back at the same table, asking the same thing.",
     "next": "Tell Rosa yourself what she can count on: “I need thirty minutes. Then I’ll play one game with you.” Ask Mom to help her wait.",
     "close": "Patience lasts longer when it has a plan."
    },
    {
     "id": "deal",
     "kind": "strong",
     "act": "calm",
     "label": "Take the markers back gently and say, “I need thirty minutes. Then we’ll play one game, I promise”",
     "impact": "Rosa wants time with you, not your markers. A clear limit protects your homework, and a real promise gives her something to wait for. Love that is patient can still say “not yet.”",
     "next": "Set a timer where Rosa can see it, and keep your promise when it rings. Even a short game shows her the wait was worth it.",
     "close": "A kind “not yet” is still a kind answer."
    },
    {
     "id": "slam",
     "kind": "risky",
     "act": "yell",
     "label": "Snap, “Get away from me, Rosa! You ruin everything”",
     "impact": "After four interruptions, losing your temper makes sense. But “you ruin everything” could stay with Rosa long after the poster is done. She might cry, the afternoon gets louder, and the smudge is still there.",
     "next": "Take a breath and go find her: “I’m sorry I yelled. I was stressed. I’ll play one game when I finish.”",
     "close": "Words said in a rush can last a long time."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your poster is due tomorrow. Your little sister Rosa grabs your markers for the fourth time this hour. “Play with me,” she begs, leaning on your page. This happens every afternoon. Now your best letter has a smudge through it.",
     "ask": "Rosa is waiting. What do you do?",
     "talk": "Who in your family is hardest to be patient with? What helps you be kind to them?",
     "choices": {
      "mom": {
       "label": "Call, “Mom, can you make Rosa leave me alone?”",
       "impact": "Asking for help instead of yelling is a good idea. But Rosa only hears that you want her gone. Tomorrow she will probably be back asking the same thing.",
       "next": "Tell Rosa yourself: “I need thirty minutes. Then I’ll play one game with you.” Ask Mom to help her wait.",
       "close": "Being patient is easier with a plan."
      },
      "deal": {
       "label": "Take the markers back gently and say, “Thirty minutes, then one game”",
       "impact": "Rosa wants time with you, not your markers. A clear limit protects your homework. A real promise gives her something to wait for.",
       "next": "Set a timer where Rosa can see it. When it rings, keep your promise and play.",
       "close": "A kind “not yet” is still a kind answer."
      },
      "slam": {
       "label": "Yell, “Get away, Rosa! You ruin everything”",
       "impact": "Being bugged four times is hard, so yelling makes sense. But Rosa might cry, and those words can stick. The poster still has a smudge.",
       "next": "Go find her and say, “I’m sorry I yelled. I’ll play one game when I finish.”",
       "close": "Fast words can hurt for a long time."
      }
     }
    },
    "early": {
     "title": "Rosa wants to play",
     "text": "You are coloring a picture for school. Your little sister Rosa takes your crayons again. “Play with me!” she says. She does this every day. You feel mad.",
     "ask": "Rosa is waiting. What do you do?",
     "talk": "Who is hard to be patient with? What helps you be kind?",
     "choices": {
      "mom": {
       "label": "Call, “Mom, make Rosa go away!”",
       "impact": "Asking Mom for help is a good idea. But Rosa hears that you want her gone. She feels sad.",
       "next": "Tell Rosa, “I will play after I finish.” Mom can help her wait.",
       "close": "Waiting is easier with a plan."
      },
      "deal": {
       "label": "Say, “I will finish, then we will play”",
       "impact": "Rosa just wants you. Now she knows when you will play. She can wait for that.",
       "next": "Finish your picture. Then go play one game with Rosa.",
       "close": "“Not yet” can be kind."
      },
      "slam": {
       "label": "Shout, “Go away! You wreck everything!”",
       "impact": "You feel mad, and that is real. But mean words hurt Rosa. She might cry.",
       "next": "Say, “Sorry I yelled. I will play with you soon.”",
       "close": "Mean words can hurt a long time."
      }
     }
    },
    "high": {
     "text": "You have a chemistry test tomorrow and a shift after school, so tonight is your only study window. Your little sister Rosa has come to the kitchen table four times in an hour, asking you to watch her dance routine. This happens every evening lately. Your patience is thin, and you just lost your place again.",
     "ask": "Rosa is standing there, hopeful. What do you do?",
     "talk": "Who in your family is hardest for you to be patient with right now? What does loving them well look like in a busy season?",
     "choices": {
      "mom": {
       "label": "Call to Mom, “Can you keep Rosa out of here? I’m trying to study”",
       "impact": "Asking for backup instead of blowing up is a decent instinct, and Mom might help. But Rosa hears only that she is in the way, and nothing about when she will get you. Tomorrow evening probably looks the same.",
       "next": "Give Rosa the plan directly: “I need forty minutes. Then I’ll watch the whole routine.” Ask Mom to help her hold out.",
       "close": "Patience lasts longer when it comes with a plan."
      },
      "deal": {
       "label": "Turn to Rosa and say, “I need forty minutes. Then I’ll watch your whole routine, I promise”",
       "impact": "Rosa is after your attention, not trying to sink your test. A clear limit protects your study time, and a specific promise gives her something solid to wait for. Love that is patient can still say “not yet” and mean it kindly.",
       "next": "Set a timer she can see, and when it goes off, close the notes and really watch. Showing up on time is what makes the next “not yet” work.",
       "close": "A kind “not yet” is still a kind answer."
      },
      "slam": {
       "label": "Snap, “Rosa, seriously, get out. You make everything harder”",
       "impact": "Four interruptions on a heavy night would fray anyone. But “you make everything harder” is the kind of line a younger sister can carry for years. The evening gets louder, and you still have not studied.",
       "next": "Find her before bed: “I’m sorry I snapped. I was stressed about the test. Can I watch your routine tomorrow after dinner?”",
       "close": "Words said in a rush can outlast the stress behind them."
      }
     }
    },
    "adult": {
     "title": "Rosa between apartments",
     "place": "Your kitchen · workday afternoon",
     "text": "Your younger sister Rosa is staying with you for a few weeks between apartments. You work from your kitchen table, and she has interrupted your afternoon four times, wanting to talk through her job search. This has been every afternoon for a week. You love her, but a report is due at five and you are losing your patience.",
     "ask": "Rosa is leaning on the table, waiting. What do you do?",
     "talk": "Who in your family is hardest to be patient with right now? Where have you seen love and limits work together?",
     "choices": {
      "mom": {
       "label": "Text Mom, “Can you call Rosa and ask her to give me some space?”",
       "impact": "Reaching for help instead of blowing up is a reasonable instinct, and Mom may well step in. But it sends the hard message through someone else, and Rosa may feel discussed rather than talked to. The interruptions probably continue, now with some hurt added.",
       "next": "Say it to Rosa yourself: “I can’t talk during work hours. Let’s go over the job search at six, just us.” Then keep that time.",
       "close": "Patience lasts longer when it comes with a plan."
      },
      "deal": {
       "label": "Look up and say, “I can’t talk until five. Then I’m all yours for the job search, I promise”",
       "impact": "Rosa is anxious and wants company, not to sink your report. A clear limit protects your work, and a specific time tells her she matters. Love that is patient can still say “not yet,” and say it warmly.",
       "next": "Set a regular time each evening to talk about her search, and guard your work hours the same way each day. Predictable limits are easier on both of you.",
       "close": "A kind “not yet” is still a kind answer."
      },
      "slam": {
       "label": "Snap, “Rosa, I have a job. Some of us actually have to work”",
       "impact": "After a week of interruptions, the frustration is understandable. But that line lands on her job search, which is already where she feels smallest. The afternoon gets tense, and the report is no closer to finished.",
       "next": "Apologize tonight without excuses: “That was unkind, and I’m sorry. Can we set up times to talk that work for both of us?”",
       "close": "Words said in a rush can outlast the stress behind them."
      }
     }
    }
   }
  },
  {
   "id": "enemies-bedtime",
   "title": "Praying for Kenji",
   "place": "Your bedroom · bedtime",
   "verse": {
    "ref": "Matthew 5:44",
    "usfm": "MAT.5.44"
   },
   "text": "All week, whenever you answer in class, Kenji mutters “try-hard” so others can hear. Now you are in bed, replaying it. On Sunday your pastor said Jesus asks us to pray for people who treat us badly. Your chest feels tight.",
   "ask": "You start to pray. What do you say?",
   "alt": "In a dim bedroom at night, you sit on the bed hugging your arms under a soft light.",
   "talk": "Is there someone you find hard to pray for? What would you honestly want to tell God about them?",
   "scene": {
    "bg": "room",
    "me": [
     "stung",
     "hug"
    ],
    "them": [],
    "extra": "light"
   },
   "choices": [
    {
     "id": "comeback",
     "kind": "risky",
     "act": "write",
     "label": "Skip the prayer and write a list of comebacks to use on Kenji tomorrow",
     "impact": "Wanting to stop feeling small makes sense, and a sharp line can seem like the answer. But a comeback usually starts a back-and-forth that lasts for weeks. You also fall asleep with Kenji’s words louder than ever.",
     "next": "Put the list away and tell God the truth: “Kenji hurts my feelings, and I want to get even. Help me.” Then try one calm line tomorrow, like “Okay,” and keep going.",
     "close": "Getting even keeps the hurt going longer."
    },
    {
     "id": "shield",
     "kind": "mixed",
     "act": "pray",
     "label": "Pray, “God, please make Kenji leave me alone,” and leave it there",
     "impact": "Bringing the hurt to God is a real step, and asking for protection is a good prayer. But Jesus also asks us to pray for the person, not only about them. Kenji stays a problem in your mind instead of a person God loves too.",
     "next": "Add one more line, even if it is hard: “And help Kenji with whatever is going on with him.” If the comments keep coming, tell your teacher.",
     "close": "Praying for someone can slowly change how you see them."
    },
    {
     "id": "bless",
     "kind": "strong",
     "act": "pray",
     "label": "Pray honestly, “I don’t like Kenji right now. Please help me, and please bless him too”",
     "impact": "An honest prayer does not need to pretend the hurt away. Praying for Kenji does not mean what he said was okay. It means you hand the hurt to God instead of carrying it to school tomorrow.",
     "next": "Tomorrow, if he mutters, take a breath and keep answering. If it keeps happening, tell your teacher. Keep praying for him each night this week.",
     "close": "You can be hurt by someone and still pray for them."
    }
   ],
   "levels": {
    "upper": {
     "text": "All week, when you answer in class, Kenji mutters “try-hard” so others can hear. Now you are in bed, thinking about it again. At church, your pastor said Jesus asks us to pray for people who are mean to us. Your chest feels tight.",
     "ask": "You start to pray. What do you say?",
     "talk": "Is there someone who is hard for you to pray for? What would you tell God about them?",
     "choices": {
      "comeback": {
       "label": "Skip praying and write a list of mean comebacks for tomorrow",
       "impact": "Wanting to stop feeling small makes sense. But comebacks usually start a fight that keeps going. You also go to sleep still thinking about Kenji.",
       "next": "Put the list away. Tell God, “Kenji hurts my feelings. Help me.” Tomorrow, just keep answering.",
       "close": "Getting even makes the hurt last longer."
      },
      "shield": {
       "label": "Pray, “God, make Kenji leave me alone,” and stop there",
       "impact": "Telling God about the hurt is a good step. But Jesus asks us to pray for the person too. Kenji is someone God loves.",
       "next": "Add one more line: “And help Kenji with whatever is hard for him.” If it keeps happening, tell your teacher.",
       "close": "Praying for someone can change how you see them."
      },
      "bless": {
       "label": "Pray, “I don’t like Kenji right now. Help me, and bless him too”",
       "impact": "God wants your honest prayer. Praying for Kenji does not mean what he did was okay. It means you hand the hurt to God.",
       "next": "Tomorrow, take a breath and keep answering. If it keeps up, tell your teacher. Keep praying for him this week.",
       "close": "You can feel hurt and still pray for someone."
      }
     }
    },
    "early": {
     "text": "Kenji calls you a show-off at school. He does it every day. Now it is bedtime. You feel sad. Your pastor said to pray for people who are not kind.",
     "ask": "You start to pray. What do you say?",
     "talk": "Who is hard to pray for? What can you tell God about it?",
     "choices": {
      "comeback": {
       "label": "Think of mean things to say back",
       "impact": "You want Kenji to stop. That makes sense. But mean words back make a bigger fight.",
       "next": "Tell God, “Kenji hurts me. Please help me.”",
       "close": "Being mean back keeps it going."
      },
      "shield": {
       "label": "Pray, “God, make Kenji stop”",
       "impact": "Telling God is good. But God loves Kenji too. You can pray for him.",
       "next": "Add, “Please help Kenji be happy.” Tell your teacher too.",
       "close": "You can pray for people who are not kind."
      },
      "bless": {
       "label": "Pray, “Help me, God. Please help Kenji too”",
       "impact": "You tell God how you feel. You pray for Kenji too. Now you feel a little lighter.",
       "next": "Tell your teacher what Kenji says. Pray for him again tomorrow.",
       "close": "God hears you when you feel hurt."
      }
     }
    },
    "high": {
     "text": "For two weeks, Kenji, a coworker at the grocery store, has made little cracks whenever the manager praises you. “Teacher’s pet” is his favorite. Tonight you are lying awake replaying it. Sunday’s sermon was about praying for people who treat you badly, and you are not sure you want to.",
     "ask": "You start to pray. What do you actually say?",
     "talk": "Is there someone you find hard to pray for right now? What would an honest prayer about them sound like?",
     "choices": {
      "comeback": {
       "label": "Skip praying and draft a few sharp comebacks for your next shift",
       "impact": "Wanting to stop feeling small is completely understandable. But a sharp line usually invites a sharper one, and a workplace feud can outlast the job. You also fall asleep with Kenji taking up more of your night than he deserves.",
       "next": "Put the phone down and pray the honest version: “He gets under my skin, and I want to win. Help me.” At work, try a flat “Okay” and keep going.",
       "close": "Getting even keeps the hurt going longer."
      },
      "shield": {
       "label": "Pray, “God, get Kenji off my back,” and leave it there",
       "impact": "Bringing the hurt to God is real prayer, and asking for relief is fair. But Jesus asks for prayer for the person, not only about him. Kenji stays an obstacle in your mind instead of someone God also loves.",
       "next": "Add one hard line: “And whatever is going on with him, help him too.” If the comments keep coming, talk to your manager.",
       "close": "Praying for someone can slowly change how you see them."
      },
      "bless": {
       "label": "Pray honestly, “I resent Kenji right now. Help me, and bless him anyway”",
       "impact": "An honest prayer does not have to fake warm feelings. Praying for Kenji does not excuse what he says, and it does not mean you have to take it forever. It means you hand the resentment to God instead of carrying it into your next shift.",
       "next": "Keep praying for him this week, one sentence a night. If the comments continue, mention it to your manager calmly.",
       "close": "You can be hurt by someone and still pray for them."
      }
     }
    },
    "adult": {
     "text": "For a month, your colleague Kenji has taken small digs at you in team meetings, usually right after you speak. “Ambitious,” he said today, in a tone everyone noticed. Now it is late, and you are lying awake replaying it. Sunday’s sermon was about praying for people who mistreat you, and the thought of praying for him feels almost impossible.",
     "ask": "You start to pray. What do you actually say?",
     "talk": "Is there someone you find hard to pray for right now? How has praying for a difficult person changed you before?",
     "choices": {
      "comeback": {
       "label": "Skip praying and rehearse what you will say to put Kenji in his place",
       "impact": "Wanting to stop feeling diminished is understandable, and a well-timed reply is tempting. But a public comeback usually escalates, and your team ends up watching a rivalry. You also lose another night of sleep to someone who is not thinking about you.",
       "next": "Set the rehearsal aside and pray honestly: “He gets under my skin, and I want to win. Help me.” In the next meeting, simply keep making your points.",
       "close": "Getting even keeps the hurt going longer."
      },
      "shield": {
       "label": "Pray, “Lord, please get Kenji off my back,” and leave it there",
       "impact": "Bringing the hurt to God is real prayer, and asking for relief is fair. But Jesus asks us to pray for the person, not only about the problem. Kenji stays an obstacle in your mind rather than someone God also loves.",
       "next": "Add one hard sentence: “Whatever is driving him, help him too.” If the pattern continues, raise it calmly with Kenji or your manager.",
       "close": "Praying for someone can slowly change how you see them."
      },
      "bless": {
       "label": "Pray honestly, “I resent Kenji right now. Help me, and bless him anyway”",
       "impact": "An honest prayer does not need to manufacture warm feelings. Praying for Kenji does not excuse the digs, and it does not mean you must absorb them forever. It means you hand the resentment to God instead of bringing it to the next meeting.",
       "next": "Pray one sentence for him each night this week. If the digs continue, ask Kenji for a private word, or speak with your manager.",
       "close": "You can be hurt by someone and still pray for them."
      }
     }
    }
   }
  },
  {
   "id": "enemies-starter",
   "title": "Brielle got the spot",
   "place": "Soccer field · after practice",
   "verse": {
    "ref": "Philippians 2:3",
    "usfm": "PHP.2.3"
   },
   "text": "Coach just named Brielle starting goalie, the spot you have worked for since summer. She has been showy all season, and now she is grinning and spinning the ball. Two teammates roll their eyes at you. Your throat feels tight.",
   "ask": "Brielle walks past you toward the bench. What do you do?",
   "alt": "On a soccer field, a smiling teammate holds a ball while you stand nearby with your arms crossed.",
   "talk": "Who is a rival for you right now, in sports, school or anything else? What would it look like to want good things for them?",
   "scene": {
    "bg": "field",
    "me": [
     "stung",
     "crossed"
    ],
    "them": [
     [
      "k12",
      "happy",
      "hold",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "congrats",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Nice work, you earned it,” and ask if she will help you with diving saves",
     "impact": "It stings, and saying it anyway is real strength. Treating Brielle as a teammate instead of an enemy keeps the team together. Asking for help also means you keep getting better, which is the best way to earn the next chance.",
     "next": "Show up early to the next practice and work hard on your saves. If the disappointment lingers, tell God about it honestly.",
     "close": "You can want a spot and still be glad for the one who got it."
    },
    {
     "id": "avoid",
     "kind": "mixed",
     "act": "walk",
     "label": "Nod, then keep your distance from Brielle and train extra on your own",
     "impact": "Putting the hurt into hard work is a healthy move, and you did not say anything unkind. But keeping your distance can slowly turn a teammate into a rival you never talk to. The team can feel that kind of chill.",
     "next": "Keep the extra training, and add one small bridge: “Good save” the next time she makes one.",
     "close": "Hard work and a kind word can go together."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "label": "Roll your eyes back at your teammates and joke, “Let’s see how long that lasts”",
     "impact": "Losing the spot hurts, and having teammates on your side feels good right now. But a joke like that can turn into a group that waits for Brielle to fail. The team gets split, and you still are not the starter.",
     "next": "Take it back with your teammates: “That wasn’t fair. She played well.” Then tell Brielle, “Congrats.”",
     "close": "Waiting for someone to fail does not help you win."
    }
   ],
   "levels": {
    "upper": {
     "text": "Coach just named Brielle the starting goalie. You have wanted that spot since summer. Brielle shows off a lot, and now she is grinning and spinning the ball. Two teammates roll their eyes at you. Your throat feels tight.",
     "ask": "Brielle walks past you. What do you do?",
     "talk": "Who is a rival for you, in sports or school? How could you cheer for them?",
     "choices": {
      "congrats": {
       "label": "Say, “Nice work, you earned it,” and ask her to help with your saves",
       "impact": "It stings, so saying it takes real strength. It keeps the team together. Asking for help also makes you a better goalie.",
       "next": "Come early to the next practice and work on your saves. Tell God how disappointed you feel.",
       "close": "You can want a spot and still be glad for someone else."
      },
      "avoid": {
       "label": "Nod, then stay away from Brielle and practice extra on your own",
       "impact": "Working hard is a good way to handle hurt. You did not say anything mean. But staying away can make you two into rivals who never talk.",
       "next": "Keep practicing. Next time she makes a good save, say, “Good one.”",
       "close": "Hard work and a kind word go together."
      },
      "laugh": {
       "label": "Roll your eyes with your teammates and say, “Let’s see how long that lasts”",
       "impact": "Losing the spot hurts, and teammates on your side feel good. But the joke can turn into kids hoping Brielle messes up. The team gets split.",
       "next": "Tell your teammates, “That wasn’t fair. She played well.” Then tell Brielle, “Congrats.”",
       "close": "Hoping someone fails does not help you win."
      }
     }
    },
    "early": {
     "title": "Brielle gets to be goalie",
     "text": "Coach picks Brielle to be goalie. You really wanted to be goalie. Brielle spins the ball and smiles big. Two kids roll their eyes. You feel sad.",
     "ask": "Brielle walks by. What do you do?",
     "talk": "When did someone else get what you wanted? What did you do?",
     "choices": {
      "congrats": {
       "label": "Say, “Good job, Brielle,” and ask her for tips",
       "impact": "You feel sad, but you are kind. Brielle feels happy. She can help you get better too.",
       "next": "Practice hard next time. Tell God you feel sad.",
       "close": "You can be glad for a friend."
      },
      "avoid": {
       "label": "Stay away from Brielle and practice alone",
       "impact": "Practicing is good. You were not mean. But Brielle may feel you are mad at her.",
       "next": "Next time she stops the ball, say, “Good one!”",
       "close": "A kind word helps a team."
      },
      "laugh": {
       "label": "Roll your eyes and laugh with the kids",
       "impact": "You feel sad, so this feels good. But it is not kind. Brielle may feel left out.",
       "next": "Say, “That was not nice.” Then tell Brielle, “Good job.”",
       "close": "Be kind even when you feel sad."
      }
     }
    },
    "high": {
     "text": "Coach just announced that Brielle will start in goal this season, the position you have trained for since freshman year. She has been showy about her saves all preseason, and now she is grinning and spinning the ball on one finger. Two teammates glance at you and roll their eyes. Your throat goes tight.",
     "ask": "Brielle heads toward the bench, right past you. What do you do?",
     "talk": "Who is a rival for you right now? What would it look like to actually want good things for them?",
     "choices": {
      "congrats": {
       "label": "Tell her, “You earned it,” and ask if she will work on diving saves with you",
       "impact": "Saying it while it still stings is real strength. Treating Brielle as a teammate instead of a threat keeps the locker room healthy. Asking to train with her also means you keep improving, which is the surest way to earn the next chance.",
       "next": "Show up early to the next practice and put the disappointment into work. Tell God honestly how much this hurt.",
       "close": "You can want a spot and still be glad for the one who got it."
      },
      "avoid": {
       "label": "Nod, then keep your distance from Brielle and train harder on your own",
       "impact": "Channeling disappointment into training is healthy, and you did not say anything cruel. But cold distance can quietly harden into a rivalry where you two never talk. Teammates notice that kind of chill, and it costs the team.",
       "next": "Keep the extra training, and add one small bridge: the next time she makes a strong save, tell her so.",
       "close": "Hard work and a kind word can go together."
      },
      "laugh": {
       "label": "Roll your eyes back at your teammates and mutter, “Let’s see how long that lasts”",
       "impact": "Losing the spot hurts, and allies feel good in that moment. But a comment like that can grow into a small group quietly waiting for Brielle to fail. The team splits, and you are still not starting.",
       "next": "Walk it back with those teammates: “That wasn’t fair. She played well.” Then congratulate Brielle directly.",
       "close": "Waiting for someone to fail does not help you win."
      }
     }
    },
    "adult": {
     "title": "Brielle gets head coach",
     "place": "Rec league field · Saturday morning",
     "text": "You and Brielle both volunteered to coach your kids’ soccer team, and the league just named her head coach and you her assistant. She is confident to the point of showy, and right now she is grinning and spinning the ball on one finger. Two other parents catch your eye and roll theirs. Your throat goes tight.",
     "ask": "Brielle heads toward the bench, right past you. What do you do?",
     "talk": "Who is a rival for you right now, at work, church or anywhere else? What would it look like to want good things for them?",
     "choices": {
      "congrats": {
       "label": "Tell her, “Congratulations. Let me know where you want me,” and mean it",
       "impact": "Saying it while it stings is real humility, not weakness. Treating Brielle as a partner rather than a competitor keeps the season about the kids. It also gives you a real say in how things go, which grumbling never would.",
       "next": "Offer to take one area, like warm-ups or goalkeeping drills, and do it well. Tell God honestly that you wanted the role.",
       "close": "You can want a role and still be glad for the one who got it."
      },
      "avoid": {
       "label": "Nod, then do the bare minimum as assistant and keep your distance",
       "impact": "Showing up at all is faithful, and you did not say anything unkind. But a coolly distant assistant is something both the parents and the kids can feel. The season becomes a quiet standoff instead of a team effort.",
       "next": "Pick one thing to own fully, and give Brielle one sincere word of credit after the next game.",
       "close": "Faithful service and a kind word can go together."
      },
      "laugh": {
       "label": "Roll your eyes back at the parents and mutter, “Let’s see how long that lasts”",
       "impact": "Being passed over hurts, and allies feel good in the moment. But a comment like that can grow into sideline gossip that waits for Brielle to stumble. The kids end up with divided adults, and you still are not head coach.",
       "next": "Walk it back with those parents: “That wasn’t fair. She’ll do well.” Then congratulate Brielle directly.",
       "close": "Waiting for someone to fail does not make you win."
      }
     }
    }
   }
  },
  {
   "id": "enemies-invites",
   "title": "One name on the list",
   "place": "Kitchen table · Sunday afternoon",
   "verse": {
    "ref": "1 Peter 3:9",
    "usfm": "1PE.3.9"
   },
   "text": "You are writing invitations to your birthday party with Mom, one for everyone in your robotics club. Then you reach Tobias. Last spring he had a party and invited the whole club except you. You still remember seeing the photos. Your pen stops above his name.",
   "ask": "Mom asks, “Is that everyone?” What do you do?",
   "alt": "At a kitchen table, your mom leans in kindly while you sit writing on a card.",
   "talk": "Has someone ever left you out? What did you want to do about it, and what did you end up doing?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "write"
    ],
    "them": [
     [
      "mom",
      "caring",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "mention",
     "kind": "mixed",
     "act": "share",
     "label": "Invite Tobias, but plan to mention at the party that he never invited you",
     "impact": "Writing the invitation is a generous move, and part of you is choosing kindness. But planning to remind him in front of everyone keeps the score alive. It might embarrass him and turn your party into a quiet payback.",
     "next": "Keep the invitation and drop the plan. If you want to talk about last spring, do it privately: “It hurt when I wasn’t invited.”",
     "close": "An invitation means more without a hook in it."
    },
    {
     "id": "invite",
     "kind": "strong",
     "act": "kind",
     "label": "Write Tobias’s invitation too, and tell Mom, “It still stings, but I don’t want to pay him back”",
     "impact": "Telling Mom the truth lets her help you with the hurt. Inviting Tobias breaks the pattern instead of passing it on. You do not know why you were left out, and he does not have to earn a place at your party.",
     "next": "Hand Tobias his invitation like everyone else’s. If he comes, say hi at the door, the same way you greet the others.",
     "close": "Answering a hurt with kindness stops it from spreading."
    },
    {
     "id": "skip",
     "kind": "risky",
     "act": "refuse",
     "label": "Leave Tobias off and say, “He didn’t invite me, so why should I invite him?”",
     "impact": "That logic feels fair, and the hurt from last spring is real. But leaving one person out of the whole club is exactly the thing that hurt you. Now two people are carrying the same sting instead of one.",
     "next": "It is not too late. Write the invitation and tell Mom honestly, “I wanted him to feel what I felt. I don’t really want that.”",
     "close": "Paying back a hurt usually doubles it."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Mom are writing invitations to your birthday party, one for each kid in your robotics club. Then you get to Tobias. Last spring he invited the whole club to his party, except you. You still remember. Your pen stops.",
     "ask": "Mom asks, “Is that everyone?” What do you do?",
     "talk": "Has someone left you out before? What did you want to do about it?",
     "choices": {
      "mention": {
       "label": "Invite Tobias, but plan to remind him at the party that he left you out",
       "impact": "Inviting him is kind. But reminding him in front of others keeps the score going. It could embarrass him at your party.",
       "next": "Keep the invite and drop the plan. If you want to talk, say privately, “It hurt when I wasn’t invited.”",
       "close": "An invite means more with no strings on it."
      },
      "invite": {
       "label": "Invite Tobias too and tell Mom, “It still hurts, but I won’t pay him back”",
       "impact": "Telling Mom the truth lets her help with the hurt. Inviting Tobias stops the leaving-out from going around again. He does not have to earn a spot.",
       "next": "Give Tobias his invitation like everyone else. If he comes, say hi at the door.",
       "close": "Kindness can stop a hurt from spreading."
      },
      "skip": {
       "label": "Leave Tobias out and say, “He didn’t invite me, so why should I?”",
       "impact": "That feels fair, and your hurt is real. But leaving one kid out is the very thing that hurt you. Now two people feel that sting.",
       "next": "It is not too late. Write his invite and tell Mom, “I wanted him to feel bad. I don’t really want that.”",
       "close": "Paying back a hurt makes it bigger."
      }
     }
    },
    "early": {
     "text": "You and Mom make party invites for your whole class. Then you see Tobias’s name. He did not invite you to his party. You still feel sad about it.",
     "ask": "Mom asks, “Is that everyone?” What do you do?",
     "talk": "Has someone left you out? How did it feel?",
     "choices": {
      "mention": {
       "label": "Invite Tobias, but plan to tell him he was mean",
       "impact": "Inviting him is kind. But saying it at the party can make him feel bad. It keeps the sad going.",
       "next": "Just give him the invite. Talk to Mom about your sad feelings.",
       "close": "Give kindness with no catch."
      },
      "invite": {
       "label": "Invite Tobias and tell Mom you still feel sad",
       "impact": "Mom can help with your sad feelings. Tobias gets to come. Now nobody is left out.",
       "next": "Give Tobias his invite. Say hi when he comes.",
       "close": "Kindness can stop the hurt."
      },
      "skip": {
       "label": "Say, “He did not ask me, so no”",
       "impact": "You feel left out, and that is real. But now Tobias feels left out too. Two kids feel sad.",
       "next": "Make his invite too. Tell Mom, “I still feel sad.”",
       "close": "Being mean back makes more sad."
      }
     }
    },
    "high": {
     "title": "The lake day guest list",
     "text": "You are planning a lake day for your birthday, and Mom is helping you sort out who fits in the two cars. You have listed everyone from your friend group except Tobias. Last summer he invited the whole group to his cabin and somehow forgot you, and you saw every photo. Your pen hovers over the list.",
     "ask": "Mom asks, “Is that everyone?” What do you do?",
     "talk": "When have you been left out by someone you counted as a friend? What did you want to do with that hurt?",
     "choices": {
      "mention": {
       "label": "Add Tobias, but plan a pointed comment about his cabin trip once everyone is there",
       "impact": "Including him is a generous move, and part of you is choosing kindness. But a comment in front of the group keeps the score alive and puts him on the spot. Your own birthday turns into a small, public payback.",
       "next": "Keep him on the list and drop the comment. If it still matters, talk privately: “Honestly, it hurt to be left off the cabin trip.”",
       "close": "An invitation means more without a hook in it."
      },
      "invite": {
       "label": "Add Tobias and tell Mom, “It still bugs me, but I don’t want to pay him back”",
       "impact": "Being honest with Mom gives the hurt somewhere to go. Including Tobias breaks the pattern instead of passing it along. You do not actually know why you were left out, and he does not have to earn a spot in your car.",
       "next": "Text him the same message you sent everyone else. If the hurt keeps coming back, have a private conversation instead of a silent one.",
       "close": "Answering a hurt with kindness stops it from spreading."
      },
      "skip": {
       "label": "Leave him off and say, “He didn’t invite me, so it’s fair”",
       "impact": "It does feel fair, and the sting from last summer is real. But leaving one person out of the whole group is the exact thing that hurt you. Now there are two people carrying it.",
       "next": "Add him back, and tell Mom the honest part: “I wanted him to feel what I felt. I don’t think that’s who I want to be.”",
       "close": "Paying back a hurt usually doubles it."
      }
     }
    },
    "adult": {
     "title": "The birthday dinner list",
     "place": "Mom’s kitchen table · Sunday afternoon",
     "text": "Mom is helping you plan a birthday dinner for your small group from church. You have listed everyone except Tobias. A few months ago he hosted the whole group for a cookout and left you off, and you heard about it from three different people. Your pen hovers over the list.",
     "ask": "Mom asks, “Is that everyone?” What do you do?",
     "talk": "When has someone left you out as an adult? What did you want to do with that hurt, and what helped?",
     "choices": {
      "mention": {
       "label": "Add Tobias, but plan to joke about his cookout once everyone is seated",
       "impact": "Including him is generous, and part of you is choosing kindness. But a joke at the table keeps the score alive and puts him on the spot in front of the group. The evening could become a small, public payback dressed up as humor.",
       "next": "Keep the invitation and drop the joke. If it still matters, ask him for a private word: “I felt left out of the cookout. Was something wrong?”",
       "close": "An invitation means more without a hook in it."
      },
      "invite": {
       "label": "Add Tobias and tell Mom, “It still stings, but I don’t want to pay him back”",
       "impact": "Saying it out loud to Mom gives the hurt somewhere to go. Including Tobias breaks the pattern instead of passing it along, and it protects the group from choosing sides. You do not know why you were left off, and he does not have to earn a seat.",
       "next": "Invite him the same way you invite everyone else. If the hurt keeps surfacing, a private, honest conversation will help more than silence.",
       "close": "Answering a hurt with kindness stops it from spreading."
      },
      "skip": {
       "label": "Leave him off and say, “He didn’t include me, so it’s only fair”",
       "impact": "It feels fair, and the hurt is real. But leaving one person out of the whole group is the very thing that hurt you, and in a small group people notice. Now two people are carrying the same sting.",
       "next": "Add him back, and say the honest part to Mom: “I wanted him to feel what I felt. That isn’t who I want to be.”",
       "close": "Paying back a hurt usually doubles it."
      }
     }
    }
   }
  },
  {
   "id": "enemies-hoops",
   "title": "Amir and the basketball",
   "place": "Your street · after school",
   "verse": {
    "ref": "Matthew 22:39",
    "usfm": "MAT.22.39"
   },
   "text": "Every afternoon when you shoot hoops outside, Amir from next door grabs your ball and runs off laughing. He is seven and thinks it is a game. Now he is doing it again. You have ten minutes before dinner, and your patience is gone.",
   "ask": "Amir grins at you. What do you do?",
   "alt": "On a street by a brick wall, a younger kid grins and holds a basketball away while you hold up a hand.",
   "talk": "Who is someone you have to keep being patient with? When is it loving to set a limit?",
   "adult": "dad",
   "scene": {
    "bg": "brick",
    "me": [
     "firm",
     "stop"
    ],
    "them": [
     [
      "k2",
      "cheeky",
      "keepAway",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "snatch",
     "kind": "risky",
     "act": "grab",
     "label": "Chase him down, yank the ball away and tell him, “Go home, Amir”",
     "impact": "It is your ball, and getting it back makes sense. But yanking it could knock him over or turn into a tug-of-war. Amir might go home crying, and the problem shows up again tomorrow with hurt feelings added.",
     "next": "Go over and say, “Sorry I grabbed. Here’s the rule: you can play if you pass it back.” If it keeps happening, ask Dad to talk with Amir’s family.",
     "close": "Getting your way roughly usually costs more than it gains."
    },
    {
     "id": "wait",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Let him keep the ball and wait for him to get bored",
     "impact": "Staying calm with a little kid is kind, and you avoided a fight. But Amir learns that grabbing works, so he will probably keep doing it. Your ten minutes are gone, and you might start to dread seeing him.",
     "next": "Next time, give him a clear choice: “Pass it back and you can take a shot. Grab it and I’m going inside.”",
     "close": "Loving someone does not mean letting them run over you."
    },
    {
     "id": "rule",
     "kind": "strong",
     "act": "refuse",
     "label": "Say firmly, “Ball back, please. If you pass it, you get a turn. If you grab it, I go inside”",
     "impact": "Amir is not being mean. He just wants to play with an older kid. A clear rule lets him join in the right way and protects your time. Following through, even once, helps him learn the rule is real.",
     "next": "If he grabs again, go inside calmly and say, “Try again tomorrow.” If it keeps happening, ask Dad to talk with Amir’s family.",
     "close": "A kind limit is a way of loving someone."
    }
   ],
   "levels": {
    "upper": {
     "text": "Every afternoon you shoot hoops in front of your house. And every afternoon, Amir from next door grabs your ball and runs off laughing. He is seven and thinks it is a game. He just did it again. You only have ten minutes before dinner.",
     "ask": "Amir grins at you. What do you do?",
     "talk": "Who do you have to keep being patient with? When is it kind to set a rule?",
     "choices": {
      "snatch": {
       "label": "Chase him, yank the ball away and say, “Go home, Amir”",
       "impact": "It is your ball, so getting it back makes sense. But yanking could knock him down. He might go home crying, and tomorrow it starts again.",
       "next": "Tell him, “Sorry I grabbed. You can play if you pass it back.” If it keeps happening, ask Dad for help.",
       "close": "Being rough usually makes things worse."
      },
      "wait": {
       "label": "Let him keep the ball and wait until he gets bored",
       "impact": "Staying calm with a little kid is kind. But Amir learns that grabbing works. Your ten minutes are gone.",
       "next": "Next time, say, “Pass it back and you get a shot. Grab it and I go inside.”",
       "close": "Being kind does not mean letting someone take over."
      },
      "rule": {
       "label": "Say, “Ball back, please. Pass it and you get a turn. Grab it and I go inside”",
       "impact": "Amir is not being mean. He just wants to play with you. A clear rule shows him how to join in. It also protects your time.",
       "next": "If he grabs again, go inside calmly. Say, “Try again tomorrow.” If it keeps up, ask Dad to help.",
       "close": "A kind rule is a way of loving someone."
      }
     }
    },
    "early": {
     "text": "You play ball outside your house. Amir from next door grabs your ball. He runs away laughing. He does this every day. You feel mad.",
     "ask": "Amir has your ball. What do you do?",
     "talk": "Who do you need to be patient with? When is a rule kind?",
     "choices": {
      "snatch": {
       "label": "Run and pull the ball away hard",
       "impact": "It is your ball. But pulling hard could hurt Amir. He might cry.",
       "next": "Say sorry. Then say, “You can play if you give it back.”",
       "close": "Being rough makes it worse."
      },
      "wait": {
       "label": "Let Amir keep it and just wait",
       "impact": "You stay calm. That is good. But Amir thinks grabbing is okay.",
       "next": "Next time say, “Give it back, and you get a turn.”",
       "close": "Kind people can say no."
      },
      "rule": {
       "label": "Say, “Give it back, and you get a turn”",
       "impact": "Amir just wants to play. Now he knows the rule. You both get to play.",
       "next": "If he grabs again, go inside. Ask Dad to help.",
       "close": "A kind rule helps everyone."
      }
     }
    },
    "high": {
     "text": "Most afternoons you shoot free throws in your driveway, and most afternoons Amir, the seven-year-old next door, grabs your ball and runs off laughing. To him it is the best game in the world. He has it behind his back right now. You have fifteen minutes before work, and your patience is gone.",
     "ask": "Amir is grinning at you. What do you do?",
     "talk": "Who is someone you keep having to be patient with? Where is the line between being loving and being a pushover?",
     "choices": {
      "snatch": {
       "label": "Catch him, pull the ball out of his hands and say, “Go home, Amir”",
       "impact": "It is your ball and your time, so getting it back makes sense. But you are twice his size, and pulling it away could knock him down or scare him. He might run home in tears, and tomorrow the same thing happens with hurt feelings on top.",
       "next": "Go over and reset: “Sorry I grabbed. Here’s the deal: you can shoot if you pass it back.” If it keeps happening, ask Dad to talk with Amir’s parents.",
       "close": "Getting your way roughly usually costs more than it gains."
      },
      "wait": {
       "label": "Let him run around with the ball until he gets bored of it",
       "impact": "Staying calm with a little kid is genuinely kind, and you avoided a scene. But Amir learns that grabbing works, so he will almost certainly keep doing it. You lose your fifteen minutes and start to dread hearing his door open.",
       "next": "Next time, offer a clear choice: “Pass it back and you get a shot. Grab it and I’m heading in.” Then follow through.",
       "close": "Loving someone does not mean letting them run over you."
      },
      "rule": {
       "label": "Say firmly, “Ball back, please. Pass it and you get a shot. Grab it and I go inside”",
       "impact": "Amir is not being malicious. He wants an older kid to play with him. A clear rule gives him a real way in and protects your time. Following through even once teaches him the rule is real, without anyone getting hurt.",
       "next": "If he grabs again, head inside calmly and say, “Try again tomorrow.” If the pattern continues, ask Dad to have a friendly word with his parents.",
       "close": "A kind limit is a way of loving someone."
      }
     }
    },
    "adult": {
     "title": "Amir in the driveway",
     "place": "Your driveway · after work",
     "text": "Your kids are shooting hoops in the driveway when Amir, the neighbor’s seven-year-old, grabs their ball again and runs off laughing. It has happened almost every afternoon this month, and your kids now head inside when they see him. He is grinning at you with the ball behind his back. You are tired, and your patience is thin.",
     "ask": "Amir is waiting to see what you will do. What do you do?",
     "talk": "Who in your life needs a kind but firm limit right now? How do you hold one without letting resentment build?",
     "choices": {
      "snatch": {
       "label": "Take the ball back from him and say sharply, “Go home, Amir”",
       "impact": "Protecting your kids’ playtime is reasonable, and your frustration has been building. But an adult snatching a ball and sending a child away sharply can frighten him and strain things with his family. Nothing about the pattern actually changes.",
       "next": "Walk over and reset kindly: “Sorry I was sharp. Here’s our rule: you can play if you pass it back.” Then mention it, warmly, to his parents.",
       "close": "Getting your way roughly usually costs more than it gains."
      },
      "wait": {
       "label": "Call your kids inside and let Amir wander off with the ball",
       "impact": "Avoiding a scene with a small child is kind, and no one gets upset. But your kids lose their driveway, and Amir learns that grabbing works. The resentment keeps quietly growing on both sides of the fence.",
       "next": "Next time, give Amir a clear choice in front of your kids: “Pass it back and you can take a shot. Grab it and the game stops.”",
       "close": "Loving someone does not mean letting them run over you."
      },
      "rule": {
       "label": "Crouch down: “Ball back, please. Pass it and you can play. Grab it and the game stops”",
       "impact": "Amir is not being malicious. He wants older kids to play with him. A clear, warm rule gives him a real way in and teaches your own kids how to set a limit kindly. Following through even once shows him the rule is real.",
       "next": "Have a friendly word with his parents so everyone is using the same rule. Invite Amir to play when he follows it.",
       "close": "A kind limit is a way of loving someone."
      }
     }
    }
   }
  },
  {
   "id": "enemies-wednesday",
   "title": "Declan, every Wednesday",
   "place": "Church youth room · Wednesday night",
   "verse": {
    "ref": "Romans 12:18",
    "usfm": "ROM.12.18"
   },
   "text": "Every Wednesday at youth group, Declan mocks something: your sketches, your laugh, how you read aloud. For a month you have tried being friendly anyway. Tonight he flicks your notebook onto the floor and smirks. Your face burns.",
   "ask": "Ms. Okonkwo, the leader, is across the room. What do you do?",
   "alt": "In a church youth room, a smirking kid stands with crossed arms while you hug your arms and a youth leader watches kindly from nearby.",
   "talk": "When have you tried to be kind to someone and it did not seem to work? Who could you go to for help?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "hurt",
     "hug"
    ],
    "them": [
     [
      "k5",
      "smirk",
      "crossed"
     ],
     [
      "leader",
      "caring",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "leader",
     "kind": "strong",
     "act": "tell",
     "label": "Tell Ms. Okonkwo later, “I’ve tried being kind to Declan, but it keeps happening. Can you help?”",
     "impact": "You have done your part for a month. Some problems need a grown-up, and asking for help is not tattling. Ms. Okonkwo can talk with Declan in a way you cannot, and she might know something about what is going on with him.",
     "next": "Tell her a few specific things he has done. Keep being polite to Declan, but you do not have to sit next to him.",
     "close": "Asking for help is part of loving someone well."
    },
    {
     "id": "smile",
     "kind": "mixed",
     "act": "silent",
     "label": "Pick up the notebook, smile and say nothing, like every other week",
     "impact": "Staying calm and not hitting back takes real self-control. But swallowing it week after week can make you dread youth group. Declan never learns where the line is, and you keep carrying it alone.",
     "next": "You can stay kind and still get help. Tell Ms. Okonkwo what has been happening this month.",
     "close": "Being kind does not mean keeping quiet forever."
    },
    {
     "id": "freeze",
     "kind": "risky",
     "act": "ignore",
     "label": "Turn your back on Declan and get your friends to freeze him out too",
     "impact": "After a month of trying, wanting him out of your life makes sense. But freezing him out as a group turns your hurt into his, and it can split the youth group. Nobody grown-up knows what is happening yet.",
     "next": "Let your friends off the hook: “Don’t leave him out for me.” Then tell Ms. Okonkwo what has been going on.",
     "close": "Shutting someone out does not make the hurt go away."
    }
   ],
   "levels": {
    "upper": {
     "text": "Every Wednesday at youth group, Declan makes fun of something: your drawings, your laugh, the way you read. You have tried being nice for a month. Tonight he knocks your notebook onto the floor and smirks. Your face burns.",
     "ask": "Ms. Okonkwo, the leader, is nearby. What do you do?",
     "talk": "When have you been kind and it did not seem to work? Who could you ask for help?",
     "choices": {
      "leader": {
       "label": "Tell Ms. Okonkwo later, “I keep trying to be nice to Declan. Can you help?”",
       "impact": "You have done your part for a month. Some problems need a grown-up. Asking for help is not tattling. Ms. Okonkwo can talk to Declan in a way you can’t.",
       "next": "Tell her a few things he has done. Keep being polite to Declan, but you do not have to sit with him.",
       "close": "Asking for help is part of loving well."
      },
      "smile": {
       "label": "Pick up the notebook, smile and say nothing, like always",
       "impact": "Staying calm takes self-control. But holding it in every week can make you dread youth group. Declan does not learn to stop.",
       "next": "You can stay kind and still get help. Tell Ms. Okonkwo what has been happening.",
       "close": "Being kind does not mean staying quiet forever."
      },
      "freeze": {
       "label": "Turn your back on Declan and get your friends to leave him out too",
       "impact": "After a month, wanting him gone makes sense. But leaving him out as a group passes the hurt to him. No grown-up knows what is happening yet.",
       "next": "Tell your friends, “Don’t leave him out for me.” Then tell Ms. Okonkwo what has been going on.",
       "close": "Leaving someone out does not fix the hurt."
      }
     }
    },
    "early": {
     "title": "Declan at church class",
     "place": "Church classroom · Sunday morning",
     "text": "Declan is in your church class. Every week he laughs at your drawings. You try to be nice to him. Today he pushes your paper off the table. You feel hurt.",
     "ask": "Ms. Okonkwo is close by. What do you do?",
     "talk": "Who can you ask for help when someone is not kind?",
     "choices": {
      "leader": {
       "label": "Tell Ms. Okonkwo, “Declan keeps doing this. Please help”",
       "impact": "You tried to be nice. Now a grown-up can help. That is not tattling.",
       "next": "Tell her what Declan did. Stay kind, and stay near your friends.",
       "close": "Asking for help is a good choice."
      },
      "smile": {
       "label": "Pick up your paper and say nothing",
       "impact": "You stayed calm. That is good. But it keeps happening, and you feel sad.",
       "next": "Tell Ms. Okonkwo what Declan does each week.",
       "close": "You do not have to keep it inside."
      },
      "freeze": {
       "label": "Tell your friends, “Don’t play with Declan”",
       "impact": "You are hurt. That is real. But now Declan feels left out. No grown-up knows yet.",
       "next": "Say, “You can play with him.” Then tell Ms. Okonkwo.",
       "close": "Leaving someone out makes more hurt."
      }
     }
    },
    "high": {
     "text": "You and Declan both help in the children’s ministry. For a month he has undercut you in front of the kids, correcting you loudly and rolling his eyes when you lead songs. You have tried being friendly. Today he took over your lesson halfway through and smirked at you. Your face burns.",
     "ask": "Ms. Okonkwo, the ministry leader, is nearby. What do you do?",
     "talk": "When have you tried to be gracious to someone and it did not seem to change anything? Who is a safe person to bring that to?",
     "choices": {
      "leader": {
       "label": "Tell Ms. Okonkwo after service, “I’ve tried with Declan, but it keeps happening. Can you help?”",
       "impact": "You have done your part for a month, and some patterns need someone with authority. Going to the leader is not gossip when the goal is fixing it. She can address it with Declan directly and may know things about his situation that you don’t.",
       "next": "Give her two or three specific examples, calmly. Keep being civil to Declan, and let her handle the rest.",
       "close": "Asking for help is part of loving someone well."
      },
      "smile": {
       "label": "Let him finish, smile at the kids and say nothing, like every other week",
       "impact": "Keeping your composure in front of children takes real maturity. But absorbing it every week can make you dread serving at all. Declan never learns where the line is, and you are carrying it alone.",
       "next": "You can stay gracious and still get help. Tell Ms. Okonkwo what this month has looked like.",
       "close": "Being kind does not mean keeping quiet forever."
      },
      "freeze": {
       "label": "Stop speaking to Declan and quietly get the other volunteers on your side",
       "impact": "After a month of trying, wanting distance makes sense. But recruiting the others turns a hard relationship into a team split, and the kids will feel it. Meanwhile, the one person who could fix this still does not know.",
       "next": "Tell the other volunteers, “I don’t want anyone choosing sides.” Then bring it to Ms. Okonkwo yourself.",
       "close": "Shutting someone out does not make the hurt go away."
      }
     }
    },
    "adult": {
     "title": "Declan on the hospitality team",
     "place": "Church fellowship hall · Sunday",
     "text": "For two months, Declan, a fellow volunteer on the hospitality team, has criticized your work in front of others and redone your setups without a word. You have tried patience and even invited him for coffee. This morning he moved every table you arranged and announced, “I’ll fix it.” Your face burns.",
     "ask": "Ms. Okonkwo, the ministry leader, is nearby. What do you do?",
     "talk": "When have you tried to make peace and found that it did not depend only on you? Who helped you then?",
     "choices": {
      "leader": {
       "label": "Ask Ms. Okonkwo for a private word: “I’ve tried with Declan, but it keeps happening. I need help”",
       "impact": "You have done what depends on you for two months. Bringing it to the leader is not gossip when the goal is resolution. She has the standing to address it with Declan and may understand pressures he is under that you don’t.",
       "next": "Give her a few specific examples, without commentary. Stay courteous to Declan, and let her take it from there.",
       "close": "Asking for help is part of loving someone well."
      },
      "smile": {
       "label": "Put the tables back later, smile and say nothing, as usual",
       "impact": "Not retaliating takes real self-control. But absorbing it week after week can make you dread serving, and resentment builds quietly. Declan never learns where the line is, and you carry it alone.",
       "next": "You can stay gracious and still get help. Tell Ms. Okonkwo what the last two months have looked like.",
       "close": "Being kind does not mean keeping quiet forever."
      },
      "freeze": {
       "label": "Go cold on Declan and let the rest of the team know what he is really like",
       "impact": "After two months of trying, wanting distance is understandable. But building a case with others turns a hard relationship into a divided team, and it can spread past the hospitality table. The one person who could address it still does not know.",
       "next": "Tell anyone you have vented to, “I shouldn’t have put you in the middle.” Then go to Ms. Okonkwo directly.",
       "close": "Shutting someone out does not make the hurt go away."
      }
     }
    }
   }
  },
  {
   "id": "enemies-lunch",
   "title": "Your Imogen story",
   "place": "Cafeteria · lunch",
   "verse": {
    "ref": "James 3:9–10",
    "usfm": "JAS.3.9-10"
   },
   "text": "At lunch, Lucía and Hana start listing everything annoying about Imogen, who has been snippy with you all month. Hana laughs, “She corrected the teacher again.” You have a band story about Imogen that would crack them up. It is on the tip of your tongue.",
   "ask": "They both look at you. What do you do?",
   "alt": "In a cafeteria, one friend laughs and talks while another points and smirks, as you rub the back of your neck.",
   "talk": "Is it hard for you not to talk about someone who has been unkind to you? What helps you stop?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k8",
      "laugh",
      "half"
     ],
     [
      "k10",
      "smirk",
      "point"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "redirect",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “She’s been rough with me too, but I don’t want to trash her,” and change the subject",
     "impact": "You were honest that Imogen is hard for you, so nobody thinks you are pretending. But you did not add fuel. Your friends might grumble a little, and they might also follow your lead, because lunch is usually more fun without a target.",
     "next": "Ask about something else, like the weekend. If Imogen keeps snapping at you, talk to her directly or to an adult you trust.",
     "close": "The same mouth that prays can choose not to tear down."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Keep your story to yourself and eat quietly until they move on",
     "impact": "Not adding your story is a real choice, and it took self-control. But staying silent can look like agreeing, and the pile-on keeps going. Your friends do not know you would rather not join in.",
     "next": "Next time, add one sentence: “Can we talk about something else?” It is short and does not lecture anyone.",
     "close": "Holding back is good. Speaking up kindly is even better."
    },
    {
     "id": "story",
     "kind": "risky",
     "act": "joke",
     "label": "Tell your band story and act out Imogen snapping at you",
     "impact": "Imogen really has been hard on you, and making your friends laugh feels great after a rough month. But the story could get back to her, and it makes her a joke instead of a person. It also does not make her any easier to be around.",
     "next": "Stop the next round: “Okay, that was mean. Let’s drop it.” If Imogen is still hard on you, talk to her or an adult instead of about her.",
     "close": "Laughing at someone feels good for a minute, then it does not."
    }
   ],
   "levels": {
    "upper": {
     "text": "At lunch, Lucía and Hana start making fun of Imogen. Imogen has been bossy and grumpy with you all month. Hana laughs, “Remember when she bossed the teacher?” You have a funny story about Imogen snapping at you in band. You want to tell it.",
     "ask": "They both look at you. What do you do?",
     "talk": "Is it hard not to talk about someone who has been unkind to you? What helps?",
     "choices": {
      "redirect": {
       "label": "Say, “She’s hard on me too, but let’s not be mean,” and change the subject",
       "impact": "You were honest that Imogen is hard for you. But you did not make it worse. Your friends might follow you, since lunch is more fun without picking on someone.",
       "next": "Ask about something else, like the weekend. If Imogen keeps snapping at you, talk to her or a grown-up.",
       "close": "You can choose words that do not tear down."
      },
      "quiet": {
       "label": "Keep your story to yourself and just eat",
       "impact": "Not telling your story took self-control. But staying quiet can look like you agree. The teasing keeps going.",
       "next": "Next time, say one line: “Can we talk about something else?”",
       "close": "Holding back is good. Speaking up kindly is better."
      },
      "story": {
       "label": "Tell your band story and act out Imogen snapping",
       "impact": "Imogen has been hard on you, and making friends laugh feels good. But the story could get back to her. It also turns her into a joke.",
       "next": "Say, “Okay, that was mean. Let’s stop.” Talk to Imogen or a grown-up, not about her.",
       "close": "Laughing at someone feels good, but not for long."
      }
     }
    },
    "early": {
     "title": "Talking about Imogen",
     "place": "Lunch table · noon",
     "text": "At lunch, your friends laugh about Imogen. Imogen is bossy with you a lot. You know a funny story about her. You want to tell it.",
     "ask": "Your friends look at you. What do you do?",
     "talk": "Is it hard not to talk about someone who is not nice?",
     "choices": {
      "redirect": {
       "label": "Say, “Let’s not be mean,” and talk about recess",
       "impact": "Imogen is hard for you. But you did not make fun of her. Your friends can stop too.",
       "next": "Talk about something fun. Tell a grown-up if Imogen is bossy.",
       "close": "Your words can be kind."
      },
      "quiet": {
       "label": "Do not tell the story, but say nothing",
       "impact": "You did not tell the story. That is good. But your friends keep laughing at her.",
       "next": "Next time say, “Let’s talk about something else.”",
       "close": "Kind words help the most."
      },
      "story": {
       "label": "Tell the story and make your friends laugh",
       "impact": "Your friends laugh. That feels good. But it is mean to Imogen. She might find out.",
       "next": "Say, “That was mean. Let’s stop.”",
       "close": "Laughing at someone is not kind."
      }
     }
    },
    "high": {
     "text": "At lunch, Lucía and Hana start in on Imogen, who has been condescending to you in every group project this semester. Hana laughs, “She corrected the teacher again.” You have a rehearsal story that would have them in tears. Honestly, part of you thinks she deserves it.",
     "ask": "They both turn to you. What do you do?",
     "talk": "Is it hard for you not to talk about someone who has been unkind to you? What actually helps you hold back?",
     "choices": {
      "redirect": {
       "label": "Say, “She’s been rough on me too, but I don’t really want to trash her,” and change the subject",
       "impact": "You were honest that Imogen is hard for you, so it does not sound preachy. You just declined to add fuel. Your friends might push back a little, but conversations often follow whoever steers them, and the table is lighter without a target.",
       "next": "Bring up something else. If Imogen keeps being condescending, address it with her directly or talk to the teacher running the projects.",
       "close": "The same mouth that prays can choose not to tear down."
      },
      "quiet": {
       "label": "Keep the rehearsal story to yourself and stay quiet until they move on",
       "impact": "Choosing not to add your story is real restraint. But silence can read as agreement, and the pile-on keeps rolling. Your friends have no idea you would rather sit this one out.",
       "next": "Next time, add one sentence: “Can we talk about literally anything else?” It is light and does not lecture anyone.",
       "close": "Holding back is good. Speaking up kindly is even better."
      },
      "story": {
       "label": "Tell the rehearsal story, complete with your best Imogen impression",
       "impact": "She really has been hard on you, and getting a big laugh after a rough semester feels earned. But stories like that travel, and it turns her into a punchline rather than a person. It also does nothing to make the next group project easier.",
       "next": "Shut down the next round: “Okay, that was harsh. Let’s drop it.” If Imogen keeps it up, talk to her, not about her.",
       "close": "Laughing at someone feels good for a minute, then it does not."
      }
     }
    },
    "adult": {
     "title": "The break room story",
     "place": "Office break room · lunch",
     "text": "Over lunch, your coworkers Lucía and Hana start listing everything frustrating about Imogen, who has been curt with you on every project this quarter. Hana laughs, “She corrected the director again.” You have a story from last week’s meeting that would have them howling. Part of you feels you have earned the right to tell it.",
     "ask": "They both turn to you. What do you do?",
     "talk": "When is it hardest for you not to talk about a difficult person? What helps you hold your tongue without pretending everything is fine?",
     "choices": {
      "redirect": {
       "label": "Say, “She’s been hard on me too, but I don’t want to pile on,” and change the subject",
       "impact": "Admitting she is difficult for you keeps it honest rather than pious. You simply declined to add fuel. Your coworkers might push back a little, but conversations often follow whoever steers them, and break room gossip has a way of reaching its subject.",
       "next": "Bring up something else. If Imogen’s manner keeps affecting your work, address it with her directly, or with your manager if that fails.",
       "close": "The same mouth that prays can choose not to tear down."
      },
      "quiet": {
       "label": "Keep your story to yourself and stay quiet until they move on",
       "impact": "Choosing not to add your story is genuine restraint. But silence can read as agreement, and the conversation keeps rolling. Your coworkers have no idea you would rather not take part.",
       "next": "Next time, add one easy sentence: “Can we talk about something else over lunch?” It does not lecture anyone.",
       "close": "Holding back is good. Speaking up kindly is even better."
      },
      "story": {
       "label": "Tell the meeting story, with a pretty good impression of Imogen",
       "impact": "She really has been difficult, and a big laugh feels earned after a long quarter. But stories like that travel in an office, and it turns her into a punchline rather than a colleague. It also does nothing to make the next project with her easier.",
       "next": "Shut down the next round: “Okay, that wasn’t fair of me.” If Imogen’s manner keeps affecting your work, talk to her, not about her.",
       "close": "Laughing at someone feels good for a minute, then it does not."
      }
     }
    }
   }
  },
  {
   "id": "enemies-wind",
   "title": "Farah’s pages in the wind",
   "place": "School pickup line · windy afternoon",
   "verse": {
    "ref": "Romans 12:20–21",
    "usfm": "ROM.12.20-21"
   },
   "text": "Farah has made little remarks about you all year, like “Did your mom do that project for you?” Now, at pickup, a gust sends her report pages skittering across the sidewalk. It is due tomorrow, and she is chasing them in a panic. A page lands at your feet.",
   "ask": "Farah is scrambling. What do you do?",
   "alt": "At a school gate, a classmate reaches out in alarm while you stand nearby with your arms at your sides.",
   "talk": "Have you ever had a chance to help someone who was not kind to you? What did you do, and how did it feel?",
   "scene": {
    "bg": "gate",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k6",
      "alarmed",
      "reach"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "pass",
     "kind": "risky",
     "act": "walk",
     "label": "Step over the page and keep walking to your ride",
     "impact": "After a year of her comments, not wanting to help makes sense, and you did not cause the wind. But walking past while she scrambles is its own kind of payback. It also misses a rare chance to change things between you.",
     "next": "If you can, turn around and grab a page or two. If you are already gone, tomorrow you can say, “Did you find all your pages?”",
     "close": "Kindness counts most with the people who are hardest to be kind to."
    },
    {
     "id": "dig",
     "kind": "mixed",
     "act": "help",
     "label": "Help her catch the pages, but say, “Guess you need me now, huh?”",
     "impact": "You helped, and that is a big deal with someone who has been unkind. But the comment turns the help into a point you are scoring. Farah might feel embarrassed instead of grateful, and the tension stays.",
     "next": "Next time, let the help speak for itself. If you want to, you can say later, “I didn’t mean that. I just wanted to help.”",
     "close": "Help with a jab in it is only half a gift."
    },
    {
     "id": "gather",
     "kind": "strong",
     "act": "share",
     "label": "Chase down a few pages, hand them over and say, “Here, I think that’s all of them”",
     "impact": "You did something good for someone who has not been good to you, without a speech. Farah might be surprised, or awkward, or even a little softer next time. Either way, you chose not to let her remarks decide who you are.",
     "next": "Go about your day. If she makes another remark later, you can still answer calmly. Kindness does not mean you have to become close friends.",
     "close": "Good is stronger than getting even."
    }
   ],
   "levels": {
    "upper": {
     "text": "Farah has said little mean things to you all year, like “Did your mom do that for you?” Now, at pickup, the wind blows her report pages across the sidewalk. She runs after them, worried. The report is due tomorrow. One page lands by your feet.",
     "ask": "Farah is chasing her pages. What do you do?",
     "talk": "Have you ever helped someone who was not nice to you? How did it feel?",
     "choices": {
      "pass": {
       "label": "Step over the page and walk to your ride",
       "impact": "After all her comments, not wanting to help makes sense. But walking past while she scrambles is a kind of payback. You also miss a chance to make things better.",
       "next": "If you can, turn around and grab a page. Tomorrow you can ask, “Did you find all your pages?”",
       "close": "Kindness matters most with hard people."
      },
      "dig": {
       "label": "Help her, but say, “Guess you need me now, huh?”",
       "impact": "You helped, and that is big. But the comment makes the help feel like a point you scored. Farah might feel embarrassed instead of thankful.",
       "next": "Next time, just help. You can say later, “I didn’t mean that. I just wanted to help.”",
       "close": "Help with a jab in it is only half a gift."
      },
      "gather": {
       "label": "Grab a few pages, hand them to her and say, “Here you go”",
       "impact": "You did something good for someone who has not been nice to you. Farah might be surprised. You did not let her words decide how you act.",
       "next": "Go on with your day. If she is rude again, stay calm. You do not have to be best friends.",
       "close": "Doing good is stronger than getting even."
      }
     }
    },
    "early": {
     "title": "Farah’s papers blow away",
     "text": "Farah says mean things to you a lot. Now the wind blows her papers away. She runs after them. She looks scared. One paper lands by your feet.",
     "ask": "What do you do?",
     "talk": "Have you helped someone who was not nice to you?",
     "choices": {
      "pass": {
       "label": "Step over the paper and walk away",
       "impact": "Farah has been mean, so you feel like walking away. But she needs help. You could be kind.",
       "next": "Turn back and pick up one paper for her.",
       "close": "Be kind, even to hard people."
      },
      "dig": {
       "label": "Help, but say, “Now you need me!”",
       "impact": "You helped. That is good. But your words make Farah feel bad.",
       "next": "Next time, just help. Say, “Here you go.”",
       "close": "Help is best with kind words."
      },
      "gather": {
       "label": "Pick up her papers and say, “Here you go”",
       "impact": "Farah has not been nice. But you were kind to her. She might be kind back.",
       "next": "Smile and go to your ride. You did a good thing.",
       "close": "Doing good is strong."
      }
     }
    },
    "high": {
     "text": "Farah has had little remarks for you all year, usually “Must be nice to be the teacher’s favorite.” Now, in the parking lot, a gust scatters her art applications across the asphalt. They are due tomorrow, and she is chasing them in a panic. One sheet stops at your shoe.",
     "ask": "Farah is scrambling. What do you do?",
     "talk": "Have you ever had the chance to do good for someone who has not been good to you? What made it hard, and what did you choose?",
     "choices": {
      "pass": {
       "label": "Step past the page and keep walking to your car",
       "impact": "After a year of her comments, not wanting to help is completely understandable, and the wind is not your fault. But walking past while she scrambles is a quiet form of payback. It also passes up a rare chance to shift things between you.",
       "next": "If you can, turn back and grab a page or two. If you are already gone, a simple “Did you find everything?” tomorrow still counts.",
       "close": "Kindness counts most with the people who are hardest to be kind to."
      },
      "dig": {
       "label": "Help her gather the pages, then say, “Guess the teacher’s favorite comes in handy”",
       "impact": "You helped, which is not nothing with someone who has needled you all year. But the line turns help into a scoreboard. Farah may walk away embarrassed rather than grateful, and the tension carries on.",
       "next": "Next time, let the help speak for itself. If it is still on your mind, you can tell her later, “That was a cheap shot. Sorry.”",
       "close": "Help with a jab in it is only half a gift."
      },
      "gather": {
       "label": "Chase down a few pages, hand them over and say, “I think that’s all of them”",
       "impact": "You did good to someone who has not done good to you, and you did it without a speech. Farah might be surprised, awkward or a bit softer next time. Either way, you refused to let her remarks decide who you are.",
       "next": "Carry on with your day. If she makes another remark, you can still answer calmly. Doing good does not require becoming close friends.",
       "close": "Good is stronger than getting even."
      }
     }
    },
    "adult": {
     "title": "Farah’s forms in the wind",
     "place": "School pickup line · windy afternoon",
     "text": "Farah, another parent at your kids’ school, has been cool toward you since you disagreed at a fundraiser meeting. Now, at pickup, a gust tears a stack of permission forms from her clipboard and scatters them. She is chasing them, clearly stressed. One form lands at your feet.",
     "ask": "Farah is scrambling. What do you do?",
     "talk": "When have you had the chance to do good for someone who has been cold to you? What made it hard, and what did you choose?",
     "choices": {
      "pass": {
       "label": "Step past the form and head toward your kids",
       "impact": "After months of her coolness, not wanting to help is understandable, and you have your own kids to collect. But walking past while she scrambles is a quiet form of payback, and other parents notice. It also passes up a rare chance to reset things.",
       "next": "If you can, turn back and gather a few. If the moment has passed, a simple “Did you get them all?” next time still counts.",
       "close": "Kindness counts most with the people who are hardest to be kind to."
      },
      "dig": {
       "label": "Help gather the forms, then say, “Guess we’re on the same side today”",
       "impact": "You helped, which is not nothing with someone who has been dismissive. But the remark turns help into a point scored about the fundraiser. Farah may leave embarrassed rather than grateful, and the chill continues.",
       "next": "Next time, let the help speak for itself. If it is on your mind, you can say later, “That was a cheap line. I’m sorry.”",
       "close": "Help with a jab in it is only half a gift."
      },
      "gather": {
       "label": "Chase down a handful of forms, hand them back and say, “I think that’s the last of them”",
       "impact": "You did good to someone who has not been warm to you, and you did it without a speech. Farah might be surprised, awkward or a bit warmer next time. Either way, you did not let the disagreement decide how you treat her.",
       "next": "Get your kids and go. If she stays cool, you can stay courteous. Doing good does not require becoming close friends.",
       "close": "Good is stronger than getting even."
      }
     }
    }
   }
  },
  {
   "id": "enemies-cousin",
   "title": "Kwame tops every story",
   "place": "Grandma’s dining room · Sunday dinner",
   "verse": {
    "ref": "Proverbs 19:11",
    "usfm": "PRO.19.11"
   },
   "text": "Every Sunday at Grandma’s, your cousin Kwame tops whatever anyone says. You start telling Grandma about your science fair ribbon, and he cuts in, “That’s nothing. I won first place.” He goes on for five minutes. Your shoulders tighten.",
   "ask": "Kwame finally pauses. What do you do?",
   "alt": "In a dining room, your cousin talks with a smirk while your grandma smiles at the table and you sit with your arms crossed.",
   "talk": "Is there someone in your family who is hard to be around? What helps you let small things go?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "k11",
      "smirk",
      "half"
     ],
     [
      "grandma",
      "smile",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "scroll",
     "kind": "mixed",
     "act": "phone",
     "label": "Give up on your story and stare at your phone for the rest of dinner",
     "impact": "Not arguing at Grandma’s table shows self-control, and you kept dinner peaceful. But checking out means Grandma never hears your news. You also leave carrying a quiet grudge you will bring back next Sunday.",
     "next": "Put the phone away and try again: “Grandma, can I finish my science fair story?” Then ask Kwame one real question.",
     "close": "Letting something go is different from giving up."
    },
    {
     "id": "finish",
     "kind": "strong",
     "act": "calm",
     "label": "Say lightly, “Cool, Kwame. Can I finish mine?” and later ask him about his project",
     "impact": "You let the one-upping slide without letting it erase you. Asking him a real question later treats Kwame as a cousin, not a competitor. People who brag a lot are sometimes hoping someone will notice them, and interest can calm that down.",
     "next": "Finish your story for Grandma. Before dessert, ask Kwame, “What was your project about?” and actually listen.",
     "close": "Overlooking a small thing is a quiet kind of strength."
    },
    {
     "id": "snap",
     "kind": "risky",
     "act": "yell",
     "label": "Snap, “Nobody asked, Kwame. It’s always about you”",
     "impact": "After months of being topped, saying it out loud is tempting, and part of it might even be true. But snapping at Grandma’s table puts everyone on edge. Kwame will probably dig in, and your ribbon gets forgotten in the argument.",
     "next": "Take a breath and say, “Sorry, that came out mean. Can I finish my story?” Then let the next small thing go.",
     "close": "Being right loudly rarely makes dinner better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Every Sunday at Grandma’s, your cousin Kwame tops every story. You start telling Grandma about your science fair ribbon. He cuts in, “That’s nothing. I won first place.” He talks for five minutes. Your shoulders get tight.",
     "ask": "Kwame finally stops. What do you do?",
     "talk": "Is someone in your family hard to be around? How do you let small things go?",
     "choices": {
      "scroll": {
       "label": "Give up on your story and look at your tablet for the rest of dinner",
       "impact": "Not arguing at Grandma’s table shows self-control. But Grandma never hears your news. You also go home feeling grumpy at Kwame.",
       "next": "Put the tablet away and say, “Grandma, can I finish my story?” Then ask Kwame one question.",
       "close": "Letting it go is not the same as giving up."
      },
      "finish": {
       "label": "Say, “Cool, Kwame. Can I finish mine?” and later ask about his project",
       "impact": "You let the bragging slide without disappearing. Asking him a question treats him like a cousin, not a rival. Kids who brag sometimes just want to be noticed.",
       "next": "Finish your story for Grandma. Later, ask Kwame, “What was your project about?” and listen.",
       "close": "Letting small things go takes quiet strength."
      },
      "snap": {
       "label": "Snap, “Nobody asked, Kwame. It’s always about you”",
       "impact": "After so many Sundays, saying it is tempting. But snapping at the table upsets everyone. Kwame will probably argue, and your ribbon gets forgotten.",
       "next": "Say, “Sorry, that was mean. Can I finish my story?” Then let the next small thing go.",
       "close": "Being loud rarely makes dinner better."
      }
     }
    },
    "early": {
     "title": "Kwame talks over you",
     "text": "You eat with Grandma every Sunday. Your cousin Kwame always brags. You tell Grandma about your star sticker. Kwame says, “I got five stars!” You feel grumpy.",
     "ask": "What do you do?",
     "talk": "Who is hard to be around? How do you let small things go?",
     "choices": {
      "scroll": {
       "label": "Stop talking and play on a tablet",
       "impact": "You did not fight. That is good. But Grandma did not hear your news. You still feel grumpy.",
       "next": "Say, “Grandma, can I finish my story?”",
       "close": "You can let it go and still talk."
      },
      "finish": {
       "label": "Say, “Cool! Can I finish mine?”",
       "impact": "You were kind to Kwame. You got to finish too. Grandma is glad to hear it.",
       "next": "Later, ask Kwame about his stars.",
       "close": "Letting small things go is strong."
      },
      "snap": {
       "label": "Shout, “Nobody asked you, Kwame!”",
       "impact": "Kwame brags a lot. That is hard. But shouting makes dinner sad for everyone.",
       "next": "Say, “Sorry I shouted. Can I finish my story?”",
       "close": "Shouting does not make it better."
      }
     }
    },
    "high": {
     "text": "Every Sunday at Grandma’s, your cousin Kwame tops whatever anyone says. You start telling Grandma about getting into the summer engineering program, and he cuts in: “Oh, they recruited me two years ago.” He goes on about his internship for five minutes. Your jaw tightens.",
     "ask": "Kwame finally takes a breath. What do you do?",
     "talk": "Is there someone in your family who reliably gets under your skin? What does it look like for you to overlook something without swallowing it?",
     "choices": {
      "scroll": {
       "label": "Drop your news and stay on your phone through the rest of dinner",
       "impact": "Not taking the bait at Grandma’s table is real restraint, and dinner stays calm. But checking out means Grandma never hears your news. The grudge comes home with you and sits at the table again next week.",
       "next": "Put the phone away: “Grandma, I didn’t get to finish. I got into the program.” Then ask Kwame one genuine question.",
       "close": "Letting something go is different from giving up."
      },
      "finish": {
       "label": "Say easily, “That’s great, Kwame. Can I finish mine?” and later ask about his internship",
       "impact": "You let the one-upping slide without letting it erase you. A real question later treats Kwame as family, not competition. People who constantly top others are often hungry to be noticed, and genuine interest can quiet that more than pushback.",
       "next": "Finish telling Grandma. Before dessert, ask Kwame what his internship is actually like, and listen to the answer.",
       "close": "Overlooking a small thing is a quiet kind of strength."
      },
      "snap": {
       "label": "Cut him off: “Nobody asked, Kwame. Not everything is about you”",
       "impact": "After years of this, saying it out loud is tempting, and it may be partly true. But a public jab at Grandma’s table puts everyone on edge. Kwame will likely dig in, and your news disappears into the argument.",
       "next": "Take a breath: “Sorry, that was harsh. Can I finish what I was saying?” Then let the next small thing go.",
       "close": "Being right loudly rarely makes dinner better."
      }
     }
    },
    "adult": {
     "text": "Every Sunday at Grandma’s, your cousin Kwame manages to top whatever anyone says. You start telling Grandma about your promotion, and he cuts in: “Nice. When I made director, the raise was double that.” He goes on for five minutes about his new house. Grandma nods politely, and you feel your jaw set.",
     "ask": "Kwame finally pauses. What do you do?",
     "talk": "Who in your family reliably gets under your skin? What helps you overlook an offense without simply swallowing it?",
     "choices": {
      "scroll": {
       "label": "Drop your news and quietly scroll your phone through dessert",
       "impact": "Not taking the bait at Grandma’s table is real restraint, and the meal stays peaceful. But Grandma never hears your news, and you drive home rehearsing what you should have said. The grudge will be waiting next Sunday.",
       "next": "Put the phone down: “Grandma, I didn’t get to finish. I was promoted.” Then ask Kwame one genuine question.",
       "close": "Letting something go is different from giving up."
      },
      "finish": {
       "label": "Say easily, “Congratulations, Kwame. Let me finish mine,” and later ask about his house",
       "impact": "You let the one-upping pass without letting it erase you. A sincere question later treats Kwame as family rather than a rival. People who constantly top others are often hungry to be seen, and genuine interest can quiet that more than pushback.",
       "next": "Finish telling Grandma. Before you leave, ask Kwame how the move went, and actually listen.",
       "close": "Overlooking a small thing is a quiet kind of strength."
      },
      "snap": {
       "label": "Say coolly, “Nobody asked, Kwame. Not everything is a competition”",
       "impact": "After years of this, saying it out loud is tempting, and it may well be true. But a public jab at Grandma’s table puts everyone on edge, Grandma most of all. Kwame will likely dig in, and your news is lost in the tension.",
       "next": "Take a breath and say, “Sorry, that was sharp. Can I finish what I was saying?” Then let the next small thing go.",
       "close": "Being right loudly rarely makes dinner better."
      }
     }
    }
   }
  },
  {
   "id": "enemies-partner",
   "title": "Partnered with Mei",
   "place": "School library · project day",
   "verse": {
    "ref": "Luke 6:27–28",
    "usfm": "LUK.6.27-28"
   },
   "text": "Mei used to be your closest friend, until last fall when she started joking about you behind your back. Today Mr. Haddad paired you two for a library project. She sits across from you and opens a book without looking up. The silence feels heavy.",
   "ask": "The project is due Friday. What do you do?",
   "alt": "In a library, a classmate holds a book and looks away while you sit stiffly across the table in an awkward silence.",
   "talk": "Is there someone who used to be close to you and now is hard to be around? What does doing good to them look like?",
   "scene": {
    "bg": "library",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k3",
      "embarrassed",
      "hold",
      "book"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "lucky",
     "kind": "risky",
     "act": "joke",
     "label": "Say, loud enough for her to hear, “Wow, lucky me,” and roll your eyes",
     "impact": "After what she said about you, a little sarcasm feels deserved. But it starts the project with a jab, and Mei will probably answer with one of her own. The next three days get harder, and the work suffers too.",
     "next": "Reset it: “Sorry, that was rude. Want to split this up?” You do not have to be friends again to work well together.",
     "close": "A jab at the start makes every day after it harder."
    },
    {
     "id": "solo",
     "kind": "mixed",
     "act": "write",
     "label": "Stay polite, but quietly do the whole project yourself so you don’t have to talk to her",
     "impact": "Staying polite is a real choice after what happened, and the project will get done. But doing it all yourself means more work for you and no chance for things to get less awkward. It can also feel like a silent payback.",
     "next": "Hand her one part: “Can you take the pictures and captions? I’ll write the summary.” Short and about the work is enough.",
     "close": "Doing good can be small and still count."
    },
    {
     "id": "split",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “You’re good at finding sources. Want to do that, and I’ll write?”",
     "impact": "You are not pretending last fall did not happen. You are choosing to treat Mei fairly anyway. Naming something she is good at is honest and kind, and it might make the next three days a little easier for you both.",
     "next": "Keep it about the work this week. If you ever want to talk about last fall, do it privately and calmly. Pray for her, even if it is just one line.",
     "close": "You can do good to someone who hurt you, one small step at a time."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mei used to be your best friend. Last fall she started sitting with new kids and making jokes about you. Today Mr. Haddad made you partners for a library project. She sits across from you and opens a book without looking up. It feels awkward.",
     "ask": "The project is due Friday. What do you do?",
     "talk": "Is there someone who used to be your friend and now is hard to be around? How could you do good to them?",
     "choices": {
      "lucky": {
       "label": "Say, loud enough for her to hear, “Wow, lucky me,” and roll your eyes",
       "impact": "After what she said, being a little mean feels fair. But it starts the project with a jab. Mei will probably jab back, and the week gets harder.",
       "next": "Say, “Sorry, that was rude. Want to split this up?” You can work well together without being best friends.",
       "close": "A jab at the start makes the week harder."
      },
      "solo": {
       "label": "Stay polite, but do the whole project yourself so you don’t have to talk",
       "impact": "Staying polite is good after what happened. But doing it all yourself is a lot of extra work. Things also stay awkward.",
       "next": "Give her one part: “Can you do the pictures? I’ll write.” Keep it short and about the work.",
       "close": "Doing good can be small and still count."
      },
      "split": {
       "label": "Say, “You’re good at finding facts. Want to do that, and I’ll write?”",
       "impact": "You are not pretending nothing happened. You are just being fair to Mei. Saying what she is good at is kind, and it might make the week easier.",
       "next": "Keep it about the work this week. Pray for Mei, even just one sentence.",
       "close": "You can be kind to someone who hurt you."
      }
     }
    },
    "early": {
     "title": "Working with Mei",
     "place": "School library · morning",
     "text": "Mei was your friend. Then she said mean things about you. Now your teacher says you two must work together. Mei will not look at you. It feels strange.",
     "ask": "What do you do?",
     "talk": "Is it hard to be kind to someone who hurt you?",
     "choices": {
      "lucky": {
       "label": "Roll your eyes and say, “Yuck, Mei”",
       "impact": "Mei hurt you before. So you want to hurt back. But now you both feel bad.",
       "next": "Say, “Sorry. Let’s work together.”",
       "close": "Mean words make it harder."
      },
      "solo": {
       "label": "Do all the work by yourself",
       "impact": "You were not mean. That is good. But you have to do all the work. Mei feels left out.",
       "next": "Ask Mei, “Can you color this part?”",
       "close": "Small kind things count."
      },
      "split": {
       "label": "Say, “You draw, and I will write. Okay?”",
       "impact": "Mei hurt you before. But you are fair to her. Now you both have a job.",
       "next": "Work together. Say a prayer for Mei tonight.",
       "close": "You can be kind to someone who hurt you."
      }
     }
    },
    "high": {
     "text": "Mei was your closest friend through middle school, until last year when you heard she had been mocking you to her new crowd. Today Mr. Haddad paired you two for a research presentation. She sits across from you and opens her laptop without making eye contact. The silence is thick.",
     "ask": "The presentation is Friday. What do you do?",
     "talk": "Is there someone who used to be close to you and is now hard to be around? What would doing good to them look like this week?",
     "choices": {
      "lucky": {
       "label": "Mutter, just loud enough, “Great. This should be fun,” and roll your eyes",
       "impact": "After what you heard, a little sarcasm feels earned. But it opens the week with a jab, and Mei will probably return one. Three days of cold war follow, and the presentation shows it.",
       "next": "Reset it: “Sorry, that was a cheap shot. Want to divide this up?” You do not have to be friends again to work well together.",
       "close": "A jab at the start makes every day after it harder."
      },
      "solo": {
       "label": "Stay civil, but quietly take on the whole project so you barely have to talk",
       "impact": "Staying civil is a real choice after what happened, and the work will get done. But carrying the whole thing costs you extra hours and closes the door on things ever getting less awkward. It can also read as a silent rebuke.",
       "next": "Offer her a clear piece: “Can you handle the sources and slides? I’ll draft the script.” Keep it brief and about the work.",
       "close": "Doing good can be small and still count."
      },
      "split": {
       "label": "Say, “You’re better at research than I am. Want to take that, and I’ll write?”",
       "impact": "You are not pretending last year did not happen. You are choosing to treat Mei fairly anyway. Naming a real strength of hers is honest and generous, and it might make the week easier for both of you.",
       "next": "Keep it about the work this week. If you ever want to address last year, do it privately and calmly. Pray for her, even one sentence a night.",
       "close": "You can do good to someone who hurt you, one small step at a time."
      }
     }
    },
    "adult": {
     "title": "Partnered with Mei again",
     "place": "Office reading room · Monday morning",
     "text": "Mei was your closest friend at work, until last year when she moved to another team and you learned she had been criticizing you to the new group. Today your manager, Mr. Haddad, paired you two on a proposal due Friday. She sits across from you in the quiet room and opens her laptop without meeting your eyes. The silence feels heavy.",
     "ask": "The proposal is due Friday. What do you do?",
     "talk": "Is there someone who used to be close to you and is now hard to be around? What would doing good to them look like this week?",
     "choices": {
      "lucky": {
       "label": "Say, just audibly, “Well, this should be fun,” and look away",
       "impact": "After what you learned, a little sarcasm feels earned. But it opens the week with a jab, and Mei will probably return one. The proposal becomes a cold war, and your manager is likely to notice.",
       "next": "Reset it: “Sorry, that was unnecessary. Want to divide this up?” You do not have to be friends again to work well together.",
       "close": "A jab at the start makes every day after it harder."
      },
      "solo": {
       "label": "Stay professional, but quietly take on the whole proposal so you barely interact",
       "impact": "Staying professional is a real choice after what happened, and the work will get done. But carrying it alone costs you late nights and closes the door on things improving. It can also read as a silent rebuke.",
       "next": "Offer her a clear piece: “Can you take the budget section? I’ll draft the summary.” Keep it brief and about the work.",
       "close": "Doing good can be small and still count."
      },
      "split": {
       "label": "Say, “You’re stronger on the numbers than I am. Want to take that, and I’ll write?”",
       "impact": "You are not pretending last year did not happen. You are choosing to treat Mei fairly anyway. Naming a real strength of hers is honest and generous, and it may make the week easier for both of you.",
       "next": "Keep it about the work this week. If you want to address last year, do it privately and calmly. Pray for her, even one sentence a night.",
       "close": "You can do good to someone who hurt you, one small step at a time."
      }
     }
    }
   }
  }
 ]
});
