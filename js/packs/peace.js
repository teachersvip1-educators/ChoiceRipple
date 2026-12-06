/* ChoiceLabs — Anger and peacemaking (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js peace */
CRData.pack({
 "topic": "peace",
 "scenarios": [
  {
   "id": "peace-bus",
   "title": "A bump on the bus",
   "place": "School bus · Monday morning",
   "verse": {
    "ref": "Proverbs 15:1",
    "usfm": "PRO.15.1"
   },
   "text": "The bus lurches, and your backpack swings into Callum’s shoulder. He spins around. “Watch it! Do you ever look where you’re going?” Heads turn. Your face gets hot, and a sharp answer is already on your tongue.",
   "ask": "Callum is glaring at you. What do you do?",
   "alt": "On a school bus, a curly-haired boy points at you with an angry face while you stand stiff in the aisle.",
   "talk": "When someone snaps at you, what do you feel like doing first? When has a calm answer changed how a moment went?",
   "scene": {
    "bg": "bus",
    "me": [
     "stung",
     "tense"
    ],
    "them": [
     [
      "k9",
      "angry",
      "point"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "snap",
     "kind": "risky",
     "act": "yell",
     "label": "Snap back, “Relax, it’s a backpack. Not everything is about you”",
     "impact": "Being yelled at for an accident stings, and wanting to hit back with words is normal. But a sharp answer usually gets a sharper one. Now two people are angry in front of the whole bus, and the argument is what everyone remembers.",
     "next": "Lower the heat with one line: “That came out harsh. I’m sorry I bumped you.” You can still say, calmly, “Yelling at me wasn’t okay.”",
     "close": "A hard answer adds fuel. A gentle one takes it away."
    },
    {
     "id": "gentle",
     "kind": "strong",
     "act": "calm",
     "label": "Take a breath and say, “Sorry, that was an accident. Are you okay?”",
     "impact": "A gentle answer is not weakness. It takes more strength than snapping back. Proverbs says gentle words cool anger down and harsh ones stir it up. When you stay calm, Callum’s anger has nothing to push against, and it often runs out.",
     "next": "Sit down and let it rest. If Callum is still short with you, you can say, “I said sorry, and I meant it,” and leave it there.",
     "close": "Gentle words can cool a hot moment."
    },
    {
     "id": "window",
     "kind": "mixed",
     "act": "ignore",
     "label": "Say nothing, drop into a seat and glare out the window the whole ride",
     "impact": "You didn’t fire back, and that kept the moment from blowing up. But the anger didn’t go anywhere. It rides along with you, and you might spend first period replaying what you wish you had said.",
     "next": "Give the anger somewhere to go. Tell God, “That made me mad.” Then, getting off the bus, try, “Sorry about the bump. Rough morning?”",
     "close": "Holding your tongue is a start. Letting the anger go finishes it."
    }
   ],
   "levels": {
    "upper": {
     "text": "The bus bumps, and your backpack swings into Callum’s shoulder. He spins around. “Watch it! Can’t you look where you’re going?” Kids turn to stare. Your face gets hot. You have a sharp answer ready.",
     "ask": "Callum is glaring at you. What do you do?",
     "talk": "What do you feel like doing when someone snaps at you? When has a calm answer helped?",
     "choices": {
      "snap": {
       "label": "Snap back, “Relax, it’s just a backpack!”",
       "impact": "Getting yelled at for an accident stings. But a sharp answer usually gets a sharper one back. Now two people are mad, and the whole bus is watching.",
       "next": "Cool it down: “That came out mean. I’m sorry I bumped you.” Say it in a calm voice.",
       "close": "A hard answer adds fuel to a fight."
      },
      "gentle": {
       "label": "Take a breath and say, “Sorry, that was an accident. Are you okay?”",
       "impact": "A gentle answer takes more strength than a sharp one. When you stay calm, Callum’s anger has nothing to push against. It often runs out.",
       "next": "Sit down and let it rest. If he is still grumpy, say, “I said sorry, and I meant it.”",
       "close": "Gentle words can cool a hot moment."
      },
      "window": {
       "label": "Say nothing, sit down and glare out the window",
       "impact": "You did not yell back, and that kept things from blowing up. But the anger is still inside you. It might ride with you all morning.",
       "next": "Tell God, “That made me mad.” Then, getting off the bus, try, “Sorry about the bump.”",
       "close": "Staying quiet is a start. Letting it go is the finish."
      }
     }
    },
    "early": {
     "text": "The bus bumps. Your backpack hits Callum. He yells, “Watch it!” Kids look at you. Your face feels hot. You feel mad.",
     "ask": "Callum looks mad. What do you do?",
     "talk": "What do you do when someone yells at you? What helps you stay calm?",
     "choices": {
      "snap": {
       "label": "Yell back, “It’s just a backpack!”",
       "impact": "Getting yelled at feels bad. But yelling back makes Callum madder. Now you are both mad.",
       "next": "Say, “Sorry I yelled. Sorry I bumped you.”",
       "close": "Yelling back makes a fight bigger."
      },
      "gentle": {
       "label": "Say, “Sorry! It was an accident. Are you okay?”",
       "impact": "You use a soft voice. That is strong. Callum’s mad feeling can get smaller.",
       "next": "Sit down. Take a slow breath. Let it go.",
       "close": "Kind words can cool a mad feeling."
      },
      "window": {
       "label": "Say nothing and look out the window, mad",
       "impact": "You do not yell back. That is good. But the mad feeling stays inside you.",
       "next": "Tell God, “I feel mad.” Then tell Callum, “Sorry I bumped you.”",
       "close": "You can tell God when you are mad."
      }
     }
    },
    "high": {
     "text": "The bus brakes hard, and your backpack swings straight into Callum’s shoulder. He turns around, loud enough for half the bus to hear. “Watch it! Do you ever look where you’re going?” Heads turn. Your face goes hot, and a comeback that would land perfectly is already on your tongue.",
     "ask": "Callum is glaring, and people are watching. What do you do?",
     "talk": "When someone snaps at you in front of people, what is your first instinct? When have you seen a calm answer change the direction of a moment?",
     "choices": {
      "snap": {
       "label": "Fire back, “Relax, it’s a backpack. Not everything is about you”",
       "impact": "Getting yelled at over an accident stings, and with an audience the urge to win the exchange is strong. But a sharp reply almost always draws a sharper one. The bump is forgotten, the argument becomes the story, and Callum’s bad morning gets worse.",
       "next": "Bring the temperature down yourself: “That came out harsh. I’m sorry I bumped you.” You can still add, calmly, “Yelling at me wasn’t okay.”",
       "close": "A harsh answer feeds the fire it was meant to win."
      },
      "gentle": {
       "label": "Take a breath and say, “Sorry, that was an accident. You okay?”",
       "impact": "Answering gently when you have a comeback ready is not weakness. It is control. Proverbs says gentle words cool anger and harsh ones stir it up, and that holds more often than you would expect. Callum’s anger has nothing to push against, so it tends to run out.",
       "next": "Sit down and let it rest. If he is still short with you, “I said sorry, and I meant it” is enough. You don’t owe him a second round.",
       "close": "Gentle is a choice that strong people make."
      },
      "window": {
       "label": "Say nothing, drop into a seat and stare out the window, fuming",
       "impact": "You didn’t fire back, and that kept a small thing from becoming a scene. But swallowed anger doesn’t disappear. It rides along with you, and you may spend first period rehearsing the lines you wish you had used.",
       "next": "Give the anger somewhere to go. Tell God plainly, “That made me furious.” Then, getting off, try, “Sorry about the bump. Rough morning?”",
       "close": "Holding your tongue is the start. Letting the anger go is the rest."
      }
     }
    },
    "adult": {
     "place": "Commuter bus · Monday morning",
     "text": "The commuter bus brakes hard, and your laptop bag swings into the shoulder of Callum, a coworker from another department. He turns around, loud enough for the whole aisle to hear. “Watch it! Do you ever look where you’re going?” Heads turn. Your face goes hot, and a sharp reply is already on your tongue.",
     "ask": "Callum is glaring, and people are watching. What do you do?",
     "talk": "When someone snaps at you in public, what is your first instinct? When have you seen a gentle answer change the direction of a moment?",
     "choices": {
      "snap": {
       "label": "Fire back, “Relax, it’s a bag. Not everything is about you”",
       "impact": "Being scolded like a child over an accident stings, and with an audience the urge to win is strong. But a sharp reply almost always draws a sharper one. The bump is forgotten, the argument becomes the story, and you will both carry it into the building you share.",
       "next": "Bring the temperature down yourself: “That came out harsh. I’m sorry I bumped you.” You can still add, calmly, “I’d rather not be shouted at.”",
       "close": "A harsh answer feeds the fire it was meant to win."
      },
      "gentle": {
       "label": "Take a breath and say, “I’m sorry, that was an accident. Are you all right?”",
       "impact": "Answering gently when a sharper line is ready is not weakness. It is self-command. Proverbs observes that gentle words cool anger and harsh ones stir it up. Callum’s irritation has nothing to push against, and you may learn that the bag was only the last thing in a hard morning.",
       "next": "Let it rest there. If you pass him at work later, a simple “Hope the day got better” closes it without reopening it.",
       "close": "Gentleness is strength under control."
      },
      "window": {
       "label": "Say nothing, take a seat and stare out the window, fuming",
       "impact": "You didn’t retaliate, and that kept a small thing from becoming a scene. But swallowed anger doesn’t disappear. It rides to work with you, and you may spend the first meeting rehearsing the lines you wish you had used.",
       "next": "Give the anger somewhere to go. Tell God plainly, “That made me furious.” Then, stepping off, try, “Sorry about the bag. Rough morning?”",
       "close": "Holding your tongue is the start. Letting the anger go is the rest."
      }
     }
    }
   }
  },
  {
   "id": "peace-fort",
   "title": "The squashed fort",
   "place": "Backyard · Saturday afternoon",
   "verse": {
    "ref": "James 1:19–20",
    "usfm": "JAS.1.19-20"
   },
   "text": "You spent all afternoon building a cardboard fort with a door that really opens. Bao, the six-year-old from next door, runs over and flops onto the roof. It caves in. He giggles, then sees your face. Your hands are shaking.",
   "ask": "Bao is staring at you. What do you do?",
   "alt": "Outside by a brick wall, a small boy with glasses shrugs with a cheeky grin while you stand with your fists tight.",
   "talk": "What does your body do when anger shows up fast? Who or what helps you calm down when something you made gets ruined?",
   "scene": {
    "bg": "brick",
    "me": [
     "angry",
     "fists"
    ],
    "them": [
     [
      "k4",
      "cheeky",
      "shrug"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "minute",
     "kind": "strong",
     "act": "walk",
     "label": "Say, “I need a minute,” walk to the back steps and breathe, then come back",
     "impact": "Walking away for a minute is not running away. It lets the anger drop before it comes out of your mouth. James says to be slow to anger, and a minute on the steps is what slow looks like.",
     "next": "When you come back, try, “That made me really mad. Want to help me fix the roof?” Then show Bao where he can sit instead.",
     "close": "Slow to anger can start with a few slow breaths."
    },
    {
     "id": "gohome",
     "kind": "risky",
     "act": "refuse",
     "label": "Shout, “You wreck everything! Go home and don’t come back”",
     "impact": "Your fort is ruined, so this kind of anger makes sense. But Bao is six, and he probably thought the roof would hold him. Words like these could stay with him a lot longer than the cardboard would have lasted.",
     "next": "Once you cool down, find Bao and say, “I was really mad, but I shouldn’t have yelled. You can help me build a new roof.”",
     "close": "You can be mad about the fort and still be kind to Bao."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "ignore",
     "label": "Mutter, “It’s fine,” and start fixing it alone with your back to Bao",
     "impact": "You kept the hurtful words in, and that matters. But “It’s fine” isn’t true, and turning your back tells Bao he did something terrible without telling him what. He might go home confused, and you are still boiling.",
     "next": "Turn around and tell him the truth in a calm voice: “I’m mad my roof got squashed. Next time, ask before you climb on it.”",
     "close": "Saying how you really feel, calmly, helps more than a tight “fine.”"
    }
   ],
   "levels": {
    "upper": {
     "text": "You spent all afternoon building a cardboard fort with a door that opens. Bao, the six-year-old from next door, runs over and flops onto the roof. It caves in. He giggles, then sees your face. Your hands shake.",
     "ask": "Bao is staring at you. What do you do?",
     "talk": "What does your body do when you get mad fast? What helps you calm down?",
     "choices": {
      "minute": {
       "label": "Say, “I need a minute,” go breathe on the steps, then come back",
       "impact": "Walking away for a minute is not running away. It lets your anger cool down before you say something. The Bible says to be slow to get angry.",
       "next": "When you come back, say, “That made me mad. Want to help me fix the roof?”",
       "close": "A few slow breaths can stop hard words."
      },
      "gohome": {
       "label": "Shout, “You wreck everything! Go home!”",
       "impact": "Your fort is ruined, so feeling mad makes sense. But Bao is only six. He probably thought the roof would hold him. Mean words can hurt him longer than the fort lasted.",
       "next": "When you feel calmer, find Bao. Say, “I was mad, but I shouldn’t have yelled. Let’s fix it together.”",
       "close": "You can be mad about the fort and still be kind to Bao."
      },
      "fine": {
       "label": "Say, “It’s fine,” and fix it alone with your back to Bao",
       "impact": "You kept mean words in, and that matters. But it’s not really fine. Bao can tell you are upset, but he doesn’t know why.",
       "next": "Turn around and say calmly, “I’m mad my roof got squashed. Next time, please ask first.”",
       "close": "Saying how you feel, calmly, helps more than “fine.”"
      }
     }
    },
    "early": {
     "text": "You made a big box fort. Bao is little. He jumps on it. The roof falls in! He giggles. You feel so mad.",
     "ask": "Bao looks at you. What do you do?",
     "talk": "What helps you calm down when you feel mad?",
     "choices": {
      "minute": {
       "label": "Say, “I need a minute,” and go breathe",
       "impact": "You walk away for a minute. You take slow breaths. Your mad feeling gets smaller.",
       "next": "Come back and say, “I was mad. Let’s fix it together.”",
       "close": "Slow breaths help mad feelings shrink."
      },
      "gohome": {
       "label": "Yell, “Go home! You ruin everything!”",
       "impact": "You feel mad, and that makes sense. But Bao is little. Yelling makes him feel very sad.",
       "next": "Tell Bao, “Sorry I yelled. You can help me fix it.”",
       "close": "You can be mad and still be kind."
      },
      "fine": {
       "label": "Say, “It’s fine,” and turn your back",
       "impact": "You don’t yell. That is good. But you are still mad. Bao does not know what is wrong.",
       "next": "Tell him, “I’m mad the roof fell. Please ask first next time.”",
       "close": "Say how you feel in a calm voice."
      }
     }
    },
    "high": {
     "title": "Paint still drying",
     "place": "Driveway · Saturday afternoon",
     "text": "You spent all afternoon painting a cardboard castle wall for the school play, and it’s drying in the driveway. Bao, the six-year-old next door, chases a ball right across it. The wall folds in half. He giggles, then sees your face. Your jaw goes tight.",
     "ask": "Bao is frozen, watching you. What do you do?",
     "talk": "When anger hits fast, what is the first thing you tend to do? What actually helps you cool down before you speak?",
     "choices": {
      "minute": {
       "label": "Say, “Give me a minute,” walk to the porch and breathe, then come back",
       "impact": "Stepping away for a minute is not avoiding the problem. It lets the anger drop before it reaches your mouth. James calls this being slow to anger, and it is a skill you build, not a personality you are born with.",
       "next": "Come back and say, “That really frustrated me. Want to help me tape it back up?” Then show Bao where the ball can go.",
       "close": "Slow to anger is a skill, and it starts with a breath."
      },
      "gohome": {
       "label": "Snap, “You wreck everything. Go home and stay there”",
       "impact": "Hours of work just got flattened, so the anger is real and reasonable. But Bao is six and was chasing a ball, not trying to ruin anything. A line like that is aimed at him, not the problem, and kids that age tend to remember it.",
       "next": "Once you’ve cooled off, go next door: “I was angry about the wall, but I shouldn’t have said that. You can help me fix it.”",
       "close": "Be angry at the problem, and gentle with the person."
      },
      "fine": {
       "label": "Mutter, “It’s fine,” and start repairing it with your back to Bao",
       "impact": "You kept the harsh words in, and that counts. But “It’s fine” is not true, and a turned back tells Bao he did something awful without telling him what. He goes home confused, and you are still boiling.",
       "next": "Turn around and say it straight but calm: “I’m frustrated the wall got wrecked. Next time, keep the ball on the grass.”",
       "close": "An honest, calm sentence beats a tight “fine.”"
      }
     }
    },
    "adult": {
     "title": "The festival sign",
     "place": "Driveway · Saturday afternoon",
     "text": "You spent all Saturday painting a large wooden sign for the church fall festival, and it is drying on the driveway. Bao, the six-year-old from next door, chases a ball right across it and leaves small shoe prints through the lettering. He giggles, then sees your face. Your jaw goes tight.",
     "ask": "Bao is frozen, watching you. What do you do?",
     "talk": "When anger rises quickly, what is your first instinct? What helps you cool down before you speak, especially around children?",
     "choices": {
      "minute": {
       "label": "Say, “Give me a minute,” walk to the porch and breathe, then come back",
       "impact": "Stepping away for a minute is not avoiding the problem. It lets the anger settle before it reaches your mouth. James calls this being slow to anger, and it is a practice, not a temperament some people are simply born with.",
       "next": "Come back and say, “That frustrated me. Want to help me paint over the footprints?” Then show Bao where the ball can go.",
       "close": "Slow to anger is a practice, and it starts with a breath."
      },
      "gohome": {
       "label": "Snap, “Look what you did. Go home and stay off my driveway”",
       "impact": "A day of work just got smudged, so the anger is real. But Bao is six and was chasing a ball, not trying to ruin anything. Words like that land on the child, not the problem, and children tend to remember how a grown-up spoke to them.",
       "next": "Once you have cooled off, walk next door: “I was upset about the sign, but I spoke too harshly. Bao can help me fix it.”",
       "close": "Be angry at the problem, and gentle with the person."
      },
      "fine": {
       "label": "Mutter, “It’s fine,” and start touching it up with your back to Bao",
       "impact": "You kept the harsh words in, and that counts. But “It’s fine” is not true, and a turned back tells Bao he did something terrible without telling him what. He goes home confused, and you keep simmering.",
       "next": "Turn around and say it plainly and calmly: “I’m frustrated about the sign. Next time, let’s keep the ball on the grass.”",
       "close": "An honest, calm sentence beats a tight “fine.”"
      }
     }
    }
   }
  },
  {
   "id": "peace-sides",
   "title": "Stuck between two friends",
   "place": "Cafeteria · lunch",
   "verse": {
    "ref": "Matthew 5:9",
    "usfm": "MAT.5.9"
   },
   "text": "Amara and Jun drop their trays at your table, both upset. Before school, Jun started a basketball game without Amara. She says he left her out on purpose. He says she walked off first. “You saw it,” Jun says. “Tell her.” Your stomach knots.",
   "ask": "They’re both waiting. What do you say?",
   "alt": "In a cafeteria, a girl with braids points angrily and a boy with twists and glasses stands with his arms crossed while you rub your neck.",
   "talk": "When two friends are fighting, what makes it hard not to pick a side? When have you helped people really hear each other?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k1",
      "angry",
      "point"
     ],
     [
      "k11",
      "annoyed",
      "crossed"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "side",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Back Jun up, “Yeah, Amara, you did walk off”",
     "impact": "Jun is your friend, and maybe you did see her walk away, so backing him up feels honest. But you only saw part of it. Amara now feels outnumbered, the fight gets bigger, and you have become part of it.",
     "next": "Step back out of the middle: “Actually, I only saw part of it. Can you two just talk to each other for a minute?”",
     "close": "Picking a side usually makes a fight bigger, not smaller."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “Leave me out of this,” and move to another table",
     "impact": "Not wanting to be stuck in the middle makes sense, and you didn’t add fuel. But your two friends are still angry, and now they are angry alone. A little help from you might have been all they needed.",
     "next": "Before you go, offer one thing: “I’m not picking a side. But I’ll sit with you both if you want to talk it out.”",
     "close": "Staying out of a fight is not the same as making peace."
    },
    {
     "id": "turns",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “I’m not picking a side. Amara, what happened for you? Then Jun gets a turn”",
     "impact": "Most fights get stuck because nobody feels heard. Giving each person a turn, while the other listens, often shows it was a mix-up and not a plan. Jesus called peacemakers blessed, and this is peacemaking at a lunch table.",
     "next": "After each turn, say back what you heard: “So you felt left out, and you thought she quit.” Then ask, “What would fix it for tomorrow?”",
     "close": "A peacemaker helps both people be heard."
    }
   ],
   "levels": {
    "upper": {
     "text": "Amara and Jun drop their lunch trays at your table. At recess, Jun started a game without Amara. She says he left her out on purpose. He says she walked away first. “You saw it,” Jun says. “Tell her.” Your stomach knots.",
     "ask": "They’re both waiting. What do you say?",
     "talk": "Why is it hard not to pick a side when friends fight? When have you helped friends make up?",
     "choices": {
      "side": {
       "label": "Agree with Jun, “Yeah, Amara, you did walk away”",
       "impact": "Jun is your friend, and maybe you did see her leave. But you only saw part of it. Now Amara feels ganged up on, and the fight gets bigger.",
       "next": "Say, “Actually, I only saw part of it. Can you two talk to each other?”",
       "close": "Picking a side usually makes a fight bigger."
      },
      "leave": {
       "label": "Say, “Leave me out of it,” and move to another table",
       "impact": "Not wanting to be in the middle makes sense. You didn’t make it worse. But your friends are still mad, and now they are mad alone.",
       "next": "Before you go, say, “I won’t pick a side, but I’ll help you talk it out.”",
       "close": "Staying out of a fight is not the same as making peace."
      },
      "turns": {
       "label": "Say, “I won’t pick a side. Amara, what happened? Then Jun gets a turn”",
       "impact": "Fights get stuck when nobody feels heard. Taking turns to talk can show it was a mix-up. Jesus said peacemakers are blessed.",
       "next": "After each turn, say what you heard: “So you felt left out.” Then ask, “What can we do tomorrow?”",
       "close": "A peacemaker helps both friends be heard."
      }
     }
    },
    "early": {
     "text": "Amara and Jun are mad. Amara says Jun left her out at recess. Jun says she walked away. Jun says, “Tell her I’m right!” Your tummy feels tight.",
     "ask": "They both look at you. What do you do?",
     "talk": "What can you do when two friends are mad at each other?",
     "choices": {
      "side": {
       "label": "Say, “Jun is right. You walked away”",
       "impact": "You want to help Jun. But you only saw a little part. Now Amara feels alone, and the fight gets bigger.",
       "next": "Say, “I only saw a little. Can you two talk?”",
       "close": "Picking a side makes a fight bigger."
      },
      "leave": {
       "label": "Say, “Not my problem,” and sit somewhere else",
       "impact": "You stay out of the fight. That is okay. But your friends are still mad and sad.",
       "next": "Say, “I won’t pick a side. But I can help you talk.”",
       "close": "Helping friends make up is a kind thing to do."
      },
      "turns": {
       "label": "Say, “Amara talks first, then Jun gets a turn”",
       "impact": "Each friend gets to talk. Each friend gets to listen. Now they can understand each other.",
       "next": "Ask them, “How can we fix it for next time?”",
       "close": "Jesus is glad when you help friends make up."
      }
     }
    },
    "high": {
     "text": "Amara and Jun set their trays down at your table without looking at each other. This morning Jun organized a pickup basketball game, and Amara wasn’t in it. She says he cut her out on purpose. He says she bailed first. “You were there,” Jun says. “Tell her.”",
     "ask": "They’re both waiting on you. What do you say?",
     "talk": "When friends are in conflict, what pulls you toward taking a side? When have you seen someone help two people actually hear each other?",
     "choices": {
      "side": {
       "label": "Back Jun up, “Honestly, Amara, you did walk off”",
       "impact": "Jun is your friend, and you may really have seen her leave, so it feels like simple honesty. But you saw one slice of it. Amara now feels outnumbered, the conflict hardens, and you have quietly become part of it.",
       "next": "Step back out: “Actually, I only saw part of it. Can you two talk to each other instead of through me?”",
       "close": "Taking a side rarely ends a fight. It usually adds a player."
      },
      "leave": {
       "label": "Say, “I’m not doing this,” and take your tray to another table",
       "impact": "Refusing to be pulled into the middle is understandable, and you didn’t add fuel. But two people you care about are still angry, now with nobody helping them find a way out. A small push from you might have been enough.",
       "next": "Before you leave, offer something: “I’m not choosing sides. But I’ll stay if you want to actually talk it through.”",
       "close": "Staying out of a fight is not the same as making peace."
      },
      "turns": {
       "label": "Say, “I’m not picking sides. Amara, what happened for you? Then Jun gets a turn”",
       "impact": "Conflicts stall when nobody feels heard. A turn each, with the other actually listening, often reveals a misunderstanding rather than a plan. Jesus called peacemakers blessed, and this is what that looks like at a lunch table.",
       "next": "Reflect back each side: “So you felt cut out, and you thought she left.” Then ask, “What would make tomorrow different?”",
       "close": "A peacemaker makes room for both people to be heard."
      }
     }
    },
    "adult": {
     "place": "Break room · lunch",
     "text": "Amara and Jun, two coworkers you are close to, sit down at your lunch table without looking at each other. This morning Jun held a planning meeting, and Amara wasn’t invited. She says he left her out on purpose. He says she skipped the last two. “You were there,” Jun says. “Tell her.”",
     "ask": "They’re both waiting on you. What do you say?",
     "talk": "When friends or colleagues are in conflict, what pulls you toward a side? Where have you seen God use someone as a peacemaker?",
     "choices": {
      "side": {
       "label": "Back Jun up, “To be fair, Amara, you missed the last two”",
       "impact": "Jun is your friend, and what he says may be accurate, so it feels like simple honesty. But you know only part of the story. Amara now feels outnumbered, the conflict hardens, and you have quietly become part of it at work.",
       "next": "Step back out: “Actually, I only know part of it. Could you two talk directly instead of through me?”",
       "close": "Taking a side rarely ends a fight. It usually adds a player."
      },
      "leave": {
       "label": "Say, “I’m staying out of this,” and take your lunch back to your desk",
       "impact": "Refusing to be pulled into office conflict is understandable, and you didn’t add fuel. But two people you care about are still angry, with nobody helping them find a way out. A small nudge from you might have been enough.",
       "next": "Before you go, offer something: “I’m not choosing sides. But I’ll stay if you want to talk it through.”",
       "close": "Staying out of a fight is not the same as making peace."
      },
      "turns": {
       "label": "Say, “I’m not taking sides. Amara, how did it look to you? Then Jun gets a turn”",
       "impact": "Conflicts stall when nobody feels heard. A turn each, with the other genuinely listening, often reveals a misunderstanding rather than a slight. Jesus called peacemakers blessed, and this is what that can look like over lunch at work.",
       "next": "Reflect back each side: “So you felt excluded, and you felt let down.” Then ask, “What would help next week?”",
       "close": "A peacemaker makes room for both people to be heard."
      }
     }
    }
   }
  },
  {
   "id": "peace-door",
   "title": "Light under his door",
   "place": "Your bedroom · bedtime",
   "verse": {
    "ref": "Ephesians 4:26",
    "usfm": "EPH.4.26"
   },
   "text": "At dinner, you and your brother Mateo argued about whose turn it was to do the dishes. It got loud, and you both said mean things. Now the house is quiet. You can see the light under his door across the hall. Your chest still feels tight.",
   "ask": "It’s almost lights out. What do you do?",
   "alt": "In a bedroom at night, a boy with spiky hair stands in the doorway with his arms crossed while you hug your own arms.",
   "talk": "What do you usually do when you go to bed still upset with someone? What helps you take the first step?",
   "scene": {
    "bg": "room",
    "me": [
     "regret",
     "hug"
    ],
    "them": [
     [
      "k2",
      "annoyed",
      "crossed"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "notebook",
     "kind": "mixed",
     "act": "write",
     "label": "Write down everything you’re mad about in your notebook, then turn off the light",
     "impact": "Getting the anger out of your head and onto paper is a healthy move, and it can help you sleep. But Mateo doesn’t know any of it, and tomorrow you both wake up still on opposite sides.",
     "next": "Read what you wrote and pick one line worth saying out loud. Tomorrow at breakfast, try, “Can we talk about last night?”",
     "close": "Writing it down helps. Talking it through helps more."
    },
    {
     "id": "knock",
     "kind": "strong",
     "act": "kind",
     "label": "Knock on his door and say, “I don’t want to go to sleep mad. Can we be okay?”",
     "impact": "Going first is hard, especially when you think he started it. But Ephesians says not to let the sun go down while you are still angry. A short knock tonight can save days of cold silence, and Mateo might feel the same way.",
     "next": "If he’s willing, you can each say one thing you wish had gone differently. If he isn’t ready, say, “Okay. Good night,” and try again tomorrow.",
     "close": "Going first is a kind of strength."
    },
    {
     "id": "replay",
     "kind": "risky",
     "act": "worry",
     "label": "Lie awake planning what you’ll say tomorrow to finally win the argument",
     "impact": "Wanting to be proven right is normal, especially when you feel wronged. But replaying the fight keeps you angry and awake. By morning, the dishes argument has grown into something much bigger in your head.",
     "next": "Stop the replay with a short prayer: “God, I’m still mad. Help me want peace more than winning.” Then knock on Mateo’s door in the morning.",
     "close": "Winning an argument can cost more than it’s worth."
    }
   ],
   "levels": {
    "upper": {
     "text": "At dinner, you and your brother Mateo argued about whose turn it was to do dishes. It got loud. You both said mean things. Now it is bedtime. You can see the light under his door. Your chest still feels tight.",
     "ask": "It’s almost lights out. What do you do?",
     "talk": "What do you do when you go to bed upset with someone? What helps you make the first move?",
     "choices": {
      "notebook": {
       "label": "Write in your notebook why you’re mad, then turn off the light",
       "impact": "Writing your anger down is a healthy idea. It can help you sleep. But Mateo doesn’t know how you feel, and tomorrow you are still not okay.",
       "next": "Pick one thing you wrote that is worth saying. At breakfast, ask, “Can we talk about last night?”",
       "close": "Writing it down helps. Talking it out helps more."
      },
      "knock": {
       "label": "Knock and say, “I don’t want to go to sleep mad. Can we be okay?”",
       "impact": "Going first is hard, especially if you think he started it. The Bible says not to stay angry until the sun goes down. Mateo might feel the same way.",
       "next": "Take turns saying one thing you wish went differently. If he isn’t ready, say, “Okay. Good night.”",
       "close": "Going first takes strength."
      },
      "replay": {
       "label": "Lie awake planning what you’ll say tomorrow to win",
       "impact": "Wanting to be right is normal. But going over the fight keeps you mad and awake. By morning, the fight feels even bigger.",
       "next": "Pray, “God, I’m still mad. Help me want peace more than winning.” Then talk to Mateo in the morning.",
       "close": "Winning a fight can cost more than it’s worth."
      }
     }
    },
    "early": {
     "text": "You and your brother Mateo had a fight at dinner. You both said mean things. Now it is bedtime. You still feel mad inside.",
     "ask": "It is time for bed. What do you do?",
     "talk": "What can you do if you still feel mad at bedtime?",
     "choices": {
      "notebook": {
       "label": "Draw a mad picture, then go to sleep",
       "impact": "Drawing helps your mad feeling come out. That is good. But Mateo does not know how you feel.",
       "next": "In the morning, say, “Can we talk about last night?”",
       "close": "Drawing helps. Talking helps more."
      },
      "knock": {
       "label": "Knock and ask, “Can we be okay now?”",
       "impact": "Going first is hard. But it helps you both feel better. Now you can sleep in peace.",
       "next": "Give Mateo a hug if he wants one. Say, “Good night.”",
       "close": "Going first is brave and kind."
      },
      "replay": {
       "label": "Stay awake thinking of mean things to say",
       "impact": "You want to win. That makes sense. But thinking about the fight keeps you mad. It is hard to sleep.",
       "next": "Tell God, “I’m mad. Help me make up with Mateo.”",
       "close": "You can tell God when you feel mad."
      }
     }
    },
    "high": {
     "place": "Your bedroom · late at night",
     "text": "At dinner, you and your brother Mateo got into it over who gets the car this weekend. It got loud, and you both said things that were meant to land. Now the house is quiet. The light is still on under his door across the hall, and your chest is still tight.",
     "ask": "It’s getting late. What do you do?",
     "talk": "What do you usually do when you go to bed still angry at someone? What makes going first so hard for you?",
     "choices": {
      "notebook": {
       "label": "Write out everything you’re angry about in your journal, then turn off the light",
       "impact": "Getting the anger out of your head and onto paper is a healthy move, and it may help you sleep. But Mateo doesn’t know any of it, and tomorrow you both wake up still dug in, with the weekend still unsettled.",
       "next": "Reread it and find the one sentence worth actually saying. At breakfast, try, “Can we figure out the car thing without yelling?”",
       "close": "Writing it down helps. Saying it to him helps more."
      },
      "knock": {
       "label": "Knock and say, “I don’t want to go to sleep like this. Can we be okay?”",
       "impact": "Going first is hard, especially when you are fairly sure he started it. But Ephesians says not to let the sun go down on your anger. One knock tonight can head off days of cold silence, and Mateo may be lying there feeling the same.",
       "next": "If he’s open, each of you say one thing you’d take back. Sort out the car tomorrow. If he isn’t ready, “Okay, good night” is enough for now.",
       "close": "Going first is not losing. It is leading."
      },
      "replay": {
       "label": "Lie awake drafting the argument you’ll make tomorrow to finally win",
       "impact": "Wanting to be proven right is natural, especially when you feel wronged. But rehearsing the fight keeps your anger fed and your mind awake. By morning, an argument about a car has grown into a case against your brother.",
       "next": "Interrupt the replay with an honest prayer: “God, I’m still angry. Help me want peace more than winning.” Then talk to Mateo in the morning.",
       "close": "Winning an argument can cost more than it’s worth."
      }
     }
    },
    "adult": {
     "place": "Your home · late at night",
     "text": "Your brother Mateo is staying with you for the holidays. At dinner, the two of you argued about how to plan your mother’s seventieth birthday, and it got loud in front of everyone. Now the house is quiet. The light is still on under the guest room door, and your chest is still tight.",
     "ask": "It’s getting late. What do you do?",
     "talk": "What do you usually do when you go to bed angry with someone you love? What makes going first hard for you?",
     "choices": {
      "notebook": {
       "label": "Write out everything you’re angry about in your journal, then turn off the light",
       "impact": "Getting the anger out of your head and onto paper is a healthy practice, and it may help you sleep. But Mateo doesn’t know any of it, and tomorrow you both wake up still dug in, with the birthday plans still unsettled.",
       "next": "Reread it and find the one sentence worth saying. At breakfast, try, “Can we plan Mom’s party without a repeat of last night?”",
       "close": "Writing it down helps. Saying it to him helps more."
      },
      "knock": {
       "label": "Knock on the guest room door and say, “I don’t want to go to sleep like this. Can we talk?”",
       "impact": "Going first is hard, especially when you believe he started it. But Ephesians says not to let the sun go down on your anger. One knock tonight can spare the whole visit a cold silence, and Mateo may be lying awake feeling the same.",
       "next": "If he’s open, each of you name one thing you would take back. Leave the party details for daylight. If he isn’t ready, “Good night” is enough.",
       "close": "Going first is not losing. It is leading."
      },
      "replay": {
       "label": "Lie awake building the case you’ll make tomorrow to finally settle it",
       "impact": "Wanting to be proven right is natural, especially with a sibling who knows exactly where to press. But rehearsing the argument keeps your anger fed and your mind awake. By morning, a disagreement about a party has become a verdict on your brother.",
       "next": "Interrupt the replay with an honest prayer: “God, I’m still angry. Help me want peace more than winning.” Then find Mateo over coffee.",
       "close": "Winning an argument can cost more than it’s worth."
      }
     }
    }
   }
  },
  {
   "id": "peace-trip",
   "title": "No call on the trip",
   "place": "Soccer field · Saturday game",
   "verse": {
    "ref": "Proverbs 16:32",
    "usfm": "PRO.16.32"
   },
   "text": "You’re racing toward the goal when Sienna hooks your ankle, and you hit the grass. No whistle. The ref waves play on. Sienna jogs past with a little smirk. Your knees sting, and your heart is pounding.",
   "ask": "Play is moving on. What do you do?",
   "alt": "On a sports field, a girl in a jersey stands with her hands on her hips and a smirk while you clench your fists.",
   "talk": "What do you do with anger in the middle of a game? Who do you know that stays calm when things feel unfair?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "angry",
     "fists"
    ],
    "them": [
     [
      "k12",
      "smirk",
      "hip"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "nextplay",
     "kind": "strong",
     "act": "breathe",
     "label": "Breathe out hard, clap once, say “Next play,” and sprint back into position",
     "impact": "That trip was unfair, and being angry is fair. But Proverbs says controlling your temper is stronger than conquering a city. Putting the anger into your next run keeps you in the game.",
     "next": "At the next break, tell Coach calmly what happened, so Coach can talk to the ref if it keeps happening.",
     "close": "Self-control is a kind of strength."
    },
    {
     "id": "shout",
     "kind": "risky",
     "act": "yell",
     "label": "Jump up and shout at Sienna, “You did that on purpose! Watch yourself!”",
     "impact": "Getting tripped with no call is maddening, and wanting to shout makes sense. But shouting usually gets you the yellow card, not her. Now the story is your outburst, and Sienna got exactly the reaction she was hoping for.",
     "next": "Take a breath, get back to your position, and tell the ref calmly, “Sorry. I was frustrated.” Tell Coach about the trip at the break.",
     "close": "Shouting back gives the other person the win."
    },
    {
     "id": "sulk",
     "kind": "mixed",
     "act": "silent",
     "label": "Say nothing, but stop running hard and sulk for the rest of the half",
     "impact": "Holding back the shout kept you out of trouble, and that took effort. But the anger didn’t leave. It moved into your legs, and your team plays a person short while you stew.",
     "next": "Shake it out with a short prayer: “God, that wasn’t fair. Help me let it go and play.” Then chase the very next ball.",
     "close": "Let the anger go, so you can get back in the game."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are running toward the goal when Sienna hooks your ankle. You fall onto the grass. The ref doesn’t blow the whistle. Sienna jogs past with a little smirk. Your knees sting, and your heart is pounding.",
     "ask": "The game keeps going. What do you do?",
     "talk": "What do you do with mad feelings during a game? Who do you know who stays calm when things are unfair?",
     "choices": {
      "nextplay": {
       "label": "Breathe out hard, clap once, say “Next play,” and run back",
       "impact": "That trip was unfair, and you have a right to be mad. But the Bible says staying in control is stronger than winning a battle. Using that energy keeps you in the game.",
       "next": "At the break, tell Coach calmly what happened. Coach can talk to the ref.",
       "close": "Self-control is a kind of strength."
      },
      "shout": {
       "label": "Jump up and shout, “You did that on purpose!”",
       "impact": "Getting tripped with no call is so frustrating. But shouting might get you in trouble, not her. And Sienna gets the reaction she wanted.",
       "next": "Take a breath and get back in your spot. At the break, tell Coach about the trip.",
       "close": "Shouting back gives the other person the win."
      },
      "sulk": {
       "label": "Say nothing, but stop running hard for the rest of the half",
       "impact": "You didn’t shout, and that took effort. But the anger is still inside. Now your team is missing your best playing.",
       "next": "Pray, “God, that wasn’t fair. Help me let it go.” Then chase the next ball.",
       "close": "Let the anger go so you can play again."
      }
     }
    },
    "early": {
     "text": "You are running with the ball. Sienna trips you. You fall down. Nobody stops the game. Sienna smiles a little. You feel so mad!",
     "ask": "The game keeps going. What do you do?",
     "talk": "What helps you calm down when a game feels unfair?",
     "choices": {
      "nextplay": {
       "label": "Take a big breath and run back to play",
       "impact": "That was not fair. It is okay to feel mad. A big breath helps you keep playing.",
       "next": "At the break, tell Coach what happened.",
       "close": "Staying calm is strong."
      },
      "shout": {
       "label": "Yell at Sienna, “You did that on purpose!”",
       "impact": "Getting tripped feels bad. But yelling can get you in trouble. It does not fix the trip.",
       "next": "Take a breath. Tell Coach about it at the break.",
       "close": "Yelling does not make things fair."
      },
      "sulk": {
       "label": "Stay quiet, but stop trying in the game",
       "impact": "You don’t yell. That is good. But you are still mad, and you stop having fun.",
       "next": "Tell God, “That wasn’t fair.” Then run after the ball.",
       "close": "Let the mad feeling go and play."
      }
     }
    },
    "high": {
     "place": "Soccer field · Friday night game",
     "text": "You’re through on goal when Sienna hooks your ankle from behind, and you go down hard. No whistle. The ref waves play on. Sienna jogs past with a small smirk, and somebody in the stands laughs. Your knees sting, your pulse is pounding, and you want to get even.",
     "ask": "Play is already moving. What do you do?",
     "talk": "What does your anger tend to do in competition? Who have you watched handle unfairness with real self-control?",
     "choices": {
      "nextplay": {
       "label": "Exhale hard, clap once, say “Next play,” and sprint back into position",
       "impact": "That foul was real, and being angry about it is legitimate. But Proverbs puts the person who rules their own temper above someone who takes a city. Turning that adrenaline into your next run keeps you in the game and out of the ref’s notebook.",
       "next": "At the next stoppage, tell your captain or Coach calmly what happened. Let them raise it with the ref if it keeps up.",
       "close": "Self-control is strength that doesn’t need an audience."
      },
      "shout": {
       "label": "Get up and shout at Sienna, “That was on purpose, and everyone saw it!”",
       "impact": "Getting taken down with no call is infuriating, and the urge to answer it is strong. But refs see the reaction, not the cause. You are the one who gets carded, and Sienna gets exactly the response she was hoping for.",
       "next": "Reset quickly. Get back in position and tell the ref calmly, “My mistake. I was frustrated.” Raise the trip through Coach at the break.",
       "close": "Losing your temper hands the other side the win."
      },
      "sulk": {
       "label": "Say nothing, but stop pressing and coast for the rest of the half",
       "impact": "Swallowing the shout kept you out of trouble, and that took discipline. But the anger didn’t leave. It moved into your legs, and your team effectively plays a person down while you stew.",
       "next": "Release it on purpose with a short prayer, “God, that wasn’t fair. Help me let it go,” then go hard after the very next ball.",
       "close": "Let the anger go, so you can get back in the game."
      }
     }
    },
    "adult": {
     "place": "Rec league field · Saturday morning",
     "text": "In your Saturday rec league game, you’re through on goal when Sienna, a defender on the other team, hooks your ankle, and you go down hard. The volunteer ref waves play on. Sienna jogs past with a small smirk. Your knees sting, your pulse is pounding, and you badly want to get even.",
     "ask": "Play is already moving. What do you do?",
     "talk": "What does your anger tend to do when something is unfair? Who have you seen handle unfairness with real self-control?",
     "choices": {
      "nextplay": {
       "label": "Exhale hard, clap once, say “Next play,” and jog back into position",
       "impact": "That foul was real, and being angry about it is legitimate. But Proverbs puts the person who rules their own temper above someone who takes a city. Turning the adrenaline into your next run keeps a friendly league friendly.",
       "next": "At halftime, mention it to Sienna directly and calmly, or to the league organizer if it keeps happening.",
       "close": "Self-control is strength that doesn’t need an audience."
      },
      "shout": {
       "label": "Get up and shout at Sienna, “That was on purpose, and everyone saw it!”",
       "impact": "Getting taken down with no call is infuriating, and the urge to answer it is strong. But in a weekend league, a shouting match can sour the game for both teams. The ref sees the reaction, not the cause, and Sienna gets the response she wanted.",
       "next": "Reset quickly. Get back in position and tell the ref, “Sorry, I was frustrated.” If it keeps happening, talk to the league organizer later.",
       "close": "Losing your temper hands the other side the win."
      },
      "sulk": {
       "label": "Say nothing, but stop pressing and coast for the rest of the half",
       "impact": "Swallowing the shout kept the game civil, and that took discipline. But the anger didn’t leave. It settled into your legs, your teammates are a player short, and you may carry the grudge long after the final whistle.",
       "next": "Release it on purpose with a short prayer, “God, that wasn’t fair. Help me let it go,” then go hard after the very next ball.",
       "close": "Let the anger go, so you can get back in the game."
      }
     }
    }
   }
  },
  {
   "id": "peace-controller",
   "title": "One controller, two kids",
   "place": "Living room · after school",
   "verse": {
    "ref": "Proverbs 15:18",
    "usfm": "PRO.15.18"
   },
   "text": "Your little sister Zara and little brother Kai are both yanking on the one game controller, screaming, “It’s my turn!” Mom is on a work call in the next room with the door shut. The noise is getting louder, and so is the pounding in your head.",
   "ask": "Mom asked you to keep things calm. What do you do?",
   "alt": "In a living room, a girl with two buns angrily holds a controller away from a shouting boy who reaches for it while you hold your head.",
   "talk": "What helps you stay calm when people around you are fighting? When have you helped two people settle something fairly?",
   "scene": {
    "bg": "home",
    "me": [
     "overwhelmed",
     "headHold"
    ],
    "them": [
     [
      "k8",
      "angry",
      "keepAway",
      "controller"
     ],
     [
      "k5",
      "shout",
      "reach"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "grab",
     "kind": "risky",
     "act": "grab",
     "label": "Grab the controller and yell, “Nobody gets it! Both of you go away!”",
     "impact": "You are trying to stop the noise before Mom’s call is ruined, and that makes sense. But grabbing and yelling adds a third angry voice. Now Zara and Kai are mad at you too, and the fight is louder, not quieter.",
     "next": "Lower your voice and start over: “Sorry I yelled. Let’s figure out turns.” Then set a timer so it’s fair.",
     "close": "A calm voice settles a fight faster than a loud one."
    },
    {
     "id": "lether",
     "kind": "mixed",
     "act": "giveIn",
     "to": 1,
     "label": "Tell Kai, “Just let her have it,” since he usually gives in first",
     "impact": "It works fast, and the house gets quiet for Mom’s call. But Kai learns that the loudest person wins, and he is likely still upset. The fight might start again in ten minutes, this time over something else.",
     "next": "Check in with Kai: “That wasn’t really fair to you. You get the next turn, and it’ll be a long one.”",
     "close": "Quiet is not always the same as peace."
    },
    {
     "id": "timer",
     "kind": "strong",
     "act": "share",
     "label": "Kneel down and say quietly, “Ten minutes each. I’ll set a timer and flip a coin for who starts”",
     "impact": "A quiet voice is hard to argue with, and a timer makes turns fair without anyone having to win. Proverbs says a hot temper stirs up fights and a patient person calms them. You just became the patient person in the room.",
     "next": "Give the one who is waiting a job, like watching the timer or picking the next level. After her call, tell Mom how you handled it.",
     "close": "A patient person can calm a whole room."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your little sister Zara and little brother Kai are both pulling on the game controller. They are screaming, “It’s my turn!” Mom is on a work call in the next room. Your head is starting to pound.",
     "ask": "Mom asked you to keep things calm. What do you do?",
     "talk": "What helps you stay calm when others are fighting? When have you helped settle something fairly?",
     "choices": {
      "grab": {
       "label": "Grab the controller and yell, “Nobody gets it! Go away!”",
       "impact": "You want the noise to stop before Mom’s call is ruined. But grabbing and yelling adds one more angry voice. Now Zara and Kai are mad at you too.",
       "next": "Use a quieter voice: “Sorry I yelled. Let’s take turns.” Then set a timer.",
       "close": "A calm voice settles a fight faster than a loud one."
      },
      "lether": {
       "label": "Tell Kai, “Just let her have it,” since he usually gives up first",
       "impact": "It gets quiet fast, and Mom can finish her call. But Kai learns that the loudest person wins. He might still be upset, and the fight could start again soon.",
       "next": "Tell Kai, “That wasn’t fair to you. You get the next turn.”",
       "close": "Quiet is not always the same as peace."
      },
      "timer": {
       "label": "Say quietly, “Ten minutes each. I’ll set a timer and flip a coin for who starts”",
       "impact": "A quiet voice is hard to fight with. A timer makes turns fair, so no one has to win. The Bible says a patient person calms a fight.",
       "next": "Give the one who is waiting a job, like watching the timer. Tell Mom after her call how it went.",
       "close": "A patient person can calm a whole room."
      }
     }
    },
    "early": {
     "text": "Zara and Kai both want the game controller. They pull and yell. Mom is on the phone for work. The noise makes your head hurt.",
     "ask": "Mom said to keep it calm. What do you do?",
     "talk": "What can you do when two people want the same thing?",
     "choices": {
      "grab": {
       "label": "Grab it and yell, “Nobody gets it!”",
       "impact": "You want it to be quiet. But yelling makes it louder. Now they are mad at you too.",
       "next": "Say softly, “Sorry I yelled. Let’s take turns.”",
       "close": "A soft voice helps a fight stop."
      },
      "lether": {
       "label": "Tell Kai, “Just let her have it”",
       "impact": "It gets quiet fast. But it is not fair to Kai. He still feels sad.",
       "next": "Tell Kai, “You can have the next turn.”",
       "close": "Quiet is not always fair."
      },
      "timer": {
       "label": "Say softly, “Let’s take turns. I’ll set a timer”",
       "impact": "Taking turns is fair. Your soft voice helps them calm down. Now everyone gets a turn.",
       "next": "Let the one who is waiting watch the timer.",
       "close": "God helps you be calm and fair."
      }
     }
    },
    "high": {
     "text": "You’re watching your younger siblings, Zara and Kai, while Mom finishes a work call behind a closed door. They are both yanking on the one game controller, shouting, “It’s my turn!” The volume keeps climbing, and so does the pounding behind your eyes.",
     "ask": "You’re in charge for now. What do you do?",
     "talk": "How do you stay steady when you’re the one who has to calm other people down? When have you helped settle something fairly?",
     "choices": {
      "grab": {
       "label": "Grab the controller and shout, “Nobody gets it! Both of you, out!”",
       "impact": "You are trying to protect Mom’s call, and that matters. But grabbing and shouting adds a third angry voice to the room. Now Zara and Kai are united against you, and the noise is worse than when you started.",
       "next": "Reset your voice: “Okay, I shouldn’t have yelled. Let’s figure out turns.” Then set a timer, so the clock makes the rules instead of you.",
       "close": "A calm voice settles a fight faster than a loud one."
      },
      "lether": {
       "label": "Tell Kai, “Just let her have it,” since he usually caves first",
       "impact": "It works, and the house goes quiet in time for Mom’s call. But Kai learns that whoever pushes hardest wins, and that lesson tends to come back. The fight has been postponed, not settled.",
       "next": "Circle back to Kai privately: “That wasn’t fair to you. Next turn is yours, and it’s a long one.”",
       "close": "Quiet is not always the same as peace."
      },
      "timer": {
       "label": "Crouch down and say quietly, “Ten minutes each. Timer’s set. Coin flip for who starts”",
       "impact": "A quiet voice is hard to escalate against, and a timer makes turns fair without anyone having to win. Proverbs says a hot temper stirs up conflict while patience calms a quarrel. You just chose to be the patient one in the room.",
       "next": "Give whoever is waiting a job, like running the timer or choosing the next level. Afterward, let Mom know how it went.",
       "close": "A patient person can lower the temperature of a whole room."
      }
     }
    },
    "adult": {
     "place": "Living room · working from home",
     "text": "You’re working from home, and your two children, Zara and Kai, are both yanking on the one game controller, shouting, “It’s my turn!” You have a video call in four minutes. Your shoulders are up around your ears, and the pounding behind your eyes is getting worse.",
     "ask": "Your call starts in four minutes. What do you do?",
     "talk": "How do you stay steady when you’re the one who has to calm everyone else down? Where have you seen patience change a home?",
     "choices": {
      "grab": {
       "label": "Grab the controller and shout, “Nobody gets it! Both of you, out!”",
       "impact": "You are trying to protect your call, and the pressure is real. But grabbing and shouting adds the loudest voice in the room. Now both children are upset with you, and they learn that the way to end a conflict is to overpower it.",
       "next": "Reset your voice: “I shouldn’t have yelled. Let’s figure out turns.” Then set a timer, so the clock decides instead of your mood.",
       "close": "A calm voice settles a fight faster than a loud one."
      },
      "lether": {
       "label": "Tell Kai, “Just let her have it,” since he usually gives in first",
       "impact": "It works, and the house goes quiet in time for your call. But Kai learns that whoever pushes hardest wins, and that lesson tends to come back. The fight has been postponed, not settled.",
       "next": "After the call, sit with Kai: “That wasn’t fair to you. You get the next turn, and a long one.”",
       "close": "Quiet is not always the same as peace."
      },
      "timer": {
       "label": "Kneel down and say quietly, “Ten minutes each. Timer’s set. Coin flip for who starts”",
       "impact": "A quiet voice is hard to escalate against, and a timer makes turns fair without anyone having to win. Proverbs says a hot temper stirs up conflict while patience calms a quarrel. Your children are also watching how a grown-up handles a fight.",
       "next": "Give whoever is waiting a job, like running the timer. After your call, thank them both for working it out.",
       "close": "A patient person can lower the temperature of a whole room."
      }
     }
    }
   }
  },
  {
   "id": "peace-caps",
   "title": "All caps, not sent",
   "place": "Kitchen table · after dinner",
   "verse": {
    "ref": "Psalm 4:4",
    "usfm": "PSA.4.4"
   },
   "text": "Your friends are planning Saturday in the group chat, and you suggest the roller rink. Gabriel replies, “Worst idea ever lol.” Two people add laughing faces. Your face burns, and your thumbs are already typing in all caps.",
   "ask": "Your finger is over Send. What do you do?",
   "alt": "At a kitchen table, you look at a phone by yourself while message bubbles pop up around you.",
   "talk": "What do you do when a message makes you angry? What helps you wait before you answer?",
   "scene": {
    "bg": "home",
    "me": [
     "angry",
     "phone",
     "phone"
    ],
    "them": [],
    "extra": "chat"
   },
   "choices": [
    {
     "id": "wait",
     "kind": "strong",
     "act": "think",
     "label": "Delete the reply, put the phone face down, and wait until you’re calm to answer",
     "impact": "Once a message is read, you can’t take it back. Psalm 4 says to be angry without doing wrong, and to get quiet before you act. A few minutes away lets you choose words you’ll still agree with tomorrow.",
     "next": "Later, message Gabriel on his own: “That comment stung. I was excited about that idea.” You can also suggest a different plan in the group.",
     "close": "Waiting to answer keeps you in charge of your words."
    },
    {
     "id": "send",
     "kind": "risky",
     "act": "post",
     "label": "Hit Send on your all-caps reply about Gabriel’s ideas always being terrible",
     "impact": "Getting laughed at in front of the group hurts, and firing back feels fair. But an all-caps message usually turns a joke into a real fight. Someone might screenshot it, and your reply could become the thing everyone talks about.",
     "next": "Send a follow-up soon: “I was mad, and that came out harsh. Your comment stung, though.” Then talk to Gabriel in person.",
     "close": "Words sent in anger travel farther than you expect."
    },
    {
     "id": "rant",
     "kind": "mixed",
     "act": "phone",
     "label": "Stay quiet in the group, but send a long rant about Gabriel to your friend Noor",
     "impact": "You kept the fight out of the group, which is good. But the anger went sideways instead of away. Noor now has a reason to be annoyed with Gabriel too, and Gabriel still has no idea his comment stung.",
     "next": "Tell Noor, “I was just venting. I’ll sort it out with Gabriel.” Then message Gabriel directly and calmly.",
     "close": "Venting to a friend is not the same as making peace."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friends are planning Saturday in a group chat on the family tablet. You suggest the roller rink. Gabriel writes, “Worst idea ever lol.” Two friends add laughing faces. Your face burns. You start typing back in all capital letters.",
     "ask": "Your finger is on Send. What do you do?",
     "talk": "What do you do when a message makes you mad? What helps you wait before you answer?",
     "choices": {
      "wait": {
       "label": "Delete what you typed, put the tablet down, and wait until you’re calm",
       "impact": "Once a message is read, you can’t take it back. The Bible says you can be angry without doing wrong. A few quiet minutes help you pick better words.",
       "next": "Later, write just to Gabriel: “That comment hurt. I was excited about my idea.”",
       "close": "Waiting to answer keeps you in charge of your words."
      },
      "send": {
       "label": "Send your all-caps message saying his ideas are always terrible",
       "impact": "Being laughed at hurts, and firing back feels fair. But angry messages usually turn a joke into a real fight. Now your message is what everyone talks about.",
       "next": "Write again soon: “I was mad, and that was mean. But your comment hurt.”",
       "close": "Angry words travel farther than you expect."
      },
      "rant": {
       "label": "Stay quiet in the group, but send a long angry message about Gabriel to Noor",
       "impact": "You kept the fight out of the group, which is good. But now Noor is mad at Gabriel too. And Gabriel still doesn’t know his comment hurt.",
       "next": "Tell Noor, “I was just upset. I’ll talk to Gabriel.” Then tell Gabriel how you feel, calmly.",
       "close": "Complaining to a friend is not the same as making peace."
      }
     }
    },
    "early": {
     "title": "A message that stings",
     "place": "Kitchen · after dinner",
     "text": "You share a drawing on the family tablet. Your cousin Gabriel writes, “That looks silly, ha ha.” Your face gets hot. You want to type something mean back.",
     "ask": "Your finger is on Send. What do you do?",
     "talk": "What can you do when someone’s words make you mad?",
     "choices": {
      "wait": {
       "label": "Put the tablet down and wait until you feel calm",
       "impact": "You stop before you send it. Waiting helps your mad feeling get smaller. Then you can pick kind words.",
       "next": "Later, ask a grown-up to help you write, “That made me sad.”",
       "close": "Wait before you answer when you are mad."
      },
      "send": {
       "label": "Send a mean message back to Gabriel",
       "impact": "Your feelings are hurt. That makes sense. But a mean message makes Gabriel mad too. Now it is a fight.",
       "next": "Write, “Sorry I was mean. Your words made me sad.”",
       "close": "Mean words can make a fight bigger."
      },
      "rant": {
       "label": "Send a mad message about Gabriel to cousin Noor",
       "impact": "You don’t start a fight with Gabriel. That is good. But now Noor is mad at Gabriel too.",
       "next": "Ask a grown-up for help. Then tell Gabriel, “Your words made me sad.”",
       "close": "Tell the person, not everyone else."
      }
     }
    },
    "high": {
     "text": "Your friends are planning Saturday in the group chat, and you pitch the roller rink. Gabriel replies, “Worst idea ever lol,” and two people react with laughing faces. Your face burns. You’ve already typed three lines in all caps about every bad plan Gabriel has ever had.",
     "ask": "Your thumb is hovering over Send. What do you do?",
     "talk": "What do you tend to do when a message makes you angry? What helps you wait before answering?",
     "choices": {
      "wait": {
       "label": "Delete the draft, put your phone face down, and answer only once you’re calm",
       "impact": "Once something is read, you can’t pull it back out of anyone’s memory. Psalm 4 describes being angry without doing wrong, and getting quiet before you act. Ten minutes away from the screen lets you choose words you will still stand behind tomorrow.",
       "next": "Later, message Gabriel directly: “That comment stung. I was actually excited about that idea.” Suggest another plan to the group if you want.",
       "close": "Waiting to answer keeps you in charge of your words."
      },
      "send": {
       "label": "Send the all-caps reply listing every bad plan Gabriel has ever had",
       "impact": "Getting laughed at in front of the group stings, and hitting back feels like evening the score. But an all-caps reply usually turns a throwaway joke into a real fight. It gets screenshotted, and your message becomes the story.",
       "next": "Follow up quickly: “That was harsh, and I was angry. Your comment stung, though.” Then talk to Gabriel in person, not in the chat.",
       "close": "Words sent in anger travel farther than you expect."
      },
      "rant": {
       "label": "Stay quiet in the group, but send Noor a long rant about Gabriel",
       "impact": "You kept the conflict out of the group, which shows restraint. But the anger went sideways instead of away. Noor now has a reason to resent Gabriel too, and Gabriel still has no idea his comment landed hard.",
       "next": "Tell Noor, “I was just venting. I’ll handle it with Gabriel.” Then message Gabriel directly and calmly.",
       "close": "Venting to a friend is not the same as making peace."
      }
     }
    },
    "adult": {
     "text": "Your small group from church is planning a fall outing in a group chat, and you suggest a hayride. Gabriel replies, “Hard pass, that sounds miserable lol,” and two people react with laughing faces. Your face burns. You’ve already typed a long reply about always being the one who actually plans things.",
     "ask": "Your thumb is hovering over Send. What do you do?",
     "talk": "What do you tend to do when a message makes you angry? What helps you wait before you reply?",
     "choices": {
      "wait": {
       "label": "Delete the draft, put your phone face down, and reply only once you’re calm",
       "impact": "Once something is read, you can’t pull it back out of anyone’s memory. Psalm 4 describes being angry without doing wrong, and getting quiet before you act. Some time away from the screen lets you choose words you will still stand behind tomorrow.",
       "next": "Later, message Gabriel directly: “That comment stung a little. I was excited about the idea.” Offer the group a second option if you like.",
       "close": "Waiting to answer keeps you in charge of your words."
      },
      "send": {
       "label": "Send the long reply about always being the one who plans everything",
       "impact": "Being laughed at in front of the group stings, and the resentment underneath may be real. But a heated reply usually turns a throwaway joke into a genuine rift. Others take sides, and your message becomes what the group remembers.",
       "next": "Follow up quickly: “That came out harsher than I meant. The comment stung, though.” Then talk to Gabriel in person.",
       "close": "Words sent in anger travel farther than you expect."
      },
      "rant": {
       "label": "Stay quiet in the group, but send Noor a long rant about Gabriel",
       "impact": "You kept the conflict out of the group, which shows restraint. But the anger went sideways instead of away. Noor now has a reason to resent Gabriel too, and Gabriel still has no idea his comment landed hard.",
       "next": "Tell Noor, “I was just venting. I’ll handle it with Gabriel.” Then message Gabriel directly and calmly.",
       "close": "Venting to a friend is not the same as making peace."
      }
     }
    }
   }
  },
  {
   "id": "peace-mud",
   "title": "Muddy prints, wrong kid",
   "place": "Kitchen · after school",
   "verse": {
    "ref": "Proverbs 29:11",
    "usfm": "PRO.29.11"
   },
   "text": "Mom points at muddy footprints across the clean kitchen floor. “I just mopped! Why can’t you take off your shoes?” But the prints are your sister Lucia’s, and she is grinning behind Mom. Your fists clench.",
   "ask": "Mom is waiting for an answer. What do you do?",
   "alt": "In a kitchen, your mom stands with her hands on her hips while a girl with hair puffs hides a grin behind her hand.",
   "talk": "What do you do when you get blamed for something you didn’t do? How can you be angry and still be respectful?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "angry",
     "fists"
    ],
    "them": [
     [
      "mom",
      "annoyed",
      "hip"
     ],
     [
      "k7",
      "cheeky",
      "mouthCover"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "stomp",
     "kind": "risky",
     "act": "walk",
     "label": "Shout, “It wasn’t me! You always blame me!” and stomp off to your room",
     "impact": "Being blamed for someone else’s mess is unfair, and of course you’re angry. But shouting and stomping off make the whole thing about your reaction. Mom might never hear the part where it wasn’t you.",
     "next": "Come back when you’re calmer: “I’m sorry I yelled. But those prints weren’t mine. Can I show you?”",
     "close": "The truth is easier to hear when it isn’t shouted."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "giveIn",
     "to": 0,
     "label": "Mutter, “Fine,” grab the mop and clean it up while glaring at Lucia",
     "impact": "Cleaning up keeps the peace for now, and you didn’t yell. But Mom still thinks it was you, Lucia learns she can get away with it, and the unfair feeling stays stuck inside you.",
     "next": "Once the floor is done, find Mom alone: “I didn’t want to argue, but those weren’t my prints. It still bugs me.”",
     "close": "Keeping the peace doesn’t mean hiding the truth."
    },
    {
     "id": "level",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Take a breath and say, “I’m really frustrated, Mom. Those aren’t my shoes. Can I show you?”",
     "impact": "You let Mom know you’re angry without throwing it at her. Proverbs says a wise person keeps anger under control instead of letting it all out. A calm voice makes it much easier for Mom to listen and check the shoes.",
     "next": "Show her the muddy shoes by the door. If Lucia gets in trouble, leave it there instead of rubbing it in.",
     "close": "You can be angry and respectful at the same time."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom points at muddy footprints across the clean kitchen floor. “I just mopped! Why can’t you take off your shoes?” But the prints are your sister Lucia’s. She is grinning behind Mom. Your fists clench.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What do you do when you get blamed for something you didn’t do? How can you be mad and still be respectful?",
     "choices": {
      "stomp": {
       "label": "Shout, “It wasn’t me! You always blame me!” and stomp off",
       "impact": "Being blamed for someone else’s mess is unfair, so of course you’re mad. But shouting makes it about your yelling. Mom might not hear that it wasn’t you.",
       "next": "Come back calmer: “Sorry I yelled. But those prints aren’t mine. Can I show you?”",
       "close": "The truth is easier to hear when it isn’t shouted."
      },
      "fine": {
       "label": "Mutter, “Fine,” and mop it up while glaring at Lucia",
       "impact": "You didn’t yell, and the floor gets clean. But Mom still thinks it was you. The unfair feeling stays stuck inside.",
       "next": "Later, tell Mom alone, “Those weren’t my prints. It still bugs me.”",
       "close": "Keeping the peace doesn’t mean hiding the truth."
      },
      "level": {
       "label": "Breathe and say, “Mom, I’m frustrated. Those aren’t my shoes. Can I show you?”",
       "impact": "You tell Mom you’re upset without yelling at her. The Bible says wise people keep their anger under control. A calm voice helps Mom listen.",
       "next": "Show her the muddy shoes by the door. If Lucia gets in trouble, don’t tease her about it.",
       "close": "You can be mad and respectful at the same time."
      }
     }
    },
    "early": {
     "text": "Mom sees mud on the clean floor. She says, “Why did you wear your shoes in here?” But it was Lucia’s mud. Lucia giggles. You feel so mad!",
     "ask": "Mom looks at you. What do you do?",
     "talk": "What can you do when someone blames you by mistake?",
     "choices": {
      "stomp": {
       "label": "Yell, “Not me!” and stomp away",
       "impact": "It is not fair, so you feel mad. But yelling makes Mom upset too. She can’t hear the truth.",
       "next": "Come back and say, “Sorry I yelled. It was not my mud.”",
       "close": "Say the truth in a calm voice."
      },
      "fine": {
       "label": "Say, “Fine,” and clean it up, still mad",
       "impact": "You don’t yell. That is good. But Mom still thinks it was you. You still feel mad.",
       "next": "Tell Mom later, “That was not my mud.”",
       "close": "It is okay to tell the truth kindly."
      },
      "level": {
       "label": "Breathe and say, “Mom, it was not me. Look!”",
       "impact": "You are mad, but you stay calm. Mom can listen to you. She can see whose shoes are muddy.",
       "next": "Show Mom the muddy shoes. Don’t tease Lucia.",
       "close": "You can be mad and still be kind."
      }
     }
    },
    "high": {
     "title": "Not your mess",
     "place": "Kitchen · after practice",
     "text": "You walk in from practice, and Mom points at muddy prints across the clean floor. “Seriously? I just mopped. Why is it so hard to take your cleats off?” The prints are your sister Lucia’s, and she’s smirking behind Mom. Your jaw locks.",
     "ask": "Mom is waiting for an answer. What do you do?",
     "talk": "What happens inside you when you’re blamed for something you didn’t do? How do you stay respectful when you’re angry with a parent?",
     "choices": {
      "stomp": {
       "label": "Snap, “It wasn’t me! You always assume it’s me!” and storm upstairs",
       "impact": "Being blamed for someone else’s mess is genuinely unfair, and the anger makes sense. But snapping and storming off turns the conversation into one about your tone. Mom may never get to the part where you were right.",
       "next": "Come back once you’ve cooled down: “I shouldn’t have snapped. But those weren’t my prints, and I’d like you to check.”",
       "close": "The truth is easier to hear when it isn’t shouted."
      },
      "fine": {
       "label": "Say, “Fine,” and mop it up yourself while glaring at Lucia",
       "impact": "Cleaning it keeps the peace for the moment, and you didn’t blow up. But Mom still thinks it was you, Lucia learns this works, and the resentment settles in where it can grow.",
       "next": "Once it’s done, find Mom alone: “I didn’t want to fight, but those weren’t my prints. It’s still bothering me.”",
       "close": "Keeping the peace doesn’t mean hiding the truth."
      },
      "level": {
       "label": "Take a breath and say, “I’m really frustrated. Those aren’t my cleats. Can I show you?”",
       "impact": "You name the anger instead of throwing it. Proverbs contrasts letting rage all out with wisely holding it back, and this is the second one. A level voice makes it far easier for Mom to stop and look at the cleats by the door.",
       "next": "Show her the shoes, then let it rest. If Lucia ends up mopping, resist the urge to gloat.",
       "close": "You can be angry and respectful at the same time."
      }
     }
    },
    "adult": {
     "title": "Not your mess",
     "place": "Your mother’s kitchen · Sunday dinner",
     "text": "At Sunday dinner at your mother’s house, Mom holds up her good serving dish with a fresh crack down the middle. “You always rush the dishes. This was your grandmother’s.” But your sister Lucia washed it, and she is hiding a smile behind Mom. Your jaw tightens, and years of being blamed rise up at once.",
     "ask": "Mom is waiting for an answer. What do you do?",
     "talk": "How do old family patterns show up when you’re blamed for something? How do you stay respectful when you’re angry with a parent?",
     "choices": {
      "stomp": {
       "label": "Say sharply, “Of course it was me. It’s always me,” and leave the room",
       "impact": "Being blamed for something you didn’t do, again, is genuinely painful, and the anger makes sense. But leaving with a sharp line turns the evening into one about your reaction. Mom may never get to the part where you were right.",
       "next": "Come back once you’ve cooled down: “I shouldn’t have said it that way. But I didn’t wash the dish, and it hurt to be blamed.”",
       "close": "The truth is easier to hear when it isn’t thrown."
      },
      "fine": {
       "label": "Say, “Sorry, Mom,” and take the blame to keep dinner pleasant",
       "impact": "Keeping the peace at the table is a real kindness, and you didn’t blow up. But Mom now believes something false, Lucia learns this works, and the old resentment settles in a little deeper.",
       "next": "After dinner, find Mom alone: “I didn’t want to spoil the meal, but I didn’t wash that dish. It still bothers me.”",
       "close": "Keeping the peace doesn’t mean hiding the truth."
      },
      "level": {
       "label": "Take a breath and say, “Mom, I’m frustrated. I didn’t wash that dish. Can we talk about it?”",
       "impact": "You name the anger instead of throwing it. Proverbs contrasts letting rage all out with wisely holding it back, and this is the second one. A steady voice makes it far easier for Mom to hear you, even with an old pattern in the room.",
       "next": "Say it once, then let it rest. Whatever Lucia says next, you don’t need to win the conversation.",
       "close": "You can be angry and respectful at the same time."
      }
     }
    }
   }
  },
  {
   "id": "peace-buzzer",
   "title": "Youth night gets heated",
   "place": "Church hall · youth night",
   "verse": {
    "ref": "James 3:18",
    "usfm": "JAS.3.18"
   },
   "text": "At youth night, the trivia game is tied when Declan and Yusra slap the buzzer at the same moment. Declan says he was first. Yusra says he wasn’t. Their voices rise, and kids start taking sides. You’re on Declan’s team, and your heart is racing.",
   "ask": "The argument is getting louder. What do you do?",
   "alt": "In a church hall, a girl in a hijab points angrily while a kid with long dark hair shouts back, and you hold up a hand between them.",
   "talk": "When people around you start arguing, what do you usually do? Where have you seen someone bring peace to a heated moment?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "worried",
     "stop"
    ],
    "them": [
     [
      "k6",
      "angry",
      "point"
     ],
     [
      "k10",
      "shout",
      "half"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "pull",
     "kind": "mixed",
     "act": "walk",
     "to": 1,
     "label": "Pull Declan away by the sleeve and say, “Forget her. Come get a drink”",
     "impact": "Getting Declan out of the argument does stop the shouting, and that helps. But “Forget her” takes a side. Yusra is left fuming, and the game ends with two angry teams instead of one settled question.",
     "next": "Bring Declan back after a minute and say to both, “Can we just replay that question? Nobody has to be wrong.”",
     "close": "Separating people can calm things. Bringing them back makes peace."
    },
    {
     "id": "redo",
     "kind": "strong",
     "act": "calm",
     "label": "Step in and say, “It was too close to call. Let’s do a new question for both teams”",
     "impact": "A fair way out lets both people stop without losing face, and that is often what an argument needs most. James says peacemakers plant peace and grow something good. Even on Declan’s team, you chose fair over winning.",
     "next": "Thank Yusra and Declan once the game starts again. If it flares up, ask Mr. Haddad, the youth leader, to make the call.",
     "close": "Peacemakers look for a way out where nobody has to lose."
    },
    {
     "id": "tease",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and call out, “Ooh, Yusra’s mad!” with the kids in the back",
     "impact": "It feels like part of the fun, and lots of people are doing it. But an audience makes Declan and Yusra feel they have to win in front of everyone. A tied game can turn into hurt feelings that last past youth night.",
     "next": "Drop the joke and help cool it down: “Okay, it was close. Let’s just redo the question.” Check on Yusra afterward.",
     "close": "Stirring up a fight is easy. Calming one takes courage."
    }
   ],
   "levels": {
    "upper": {
     "text": "At church youth night, the trivia game is tied. Declan and Yusra both hit the buzzer. Declan says he was first. Yusra says he wasn’t. They get louder, and kids pick sides. You’re on Declan’s team. Your heart is racing.",
     "ask": "They are getting louder. What do you do?",
     "talk": "What do you usually do when people near you start arguing? Where have you seen someone bring peace?",
     "choices": {
      "pull": {
       "label": "Pull Declan away and say, “Forget her. Let’s get a drink”",
       "impact": "Getting Declan away stops the shouting, and that helps. But “Forget her” takes a side. Now Yusra is still mad.",
       "next": "Bring Declan back and say, “Can we redo that question? Nobody has to be wrong.”",
       "close": "Calming people down is good. Bringing them back is better."
      },
      "redo": {
       "label": "Step in and say, “That was too close. Let’s do a new question for both teams”",
       "impact": "A fair idea lets both of them stop without losing. The Bible says peacemakers plant peace and it grows. You chose fair over winning, even on Declan’s team.",
       "next": "Thank Yusra and Declan when the game starts again. If it gets loud again, ask Mr. Haddad, the leader.",
       "close": "Peacemakers look for a way where nobody has to lose."
      },
      "tease": {
       "label": "Laugh and call out, “Ooh, Yusra’s mad!” with the kids in the back",
       "impact": "It feels like part of the fun. But teasing makes them feel they must win in front of everyone. A game can turn into hurt feelings.",
       "next": "Stop teasing and help cool it: “Okay, it was close. Let’s redo the question.”",
       "close": "Stirring up a fight is easy. Calming one takes courage."
      }
     }
    },
    "early": {
     "title": "Who buzzed first?",
     "place": "Church · game night",
     "text": "It is game night at church. Declan and Yusra hit the buzzer at the same time. They both say, “I was first!” They start to yell.",
     "ask": "They are yelling. What do you do?",
     "talk": "What can you do when friends start to yell at each other?",
     "choices": {
      "pull": {
       "label": "Pull Declan away and say, “Forget her”",
       "impact": "The yelling stops. That helps. But Yusra feels left out and mad.",
       "next": "Bring Declan back. Say, “Let’s try a new question.”",
       "close": "Help friends come back together."
      },
      "redo": {
       "label": "Say, “It was a tie! Let’s do a new question”",
       "impact": "Now nobody has to lose. They can both stop yelling. The game can be fun again.",
       "next": "Say, “Thanks, Declan and Yusra!” Then keep playing.",
       "close": "A peacemaker finds a fair way."
      },
      "tease": {
       "label": "Laugh and say, “Ooh, Yusra is mad!”",
       "impact": "It feels funny. But teasing makes Yusra feel worse. The fight gets bigger.",
       "next": "Stop laughing. Say, “Let’s do a new question.”",
       "close": "Laughing at a fight makes it bigger."
      }
     }
    },
    "high": {
     "text": "Youth group trivia night is tied going into the last question when Declan and Yusra slap the buzzer at almost the same instant. Declan insists he was first. Yusra says he jumped early. Voices are rising, kids are taking sides, and you’re on Declan’s team. Your own pulse is climbing.",
     "ask": "The room is getting louder. What do you do?",
     "talk": "When people around you start arguing, what role do you usually take? Where have you seen someone bring peace into a heated room?",
     "choices": {
      "pull": {
       "label": "Steer Declan away by the shoulder, saying, “Forget her. Let’s get some air”",
       "impact": "Getting Declan out of the moment does stop the shouting, which counts for something. But “Forget her” quietly takes a side. Yusra is left fuming, and the night ends with two irritated teams and the question still unsettled.",
       "next": "Bring Declan back after a minute and say to both, “Can we just replay that one? Nobody has to be wrong.”",
       "close": "Separating people can calm things. Bringing them back makes peace."
      },
      "redo": {
       "label": "Step in and say, “That was too close to call. New question for both teams”",
       "impact": "A fair exit lets both people stop without losing face, which is often what an argument needs most. James says peacemakers sow peace and reap something good. You chose fair over winning while standing on Declan’s side of the room.",
       "next": "Thank both of them once the game resumes. If it flares again, ask Mr. Haddad to make the call, so no student has to.",
       "close": "Peacemakers look for a way out where nobody has to lose."
      },
      "tease": {
       "label": "Laugh and call out, “Ooh, Yusra’s heated!” with the back row",
       "impact": "It feels like part of the fun, and half the room is doing it. But an audience makes Declan and Yusra feel they have to win. A tied game can turn into a grudge that follows them into Sunday.",
       "next": "Drop the commentary and help cool it: “Okay, it was close. Let’s just redo it.” Check in with Yusra afterward.",
       "close": "Stirring up a fight is easy. Calming one takes courage."
      }
     }
    },
    "adult": {
     "title": "Game night gets heated",
     "place": "Fellowship hall · game night",
     "text": "At the church’s game night for adults, the trivia round is tied when Declan and Yusra hit the bell at almost the same instant. Declan insists he was first. Yusra says he rang early. Voices are rising, tables are taking sides, and you’re on Declan’s team. You can feel your own pulse climbing.",
     "ask": "The room is getting louder. What do you do?",
     "talk": "When people around you start arguing, what role do you usually take? Where have you seen someone bring peace into a tense room?",
     "choices": {
      "pull": {
       "label": "Steer Declan away, saying, “Forget her. Let’s go get some coffee”",
       "impact": "Getting Declan out of the moment does stop the raised voices, which counts for something. But “Forget her” quietly takes a side. Yusra is left fuming, and the evening ends with two irritated tables and the question still unsettled.",
       "next": "Bring Declan back after a minute and say to both, “Can we just replay that one? Nobody has to be wrong.”",
       "close": "Separating people can calm things. Bringing them back makes peace."
      },
      "redo": {
       "label": "Step in and say, “That was too close to call. New question for both tables”",
       "impact": "A fair exit lets both people stop without losing face, which is often what a dispute needs most. James says peacemakers sow peace and reap something good. You chose fair over winning while sitting at Declan’s table.",
       "next": "Thank both of them once the game resumes. If it flares again, ask Mr. Haddad, who is hosting, to make the call.",
       "close": "Peacemakers look for a way out where nobody has to lose."
      },
      "tease": {
       "label": "Laugh and call out, “Ooh, Yusra’s fired up!” with the back table",
       "impact": "It feels like harmless fun, and half the room is doing it. But an audience makes Declan and Yusra feel they have to win. A tied trivia round can turn into a coolness between church friends that lasts for months.",
       "next": "Drop the commentary and help cool it: “Okay, it was close. Let’s redo it.” Check in with Yusra before you leave.",
       "close": "Stirring up a fight is easy. Calming one takes courage."
      }
     }
    }
   }
  },
  {
   "id": "peace-ride",
   "title": "Silent ride to Grandma’s",
   "place": "Dad’s car · Sunday noon",
   "verse": {
    "ref": "Psalm 34:14",
    "usfm": "PSA.34.14"
   },
   "text": "You and Dad argued in the driveway because you made everyone late for Grandma’s birthday lunch. He raised his voice, and you said, “You always yell at me.” Now the car is silent. Dad grips the wheel. Your stomach feels heavy.",
   "ask": "Nobody has said a word. What do you do?",
   "alt": "Inside a quiet car, your dad looks ahead with a downcast face while you hug your arms in an awkward silence.",
   "talk": "Who usually goes first after an argument in your family? What makes it easier for you to start the talk?",
   "adult": "dad",
   "scene": {
    "bg": "plain",
    "me": [
     "regret",
     "hug"
    ],
    "them": [
     [
      "dad",
      "down",
      "tense"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "restart",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Dad, I don’t like how that went. Can we start this ride over?”",
     "impact": "Someone has to go first, and it doesn’t have to be the person who was more wrong. Psalm 34 says to look for peace and chase after it. A simple question gives Dad an easy way back, and he might be wishing for one too.",
     "next": "If he says yes, say your part: “I was slow getting ready, and what I said wasn’t fair.” Then give Dad room to say his.",
     "close": "Peace is worth going after, even first."
    },
    {
     "id": "earbuds",
     "kind": "risky",
     "act": "ignore",
     "label": "Put in your earbuds and stare out the window the whole way there",
     "impact": "After an argument, wanting to tune out makes sense. But the silence usually gets heavier, not lighter. You both walk into Grandma’s party still upset, and everyone can feel it.",
     "next": "Take one earbud out before you arrive and say, “Can we talk for a second before we go in?”",
     "close": "Silence can keep a fight going long after the words stop."
    },
    {
     "id": "pray",
     "kind": "mixed",
     "act": "pray",
     "label": "Pray silently for the anger to go away, and wait for Dad to speak first",
     "impact": "Bringing it to God is a good start, and it may soften your own heart. But waiting for Dad to go first could take the whole drive. He might be waiting for you, too.",
     "next": "Let the prayer lead to words. Ask God for courage, then say, “Dad, can we talk about the driveway?”",
     "close": "Prayer opens the door. Your words can walk through it."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Dad argued in the driveway because you made everyone late for Grandma’s birthday lunch. He raised his voice. You said, “You always yell at me.” Now the car is silent. Your stomach feels heavy.",
     "ask": "Nobody is talking. What do you do?",
     "talk": "Who usually makes up first after a fight in your family? What makes it easier to start?",
     "choices": {
      "restart": {
       "label": "Say, “Dad, I don’t like how that went. Can we start over?”",
       "impact": "Someone has to go first. It doesn’t have to be the one who was more wrong. The Bible says to look for peace and chase after it.",
       "next": "Say your part: “I was slow, and what I said wasn’t fair.” Then let Dad say his.",
       "close": "Peace is worth going after, even first."
      },
      "earbuds": {
       "label": "Put in your earbuds and look out the window the whole way",
       "impact": "Wanting to tune out makes sense after a fight. But the quiet gets heavier. You both walk into Grandma’s party still upset.",
       "next": "Before you get there, take out one earbud. Say, “Can we talk before we go in?”",
       "close": "Silence can keep a fight going."
      },
      "pray": {
       "label": "Pray quietly for the mad feeling to go away, and wait for Dad to talk",
       "impact": "Talking to God is a good start. It can calm your heart. But Dad might be waiting for you to talk first.",
       "next": "Ask God to help you be brave. Then say, “Dad, can we talk?”",
       "close": "Prayer opens the door. Your words can walk through it."
      }
     }
    },
    "early": {
     "title": "Quiet in the car",
     "text": "You and Dad had a fight. You were slow, and he yelled. You said, “You always yell!” Now you are in the car. Nobody talks.",
     "ask": "It is very quiet. What do you do?",
     "talk": "Who makes up first in your family after a fight?",
     "choices": {
      "restart": {
       "label": "Say, “Dad, can we start over?”",
       "impact": "Saying it first is brave. Dad might be glad you asked. Then you can both feel better.",
       "next": "Say, “Sorry I was slow.” Then give Dad a smile.",
       "close": "God loves it when we make peace."
      },
      "earbuds": {
       "label": "Look out the window and don’t talk",
       "impact": "Being quiet feels safe. But you both still feel sad. The quiet gets bigger.",
       "next": "Before you get there, say, “Dad, can we talk?”",
       "close": "Quiet does not fix a fight."
      },
      "pray": {
       "label": "Pray quietly and wait for Dad to talk",
       "impact": "Talking to God helps your heart feel calm. That is good. But Dad is waiting too.",
       "next": "Ask God to help you be brave. Then say, “Dad, can we talk?”",
       "close": "God helps you be brave."
      }
     }
    },
    "high": {
     "title": "Silent drive",
     "text": "Dad is driving to Grandma’s birthday lunch, and you’re late because you took forever getting ready. In the driveway he snapped at you, and you snapped back, “You always do this.” Now the car is silent except for the turn signal. His jaw is tight, and there are fifteen minutes to go.",
     "ask": "Nobody has said a word. What do you do?",
     "talk": "In your family, who usually goes first after an argument? What makes going first hard for you?",
     "choices": {
      "restart": {
       "label": "Say, “Dad, I don’t like how that went. Can we start this drive over?”",
       "impact": "Someone has to go first, and it doesn’t have to be whoever was more at fault. Psalm 34 says to seek peace and pursue it, which is active, not passive. A simple question gives Dad an easy way back, and he may be looking for one.",
       "next": "If he’s willing, name your part: “I was slow, and I came at you hard.” Then give him room to name his, and actually let it be done.",
       "close": "Peace is worth going after, even when you have to go first."
      },
      "earbuds": {
       "label": "Put in your earbuds and stare out the window the rest of the drive",
       "impact": "After a fight, tuning out is a natural way to protect yourself. But silence tends to harden, not soften. You both walk into Grandma’s celebration still tense, and everyone there can feel it.",
       "next": "Pull one earbud out before you arrive and say, “Can we reset before we go in?”",
       "close": "Silence can keep a fight going long after the words stop."
      },
      "pray": {
       "label": "Pray silently for the anger to lift, and wait for Dad to speak first",
       "impact": "Bringing it to God is a real step, and it may soften something in you. But waiting for Dad to move first could burn the whole drive. He may be sitting there waiting on you.",
       "next": "Let the prayer turn into words. Ask God for the nerve, then say, “Dad, can we talk about the driveway?”",
       "close": "Prayer opens the door. Your words can walk through it."
      }
     }
    },
    "adult": {
     "title": "Silent drive",
     "place": "Your car · Tuesday morning",
     "text": "You’re driving your father to a doctor’s appointment. In his driveway, you argued about whether he should still be climbing ladders to clean the gutters, and he said, “I’m not a child.” You answered sharply. Now the car is silent. His jaw is tight, and the clinic is fifteen minutes away.",
     "ask": "Nobody has said a word. What do you do?",
     "talk": "In your family, who usually goes first after an argument? What makes going first hard for you, especially with a parent?",
     "choices": {
      "restart": {
       "label": "Say, “Dad, I don’t like how that went. Can we start this drive over?”",
       "impact": "Someone has to go first, and it doesn’t have to be whoever was more at fault. Psalm 34 says to seek peace and pursue it, which is active, not passive. A simple question gives your father an easy way back, and his pride may need one.",
       "next": "If he’s willing, name your part: “I came at you hard, and I’m sorry for my tone.” Then leave the ladder talk for another, calmer day.",
       "close": "Peace is worth going after, even when you have to go first."
      },
      "earbuds": {
       "label": "Turn up the radio and keep your eyes on the road the rest of the way",
       "impact": "After an argument, tuning out is a natural way to protect yourself. But silence tends to harden, not soften. You walk him into the appointment still tense, and the real worry underneath never gets said.",
       "next": "Turn the radio down before you park and say, “Can we reset before we go in? I worry because I love you.”",
       "close": "Silence can keep a fight going long after the words stop."
      },
      "pray": {
       "label": "Pray silently for the anger to lift, and wait for your father to speak first",
       "impact": "Bringing it to God is a real step, and it may soften something in you. But waiting for him to move first could burn the whole drive. He may be sitting there waiting on you, unsure how to begin.",
       "next": "Let the prayer turn into words. Ask God for humility, then say, “Dad, can we talk about the ladder thing?”",
       "close": "Prayer opens the door. Your words can walk through it."
      }
     }
    }
   }
  }
 ]
});
