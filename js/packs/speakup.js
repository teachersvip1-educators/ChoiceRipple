/* ChoiceLabs — Speaking up and leading (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js speakup */
CRData.pack({
 "topic": "speakup",
 "scenarios": [
  {
   "id": "speakup-seedlings",
   "title": "Seedlings or cupcakes?",
   "place": "Library meeting room · garden club",
   "text": "Garden club is planning the spring fundraiser, and Nasrin says, “Bake sale again?” Everyone nods. You have a different idea in your notebook: selling the tomato seedlings the club grew. Mr. Takahashi asks, “Any other ideas?” Your heart starts thumping.",
   "ask": "Mr. Takahashi looks around the table. What do you do?",
   "alt": "In a library, a club leader listens with one hand out while a friend in a hijab talks, and you hold your hands together at the table.",
   "talk": "When did you last keep an idea to yourself? What would have helped you say it out loud?",
   "adult": "leader",
   "scene": {
    "bg": "library",
    "me": [
     "nervous",
     "together"
    ],
    "them": [
     [
      "leader",
      "curious",
      "half"
     ],
     [
      "k6",
      "talk",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "keep",
     "kind": "risky",
     "act": "silent",
     "to": "solo",
     "label": "Keep quiet and think, “Mine’s probably silly anyway”",
     "impact": "Holding back feels safer, especially when everyone already agrees. But the club can only choose from ideas it hears. Your seedling idea might have earned more and used what the club already grew.",
     "next": "It’s not too late. After the meeting, tell Mr. Takahashi, “I had another idea. Can I share it next week?”",
     "close": "An idea nobody hears can’t help anyone."
    },
    {
     "id": "share",
     "kind": "strong",
     "act": "share",
     "label": "Hold up your notebook and say, “What if we sell the seedlings we grew?”",
     "impact": "You don’t need everyone to agree. You just need your idea on the table so the group can weigh it. Nasrin might even like that it uses the club’s own work. Either way, the club gets a real choice.",
     "next": "If people ask questions, answer the ones you can, and for the rest say, “Good question. I’m not sure yet.”",
     "close": "Sharing an idea is a gift, even when it isn’t picked."
    },
    {
     "id": "whisper",
     "kind": "mixed",
     "act": "ask",
     "to": 1,
     "label": "Whisper your idea to Nasrin and hope she says it for you",
     "impact": "Telling someone is a brave first step, and Nasrin might say it well. But then the club hears it as her idea, and you still haven’t practiced using your own voice. Next time could feel just as hard.",
     "next": "Turn the whisper into a team move: “Can I say it, and you back me up if I get stuck?”",
     "close": "Your idea sounds best in your own voice."
    }
   ],
   "levels": {
    "upper": {
     "text": "Garden club is planning a fundraiser. Nasrin says, “Bake sale again?” Everyone nods. You have another idea: sell the tomato plants the club grew. Mr. Takahashi asks, “Any other ideas?” Your heart thumps.",
     "ask": "Mr. Takahashi is waiting. What do you do?",
     "talk": "Have you ever kept an idea to yourself? What would help you say it out loud?",
     "choices": {
      "keep": {
       "label": "Stay quiet and think, “My idea is probably silly”",
       "impact": "Staying quiet feels safer when everyone already agrees. But the club can only pick ideas it hears. Your plant idea might have been a great one.",
       "next": "After the meeting, tell Mr. Takahashi, “I had another idea. Can I share it next time?”",
       "close": "An idea nobody hears can’t help."
      },
      "share": {
       "label": "Hold up your notebook and say, “What if we sell our tomato plants?”",
       "impact": "You don’t need everyone to agree. You just need to put your idea out there. Now the club has a real choice to make.",
       "next": "If someone asks a question you can’t answer, say, “Good question. I’m not sure yet.”",
       "close": "Sharing an idea is brave, even if it isn’t picked."
      },
      "whisper": {
       "label": "Whisper your idea to Nasrin and hope she says it",
       "impact": "Telling a friend is a good first step. But if Nasrin says it, the club thinks it’s her idea. Speaking up next time will still feel hard.",
       "next": "Ask her, “Can I say it, and you help me if I get stuck?”",
       "close": "Your idea sounds best in your own voice."
      }
     }
    },
    "early": {
     "place": "Library · club day",
     "text": "Your garden club is making a plan. Nasrin says, “Let’s sell cookies.” Everyone nods. You have an idea too. You could sell the plants you grew. Your heart beats fast.",
     "ask": "Mr. Takahashi asks for more ideas. What do you do?",
     "talk": "What is a good idea you had this week?",
     "choices": {
      "keep": {
       "label": "Stay quiet and keep your idea inside",
       "impact": "Staying quiet feels safe. But no one hears your idea. The club can’t pick it.",
       "next": "Tell Mr. Takahashi after, “I have an idea too.”",
       "close": "Ideas help when people hear them."
      },
      "share": {
       "label": "Say, “We could sell our plants!”",
       "impact": "Now the club hears your idea. They can think about it. You were brave.",
       "next": "If they pick cookies, that is okay. You still shared.",
       "close": "Sharing your idea is brave."
      },
      "whisper": {
       "label": "Tell Nasrin and hope she says it",
       "impact": "Nasrin hears your idea. That is a start. But the club thinks it is her idea.",
       "next": "Ask Nasrin, “Can you stand with me while I say it?”",
       "close": "Your idea is yours to say."
      }
     }
    }
   }
  },
  {
   "id": "speakup-captain",
   "title": "You’re a captain today",
   "place": "Playground field · recess",
   "text": "You and Rafael are kickball captains today. Rafael has been choosing the fastest kids, one by one, and now it’s your turn. Wren stands at the end of the line, looking at the grass. She’s been picked last all week. Everyone is waiting on you.",
   "ask": "It’s your pick. What do you do?",
   "alt": "On a field, a kid in a jersey points and talks while a kid with glasses waits hopefully, and you rest your chin in your hand, thinking.",
   "talk": "How does it feel to wait to be picked? What is a fair way to make teams that you have seen work?",
   "scene": {
    "bg": "field",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k12",
      "talk",
      "point"
     ],
     [
      "k4",
      "hopeful",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "countoff",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Say, “Hey, Rafael, let’s just count off by twos for the rest. It’s faster.”",
     "impact": "Counting off keeps the game moving, and it gives Rafael a reason that isn’t a lecture. Nobody has to stand there waiting to hear their name. That small change is what a good captain does: making the game work for everyone.",
     "next": "Tomorrow, suggest it before picking even starts, so counting off becomes the normal way.",
     "close": "A captain sets up the game for everyone, not only for the win."
    },
    {
     "id": "fastest",
     "kind": "risky",
     "act": "giveIn",
     "label": "Pick the fastest kid left, the same way Rafael is doing",
     "impact": "You want your team to have a fair chance, and that’s understandable. But picking the same way leaves Wren standing alone again. When you’re captain, people notice the choices you make, and she notices too.",
     "next": "You can still change it. Pick Wren next, then ask, “Can we count off from now on?”",
     "close": "Everyone watches what the captain does."
    },
    {
     "id": "nopick",
     "kind": "mixed",
     "act": "refuse",
     "to": 0,
     "label": "Say, “Picking teams is mean. I’m not doing it.”",
     "impact": "You noticed something unfair, and that matters. But saying it this way can make Rafael feel accused and bring the game to a stop. Kids might grumble at you instead of thinking about the problem.",
     "next": "Keep the idea and change the words: “This takes forever. Want to count off instead?”",
     "close": "How you say it decides whether people can hear it."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Rafael are kickball captains today. Rafael picks the fastest kids first. Now it’s your turn. Wren stands at the end of the line, looking at the grass. She was picked last all week.",
     "ask": "It’s your pick. What do you do?",
     "talk": "How does it feel to wait to be picked? What is a fair way to make teams?",
     "choices": {
      "countoff": {
       "label": "Say, “Rafael, let’s count off by twos for the rest. It’s faster.”",
       "impact": "Counting off keeps the game moving. Nobody has to stand there waiting to hear their name. That’s what a good captain does.",
       "next": "Tomorrow, suggest counting off before the picking starts.",
       "close": "A good captain makes the game work for everyone."
      },
      "fastest": {
       "label": "Pick the fastest kid left, just like Rafael",
       "impact": "You want your team to have a fair chance. That makes sense. But Wren is left standing alone again, and she notices.",
       "next": "Pick Wren next. Then ask, “Can we count off from now on?”",
       "close": "Everyone watches what the captain does."
      },
      "nopick": {
       "label": "Say, “Picking teams is mean. I won’t do it.”",
       "impact": "You noticed something unfair, and that matters. But Rafael might feel blamed. The game stops, and kids may get grumpy with you.",
       "next": "Try kinder words: “This takes too long. Want to count off instead?”",
       "close": "Kind words help people listen."
      }
     }
    },
    "early": {
     "title": "You pick the team",
     "place": "Playground · recess",
     "text": "You and Rafael pick teams for kickball. Rafael picks the fast kids. Now it is your turn. Wren is still waiting. She gets picked last a lot.",
     "ask": "It is your turn. What do you do?",
     "talk": "How does it feel to wait to be picked?",
     "choices": {
      "countoff": {
       "label": "Say, “Let’s count off in twos instead.”",
       "impact": "Now nobody waits to hear their name. The game starts fast. Wren gets to play right away.",
       "next": "Next time, say it before the picking starts.",
       "close": "Good captains think of everyone."
      },
      "fastest": {
       "label": "Pick the next fast kid",
       "impact": "You want to win. That makes sense. But Wren is still waiting, all alone.",
       "next": "Pick Wren now. Say, “Let’s count off next time.”",
       "close": "Everyone sees what the captain does."
      },
      "nopick": {
       "label": "Say, “Picking is mean. I won’t do it.”",
       "impact": "You saw something unfair. That is good. But Rafael feels blamed. The game stops.",
       "next": "Say it kindly. “Want to count off instead?”",
       "close": "Kind words help people listen."
      }
     }
    }
   }
  },
  {
   "id": "speakup-tablet",
   "title": "Grandma’s new tablet",
   "place": "Grandma’s kitchen · Sunday afternoon",
   "text": "Grandma hands you her new tablet. “You kids know all about these. Can you set it up so I can video call Aunt Lucía?” You’ve never used this kind before, and the settings look nothing like yours. Grandma is beaming at you. Your cheeks feel warm.",
   "ask": "Grandma is waiting. What do you say?",
   "alt": "In a kitchen, Grandma smiles hopefully and holds out her new tablet while you rub the back of your neck.",
   "talk": "When is it hard for you to say “I don’t know”? Who in your life is good at saying it?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "grandma",
      "hopeful",
      "offer",
      "phone"
     ]
    ]
   },
   "choices": [
    {
     "id": "broken",
     "kind": "risky",
     "act": "lie",
     "label": "Tap around for a minute, then say, “It can’t do video calls, Grandma”",
     "impact": "Wanting to keep Grandma’s good opinion of you makes sense. But the tablet probably can do it, and now she may give up on calling Aunt Lucía. If she finds out later, she might wonder what else was a guess.",
     "next": "Go back and fix it: “Actually, I just didn’t know how. Can we try again together?”",
     "close": "“I don’t know” is better than a guess dressed up as a fact."
    },
    {
     "id": "handback",
     "kind": "mixed",
     "act": "share",
     "label": "Say, “I don’t know how, sorry,” and hand it back",
     "impact": "That’s honest, and honesty is the hard part. But Grandma is still stuck with a tablet she can’t use, and she asked you because she hoped you could help. Saying you don’t know is a start, not the whole job.",
     "next": "Add one more line: “But I bet we can find out. Want to look it up together?”",
     "close": "“I don’t know” works best with “let’s find out” after it."
    },
    {
     "id": "together",
     "kind": "strong",
     "act": "help",
     "label": "Say, “I’ve never used this one, but let’s figure it out together”",
     "impact": "You’re honest about what you don’t know and still useful. Working through the steps together means Grandma learns them too, so she won’t need you next time. People often trust someone more when they admit what they don’t know.",
     "next": "Open the help guide or look up the steps, and let Grandma do the tapping while you read them out.",
     "close": "Not knowing is where figuring it out begins."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma hands you her new tablet. “You kids know all about these. Can you set it up so I can video call Aunt Lucía?” You’ve never used this kind. The screens all look strange. Grandma smiles, waiting.",
     "ask": "What do you tell Grandma?",
     "talk": "When is it hard to say “I don’t know”? Who do you know who says it easily?",
     "choices": {
      "broken": {
       "label": "Tap around, then say, “It can’t do video calls, Grandma”",
       "impact": "You want Grandma to think you know. That makes sense. But the tablet probably can make calls. Now she may give up on calling Aunt Lucía.",
       "next": "Fix it: “Actually, I just didn’t know how. Can we try again together?”",
       "close": "“I don’t know” is better than a wrong guess."
      },
      "handback": {
       "label": "Say, “I don’t know how, sorry,” and hand it back",
       "impact": "That’s honest, and that’s good. But Grandma is still stuck. She asked you because she hoped you could help.",
       "next": "Add, “But we can find out. Want to look it up together?”",
       "close": "“I don’t know” works best with “let’s find out.”"
      },
      "together": {
       "label": "Say, “I don’t know this one, but let’s figure it out together”",
       "impact": "You told the truth and still helped. Grandma learns the steps too, so next time she can do it herself.",
       "next": "Look up the steps together. You read them out, and Grandma does the tapping.",
       "close": "Not knowing is where learning starts."
      }
     }
    },
    "early": {
     "text": "Grandma has a new tablet. She says, “Can you help me call Aunt Lucía?” You do not know how. Grandma smiles at you.",
     "ask": "What do you say to Grandma?",
     "talk": "Is it hard for you to say “I don’t know”?",
     "choices": {
      "broken": {
       "label": "Say, “It can’t make calls, Grandma.”",
       "impact": "You want to look smart. But it can make calls. Now Grandma may not call Aunt Lucía.",
       "next": "Say, “I was wrong. I just didn’t know how.”",
       "close": "It is okay not to know."
      },
      "handback": {
       "label": "Say, “I don’t know how,” and give it back",
       "impact": "That is true. Telling the truth is good. But Grandma still needs help.",
       "next": "Add, “Let’s find out together.”",
       "close": "“I don’t know” is a good start."
      },
      "together": {
       "label": "Say, “I don’t know. Let’s learn together!”",
       "impact": "You told the truth. You still help. Now you both can learn how.",
       "next": "Ask Mom or Dad to show you and Grandma.",
       "close": "Not knowing is okay. You can learn."
      }
     }
    }
   }
  },
  {
   "id": "speakup-line",
   "title": "Front of the line",
   "place": "School hallway · on the way to the gym",
   "text": "Ms. Novak asks you to lead your group to the gym while she finds a microphone. Halfway down the hall, Kenji starts a stomping game behind you, and others join in. You’re passing rooms where kids are taking a test. Your shoulders tense up.",
   "ask": "Everyone is following you. What do you do?",
   "alt": "In a school hallway, a kid with spiky hair laughs and talks behind you while you stand with your arms tense at your sides.",
   "talk": "When have you been put in charge of a group? What helped people listen to you?",
   "adult": "teacher",
   "scene": {
    "bg": "hall",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k2",
      "laugh",
      "half"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "shout",
     "kind": "risky",
     "act": "yell",
     "label": "Spin around and shout, “Kenji, cut it out! You’re so annoying!”",
     "impact": "You’re trying to protect the kids taking tests, and that’s a good reason. But shouting adds more noise, and calling Kenji annoying in front of everyone can make him dig in. Now it’s a fight, not a line.",
     "next": "Bring it back down: “Sorry I yelled. Can we keep it quiet past these rooms?”",
     "close": "Loud doesn’t lead. Calm does."
    },
    {
     "id": "pause",
     "kind": "strong",
     "act": "calm",
     "label": "Stop, turn around, and say quietly, “Tests in there. Let’s be silent till the gym.”",
     "impact": "Stopping gets everyone’s attention without a word. A quiet voice and a real reason make people want to go along, and Kenji gets to stop without being called out. That’s leading, not bossing.",
     "next": "Start walking again only when it’s quiet, and thank the group when you reach the gym doors.",
     "close": "People follow a reason more than an order."
    },
    {
     "id": "hurry",
     "kind": "mixed",
     "act": "ignore",
     "label": "Walk faster so you’re not part of it, and let Ms. Novak deal with it later",
     "impact": "Staying out of the noise feels safer, and it isn’t your stomping. But you were the one asked to lead, and the test rooms still hear every step. Leading means doing something when it gets awkward too.",
     "next": "Next time, try a quick stop and a quiet word before it grows: “Shh, tests in there.”",
     "close": "Being in front is only part of leading."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re line leader on the way to the gym. Ms. Novak stays back to help someone. Behind you, Kenji starts a stomping game, and others join in. You walk past rooms where kids are taking a test. Your shoulders feel tight.",
     "ask": "Everyone is following you. What do you do?",
     "talk": "When have you been in charge of a group? What helped people listen to you?",
     "choices": {
      "shout": {
       "label": "Turn and shout, “Kenji, stop it! You’re so annoying!”",
       "impact": "You want to help the kids taking tests. That’s a good reason. But shouting makes more noise. Calling Kenji annoying might make him stomp even harder.",
       "next": "Try again: “Sorry I yelled. Can we be quiet past these rooms?”",
       "close": "Loud doesn’t lead. Calm does."
      },
      "pause": {
       "label": "Stop, turn, and whisper, “Tests in there. Let’s be silent to the gym.”",
       "impact": "Stopping gets everyone’s attention. A quiet voice and a good reason make kids want to help. Kenji can stop without getting in trouble.",
       "next": "Start walking when it’s quiet. At the gym, say, “Thanks, everyone.”",
       "close": "People follow a reason more than an order."
      },
      "hurry": {
       "label": "Walk faster and let Ms. Novak handle it later",
       "impact": "Staying out of the noise feels safer. But you were asked to lead, and the test rooms still hear the stomping.",
       "next": "Next time, stop and say quietly, “Shh, tests in there.”",
       "close": "Being in front is only part of leading."
      }
     }
    },
    "early": {
     "title": "Line leader",
     "place": "School hall · walking to the gym",
     "text": "You are line leader today. Behind you, Kenji stomps his feet. Other kids stomp too. The kids in the next room are working quietly.",
     "ask": "You are at the front. What do you do?",
     "talk": "Have you ever been line leader? What was it like?",
     "choices": {
      "shout": {
       "label": "Turn and yell, “Kenji, stop it!”",
       "impact": "You want to help. But yelling is loud too. Kenji might stomp more.",
       "next": "Say, “Sorry I yelled. Let’s be quiet.”",
       "close": "Calm voices help more than loud ones."
      },
      "pause": {
       "label": "Stop and whisper, “Shh. Kids are working.”",
       "impact": "Everyone stops to listen. Now they know why to be quiet. Kenji stops stomping.",
       "next": "Walk again when it is quiet. Say, “Thanks!”",
       "close": "A calm leader helps the whole line."
      },
      "hurry": {
       "label": "Walk fast and let the teacher fix it",
       "impact": "You stay out of it. But the stomping keeps going. The other kids still hear it.",
       "next": "Next time, stop and say, “Shh, please.”",
       "close": "Leaders help when it gets hard."
      }
     }
    }
   }
  },
  {
   "id": "speakup-chalk",
   "title": "Chalk on his sidewalk",
   "place": "Your street · after school",
   "text": "Yesterday, Mr. Lindqvist yelled at your group for kicking the ball into his flowers. Now Marcus is writing “GRUMPY” in chalk on the sidewalk outside his house, and Ana is laughing. Marcus holds out the chalk. “Add something funny.” Your stomach drops.",
   "ask": "The chalk is right in front of you. What do you do?",
   "alt": "On a street by a wall, a kid with a short fade laughs and holds something out while a curly-haired kid smirks with arms crossed.",
   "talk": "Have you ever had to say no to friends in the middle of a joke? What words worked for you?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k5",
      "laugh",
      "offer"
     ],
     [
      "k9",
      "smirk",
      "crossed"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "switch",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “Nah, he’d have to scrub that. Let’s go draw a giant hopscotch in front of my place.”",
     "impact": "You said no without a lecture, and you gave everyone something better to do. Friends often follow a fun new plan faster than they follow a speech. Mr. Lindqvist’s sidewalk stays clean, and nobody had to lose face.",
     "next": "If Marcus keeps going, say, “I’m out,” and head home. Tomorrow, maybe the group can say sorry about the flowers.",
     "close": "A better idea can turn a whole group around."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “I have to go,” and walk home without saying why",
     "impact": "You didn’t join in, and that counts. But Marcus and Ana don’t know you thought it was unkind, so the word stays on the sidewalk. Mr. Lindqvist is the one who finds it.",
     "next": "Tell Marcus later, “The chalk thing bugged me. Can we wash it off before he sees?”",
     "close": "Not joining is good. Saying why is even better."
    },
    {
     "id": "doodle",
     "kind": "risky",
     "act": "giveIn",
     "label": "Laugh and draw a little frowny face next to the word",
     "impact": "He did yell, and it’s natural to want a little payback. It also feels good to be in on the joke. But a mean word outside his home could hurt more than you expect, and it makes the trouble between your group and him bigger.",
     "next": "Grab a bucket of water and say, “Okay, that was funny for a second. Let’s wash it off.”",
     "close": "A joke left at someone’s door lands on them."
    }
   ],
   "levels": {
    "upper": {
     "text": "Yesterday, Mr. Lindqvist yelled at your group for kicking the ball into his flowers. Now Marcus writes “GRUMPY” in chalk on the sidewalk by his house. Ana laughs. Marcus holds out the chalk. “Add something funny.”",
     "ask": "The chalk is in front of you. What do you do?",
     "talk": "Have you ever said no to friends in the middle of a joke? What words did you use?",
     "choices": {
      "switch": {
       "label": "Say, “Nah, he’d have to scrub that. Let’s draw a giant hopscotch at my house.”",
       "impact": "You said no without a lecture, and you gave everyone something fun to do. Friends often follow a new plan. The sidewalk stays clean.",
       "next": "If Marcus keeps going, say, “I’m out,” and go home.",
       "close": "A better idea can change what a whole group does."
      },
      "leave": {
       "label": "Say, “I have to go,” and walk home",
       "impact": "You didn’t join in, and that counts. But Marcus and Ana don’t know you think it’s mean. The word stays there for Mr. Lindqvist to find.",
       "next": "Tell Marcus later, “The chalk thing bugged me. Can we wash it off?”",
       "close": "Not joining is good. Saying why is better."
      },
      "doodle": {
       "label": "Laugh and draw a frowny face next to the word",
       "impact": "He did yell, so wanting to get back at him makes sense. But a mean word by his house can hurt his feelings. And the trouble with him gets bigger.",
       "next": "Get a bucket of water and say, “Okay, let’s wash it off.”",
       "close": "A joke at someone’s door lands on them."
      }
     }
    },
    "early": {
     "title": "Chalk on the sidewalk",
     "text": "Mr. Lindqvist got mad when your ball hit his flowers. Now Marcus writes a mean word in chalk by his house. Ana laughs. Marcus says, “You draw too!”",
     "ask": "Marcus gives you the chalk. What do you do?",
     "talk": "Have you ever said no to a friend? What did you say?",
     "choices": {
      "switch": {
       "label": "Say, “No. Let’s draw hopscotch at my house!”",
       "impact": "You said no in a kind way. You gave them a fun idea too. Your friends may come with you.",
       "next": "If Marcus keeps going, say, “I’m going home.”",
       "close": "A fun new idea can help friends choose well."
      },
      "leave": {
       "label": "Say, “I have to go,” and walk home",
       "impact": "You did not draw. That is good. But the mean word is still there. Mr. Lindqvist will see it.",
       "next": "Later, say, “That was mean. Let’s wash it off.”",
       "close": "Saying why helps your friends know."
      },
      "doodle": {
       "label": "Laugh and draw a sad face",
       "impact": "He was grumpy, so it feels funny. But a mean word can hurt him. Then he gets more upset.",
       "next": "Get water and say, “Let’s wash it off.”",
       "close": "Mean jokes still hurt people."
      }
     }
    }
   }
  },
  {
   "id": "speakup-play",
   "title": "The cousins’ play",
   "place": "Park picnic · family reunion",
   "text": "You wrote a short play for your grandparents’ anniversary, and you’re directing your cousins. You’ve told Inés where to stand five times. She drops her script. “You’re so bossy. It’s not even fun. I quit.” The other cousins go quiet. Your face burns.",
   "ask": "Your grandparents arrive in twenty minutes. What do you do?",
   "alt": "In a park, a cousin with braids frowns with her arms crossed while you hold the pages of a script.",
   "talk": "How can you tell when helping a group turns into bossing it? What do you like in a leader?",
   "scene": {
    "bg": "field",
    "me": [
     "embarrassed",
     "hold",
     "papers"
    ],
    "them": [
     [
      "k1",
      "annoyed",
      "crossed"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "myway",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “It’s my play, so we do it my way. Just stand where I said.”",
     "impact": "You worked hard on this, and wanting it to go right makes sense. But orders usually make people dig in, and Inés may walk off for real. A play with no actors can’t happen at all.",
     "next": "Try again: “Sorry. I got too bossy. What would make it fun for you?”",
     "close": "Being in charge isn’t the same as getting your way."
    },
    {
     "id": "whatever",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Say, “Fine, do whatever you want,” and stop directing",
     "impact": "Backing off shows you heard her, and that’s good. But now nobody is leading, the scenes may fall apart, and you’re left upset about a play you cared about. Inés wanted a say, not no plan at all.",
     "next": "Step back in gently: “Okay, let’s each pick one thing to change, and then run it once.”",
     "close": "Leading less bossily doesn’t mean not leading."
    },
    {
     "id": "askher",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “You’re right, I’ve been bossy. What part would you want to change?”",
     "impact": "Owning it takes the heat out of the moment, and asking gives Inés a real say. Cousins usually work harder on something they helped shape. The play might even get better.",
     "next": "Use one of her ideas right away, so she sees you meant it.",
     "close": "Good leaders ask as much as they tell."
    }
   ],
   "levels": {
    "upper": {
     "text": "You wrote a short play for your grandparents’ anniversary. You’re directing your cousins. You told Inés where to stand five times. She drops her script. “You’re so bossy. I quit.” Everyone looks at you. Your face burns.",
     "ask": "Your grandparents come soon. What do you do?",
     "talk": "When does helping a group turn into bossing it? What do you like in a leader?",
     "choices": {
      "myway": {
       "label": "Say, “It’s my play, so we do it my way.”",
       "impact": "You worked hard, so you want it to go well. But orders make people want to quit. Inés might leave for real, and then there’s no play.",
       "next": "Try again: “Sorry I was bossy. What would make it fun for you?”",
       "close": "Being in charge isn’t the same as getting your way."
      },
      "whatever": {
       "label": "Say, “Fine, do whatever you want,” and stop directing",
       "impact": "Backing off shows you heard her. But now nobody is leading, and the play may fall apart. Inés wanted a say, not no plan.",
       "next": "Step back in: “Let’s each pick one thing to change. Then we’ll try it.”",
       "close": "Being less bossy doesn’t mean giving up."
      },
      "askher": {
       "label": "Say, “You’re right, I was bossy. What would you change?”",
       "impact": "Saying sorry calms things down. Asking gives Inés a real say. People work harder on a plan they helped make.",
       "next": "Use one of her ideas right away, so she knows you meant it.",
       "close": "Good leaders ask as much as they tell."
      }
     }
    },
    "early": {
     "title": "The cousins’ show",
     "text": "You are making a show for Grandma and Grandpa. You keep telling your cousin Inés what to do. She says, “You’re bossy. I quit!”",
     "ask": "Inés wants to quit. What do you do?",
     "talk": "What makes a good leader in a game?",
     "choices": {
      "myway": {
       "label": "Say, “It’s my show. Do it my way.”",
       "impact": "You want the show to be good. But Inés feels bossed. She may leave.",
       "next": "Say, “Sorry. What do you want to do?”",
       "close": "Leaders don’t always get their way."
      },
      "whatever": {
       "label": "Say, “Fine, do what you want,” and stop",
       "impact": "You listened to her. That is good. But now no one leads. The show gets messy.",
       "next": "Say, “Let’s each pick one idea.”",
       "close": "You can lead and still listen."
      },
      "askher": {
       "label": "Say, “Sorry I was bossy. What’s your idea?”",
       "impact": "Inés feels heard. She wants to stay. The show gets her ideas too.",
       "next": "Use her idea right away.",
       "close": "Good leaders ask and listen."
      }
     }
    }
   }
  },
  {
   "id": "speakup-tent",
   "title": "Lost after the second pole",
   "place": "Campsite · outdoor club trip",
   "text": "Ms. Begay shows the outdoor club how to put up the tents, fast, because it’s getting dark. “Any questions?” Nobody moves. You lost track after the second pole. Tobias, your tent partner, nods like it all made sense, and your neck gets hot.",
   "ask": "Ms. Begay is about to hand out the tents. What do you do?",
   "alt": "Outside at dusk, a club leader smiles and explains with one hand out while a kid with twists and glasses stands by, and you rub the back of your neck.",
   "talk": "What stops you from asking a question in a group? Has your question ever helped someone else too?",
   "adult": "leader",
   "scene": {
    "bg": "dusk",
    "me": [
     "confused",
     "neck"
    ],
    "them": [
     [
      "leader",
      "smile",
      "half"
     ],
     [
      "k11",
      "neutral",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "nod",
     "kind": "risky",
     "act": "giveIn",
     "label": "Nod along and figure you and Tobias will work it out",
     "impact": "Nobody else asked, so staying quiet feels normal. But if Tobias is lost too, you’ll both be guessing in the dark. A tent that sags at bedtime is a lot harder to fix than one question now.",
     "next": "Go ask before it gets darker: “Ms. Begay, could you show us the pole part one more time?”",
     "close": "A quick question now saves a long mess later."
    },
    {
     "id": "raise",
     "kind": "strong",
     "act": "calm",
     "to": "adult",
     "label": "Raise your hand and say, “Can you show the part after the second pole again?”",
     "impact": "Ms. Begay can only fix what she knows is unclear. Asking takes a few seconds, and it’s likely you’re not the only one who got lost. Other kids often feel relieved when someone else asks first.",
     "next": "Watch closely this time, then say the steps out loud to Tobias as you set up.",
     "close": "Your question is probably someone else’s too."
    },
    {
     "id": "whisper",
     "kind": "mixed",
     "act": "ask",
     "to": 1,
     "label": "Wait, then quietly ask Tobias, “Did you get the pole part?”",
     "impact": "Asking someone is a smart move. But if Tobias doesn’t know either, you’re both still stuck, and Ms. Begay may be busy with other tents by then. Asking the person who knows saves time.",
     "next": "If he isn’t sure, go together: “We both got lost after the second pole. Can you help us?”",
     "close": "Ask the person who knows the answer."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Begay shows your club how to put up a tent. It’s getting dark, so she goes fast. “Any questions?” Nobody moves. You got lost after the second pole. Your partner Tobias nods like he gets it.",
     "ask": "Ms. Begay is handing out the tents. What do you do?",
     "talk": "What makes it hard to ask a question in a group? Has asking ever helped someone else?",
     "choices": {
      "nod": {
       "label": "Nod along and hope you and Tobias figure it out",
       "impact": "Nobody else asked, so staying quiet feels normal. But if Tobias is lost too, you’ll both be guessing in the dark. Fixing a droopy tent is harder than asking.",
       "next": "Go ask now: “Ms. Begay, can you show us the pole part again?”",
       "close": "A quick question now saves a big mess later."
      },
      "raise": {
       "label": "Raise your hand and ask, “Can you show the part after the second pole again?”",
       "impact": "Ms. Begay can only help if she knows you’re lost. Other kids are probably lost too. Your question helps them as well.",
       "next": "Watch closely. Then say the steps out loud to Tobias as you build.",
       "close": "Your question is probably someone else’s too."
      },
      "whisper": {
       "label": "Wait, then whisper to Tobias, “Did you get the pole part?”",
       "impact": "Asking someone is smart. But if Tobias doesn’t know either, you’re both stuck. And Ms. Begay may be busy by then.",
       "next": "If he isn’t sure, go together: “We both got lost. Can you help us?”",
       "close": "Ask the person who knows the answer."
      }
     }
    },
    "early": {
     "title": "Show us again?",
     "place": "Park · family camp night",
     "text": "Ms. Begay shows how to set up a tent. She goes very fast. She asks, “Any questions?” You did not get it. Your friend Tobias nods.",
     "ask": "Ms. Begay is waiting. What do you do?",
     "talk": "When do you ask for help? Who do you ask?",
     "choices": {
      "nod": {
       "label": "Nod and hope you figure it out",
       "impact": "No one else asked, so you stay quiet. But you still don’t know how. Your tent might fall down.",
       "next": "Ask now. Say, “Can you show me again?”",
       "close": "It is okay to ask again."
      },
      "raise": {
       "label": "Raise your hand. Say, “Show us again, please?”",
       "impact": "Now Ms. Begay knows. She shows it slowly. Other kids learn too.",
       "next": "Watch close. Then try it with Tobias.",
       "close": "Asking helps you learn."
      },
      "whisper": {
       "label": "Ask Tobias, “Did you get it?”",
       "impact": "Asking is good. But Tobias may not know either. Then you are both stuck.",
       "next": "Go together and ask Ms. Begay.",
       "close": "Ask the one who knows."
      }
     }
    }
   }
  },
  {
   "id": "speakup-rep",
   "title": "Speaking for your class",
   "place": "Classroom · student council meeting",
   "text": "You’re your class’s student council rep. Your class voted for a lunchtime game cart, but you wanted a reading nook, and it lost by three votes. Now Mrs. Oyelaran turns to you. “What did your class choose?” Your reading nook notes are in your hand.",
   "ask": "Mrs. Oyelaran is waiting. What do you say?",
   "alt": "In a classroom, a teacher listens with one hand out while you hold a paper with your notes on it.",
   "talk": "When have you spoken for a group? How do you share their choice when it isn’t yours?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "nervous",
     "hold",
     "paper"
    ],
    "them": [
     [
      "teacher",
      "curious",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "fair",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “My class chose a lunchtime game cart. It won by three votes.”",
     "impact": "Speaking for a group means passing on what they chose, even when you hoped for something else. Your class trusted you with their voice, and you kept that trust. You can still bring up the reading nook another time, as your own idea.",
     "next": "Report back to your class: “I shared the game cart. The council votes on it next week.”",
     "close": "A good rep carries the group’s voice, not just their own."
    },
    {
     "id": "both",
     "kind": "mixed",
     "act": "calm",
     "label": "Mention the game cart quickly, then spend most of your time on the reading nook",
     "impact": "You did tell the truth about the vote, which matters. But spending more time on your own idea can make the council think the class is split. Your classmates might feel their choice didn’t get a fair hearing.",
     "next": "Give the class’s choice your full pitch first. If you mention yours, say clearly, “This one is just my idea.”",
     "close": "Fair means giving their idea your best words too."
    },
    {
     "id": "swap",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “My class wants a reading nook,” since it almost won",
     "impact": "You care about the reading nook, and it was close, so it’s easy to tell yourself it’s fine. But it isn’t what your class chose. If they find out, they may not trust you to speak for them again.",
     "next": "Fix it before the meeting ends: “Sorry, I got that wrong. My class actually chose the game cart.”",
     "close": "Leading means speaking for others, not over them."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re your class’s student council rep. Your class voted for a recess game cart. You wanted a reading nook, but it lost by three votes. Now Mrs. Oyelaran asks you, “What did your class choose?”",
     "ask": "Mrs. Oyelaran is waiting. What do you say?",
     "talk": "Have you ever spoken for a group? How do you share their choice when it isn’t yours?",
     "choices": {
      "fair": {
       "label": "Say, “My class chose a recess game cart. It won by three votes.”",
       "impact": "Your class trusted you to share their choice. You did, even though you wanted something else. You can share your own idea another time.",
       "next": "Tell your class, “I shared the game cart. The council votes next week.”",
       "close": "A good rep shares the group’s choice, not just their own."
      },
      "both": {
       "label": "Say the game cart fast, then talk a lot about the reading nook",
       "impact": "You told the truth about the vote. That matters. But talking more about your idea makes it sound like the class can’t decide.",
       "next": "Give the game cart your best words first. Then say, “The reading nook is just my idea.”",
       "close": "Fair means giving their idea your best words too."
      },
      "swap": {
       "label": "Say, “My class wants a reading nook,” since it almost won",
       "impact": "You really like the reading nook, and it was close. But it isn’t what your class chose. If they find out, they may not trust you again.",
       "next": "Fix it now: “Sorry, I said that wrong. My class chose the game cart.”",
       "close": "Leaders speak for others, not over them."
      }
     }
    },
    "early": {
     "title": "The class vote",
     "place": "Classroom · class meeting",
     "text": "You are the class helper today. The class voted for a game box. You wanted a book corner. Mrs. Oyelaran missed the vote. She asks, “What did the class pick?”",
     "ask": "What do you tell her?",
     "talk": "How do you feel when your choice does not win?",
     "choices": {
      "fair": {
       "label": "Say, “The class picked the game box.”",
       "impact": "That is what the class chose. You told it true. Your class can count on you.",
       "next": "Tell the class, “I told her about the game box.”",
       "close": "Share what the group picked."
      },
      "both": {
       "label": "Say, “Game box. But a book corner is better!”",
       "impact": "You told the truth. That is good. But you made the class choice sound worse.",
       "next": "Just say the game box. Share your idea another day.",
       "close": "Give the group’s idea your best words."
      },
      "swap": {
       "label": "Say, “The class picked the book corner.”",
       "impact": "You really want the book corner. But that is not true. Your class may feel sad and mad.",
       "next": "Say, “Oops, I said it wrong. They picked the game box.”",
       "close": "Speak for the group, not just for you."
      }
     }
    }
   }
  },
  {
   "id": "speakup-speech",
   "title": "Practice speech at Zainab’s",
   "place": "Zainab’s bedroom · Thursday evening",
   "text": "Zainab practices her class president speech for you. It’s funny and smart until one line: “Unlike Leo, I’ll actually remember the meetings.” Leo is running too, and he does forget things a lot. Zainab grins at you. “Good, right?” Your smile freezes.",
   "ask": "Zainab wants to know what you think. What do you say?",
   "alt": "In a bedroom at night, a friend with long dark hair holds up her speech pages and smiles while you rest your chin in your hand.",
   "talk": "Has a friend ever asked what you really think? How do you tell the truth and stay kind?",
   "scene": {
    "bg": "room",
    "me": [
     "uneasy",
     "chin"
    ],
    "them": [
     [
      "k10",
      "happy",
      "hold",
      "papers"
     ]
    ]
   },
   "choices": [
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Ha, Leo is not going to like that line”",
     "impact": "She’s your friend, the line is a little funny, and you don’t want to spoil her excitement. But that joke could hurt Leo in front of the whole class, and some kids might like Zainab less for it. Friends can help each other avoid that.",
     "next": "Before you leave, say, “Actually, I keep thinking about the Leo line. It might come off mean.”",
     "close": "Laughing along is easy. A real friend says the hard part."
    },
    {
     "id": "mean",
     "kind": "mixed",
     "act": "calm",
     "label": "Say, “That’s mean,” and leave it there",
     "impact": "You were honest, and you stood up for Leo, which matters. But two flat words can sting, and Zainab may get defensive instead of thinking it over. She also doesn’t hear what’s great about her speech.",
     "next": "Add the rest: “The speech is really good. You don’t need the Leo part. Your ideas are enough.”",
     "close": "The truth lands better with kindness around it."
    },
    {
     "id": "kind",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “It’s really good. But the Leo line might hurt him, and you don’t need it.”",
     "impact": "You told her what works and what doesn’t, in that order. Zainab can hear it as help from a friend, not a put-down. And Leo never has to sit through a joke about himself.",
     "next": "Offer to help: “Want to swap it for a line about what you’ll do as president?”",
     "close": "Good friends tell the truth, kindly."
    }
   ],
   "levels": {
    "upper": {
     "text": "Zainab is running for class president. She practices her speech for you. It’s funny until one line: “Unlike Leo, I’ll actually remember the meetings.” Leo is running too. Zainab grins. “Good, right?”",
     "ask": "Zainab wants to know what you think. What do you say?",
     "talk": "Has a friend asked what you really think? How can you tell the truth and stay kind?",
     "choices": {
      "laugh": {
       "label": "Laugh and say, “Ha, Leo won’t like that line”",
       "impact": "She’s your friend, and you don’t want to spoil her fun. But the joke could hurt Leo in front of the class. Some kids might like Zainab less for it.",
       "next": "Say, “Actually, I keep thinking about the Leo line. It might sound mean.”",
       "close": "A real friend says the hard part."
      },
      "mean": {
       "label": "Say, “That’s mean,” and stop there",
       "impact": "You were honest, and you stood up for Leo. But two short words can sting. Zainab might get upset instead of thinking about it.",
       "next": "Add, “The speech is great. You don’t need the Leo part.”",
       "close": "The truth lands better with kind words around it."
      },
      "kind": {
       "label": "Say, “It’s really good. But the Leo line might hurt him. You don’t need it.”",
       "impact": "You told her what works and what doesn’t. Zainab hears it as help, not a put-down. And Leo doesn’t get teased.",
       "next": "Offer to help: “Want to swap it for a line about your plans?”",
       "close": "Good friends tell the truth kindly."
      }
     }
    },
    "early": {
     "title": "Zainab’s speech",
     "place": "Zainab’s room · after school",
     "text": "Zainab wants to be class helper. She practices her speech for you. She says, “Pick me. Leo always forgets stuff.” Then she asks, “Good, right?”",
     "ask": "What do you tell Zainab?",
     "talk": "How can you tell a friend the truth kindly?",
     "choices": {
      "laugh": {
       "label": "Laugh and say, “That’s funny!”",
       "impact": "You don’t want to make her sad. But Leo could feel sad when he hears it.",
       "next": "Say, “Wait. That part might hurt Leo.”",
       "close": "Friends tell each other the truth."
      },
      "mean": {
       "label": "Say, “That’s mean,” and stop",
       "impact": "You stood up for Leo. That is good. But Zainab feels sad and mad now.",
       "next": "Add, “The rest is really good!”",
       "close": "Say the true part kindly."
      },
      "kind": {
       "label": "Say, “It’s good. But the Leo part is not kind.”",
       "impact": "Zainab hears what is good. She hears what to fix. Leo won’t feel hurt.",
       "next": "Help her think of a new line.",
       "close": "Good friends tell the truth kindly."
      }
     }
    }
   }
  },
  {
   "id": "speakup-fort",
   "title": "In charge for twenty minutes",
   "place": "Living room · Saturday morning",
   "text": "Dad is on a work call, so you’re in charge of your little brother Kofi and his friend Mila. Dad said, “No cushions on the floor.” Now they’re yanking cushions off the couch for a fort. Kofi giggles. “You’re not the boss.” Your jaw tightens.",
   "ask": "Dad’s door is closed. What do you do?",
   "alt": "In a living room, a little kid with a bob laughs and reaches for the couch while a friend with two buns waves, and you stand with your hands on your hips.",
   "talk": "When have you been in charge of younger kids? What made them want to listen?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "hip"
    ],
    "them": [
     [
      "k3",
      "laugh",
      "reach"
     ],
     [
      "k8",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "fixit",
     "kind": "mixed",
     "act": "help",
     "label": "Put every cushion back yourself each time they pull one off",
     "impact": "You’re keeping Dad’s rule, and you aren’t yelling, which is good. But Kofi and Mila think it’s a game now, so they keep pulling. You end up doing all the work while nobody has fun, including you.",
     "next": "Stop chasing cushions and give them something else to build with: “Let’s use blankets instead.”",
     "close": "Leading is more than cleaning up after everyone."
    },
    {
     "id": "blankets",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Dad said no cushions. But blankets and chairs make an even better fort. Want help?”",
     "impact": "You kept Dad’s rule without a fight, and you gave them something fun along with the no. Little kids usually listen better when there’s something to do instead. You’re leading by building with them, not by bossing.",
     "next": "Let them choose where the fort goes, and put the cushions back together before Dad’s call ends.",
     "close": "A good leader gives people a yes along with the no."
    },
    {
     "id": "bang",
     "kind": "risky",
     "act": "yell",
     "label": "Shout, “Stop it or I’m getting Dad!” and knock hard on his door",
     "impact": "You’re trying to keep Dad’s rule, and it’s frustrating when little kids won’t listen. But shouting can turn it into more of a game, and pulling Dad off his work call may upset him. He trusted you with the small stuff.",
     "next": "Take a breath and try, “Hey, fort builders! New plan. Blankets and chairs.”",
     "close": "Being in charge works better calm than loud."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dad is on a work call, so you’re in charge of your little brother Kofi and his friend Mila. Dad said, “No cushions on the floor.” Now they’re pulling cushions off the couch for a fort. Kofi giggles. “You’re not the boss.”",
     "ask": "Dad’s door is closed. What do you do?",
     "talk": "When have you been in charge of younger kids? What helped them listen?",
     "choices": {
      "fixit": {
       "label": "Put every cushion back yourself each time they pull one off",
       "impact": "You’re keeping Dad’s rule without yelling. That’s good. But Kofi and Mila think it’s a game now. You do all the work, and nobody has fun.",
       "next": "Give them something else to build with: “Let’s use blankets instead.”",
       "close": "Leading is more than cleaning up after everyone."
      },
      "blankets": {
       "label": "Say, “No cushions. But blankets and chairs make a better fort. Want help?”",
       "impact": "You kept Dad’s rule without a fight. You gave them a fun idea too. Little kids listen better when there’s something to do instead.",
       "next": "Let them pick where the fort goes. Put the cushions back before Dad is done.",
       "close": "Give people a yes along with the no."
      },
      "bang": {
       "label": "Shout, “Stop or I’m getting Dad!” and knock hard on his door",
       "impact": "It’s frustrating when little kids won’t listen. But shouting can turn it into a game. And Dad has to stop his work call.",
       "next": "Take a breath and say, “Hey, fort builders! New plan. Blankets!”",
       "close": "Calm works better than loud."
      }
     }
    },
    "early": {
     "title": "The pillow fort",
     "text": "Dad is on a call. You watch your little brother Kofi and his friend Mila. Dad said no couch pillows on the floor. Now they pull the pillows off.",
     "ask": "Kofi says, “You’re not the boss.” What do you do?",
     "talk": "When do you help with younger kids?",
     "choices": {
      "fixit": {
       "label": "Put the pillows back again and again",
       "impact": "You keep the rule. That is good. But they keep pulling. You get tired and mad.",
       "next": "Say, “Let’s use blankets instead.”",
       "close": "You don’t have to do it all."
      },
      "blankets": {
       "label": "Say, “No pillows. Let’s use blankets!”",
       "impact": "You keep Dad’s rule. You give them a fun idea. Now they want to build with you.",
       "next": "Build the fort with them. Let them help choose.",
       "close": "Give a fun yes with the no."
      },
      "bang": {
       "label": "Yell, “Stop! I’m getting Dad!”",
       "impact": "You want them to stop. But yelling makes it loud. Dad has to stop his call.",
       "next": "Take a breath. Say, “New plan! Blanket fort!”",
       "close": "Calm voices help more."
      }
     }
    }
   }
  }
 ]
});
