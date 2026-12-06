/* ChoiceLabs — Hard times and hope (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js hope */
CRData.pack({
 "topic": "hope",
 "scenarios": [
  {
   "id": "hope-camp",
   "title": "No camp this year",
   "place": "Kitchen table · after dinner",
   "verse": {
    "ref": "John 16:33",
    "usfm": "JHN.16.33"
   },
   "text": "Dad has been between jobs since March. After dinner, Mom sits down across from you and says softly, “We can’t do camp this summer. I’m so sorry.” You have counted down to camp all year. Your throat gets tight.",
   "ask": "Mom is watching your face. What do you do?",
   "alt": "At a kitchen table, your mom leans toward you with a caring look and one hand out while you hug your arms.",
   "talk": "When did something you counted on fall through? What helped you say how sad you were, to a person or to God?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "sad",
     "hug"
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
     "id": "unfair",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “That’s so unfair. Everyone else gets to go,” and head for your room",
     "impact": "Of course this feels unfair. You waited all year. But Mom already feels bad about it, and words like these can sound like blame for something nobody chose. Then you are both hurting in separate rooms.",
     "next": "Go back and say, “I’m sorry I snapped. I’m not mad at you. I’m just really sad about camp.” Then let her sit with you.",
     "close": "Sad and mad are both allowed. Blame doesn’t have to come with them."
    },
    {
     "id": "sad",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I’m really sad about camp. I know it’s not your fault,” and let Mom hug you",
     "impact": "Saying the true thing lets Mom comfort you, and it tells her she isn’t being blamed. Camp is still off, and that still hurts. But now the two of you are sad about it together, which is lighter than being sad alone.",
     "next": "Later, tell God about it in plain words, the sad part too. Then ask Mom, “Could we plan one small thing to look forward to this summer?”",
     "close": "Jesus said trouble would come. You don’t have to pretend it hasn’t."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "lie",
     "label": "Shrug and say, “It’s fine. Camp is kind of boring anyway”",
     "impact": "You’re trying to protect Mom, and that is kind. But she may guess it isn’t true, or she may believe it and never know how much you’re hurting. The sadness doesn’t leave. It just goes quiet inside you.",
     "next": "Tell her the rest: “Actually, I’m really sad. I said that so you wouldn’t feel bad.” She would rather know.",
     "close": "You don’t have to be okay to be loved."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dad has been looking for a new job since March. After dinner, Mom sits down with you. She says softly, “We can’t do camp this summer. I’m so sorry.” You waited all year for camp. Your throat feels tight.",
     "ask": "Mom is looking at you. What do you do?",
     "talk": "When did a plan you were excited about get canceled? Who did you tell how sad you were?",
     "choices": {
      "unfair": {
       "label": "Say, “That’s not fair. Everyone else gets to go,” and go to your room",
       "impact": "Of course it feels unfair. You waited all year. But Mom already feels bad, and this can sound like you blame her. Now you are both sad in different rooms.",
       "next": "Go back and say, “I’m sorry I snapped. I’m not mad at you. I’m just really sad about camp.”",
       "close": "You can be sad and mad without blaming anyone."
      },
      "sad": {
       "label": "Say, “I’m really sad about camp. I know it’s not your fault”",
       "impact": "Telling the truth lets Mom comfort you. It also tells her you don’t blame her. Camp is still off, and that still hurts. But now you are sad together.",
       "next": "Later, tell God about it, the sad part too. Then ask Mom to plan one small fun thing for summer.",
       "close": "Jesus said hard times would come. You don’t have to hide them."
      },
      "fine": {
       "label": "Shrug and say, “It’s fine. Camp is boring anyway”",
       "impact": "You want to protect Mom, and that is kind. But she may never know how much you hurt. The sad feeling does not leave. It just hides inside you.",
       "next": "Tell her the rest: “I’m really sad. I said that so you wouldn’t feel bad.”",
       "close": "You don’t have to be okay to be loved."
      }
     }
    },
    "early": {
     "text": "Dad is looking for a new job. Mom sits down with you. She says, “We can’t do camp this summer. I’m so sorry.” You love camp. Your eyes sting.",
     "ask": "Mom is looking at you. What do you do?",
     "talk": "When did a fun plan get canceled? Who did you tell?",
     "choices": {
      "unfair": {
       "label": "Say, “That’s not fair!” and run to your room",
       "impact": "It does feel unfair. You love camp. But Mom is sad too. Now you are both sad alone.",
       "next": "Go back to Mom. Say, “I’m not mad at you. I’m sad.”",
       "close": "You can be sad and still be kind."
      },
      "sad": {
       "label": "Say, “I’m so sad about camp,” and hug Mom",
       "impact": "You tell Mom the truth. Mom hugs you. Camp is still off, and that hurts. But you are sad together.",
       "next": "Tell God you are sad too. Ask Mom, “Can we plan one fun day?”",
       "close": "You can tell Mom and God you are sad."
      },
      "fine": {
       "label": "Say, “It’s fine. Camp is boring”",
       "impact": "You want Mom to feel better. That is kind. But Mom does not know you are sad. The sad stays inside.",
       "next": "Tell Mom, “I am sad about camp.” She wants to know.",
       "close": "You don’t have to hide sad feelings."
      }
     }
    },
    "high": {
     "title": "No band trip this year",
     "text": "Dad has been between jobs since March. After dinner, Mom sits down across from you and says quietly, “We can’t cover the band trip this spring. I’m so sorry.” You have counted down to it since freshman year, and most of your friends have already paid their deposits. Your throat tightens.",
     "ask": "Mom is watching your face. What do you do?",
     "talk": "When has something you were counting on fallen through for reasons nobody chose? Who got to hear how disappointed you really were?",
     "choices": {
      "unfair": {
       "label": "Say, “This is so unfair. Everyone else is going,” and leave the table",
       "impact": "It is unfair, in the sense that nobody did anything to deserve it. But Mom has probably dreaded this conversation for days, and “everyone else is going” lands as blame for something she didn’t choose. You both end up hurting in separate rooms.",
       "next": "Go back and say, “I’m sorry. I’m not angry at you. I’m just gutted about the trip.” Then stay long enough for her to answer.",
       "close": "Disappointment is allowed. It doesn’t need someone to blame."
      },
      "sad": {
       "label": "Say, “I’m really disappointed. I know it’s not your fault,” and stay at the table",
       "impact": "Saying both halves is honest and generous at once. Mom doesn’t have to guess how you’re taking it, and she hears that you aren’t holding it against her or Dad. The trip is still off and it still stings, but you’re carrying that together now.",
       "next": "Tell God about it in plain words tonight, the resentful part included. In a few days, ask Mom what the two of you could still plan for spring.",
       "close": "Jesus said trouble would come. You don’t have to pretend it hasn’t."
      },
      "fine": {
       "label": "Shrug and say, “It’s fine. The trip sounded overrated anyway”",
       "impact": "You’re trying to spare Mom, and that instinct is kind. But she likely knows what the trip meant to you, so the shrug may worry her more. Or she believes it and never learns what this cost you. Either way the disappointment just goes underground.",
       "next": "Give her the rest: “That wasn’t true. I’m really disappointed, and I didn’t want you to feel worse.” She would rather know.",
       "close": "You don’t have to be okay to be loved."
      }
     }
    },
    "adult": {
     "title": "No help with the house",
     "place": "Mom’s kitchen · Sunday afternoon",
     "text": "For two years you have saved for a first house, and Mom and Dad offered to help with the down payment. Then Dad was laid off in March. Over coffee, Mom says quietly, “We can’t help with the house after all. I’m so sorry.” Your throat tightens.",
     "ask": "Mom is watching your face. What do you do?",
     "talk": "When has something you were counting on fallen through for reasons nobody chose? Who heard how disappointed you really were?",
     "choices": {
      "unfair": {
       "label": "Say, “You promised. We planned everything around that money,” and get up to leave",
       "impact": "The disappointment is real, and you did plan around their offer. But Mom has likely dreaded this conversation for weeks, and “you promised” lands as blame for a layoff nobody chose. You leave with the house on hold and a hurt between you besides.",
       "next": "Go back and say, “I’m sorry. I’m not angry at you and Dad. I’m just very disappointed about the house.” Then ask how they are doing.",
       "close": "Disappointment is allowed. It doesn’t need someone to blame."
      },
      "sad": {
       "label": "Say, “I’m really disappointed. I know it’s not your fault,” and stay for the coffee",
       "impact": "Saying both halves is honest and generous at once. Mom doesn’t have to guess how you’re taking it, and she hears that you don’t hold it against her or Dad. The house is still on hold and that still stings, but now you are carrying it together.",
       "next": "Tell God about it plainly tonight, the resentful part included. Then ask Mom how she and Dad are holding up, and what would help them.",
       "close": "Jesus said trouble would come. You don’t have to pretend it hasn’t."
      },
      "fine": {
       "label": "Wave it off and say, “It’s fine. We weren’t that set on buying anyway”",
       "impact": "You’re trying to spare Mom, and that instinct is kind. But she knows what the house meant to you, so the shrug may worry her more. Or she believes it and never learns what this cost you. Either way the disappointment simply goes underground.",
       "next": "Give her the rest: “That wasn’t true. I’m very disappointed, and I didn’t want you to feel worse.” She would rather know.",
       "close": "You don’t have to be okay to be loved."
      }
     }
    }
   }
  },
  {
   "id": "hope-sixweeks",
   "title": "Six more weeks",
   "place": "Living room · after the doctor’s visit",
   "verse": {
    "ref": "Romans 12:12",
    "usfm": "ROM.12.12"
   },
   "text": "The cast is finally off, but Dr. Nwosu says your arm needs six more weeks of exercises before you can play. Basketball tryouts are in four. Dad sets a timer: “Ten minutes.” The stretches ache, and your arm feels as weak as it did yesterday.",
   "ask": "The timer is running. What do you do?",
   "alt": "In a living room, your dad stands with a caring look and one hand out while you hold your arms close, looking down.",
   "talk": "What have you had to wait a long time for? What helped you keep going when you couldn’t see any change yet?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "down",
     "hug"
    ],
    "them": [
     [
      "dad",
      "caring",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "today",
     "kind": "strong",
     "act": "tell",
     "label": "Do today’s ten minutes and tell Dad, “This is so slow. I’m so sad about missing tryouts”",
     "impact": "Ten minutes is small, but it is the part of healing you can actually do today. Telling Dad how slow it feels means you aren’t gritting your teeth alone. Being patient doesn’t mean liking it. It means doing today’s piece.",
     "next": "Make a chart and check off each day. Tonight you might pray, “God, this is taking forever. Help me do tomorrow’s ten minutes.”",
     "close": "Hope often looks like one small thing done again today."
    },
    {
     "id": "skip",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “These aren’t even working,” and go watch videos in your room",
     "impact": "When you can’t see any change, quitting makes sense to a tired brain. But slow healing still counts as healing, and it usually happens where you can’t see it yet. Skipped days could make six weeks stretch longer.",
     "next": "Tell Dad the real problem: “I can’t tell if it’s helping.” Ask him to help you measure one thing each week, like how far your arm bends.",
     "close": "Not seeing change yet doesn’t mean nothing is changing."
    },
    {
     "id": "wish",
     "kind": "mixed",
     "act": "pray",
     "label": "Skip today’s set, and pray tonight that God will have your arm ready by tryouts",
     "impact": "You can ask God for anything, and he cares about your arm and your tryouts. But praying isn’t a trade for the work the doctor gave you. The exercises may be part of how help comes, and skipping them could slow things down.",
     "next": "Do both. Pray, “God, I want this so much. Help me keep going.” Then do today’s ten minutes, even if tryouts still come too soon.",
     "close": "Prayer and small daily steps make good partners."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your cast is finally off. But the doctor says your arm needs six more weeks of exercises before you can play. Basketball tryouts are in four weeks. Dad sets a timer for ten minutes. The stretches ache, and your arm still feels weak.",
     "ask": "The timer is running. What do you do?",
     "talk": "What have you had to wait a long time for? What helped you keep going?",
     "choices": {
      "today": {
       "label": "Do today’s ten minutes and tell Dad, “This is so slow. I really want to play”",
       "impact": "Ten minutes is small, but it is the part of healing you can do today. Telling Dad how slow it feels means you are not doing this alone. Being patient does not mean liking it.",
       "next": "Make a chart and check off each day. Tonight you could pray, “God, this is so slow. Help me do tomorrow’s ten minutes.”",
       "close": "Hope can look like one small thing done again today."
      },
      "skip": {
       "label": "Say, “These aren’t even working,” and go watch videos",
       "impact": "When you can’t see any change, quitting makes sense. But slow healing is still healing. It often happens where you can’t see it yet. Skipping days could make the wait longer.",
       "next": "Tell Dad the real problem: “I can’t tell if it’s helping.” Ask him to help you measure how far your arm bends each week.",
       "close": "Not seeing change yet does not mean nothing is changing."
      },
      "wish": {
       "label": "Skip today, and pray tonight that God will fix your arm by tryouts",
       "impact": "You can ask God for anything, and he cares about your arm. But praying is not a trade for the work the doctor gave you. The exercises may be part of how help comes.",
       "next": "Do both. Pray, “God, I want this so much. Help me keep going.” Then do today’s ten minutes.",
       "close": "Prayer and small daily steps go well together."
      }
     }
    },
    "early": {
     "text": "Your cast is off. But your arm is still weak. You need arm stretches every day for six weeks. Dad says, “Time for your stretches.” They feel slow and boring.",
     "ask": "Dad is waiting. What do you do?",
     "talk": "What is hard to wait for? What helps you keep going?",
     "choices": {
      "today": {
       "label": "Do your stretches and tell Dad, “This is so slow”",
       "impact": "You do today’s part. That helps your arm heal. You tell Dad it is hard. Now you are not alone.",
       "next": "Make a chart. Put a star on it each day.",
       "close": "One small step each day is hope."
      },
      "skip": {
       "label": "Say, “These don’t work,” and go play",
       "impact": "You can’t see your arm get better. That is hard. But it is healing slowly. Skipping can make the wait longer.",
       "next": "Tell Dad, “I can’t tell if it helps.” Ask him to show you.",
       "close": "Slow healing is still healing."
      },
      "wish": {
       "label": "Skip them and ask God to fix your arm",
       "impact": "You can ask God for anything. He cares about your arm. But your arm still needs the stretches.",
       "next": "Do both. Pray, “God, help me.” Then do your stretches.",
       "close": "You can pray and do your part."
      }
     }
    },
    "high": {
     "text": "The cast came off today, but Dr. Nwosu says your arm needs six more weeks of physical therapy before you’re cleared to play. Varsity tryouts are in four, and this is your junior year. Dad sets a timer on the counter: “Ten minutes.” The stretches ache, and your arm feels no stronger than last week.",
     "ask": "The timer is running. What do you do?",
     "talk": "What have you had to wait for much longer than you wanted? What kept you going when you couldn’t see any progress yet?",
     "choices": {
      "today": {
       "label": "Do today’s ten minutes and tell Dad, “This is so slow. Missing tryouts is the worst part”",
       "impact": "Ten minutes is unimpressive, but it is the one piece of recovery that is actually in your hands today. Telling Dad how slow it feels means you aren’t gritting your teeth alone. Patience isn’t pretending to like this. It’s doing today’s part while it still hurts.",
       "next": "Track it somewhere you’ll see, one check mark a day. Tonight you might pray, “God, this is taking forever. Help me do tomorrow’s ten minutes.”",
       "close": "Hope often looks like one small thing done again today."
      },
      "skip": {
       "label": "Say, “These aren’t doing anything,” and head to your room to watch videos",
       "impact": "When you can’t see progress, quitting feels logical, and missing tryouts makes the whole thing seem pointless. But slow healing is still healing, and most of it happens where you can’t see it. Skipped days could turn six weeks into more.",
       "next": "Tell Dad the real problem: “I can’t tell if this is working.” Ask the therapist for one thing to measure weekly, like range of motion.",
       "close": "Not seeing change yet doesn’t mean nothing is changing."
      },
      "wish": {
       "label": "Skip today’s set, and pray tonight that God will have your arm ready by tryouts",
       "impact": "You can ask God for anything, and he cares about your arm and your junior season. But prayer isn’t a substitute for the work in front of you. The therapy may be part of how help comes, and skipping it could slow the very thing you’re praying for.",
       "next": "Do both. Pray honestly, “God, I want this so much. Help me keep going.” Then do the ten minutes, even if tryouts still come too soon.",
       "close": "Prayer and small daily steps make good partners."
      }
     }
    },
    "adult": {
     "text": "The cast came off today, but the doctor says your arm needs six more weeks of therapy before you can drive or lift your toddler. Dad, who has been staying with you to help, sets a timer on the counter: “Ten minutes.” The stretches ache, and your arm feels no stronger than last week.",
     "ask": "The timer is running. What do you do?",
     "talk": "What have you had to wait for far longer than you wanted? What kept you going when you could not yet see any progress?",
     "choices": {
      "today": {
       "label": "Do today’s ten minutes and tell Dad, “This is so slow. I’m tired of needing all this help”",
       "impact": "Ten minutes is unimpressive, but it is the one piece of recovery that is in your hands today. Telling Dad how slow it feels means you aren’t gritting your teeth alone, and it lets him be more than a driver. Patience isn’t liking this. It is doing today’s part.",
       "next": "Track it somewhere visible, one check mark a day. Tonight you might pray, “God, this is taking so long. Help me do tomorrow’s ten minutes.”",
       "close": "Hope often looks like one small thing done again today."
      },
      "skip": {
       "label": "Say, “These aren’t doing anything,” and go sit down with your phone instead",
       "impact": "When you can’t see progress, quitting feels reasonable, especially when you are tired of being helped. But slow healing is still healing, and most of it happens where you can’t see it. Skipped days could turn six weeks into more.",
       "next": "Tell Dad the real problem: “I can’t tell if this is working.” At your next visit, ask the therapist for one thing to measure each week.",
       "close": "Not seeing change yet doesn’t mean nothing is changing."
      },
      "wish": {
       "label": "Skip today’s set, and pray tonight that God will just heal it faster",
       "impact": "You can ask God for anything, and he cares about your arm and the child you can’t pick up yet. But prayer isn’t a substitute for the work in front of you. The therapy may be part of how help comes, and skipping it could slow the very thing you’re asking for.",
       "next": "Do both. Pray honestly, “God, I am so tired of this. Help me keep going.” Then do the ten minutes, even on the days it feels pointless.",
       "close": "Prayer and small daily steps make good partners."
      }
     }
    }
   }
  },
  {
   "id": "hope-boxes",
   "title": "Will we like it there?",
   "place": "Your room · packing night",
   "verse": {
    "ref": "Deuteronomy 31:8",
    "usfm": "DEU.31.8"
   },
   "text": "Mom’s new job means your family moves in two weeks, to a city you’ve seen once. You’re taping a box shut when your little sister Lucía appears in the doorway, holding her stuffed rabbit. “Will we like it there?” she asks. Your own chest has ached all day.",
   "ask": "Lucía is waiting for your answer. What do you do?",
   "alt": "In a bedroom in the evening, a younger girl with two buns stands with a worried look, hugging her arms, while you rub the back of your neck.",
   "talk": "What can you honestly say to someone when you don’t know how things will turn out? What has helped you in a big change?",
   "scene": {
    "bg": "room",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k8",
      "worried",
      "hug"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "great",
     "kind": "mixed",
     "act": "kind",
     "label": "Put on a big smile and say, “It’ll be great. You’re going to love it”",
     "impact": "You want her to stop worrying, and that is loving. But you can’t know she’ll love it, and she can probably tell you’re sad too. If the first weeks are hard, she might feel that something is wrong with her.",
     "next": "Add what is true: “I hope we’ll like it. Some parts might be hard at first. I’ll be right there with you.”",
     "close": "A true “I don’t know” comforts more than a promise you can’t keep."
    },
    {
     "id": "stop",
     "kind": "risky",
     "act": "ignore",
     "label": "Say, “I don’t know. Stop asking me,” and keep taping boxes",
     "impact": "You’re worn out and sad yourself, so one more question feels like too much. But Lucía came to you because you’re the one she trusts. A brush-off could teach her to keep her worries to herself, and you both end up lonelier.",
     "next": "Find her and say, “Sorry. I’m sad about moving too, and it made me grumpy. Want to sit with me for a minute?”",
     "close": "Two sad people in one room can still help each other."
    },
    {
     "id": "true",
     "kind": "strong",
     "act": "help",
     "label": "Say, “I don’t know yet. I’m sad too. But we’ll be there together, and God will too”",
     "impact": "You told her the truth without scaring her. She learns that being sad about moving is normal, and that she won’t face the new place alone. You didn’t promise it will be easy. You promised what you can keep.",
     "next": "Ask Lucía to pick one thing she wants to find first in the new city, like a park. Pick one too. Tell Mom tonight that you’re both feeling sad.",
     "close": "God goes ahead of you to the new place, and he doesn’t leave."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your family is moving in two weeks because of Mom’s new job. You are taping a box shut in your room. Your little sister Lucía stands in the doorway with her stuffed rabbit. “Will we like it there?” she asks. Your own chest has hurt all day.",
     "ask": "Lucía is waiting for your answer. What do you do?",
     "talk": "What can you say when you don’t know how things will turn out? What has helped you in a big change?",
     "choices": {
      "great": {
       "label": "Smile big and say, “It’ll be great. You’re going to love it”",
       "impact": "You want her to stop worrying, and that is loving. But you can’t know she will love it. If the first weeks are hard, she might think something is wrong with her.",
       "next": "Add what is true: “I hope we’ll like it. Some parts might be hard at first. I’ll be right there with you.”",
       "close": "A true “I don’t know” helps more than a promise you can’t keep."
      },
      "stop": {
       "label": "Say, “I don’t know. Stop asking me,” and keep taping boxes",
       "impact": "You are tired and sad too, so one more question feels like too much. But Lucía came to you because she trusts you. Now she might keep her worries to herself.",
       "next": "Find her and say, “Sorry. I’m sad about moving too, and it made me grumpy. Want to sit with me?”",
       "close": "Two sad people can still help each other."
      },
      "true": {
       "label": "Say, “I don’t know yet. I’m sad too. But we’ll be there together”",
       "impact": "You told her the truth without scaring her. She learns that feeling sad about moving is normal. You did not promise it will be easy. You promised what you can keep.",
       "next": "Ask Lucía to pick one thing to find first in the new city, like a park. Tell Mom tonight that you both feel sad.",
       "close": "God goes ahead of you to the new place, and he stays."
      }
     }
    },
    "early": {
     "text": "Your family is moving soon. You are putting toys in a box. Your little sister Lucía holds her stuffed rabbit. She asks, “Will we like it there?” You feel sad too.",
     "ask": "Lucía is waiting. What do you do?",
     "talk": "What helps when a big change is coming? Who do you tell?",
     "choices": {
      "great": {
       "label": "Say, “It will be great! You’ll love it”",
       "impact": "You want Lucía to feel better. That is kind. But you don’t know yet. Some days may be hard.",
       "next": "Say, “I hope we like it. I will be with you.”",
       "close": "True words help the most."
      },
      "stop": {
       "label": "Say, “I don’t know. Stop asking me”",
       "impact": "You are sad and tired too. But Lucía came to you for help. Now she feels alone.",
       "next": "Say, “Sorry. I am sad too. Come sit with me.”",
       "close": "Two sad kids can help each other."
      },
      "true": {
       "label": "Say, “I don’t know. I’m sad too. We’ll be together”",
       "impact": "You tell Lucía the truth. She knows sad is okay. She knows you will be with her.",
       "next": "Pick one thing to find there, like a park. Tell Mom you feel sad.",
       "close": "God goes with you to the new place."
      }
     }
    },
    "high": {
     "text": "Mom’s new job means your family moves in two weeks, right before your senior year, to a city you’ve seen once. You’re taping a box shut when your little sister Lucía appears in the doorway, holding her stuffed rabbit. “Will we like it there?” she asks. Your own chest has ached all day.",
     "ask": "Lucía is waiting for your answer. What do you do?",
     "talk": "What can you honestly offer someone when you don’t know how things will turn out? What has steadied you in a change you didn’t choose?",
     "choices": {
      "great": {
       "label": "Put on a big smile and say, “It’ll be great. You’re going to love it”",
       "impact": "You want her to stop worrying, and that is love. But you can’t know she’ll love it, and she can probably tell you aren’t convinced yourself. If her first weeks are rough, she may decide something is wrong with her, since it was supposed to be great.",
       "next": "Add what’s true: “I hope we’ll like it. Some of it might be hard at first. Whatever it’s like, I’ll be right there with you.”",
       "close": "A true “I don’t know” comforts more than a promise you can’t keep."
      },
      "stop": {
       "label": "Say, “I don’t know. Stop asking me,” and go back to taping boxes",
       "impact": "You’re losing the senior year you had pictured, so one more question feels like too much. But Lucía came to you because you’re the one she trusts. A brush-off could teach her to keep her worries to herself, and it leaves both of you lonelier.",
       "next": "Find her and say, “Sorry. I’m sad about moving too, and I took it out on you. Want to sit with me for a minute?”",
       "close": "Two sad people in one room can still help each other."
      },
      "true": {
       "label": "Say, “I don’t know yet. I’m sad too. But we’ll be there together, and God will too”",
       "impact": "You told her the truth without frightening her. She learns that being sad about a move is normal and that she won’t face the new place alone. You didn’t promise it will be easy. You promised what you can actually keep.",
       "next": "Ask Lucía to pick one thing to find first in the new city, like a park, and pick one yourself. Tell Mom tonight that you’re both feeling it.",
       "close": "God goes ahead of you to the new place, and he doesn’t leave."
      }
     }
    },
    "adult": {
     "place": "Lucía’s room · packing night",
     "text": "Your new job means the family moves in two weeks, to a city you have visited once. You’re taping a box shut when your daughter Lucía appears in the doorway, holding her stuffed rabbit. “Will we like it there?” she asks. Your own chest has ached all day, and you are the one who chose this.",
     "ask": "Lucía is waiting for your answer. What do you do?",
     "talk": "What can you honestly offer someone when you don’t know how things will turn out? What has steadied you in a big change?",
     "choices": {
      "great": {
       "label": "Put on a big smile and say, “It’ll be great. You’re going to love it”",
       "impact": "You want her to stop worrying, and that is love. But you can’t know she’ll love it, and children often sense when a parent is unsure. If her first weeks are rough, she may decide something is wrong with her, since it was supposed to be great.",
       "next": "Add what’s true: “I hope we’ll like it. Some of it might be hard at first. Whatever it’s like, I’ll be right there with you.”",
       "close": "A true “I don’t know” comforts more than a promise you can’t keep."
      },
      "stop": {
       "label": "Say, “I don’t know, sweetheart. Not now,” and go back to taping boxes",
       "impact": "You’re carrying the whole move, and one more question you can’t answer feels like too much. But Lucía came to you because you are her safe place. A brush-off could teach her to keep her worries to herself, right when she most needs to voice them.",
       "next": "Find her and say, “I’m sorry. I’m sad about leaving too, and it made me short with you. Come sit with me for a minute.”",
       "close": "Two sad people in one room can still help each other."
      },
      "true": {
       "label": "Say, “I don’t know yet. I’m sad too. But we’ll be there together, and God will too”",
       "impact": "You told her the truth without frightening her. She learns that sadness about a move is normal, even for a parent, and that she won’t face the new place alone. You didn’t promise it will be easy. You promised what you can actually keep.",
       "next": "Ask Lucía to pick one thing to find first in the new city, like a park, and pick one yourself. Pray with her tonight, sad parts included.",
       "close": "God goes ahead of you to the new place, and he doesn’t leave."
      }
     }
    }
   }
  },
  {
   "id": "hope-grandma",
   "title": "Grandma’s quiet room",
   "place": "Grandma’s house · Sunday visit",
   "verse": {
    "ref": "Isaiah 46:4",
    "usfm": "ISA.46.4"
   },
   "text": "Grandma has been sick for weeks, and she rests most of the day now. Mom opens the bedroom door and whispers, “Go on in. She’d love to see you.” Grandma looks smaller in the big chair, with a blanket over her knees. You can’t think of one thing to say.",
   "ask": "Grandma looks up and smiles. What do you do?",
   "alt": "In a quiet room at home, your grandma smiles with her hands together while your mom stands close with a caring look and you stand tense.",
   "talk": "Who do you know who is sick or having a hard time? What is one small way to be with them when you don’t know what to say?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "grandma",
      "smile",
      "together"
     ],
     [
      "mom",
      "caring",
      "down"
     ]
    ],
    "extra": "light"
   },
   "choices": [
    {
     "id": "busy",
     "kind": "mixed",
     "act": "help",
     "label": "Go in and keep busy: fill her water glass, fix her blanket, straighten her table",
     "impact": "Helping is a real way to show love, and Grandma will notice. But staying busy can also be a way to dodge the hard part, which is sitting still with someone you’re worried about. She may want your company more than a tidy table.",
     "next": "After the water glass, pull a chair close and say, “I didn’t know what to say, Grandma. I’m just glad to see you.”",
     "close": "Sometimes the help a person wants most is you, sitting down."
    },
    {
     "id": "sit",
     "kind": "strong",
     "act": "kind",
     "label": "Sit beside her and say, “I don’t know what to say, Grandma. I’m glad I’m here”",
     "impact": "You don’t need the right words. Saying you don’t know what to say is honest, and it lets Grandma take the lead. She might want to hear about your week, or just hold your hand. Showing up is the gift.",
     "next": "Tell her one small thing from your week, or ask for a story from when she was your age. On the way home, tell Mom how the visit felt.",
     "close": "God says he carries his people even when their hair is gray."
    },
    {
     "id": "hall",
     "kind": "risky",
     "act": "hide",
     "to": "solo",
     "label": "Whisper, “I’ll go in later,” and wait in the hallway with your phone",
     "impact": "Seeing someone you love look weak is hard, and wanting to step back is normal. But “later” can slide by until the visit is over. Grandma may wonder why you stayed away, and you could go home wishing you had gone in.",
     "next": "Ask Mom to walk in with you. You can start small: “Hi, Grandma. I missed you.” Even five minutes counts.",
     "close": "It’s okay to feel unsure. You can go in anyway, with help."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma has been sick for weeks. She rests most of the day now. Mom opens the bedroom door and whispers, “Go on in. She’d love to see you.” Grandma looks small in her big chair. You can’t think of one thing to say.",
     "ask": "Grandma looks up and smiles. What do you do?",
     "talk": "Who do you know who is sick or having a hard time? How could you be with them?",
     "choices": {
      "busy": {
       "label": "Go in and keep busy. Fill her water glass and fix her blanket",
       "impact": "Helping is a real way to show love. But staying busy can also be a way to skip the hard part. Grandma may want you beside her more than a neat table.",
       "next": "After the water, pull a chair close. Say, “I didn’t know what to say, Grandma. I’m glad to see you.”",
       "close": "Sometimes the best help is you, sitting down."
      },
      "sit": {
       "label": "Sit by her and say, “I don’t know what to say. I’m glad I’m here”",
       "impact": "You don’t need the right words. Saying so is honest, and it lets Grandma lead. She may want to hear about your week or just hold your hand.",
       "next": "Tell her one thing from your week, or ask for a story from when she was little. Tell Mom later how it felt.",
       "close": "God carries his people, even when their hair is gray."
      },
      "hall": {
       "label": "Whisper, “I’ll go in later,” and wait in the hallway",
       "impact": "Seeing someone you love look weak is hard. Wanting to step back is normal. But “later” can slip away until the visit is over. Then you may wish you had gone in.",
       "next": "Ask Mom to walk in with you. Start small: “Hi, Grandma. I missed you.” Even five minutes counts.",
       "close": "You can feel unsure and still go in, with help."
      }
     }
    },
    "early": {
     "text": "Grandma is sick. She rests in her big chair. Mom opens the door and says, “Go in. She wants to see you.” You don’t know what to say.",
     "ask": "Grandma smiles at you. What do you do?",
     "talk": "Who do you know who is sick? How can you show love?",
     "choices": {
      "busy": {
       "label": "Go in and fix her blanket and her water",
       "impact": "Helping shows love. Grandma likes it. But she wants to be with you most.",
       "next": "Sit by Grandma. Say, “I’m glad to see you.”",
       "close": "Sitting close is a way to help."
      },
      "sit": {
       "label": "Sit by her and say, “I’m glad I’m here”",
       "impact": "You don’t need big words. You sit close. Grandma feels loved.",
       "next": "Tell Grandma one thing about your day.",
       "close": "God is with Grandma. You can be too."
      },
      "hall": {
       "label": "Say, “I’ll go later,” and stay in the hall",
       "impact": "It is hard to see Grandma sick. That is okay. But the visit may end soon. Then you may wish you went in.",
       "next": "Ask Mom to go in with you. Say, “Hi, Grandma.”",
       "close": "You can go in with help."
      }
     }
    },
    "high": {
     "text": "Grandma has been sick for weeks, and she sleeps most of the day now. Mom opens the bedroom door and whispers, “Go on in. She’d love to see you.” Grandma looks smaller in the big chair, a blanket over her knees. You drove here straight from practice, and you can’t think of one thing to say.",
     "ask": "Grandma looks up and smiles. What do you do?",
     "talk": "Who in your life is sick or worn down right now? What is one small way to be with them when you have no idea what to say?",
     "choices": {
      "busy": {
       "label": "Go in and keep busy: refill her water, fix her blanket, straighten her table",
       "impact": "Helping is a real way to love someone, and Grandma will notice. But staying busy can also be a way around the hard part, which is sitting still with someone you’re worried about. She may want your company more than a tidy table.",
       "next": "After the water glass, pull a chair close and say, “I didn’t know what to say, Grandma. I’m just glad to see you.”",
       "close": "Sometimes the help a person wants most is you, sitting down."
      },
      "sit": {
       "label": "Sit beside her and say, “I don’t know what to say, Grandma. I’m glad I’m here”",
       "impact": "You don’t need the right words, and pretending to have them would ring false anyway. Admitting you’re at a loss is honest, and it lets Grandma take the lead. She might want to hear about your week, or just hold your hand. Showing up is the gift.",
       "next": "Tell her one ordinary thing from your week, or ask for a story from when she was your age. On the way out, tell Mom how the visit felt.",
       "close": "God says he carries his people even when their hair is gray."
      },
      "hall": {
       "label": "Whisper, “I’ll go in later,” and wait in the hallway with your phone",
       "impact": "Seeing someone you love look frail is hard, and wanting to step back is a normal reaction. But “later” tends to slide until the visit is over. Grandma may wonder why you stayed away, and you could drive home wishing you had gone in.",
       "next": "Ask Mom to walk in with you. Start small: “Hi, Grandma. I missed you.” Five minutes beside her counts for more than you might think.",
       "close": "It’s okay to feel unsure. You can go in anyway, with help."
      }
     }
    },
    "adult": {
     "text": "Your grandmother has been sick for weeks, and she sleeps most of the day now. Mom opens the bedroom door and whispers, “Go on in. She’d love to see you.” Grandma looks smaller in the big chair, a blanket over her knees. You took the afternoon off to come, and you can’t think of one thing to say.",
     "ask": "Grandma looks up and smiles. What do you do?",
     "talk": "Who in your life is sick or worn down right now? What is one small way to be with them when you have no idea what to say?",
     "choices": {
      "busy": {
       "label": "Go in and keep busy: refill her water, sort her mail, straighten her table",
       "impact": "Helping is a real way to love someone, and Grandma will notice. But staying busy can also be a way around the hard part, which is sitting still with someone you’re worried about. She may want your company more than a tidy table.",
       "next": "After the water glass, pull a chair close and say, “I didn’t know what to say, Grandma. I’m just glad to see you.”",
       "close": "Sometimes the help a person wants most is you, sitting down."
      },
      "sit": {
       "label": "Sit beside her and say, “I don’t know what to say, Grandma. I’m glad I’m here”",
       "impact": "You don’t need the right words, and pretending to have them would ring false anyway. Admitting you’re at a loss is honest, and it lets Grandma take the lead. She might want news of your week, or just to hold your hand. Showing up is the gift.",
       "next": "Tell her one ordinary thing from your week, or ask for a story you have never heard. Afterward, ask Mom how she is holding up too.",
       "close": "God says he carries his people even when their hair is gray."
      },
      "hall": {
       "label": "Whisper, “I’ll go in later,” and answer work messages in the hallway",
       "impact": "Seeing someone you love look frail is hard, and wanting to step back is a normal reaction. But “later” tends to slide until the visit is over. Grandma may wonder why you stayed away, and you could drive home wishing you had gone in.",
       "next": "Put the phone away and ask Mom to walk in with you. Start small: “Hi, Grandma. I missed you.” Five minutes beside her counts.",
       "close": "It’s okay to feel unsure. You can go in anyway, with help."
      }
     }
    }
   }
  },
  {
   "id": "hope-newlunch",
   "title": "Three weeks in",
   "place": "Cafeteria · third week at a new school",
   "verse": {
    "ref": "Psalm 139:9–10",
    "usfm": "PSA.139.9-10"
   },
   "text": "Your family moved three weeks ago. You miss your old street, your old team and the way everyone knew your name. At lunch, a boy named Kwame sets his tray down across from you. “So, do you like it here yet?” he asks. A lump rises in your throat.",
   "ask": "Kwame is waiting. What do you do?",
   "alt": "In a cafeteria, a boy with a short fade sits across the table with a curious look and one hand out while you rub the back of your neck.",
   "talk": "When have you missed a place or people a lot? What helped a new place start to feel a little more like yours?",
   "scene": {
    "bg": "cafe",
    "me": [
     "down",
     "neck"
    ],
    "them": [
     [
      "k5",
      "curious",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "some",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Some days. I really miss my old friends. What’s good around here?”",
     "impact": "That answer is true, and it isn’t rude about his school. Most people understand missing friends, so it gives Kwame something real to respond to. Asking him a question back opens a door, even on a homesick day.",
     "next": "Try one thing Kwame suggests this week. Tonight, tell God or your parents what you miss most. Missing home and making a friend can happen together.",
     "close": "God’s hand reaches every place you could ever move to."
    },
    {
     "id": "love",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Smile and say, “Yeah, it’s great. I love it,” then ask about his weekend",
     "impact": "You were friendly, and Kwame will probably enjoy talking with you. But “I love it” covers up the homesick part, so nobody here gets to know the real you yet. Pretending all day is tiring, and the lump is still there.",
     "next": "Next time, let a little truth in: “Mostly good. I do miss my old friends, though.” People often like you more for it.",
     "close": "You can be friendly and honest in the same sentence."
    },
    {
     "id": "worse",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “Not really. My old school was way better than this one”",
     "impact": "It may be exactly how you feel today, and missing home is nothing to be ashamed of. But Kwame hears that his school, and maybe he, isn’t good enough. He might not try again, and that makes the new place even lonelier.",
     "next": "You could say, “Sorry, that came out wrong. I just miss home a lot. What do you like here?” It gives him a way back in.",
     "close": "Missing your old home doesn’t have to shut the door on a new one."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your family moved three weeks ago. You miss your old street, your old team and your old friends. At lunch, a boy named Kwame sits down across from you. “So, do you like it here yet?” he asks. A lump comes up in your throat.",
     "ask": "Kwame is waiting. What do you do?",
     "talk": "When have you missed a place or people a lot? What helped a new place feel more like yours?",
     "choices": {
      "some": {
       "label": "Say, “Some days. I miss my old friends. What’s good around here?”",
       "impact": "That answer is true, and it is not rude about his school. Most kids understand missing friends. Asking Kwame a question opens a door, even on a homesick day.",
       "next": "Try one thing Kwame tells you about this week. Tonight, tell God or your parents what you miss most.",
       "close": "God’s hand reaches every place you could ever move to."
      },
      "love": {
       "label": "Smile and say, “Yeah, it’s great. I love it”",
       "impact": "You were friendly, and Kwame will likely enjoy talking with you. But “I love it” hides the homesick part. Nobody here gets to know the real you yet.",
       "next": "Next time, let a little truth in: “Mostly good. I do miss my old friends, though.”",
       "close": "You can be friendly and honest at the same time."
      },
      "worse": {
       "label": "Say, “Not really. My old school was way better”",
       "impact": "That may be just how you feel today, and missing home is okay. But Kwame hears that his school is not good enough. He might not try again, and that feels even lonelier.",
       "next": "You could say, “Sorry, that came out wrong. I just miss home a lot. What do you like here?”",
       "close": "Missing your old home does not have to shut out a new one."
      }
     }
    },
    "early": {
     "text": "You moved to a new town. You miss your old friends. At lunch, a boy named Kwame sits by you. He asks, “Do you like it here?” Your throat feels tight.",
     "ask": "Kwame is waiting. What do you say?",
     "talk": "Who or what do you miss? What helps a new place feel good?",
     "choices": {
      "some": {
       "label": "Say, “A little. I miss my friends. What’s fun here?”",
       "impact": "You tell the truth. You are kind about his school. Now Kwame can tell you fun things.",
       "next": "Try one fun thing Kwame tells you. Tell God what you miss.",
       "close": "God is with you in every place."
      },
      "love": {
       "label": "Smile and say, “Yes! I love it”",
       "impact": "You are friendly. That is good. But Kwame does not know you feel sad.",
       "next": "Next time say, “It’s okay. I miss my old friends.”",
       "close": "You can be kind and tell the truth."
      },
      "worse": {
       "label": "Say, “No. My old school was better”",
       "impact": "You miss home. That is okay. But Kwame may feel hurt. He may not ask again.",
       "next": "Say, “Sorry. I just miss home. What do you like here?”",
       "close": "You can miss home and make a friend."
      }
     }
    },
    "high": {
     "text": "Your family moved three weeks ago, in the middle of junior year. You miss your old street, your old team and being somewhere everyone already knew you. At lunch, Kwame from chemistry sets his tray down across from you. “So, do you like it here yet?” he asks. A lump rises in your throat.",
     "ask": "Kwame is waiting. What do you do?",
     "talk": "When have you missed a place or people badly? What helped somewhere new begin to feel even a little like yours?",
     "choices": {
      "some": {
       "label": "Say, “Some days. I really miss my old friends. What’s actually good around here?”",
       "impact": "That answer is true without being rude about his school. Nearly everyone understands missing friends, so it gives Kwame something real to respond to. Asking a question back opens a door, even on a day when you’d rather be anywhere else.",
       "next": "Take Kwame up on one thing he suggests this week. Tonight, tell God or your parents what you miss most. Missing home and making a friend can overlap.",
       "close": "God’s hand reaches every place you could ever move to."
      },
      "love": {
       "label": "Smile and say, “Yeah, it’s great. I love it,” then ask about his weekend",
       "impact": "You were friendly, and Kwame will probably enjoy the conversation. But “I love it” covers the homesick part, so nobody here gets to meet the real you yet. Performing fine all day is tiring, and the lump in your throat is still there.",
       "next": "Next time, let a little truth in: “Mostly good. I do miss my old friends, though.” People tend to trust you more for it.",
       "close": "You can be friendly and honest in the same sentence."
      },
      "worse": {
       "label": "Say, “Not really. My old school was way better than this one”",
       "impact": "It may be exactly how you feel today, and missing home is nothing to be ashamed of. But Kwame hears that his school, and maybe he, doesn’t measure up. He might not try again, which makes the new place lonelier than it already is.",
       "next": "You could say, “Sorry, that came out wrong. I just miss home a lot. What do you like here?” It gives him a way back in.",
       "close": "Missing your old home doesn’t have to shut the door on a new one."
      }
     }
    },
    "adult": {
     "place": "Lunch room · third week in a new city",
     "text": "You moved three weeks ago for work. You miss your old street, your old church and living somewhere people already knew you. At lunch, a coworker named Kwame sets his tray down across from you. “So, do you like it here yet?” he asks. A lump rises in your throat, which surprises you.",
     "ask": "Kwame is waiting. What do you do?",
     "talk": "When have you missed a place or people badly? What helped somewhere new begin to feel even a little like yours?",
     "choices": {
      "some": {
       "label": "Say, “Some days. I really miss my friends back home. What’s good around here?”",
       "impact": "That answer is true without being rude about his city. Nearly everyone understands missing friends, so it gives Kwame something real to respond to. Asking a question back opens a door, even on a day when you’d rather be anywhere else.",
       "next": "Take Kwame up on one suggestion this week. Tonight, tell God or someone back home what you miss most. Missing home and putting down roots can overlap.",
       "close": "God’s hand reaches every place you could ever move to."
      },
      "love": {
       "label": "Smile and say, “Yes, it’s great. I love it,” then ask about his weekend",
       "impact": "You were friendly, and Kwame will probably enjoy the conversation. But “I love it” covers the homesick part, so nobody here gets to meet the real you yet. Performing fine all day is tiring, and the evenings are still long.",
       "next": "Next time, let a little truth in: “Mostly good. I do miss my friends back home, though.” People tend to trust you more for it.",
       "close": "You can be friendly and honest in the same sentence."
      },
      "worse": {
       "label": "Say, “Not really. Honestly, where I lived before was much better”",
       "impact": "It may be exactly how you feel today, and missing home is nothing to be ashamed of. But Kwame hears that his city, and maybe his welcome, doesn’t measure up. He might not ask again, which makes the new place lonelier than it already is.",
       "next": "You could say, “Sorry, that came out wrong. I just miss home a lot. What do you like about living here?” It gives him a way back in.",
       "close": "Missing your old home doesn’t have to shut the door on a new one."
      }
     }
    }
   }
  },
  {
   "id": "hope-lake",
   "title": "Bags already packed",
   "place": "Your room · the night the trip was canceled",
   "verse": {
    "ref": "Psalm 62:8",
    "usfm": "PSA.62.8"
   },
   "text": "Every August your family drives to Grandpa’s cabin on the lake. Your bag was already packed. Then Grandpa got sick again and has to stay near his doctor, so the trip is off. Now you lie in bed, mad about the lake, then guilty for caring about a trip at all.",
   "ask": "It’s late and you can’t sleep. What do you do?",
   "alt": "In a bedroom at night, you sit alone holding your head, with soft light coming down from above.",
   "talk": "Have you ever felt two things at once, like sad for someone and disappointed for yourself? What would you want to tell God about it?",
   "scene": {
    "bg": "room",
    "me": [
     "overwhelmed",
     "headHold"
    ],
    "them": [],
    "extra": "light"
   },
   "choices": [
    {
     "id": "blanket",
     "kind": "risky",
     "act": "hide",
     "label": "Decide you’re too mixed up to talk to anyone, even God, and pull the blanket over your head",
     "impact": "When feelings tangle up like this, hiding from all of them is tempting. But feelings you bury tend to grow louder at night. The anger, the guilt and the worry about Grandpa keep circling, and you face all three alone.",
     "next": "Start with one sentence, out loud or in your head: “God, I’m a mess tonight.” Tomorrow, tell Mom or Dad the same thing.",
     "close": "You don’t have to sort your feelings out before you bring them to God."
    },
    {
     "id": "should",
     "kind": "mixed",
     "act": "think",
     "label": "Tell yourself, “A trip doesn’t matter. Only Grandpa matters,” and try to stop feeling sad",
     "impact": "Caring about Grandpa more than a trip shows your heart is in a good place. But ordering yourself not to feel sad rarely works. The disappointment is real too, and scolding it away just adds guilt to an already heavy night.",
     "next": "Let both be true. You could pray, “God, please be with Grandpa. And I’m really sad about the lake.” Neither prayer cancels the other.",
     "close": "Loving Grandpa and missing the lake fit in the same heart."
    },
    {
     "id": "pour",
     "kind": "strong",
     "act": "pray",
     "label": "Tell God all of it: “I’m worried about Grandpa. I’m mad about the lake. I feel bad for being mad”",
     "impact": "God already knows what’s in your heart, so you’re not telling him anything he can’t handle. Saying it plainly loosens the knot. The trip is still off and Grandpa is still sick, but you’re no longer holding it all in by yourself.",
     "next": "In the morning, tell Mom or Dad what you told God. Then make Grandpa a card or call him. Ask if the family can do one lake thing at home.",
     "close": "God invites you to pour out your whole heart, not just the tidy parts."
    }
   ],
   "levels": {
    "upper": {
     "text": "Every August your family goes to Grandpa’s cabin on the lake. Your bag was already packed. Then Grandpa got sick again, so the trip is off. Now you are in bed. You feel mad about the lake. Then you feel bad for being mad.",
     "ask": "It is late and you can’t sleep. What do you do?",
     "talk": "Have you ever felt two things at once, like worried and mad? What would you tell God about it?",
     "choices": {
      "blanket": {
       "label": "Decide not to talk to anyone, even God, and pull the blanket over your head",
       "impact": "When feelings get tangled, hiding from them makes sense. But hidden feelings often get louder at night. The mad, the guilt and the worry keep going around, and you are alone with them.",
       "next": "Start with one sentence: “God, I’m a mess tonight.” Tomorrow, tell Mom or Dad the same thing.",
       "close": "You don’t have to sort out your feelings before you pray."
      },
      "should": {
       "label": "Tell yourself, “A trip doesn’t matter. Only Grandpa matters”",
       "impact": "Caring about Grandpa more than a trip shows a good heart. But telling yourself not to feel sad rarely works. The sad feeling is real too, and now guilt is piled on top.",
       "next": "Let both be true. Pray, “God, please be with Grandpa. And I’m really sad about the lake.”",
       "close": "You can love Grandpa and miss the lake too."
      },
      "pour": {
       "label": "Tell God all of it: “I’m worried about Grandpa. I’m mad about the lake”",
       "impact": "God already knows what is in your heart, and he can handle all of it. Saying it plainly loosens the knot. The trip is still off, but you are not holding it all alone.",
       "next": "In the morning, tell Mom or Dad what you told God. Then make Grandpa a card or call him.",
       "close": "God wants your whole heart, not just the neat parts."
      }
     }
    },
    "early": {
     "text": "Your family goes to Grandpa’s lake every summer. Your bag is packed. But Grandpa is sick, so the trip is off. In bed, you feel mad. Then you feel bad for being mad.",
     "ask": "You can’t sleep. What do you do?",
     "talk": "Do you ever feel mad and sad at once? Who can you tell?",
     "choices": {
      "blanket": {
       "label": "Hide under the blanket and tell no one",
       "impact": "Your feelings are all mixed up. Hiding feels safe. But the feelings stay, and you are alone.",
       "next": "Say, “God, I feel mixed up.” Tell Mom or Dad tomorrow.",
       "close": "You can pray with mixed-up feelings."
      },
      "should": {
       "label": "Tell yourself, “Stop being sad about a trip”",
       "impact": "You love Grandpa. That is good. But the sad feeling does not stop. Now you feel bad too.",
       "next": "Pray, “God, be with Grandpa. I am sad about the lake.”",
       "close": "You can love Grandpa and miss the lake."
      },
      "pour": {
       "label": "Tell God, “I’m worried. And I’m mad about the lake”",
       "impact": "God knows how you feel. You can tell him all of it. Now you are not alone with it.",
       "next": "Tell Mom or Dad in the morning. Make Grandpa a card.",
       "close": "You can tell God anything."
      }
     }
    },
    "high": {
     "text": "Every August your family drives to Grandpa’s cabin on the lake, and this was your last summer before graduation. Your bag was packed by the door. Then Grandpa got sick again and has to stay near his doctor, so the trip is off. You lie awake, angry about the lake, then guilty for caring about a trip at all.",
     "ask": "It’s past midnight and you can’t sleep. What do you do?",
     "talk": "Have you ever felt two things at once, like worry for someone and disappointment for yourself? What would it sound like to tell God both?",
     "choices": {
      "blanket": {
       "label": "Decide you’re too tangled up to talk to anyone, even God, and pull the blanket over your head",
       "impact": "When feelings knot up like this, shutting all of them out is tempting. But what you bury tends to get louder at night. The anger, the guilt and the worry about Grandpa keep circling, and you’re left to referee all three on your own.",
       "next": "Start with one sentence, out loud or in your head: “God, I’m a mess tonight.” Tomorrow, say the same thing to Mom or Dad.",
       "close": "You don’t have to sort your feelings out before you bring them to God."
      },
      "should": {
       "label": "Tell yourself, “A trip doesn’t matter. Only Grandpa matters,” and force the sadness down",
       "impact": "Caring about Grandpa more than a week at the lake shows your priorities are sound. But ordering yourself not to feel disappointed rarely works. The loss is real too, and lecturing it away only stacks guilt on top of an already heavy night.",
       "next": "Let both be true. You could pray, “God, please be with Grandpa. And I’m really sad about the lake.” Neither sentence cancels the other.",
       "close": "Loving Grandpa and missing the lake fit in the same heart."
      },
      "pour": {
       "label": "Tell God all of it: “I’m worried about Grandpa. I’m angry about the lake. I feel awful for that”",
       "impact": "God already knows what’s in you, so nothing you say will be more than he can handle. Putting it into plain words loosens the knot. The trip is still off and Grandpa is still sick, but you’re no longer holding all of it by yourself.",
       "next": "In the morning, tell Mom or Dad what you told God. Then call Grandpa or write to him. Ask whether the family can keep one lake tradition at home.",
       "close": "God invites you to pour out your whole heart, not just the tidy parts."
      }
     }
    },
    "adult": {
     "place": "Your room · the night the trip was canceled",
     "text": "For a year you saved vacation days for the family week at your dad’s cabin on the lake. The car was half packed. Then Dad got sick again and has to stay near his doctor, so the trip is off. Now you’re lying awake, angry about the lost week, then ashamed of caring about a vacation at all.",
     "ask": "It’s past midnight and you can’t sleep. What do you do?",
     "talk": "Have you ever felt two things at once, like worry for someone and disappointment for yourself? What would it sound like to tell God both?",
     "choices": {
      "blanket": {
       "label": "Decide you’re too tangled up to talk to anyone, even God, and pull the blanket over your head",
       "impact": "When feelings knot up like this, shutting all of them out is tempting. But what you bury tends to get louder at night. The anger, the shame and the worry about Dad keep circling, and you’re left to referee all three on your own.",
       "next": "Start with one sentence, out loud or in your head: “God, I’m a mess tonight.” Tomorrow, say the same thing to someone close to you.",
       "close": "You don’t have to sort your feelings out before you bring them to God."
      },
      "should": {
       "label": "Tell yourself, “A vacation doesn’t matter. Only Dad matters,” and force the sadness down",
       "impact": "Caring about your father more than a week at the lake shows your priorities are sound. But ordering yourself not to feel disappointed rarely works. The loss is real too, and lecturing it away only stacks guilt on top of an already heavy night.",
       "next": "Let both be true. You could pray, “God, please be with Dad. And I’m really sad about the lake.” Neither sentence cancels the other.",
       "close": "Loving Dad and missing the lake fit in the same heart."
      },
      "pour": {
       "label": "Tell God all of it: “I’m worried about Dad. I’m angry about the week. I feel awful for that”",
       "impact": "God already knows what’s in you, so nothing you say will be more than he can handle. Putting it into plain words loosens the knot. The trip is still off and Dad is still sick, but you’re no longer holding all of it by yourself.",
       "next": "In the morning, tell someone close to you what you told God. Then call Dad. Ask whether the family can keep one lake tradition at home.",
       "close": "God invites you to pour out your whole heart, not just the tidy parts."
      }
     }
    }
   }
  },
  {
   "id": "hope-saturdays",
   "title": "Three more Saturdays",
   "place": "Park swings · Saturday afternoon",
   "verse": {
    "ref": "Proverbs 17:17",
    "usfm": "PRO.17.17"
   },
   "text": "You and Hana have met at the park swings every Saturday since second grade. Today she drags her feet in the dirt and says, “We’re moving. Three more weeks.” Her voice cracks. Your stomach drops, and for a second you can’t hear anything else.",
   "ask": "Hana looks over at you. What do you do?",
   "alt": "In a park, a girl with long dark hair stands looking sad with her arms at her sides while you hug your arms, stunned.",
   "talk": "Has a friend of yours ever moved away, or have you? What made the time you had left good, and what helped afterward?",
   "scene": {
    "bg": "field",
    "me": [
     "shock",
     "hug"
    ],
    "them": [
     [
      "k10",
      "sad",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "distance",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Oh. Okay,” then start hanging out with other kids so it hurts less later",
     "impact": "Pulling back early is a way of protecting yourself, and lots of people do it. But it trades three good weeks for three lonely ones. Hana could feel she lost her friend before she even left, and the goodbye still hurts.",
     "next": "Go back to Hana and say, “I got quiet because I’m really sad you’re leaving. Can we make these weeks count?”",
     "close": "It hurts because the friendship is good. That’s worth staying close for."
    },
    {
     "id": "miss",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I’m going to miss you so much,” and plan what to do with your three Saturdays",
     "impact": "Saying it out loud tells Hana she matters, and it lets you both be sad without hiding it. Planning the Saturdays doesn’t fix the move. It makes sure the time you have left is spent together, not spent dreading.",
     "next": "Pick one way to keep in touch that you can really keep up, like a call every other Saturday. Ask God to be with Hana in her new town.",
     "close": "Real friends keep loving in the hard weeks too."
    },
    {
     "id": "nothing",
     "kind": "mixed",
     "act": "joke",
     "label": "Laugh it off: “No big deal. We’ll talk every single day and nothing will change”",
     "impact": "You’re trying to cheer her up, and wanting to stay close is good. But things will change, and you both know it. A promise this big is hard to keep, and skipping the sad part can leave Hana feeling alone with it.",
     "next": "Try the truer version: “It will be different, and that makes me really sad. But I’m not going to stop being your friend.”",
     "close": "You can be hopeful about a friendship and sad about a goodbye."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Hana have met at the park swings every Saturday since second grade. Today she drags her feet in the dirt. “We’re moving,” she says. “Three more weeks.” Her voice shakes. Your stomach drops.",
     "ask": "Hana looks over at you. What do you do?",
     "talk": "Has a friend of yours moved away, or have you? What made the time you had left good?",
     "choices": {
      "distance": {
       "label": "Say, “Oh. Okay,” and start playing with other kids so it hurts less",
       "impact": "Pulling back early is a way to protect yourself. But it trades three good weeks for three lonely ones. Hana may feel she lost you before she even left.",
       "next": "Go back to Hana and say, “I got quiet because I’m really sad you’re leaving. Can we make these weeks count?”",
       "close": "It hurts because the friendship is good."
      },
      "miss": {
       "label": "Say, “I’m going to miss you so much,” and plan your three Saturdays",
       "impact": "Saying it out loud tells Hana she matters. It lets you both be sad without hiding it. Planning does not fix the move. It helps you spend the time together.",
       "next": "Pick one way to keep in touch that you can really keep up. Ask God to be with Hana in her new town.",
       "close": "Real friends keep loving in the hard weeks too."
      },
      "nothing": {
       "label": "Laugh and say, “No big deal. We’ll talk every single day”",
       "impact": "You want to cheer her up, and wanting to stay close is good. But things will change, and you both know it. Skipping the sad part can leave Hana alone with it.",
       "next": "Try the truer words: “It will be different, and that makes me sad. But I’m still your friend.”",
       "close": "You can hope for a friendship and be sad about a goodbye."
      }
     }
    },
    "early": {
     "text": "You and Hana play on the swings every Saturday. Today Hana looks sad. She says, “We are moving away soon.” Your tummy drops.",
     "ask": "Hana looks at you. What do you do?",
     "talk": "Has a friend moved away? What helped you?",
     "choices": {
      "distance": {
       "label": "Say, “Okay,” and go play with other kids",
       "impact": "It hurts, so you step away. But Hana still wants her friend. Now you are both sad and alone.",
       "next": "Go back. Say, “I am sad you are moving.”",
       "close": "It hurts because Hana is a good friend."
      },
      "miss": {
       "label": "Say, “I will miss you,” and plan fun Saturdays",
       "impact": "You tell Hana the truth. She knows you care. You can be sad together and still play.",
       "next": "Pick a way to say hi after she moves. Pray for Hana.",
       "close": "Friends love each other in hard times too."
      },
      "nothing": {
       "label": "Laugh and say, “No big deal! We’ll talk every day”",
       "impact": "You want Hana to feel better. But things will change. Hana may still feel sad and alone.",
       "next": "Say, “It will be different. I’m still your friend.”",
       "close": "You can be sad and still be friends."
      }
     }
    },
    "high": {
     "place": "Park loop · Saturday morning",
     "text": "You and Hana have run the park loop together every Saturday since freshman year. Today she slows to a walk, stares at her shoes and says, “We’re moving. Three more weeks.” Her voice cracks. Your stomach drops, and for a second you can’t hear anything else.",
     "ask": "Hana looks over at you. What do you do?",
     "talk": "Has a close friend ever moved away, or have you been the one leaving? What made the remaining time good, and what helped afterward?",
     "choices": {
      "distance": {
       "label": "Say, “Oh. Okay,” then start making other weekend plans so it hurts less later",
       "impact": "Pulling back early is self-protection, and plenty of people do it without noticing. But it trades three good weeks for three lonely ones. Hana could feel she lost her friend before she even left, and the goodbye hurts just as much when it comes.",
       "next": "Go back to Hana and say, “I went quiet because I’m really sad you’re leaving. Can we make these weeks count?”",
       "close": "It hurts because the friendship is good. That’s worth staying close for."
      },
      "miss": {
       "label": "Say, “I’m going to miss you so much,” and plan what to do with your three Saturdays",
       "impact": "Saying it out loud tells Hana she matters, and it lets you both be sad without hiding it. Planning the Saturdays doesn’t fix the move. It makes sure the time you have left is spent together and not spent dreading the end of it.",
       "next": "Choose one way to stay in touch that you can honestly keep up, like a call every other Saturday. Ask God to go with Hana to her new town.",
       "close": "Real friends keep loving in the hard weeks too."
      },
      "nothing": {
       "label": "Laugh it off: “No big deal. We’ll talk every day and nothing will change”",
       "impact": "You’re trying to cheer her up, and wanting to stay close is good. But things will change, and you both know it. A promise that big is hard to keep, and skipping straight past the sad part can leave Hana feeling alone with it.",
       "next": "Try the truer version: “It’s going to be different, and that really hurts. But I’m not going to stop being your friend.”",
       "close": "You can be hopeful about a friendship and sad about a goodbye."
      }
     }
    },
    "adult": {
     "place": "Park loop · Saturday morning",
     "text": "You and Hana have walked the park loop every Saturday for six years, through job changes and new babies. Today she slows down, stares at her shoes and says, “We’re moving. Three more weeks.” Her voice cracks. Your stomach drops, and for a second you can’t hear anything else.",
     "ask": "Hana looks over at you. What do you do?",
     "talk": "Has a close friend ever moved away, or have you been the one leaving? What made the remaining time good, and what helped afterward?",
     "choices": {
      "distance": {
       "label": "Say, “Oh. Okay,” then start filling your Saturdays with other plans so it hurts less",
       "impact": "Pulling back early is self-protection, and plenty of people do it without noticing. But it trades three good weeks for three lonely ones. Hana could feel she lost her friend before she even left, and the goodbye hurts just as much when it comes.",
       "next": "Call Hana and say, “I went quiet because I’m really sad you’re leaving. Can we make these weeks count?”",
       "close": "It hurts because the friendship is good. That’s worth staying close for."
      },
      "miss": {
       "label": "Say, “I’m going to miss you so much,” and plan what to do with your three Saturdays",
       "impact": "Saying it out loud tells Hana she matters, and it lets you both be sad without hiding it. Planning the Saturdays doesn’t fix the move. It makes sure the time you have left is spent together and not spent dreading the end of it.",
       "next": "Choose one way to stay in touch that you can honestly keep up, like a call on the first Saturday of each month. Pray for her move, with her if she’d like.",
       "close": "Real friends keep loving in the hard weeks too."
      },
      "nothing": {
       "label": "Laugh it off: “No big deal. We’ll talk every day and nothing will change”",
       "impact": "You’re trying to cheer her up, and wanting to stay close is good. But things will change, and you both know it. A promise that big is hard to keep, and skipping straight past the sad part can leave Hana feeling alone with it.",
       "next": "Try the truer version: “It’s going to be different, and that really hurts. But I’m not going to stop being your friend.”",
       "close": "You can be hopeful about a friendship and sad about a goodbye."
      }
     }
    }
   }
  },
  {
   "id": "hope-overheard",
   "title": "Short again this month",
   "place": "Car · outside the grocery store",
   "verse": {
    "ref": "1 Peter 5:7",
    "usfm": "1PE.5.7"
   },
   "text": "You run back to the car with the bag and catch the end of Mom’s phone call: “I know. We’re short again this month.” She hangs up fast and smiles, but her eyes are red. The rent went up again in the spring. Your chest feels heavy as she starts the car.",
   "ask": "Mom pulls out of the parking lot. What do you do?",
   "alt": "In a car at evening, your mom holds her phone with a worried look while you sit close by, hugging your arms.",
   "talk": "What is a grown-up worry you have carried without telling anyone? Who could you ask about it, and what would you ask?",
   "adult": "mom",
   "scene": {
    "bg": "dusk",
    "me": [
     "worried",
     "hug"
    ],
    "them": [
     [
      "mom",
      "worried",
      "hold",
      "phone"
     ]
    ]
   },
   "choices": [
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Mom, I heard some of that. I’m kind of worried. Are we going to be okay?”",
     "impact": "Asking lets Mom tell you what’s true, which is usually less scary than what you’d imagine alone. She may not have every answer. But she can tell you what the grown-ups are doing, and that this is theirs to solve, not yours.",
     "next": "Ask, “Is there anything I can do?” and believe her answer. Tonight, hand the worry to God in your own words, as many times as it comes back.",
     "close": "God cares about you, so no worry is too big or too small to give him."
    },
    {
     "id": "fix",
     "kind": "mixed",
     "act": "hide",
     "label": "Say nothing, but slip your birthday money into Mom’s purse and stop asking for things",
     "impact": "This is generous, and it shows how much you love your family. But you’d be carrying a grown-up problem in secret. Mom doesn’t know you’re worried, and going without quietly can turn into a heavy weight for a kid.",
     "next": "Tell Mom what you did and why: “I heard you on the phone. I wanted to help.” Let her decide about the money, and let her answer your worry.",
     "close": "You can care about your family without carrying it all yourself."
    },
    {
     "id": "pretend",
     "kind": "risky",
     "act": "worry",
     "label": "Act like you heard nothing, and turn it over in your head all night",
     "impact": "Not wanting to upset Mom is thoughtful. But a worry kept in the dark usually grows. With only half a phone call to go on, your mind fills in the rest, and what it invents is often worse than the truth.",
     "next": "Tomorrow, find a quiet minute and say, “I heard part of your call yesterday, and I’ve been worried.” That one sentence is enough to start.",
     "close": "A worry shared with someone who loves you gets smaller."
    }
   ],
   "levels": {
    "upper": {
     "text": "You run back to the car with the bag. Mom is on the phone. You hear her say, “I know. We’re short again this month.” She hangs up fast and smiles, but her eyes are red. The rent went up again this spring. Your chest feels heavy.",
     "ask": "Mom starts the car. What do you do?",
     "talk": "Have you ever carried a grown-up worry by yourself? Who could you ask about it?",
     "choices": {
      "ask": {
       "label": "Say, “Mom, I heard some of that. I’m worried. Are we going to be okay?”",
       "impact": "Asking lets Mom tell you what is true. That is usually less scary than what you imagine alone. She can tell you what the grown-ups are doing about it.",
       "next": "Ask, “Is there anything I can do?” Tonight, give the worry to God in your own words.",
       "close": "God cares about you. No worry is too small to give him."
      },
      "fix": {
       "label": "Say nothing, but slip your birthday money into Mom’s purse",
       "impact": "This is generous, and it shows how much you love your family. But now you carry a grown-up problem in secret. Mom doesn’t know you are worried.",
       "next": "Tell Mom what you did and why: “I heard you on the phone. I wanted to help.” Let her decide about the money.",
       "close": "You can care about your family without carrying it all."
      },
      "pretend": {
       "label": "Act like you heard nothing, and think about it all night",
       "impact": "Not wanting to upset Mom is thoughtful. But a worry kept secret usually grows. You only heard part of a call, so your mind fills in the rest.",
       "next": "Tomorrow, say, “I heard part of your call yesterday, and I’ve been worried.” That is enough to start.",
       "close": "A worry gets smaller when you share it with someone who loves you."
      }
     }
    },
    "early": {
     "title": "Mom’s phone call",
     "text": "You get in the car. Mom is on the phone. She says, “We have to be careful with money this month.” Mom smiles at you. But her eyes are red. Your tummy feels heavy.",
     "ask": "Mom starts the car. What do you do?",
     "talk": "What worries you? Who can you ask about it?",
     "choices": {
      "ask": {
       "label": "Say, “Mom, I heard you. I feel worried”",
       "impact": "You ask Mom. She can tell you what is true. Grown-ups take care of money. That is not your job.",
       "next": "Ask Mom your questions. Then tell God your worry too.",
       "close": "God cares about your worries."
      },
      "fix": {
       "label": "Say nothing, and hide your coins in Mom’s purse",
       "impact": "You want to help. That is so kind. But Mom does not know you are worried. That is a lot to carry.",
       "next": "Tell Mom, “I heard you. I wanted to help.”",
       "close": "Kids don’t have to fix grown-up problems."
      },
      "pretend": {
       "label": "Say nothing and worry about it all night",
       "impact": "You don’t want Mom to be sad. That is kind. But a worry grows when you hide it.",
       "next": "Tell Mom, “I heard you on the phone. I am worried.”",
       "close": "Worries get smaller when you share them."
      }
     }
    },
    "high": {
     "text": "You get back to the car with the groceries and catch the end of Mom’s call: “I know. We’re short again this month.” She hangs up fast and smiles, but her eyes are red. The rent went up again this spring, and your paycheck from the pool is sitting in your account. Your chest feels heavy as she starts the car.",
     "ask": "Mom pulls out of the parking lot. What do you do?",
     "talk": "What adult-sized worry have you carried without telling anyone? Who could you ask about it, and what would you actually want to know?",
     "choices": {
      "ask": {
       "label": "Say, “Mom, I heard some of that. I’m worried. Are we going to be okay?”",
       "impact": "Asking lets Mom tell you what’s true, which is usually less frightening than what you’d piece together alone. She may not have every answer. But she can tell you what she and Dad are doing, and what is and isn’t yours to carry.",
       "next": "Ask, “Is there anything that would actually help?” and take her answer seriously. Tonight, hand the worry to God, as many times as it comes back.",
       "close": "God cares about you, so no worry is too big or too small to give him."
      },
      "fix": {
       "label": "Say nothing, but slip cash from your paycheck into her purse and pick up extra shifts",
       "impact": "This is generous, and it shows how much you love your family. But you’d be taking on your parents’ problem in secret. Mom doesn’t know you’re worried, and quietly going without can turn into a weight that drags on school and sleep.",
       "next": "Tell Mom what you did and why: “I heard you on the phone, and I wanted to help.” Offer, then let her and Dad decide what they’ll accept.",
       "close": "You can care about your family without carrying it all yourself."
      },
      "pretend": {
       "label": "Act like you heard nothing, and turn it over in your head all night",
       "impact": "Not wanting to add to Mom’s stress is thoughtful. But a worry kept in the dark usually grows. With half a phone call to go on, your mind fills in the rest, and what it invents is often worse than the truth.",
       "next": "Tomorrow, find a quiet minute and say, “I heard part of your call yesterday, and I’ve been worried.” One sentence is enough to start.",
       "close": "A worry shared with someone who loves you gets smaller."
      }
     }
    },
    "adult": {
     "text": "You come back to the car with Mom’s groceries and catch the end of her call: “I know it’s late. I’m short again this month.” She hangs up fast and smiles, but her eyes are red. She has lived on a fixed income since Dad retired, and she has never once asked you for anything. Your chest feels heavy as you start the car.",
     "ask": "You pull out of the parking lot. What do you do?",
     "talk": "Whose worry have you carried without saying so? What makes it hard to ask a parent, or anyone, a direct question about money?",
     "choices": {
      "ask": {
       "label": "Say, “Mom, I heard some of that. I’m worried about you. Will you tell me what’s going on?”",
       "impact": "Asking gives Mom the chance to tell you what’s true, which is usually less frightening than what you’d piece together alone. She may be embarrassed, and she may not want help. But she no longer has to hide it from you, and you can work out together what comes next.",
       "next": "Listen before you offer anything. Then ask, “What would actually help?” Tonight, hand the worry to God, as many times as it comes back.",
       "close": "God cares about you both, so no worry is too big or too small to give him."
      },
      "fix": {
       "label": "Say nothing, but quietly pay one of her bills online without telling her",
       "impact": "This is generous, and it shows how much you love her. But it settles one bill without ever learning how deep the trouble goes, and it takes the decision out of her hands. Mom still thinks she is carrying this alone, and now you are too.",
       "next": "Tell her what you did and why: “I overheard your call, and I wanted to help.” Then ask what she would and wouldn’t like from you.",
       "close": "You can carry this with her, not just for her."
      },
      "pretend": {
       "label": "Act like you heard nothing, and turn it over in your head all night",
       "impact": "Not wanting to embarrass Mom is thoughtful. But a worry kept in the dark usually grows. With half a phone call to go on, your mind fills in the rest, and what it invents is often worse than the truth. Meanwhile she goes on handling it by herself.",
       "next": "Tomorrow, call and say, “I heard part of your call yesterday, and I’ve been worried about you.” One sentence is enough to start.",
       "close": "A worry shared with someone who loves you gets smaller."
      }
     }
    }
   }
  },
  {
   "id": "hope-bee",
   "title": "Out in round one",
   "place": "Bus · ride home from the spelling bee",
   "verse": {
    "ref": "Psalm 42:5",
    "usfm": "PSA.42.5"
   },
   "text": "You studied the word list for four months. At the regional spelling bee you missed your very first word, by one letter. Now you’re on the bus home with the list still in your hands. Your friend Imani leans over and says, “There’s always next year.” Your eyes burn.",
   "ask": "The list is still in your hands. What do you do?",
   "alt": "On a bus, a girl with twists and glasses leans in with a caring look and a hand on your shoulder while you hold some papers, looking down.",
   "talk": "When did something you worked hard for not turn out? How did you know when you were ready to think about trying again?",
   "scene": {
    "bg": "bus",
    "me": [
     "down",
     "hold",
     "papers"
    ],
    "them": [
     [
      "k11",
      "caring",
      "comfort"
     ]
    ]
   },
   "choices": [
    {
     "id": "drill",
     "kind": "mixed",
     "act": "read",
     "label": "Say, “You’re right,” open the list and start drilling words for next year right now",
     "impact": "Not giving up is a real strength, and next year may well be worth trying for. But jumping straight back in skips over how much today hurt. Sadness you rush past tends to come out later, often as dread of the very thing you love.",
     "next": "Close the list for tonight. Tell Imani or a parent, “I’m really disappointed.” Give it a few days, then decide about next year.",
     "close": "Hope doesn’t have to hurry. It can wait while you’re sad."
    },
    {
     "id": "quit",
     "kind": "risky",
     "act": "yell",
     "label": "Crumple the list, snap, “I’m never doing this again,” and stare out the window",
     "impact": "Right now, quitting feels like the only way to never hurt like this again. That makes sense. But a choice made in the worst hour of the day is rarely your best one, and snapping at Imani pushes away someone who is on your side.",
     "next": "Smooth the list out and put it in your bag. Tell Imani, “Sorry. I’m just really sad.” You don’t have to decide anything today.",
     "close": "Today’s feeling is real. It doesn’t get to decide next year."
    },
    {
     "id": "hurt",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Thanks. Right now I’m just really sad,” and let yourself be sad for the ride home",
     "impact": "You were honest without being unkind, so Imani knows how to be a friend to you right now. Letting the sadness be there, without fixing it or running from it, is how it starts to pass. Next year can wait until you’re ready.",
     "next": "Keep the list. Tonight, tell God how much it hurt and ask him to help you hope again. In a week, ask yourself if you still love spelling.",
     "close": "You can be sad today and still put your hope in God."
    }
   ],
   "levels": {
    "upper": {
     "text": "You studied the word list for four months. At the big spelling bee, you missed your very first word by one letter. Now you are on the bus home with the list in your hands. Your friend Imani says, “There’s always next year.” Your eyes burn.",
     "ask": "The list is still in your hands. What do you do?",
     "talk": "When did something you worked hard for not work out? What helped you feel ready to try again?",
     "choices": {
      "drill": {
       "label": "Say, “You’re right,” and start studying words for next year right now",
       "impact": "Not giving up is a real strength. But jumping right back in skips over how much today hurt. Sadness you rush past often comes back later.",
       "next": "Close the list for tonight. Tell Imani or a parent, “I’m really disappointed.” Decide about next year in a few days.",
       "close": "Hope doesn’t have to hurry. It can wait while you are sad."
      },
      "quit": {
       "label": "Crumple the list and snap, “I’m never doing this again”",
       "impact": "Right now, quitting feels like a way to never hurt like this again. But a choice made in the worst hour is rarely your best one. Snapping also pushes Imani away.",
       "next": "Smooth out the list and put it in your bag. Tell Imani, “Sorry. I’m just really sad.” You don’t have to decide today.",
       "close": "Today’s feeling is real. It doesn’t get to decide next year."
      },
      "hurt": {
       "label": "Say, “Thanks. Right now I’m just really sad,” and let yourself be sad",
       "impact": "You were honest and kind, so Imani knows how to be your friend right now. Letting the sadness be there is how it starts to pass. Next year can wait until you are ready.",
       "next": "Keep the list. Tonight, tell God how much it hurt. In a week, ask yourself if you still love spelling.",
       "close": "You can be sad today and still put your hope in God."
      }
     }
    },
    "early": {
     "title": "Out on the first word",
     "place": "Bus · ride home from school",
     "text": "Your class had a spelling bee. You practiced every night. But you missed your first word. On the bus, your friend Imani says, “You can try next time.” Your eyes sting.",
     "ask": "Your word list is in your hands. What do you do?",
     "talk": "When did something not work out for you? What helped?",
     "choices": {
      "drill": {
       "label": "Say, “Okay,” and practice your words right now",
       "impact": "You don’t give up. That is good. But you are still sad inside. Sad needs a little time.",
       "next": "Put the list away for today. Tell Imani, “I feel sad.”",
       "close": "It is okay to be sad first."
      },
      "quit": {
       "label": "Crumple the list and say, “I quit spelling!”",
       "impact": "You feel so sad and mad. That makes sense. But you don’t have to choose today. And Imani may feel pushed away.",
       "next": "Smooth out the list. Tell Imani, “Sorry. I am just sad.”",
       "close": "You don’t have to choose on a sad day."
      },
      "hurt": {
       "label": "Say, “Thanks. I just feel sad right now”",
       "impact": "You tell Imani the truth in a kind way. Now she knows how to help. Sad feelings pass in time.",
       "next": "Keep the list. Tell God you feel sad tonight.",
       "close": "You can be sad and still have hope."
      }
     }
    },
    "high": {
     "title": "The note that cracked",
     "place": "Bus · ride home from the audition",
     "text": "You practiced your all-state audition piece for four months. In the room, your voice cracked on the first phrase, and the judges thanked you before you finished. Now you’re on the bus with the sheet music in your hands. Your friend Imani leans over and says, “There’s always next year.” Your eyes burn.",
     "ask": "The music is still in your hands. What do you do?",
     "talk": "When has something you worked hard for not turned out? How did you know when you were ready to think about trying again?",
     "choices": {
      "drill": {
       "label": "Say, “You’re right,” pull out a pencil and start marking the music up for next year",
       "impact": "Refusing to give up is a real strength, and next year may well be worth going for. But diving straight back in skips over how much today hurt. Sadness you rush past tends to surface later, often as dread of the very thing you love.",
       "next": "Put the music away for tonight. Tell Imani or a parent, “I’m really disappointed.” Give it a few days before you decide anything about next year.",
       "close": "Hope doesn’t have to hurry. It can wait while you’re sad."
      },
      "quit": {
       "label": "Crumple the music, snap, “I’m never doing this again,” and stare out the window",
       "impact": "Right now, quitting feels like the only way to never hurt like this again, and that makes sense. But a decision made in the worst hour of the day is rarely your best one, and snapping at Imani pushes away someone who is on your side.",
       "next": "Smooth the pages out and put them in your bag. Tell Imani, “Sorry. I’m just really sad.” Nothing has to be decided today.",
       "close": "Today’s feeling is real. It doesn’t get to decide next year."
      },
      "hurt": {
       "label": "Say, “Thanks. Right now I’m just really sad,” and let yourself be sad for the ride home",
       "impact": "You were honest without being unkind, so Imani knows how to be a friend to you right now. Letting the sadness be there, without fixing it or fleeing it, is how it starts to pass. Next year can wait until you’re ready to look at it.",
       "next": "Keep the music. Tonight, tell God how much it hurt and ask him to help you hope again. In a week, ask yourself whether you still love singing.",
       "close": "You can be sad today and still put your hope in God."
      }
     }
    },
    "adult": {
     "title": "Two points under",
     "place": "Bus · ride home from the exam",
     "text": "You studied four months for the licensing exam, most nights after the kids were asleep. Today the screen showed your score: two points under the pass mark. Now you’re on the bus home with your notes still in your hands. Your friend Imani, who passed, leans over and says, “There’s always the next sitting.” Your eyes burn.",
     "ask": "The notes are still in your hands. What do you do?",
     "talk": "When has something you worked hard for not turned out? How did you know when you were ready to think about trying again?",
     "choices": {
      "drill": {
       "label": "Say, “You’re right,” open your notes and start reviewing for the next sitting right now",
       "impact": "Refusing to give up is a real strength, and the next sitting may well be worth going for. But diving straight back in skips over how much today hurt. Sadness you rush past tends to surface later, often as dread of the very work you were proud of.",
       "next": "Put the notes away for tonight. Tell Imani or someone at home, “I’m really disappointed.” Give it a few days before you plan the retake.",
       "close": "Hope doesn’t have to hurry. It can wait while you’re sad."
      },
      "quit": {
       "label": "Shove the notes in your bag, snap, “I’m done. I’m not doing this again,” and turn away",
       "impact": "Right now, quitting feels like the only way to never hurt like this again, and that makes sense. But a decision made in the worst hour of the day is rarely your best one, and snapping at Imani pushes away someone who is on your side.",
       "next": "Tell Imani, “Sorry. I’m glad for you, and I’m just really sad for me.” Nothing about your future has to be decided today.",
       "close": "Today’s feeling is real. It doesn’t get to decide next year."
      },
      "hurt": {
       "label": "Say, “Thanks. Right now I’m just really sad,” and let yourself be sad for the ride home",
       "impact": "You were honest without being unkind, so Imani knows how to be a friend to you right now. Letting the sadness be there, without fixing it or fleeing it, is how it starts to pass. The next sitting can wait until you’re ready to look at it.",
       "next": "Keep the notes. Tonight, tell God how much it hurt and ask him to help you hope again. In a week, look up the next exam date.",
       "close": "You can be sad today and still put your hope in God."
      }
     }
    }
   }
  },
  {
   "id": "hope-retreat",
   "title": "Someone paid your way",
   "place": "Church hallway · after youth group",
   "verse": {
    "ref": "Galatians 6:2",
    "usfm": "GAL.6.2"
   },
   "text": "The fall retreat costs sixty dollars, and with Mom’s hours cut, you didn’t even ask. After youth group, Ms. Park hands you a form and says quietly, “Someone at church covered your spot. No strings.” Your friend Anders waits by the door. Your ears go hot.",
   "ask": "Ms. Park is holding out the form. What do you do?",
   "alt": "In a church, your leader holds out a paper with a caring look while a boy with short spiky hair waits nearby and you rub the back of your neck.",
   "talk": "Why can it be hard to accept help? When has someone carried something heavy with you, and how did it feel afterward?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "leader",
      "caring",
      "offer",
      "paper"
     ],
     [
      "k2",
      "neutral",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "thanks",
     "kind": "strong",
     "act": "kind",
     "label": "Take the form and say, “Thank you. I really wanted to go. Please tell them it means a lot”",
     "impact": "Accepting help can feel harder than giving it. But someone wanted to do this, and your yes lets their gift do its work. Needing help in a hard season is nothing to be ashamed of. It is how a church family is meant to work.",
     "next": "Tell Mom tonight so she hears it from you. Write a short thank-you note for Ms. Park to pass along. One day, you can do the same for someone else.",
     "close": "Letting someone carry part of your load is a way of trusting them."
    },
    {
     "id": "busy",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Oh, I’m busy that weekend anyway,” and hand the form back",
     "impact": "Nobody likes feeling like the kid who needs help, so this is an easy thing to say. But it isn’t true, and it costs you a weekend you wanted. It also turns away someone’s kindness, and Ms. Park can’t help with what she can’t see.",
     "next": "Find Ms. Park and say, “I wasn’t busy. I was embarrassed. Is the spot still open?” She has very likely seen this before.",
     "close": "Needing help doesn’t make you less. Everyone takes a turn."
    },
    {
     "id": "quick",
     "kind": "mixed",
     "act": "walk",
     "label": "Mumble, “Okay,” stuff the form in your bag and hurry out before Anders can ask",
     "impact": "You said yes, and that took some courage. But rushing off leaves the thank-you unsaid, and treating the gift like a secret keeps the embarrassment alive. You may spend the whole retreat hoping no one finds out.",
     "next": "Tell Ms. Park next week, “Thank you. I was embarrassed, but I’m really glad.” You get to choose who else knows.",
     "close": "A gift is easier to enjoy once you stop hiding it."
    }
   ],
   "levels": {
    "upper": {
     "place": "Church hallway · after kids’ club",
     "text": "The fall retreat costs sixty dollars. Mom’s hours were cut, so you did not even ask. After kids’ club, Ms. Park hands you a form. “Someone at church paid for your spot,” she says quietly. Your friend Anders waits by the door. Your ears get hot.",
     "ask": "Ms. Park holds out the form. What do you do?",
     "talk": "Why can it be hard to take help? When has someone helped you carry something heavy?",
     "choices": {
      "thanks": {
       "label": "Take the form and say, “Thank you. I really wanted to go”",
       "impact": "Taking help can feel harder than giving it. But someone wanted to do this, and your yes lets their gift work. Needing help in a hard time is nothing to be ashamed of.",
       "next": "Tell Mom tonight. Write a short thank-you note for Ms. Park to pass along. One day, you can do the same for someone.",
       "close": "Letting someone help carry your load is a way of trusting."
      },
      "busy": {
       "label": "Say, “Oh, I’m busy that weekend anyway,” and hand the form back",
       "impact": "Nobody likes to feel like the kid who needs help. But it is not true, and you miss a weekend you wanted. It also turns away someone’s kindness.",
       "next": "Find Ms. Park and say, “I wasn’t busy. I was embarrassed. Is the spot still open?”",
       "close": "Needing help does not make you less. Everyone takes a turn."
      },
      "quick": {
       "label": "Mumble, “Okay,” stuff the form in your bag and hurry out",
       "impact": "You said yes, and that took courage. But rushing off leaves the thank-you unsaid. Treating the gift like a secret keeps the embarrassed feeling going.",
       "next": "Tell Ms. Park next week, “Thank you. I was embarrassed, but I’m really glad.” You choose who else to tell.",
       "close": "A gift is easier to enjoy when you stop hiding it."
      }
     }
    },
    "early": {
     "place": "Church hallway · after Sunday school",
     "text": "Your church class is going to a farm. Mom said, “Not this time.” Now Ms. Park gives you a paper. “Someone paid for you,” she says. Anders is watching. Your face feels hot.",
     "ask": "Ms. Park holds out the paper. What do you do?",
     "talk": "Is it hard to take help? Who has helped you?",
     "choices": {
      "thanks": {
       "label": "Take it and say, “Thank you! I want to go”",
       "impact": "Someone wanted to help you. You say yes and thank you. Now their gift can make you glad.",
       "next": "Tell Mom tonight. Make a thank-you card.",
       "close": "God’s family helps each other."
      },
      "busy": {
       "label": "Say, “I don’t want to go,” and give it back",
       "impact": "It feels funny to need help. But you do want to go. Now you miss the trip.",
       "next": "Tell Ms. Park, “I do want to go. I felt shy.”",
       "close": "Everyone needs help sometimes."
      },
      "quick": {
       "label": "Grab the paper and run out fast",
       "impact": "You said yes. That is good. But you did not say thank you. You still feel funny inside.",
       "next": "Next week, tell Ms. Park, “Thank you. I am glad.”",
       "close": "Saying thank you feels good."
      }
     }
    },
    "high": {
     "text": "The fall retreat costs a hundred and twenty dollars, and with Mom’s hours cut, you never brought it up at home. After youth group, Ms. Park hands you a registration form and says quietly, “Someone at church has covered your spot. No strings.” Your friend Anders is waiting by the door. Your ears go hot.",
     "ask": "Ms. Park is holding out the form. What do you do?",
     "talk": "Why can receiving help be harder than giving it? When has someone carried something heavy with you, and what did it change?",
     "choices": {
      "thanks": {
       "label": "Take the form and say, “Thank you. I really wanted to go. Please tell them it means a lot”",
       "impact": "Receiving can be harder than giving, because it means admitting a need. But someone wanted to do this, and your yes is what lets the gift do its work. A lean season at home is nothing to be ashamed of, and this is how a church family is meant to work.",
       "next": "Tell Mom tonight so she hears it from you first. Write a short thank-you for Ms. Park to pass along. Someday you can be the one covering a spot.",
       "close": "Letting someone carry part of your load is a way of trusting them."
      },
      "busy": {
       "label": "Say, “Oh, I’ve got work that weekend anyway,” and hand the form back",
       "impact": "Nobody wants to be the one who needs help, so the excuse comes easily. But it isn’t true, and it costs you a weekend you wanted. It also turns away someone’s kindness, and Ms. Park can’t help with a need you keep out of sight.",
       "next": "Find Ms. Park and say, “I’m not actually working. I was embarrassed. Is the spot still open?” She has very likely seen this before.",
       "close": "Needing help doesn’t make you less. Everyone takes a turn."
      },
      "quick": {
       "label": "Mumble, “Okay,” shove the form in your bag and leave before Anders can ask",
       "impact": "You said yes, and that took something. But rushing off leaves the thank-you unsaid, and treating the gift as a secret keeps the embarrassment alive. You may spend the whole retreat braced for someone to find out.",
       "next": "Message Ms. Park tonight: “Thank you. I was embarrassed, but I’m really glad.” You get to choose who else knows, and nobody has to.",
       "close": "A gift is easier to enjoy once you stop hiding it."
      }
     }
    },
    "adult": {
     "title": "Someone covered it",
     "place": "Church hallway · after small group",
     "text": "The car needs a four-hundred-dollar repair, and since your hours were cut you have been putting it off and riding the bus. After small group, Ms. Park, who leads it, holds out an envelope and says quietly, “A few of us wanted to cover the repair. No strings.” Your friend Anders is waiting by the door. Your ears go hot.",
     "ask": "Ms. Park is holding out the envelope. What do you do?",
     "talk": "Why can receiving help be harder than giving it? When has someone carried something heavy with you, and what did it change?",
     "choices": {
      "thanks": {
       "label": "Take the envelope and say, “Thank you. This is a real help. Please tell them it means a lot”",
       "impact": "Receiving can be harder than giving, because it means admitting a need. But these friends wanted to do this, and your yes is what lets the gift do its work. A lean season is nothing to be ashamed of, and this is how a church family is meant to work.",
       "next": "Tell your family tonight. Write a short thank-you for Ms. Park to pass along. When things ease, you can be the one who covers someone else.",
       "close": "Letting someone carry part of your load is a way of trusting them."
      },
      "busy": {
       "label": "Say, “Oh, we’re managing fine, really,” and press the envelope back into her hand",
       "impact": "Nobody wants to be the one who needs help, so the words come easily. But they aren’t true, and they cost you a car you need. They also turn away your friends’ kindness, and a group can’t help with a need you keep out of sight.",
       "next": "Call Ms. Park and say, “We aren’t fine. I was embarrassed. If the offer stands, I’d be grateful.” She has very likely seen this before.",
       "close": "Needing help doesn’t make you less. Everyone takes a turn."
      },
      "quick": {
       "label": "Mumble, “Okay,” pocket the envelope and leave before Anders can ask",
       "impact": "You said yes, and that took something. But rushing off leaves the thank-you unsaid, and treating the gift as a secret keeps the embarrassment alive. You may sit through every small group braced for someone to bring it up.",
       "next": "Message Ms. Park tonight: “Thank you. I was embarrassed, but I’m truly grateful.” You get to choose who else knows, and nobody has to.",
       "close": "A gift is easier to enjoy once you stop hiding it."
      }
     }
    }
   }
  }
 ]
});
