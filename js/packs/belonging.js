/* ChoiceLabs — Differences and belonging (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js belonging */
CRData.pack({
 "topic": "belonging",
 "scenarios": [
  {
   "id": "belonging-wait",
   "title": "Stuck on a word",
   "place": "Library · after school",
   "text": "You and Callum are practicing tomorrow’s history talk at a library table. Callum stutters, and on the first slide he gets stuck on “p-p-p” for a long moment. You know the word is “pyramid.” Your foot starts tapping under the table.",
   "ask": "Callum is still working on the word. What do you do?",
   "alt": "In a library, a classmate holding a paper looks nervous in a long pause while you stand beside him, thinking.",
   "talk": "When has someone rushed you or finished your sentence for you? What is it like when a person gives you time?",
   "scene": {
    "bg": "library",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k2",
      "nervous",
      "hold",
      "paper"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "finish",
     "kind": "risky",
     "act": "help",
     "label": "Say “pyramid” for him so you can both move on",
     "impact": "You want to help, and waiting can feel long. But finishing someone’s word can tell them their own voice is too slow. Callum might start to feel rushed around you, and feeling rushed usually makes talking harder.",
     "next": "Next time he gets stuck, keep your face relaxed and wait. You could also say, “Sorry I jumped in before. Take all the time you need.”",
     "close": "Help that takes someone’s turn isn’t much help."
    },
    {
     "id": "offer",
     "kind": "mixed",
     "act": "ask",
     "label": "Ask, “Want me to do all the talking tomorrow?”",
     "impact": "You are trying to spare him a hard moment, and that comes from a kind place. But the offer may sound like you don’t think he can do it. Callum might want his turn to speak, even if it takes a little longer.",
     "next": "Leave the choice open. Ask, “How do you want to split the slides?” Then go with what he picks.",
     "close": "A kind offer shouldn’t shrink someone’s part."
    },
    {
     "id": "wait",
     "kind": "strong",
     "act": "calm",
     "label": "Stay quiet, keep your face relaxed, and let him finish",
     "impact": "Giving Callum time shows that what he says is worth waiting for. People who stutter usually know exactly what they want to say. When nobody rushes him, he can relax, and the practice goes better for both of you.",
     "next": "When he finishes, just respond to what he said, the way you would with anyone. Do the same tomorrow in front of the class.",
     "close": "Waiting is a way of listening."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Callum are practicing your class talk at a library table. Callum stutters. On the first slide he gets stuck on “p-p-p” for a long time. You know the word is “pyramid.” Your foot starts tapping.",
     "ask": "Callum is still working on the word. What do you do?",
     "talk": "Has anyone ever finished your sentence for you? How did that feel?",
     "choices": {
      "finish": {
       "label": "Say “pyramid” for him so you can move on",
       "impact": "You want to help, and waiting feels long. But saying his word for him can make him feel too slow. Feeling rushed makes talking even harder.",
       "next": "Next time, keep your face calm and wait. You can also say, “Sorry I jumped in. Take your time.”",
       "close": "Taking someone’s turn isn’t really helping."
      },
      "offer": {
       "label": "Ask, “Want me to do all the talking tomorrow?”",
       "impact": "You want to save him from a hard moment. That is kind. But it may sound like you think he can’t do it. He might want his turn.",
       "next": "Leave the choice open. Ask, “How do you want to split the slides?” Then go with what he picks.",
       "close": "A kind offer shouldn’t shrink someone’s part."
      },
      "wait": {
       "label": "Stay quiet, stay calm, and let him finish",
       "impact": "Waiting shows Callum that his words are worth the time. He knows what he wants to say. When nobody rushes him, he can relax and get there.",
       "next": "When he finishes, just answer what he said. Do the same thing tomorrow in class.",
       "close": "Waiting is a way of listening."
      }
     }
    },
    "early": {
     "text": "You and Callum sit in the library. He tells you about his pet. Some words get stuck for Callum. “My d-d-d,” he says. You know the word is “dog.”",
     "ask": "Callum is still trying. What do you do?",
     "talk": "How does it feel when someone waits for you?",
     "choices": {
      "finish": {
       "label": "Say “dog” for him",
       "impact": "You want to help. But it is his word to say. He may feel rushed.",
       "next": "Next time, wait. Let him say his own word.",
       "close": "It is his word to say."
      },
      "offer": {
       "label": "Ask, “Want me to tell it for you?”",
       "impact": "You are being kind. But Callum wants to tell it. It is his story.",
       "next": "Say, “Take your time. I am listening.”",
       "close": "Let him tell his own story."
      },
      "wait": {
       "label": "Wait and let him finish",
       "impact": "Callum says his word when he is ready. He sees that you listen. That feels good.",
       "next": "When he is done, ask about his dog.",
       "close": "Waiting is a kind way to listen."
      }
     }
    }
   }
  },
  {
   "id": "belonging-bounce",
   "title": "The trampoline party",
   "place": "Kitchen table · planning your birthday",
   "text": "You’re writing invitations for your birthday at the trampoline park. Next on the list is Leilani, who uses a wheelchair. You stop with the pencil in the air. You aren’t sure how a trampoline park would work for her, and your stomach feels knotted.",
   "ask": "Her invitation is still blank. What do you do?",
   "alt": "At home, you sit by yourself at a table with a pencil in your hand, looking unsure about what to write.",
   "talk": "Has anyone ever guessed what you could or couldn’t do without asking you? What do you wish they had asked?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "hold",
     "pencil"
    ],
    "them": [],
    "extra": "table"
   },
   "choices": [
    {
     "id": "skip",
     "kind": "risky",
     "act": "write",
     "label": "Skip her invitation so she won’t have to sit and watch",
     "impact": "You’re trying to protect her from an awkward day, and that worry comes from caring. But you’d be deciding for her without knowing what she can do or what she’d enjoy. If she hears about the party later, being skipped may hurt far more.",
     "next": "It’s not too late. Write her invitation and message her. “I really want you there. What would make the trampoline park fun for you?”",
     "close": "Guessing for someone can leave them out."
    },
    {
     "id": "askher",
     "kind": "strong",
     "act": "phone",
     "label": "Message Leilani, “My party’s at the trampoline park. Would that work for you?”",
     "impact": "Leilani knows what works for her better than anyone does. She might say she loves it there, or suggest one small change. Either way, she hears that you want her at your party, and you’re planning with her, not around her.",
     "next": "Listen to her answer and use it. If she has an idea, like adding games in the party room, build it into the plan.",
     "close": "The person it’s about is the best one to ask."
    },
    {
     "id": "switch",
     "kind": "mixed",
     "act": "think",
     "label": "Cross out the trampoline park and plan a movie party for everyone",
     "impact": "Giving up something you wanted so Leilani can join is generous. But it is still a guess, made without asking her. She may have loved the trampoline park, and you might end up quietly sore about a change she never asked for.",
     "next": "Check with her before you change anything. “I’m choosing between the trampoline park and a movie. Which sounds more fun to you?”",
     "close": "A kind guess is still a guess."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are writing invitations for your birthday at the trampoline park. Next on the list is Leilani. She uses a wheelchair. You stop writing. You don’t know how a trampoline park would work for her. Your stomach feels tight.",
     "ask": "Her invitation is still blank. What do you do?",
     "talk": "Has anyone ever guessed what you could do without asking you? How did it feel?",
     "choices": {
      "skip": {
       "label": "Skip her invitation so she won’t have to sit and watch",
       "impact": "You don’t want her to have a bad time, and that is caring. But you would be choosing for her without asking. If she hears about the party later, being skipped may hurt a lot.",
       "next": "It’s not too late. Write her invitation and ask, “What would make the trampoline park fun for you?”",
       "close": "Guessing for someone can leave them out."
      },
      "askher": {
       "label": "Message Leilani, “My party’s at the trampoline park. Does that work?”",
       "impact": "Leilani knows best what works for her. She might love it there, or have an idea to make it better. Either way, she knows you want her at your party.",
       "next": "Listen to her answer and use it. If she has an idea, add it to the plan.",
       "close": "The person it’s about is the best one to ask."
      },
      "switch": {
       "label": "Cross out the trampoline park and plan a movie party",
       "impact": "You gave up something you wanted so she could come. That is generous. But you still guessed without asking her. She may have loved the trampoline park.",
       "next": "Ask her first. “I’m picking between the trampoline park and a movie. Which sounds more fun?”",
       "close": "A kind guess is still a guess."
      }
     }
    },
    "early": {
     "title": "The bounce party",
     "place": "Kitchen table · before your party",
     "text": "Your birthday is at the bounce house place. You are making cards for your friends. Next is Leilani. She uses a wheelchair. You do not know if she can bounce.",
     "ask": "Her card is not made yet. What do you do?",
     "talk": "How do you feel when a friend asks what you like?",
     "choices": {
      "skip": {
       "label": "Do not make a card for Leilani",
       "impact": "You do not want her to be sad there. But now she is left out. That can hurt more.",
       "next": "Make her card. Then ask her what would be fun.",
       "close": "Being left out hurts a lot."
      },
      "askher": {
       "label": "Ask Mom to help you call Leilani",
       "impact": "Leilani knows what she can do. She can tell you what is fun for her. She knows you want her there.",
       "next": "Say, “My party has bounce houses. What would be fun for you?”",
       "close": "Ask your friend. She knows best."
      },
      "switch": {
       "label": "Pick a movie party and do not ask her",
       "impact": "You want Leilani to have fun. That is kind. But you did not ask her. She may like bounce houses.",
       "next": "Ask her, “Bounce party or movie party? Which one do you like?”",
       "close": "Ask first. Then pick."
      }
     }
    }
   }
  },
  {
   "id": "belonging-reading",
   "title": "Where do you go?",
   "place": "Hallway · Tuesday morning",
   "text": "Twice a week you leave class for half an hour to work with Ms. Okoye, the reading teacher. Today Nikolai catches up with you in the hall. “Where do you always go?” he asks. He sounds curious, not mean. Your ears get warm anyway.",
   "ask": "Nikolai is waiting for an answer. What do you do?",
   "alt": "In a school hallway, a curious classmate asks you a question while you hold a book and look uneasy.",
   "talk": "Is there something you do differently from most kids you know? How much of it do you like to share, and with whom?",
   "scene": {
    "bg": "hall",
    "me": [
     "uneasy",
     "hold",
     "book"
    ],
    "them": [
     [
      "k4",
      "curious",
      "half"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "nothing",
     "kind": "mixed",
     "act": "lie",
     "label": "Say, “Nowhere. It’s nothing,” and walk a little faster",
     "impact": "You don’t owe anyone the details, and keeping some things private is allowed. But “nothing” leaves Nikolai guessing, and it can turn an ordinary thing into a secret you have to guard. Guarding a secret is tiring.",
     "next": "Try a short, true answer you feel okay with. “I go work on reading stuff. See you at lunch.” You choose how much to say.",
     "close": "Private is fine. It doesn’t have to be a secret."
    },
    {
     "id": "quit",
     "kind": "risky",
     "act": "hide",
     "label": "Say, “Just an errand,” and plan to skip Thursday’s session",
     "impact": "Wanting to look like everyone else is a strong pull, and nobody enjoys being asked. But the time with Ms. Okoye is there because it works for you. Skipping it to dodge a question could make reading harder, and the question wasn’t unkind.",
     "next": "Keep going on Thursday. If leaving in front of the class bothers you, tell Ms. Okoye. She may have an easy fix, like a different time.",
     "close": "What helps you learn is worth keeping."
    },
    {
     "id": "plain",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “I go to Ms. Okoye for reading. It helps me. What’s up?”",
     "impact": "A short, relaxed answer shows it is no big deal, so it is less likely to become one. Plenty of kids learn something in a different way or a different room. Nikolai asked because he noticed you were gone, and now he knows.",
     "next": "Share only as much as you want to. If someone asks more than you like, you can say, “That’s all there is to it,” and change the subject.",
     "close": "Learning a different way is still learning."
    }
   ],
   "levels": {
    "upper": {
     "text": "Two days a week, you leave class to work with Ms. Okoye, the reading teacher. Today Nikolai catches up with you in the hall. “Where do you always go?” he asks. He sounds curious, not mean. Your ears get warm.",
     "ask": "Nikolai is waiting for an answer. What do you do?",
     "talk": "Is there something you do differently from other kids? How much do you like to share about it?",
     "choices": {
      "nothing": {
       "label": "Say, “Nowhere. It’s nothing,” and walk faster",
       "impact": "You don’t have to tell anyone the details. Private is okay. But “nothing” leaves Nikolai guessing, and now it feels like a secret to guard.",
       "next": "Try a short, true answer. “I go work on reading. See you at lunch.” You choose how much to say.",
       "close": "Private is fine. It doesn’t have to be a secret."
      },
      "quit": {
       "label": "Say, “Just an errand,” and plan to skip next time",
       "impact": "You want to be like everyone else, and that makes sense. But your time with Ms. Okoye helps you. Skipping it could make reading harder.",
       "next": "Keep going. If leaving in front of the class bothers you, tell Ms. Okoye. She may have an easy fix.",
       "close": "What helps you learn is worth keeping."
      },
      "plain": {
       "label": "Say, “I go to Ms. Okoye for reading. It helps me”",
       "impact": "A short, calm answer shows it is no big deal. Lots of kids learn in different ways or different rooms. Nikolai was just curious, and now he knows.",
       "next": "Share only as much as you want. If he asks more, you can say, “That’s all there is to it.”",
       "close": "Learning a different way is still learning."
      }
     }
    },
    "early": {
     "text": "Two days a week, you go read with Ms. Okoye. Today Nikolai sees you in the hall. “Where do you go?” he asks. He is not being mean. Your face feels hot.",
     "ask": "Nikolai wants to know. What do you do?",
     "talk": "What helps you learn? Who helps you?",
     "choices": {
      "nothing": {
       "label": "Say, “Nowhere,” and walk fast",
       "impact": "You do not have to tell it all. But Nikolai still does not know. Now it feels like a secret.",
       "next": "Say something short and true. “I go read with Ms. Okoye.”",
       "close": "It does not have to be a secret."
      },
      "quit": {
       "label": "Turn around and skip reading time",
       "impact": "You want to be like the other kids. But Ms. Okoye helps you read. Skipping makes reading harder.",
       "next": "Go to Ms. Okoye. Tell her how you feel.",
       "close": "Keep the help that helps you."
      },
      "plain": {
       "label": "Say, “I go read with Ms. Okoye”",
       "impact": "You say it in a calm way. Nikolai just wanted to know. Now he does.",
       "next": "You can say, “It helps me.” Then go have fun reading.",
       "close": "Kids learn in lots of ways."
      }
     }
    }
   }
  },
  {
   "id": "belonging-envelope",
   "title": "The red envelope",
   "place": "Mei’s house · New Year dinner",
   "text": "You’re at Mei’s house for her family’s Lunar New Year dinner. Her grandma presses a red envelope into your hands and says something you don’t understand. The whole table is smiling at you. You have no idea what you’re supposed to do, and your cheeks burn.",
   "ask": "Everyone is smiling and waiting. What do you do?",
   "alt": "At a dinner table in a home, a happy grandmother holds out an envelope to you while your friend smiles and you rub your neck.",
   "talk": "When have you been somewhere and not known the customs? What helped you feel welcome there?",
   "scene": {
    "bg": "home",
    "me": [
     "confused",
     "neck"
    ],
    "them": [
     [
      "grandma",
      "happy",
      "offer",
      "paper"
     ],
     [
      "k3",
      "smile",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "askmei",
     "kind": "strong",
     "act": "ask",
     "to": 1,
     "label": "Smile, say “Thank you,” and whisper to Mei, “What do I do now?”",
     "impact": "A smile and a thank-you are understood at any table. Asking Mei shows you care about getting it right, and most hosts enjoy explaining their traditions. Nobody expects a first-time guest to know everything.",
     "next": "Ask Mei to teach you a New Year greeting, then try it out on her grandma. It doesn’t have to come out perfect.",
     "close": "A guest who asks is a guest who cares."
    },
    {
     "id": "open",
     "kind": "risky",
     "act": "joke",
     "to": 1,
     "label": "Tear it open at the table and say, “Whoa, money!”",
     "impact": "Being excited about a gift is natural, and nobody would think you meant any harm. But in many families these envelopes are opened later, in private. Opening it at the table might come across as a little rude, even though you didn’t know.",
     "next": "Tuck it away and say, “Thank you so much.” Later, ask Mei, “Was that okay? What do people usually do?”",
     "close": "When you’re not sure, slow down and ask."
    },
    {
     "id": "freeze",
     "kind": "mixed",
     "act": "silent",
     "label": "Mumble “thanks,” set it by your plate, and keep your eyes down",
     "impact": "You said thank you, which matters, and you avoided doing the wrong thing. But going silent can look like you’re unhappy to be there. Mei’s family invited you because they wanted to share the night with you.",
     "next": "Look up and add one thing. “Thank you. This is my first New Year dinner. What does the envelope mean?”",
     "close": "You don’t have to know the customs to join in."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are at Mei’s house for her family’s Lunar New Year dinner. Her grandma puts a red envelope in your hands and says something you don’t understand. Everyone at the table is smiling at you. Your cheeks feel hot.",
     "ask": "Everyone is smiling and waiting. What do you do?",
     "talk": "Have you ever been somewhere and not known what to do? What helped you feel welcome?",
     "choices": {
      "askmei": {
       "label": "Smile, say “Thank you,” and whisper to Mei, “What do I do now?”",
       "impact": "A smile and a thank-you work at any table. Asking Mei shows you care about getting it right. Nobody expects a new guest to know everything.",
       "next": "Ask Mei to teach you a New Year greeting. Then try it with her grandma.",
       "close": "A guest who asks is a guest who cares."
      },
      "open": {
       "label": "Tear it open at the table and say, “Whoa, money!”",
       "impact": "Being excited about a gift is normal. But in many families, these envelopes are opened later. Opening it at the table might seem a little rude.",
       "next": "Put it away and say, “Thank you so much.” Later, ask Mei what people usually do.",
       "close": "When you’re not sure, slow down and ask."
      },
      "freeze": {
       "label": "Mumble “thanks,” put it down, and keep your eyes down",
       "impact": "You said thank you, and that matters. But going quiet can look like you are unhappy to be there. Mei’s family wanted to share this night with you.",
       "next": "Look up and add one thing. “Thank you. What does the envelope mean?”",
       "close": "You don’t have to know the customs to join in."
      }
     }
    },
    "early": {
     "text": "You are at Mei’s house for New Year dinner. Her grandma gives you a red envelope. She says words you do not know. Everyone smiles at you. You do not know what to do.",
     "ask": "Everyone is waiting. What do you do?",
     "talk": "What is something new you tried at a friend’s house?",
     "choices": {
      "askmei": {
       "label": "Say, “Thank you,” and ask Mei what to do",
       "impact": "“Thank you” is always a good start. Mei can help you. It is okay not to know.",
       "next": "Ask Mei, “How do I say Happy New Year?”",
       "close": "It is okay to ask."
      },
      "open": {
       "label": "Rip it open and shout, “Money!”",
       "impact": "A gift is exciting. But some families open these later. Mei’s grandma may feel surprised.",
       "next": "Put it away. Say, “Thank you so much.”",
       "close": "Not sure? Slow down and ask."
      },
      "freeze": {
       "label": "Say a tiny “thanks” and look down",
       "impact": "You said thanks. That is good. But now you look sad. Mei’s family wants you to have fun.",
       "next": "Look up and smile. Ask, “What is the envelope for?”",
       "close": "You can join in and ask."
      }
     }
    }
   }
  },
  {
   "id": "belonging-fasting",
   "title": "Not even water?",
   "place": "Park court · evening practice",
   "text": "At the water break, Idris sits on the bench without his bottle. “I’m fasting for Ramadan,” he says. “Nothing until sunset.” Before you can stop yourself, you blurt, “Not even water? That’s crazy.” Idris looks down at his sneakers, and your stomach drops.",
   "ask": "The words are already out. What do you do next?",
   "alt": "Outdoors at evening, a teammate looks down, a little stung, while you rub the back of your neck in an awkward silence.",
   "talk": "Have you ever said something that came out wrong? What is a good way to ask about something that is new to you?",
   "scene": {
    "bg": "dusk",
    "me": [
     "regret",
     "neck"
    ],
    "them": [
     [
      "k5",
      "stung",
      "down"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "push",
     "kind": "risky",
     "act": "calm",
     "label": "Say, “That can’t be good for you. Just take a sip. Nobody will know”",
     "impact": "You’re worried about him, and the worry is kind. But Idris and his family know far more about fasting than you do. Pushing him to break his fast can sound like his choice needs your approval, and he may stop mentioning it.",
     "next": "Step back from the advice. “Sorry, that’s your call, not mine. I’ve just never fasted. What’s it like?”",
     "close": "Being surprised by a choice doesn’t make it yours to fix."
    },
    {
     "id": "sorry",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “Sorry, that came out wrong. I didn’t know. What’s it like?”",
     "impact": "A quick, honest sorry shows the problem was your words and not his fast. Asking what it’s like turns surprise into real interest. Many people are glad to talk about something that matters to them when the question is kind.",
     "next": "Listen to his answer without comparing or debating. If he doesn’t feel like explaining right now, “No worries” is enough.",
     "close": "Surprise is fine. It’s what you say next that counts."
    },
    {
     "id": "drop",
     "kind": "mixed",
     "act": "walk",
     "label": "Say nothing more and jog back to the drill",
     "impact": "Leaving it alone keeps you from making it worse, and that instinct isn’t a bad one. But “That’s crazy” is still hanging in the air, and Idris can’t tell whether you meant it. A small sorry would clear it up in seconds.",
     "next": "Find him before practice ends. “Hey, sorry about what I said. I was surprised, that’s all. It sounds hard, and kind of impressive.”",
     "close": "A sorry you skip tends to follow you around."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the water break, Idris sits on the bench with no bottle. “I’m fasting for Ramadan,” he says. “Nothing until sunset.” You blurt out, “Not even water? That’s crazy.” Idris looks down at his sneakers. Your stomach drops.",
     "ask": "The words are already out. What do you do next?",
     "talk": "Have you ever said something that came out wrong? What did you do next?",
     "choices": {
      "push": {
       "label": "Say, “That can’t be good for you. Just take a sip”",
       "impact": "You are worried about him, and that is kind. But Idris and his family have thought about this a lot. Pushing him can feel like you don’t respect his choice.",
       "next": "Step back. “Sorry, that’s your call, not mine. I’ve never fasted. What’s it like?”",
       "close": "It’s his choice, not yours to fix."
      },
      "sorry": {
       "label": "Say, “Sorry, that came out wrong. What’s it like?”",
       "impact": "A quick sorry shows the problem was your words, not his fast. Asking what it’s like shows you really want to know. Many people like to share what matters to them.",
       "next": "Listen to his answer. If he doesn’t want to explain right now, just say, “No worries.”",
       "close": "Surprise is fine. What you say next counts."
      },
      "drop": {
       "label": "Say nothing more and jog back to the drill",
       "impact": "You don’t make it worse, and that is something. But “That’s crazy” is still in the air. Idris can’t tell if you meant it.",
       "next": "Find him before practice ends. “Sorry about what I said. I was just surprised.”",
       "close": "A skipped sorry tends to follow you around."
      }
     }
    },
    "early": {
     "title": "No snack today?",
     "place": "Park · practice time",
     "text": "It is snack time at practice. Idris does not take a snack. “I am fasting today with my family,” he says. You say, “No snack? That’s so weird!” Idris looks down.",
     "ask": "You already said it. What do you do now?",
     "talk": "What can you say when something is new to you?",
     "choices": {
      "push": {
       "label": "Say, “Just eat one. No one will know”",
       "impact": "You want Idris to feel good. But fasting is his family’s way. Pushing him is not fair to him.",
       "next": "Say, “Sorry. It is your choice. What is fasting like?”",
       "close": "It is his choice to make."
      },
      "sorry": {
       "label": "Say, “Sorry. I did not know. What is it like?”",
       "impact": "You say sorry right away. Now Idris knows you care. He may tell you about it.",
       "next": "Listen to him. Then go play together.",
       "close": "New to you is not weird."
      },
      "drop": {
       "label": "Say nothing and run back to play",
       "impact": "You stop there. That is good. But “weird” may still hurt Idris.",
       "next": "Go find Idris. Say, “Sorry I said weird.”",
       "close": "A quick sorry helps a lot."
      }
     }
    }
   }
  },
  {
   "id": "belonging-hearing",
   "title": "What’s on her ear?",
   "place": "Playground · Saturday morning",
   "text": "You’re pushing your little cousin Beto on the swings. On the next swing is Hana from your school, who wears hearing aids with bright purple pieces. Beto points and shouts, “What’s that on her ear?” Hana glances over. Your face goes hot.",
   "ask": "Beto is still pointing. What do you do?",
   "alt": "At a playground, your little cousin points with a curious face at a girl nearby, who looks over calmly while you rub your neck.",
   "talk": "What do you do when you’re curious about someone? What could you say to a little kid who asks a loud question?",
   "scene": {
    "bg": "brick",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k9",
      "curious",
      "point"
     ],
     [
      "k10",
      "neutral",
      "down"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "answer",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Tell Beto, “Those are hearing aids. They help her hear,” and say hi to Hana",
     "impact": "A plain, friendly answer tells Beto that hearing aids are ordinary and fine to talk about. Saying hi treats Hana like a person on the swings, not a mystery. She may add something herself or just keep swinging, and both are fine.",
     "next": "If Beto has more questions, let Hana decide whether she wants to answer them. Then get back to swinging.",
     "close": "A calm answer shows there’s nothing to hide."
    },
    {
     "id": "shush",
     "kind": "risky",
     "act": "walk",
     "label": "Whisper, “Shh, don’t point!” and steer Beto over to the slide",
     "impact": "You’re trying to spare Hana, and stopping the pointing is fair. But shushing and hurrying off can teach Beto that hearing aids are something bad or secret. Hana also sees two people rush away from her, which may sting more than the question did.",
     "next": "Come back to it. Tell Beto, “Those are hearing aids. They help her hear.” If Hana is still there, give her a wave.",
     "close": "Hushing a question can make it seem shameful."
    },
    {
     "id": "later",
     "kind": "mixed",
     "act": "calm",
     "label": "Say, “I’ll tell you later,” and push the swing higher",
     "impact": "You kept things calm, and you do plan to answer him. But Beto’s question is left floating in the air, and Hana heard it too. Putting it off can make it seem like something that can’t be said out loud.",
     "next": "Answer now, in a normal voice. “They’re hearing aids. They help her hear. Cool color, right?” Then smile at Hana.",
     "close": "A simple answer now beats a whisper later."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are pushing your little cousin Beto on the swings. Hana from your school is on the next swing. She wears purple hearing aids. Beto points and shouts, “What’s that on her ear?” Hana looks over. Your face gets hot.",
     "ask": "Beto is still pointing. What do you do?",
     "talk": "What do you do when you are curious about someone? How can you ask in a kind way?",
     "choices": {
      "answer": {
       "label": "Tell Beto, “Those are hearing aids. They help her hear.” Say hi to Hana",
       "impact": "A plain, friendly answer shows Beto that hearing aids are normal to talk about. Saying hi shows Hana you see her as a kid on the swings.",
       "next": "If Beto asks more, let Hana choose if she wants to answer. Then get back to swinging.",
       "close": "A calm answer shows there’s nothing to hide."
      },
      "shush": {
       "label": "Whisper, “Shh, don’t point!” and take Beto to the slide",
       "impact": "You want to protect Hana’s feelings. But hurrying away can teach Beto that hearing aids are bad or secret. Hana sees you rush off, and that may sting.",
       "next": "Go back to it. Tell Beto, “Those are hearing aids. They help her hear.” Wave to Hana.",
       "close": "Hushing a question can make it seem bad."
      },
      "later": {
       "label": "Say, “I’ll tell you later,” and push the swing higher",
       "impact": "You stayed calm, and you plan to answer him. But Hana heard the question too. Waiting can make it seem like something you can’t say out loud.",
       "next": "Answer now in a normal voice. “They’re hearing aids. They help her hear.” Then smile at Hana.",
       "close": "A simple answer now beats a whisper later."
      }
     }
    },
    "early": {
     "text": "You push your little cousin Beto on the swing. Hana swings next to you. She has purple hearing aids. Beto points. “What’s on her ear?” he shouts. Hana looks at you.",
     "ask": "Beto is still pointing. What do you do?",
     "talk": "How can you ask about something in a kind way?",
     "choices": {
      "answer": {
       "label": "Say, “They help her hear,” and wave to Hana",
       "impact": "Beto gets a true answer. Hana sees you are friendly. Hearing aids are okay to talk about.",
       "next": "Say, “Hi, Hana!” Then keep on swinging.",
       "close": "A kind answer helps everyone."
      },
      "shush": {
       "label": "Say, “Shh!” and pull Beto away",
       "impact": "You do not want Hana to feel bad. But now Beto thinks it is a bad thing. Hana sees you run off.",
       "next": "Go back. Tell Beto, “They help her hear.” Wave to Hana.",
       "close": "Hearing aids are not a secret."
      },
      "later": {
       "label": "Say, “I’ll tell you later”",
       "impact": "You stay calm. That is good. But Beto still does not know, and Hana heard him.",
       "next": "Tell him now. “They help her hear. I like the purple.”",
       "close": "Say the kind, true thing now."
      }
     }
    }
   }
  },
  {
   "id": "belonging-loud",
   "title": "Too loud on the bus",
   "place": "School bus · field trip morning",
   "text": "The bus to the science museum is roaring. Half the class is singing, and someone is drumming on a seat. Beside you, Kwame has pulled up his hood and pressed his hands over his ears. His eyes are squeezed shut. You were about to join the next verse.",
   "ask": "The next song is starting. What do you do?",
   "alt": "On a noisy bus, the classmate beside you looks overwhelmed and holds his head while you look at him, unsure.",
   "talk": "What sounds, lights or crowds feel like too much for you? How could a friend help without making it a big deal?",
   "scene": {
    "bg": "bus",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k11",
      "overwhelmed",
      "headHold"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "sing",
     "kind": "risky",
     "act": "joke",
     "label": "Nudge him and say, “Come on, sing! It’s fun,” then join in loudly",
     "impact": "You want him to share the fun, and for you the noise really is fun. But the same sound can land very differently in another person’s ears. For Kwame it may feel closer to pain than to a party, and a nudge is one more thing to handle.",
     "next": "Bring your own volume down and check in quietly. “Is it too loud? Want to trade so you’re by the window?”",
     "close": "What’s fun for you can be too much for someone else."
    },
    {
     "id": "space",
     "kind": "mixed",
     "act": "silent",
     "label": "Leave him alone and keep your own singing quiet",
     "impact": "Giving him space and turning yourself down are both thoughtful. But Kwame is still stuck in the noise with nobody checking on him. He may not want attention, yet a quiet question would let him decide that for himself.",
     "next": "Lean over and ask softly, “Too loud? Anything that would help?” If he shakes his head, you can leave it there.",
     "close": "Space is kind. Space with a check-in is kinder."
    },
    {
     "id": "check",
     "kind": "strong",
     "act": "help",
     "label": "Lean in and ask quietly, “Too loud? Want my earbuds or the window seat?”",
     "impact": "A quiet question gives Kwame a choice without putting a spotlight on him. He knows what helps him, so he might take the earbuds, switch seats or say he’s fine. Any of those is easier with someone on his side.",
     "next": "Go with his answer. If the noise is still too much, offer to go with him to ask the teacher about a seat up front.",
     "close": "Ask quietly, then follow their lead."
    }
   ],
   "levels": {
    "upper": {
     "text": "The bus to the science museum is so loud. Half the class is singing, and someone is drumming on a seat. Next to you, Kwame has his hood up and his hands over his ears. His eyes are shut tight. You were about to sing too.",
     "ask": "The next song is starting. What do you do?",
     "talk": "What sounds or crowds feel like too much for you? What helps?",
     "choices": {
      "sing": {
       "label": "Nudge him and say, “Come on, sing! It’s fun”",
       "impact": "You want him to have fun too. But the same noise can feel very different to another person. For Kwame it may even hurt, and a nudge adds more.",
       "next": "Turn your own voice down and ask quietly, “Is it too loud? Want the window seat?”",
       "close": "Fun for you can be too much for someone else."
      },
      "space": {
       "label": "Leave him alone and keep your own singing quiet",
       "impact": "Giving him space and being quieter are both thoughtful. But Kwame is still stuck in the noise, and nobody has checked on him.",
       "next": "Lean over and ask softly, “Too loud? Would anything help?” If he shakes his head, that’s okay.",
       "close": "Space is kind. A check-in is kinder."
      },
      "check": {
       "label": "Ask quietly, “Too loud? Want my earbuds or the window seat?”",
       "impact": "A quiet question lets Kwame choose without everyone looking at him. He knows what helps him. It is easier with a friend on his side.",
       "next": "Go with his answer. If it is still too loud, offer to go with him to ask the teacher.",
       "close": "Ask quietly, then follow their lead."
      }
     }
    },
    "early": {
     "text": "The bus is very loud. Kids are singing and banging. Kwame sits next to you. His hands are over his ears. His eyes are shut tight.",
     "ask": "A new song starts. What do you do?",
     "talk": "What feels too loud for you? What helps?",
     "choices": {
      "sing": {
       "label": "Say, “Sing with us!” and sing loud",
       "impact": "Singing is fun for you. But the noise may hurt Kwame’s ears. More noise makes it worse.",
       "next": "Use a soft voice. Ask, “Is it too loud?”",
       "close": "Loud is not fun for everyone."
      },
      "space": {
       "label": "Leave Kwame alone and sing softly",
       "impact": "You are quiet for him. That is kind. But Kwame is still stuck in the noise.",
       "next": "Ask in a soft voice, “Do you need help?”",
       "close": "A soft check-in is kind."
      },
      "check": {
       "label": "Ask softly, “Too loud? Want the window seat?”",
       "impact": "Kwame gets to pick what helps. No one stares at him. He knows you are on his side.",
       "next": "Do what he picks. You can tell the teacher together.",
       "close": "Ask softly. Then listen."
      }
     }
    }
   }
  },
  {
   "id": "belonging-pizza",
   "title": "Only pepperoni",
   "place": "Ball field · end-of-season party",
   "text": "It’s the end-of-season party. Coach Barros has set out three pizzas on the bleachers, and every one is pepperoni. Your family doesn’t eat meat. Rowan hands you a loaded plate. “Here, I grabbed you two slices!” Your stomach growls, and a few teammates look over.",
   "ask": "Rowan is holding out the plate. What do you do?",
   "alt": "On a sports field, a happy teammate holds something out to you while your coach smiles nearby and you hug your arms.",
   "talk": "Is there something you eat, or don’t eat, that is different from your friends? What makes it easy or hard to say so?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "hug"
    ],
    "them": [
     [
      "k12",
      "happy",
      "offer"
     ],
     [
      "coach",
      "smile",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "eat",
     "kind": "risky",
     "act": "giveIn",
     "label": "Take the plate and eat a slice so nobody notices",
     "impact": "Not wanting to stand out at a party makes sense. But eating it means setting aside something that matters in your family, and you may feel uneasy about it afterward. Coach and Rowan also never find out, so the next party will look the same.",
     "next": "Next time, a few easy words will do. “No thanks, I don’t eat meat.” You can also let Coach know before the next team party.",
     "close": "Fitting in shouldn’t cost you what matters to you."
    },
    {
     "id": "say",
     "kind": "strong",
     "act": "tell",
     "label": "Say, “Thanks, Rowan, but I don’t eat meat,” and ask Coach if there’s anything else",
     "impact": "Said in a plain, friendly way, it becomes an ordinary fact about you, like being left-handed. Most adults would rather know than have you go hungry. Now Coach can plan for you, and maybe for someone else who never spoke up.",
     "next": "If there’s nothing else today, fill up on the fruit and chips. Before the next party, ask early. “Coach, could one pizza be plain cheese?”",
     "close": "Saying what you need is not being difficult."
    },
    {
     "id": "full",
     "kind": "mixed",
     "act": "lie",
     "label": "Say, “I’m not hungry, thanks,” and sip your water",
     "impact": "You stayed polite and kept to what your family does, and both are good. But it isn’t true, so you sit there hungry while everyone eats. Coach would probably want to help and can’t, because the real reason stayed hidden.",
     "next": "Trade the cover story for the short truth. “Actually, I don’t eat meat. Is there anything else?” It takes five seconds.",
     "close": "A polite excuse can leave you hungry."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is the end-of-season party. Coach Barros has three pizzas on the bleachers. Every one has pepperoni. Your family doesn’t eat meat. Rowan hands you a full plate. “Here, I got you two slices!” Your stomach growls.",
     "ask": "Rowan is holding out the plate. What do you do?",
     "talk": "Is there something you eat, or don’t eat, that is different from your friends?",
     "choices": {
      "eat": {
       "label": "Take the plate and eat a slice so nobody notices",
       "impact": "You don’t want to stand out, and that makes sense. But not eating meat matters in your family, and you may feel bad later. Coach never finds out, so nothing changes.",
       "next": "Next time, a few words will do. “No thanks, I don’t eat meat.” You can tell Coach before the next party.",
       "close": "Fitting in shouldn’t cost what matters to you."
      },
      "say": {
       "label": "Say, “Thanks, but I don’t eat meat,” and ask Coach what else there is",
       "impact": "You say it in a plain, friendly way, so it is no big deal. Most adults want to know so you don’t go hungry. Now Coach can plan for you.",
       "next": "If there is nothing else, fill up on fruit and chips. Next time, ask Coach early for a cheese pizza.",
       "close": "Saying what you need is not being difficult."
      },
      "full": {
       "label": "Say, “I’m not hungry, thanks,” and sip your water",
       "impact": "You were polite, and you kept to what your family does. But it isn’t true, so you sit there hungry. Coach can’t help with a problem nobody mentions.",
       "next": "Tell the short truth. “Actually, I don’t eat meat. Is there anything else?”",
       "close": "A polite excuse can leave you hungry."
      }
     }
    },
    "early": {
     "text": "It is the team party. Coach Barros has pizza. Every slice has meat on it. Your family does not eat meat. Rowan gives you a plate. “I got you two!”",
     "ask": "Rowan holds out the plate. What do you do?",
     "talk": "What foods does your family eat or not eat?",
     "choices": {
      "eat": {
       "label": "Take the plate and eat the pizza",
       "impact": "You want to be like your team. But your family does not eat meat. You may feel bad after.",
       "next": "Next time, say, “No thanks. I don’t eat meat.”",
       "close": "You can say what you eat."
      },
      "say": {
       "label": "Say, “I don’t eat meat,” and ask Coach",
       "impact": "You say it in a nice way. Now Coach knows. Coach can find food for you.",
       "next": "Ask, “Coach, is there food with no meat?”",
       "close": "It is okay to say what you need."
      },
      "full": {
       "label": "Say, “I’m not hungry,” and drink water",
       "impact": "You are polite. But it is not true. Now you are hungry at the party.",
       "next": "Tell the truth. “I don’t eat meat. Is there more food?”",
       "close": "The truth helps Coach help you."
      }
     }
    }
   }
  },
  {
   "id": "belonging-gate",
   "title": "What did she say?",
   "place": "School gate · pickup time",
   "text": "Mom waves from the gate and calls to you in the language your family speaks at home. She’s asking whether you remembered your jacket. Yasmin, walking beside you, turns. “Whoa, what did she say?” A few other kids look over, and your shoulders creep up.",
   "ask": "Mom is waiting for your answer. What do you do?",
   "alt": "At a school gate, your mom waves happily while a curious classmate beside you asks a question and you hug your arms.",
   "talk": "What is something your family does that other families might not? When do you feel proud of it, and when do you feel shy?",
   "scene": {
    "bg": "gate",
    "me": [
     "embarrassed",
     "hug"
    ],
    "them": [
     [
      "mom",
      "happy",
      "wave"
     ],
     [
      "k6",
      "curious",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "both",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Answer Mom in your language, then tell Yasmin, “She asked about my jacket”",
     "impact": "Answering Mom the way you always do keeps things warm between you two. Telling Yasmin what it meant lets her in and turns a curious look into a normal conversation. Speaking two languages is a skill many people wish they had.",
     "next": "If Yasmin is interested, teach her one word, like “hello” or “jacket.” If you’d rather not, the short answer is plenty.",
     "close": "Your home language can come to school with you."
    },
    {
     "id": "english",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Answer in English and mutter, “Mom, not here. Just speak English”",
     "impact": "Feeling eyes on you is uncomfortable, and wanting to blend in is normal. But Mom may hear that you’re embarrassed by her, or by how your family talks. That can hurt her, and it treats a part of you as something to hide.",
     "next": "In the car, tell her what happened. “I got embarrassed when people looked. I’m sorry I said that.” She may have felt the same way once.",
     "close": "Blending in costs too much if it means hiding home."
    },
    {
     "id": "hurry",
     "kind": "mixed",
     "act": "ignore",
     "to": 1,
     "label": "Nod at Mom, shrug at Yasmin, and hurry to the car",
     "impact": "You didn’t push Mom away, and you got out of an awkward moment fast. But Yasmin sounded curious, not unkind, and a shrug closes a door she was holding open. The more often you dodge the question, the bigger it can feel.",
     "next": "Tomorrow you could tell Yasmin, “She was asking about my jacket. We speak another language at home.” Short and true.",
     "close": "A curious question is often a friendly one."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom waves from the gate and calls to you in the language your family speaks at home. She is asking if you have your jacket. Yasmin is walking next to you. “Whoa, what did she say?” Other kids look over. Your shoulders go up.",
     "ask": "Mom is waiting for your answer. What do you do?",
     "talk": "What does your family do that other families might not? When do you feel proud of it?",
     "choices": {
      "both": {
       "label": "Answer Mom in your language. Tell Yasmin, “She asked about my jacket”",
       "impact": "You answer Mom the way you always do, and that keeps things warm. Telling Yasmin lets her in. Speaking two languages is a skill many people wish they had.",
       "next": "If Yasmin wants to know more, teach her one word, like “hello.” If not, that’s fine too.",
       "close": "Your home language can come to school with you."
      },
      "english": {
       "label": "Answer in English and mutter, “Mom, just speak English”",
       "impact": "It feels strange when people look, and you want to blend in. But Mom may think you are embarrassed by her. That can hurt, and it hides a part of you.",
       "next": "In the car, tell her, “I got embarrassed when people looked. I’m sorry I said that.”",
       "close": "Blending in costs too much if it hides home."
      },
      "hurry": {
       "label": "Nod at Mom, shrug at Yasmin, and hurry to the car",
       "impact": "You didn’t push Mom away, and the awkward moment ended fast. But Yasmin was curious, not mean. A shrug shuts her out.",
       "next": "Tomorrow, tell Yasmin, “She asked about my jacket. We speak another language at home.”",
       "close": "A curious question is often a friendly one."
      }
     }
    },
    "early": {
     "text": "Mom waves at the gate. She calls to you in your home language. Yasmin is next to you. “What did she say?” Yasmin asks. Other kids look at you.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What is special about how your family talks?",
     "choices": {
      "both": {
       "label": "Answer Mom. Tell Yasmin what Mom said",
       "impact": "Mom is happy to hear you. Yasmin learns something new. Two languages are a cool thing to have.",
       "next": "Teach Yasmin one word, like “hello.”",
       "close": "Your home words are good words."
      },
      "english": {
       "label": "Tell Mom, “Don’t talk like that here”",
       "impact": "You feel shy when kids look. But Mom may feel sad. Your home language is part of you.",
       "next": "Hug Mom. Say, “I’m sorry. I felt shy.”",
       "close": "Home words are not for hiding."
      },
      "hurry": {
       "label": "Say nothing and run to the car",
       "impact": "You did not hurt Mom. But Yasmin just wanted to know. She may feel left out.",
       "next": "Tell Yasmin tomorrow. “Mom asked about my jacket.”",
       "close": "Yasmin was just curious."
      }
     }
    }
   }
  },
  {
   "id": "belonging-bonnet",
   "title": "Zuri’s bonnet",
   "place": "Your room · sleepover bedtime",
   "text": "It’s your sleepover, and everyone is brushing teeth and unrolling sleeping bags. Zuri pulls a shiny satin bonnet over her braids. You’ve never seen one before, and your eyebrows shoot up before you can stop them. Zuri notices. “What?” she asks.",
   "ask": "Zuri is looking right at you. What do you say?",
   "alt": "In a bedroom at night, a friend with braids looks at you with a curious face while you cover your mouth in surprise.",
   "talk": "What is part of your bedtime or morning routine that a friend might not know about? How would you like to be asked about it?",
   "scene": {
    "bg": "room",
    "me": [
     "shock",
     "mouthCover"
    ],
    "them": [
     [
      "k1",
      "curious",
      "down"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "tease",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “You look like my grandma in her shower cap”",
     "impact": "Among friends, a joke can feel like the easy way through a surprise. But this one makes Zuri’s routine the punchline in front of everyone. She might laugh along while wishing she had left the bonnet in her bag.",
     "next": "Fix it fast. “Sorry, that wasn’t funny. I’ve just never seen one. What does it do?” Then let her tell you.",
     "close": "New to you doesn’t mean funny."
    },
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Sorry, I’ve just never seen one of those. What’s it for?”",
     "impact": "Owning your surprise and asking with real interest shows Zuri you’re curious, not judging. She gets to be the expert on her own routine. She might explain that it protects her braids overnight, and now you know your friend a little better.",
     "next": "Take her answer as it comes, and share something back. Everyone has a bedtime habit that somebody else has never seen.",
     "close": "Curious and kind can be the same question."
    },
    {
     "id": "funny",
     "kind": "mixed",
     "act": "calm",
     "label": "Say, “That looks kind of funny. Why do you wear it?”",
     "impact": "Asking why is a good instinct, because you do want to understand. But “funny” puts a judgment on it before she has said a word. Zuri may answer the question and still feel that her normal looked strange to you.",
     "next": "Keep the question and drop the verdict. “I’ve never seen one of those. What’s it for?” That version invites her to share.",
     "close": "Ask about it without grading it."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is your sleepover. Everyone is brushing teeth and rolling out sleeping bags. Zuri pulls a shiny bonnet over her braids. You have never seen one, and your eyebrows shoot up. Zuri sees. “What?” she asks.",
     "ask": "Zuri is looking right at you. What do you say?",
     "talk": "What is part of your bedtime routine that a friend might not know about?",
     "choices": {
      "tease": {
       "label": "Laugh and say, “You look like my grandma in her shower cap”",
       "impact": "A joke can feel like the easy way out of a surprise. But this one makes fun of Zuri’s routine in front of everyone. She might laugh along and still feel hurt.",
       "next": "Fix it fast. “Sorry, that wasn’t funny. I’ve never seen one. What does it do?”",
       "close": "New to you doesn’t mean funny."
      },
      "ask": {
       "label": "Say, “Sorry, I’ve never seen one of those. What’s it for?”",
       "impact": "You own your surprise and ask because you want to know. Zuri gets to be the expert. She might say it keeps her braids neat while she sleeps.",
       "next": "Listen to her answer. Then share a bedtime habit of your own.",
       "close": "Curious and kind can be the same question."
      },
      "funny": {
       "label": "Say, “That looks kind of funny. Why do you wear it?”",
       "impact": "Asking why is a good idea, because you want to understand. But “funny” judges it before she can explain. She may still feel like she looked strange to you.",
       "next": "Keep the question and drop “funny.” “I’ve never seen one. What’s it for?”",
       "close": "Ask about it without judging it."
      }
     }
    },
    "early": {
     "text": "Your friends sleep over at your house. Zuri puts a shiny bonnet over her braids. You have never seen one. You make a surprised face. Zuri sees. “What?” she asks.",
     "ask": "Zuri looks at you. What do you say?",
     "talk": "What do you do to get ready for bed?",
     "choices": {
      "tease": {
       "label": "Laugh and say, “You look so silly!”",
       "impact": "It is new to you, so you laugh. But Zuri wears it every night. She may feel sad.",
       "next": "Say, “Sorry. I have not seen one before. What is it for?”",
       "close": "New is not the same as silly."
      },
      "ask": {
       "label": "Say, “I never saw one. What is it for?”",
       "impact": "You ask in a kind way. Zuri can tell you about it. It keeps her braids nice.",
       "next": "Listen to Zuri. Then tell her how you get ready for bed.",
       "close": "Kind questions help you learn."
      },
      "funny": {
       "label": "Say, “That looks funny. Why do you wear it?”",
       "impact": "Asking why is good. But “funny” can hurt. Zuri may think you do not like it.",
       "next": "Just ask the kind part. “What is it for?”",
       "close": "Ask without saying “funny.”"
      }
     }
    }
   }
  }
 ]
});
