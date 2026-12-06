/* ChoiceLabs — Family and honoring parents (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js honor */
CRData.pack({
 "topic": "honor",
 "scenarios": [
  {
   "id": "honor-piano",
   "title": "One more year of piano",
   "place": "Living room · after dinner",
   "verse": {
    "ref": "Ephesians 6:1–3",
    "usfm": "EPH.6.1-3"
   },
   "text": "You’ve taken piano for four years, and you want to quit and join robotics club instead. Dad shakes his head. “We agreed you’d finish this year. Mrs. Haddad already picked your recital piece.” Your cheeks burn, and the words pile up behind your teeth.",
   "ask": "Dad is waiting for your answer. What do you do?",
   "alt": "In a living room, your dad listens with a firm look and one hand out while you stand tense in front of him.",
   "talk": "When have you disagreed with a parent? What helped you say it in a way they could really hear?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "stung",
     "tense"
    ],
    "them": [
     [
      "dad",
      "firm",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "storm",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “You never let me choose anything!” and stomp off to your room",
     "impact": "You care a lot about robotics, and feeling unheard makes this tempting. But stomping off turns a real question into a fight. Dad might dig in harder, and your good reasons never get heard.",
     "next": "Go back once you are calm: “Sorry I stormed off. Can I tell you why I want to switch?”",
     "close": "Good reasons need a calm voice to be heard."
    },
    {
     "id": "reasons",
     "kind": "strong",
     "act": "calm",
     "label": "Take a breath and say, “Can I tell you my reasons? I’ll finish the recital either way”",
     "impact": "This shows Dad you respect the promise you made and still have something real to say. Offering to finish the recital makes it easier for him to listen. He may still say no, but now it is a talk, not a fight.",
     "next": "Write down your three best reasons and ask Dad for a time this week to talk them through. Keep practicing until you decide together.",
     "close": "You can disagree with your parents and still honor them."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "silent",
     "label": "Mutter, “Fine,” and keep going to lessons without saying anything else",
     "impact": "Going along keeps the peace, and keeping your word to finish the year matters. But Dad never hears why you want robotics. The feeling grows quietly, and practice starts to feel like a punishment.",
     "next": "Find a calm moment and tell him, “I’ll finish the year. Can we talk about next year?”",
     "close": "Obeying and speaking up can go together."
    }
   ],
   "levels": {
    "upper": {
     "text": "You have taken piano for four years. Now you want to quit and join robotics club instead. Dad shakes his head. “We agreed you’d finish this year. Mrs. Haddad already picked your recital song.” Your cheeks burn.",
     "ask": "Dad is waiting. What do you do?",
     "talk": "When have you disagreed with Mom or Dad? What helped them really hear you?",
     "choices": {
      "storm": {
       "label": "Yell, “You never let me choose anything!” and stomp to your room",
       "impact": "You really want robotics, so hearing no hurts. But stomping off turns your question into a fight. Dad might stop listening, and he never hears your reasons.",
       "next": "When you are calm, go back: “Sorry I yelled. Can I tell you why I want to switch?”",
       "close": "Good reasons need a calm voice."
      },
      "reasons": {
       "label": "Breathe and say, “Can I tell you my reasons? I’ll still do the recital”",
       "impact": "This shows Dad you will keep your promise. It also makes him want to listen. He may still say no, but now you are talking, not fighting.",
       "next": "Write down your best reasons. Ask Dad for a time to talk this week, and keep practicing until then.",
       "close": "You can disagree and still show respect."
      },
      "fine": {
       "label": "Mutter, “Fine,” and say nothing else about it",
       "impact": "You kept the peace, and finishing the year is good. But Dad never hears why you want robotics. The upset feeling just grows inside.",
       "next": "Later, tell him calmly, “I’ll finish this year. Can we talk about next year?”",
       "close": "You can obey and still speak up."
      }
     }
    },
    "early": {
     "title": "No more piano?",
     "text": "You want to stop piano lessons. You want to build robots instead. Dad says, “Finish this year first.” Your face gets hot.",
     "ask": "Dad is waiting. What do you do?",
     "talk": "When did you not agree with Mom or Dad? What did you do?",
     "choices": {
      "storm": {
       "label": "Yell, “You never let me pick!” and stomp off",
       "impact": "You really want robots. But stomping off starts a fight. Dad can’t hear your reasons.",
       "next": "Go back and say, “Sorry I yelled. Can I tell you why?”",
       "close": "Use a calm voice to tell why."
      },
      "reasons": {
       "label": "Say, “Can I tell you why? I will still finish”",
       "impact": "Dad sees you keep your promise. Now he wants to listen. You talk instead of fight.",
       "next": "Tell Dad your best reason. Keep playing piano for now.",
       "close": "You can disagree in a kind way."
      },
      "fine": {
       "label": "Say, “Fine,” and stay quiet",
       "impact": "You did what Dad said. That is good. But Dad does not know how you feel.",
       "next": "Later, tell Dad, “I will finish. Can we talk about next year?”",
       "close": "You can obey and still say how you feel."
      }
     }
    },
    "high": {
     "title": "Piano or a paycheck",
     "text": "You’ve played piano for nine years, and this fall you want to drop lessons for a job at the bike shop so you can save for a car. Dad isn’t convinced. “You’re one recital from finishing the program. Finish the year, then decide.” Your jaw tightens, and a sharp comeback is ready.",
     "ask": "Dad is waiting for an answer. What do you do?",
     "talk": "How do you disagree with your parents in a way that still honors them? Where has that gone well, or badly?",
     "choices": {
      "storm": {
       "label": "Snap, “It’s my life, not yours,” and leave the room",
       "impact": "You are old enough to have real plans, and feeling overruled stings. But walking out mid-conversation tells Dad you may not be ready for the bigger say you are asking for. He will likely dig in, and the job question gets buried.",
       "next": "Come back once you’ve cooled off: “I’m sorry I walked out. Can I lay out my plan, including how I’d finish the year?”",
       "close": "The way you disagree is part of what you are asking for."
      },
      "reasons": {
       "label": "Say, “Can I walk you through my plan? I’ll finish the year if that’s what we decide”",
       "impact": "Treating Dad as someone to persuade, not defeat, makes room for a real conversation. Offering to finish the year shows you respect the commitment. He may still say no, but he is far more likely to weigh your reasons.",
       "next": "Put the plan on paper: hours, savings goal, practice time. Ask Dad for a set time to talk it through, and keep practicing until then.",
       "close": "Honoring your parents leaves room for honest disagreement."
      },
      "fine": {
       "label": "Say, “Fine, whatever,” and drop it without explaining anything",
       "impact": "Backing off keeps the evening calm, and finishing what you started has value. But Dad never hears that you have a real plan, and resentment tends to grow when it stays unspoken. Practice starts to feel like a sentence.",
       "next": "Reopen it calmly within a day or two: “I’ll finish the year. Can we talk seriously about what comes after?”",
       "close": "Quiet compliance is not the same as honest respect."
      }
     }
    },
    "adult": {
     "title": "Leaving the steady job",
     "place": "Parents’ house · Sunday dinner",
     "text": "You’re thinking of leaving your steady accounting job to go back to school and become a teacher. After Sunday dinner, Dad sets down his coffee. “Your mother and I helped pay for that degree. You’d be walking away from a sure thing.” He means well, but your chest tightens.",
     "ask": "Dad is waiting for your answer. What do you do?",
     "talk": "How do you honor your parents now that the big decisions are yours to make? Where has that been hardest?",
     "choices": {
      "storm": {
       "label": "Say, “I’m an adult, Dad. This isn’t your call,” and get up to clear the plates",
       "impact": "The decision really is yours, and hearing your plan called a mistake hurts. But shutting him down tells Dad that his help and his worry count for nothing. He may hear only rejection and miss how much thought you have given this.",
       "next": "Call him later this week: “I was short with you. I’d like to tell you how I’ve thought this through.”",
       "close": "You make the call now, but their voice still matters."
      },
      "reasons": {
       "label": "Say, “You helped me get here, and I’m grateful. Can I walk you through my plan?”",
       "impact": "Thanking him first honors what he and Mom gave, and inviting him into your thinking treats his worry as the love it is. He may still disagree, but he is far more likely to trust your judgment and keep praying for you.",
       "next": "Share the real plan: savings, timeline, backup. Ask what worries him most, and take that part seriously.",
       "close": "You can honor your parents’ wisdom and still make your own choice."
      },
      "fine": {
       "label": "Say, “You’re probably right,” then quietly apply to the program anyway",
       "impact": "Dodging the argument keeps dinner pleasant, and you do not owe anyone a debate. But Dad will find out later, and the hidden choice may hurt him more than the disagreement would have. You also carry his imagined disapproval alone.",
       "next": "Tell him before you enroll: “I’ve decided to do it, and I wanted you to hear it from me. Here’s why.”",
       "close": "Honest disagreement honors people more than polite hiding."
      }
     }
    }
   }
  },
  {
   "id": "honor-tablet",
   "title": "Grandma’s video call",
   "place": "Living room · Saturday afternoon",
   "verse": {
    "ref": "Leviticus 19:32",
    "usfm": "LEV.19.32"
   },
   "text": "Grandma lives with your family and wants to video call her sister overseas. It’s the third time this week she’s asked you to set it up. Your friend Ifeoma just texted that she’s waiting at the park. Grandma holds out the tablet. “Show me one more time?”",
   "ask": "Ifeoma is waiting. What do you do?",
   "alt": "In a living room, your grandma smiles and holds out a phone while you hold your own phone and look uneasy.",
   "talk": "Who is an older person in your life who needs a little patience from you? What helps you slow down for them?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "phone",
     "phone"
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
     "id": "quick",
     "kind": "risky",
     "act": "grab",
     "label": "Take the tablet, tap through it fast, and hand it back before she can see how",
     "impact": "You want to get to the park, and doing it yourself is quicker. But Grandma still can’t do it alone, so she will need you again tomorrow. Rushing can also make her feel like a bother.",
     "next": "Next time, sit with her for five minutes and let her tap each step while you watch.",
     "close": "Fast help is not always real help."
    },
    {
     "id": "later",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “Not now, Grandma, I’ll do it tonight,” and head out the door",
     "impact": "Telling her when you will help is better than just leaving, and you do have plans. But her sister lives far away, and right now might be the best time to call. Grandma might sit alone with the tablet, wondering if she asked too much.",
     "next": "Before you go, ask, “Is now the best time to reach your sister?” If it is, text Ifeoma that you’ll be ten minutes late.",
     "close": "A promise to Grandma is worth keeping soon."
    },
    {
     "id": "card",
     "kind": "strong",
     "act": "help",
     "label": "Text Ifeoma you’ll be ten minutes late, then sit down and write Grandma the steps on a card",
     "impact": "Ten minutes is a small cost to you and a big gift to Grandma. A card with the steps means she can try it herself next time, which helps her feel capable instead of stuck. Ifeoma will still be at the park.",
     "next": "Let Grandma do every tap while you watch. Check the card with her once more this week.",
     "close": "Patience with Grandma is one way to honor her."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma lives with your family. She wants to video call her sister in another country. This is the third time this week she has asked for help. Your friend Ifeoma is waiting at the park. Grandma holds out the tablet. “One more time?”",
     "ask": "Ifeoma is waiting. What do you do?",
     "talk": "Which older person in your life needs a little patience from you? What helps you slow down?",
     "choices": {
      "quick": {
       "label": "Tap through it fast and hand the tablet back before she can see how",
       "impact": "You want to get to the park, so being fast makes sense. But Grandma still can’t do it alone. Rushing can also make her feel like a bother.",
       "next": "Next time, sit with her for five minutes. Let her do each tap while you watch.",
       "close": "Fast help is not always real help."
      },
      "later": {
       "label": "Say, “Not now, Grandma, I’ll do it tonight,” and go out the door",
       "impact": "Saying when you will help is better than just leaving. But her sister lives far away, and now might be the best time. Grandma might feel she asked too much.",
       "next": "Ask first, “Is now the best time to call?” If it is, tell Ifeoma you’ll be a little late.",
       "close": "Keep your promise to Grandma, and keep it soon."
      },
      "card": {
       "label": "Text Ifeoma you’ll be a bit late, then write Grandma the steps on a card",
       "impact": "Ten minutes is a small cost for you and a big gift for Grandma. With a card, she can try it herself next time. Ifeoma will still be at the park.",
       "next": "Let Grandma do every tap while you watch. Check the card with her again this week.",
       "close": "Being patient with Grandma is a way to love her."
      }
     }
    },
    "early": {
     "text": "Grandma wants to call her sister on the tablet. She does not know how. Your friend Ifeoma is waiting outside to play. Grandma asks, “Can you help me?”",
     "ask": "Your friend is waiting. What do you do?",
     "talk": "Who is an older person you can help? How can you be patient?",
     "choices": {
      "quick": {
       "label": "Tap it fast and give it back",
       "impact": "You want to go play. But Grandma still does not know how. She will need help again.",
       "next": "Next time, let Grandma tap while you show her.",
       "close": "Slow help can be the best help."
      },
      "later": {
       "label": "Say, “Later, Grandma,” and run outside",
       "impact": "You said you will help later. That is nice. But Grandma waits alone and feels sad.",
       "next": "Ask Grandma, “Is now a good time to call?”",
       "close": "Help Grandma soon."
      },
      "card": {
       "label": "Sit with Grandma and show her each step",
       "impact": "It takes a few minutes. Grandma learns how. She smiles, and you still get to play.",
       "next": "Draw the steps on a card so Grandma can try alone.",
       "close": "Being patient is a way to love."
      }
     }
    },
    "high": {
     "text": "Your grandmother moved in last year, and she wants to video call her sister overseas. It’s the third time this week she has asked you to set it up. You’re due at work in thirty minutes, and you hoped to grab food on the way. Grandma holds out the tablet with a hopeful smile. “Just once more?”",
     "ask": "Your shift starts soon. What do you do?",
     "talk": "Which older person in your life needs more patience than you usually give? What would honoring them look like this week?",
     "choices": {
      "quick": {
       "label": "Tap through the call setup yourself and hand it back before she can follow",
       "impact": "You are on a clock, and doing it yourself saves time today. But Grandma still can’t do it without you, so the same request comes back tomorrow. Being rushed past can also leave her feeling more like a burden than a person.",
       "next": "Next time, give it five unhurried minutes and let her make every tap while you only point.",
       "close": "Real help leaves the other person stronger."
      },
      "later": {
       "label": "Promise to set it up after your shift and head out",
       "impact": "Naming a time is better than brushing her off, and your job is a real commitment. But with the time difference, tonight may be too late to reach her sister. She may spend the evening holding the tablet and deciding not to ask again.",
       "next": "Before you leave, ask, “Is now the best time to reach her?” If it is, skip the food stop and give her the ten minutes.",
       "close": "A promise to an older person is worth keeping quickly."
      },
      "card": {
       "label": "Skip the food stop, sit down, and write out the steps on a card for her",
       "impact": "Ten minutes and a snack are a small trade for a call that matters deeply to her. A written card gives her the dignity of doing it herself next time. Respecting the elderly often looks exactly this ordinary.",
       "next": "Let her do every step while you watch. Check in later this week to see if the card worked.",
       "close": "Patience is one of the clearest ways to honor someone."
      }
     }
    },
    "adult": {
     "title": "Mom’s video call",
     "text": "Your mother moved in with you after her hip surgery, and she wants to video call her sister overseas. It’s the third time this week she has asked you to set it up. You have a work call in fifteen minutes and an inbox you haven’t touched. She holds out the tablet. “Show me one more time?”",
     "ask": "Your call starts soon. What do you do?",
     "talk": "Where are you being asked for patience with an aging parent or relative? What helps you see it as honor and not only a chore?",
     "choices": {
      "quick": {
       "label": "Tap through the setup yourself and hand it back before she can follow",
       "impact": "You are short on time, and doing it yourself is efficient. But she still cannot make the call without you, so the request will come back. Being rushed past can also chip away at her sense that she still manages her own life.",
       "next": "When you have time tonight, sit with her and let her make every tap while you only point.",
       "close": "Real help leaves the other person more able."
      },
      "later": {
       "label": "Say, “Not now, Mom, I’ll do it tonight,” and go back to your desk",
       "impact": "Naming a time is better than brushing her off, and your work matters. But with the time difference, tonight may be too late to reach her sister. She may sit with the tablet, quietly deciding not to ask you again.",
       "next": "Ask first, “Is now the best time for her?” If it is, start your call five minutes late and give her this.",
       "close": "Small promises to aging parents are worth keeping fast."
      },
      "card": {
       "label": "Sit down, set up the call, and write the steps on a card while she tries them",
       "impact": "Ten minutes is a small cost for something that matters deeply to her. A card lets her do it herself next time, which protects her dignity and your time. Honoring a parent often looks this ordinary.",
       "next": "Tape the card to the tablet case. Later this week, ask her to show you how she does it.",
       "close": "Patience is one of the clearest ways to honor a parent."
      }
     }
    }
   }
  },
  {
   "id": "honor-backseat",
   "title": "Back seat battle",
   "place": "Family car · on the way to church",
   "verse": {
    "ref": "Genesis 13:8",
    "usfm": "GEN.13.8"
   },
   "text": "In the back seat, your brother Tomasz keeps poking you and saying, “I’m not touching you.” You shove his hand away, too hard. Dad meets your eyes in the mirror. “That’s enough, both of you. I need quiet to drive.” Your face gets hot. Tomasz started it.",
   "ask": "Dad is waiting for quiet. What do you do?",
   "alt": "In a car, your dad looks back with a firm face and one hand up while your brother sits with his arms crossed.",
   "talk": "What usually starts arguments with your brothers, sisters or cousins? What helps you stop one before it grows?",
   "adult": "dad",
   "scene": {
    "bg": "plain",
    "me": [
     "angry",
     "point"
    ],
    "them": [
     [
      "dad",
      "firm",
      "stop"
     ],
     [
      "k5",
      "cheeky",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "settle",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Say, “Okay, Dad, sorry,” move your arm out of reach, and save the rest for after church",
     "impact": "Dad needs to focus on the road, and doing what he asks shows respect even when it feels unfair. Moving your arm ends the game. You can still tell Dad what happened once the car is parked.",
     "next": "After church, tell Dad calmly, “Tomasz kept poking me. Can you help us figure out the back seat?”",
     "close": "Being right can wait until the car stops."
    },
    {
     "id": "shout",
     "kind": "risky",
     "act": "yell",
     "to": 0,
     "label": "Shout, “He started it! Why am I in trouble?”",
     "impact": "It feels unfair, and you want Dad to know the truth. But shouting in the car makes it harder for Dad to drive and turns it into a bigger fight. Tomasz might poke you again just to see it happen.",
     "next": "Take it back quickly: “Sorry, Dad.” Then tell him what happened after you park.",
     "close": "The truth sounds better in a calm voice."
    },
    {
     "id": "grudge",
     "kind": "mixed",
     "act": "silent",
     "to": 1,
     "label": "Go quiet, but fold your arms and refuse to sit near Tomasz at church",
     "impact": "You did what Dad asked, and the car got quiet. But carrying the grudge into church keeps the fight going in a different way. Tomasz feels shut out, and it is hard for either of you to settle into worship.",
     "next": "Before you walk in, tell Tomasz, “Please stop poking me. Can we start over?”",
     "close": "Family does better on the same side."
    }
   ],
   "levels": {
    "upper": {
     "text": "In the back seat, your brother Tomasz keeps poking your arm. “I’m not touching you!” You shove his hand away, too hard. Dad looks at you in the mirror. “That’s enough, both of you. I need quiet to drive.” Your face gets hot. Tomasz started it.",
     "ask": "Dad wants quiet. What do you do?",
     "talk": "What starts arguments with your brothers, sisters or cousins? What helps you stop one early?",
     "choices": {
      "settle": {
       "label": "Say, “Okay, Dad, sorry,” move your arm away, and wait until after church",
       "impact": "Dad needs to watch the road. Doing what he asks shows respect, even when it feels unfair. You can still tell him what happened later.",
       "next": "After church, tell Dad calmly, “Tomasz kept poking me. Can you help us?”",
       "close": "Being right can wait until the car stops."
      },
      "shout": {
       "label": "Shout, “He started it! Why am I in trouble?”",
       "impact": "It feels unfair, so you want Dad to know. But shouting makes it hard for Dad to drive. The fight gets bigger, not smaller.",
       "next": "Say, “Sorry, Dad.” Then tell him what happened once the car is parked.",
       "close": "The truth sounds better in a calm voice."
      },
      "grudge": {
       "label": "Go quiet, but refuse to sit near Tomasz at church",
       "impact": "You did what Dad asked, and that is good. But staying mad keeps the fight going. Tomasz feels left out, and church feels heavy.",
       "next": "Before you go in, tell Tomasz, “Please stop poking me. Let’s start over.”",
       "close": "Family does better on the same side."
      }
     }
    },
    "early": {
     "title": "Poking in the car",
     "text": "Your brother Tomasz pokes your arm. You push him away. Dad says, “Stop, both of you. I need quiet to drive.” But Tomasz started it.",
     "ask": "Dad wants quiet. What do you do?",
     "talk": "What makes you fight with a brother or sister? How do you stop?",
     "choices": {
      "settle": {
       "label": "Say, “Okay, Dad,” and move your arm away",
       "impact": "Dad can drive safely. You did what he asked. You can tell him the rest later.",
       "next": "After church, tell Dad, “Tomasz kept poking me.”",
       "close": "You can tell Dad later."
      },
      "shout": {
       "label": "Yell, “He started it!”",
       "impact": "It feels unfair. But yelling makes it hard for Dad to drive. The fight gets bigger.",
       "next": "Say, “Sorry, Dad.” Tell him what happened later.",
       "close": "A calm voice helps Dad hear you."
      },
      "grudge": {
       "label": "Stop, but do not sit by Tomasz at church",
       "impact": "You got quiet. That is good. But you stay mad, and Tomasz feels left out.",
       "next": "Tell Tomasz, “Please stop poking. Let’s be friends.”",
       "close": "You and Tomasz are on the same team."
      }
     }
    },
    "high": {
     "text": "On the drive to church, your younger brother Tomasz keeps flicking your ear and grinning, “I’m not touching you.” You smack his hand away harder than you meant to, and he yelps. Dad glances at you both in the mirror. “Enough. I need quiet to drive.” He started it, but you’re the older one getting the look.",
     "ask": "Dad wants quiet. What do you do?",
     "talk": "What role do you play with your siblings when things get tense? What would living in peace with them look like this month?",
     "choices": {
      "settle": {
       "label": "Say, “You’re right, Dad. Sorry,” lean out of reach, and raise it after church",
       "impact": "Dad is responsible for everyone’s safety right now, and backing down respects that even when it feels unfair. Leaning away ends the game. You keep the right to explain, just at a better moment.",
       "next": "After church, talk to Dad privately: “Tomasz was needling me the whole way. Can we figure out how to handle the car?”",
       "close": "Being right can wait for a better moment."
      },
      "shout": {
       "label": "Snap, “He started it, and I’m the one getting blamed?”",
       "impact": "Being blamed for something you did not start stings, especially as the older one. But raising your voice while Dad drives makes the car less safe and makes you look like the one escalating. Tomasz may enjoy the reaction.",
       "next": "Take it down right away: “Sorry, Dad.” Bring up what happened once you’ve parked.",
       "close": "A calm voice makes the truth easier to hear."
      },
      "grudge": {
       "label": "Go silent, then sit as far from Tomasz as you can at church",
       "impact": "You obeyed Dad, and the car got quiet. But a cold shoulder through the whole service keeps the conflict alive. Tomasz learns that you hold grudges, and neither of you is really present for worship.",
       "next": "Before you walk in, give him a straight line: “Cut it out in the car. We’re good otherwise.”",
       "close": "Siblings are meant to end up on the same side."
      }
     }
    },
    "adult": {
     "title": "Arguing in Dad’s car",
     "text": "Dad is driving you and your brother Tomasz to Aunt Rosa’s for Sunday lunch. In the back seat, you and Tomasz start arguing again about who should handle Dad’s doctor visits. Tomasz says you never help. Dad grips the wheel. “Enough. Not in front of me, and not while I drive.” Your face burns.",
     "ask": "Dad wants it to stop. What do you do?",
     "talk": "Where do old sibling patterns show up now that you are adults? How could you protect your parents from them?",
     "choices": {
      "settle": {
       "label": "Say, “You’re right, Dad. Sorry,” and ask Tomasz to talk it through later",
       "impact": "Arguing about Dad’s care in front of him can make him feel like a problem to be managed. Stopping honors him, and naming a time to talk keeps the real issue from being dropped. Tomasz may be relieved too.",
       "next": "Call Tomasz this week: “Let’s make a plan for Dad’s appointments together, without him in the middle.”",
       "close": "Some conversations honor a parent best when they happen elsewhere."
      },
      "shout": {
       "label": "Say sharply, “Tell him the truth, Tomasz. I do plenty”",
       "impact": "Being told you never help when you do stings, and wanting the record straight makes sense. But pressing the point puts Dad in the middle of a fight about him. It also makes the drive less safe and the lunch tense.",
       "next": "Pull back right away: “Sorry, Dad. Tomasz, let’s finish this later.”",
       "close": "The truth lands better without an audience."
      },
      "grudge": {
       "label": "Go quiet, then avoid Tomasz for the rest of the day",
       "impact": "You stopped, and that respects Dad’s request. But giving Tomasz the cold shoulder at lunch keeps the conflict running where everyone can feel it. The question of Dad’s care is still unsolved.",
       "next": "Before you leave Aunt Rosa’s, tell Tomasz, “I want to work this out. Can I call you Tuesday?”",
       "close": "Siblings can be on the same side for a parent’s sake."
      }
     }
    }
   }
  },
  {
   "id": "honor-leaves",
   "title": "Leaves before lunch",
   "place": "Front yard · Saturday morning",
   "verse": {
    "ref": "Philippians 2:14",
    "usfm": "PHP.2.14"
   },
   "text": "You planned to sleep in, then shoot hoops with Yusuf. Instead, Mom wakes you at nine. “Grandpa comes tomorrow, and the yard is covered in leaves. I need your help this morning.” She’s already out front with two rakes. Everything in you wants to groan.",
   "ask": "Mom is waiting outside. What do you do?",
   "alt": "Outside by a brick wall, your mom smiles and gestures toward the yard while you stand with your arms crossed.",
   "talk": "Which jobs at home are hardest for you to do without grumbling? What makes helping feel lighter?",
   "adult": "mom",
   "scene": {
    "bg": "brick",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "mom",
      "smile",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "excuse",
     "kind": "risky",
     "act": "lie",
     "label": "Call out that you have a big homework project and stay in bed",
     "impact": "Wanting your Saturday back makes sense. But using homework as an excuse leaves Mom raking alone, and she might find out it was already done. That makes the next time she asks harder for both of you.",
     "next": "Get up and tell her, “Sorry, I don’t really have homework. I’ll help.”",
     "close": "An honest no is better than a made-up one."
    },
    {
     "id": "grumble",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Rake the whole yard, but complain the entire time about how unfair it is",
     "impact": "The leaves get raked, and that is real help. But a whole morning of complaining makes the job heavy for Mom too. She might start to feel that asking you for help costs more than it’s worth.",
     "next": "Swap ten complaints for one honest sentence: “I’m bummed about my plans, but I’ll help.” Then let it go.",
     "close": "The same work feels different without the grumbling."
    },
    {
     "id": "team",
     "kind": "strong",
     "act": "help",
     "label": "Say, “Okay. Can I text Yusuf to play this afternoon instead?” and grab a rake",
     "impact": "Asking about your plans is fair, and saying yes to helping shows Mom you are on the family’s team. Working together, the job might take an hour. You still get your afternoon with Yusuf.",
     "next": "Rake next to Mom and make a game of it, like seeing who can fill a bag fastest.",
     "close": "Help given without grumbling feels lighter for everyone."
    }
   ],
   "levels": {
    "upper": {
     "text": "You planned to sleep in, then play basketball with Yusuf. Instead, Mom wakes you at nine. “Grandpa comes tomorrow, and the yard is full of leaves. I need your help.” She is already outside with two rakes. You want to groan.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "Which jobs at home are hard to do without grumbling? What makes helping feel easier?",
     "choices": {
      "excuse": {
       "label": "Say you have a big homework project and stay in bed",
       "impact": "Wanting your Saturday makes sense. But the excuse leaves Mom raking alone. If she finds out, it will be harder for her to believe you next time.",
       "next": "Get up and say, “Sorry, I don’t really have homework. I’ll help.”",
       "close": "An honest no beats a made-up one."
      },
      "grumble": {
       "label": "Rake the yard, but complain the whole time",
       "impact": "The leaves get raked, and that helps. But all the complaining makes the job feel heavy for Mom too. She may not want to ask you next time.",
       "next": "Say one honest thing instead: “I’m sad about my plans, but I’ll help.” Then let it go.",
       "close": "Work feels lighter without grumbling."
      },
      "team": {
       "label": "Say, “Okay. Can I play with Yusuf this afternoon?” and grab a rake",
       "impact": "Asking about your plans is fair. Saying yes shows Mom you are on the family team. Together, the job goes fast, and you still see Yusuf.",
       "next": "Rake next to Mom and make it a game, like who can fill a bag fastest.",
       "close": "Cheerful help makes the whole family stronger."
      }
     }
    },
    "early": {
     "text": "Mom wakes you up. “Please help me rake the leaves.” You wanted to play with your friend Yusuf. You feel grumpy.",
     "ask": "Mom is outside. What do you do?",
     "talk": "What job at home is hard for you? What makes it more fun?",
     "choices": {
      "excuse": {
       "label": "Say, “I have homework,” and stay in bed",
       "impact": "You want to play. That is okay. But it is not true, and Mom rakes all alone.",
       "next": "Get up and say, “Sorry, Mom. I will help.”",
       "close": "Tell the truth, even about chores."
      },
      "grumble": {
       "label": "Rake, but grumble the whole time",
       "impact": "You help Mom. That is good. But the grumbling makes it feel hard for you both.",
       "next": "Try a happy song while you rake.",
       "close": "Help feels better without grumbling."
      },
      "team": {
       "label": "Say, “Okay, Mom!” and get a rake",
       "impact": "You help Mom right away. The job goes fast. Then you can play with Yusuf.",
       "next": "See who can make the biggest leaf pile.",
       "close": "Helping is a way to love Mom."
      }
     }
    },
    "high": {
     "text": "You closed at work last night and planned to sleep until noon, then meet Yusuf at the courts. At nine, Mom knocks. “Your grandparents arrive tomorrow and the yard is buried in leaves. I need you for an hour or two.” She’s already outside with two rakes. You can feel the complaints lining up.",
     "ask": "Mom is waiting outside. What do you do?",
     "talk": "Where do you tend to help with a bad attitude? What changes when you choose to help without complaining?",
     "choices": {
      "excuse": {
       "label": "Tell her you have a paper due and need to work on it this morning",
       "impact": "You are tired and your weekend is short, so the excuse is tempting. But it leaves Mom doing heavy work alone, and if she learns the paper was done, it costs you trust. That trust is what earns you more freedom.",
       "next": "Walk it back now: “Honestly, I don’t have a paper. I’m just wiped. I’ll come help.”",
       "close": "An honest “I’m tired” beats a convenient excuse."
      },
      "grumble": {
       "label": "Rake the yard, but keep up a running stream of complaints",
       "impact": "You showed up, and the yard gets done. But two hours of complaining turns help into a weight Mom has to carry. She may start deciding it is easier to do things herself than to ask you.",
       "next": "Say it once and drop it: “I’m bummed about my morning, but I’m glad to help.”",
       "close": "How you help is part of the help."
      },
      "team": {
       "label": "Say, “Okay, give me five minutes. Can I still meet Yusuf at one?” and head out",
       "impact": "Asking for a few minutes and naming your plans is fair, and showing up without a fight tells Mom she can count on you. Two people working hard can finish quickly. You keep your afternoon and gain her trust.",
       "next": "Work alongside her and ask about Grandpa’s visit while you rake. Then text Yusuf a time.",
       "close": "Help given without grumbling honors the one who asked."
      }
     }
    },
    "adult": {
     "title": "Mom’s yard again",
     "place": "Mom’s front yard · Saturday morning",
     "text": "Saturday is your only morning to rest, and you planned to take it slowly. At eight, Mom calls. Her knee is acting up, her yard is buried in leaves, and her Bible study meets at her house tomorrow. “Could you come help for an hour?” You feel the weekend shrink. This is the third Saturday this fall.",
     "ask": "Mom is on the phone. What do you do?",
     "talk": "How do you care for aging parents without growing resentful? What would make that care sustainable for you?",
     "choices": {
      "excuse": {
       "label": "Tell her you already have plans this morning, though you don’t",
       "impact": "You are worn out, and needing rest is real. But a made-up excuse leaves Mom raking on a sore knee, and it hides the actual problem, which is that you are stretched thin. If she senses it, she may stop asking even when she truly needs you.",
       "next": "Call back: “I said I had plans, but really I’m exhausted. I’ll come for an hour.”",
       "close": "An honest limit is kinder than a polite excuse."
      },
      "grumble": {
       "label": "Go rake the yard, but let her know the whole time how stretched you are",
       "impact": "You came, and her yard is ready for tomorrow. But a steady stream of complaints can leave her feeling like a burden, which is a heavy thing for an aging parent. The real issue of how often you can help never gets solved.",
       "next": "Name it once, kindly: “I love helping, Mom. Can we find a teenager from church for the yard work, so I can come visit instead?”",
       "close": "Help given with a sigh still costs the person receiving it."
      },
      "team": {
       "label": "Say, “I’ll come. Can we be done by ten so I still get some rest?”",
       "impact": "Saying yes with a clear limit lets you serve her and still care for yourself. Mom gets help with a sore knee, and you get your rest. A clear time also makes it easier to come without resentment.",
       "next": "While you rake, ask about her week. Later, talk about a plan for the yard so it does not fall on every Saturday.",
       "close": "Honoring a parent can include honest limits."
      }
     }
    }
   }
  },
  {
   "id": "honor-potluck",
   "title": "Corrected in front of Priya",
   "place": "Church hall · Sunday potluck",
   "verse": {
    "ref": "Proverbs 1:8–9",
    "usfm": "PRO.1.8-9"
   },
   "text": "At the church potluck, you reach past Mrs. Duarte to grab the last two rolls. Mom leans in, right in front of your friend Priya. “Please wait your turn and just take one, love.” Priya looks down at her plate. Your face burns, and you want to disappear.",
   "ask": "Mom and Priya are right there. What do you do?",
   "alt": "In a church hall, your mom speaks to you with a firm look and one hand out while your friend looks down, embarrassed.",
   "talk": "How do you usually react when a parent corrects you in front of other people? What would help next time?",
   "adult": "mom",
   "scene": {
    "bg": "church",
    "me": [
     "embarrassed",
     "faceHide"
    ],
    "them": [
     [
      "mom",
      "firm",
      "half"
     ],
     [
      "k10",
      "embarrassed",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "cold",
     "kind": "mixed",
     "act": "ignore",
     "label": "Put one roll back, then ignore Mom for the rest of lunch",
     "impact": "Putting the roll back shows you heard her, and that matters. But the silent treatment tells Mom you are punishing her for correcting you. She may not know you were embarrassed, only that you are upset.",
     "next": "Find Mom after lunch and say, “You were right about the roll. It was embarrassing in front of Priya, though.”",
     "close": "You can take a correction and still share how it felt."
    },
    {
     "id": "own",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “Sorry, Mom,” and offer the extra roll to Mrs. Duarte",
     "impact": "Owning it quickly ends the awkward moment instead of stretching it out. Priya sees you handle it with grace, which is not embarrassing at all. Later, you can tell Mom that a quieter reminder would help next time.",
     "next": "On the drive home, ask, “Could you whisper or give me a look next time, when friends are around?”",
     "close": "Taking correction well is a kind of strength."
    },
    {
     "id": "snap",
     "kind": "risky",
     "act": "refuse",
     "label": "Roll your eyes and say, “Mom, I’m not five,” loud enough for Priya to hear",
     "impact": "Being corrected in front of a friend feels awful, so pushing back is natural. But snapping in public embarrasses Mom too and makes the moment bigger. Now Priya has even more to feel awkward about.",
     "next": "Say quietly, “Sorry, Mom. That came out rude.” Then pass the extra roll along.",
     "close": "A small correction stays small when you take it calmly."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the church potluck, you reach past Mrs. Duarte and grab the last two rolls. Mom leans in, right in front of your friend Priya. “Please wait your turn and take just one.” Priya looks at her plate. Your face burns.",
     "ask": "Mom and Priya are right there. What do you do?",
     "talk": "How do you feel when a parent corrects you in front of others? What could help next time?",
     "choices": {
      "cold": {
       "label": "Put one roll back, then ignore Mom all through lunch",
       "impact": "Putting the roll back shows you listened. But ignoring Mom feels like a punishment to her. She may not know you were embarrassed.",
       "next": "After lunch, tell Mom, “You were right. But it was embarrassing in front of Priya.”",
       "close": "You can listen and still share how you feel."
      },
      "own": {
       "label": "Say, “Sorry, Mom,” and offer the extra roll to Mrs. Duarte",
       "impact": "Saying sorry fast ends the awkward moment. Priya sees you handle it well. Later, you can ask Mom for a quieter reminder.",
       "next": "In the car, ask, “Next time, could you whisper when my friends are around?”",
       "close": "Taking a correction well is strong."
      },
      "snap": {
       "label": "Roll your eyes and say, “Mom, I’m not five,” so Priya hears",
       "impact": "Being corrected in front of a friend feels awful. But snapping makes the moment bigger. Now Mom is embarrassed too, and so is Priya.",
       "next": "Say quietly, “Sorry, Mom. That was rude.” Then pass the roll along.",
       "close": "Small mistakes stay small when you stay calm."
      }
     }
    },
    "early": {
     "title": "Just one roll",
     "text": "At church lunch, you take two rolls. Mom says, “Just one, please.” Your friend Priya sees. Your face feels hot.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "How do you feel when Mom or Dad says to stop? What helps you listen?",
     "choices": {
      "cold": {
       "label": "Put one back, then do not talk to Mom",
       "impact": "You put the roll back. That is good. But Mom feels sad when you will not talk.",
       "next": "Later, tell Mom, “I felt shy when Priya saw.”",
       "close": "You can listen and still share feelings."
      },
      "own": {
       "label": "Say, “Sorry, Mom,” and give one roll away",
       "impact": "You listen right away. The funny feeling goes fast. Priya smiles at you.",
       "next": "Ask Mom to whisper next time your friends are near.",
       "close": "Listening to Mom is brave."
      },
      "snap": {
       "label": "Say, “Mom, stop it!” in a mean voice",
       "impact": "You feel shy, so you get mad. But a mean voice hurts Mom. Now everyone feels weird.",
       "next": "Say, “Sorry, Mom.” Then give one roll away.",
       "close": "A kind voice helps everyone."
      }
     }
    },
    "high": {
     "title": "Corrected at the serving table",
     "text": "You’re helping serve at the church potluck, joking around with your friend Priya, when Mom walks by. Quietly but clearly, she says, “Gloves on when you’re handling the bread, please, and slow down on the portions.” Priya hears every word. You’re on the youth leadership team, and it stings more than it should.",
     "ask": "Mom is still standing there. What do you do?",
     "talk": "How do you respond to correction from your parents now that you are older? What makes it easier or harder to receive?",
     "choices": {
      "cold": {
       "label": "Put on gloves without a word, then avoid Mom for the rest of the event",
       "impact": "You did what she asked, and that counts. But freezing her out tells Mom the correction cost her your warmth for the day. She may not realize the problem was the audience, not the advice.",
       "next": "Catch her before you leave: “You were right about the gloves. It just hit hard in front of Priya.”",
       "close": "You can accept correction and still name how it landed."
      },
      "own": {
       "label": "Say, “Good catch, thanks,” put the gloves on, and keep serving",
       "impact": "Receiving it lightly ends the moment and shows Priya a kind of maturity most people notice. Mom sees that she can trust you with responsibility. You can still talk about the setting later.",
       "next": "On the way home, ask, “When friends are around, could you give me a signal instead?”",
       "close": "Taking correction well is a mark of real leadership."
      },
      "snap": {
       "label": "Say, “Mom, I’ve got it,” sharply, and roll your eyes at Priya",
       "impact": "Being corrected in front of a peer is uncomfortable, and pushing back feels like protecting yourself. But the sharp reply makes the moment public and embarrasses Mom too. It can also make Priya wonder how you handle feedback.",
       "next": "Find Mom within the hour: “I was rude back there. Sorry. You were right about the gloves.”",
       "close": "A small correction stays small when you take it well."
      }
     }
    },
    "adult": {
     "title": "Mom’s advice at the potluck",
     "text": "At the church potluck, you’re serving dessert with your friend Priya when your mother, visiting for the weekend, steps in. “Those pieces are far too big. There won’t be enough for the back tables.” She reaches for the pie server to show you. Priya pretends not to hear. You haven’t been corrected like this in years, and your neck goes hot.",
     "ask": "Mom is holding out her hand. What do you do?",
     "talk": "How do you receive advice from your parents as an adult? What helps you hear the love behind it?",
     "choices": {
      "cold": {
       "label": "Hand her the pie server without a word and keep your distance for the rest of the meal",
       "impact": "Letting her help avoids a scene, and that has value. But the chill tells Mom that her help was unwelcome, which she may carry home with her. You also miss the chance to say what actually bothered you.",
       "next": "Later, say, “You were right about the pieces, Mom. I just felt small in front of Priya.”",
       "close": "Honest words heal what a cold shoulder only hides."
      },
      "own": {
       "label": "Say, “Good point, Mom. Show me how you’d do it,” and let her guide you",
       "impact": "Inviting her in turns a correction into time together, and she may well be right about the portions. Priya sees someone secure enough to learn from a parent. You keep the dignity of choosing how to respond.",
       "next": "Thank her afterward, and if it stung, mention it gently: “Next time, could you pull me aside?”",
       "close": "Receiving a parent’s wisdom graciously honors them."
      },
      "snap": {
       "label": "Say, “Mom, I’ve got it,” sharply, and keep serving",
       "impact": "Being corrected as an adult in front of a friend is uncomfortable, and wanting to hold your ground makes sense. But the sharp tone embarrasses Mom in a room full of people. She may spend the visit feeling unwelcome.",
       "next": "Find her before she leaves: “I was short with you earlier. I’m sorry. You were probably right.”",
       "close": "A small correction stays small when you receive it well."
      }
     }
    }
   }
  },
  {
   "id": "honor-room",
   "title": "Grandma gets your room",
   "place": "Your bedroom · Sunday evening",
   "verse": {
    "ref": "1 Timothy 5:4",
    "usfm": "1TI.5.4"
   },
   "text": "Grandma is moving in next month. Dad explains she needs your room because it’s downstairs, so you’ll share with your little brother Hiroshi. Grandma squeezes your hand. “I’m sorry to take your room, sweetheart.” You love her, but your throat goes tight.",
   "ask": "Grandma is still holding your hand. What do you do?",
   "alt": "In a bedroom at night, your dad rests a hand on your shoulder while your grandma holds her hands together and looks worried.",
   "talk": "What have you given up for someone in your family? How can a family make room for an older relative?",
   "adult": "dad",
   "scene": {
    "bg": "room",
    "me": [
     "hurt",
     "hug"
    ],
    "them": [
     [
      "dad",
      "caring",
      "comfort"
     ],
     [
      "grandma",
      "worried",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "welcome",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Swallow hard and say, “I want you here, Grandma. Can I keep one shelf for my stuff?”",
     "impact": "Telling Grandma she is wanted takes the guilt off her on a hard day for her too. Asking for one small thing is fair, and it helps you keep a corner that feels like yours. Dad will likely be glad to work it out.",
     "next": "Later, tell Dad honestly that sharing will be hard. Ask him to help you and Hiroshi make a few room rules.",
     "close": "Making room for Grandma is a way to love her."
    },
    {
     "id": "storm",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “This isn’t fair,” and walk out of the room",
     "impact": "Losing your room is a real loss, and your feelings make sense. But walking out leaves Grandma believing she is a burden, which she already worries about. Dad may also miss your real worries about sharing.",
     "next": "Go back and tell Grandma, “I’m sorry. I do want you here. I’m just sad about my room.”",
     "close": "You can be sad about the room and glad about Grandma."
    },
    {
     "id": "hide",
     "kind": "mixed",
     "act": "hide",
     "label": "Smile and say, “It’s fine,” then cry about it alone in the bathroom",
     "impact": "Protecting Grandma’s feelings is kind, and she needs that right now. But hiding how hard it is means nobody can help you with it. The sadness might leak out later as snapping at Hiroshi.",
     "next": "Tell Dad privately, “I’m happy Grandma’s coming, but I’m sad about my room. Can we talk?”",
     "close": "A brave face still needs someone to talk to."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma is moving in next month. Dad says she needs your room because it is downstairs. You will share with your little brother Hiroshi. Grandma squeezes your hand. “I’m sorry to take your room.” Your throat gets tight.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "What have you given up for someone in your family? How can a family make room for a grandparent?",
     "choices": {
      "welcome": {
       "label": "Say, “I want you here, Grandma. Can I keep one shelf for my stuff?”",
       "impact": "Grandma feels wanted instead of guilty. Asking for one shelf is fair. Dad will probably be glad to help.",
       "next": "Later, tell Dad that sharing will be hard. Ask him to help you and Hiroshi make room rules.",
       "close": "Making room for Grandma shows love."
      },
      "storm": {
       "label": "Say, “This isn’t fair,” and walk out",
       "impact": "Losing your room is hard, and your feelings make sense. But walking out makes Grandma feel like a problem. Dad won’t hear what you are worried about.",
       "next": "Go back and say, “I’m sorry, Grandma. I want you here. I’m just sad about my room.”",
       "close": "You can be sad and still glad Grandma is coming."
      },
      "hide": {
       "label": "Say, “It’s fine,” then cry alone in the bathroom",
       "impact": "Being kind to Grandma is good. But if you hide your sadness, nobody can help. It might come out later as grumpy words.",
       "next": "Tell Dad, “I’m happy Grandma’s coming, but sad about my room.”",
       "close": "Brave kids still need someone to talk to."
      }
     }
    },
    "early": {
     "text": "Grandma is coming to live with you. She will sleep in your room. You will share with your little brother. You feel sad.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "How can you help when Grandma or Grandpa comes to stay?",
     "choices": {
      "welcome": {
       "label": "Say, “I’m glad you’re coming, Grandma”",
       "impact": "Grandma feels loved. You still feel a little sad. Dad can help with that.",
       "next": "Ask Dad if you can keep one shelf for your things.",
       "close": "Sharing your room is a way to love."
      },
      "storm": {
       "label": "Say, “Not fair!” and run out",
       "impact": "You feel sad. That is okay. But Grandma thinks you don’t want her.",
       "next": "Go back and give Grandma a hug. Say, “I’m just sad.”",
       "close": "You can be sad and still love Grandma."
      },
      "hide": {
       "label": "Say, “Okay,” then cry alone",
       "impact": "You were kind to Grandma. That is good. But nobody knows you are sad.",
       "next": "Tell Dad, “I feel sad about my room.”",
       "close": "Tell a grown-up when you feel sad."
      }
     }
    },
    "high": {
     "text": "Your grandmother is moving in next month. Dad explains she needs your ground-floor room, and you’ll move into the small room you’d share with your brother Hiroshi. Grandma squeezes your hand. “I feel terrible taking your room.” You love her, but this was supposed to be the year you finally had your own space.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "What has it cost you to make room for family? Where have you seen God at work in a sacrifice like that?",
     "choices": {
      "welcome": {
       "label": "Say, “I want you here, Grandma,” and ask Dad if you can claim the desk by the window",
       "impact": "Reassuring Grandma lifts a weight she is clearly carrying, and it costs you nothing but pride. Asking for one concrete thing keeps your needs on the table without making her feel guilty. Families tend to solve these things best together.",
       "next": "Talk to Dad later about what sharing with Hiroshi will need: quiet hours, study space, some privacy. Bring ideas, not just complaints.",
       "close": "Making room for a grandparent is honor you can see."
      },
      "storm": {
       "label": "Say, “So I just lose everything?” and leave the room",
       "impact": "Giving up your space in high school is a real loss, and frustration is fair. But leaving confirms Grandma’s fear that she is a burden, and she may carry that into the move. Your real concerns also go unspoken.",
       "next": "Go back within the hour: “Grandma, I’m sorry. I do want you here. I’m just grieving my room a little.”",
       "close": "You can grieve the room and still welcome the person."
      },
      "hide": {
       "label": "Say, “No, it’s totally fine,” and keep your feelings to yourself",
       "impact": "Shielding Grandma from guilt is generous. But swallowing the loss completely means nobody helps you adjust, and resentment often grows quietly. It may surface later toward Hiroshi or Dad.",
       "next": "Tell Dad privately, “I’m glad she’s coming, but this is harder than I let on. Can we talk about the room?”",
       "close": "Generosity holds up better when you are honest about its cost."
      }
     }
    },
    "adult": {
     "title": "Room for Grandma",
     "place": "Your home office · Sunday evening",
     "text": "Grandma can’t live alone anymore, and Dad’s house is all stairs. He asks whether she could move into your ground-floor room, the home office where you work and pray each morning. Grandma squeezes your hand. “I don’t want to take your space, dear.” You love her, but your chest tightens at what this will cost.",
     "ask": "Dad and Grandma are waiting. What do you do?",
     "talk": "How is your family sharing the care of its oldest members? What would make that care feel like honor, not only duty?",
     "choices": {
      "welcome": {
       "label": "Say, “We want you here, Grandma,” then ask Dad to plan with you how the care will be shared",
       "impact": "Welcoming her first lifts the guilt she is carrying. Asking Dad to share the planning keeps you from taking on everything alone, which protects your family and your love for her. Care that is shared tends to last.",
       "next": "Set a time this week with Dad to plan: who covers appointments, evenings and weekends, and where your office will go.",
       "close": "Caring for family is a way to put your faith into practice."
      },
      "storm": {
       "label": "Say, “Why is it always on me?” and step out of the room",
       "impact": "You carry a lot already, and the question is a fair one. But asking it in front of Grandma, then leaving, confirms her worst fear that she is a burden. The real conversation about sharing the load still has not happened.",
       "next": "Come back and say, “Grandma, I’m sorry. You’re welcome here. Dad, can we talk about how we split this?”",
       "close": "A fair question needs a better moment."
      },
      "hide": {
       "label": "Say, “Of course,” and quietly plan to handle everything yourself",
       "impact": "Saying yes is generous, and Grandma will feel welcome. But taking it all on silently is how caregivers burn out, and it leaves Dad unaware of what you need. Resentment can grow where help was never asked for.",
       "next": "Call Dad tomorrow: “I’m glad to have her, but I can’t do it alone. Can we make a plan?”",
       "close": "Generosity lasts longer when you ask for help."
      }
     }
    }
   }
  },
  {
   "id": "honor-pepper",
   "title": "Pepper’s empty bowl",
   "place": "Kitchen · before school",
   "verse": {
    "ref": "Proverbs 25:15",
    "usfm": "PRO.25.15"
   },
   "text": "You fed Pepper at seven, like always. Now Mom sees his empty bowl and frowns. “You forgot Pepper again? We talked about this.” Pepper wags at her as if he hasn’t eaten in days. You know you fed him, and your stomach drops at being blamed.",
   "ask": "Mom is waiting for an answer. What do you do?",
   "alt": "In a kitchen, your mom points at something with an annoyed look while you hold one hand out, confused.",
   "talk": "What do you do when a parent thinks you did something you didn’t do? What helps you stay calm?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "confused",
     "half"
    ],
    "them": [
     [
      "mom",
      "annoyed",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "blast",
     "kind": "risky",
     "act": "yell",
     "label": "Say loudly, “You always think it’s me! I did feed him!”",
     "impact": "Being blamed for something you didn’t do feels awful, so this comes out fast. But a loud answer makes it a fight about tone instead of facts. Mom might stop listening before she hears that you really did feed him.",
     "next": "Try again more softly: “Sorry I yelled. I did feed him at seven. Can I show you?”",
     "close": "The truth is easier to hear in a gentle voice."
    },
    {
     "id": "again",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Say, “Okay, sorry,” and feed Pepper again even though you already did",
     "impact": "Skipping an argument before school is understandable, and it keeps the morning calm. But Pepper gets a second breakfast, and Mom still believes you forgot. Next time, she might not trust you to remember.",
     "next": "Tell Mom after school, “I did feed Pepper this morning. Could we make a chart so we both know?”",
     "close": "Peace is better when it is built on the truth."
    },
    {
     "id": "gentle",
     "kind": "strong",
     "act": "calm",
     "label": "Say calmly, “I fed him at seven. I think he just ate fast. Want to check the scoop?”",
     "impact": "Explaining without blaming gives Mom the facts she needs. A calm voice makes it easy for her to listen and maybe even laugh at Pepper’s acting. It also keeps him from getting two breakfasts.",
     "next": "Suggest a check-off chart on the fridge for feedings, so nobody has to guess.",
     "close": "A gentle answer can set the record straight."
    }
   ],
   "levels": {
    "upper": {
     "text": "You fed Pepper at seven, like always. Now Mom sees his empty bowl and frowns. “You forgot Pepper again?” Pepper wags at her like he is starving. You know you fed him, and your stomach drops.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What do you do when a parent thinks you did something you didn’t do? What helps you stay calm?",
     "choices": {
      "blast": {
       "label": "Say loudly, “You always blame me! I did feed him!”",
       "impact": "Being blamed feels awful, so loud words come out fast. But then it becomes a fight. Mom might not hear that you really fed him.",
       "next": "Try again softly: “Sorry I yelled. I fed him at seven. Can I show you?”",
       "close": "The truth is easier to hear when it’s gentle."
      },
      "again": {
       "label": "Say, “Okay, sorry,” and feed him again",
       "impact": "You kept the morning calm. But Pepper gets two breakfasts, and Mom still thinks you forgot. That is not the truth.",
       "next": "After school, tell Mom, “I did feed Pepper. Can we make a chart?”",
       "close": "Peace works best with the truth."
      },
      "gentle": {
       "label": "Say calmly, “I fed him at seven. I think he ate fast. Want to check?”",
       "impact": "Calm facts help Mom listen. She might even laugh at Pepper’s acting. And Pepper does not get two breakfasts.",
       "next": "Make a check-off chart for the fridge so nobody has to guess.",
       "close": "A gentle answer can fix a mix-up."
      }
     }
    },
    "early": {
     "text": "You fed your dog Pepper. Now his bowl is empty. Mom says, “Did you forget Pepper?” You did not forget. You feel upset.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What can you do when someone thinks you did something wrong?",
     "choices": {
      "blast": {
       "label": "Yell, “I did feed him!”",
       "impact": "You did feed him. But yelling makes Mom upset too. It is hard for her to hear you.",
       "next": "Say softly, “Sorry I yelled. I fed him this morning.”",
       "close": "A soft voice helps Mom hear."
      },
      "again": {
       "label": "Say, “Sorry,” and feed him again",
       "impact": "You did not argue. But now Pepper eats too much. Mom still thinks you forgot.",
       "next": "Later, tell Mom, “I did feed Pepper this morning.”",
       "close": "Tell the truth in a kind way."
      },
      "gentle": {
       "label": "Say, “I fed him. He eats fast!”",
       "impact": "You tell the truth in a calm voice. Mom listens. She laughs at silly Pepper.",
       "next": "Ask Mom to make a chart so you can check off feeding.",
       "close": "Kind words help fix mix-ups."
      }
     }
    },
    "high": {
     "title": "Pepper’s morning pill",
     "text": "You give Pepper his joint pill every morning, and today you did it at seven, hidden in cheese. Now Mom finds the pill bottle on the counter and frowns. “Did you skip Pepper’s pill again? The vet said every single day.” Your ride is honking outside, and being blamed for something you did makes your jaw clench.",
     "ask": "Your ride is waiting. What do you do?",
     "talk": "How do you respond when a parent gets something wrong about you? What helps you correct them respectfully?",
     "choices": {
      "blast": {
       "label": "Snap, “I gave it to him. You never trust me with anything,” and head for the door",
       "impact": "Being accused of something you did right is frustrating, especially when you are rushing. But the sharp exit turns a simple fact into a fight about trust. Mom may stay upset all day without ever learning the pill was given.",
       "next": "Text her from the car: “Sorry I snapped. I gave Pepper his pill at seven in cheese. Can we track it somewhere?”",
       "close": "Facts land better when the tone is gentle."
      },
      "again": {
       "label": "Say, “Sorry, I’ll do it,” and leave it for her to give him another",
       "impact": "Avoiding a conflict on your way out is understandable. But Pepper could get a double dose, and Mom keeps believing you are unreliable with something that matters. The quick peace has a real cost.",
       "next": "Turn around before you leave: “Wait, I did give it. Please don’t give him another.”",
       "close": "Peace that hides the truth doesn’t last."
      },
      "gentle": {
       "label": "Say, “I gave it at seven, in cheese. Let’s put a log on the fridge so we both know”",
       "impact": "Calm facts settle the question in seconds and protect Pepper from a double dose. Offering a fix shows you care about the dog, not just about being right. Mom is likely to relax and trust your word next time.",
       "next": "Tape a simple check-off log to the fridge tonight and use it for a week.",
       "close": "A gentle answer can set the record straight."
      }
     }
    },
    "adult": {
     "title": "The missing prescription",
     "place": "Mom’s kitchen · Tuesday evening",
     "text": "You picked up your mother’s heart prescription on Monday and set it in her cabinet like always. Tonight she calls you over, frustrated. “You forgot my pills. I looked everywhere.” She points at the empty counter. You know you brought them, and the tiredness of a long day rises in your chest.",
     "ask": "Mom is upset and waiting. What do you do?",
     "talk": "How do you handle it when an aging parent is sure of something that isn’t true? What helps you respond with patience?",
     "choices": {
      "blast": {
       "label": "Say, “Mom, I did pick them up. You’re the one who lost them”",
       "impact": "Being blamed when you have been faithful is exhausting, and you are right about the facts. But putting the blame back on her can leave her feeling embarrassed and afraid about her memory. The pills are still lost while you argue.",
       "next": "Soften it: “Sorry, Mom. I know this is stressful. Let’s look together.”",
       "close": "Being right is not the same as being kind."
      },
      "again": {
       "label": "Apologize and drive back to the pharmacy to ask for another refill",
       "impact": "Keeping the peace and making sure she has her medicine comes from love. But the original bottle is still somewhere in the house, and the pharmacy may not refill it early. Mom also comes to believe you are the one forgetting.",
       "next": "Before you drive anywhere, say gently, “I’m pretty sure I brought them. Can we look in a few places first?”",
       "close": "Peace grows best on top of the truth."
      },
      "gentle": {
       "label": "Say gently, “I brought them Monday. Let’s look together, starting with the cabinet”",
       "impact": "A calm, shared search treats Mom with dignity instead of correcting her. You will likely find the bottle quickly, and she avoids the sting of being proven wrong. It also opens the door to a simple system for her pills.",
       "next": "Once they are found, suggest a weekly pill box and a spot that never changes.",
       "close": "A gentle answer honors a parent and solves the problem."
      }
     }
    }
   }
  },
  {
   "id": "honor-alone",
   "title": "Before Mom gets home",
   "place": "Your house · after school",
   "verse": {
    "ref": "Colossians 3:20",
    "usfm": "COL.3.20"
   },
   "text": "Mom gets home from work at five thirty, and the rule is no friends over until she’s back. At four, Rafael texts: “Can I come over? Just an hour. My mom says it’s fine with her.” Mom would never know. Your thumb hovers over the keyboard.",
   "ask": "Rafael is waiting for your answer. What do you do?",
   "alt": "In a living room, you look at your phone with message bubbles floating nearby.",
   "talk": "Which family rules are hardest to keep when nobody is watching? Why do you think your parents made them?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "phone",
     "phone"
    ],
    "them": [],
    "extra": "chat"
   },
   "choices": [
    {
     "id": "later",
     "kind": "strong",
     "act": "phone",
     "label": "Text back, “Not till my mom’s home. Want to come at five thirty?”",
     "impact": "Keeping the rule when nobody is watching shows Mom she can trust you. Offering a later time still says yes to Rafael. He will probably be fine with waiting.",
     "next": "When Mom gets home, tell her Rafael asked and how you answered. Then ask if he can come over.",
     "close": "Obeying when nobody is watching builds trust."
    },
    {
     "id": "sneak",
     "kind": "risky",
     "act": "giveIn",
     "label": "Tell Rafael to come over and plan to have him gone before Mom gets back",
     "impact": "An hour with a friend sounds harmless, and saying no feels awkward. But breaking the rule in secret puts a weight on you all afternoon. If Mom finds out, she might stop trusting you to be home alone.",
     "next": "Text Rafael before he leaves: “Sorry, I changed my mind. Can you come once my mom’s home?”",
     "close": "A secret yes costs more than an honest no."
    },
    {
     "id": "early",
     "kind": "mixed",
     "act": "post",
     "label": "Text Mom to ask, then tell Rafael to come before she answers",
     "impact": "Asking Mom is the right idea, and it shows you respect her rule. But inviting Rafael before she answers makes the question pointless. If she says no, you are stuck making an awkward call.",
     "next": "Wait for Mom’s answer first, then text Rafael. A few minutes of waiting keeps everything honest.",
     "close": "Asking only counts if you wait for the answer."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom is at work until five thirty. The rule is no friends over until she is home. At four, Rafael texts, “Can I come over? Just for an hour.” Mom would never know. Your thumb hovers over the screen.",
     "ask": "Rafael is waiting. What do you do?",
     "talk": "Which family rules are hard to keep when nobody is watching? Why do you think your parents made them?",
     "choices": {
      "later": {
       "label": "Text back, “Not till my mom’s home. Can you come at five thirty?”",
       "impact": "Keeping the rule when nobody is watching shows Mom she can trust you. You still say yes to Rafael, just later. He will probably be fine with that.",
       "next": "When Mom gets home, tell her Rafael asked. Then ask if he can come over.",
       "close": "Obeying when nobody is watching builds trust."
      },
      "sneak": {
       "label": "Tell Rafael to come and plan to have him gone before Mom is back",
       "impact": "An hour with a friend sounds fun, and saying no is awkward. But a secret feels heavy all afternoon. If Mom finds out, she may not trust you home alone.",
       "next": "Text Rafael now: “Sorry, I changed my mind. Can you come when my mom’s home?”",
       "close": "A secret yes costs more than an honest no."
      },
      "early": {
       "label": "Text Mom to ask, then tell Rafael yes before she answers",
       "impact": "Asking Mom was a good idea. But saying yes before she answers makes the question pointless. If she says no, you have a mess.",
       "next": "Wait for Mom to answer first. Then text Rafael.",
       "close": "Asking only counts if you wait for the answer."
      }
     }
    },
    "early": {
     "title": "Ask Mom first",
     "place": "Your house · after school",
     "text": "Mom is out in the backyard. Your friend Rafael calls on the tablet. “Come to my house next door!” The rule is to ask Mom before you go.",
     "ask": "Rafael is waiting. What do you do?",
     "talk": "What is a family rule you keep? Why do you think Mom or Dad made it?",
     "choices": {
      "later": {
       "label": "Say, “Wait, I have to ask my mom first”",
       "impact": "You keep the rule. Mom knows where you are. She can say yes or no.",
       "next": "Run to the backyard and ask Mom. Then call Rafael back.",
       "close": "Asking first keeps you safe."
      },
      "sneak": {
       "label": "Go next door without asking",
       "impact": "You want to play. That makes sense. But Mom does not know where you are. She gets scared.",
       "next": "Go home and tell Mom, “Sorry. Next time I will ask.”",
       "close": "Ask Mom before you go anywhere."
      },
      "early": {
       "label": "Call out to Mom, but go before she answers",
       "impact": "You tried to ask. That is good. But you left before Mom said yes or no.",
       "next": "Next time, wait for Mom to answer you.",
       "close": "Wait for the answer."
      }
     }
    },
    "high": {
     "title": "While they’re out",
     "place": "Your house · Friday night",
     "text": "Your parents are at a dinner for Dad’s work until ten, and the house rule is simple: no friends over when they’re out. At eight, Rafael texts, “Can I come over to study for the chem test? Just an hour. I’ll be gone before they’re back.” Studying is even true. You stare at the screen.",
     "ask": "Rafael is waiting. What do you do?",
     "talk": "Which of your family’s rules matter most when no one is checking? What does obeying them say about the kind of person you are becoming?",
     "choices": {
      "later": {
       "label": "Text back, “Can’t have people over tonight. Want to study by video call instead?”",
       "impact": "Keeping a rule that nobody would catch you breaking builds the kind of trust that earns more freedom later. Offering a video call still helps Rafael study. Most friends respect a clear answer.",
       "next": "Mention it to your parents tomorrow, and ask whether study sessions could be an exception with a heads-up.",
       "close": "Faithfulness when no one is checking is still faithfulness."
      },
      "sneak": {
       "label": "Tell Rafael to come over and make sure he’s gone by nine thirty",
       "impact": "It is just studying, and the rule can feel built for younger kids. But a hidden exception turns a small choice into a secret you have to manage. If your parents find out, the trust you have built takes a real hit.",
       "next": "Text him before he leaves: “Actually, I can’t tonight. Video call?”",
       "close": "Trust takes years to build and one secret to shake."
      },
      "early": {
       "label": "Text your parents to ask, then tell Rafael to head over before they reply",
       "impact": "Asking shows you respect their rule, and that matters. But inviting him before they answer turns the question into a formality. If they say no, you are stuck sending him home or breaking the rule anyway.",
       "next": "Wait for their reply before you answer Rafael. A few minutes of patience keeps the request honest.",
       "close": "Asking only means something if you wait for the answer."
      }
     }
    },
    "adult": {
     "title": "Dad’s truck",
     "place": "Your parents’ house · Thursday evening",
     "text": "You’re staying at your parents’ house this week to care for their dog while they visit Aunt Grace. Dad asked one thing before he left: nobody drives his truck. Now your friend Rafael texts, “Could I borrow your dad’s truck Saturday for my move? Two hours, tops.” Dad would never know.",
     "ask": "Rafael is waiting. What do you do?",
     "talk": "How do you honor your parents’ wishes when you are an adult and they are not around? Where is that hardest?",
     "choices": {
      "later": {
       "label": "Text back, “It’s not mine to lend. Can I help you find another way?”",
       "impact": "Respecting Dad’s one request honors the trust he placed in you, even when he would never find out. Offering other help keeps you a good friend. Rafael will likely understand a clear answer.",
       "next": "Help Rafael look for a rental or another friend’s truck, or offer to help carry boxes on Saturday.",
       "close": "Honoring a parent’s trust matters most when no one is watching."
      },
      "sneak": {
       "label": "Tell Rafael yes, as long as he fills the tank and has it back by noon",
       "impact": "Helping a friend move is a good instinct, and it seems harmless. But lending something you were asked not to lend quietly breaks your father’s trust. If anything goes wrong, you will have to explain why you went behind his back.",
       "next": "Text Rafael before Saturday: “I shouldn’t have said yes. Dad asked me not to lend it. Let me help another way.”",
       "close": "A quiet exception still breaks a promise."
      },
      "early": {
       "label": "Text Dad to ask, then tell Rafael yes before Dad replies",
       "impact": "Asking Dad is respectful, and he might even say yes. But promising Rafael before Dad answers puts you in a bind if Dad says no. It also treats his answer as a formality.",
       "next": "Tell Rafael, “I’ve asked my dad. I’ll let you know when he answers.” Then wait.",
       "close": "Asking only means something if you wait for the answer."
      }
     }
    }
   }
  },
  {
   "id": "honor-bike",
   "title": "Dad takes over",
   "place": "Garage · Saturday afternoon",
   "verse": {
    "ref": "Proverbs 23:22",
    "usfm": "PRO.23.22"
   },
   "text": "Your bike chain slipped off, and you wanted to fix it yourself. Dad comes out to help, and soon he’s holding every tool and explaining each step. “See, you loosen this first.” You were almost there. Your neck prickles, and a sharp answer is ready.",
   "ask": "Dad is mid-explanation. What do you do?",
   "alt": "In a garage, your dad talks with one hand out while you rub the back of your neck.",
   "talk": "When does a parent’s help feel like too much? How can you ask for a turn without hurting their feelings?",
   "adult": "dad",
   "scene": {
    "bg": "plain",
    "me": [
     "annoyed",
     "neck"
    ],
    "them": [
     [
      "dad",
      "talk",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "step",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Step back and let Dad fix the whole thing while you watch",
     "impact": "Letting Dad help is kind, and the bike gets fixed. But you don’t learn the part you wanted to learn. Dad might think you aren’t interested, when really you just wanted a turn.",
     "next": "Next time, ask before he starts: “Can you coach me while I do it?”",
     "close": "Asking for a turn is better than giving up on one."
    },
    {
     "id": "coach",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Thanks, Dad. Can I try the next part while you tell me what to do?”",
     "impact": "Thanking Dad first shows you value his help, and asking for a turn tells him what you really want. Most parents are glad to coach. You get the fix and the skill.",
     "next": "Listen to his tips, even the ones you think you know. Afterward, thank him and show him the bike running.",
     "close": "You can listen to Dad and still learn by doing."
    },
    {
     "id": "grab",
     "kind": "risky",
     "act": "grab",
     "label": "Grab the wrench back and say, “I know, Dad. I had it”",
     "impact": "Wanting to do it yourself is a good thing. But grabbing the tool and snapping can hurt Dad, who came out to help. He might stop offering, or decide you weren’t ready after all.",
     "next": "Say, “Sorry, Dad. I really wanted to try it myself. Will you coach me?”",
     "close": "How you ask for space matters as much as getting it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your bike chain fell off, and you wanted to fix it yourself. Dad comes to help. Soon he is holding all the tools and explaining every step. You were almost done. Your neck feels prickly.",
     "ask": "Dad is still explaining. What do you do?",
     "talk": "When does a parent’s help feel like too much? How can you ask for a turn kindly?",
     "choices": {
      "step": {
       "label": "Step back and let Dad fix it while you watch",
       "impact": "Letting Dad help is kind, and the bike gets fixed. But you don’t learn how. Dad may think you don’t care.",
       "next": "Next time, ask first, “Can you coach me while I do it?”",
       "close": "Asking for a turn beats giving up."
      },
      "coach": {
       "label": "Say, “Thanks, Dad. Can I try the next part while you tell me how?”",
       "impact": "Saying thanks shows you like his help. Asking for a turn tells him what you want. Most dads love to coach.",
       "next": "Listen to his tips. When it works, show him the bike riding.",
       "close": "You can listen to Dad and still do it yourself."
      },
      "grab": {
       "label": "Grab the wrench and say, “I know! I had it”",
       "impact": "Wanting to do it yourself is good. But grabbing and snapping can hurt Dad’s feelings. He might stop offering to help.",
       "next": "Say, “Sorry, Dad. I wanted to try it. Will you coach me?”",
       "close": "Ask for space in a kind way."
      }
     }
    },
    "early": {
     "text": "Your bike chain fell off. You want to fix it. Dad comes to help. He does it all by himself. You wanted to try.",
     "ask": "Dad is fixing it. What do you do?",
     "talk": "What do you like to try by yourself? How can you ask for a turn?",
     "choices": {
      "step": {
       "label": "Let Dad do it all",
       "impact": "The bike gets fixed. That is good. But you don’t get to learn.",
       "next": "Next time, say, “Can I try while you watch?”",
       "close": "It’s okay to ask for a turn."
      },
      "coach": {
       "label": "Say, “Thanks, Dad! Can I try the next part?”",
       "impact": "Dad smiles. He shows you how. You fix it together.",
       "next": "Show Dad your bike when it rides again.",
       "close": "Dad can help you learn."
      },
      "grab": {
       "label": "Grab the tool and say, “I can do it!”",
       "impact": "You want to try. That is good. But grabbing hurts Dad’s feelings.",
       "next": "Say, “Sorry, Dad. Can I try with you?”",
       "close": "Ask nicely for a turn."
      }
     }
    },
    "high": {
     "title": "Dad and the oil change",
     "place": "Driveway · Saturday afternoon",
     "text": "You’re changing the oil in your car for the first time, and you watched three videos to get ready. Dad comes out to help, and within minutes he has the wrench and is narrating every step. “Always loosen the plug slowly.” You had a plan, and your patience is wearing thin.",
     "ask": "Dad is mid-sentence. What do you do?",
     "talk": "How do you receive a parent’s help now that you can do more on your own? What does honoring them look like when you want independence?",
     "choices": {
      "step": {
       "label": "Hand over the job and scroll on your phone while he finishes it",
       "impact": "Letting him take over avoids friction, and the car gets done right. But you lose the skill you prepared for, and Dad may read your stepping back as disinterest rather than frustration.",
       "next": "Next time, set it up in advance: “I want to do this one myself. Can you be my backup?”",
       "close": "Asking for room is better than quietly giving it up."
      },
      "coach": {
       "label": "Say, “Thanks, Dad. Can I do the rest while you watch and stop me if I’m off?”",
       "impact": "Thanking him honors his experience, and naming what you want gives him a clear, respectful way to step back. Most parents are proud to coach a teenager who asks. You come away with the skill and his confidence in you.",
       "next": "Take his tips seriously, even the obvious ones. When you finish, ask what he would do differently.",
       "close": "Learning from a parent is part of growing past needing them."
      },
      "grab": {
       "label": "Take the wrench back and say, “Dad, I’ve watched the videos. I’ve got it”",
       "impact": "Wanting to prove you can do it is healthy. But taking the tool and dismissing him turns his offer into a contest. He may back off for good, or decide you are less ready than you think.",
       "next": "Repair it right away: “Sorry, that came out wrong. I really want to try this myself. Will you watch?”",
       "close": "The way you claim independence shows how ready you are."
      }
     }
    },
    "adult": {
     "title": "Dad and the back door",
     "place": "Your back porch · Saturday afternoon",
     "text": "Dad drove over to help you fix the sticking back door, and now he’s on his knees doing it his way, waving off your plan. “I’ve hung more doors than you’ve seen.” He’s slower than he used to be, his knees are not what they were, and you hoped to finish before dinner.",
     "ask": "Dad is already working. What do you do?",
     "talk": "How do you receive help from a parent who is getting older? Where can you honor their experience and still look out for them?",
     "choices": {
      "step": {
       "label": "Leave him to it and answer emails inside until he’s done",
       "impact": "Letting him work his way avoids a clash, and he clearly wants to be useful. But leaving him alone on his knees misses a chance to be with him, and you may worry about him the whole time.",
       "next": "Go back out and say, “I’d rather do this with you. What can I hold?”",
       "close": "Time beside a parent is part of honoring them."
      },
      "coach": {
       "label": "Say, “Teach me your way, Dad. Can I do the kneeling while you tell me what to do?”",
       "impact": "Asking him to teach honors his skill and lets him stay useful. Taking the hard physical part protects his knees without saying so. You finish faster, and you both enjoy the time together.",
       "next": "Ask him a question about a door he hung years ago. Thank him for coming over before he leaves.",
       "close": "Honoring a parent can mean learning from them and protecting them at once."
      },
      "grab": {
       "label": "Say, “Dad, I’ve got this,” and take the screwdriver from him",
       "impact": "Wanting to do it your way and spare his knees comes from a good place. But taking the tool tells him he is no longer needed, which can sting deeply as parents age. He may stop offering help altogether.",
       "next": "Make it right: “Sorry, Dad. I just worry about your knees. Will you show me how you’d do it?”",
       "close": "Protecting a parent works best when it still lets them give."
      }
     }
    }
   }
  },
  {
   "id": "honor-lunch",
   "title": "Your mom, the punchline",
   "place": "Cafeteria · lunch",
   "verse": {
    "ref": "Exodus 20:12",
    "usfm": "EXO.20.12"
   },
   "text": "At lunch, Marisol is telling how her mom made her wear a coat today. Kofi laughs and turns to you. “Your mom’s the strictest. Tell them about when she called camp to check on you.” Everyone leans in. It’s funny, but Mom was just worried, and your stomach twists.",
   "ask": "Everyone is waiting. What do you do?",
   "alt": "In a cafeteria, two friends laugh and lean in at a table while you rub the back of your neck.",
   "talk": "How do kids you know talk about their parents when the parents aren’t around? What would honoring your parents sound like then?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k3",
      "laugh",
      "down"
     ],
     [
      "k9",
      "cheeky",
      "point"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "story",
     "kind": "risky",
     "act": "joke",
     "label": "Tell the story with extra details to get the biggest laugh",
     "impact": "Getting a big laugh feels good, and the story really is funny. But making Mom the punchline paints her as silly when she was trying to care for you. It can also make it easier to see her that way at home.",
     "next": "Next time, tell a funny story about yourself instead, or one Mom would laugh at too.",
     "close": "Honor includes how you talk about your parents when they’re not there."
    },
    {
     "id": "along",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Shrug, “Nah, not today,” but laugh along at Marisol’s coat story",
     "impact": "Keeping Mom’s worried moment private is good. But laughing along still adds to a table that is poking fun at parents. You might leave lunch feeling a little uneasy.",
     "next": "Try steering the talk: “My mom’s strict, but she makes the best birthday breakfasts.”",
     "close": "You can change a conversation without making a speech."
    },
    {
     "id": "switch",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Grin and say, “That one’s my mom’s story. Want to hear how I locked us out of the house?”",
     "impact": "You keep the fun going without making Mom the joke. A story about yourself is often funnier anyway. Kofi and Marisol may not notice you changed the subject, but you will.",
     "next": "If the table keeps mocking parents, add something good: “My mom drives me crazy sometimes, but she’s pretty great.”",
     "close": "You can keep the laughs and still protect your mom."
    }
   ],
   "levels": {
    "upper": {
     "text": "At lunch, Marisol tells everyone her mom made her wear a coat today. Kofi laughs and turns to you. “Your mom is the strictest! Tell them about when she called camp to check on you.” Everyone leans in. Your stomach twists.",
     "ask": "Everyone is waiting. What do you do?",
     "talk": "How do kids talk about their parents when the parents aren’t there? What would honoring your parents sound like?",
     "choices": {
      "story": {
       "label": "Tell the story and add extra parts to make it funnier",
       "impact": "A big laugh feels good. But it makes Mom look silly when she was just worried about you. It can make it easier to see her that way at home too.",
       "next": "Next time, tell a funny story about yourself instead.",
       "close": "Honor your parents even when they’re not there."
      },
      "along": {
       "label": "Say, “Not today,” but laugh at Marisol’s mom story",
       "impact": "Keeping Mom’s story private is good. But laughing along still joins in on making fun of parents. You might feel uneasy later.",
       "next": "Try saying, “My mom’s strict, but she’s also really fun,” and share something good.",
       "close": "You can change the talk without a speech."
      },
      "switch": {
       "label": "Grin and say, “That’s my mom’s story. Want to hear how I locked us out?”",
       "impact": "The fun keeps going, but Mom is not the joke. A story about you is often funnier anyway. Your friends may not even notice the switch.",
       "next": "If they keep teasing parents, say, “My mom drives me nuts sometimes, but she’s pretty great.”",
       "close": "You can keep the laughs and still protect your mom."
      }
     }
    },
    "early": {
     "title": "The funny mom story",
     "place": "Lunch table · school day",
     "text": "Your friends laugh about their moms at lunch. Kofi says, “Tell the silly story about your mom!” Everyone looks at you. Your tummy feels funny.",
     "ask": "Your friends are waiting. What do you do?",
     "talk": "What is something nice you can say about your mom or dad?",
     "choices": {
      "story": {
       "label": "Tell the story and make Mom sound silly",
       "impact": "Your friends laugh. But Mom was just taking care of you. Making fun of her is not kind.",
       "next": "Next time, tell a funny story about you instead.",
       "close": "Talk about Mom in a kind way."
      },
      "along": {
       "label": "Say no, but laugh at the other mom stories",
       "impact": "You kept Mom’s story to yourself. That is good. But you still laughed at other moms.",
       "next": "Say one nice thing about your mom.",
       "close": "Kind words are for all moms."
      },
      "switch": {
       "label": "Say, “I have a funny story about me!”",
       "impact": "Your friends still laugh. Mom is not the joke. You told a fun story about you.",
       "next": "Tell your friends one thing you love about your mom.",
       "close": "God gave you your mom and dad."
      }
     }
    },
    "high": {
     "title": "Break room stories",
     "place": "Break room · Saturday shift",
     "text": "On break at your part-time job, your coworkers Marisol and Kofi are trading stories about their parents’ most embarrassing moments. Kofi turns to you. “Tell them about your mom calling the youth retreat to check on you.” Everyone grins. It is funny, and it was also because she was worried about you.",
     "ask": "They are waiting on you. What do you do?",
     "talk": "How do you talk about your parents when they are not around? What does honoring them look like in that kind of conversation?",
     "choices": {
      "story": {
       "label": "Tell the story, adding details to get the biggest laugh you can",
       "impact": "It is a good story, and the room wants it. But turning Mom into the punchline reduces a moment of real care to a joke about her. Stories told often enough can start to shape how you see a person.",
       "next": "Next time, offer a story where you are the one who looks ridiculous instead.",
       "close": "Honor shows up in how you talk about people who are not in the room."
      },
      "along": {
       "label": "Say, “Nah, not that one,” but keep laughing at everyone else’s",
       "impact": "Protecting your own mom’s story is a real choice. But laughing along still feeds a conversation that treats parents as material. You may leave the break feeling slightly off without knowing why.",
       "next": "Add something real: “Honestly, my mom’s overprotective, but she shows up for everything.”",
       "close": "A single honest sentence can change the tone of a room."
      },
      "switch": {
       "label": "Grin and say, “That one’s hers to tell. But I can tell you about my first day here”",
       "impact": "You keep the laughter going without spending your mom’s dignity to get it. A story about yourself usually lands just as well. Marisol and Kofi may barely notice the turn, but you will know.",
       "next": "If the parent jokes keep going, offer one good word about your mom without turning it into a lecture.",
       "close": "You can enjoy the laughs and still protect your parents."
      }
     }
    },
    "adult": {
     "title": "Venting about parents",
     "place": "Office break room · lunch",
     "text": "At a work lunch, your coworkers Marisol and Kofi are swapping stories about their aging parents, half laughing, half venting. Kofi turns to you. “Your mom calls you every single day, right? Tell them about the voicemails.” Everyone leans in. The voicemails are funny, and they are also how she copes with being alone.",
     "ask": "The table is waiting. What do you do?",
     "talk": "How do you talk about your parents to friends and coworkers? Where is the line between honest venting and dishonoring them?",
     "choices": {
      "story": {
       "label": "Play one of her rambling voicemails out loud for the table",
       "impact": "It would get a laugh, and caring for an aging parent is easier with some humor. But playing her voice for strangers exposes a private, lonely part of her life. She trusted that message to you, not to the room.",
       "next": "Keep her voicemails private. If you need to vent, choose a trusted friend and talk about your feelings, not her quirks.",
       "close": "Honor protects a parent’s dignity when they cannot."
      },
      "along": {
       "label": "Say, “Oh, you don’t want to know,” and laugh along at the other stories",
       "impact": "Not sharing her messages protects her, and that is good. But the hint still invites people to imagine the worst, and laughing along feeds a tone that makes aging parents a punchline.",
       "next": "Add something true and warm: “She calls a lot. Honestly, I’m glad I still get to hear her voice.”",
       "close": "One kind sentence can change the tone at the table."
      },
      "switch": {
       "label": "Smile and say, “She does call a lot. Honestly, I’m glad she does. How’s your dad doing, Kofi?”",
       "impact": "You stay part of the conversation while protecting your mom’s dignity. Turning the question back with real interest may open a more honest talk about how hard caring for parents can be.",
       "next": "Call your mom tonight, even briefly, and tell her one thing from your day.",
       "close": "Honor includes how you speak of your parents when they are not there."
      }
     }
    }
   }
  }
 ]
});
