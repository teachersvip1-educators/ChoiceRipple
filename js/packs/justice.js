/* ChoiceLabs — Justice and compassion (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js justice */
CRData.pack({
 "topic": "justice",
 "scenarios": [
  {
   "id": "justice-shelf",
   "title": "The shelf gave way",
   "place": "Science room · after lunch",
   "verse": {
    "ref": "Proverbs 31:8–9",
    "usfm": "PRO.31.8-9"
   },
   "text": "A tray of bean plants crashes off the shelf, and dirt sprays across the floor. Arjun is standing closest. “Arjun, again?” someone groans, and kids laugh. You saw the bracket snap on its own. Your heart thumps. Ms. Halvorsen turns and asks, “What happened?”",
   "ask": "Ms. Halvorsen is waiting. What do you do?",
   "alt": "In a science room, a boy looks down with a hurt face while your teacher looks around, confused, and you stand tense nearby.",
   "talk": "When have you seen someone blamed for something they didn’t do? What made it easy or hard to speak up?",
   "adult": "teacher",
   "scene": {
    "bg": "lab",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "k5",
      "hurt",
      "down"
     ],
     [
      "teacher",
      "confused",
      "half"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "quiet",
     "kind": "risky",
     "act": "silent",
     "label": "Stay quiet and help sweep up the dirt. It will blow over by tomorrow",
     "impact": "Speaking up in front of everyone feels risky, and helping clean is kind. But staying quiet lets the class keep believing Arjun did it. A story like that can stick to a person long after the dirt is swept up.",
     "next": "It isn’t too late. Before class ends, tell Ms. Halvorsen, “I saw the shelf break. Arjun didn’t touch it.”",
     "close": "Silence can let an unfair story stand."
    },
    {
     "id": "saw",
     "kind": "strong",
     "act": "calm",
     "to": "adult",
     "label": "Say, “It wasn’t Arjun. I saw the bracket snap,” and point to the broken shelf",
     "impact": "You told what you saw, plainly and without blaming anyone else. That clears Arjun’s name right away, and Ms. Halvorsen can fix the shelf before it falls again. Arjun also learns that someone in the room is on his side.",
     "next": "Later, tell Arjun, “That wasn’t fair. Sorry people jumped on you.” Then offer to help him re-pot a few plants.",
     "close": "Standing up for someone can take just one true sentence."
    },
    {
     "id": "later",
     "kind": "mixed",
     "act": "kind",
     "to": 0,
     "label": "Wait until after class, then whisper to Arjun, “I know it wasn’t you”",
     "impact": "Your words might mean a lot to Arjun, because now he knows he isn’t alone. But the class and Ms. Halvorsen still think he broke it. The kind word stayed private while the unfair blame stayed public.",
     "next": "Go one step further: “Want to come with me and tell Ms. Halvorsen what really happened?”",
     "close": "Comfort helps, and the truth said out loud helps even more."
    }
   ],
   "levels": {
    "upper": {
     "text": "A tray of bean plants crashes off the shelf. Dirt sprays all over the floor. Arjun is standing closest. “Arjun, again?” someone groans, and kids laugh. You saw the shelf snap by itself. Your heart thumps as Ms. Halvorsen asks, “What happened?”",
     "ask": "Ms. Halvorsen is waiting. What do you do?",
     "talk": "Have you ever seen someone blamed for something they didn’t do? What made it hard to speak up?",
     "choices": {
      "quiet": {
       "label": "Stay quiet and help sweep up the dirt. It will be forgotten tomorrow",
       "impact": "Speaking up in front of everyone feels scary, and helping clean is kind. But now the class thinks Arjun did it. That story might stick to him for a long time.",
       "next": "It’s not too late. Before class ends, tell Ms. Halvorsen, “I saw the shelf break. Arjun didn’t touch it.”",
       "close": "Staying quiet can let an unfair story stand."
      },
      "saw": {
       "label": "Say, “It wasn’t Arjun. I saw the shelf snap,” and point to it",
       "impact": "You told what you saw, without blaming anyone else. Arjun’s name is cleared right away. Ms. Halvorsen can fix the shelf, and Arjun knows someone is on his side.",
       "next": "Later, tell Arjun, “That wasn’t fair. Sorry people blamed you.” Offer to help him re-pot the plants.",
       "close": "Standing up for someone can take one true sentence."
      },
      "later": {
       "label": "After class, whisper to Arjun, “I know it wasn’t you”",
       "impact": "Your words might mean a lot to Arjun. But the class and Ms. Halvorsen still think he broke it. The kind words stayed secret, and the blame did not.",
       "next": "Take one more step: “Want to come with me and tell Ms. Halvorsen what really happened?”",
       "close": "Kind words help. True words out loud help even more."
      }
     }
    },
    "early": {
     "text": "A cup of plants falls off the shelf. Dirt goes all over the floor. Kids say, “Arjun did it!” But you saw the shelf tip by itself. Arjun looks sad.",
     "ask": "Your teacher asks, “What happened?” What do you do?",
     "talk": "Have you seen someone blamed when it was not their fault?",
     "choices": {
      "quiet": {
       "label": "Say nothing and help pick up the dirt",
       "impact": "Helping clean is nice. But now everyone thinks Arjun did it. That is not fair to him.",
       "next": "Tell your teacher, “I saw the shelf tip. It was not Arjun.”",
       "close": "You can tell what you saw."
      },
      "saw": {
       "label": "Say, “It was not Arjun. The shelf tipped”",
       "impact": "You tell the truth. Now your teacher knows. Arjun feels better because you helped him.",
       "next": "Tell Arjun, “Sorry they blamed you.” Help him put the dirt back.",
       "close": "One true sentence can help a friend."
      },
      "later": {
       "label": "Tell only Arjun, “I know it was not you”",
       "impact": "That is kind. Arjun feels less alone. But the teacher still thinks he did it.",
       "next": "Say, “Arjun, let’s tell our teacher together.”",
       "close": "Say the truth out loud."
      }
     }
    },
    "high": {
     "text": "In biology lab, a shelf of seedling trays crashes down and soil sprays across the floor. Arjun, who knocked over a beaker last week, is standing closest. “Classic Arjun,” someone mutters, and people laugh. You watched the bracket give way on its own. Your pulse jumps as Ms. Halvorsen asks, “What happened?”",
     "ask": "Ms. Halvorsen is looking around the room. What do you do?",
     "talk": "When have you watched someone’s reputation decide the story before the facts did? What helps you speak up when it would be easier not to?",
     "choices": {
      "quiet": {
       "label": "Stay quiet and grab a broom. It will be old news by Friday",
       "impact": "Speaking up in a room that has already decided feels risky, and helping clean is a decent thing to do. But silence lets the joke become the record. Arjun already carries a reputation, and this adds one more unfair piece to it.",
       "next": "It isn’t too late. Before the bell, tell Ms. Halvorsen, “I saw the bracket fail. Arjun wasn’t touching it.”",
       "close": "Silence can let an unfair story harden into fact."
      },
      "saw": {
       "label": "Say, “It wasn’t Arjun. I saw the bracket give out,” and show her the broken shelf",
       "impact": "You reported what you saw without blaming anyone else, which is exactly what speaking up for someone looks like. Arjun’s name is cleared before the story can spread, and the shelf gets fixed before it hurts anyone. He also finds out that one person in the room didn’t laugh.",
       "next": "Later, tell Arjun, “That was unfair. Sorry people jumped on you.” Then help him salvage the seedlings.",
       "close": "Defending someone can take one plain, true sentence."
      },
      "later": {
       "label": "Catch Arjun after class and say quietly, “I know it wasn’t you”",
       "impact": "That might mean a lot to him, since he now knows someone saw the truth. But the class and Ms. Halvorsen still believe he broke it. Your support stayed private while the blame stayed public, which leaves him to carry it.",
       "next": "Take it one step further: “Want to come with me and tell Ms. Halvorsen what actually happened?”",
       "close": "Private comfort is good. Public truth finishes the job."
      }
     }
    },
    "adult": {
     "place": "Plant lab · Tuesday afternoon",
     "text": "At the plant lab where you work, a shelf of seedling trays crashes to the floor. Arjun, the new tech who has had a couple of rough weeks, is standing closest. “Of course,” a coworker mutters, and someone laughs. You saw the bracket give way on its own. Your supervisor, Ms. Halvorsen, asks, “What happened here?”",
     "ask": "Ms. Halvorsen is waiting for an answer. What do you do?",
     "talk": "When have you seen someone’s reputation decide the story before the facts did? What makes it costly to speak up at work, and what makes it worth it?",
     "choices": {
      "quiet": {
       "label": "Say nothing and start cleaning up. It will be forgotten by next week",
       "impact": "Speaking up when the room has already decided feels awkward, and pitching in on the mess is decent. But silence lets the joke become the official version. For a new hire on thin ice, one more unfair mark can shape a performance review.",
       "next": "It isn’t too late. Before the day ends, tell Ms. Halvorsen, “I saw the bracket fail. Arjun wasn’t near it.”",
       "close": "Silence can let an unfair story become the record."
      },
      "saw": {
       "label": "Say, “It wasn’t Arjun. The bracket gave out. I saw it,” and show her the shelf",
       "impact": "You gave the facts without pointing at anyone else, which is what speaking up for someone usually looks like at work. Arjun’s name is cleared before the story travels, and the faulty shelf gets fixed. He also learns he has at least one ally on the team.",
       "next": "Later, tell Arjun, “That was unfair. Sorry people assumed.” Then help him salvage what can be re-potted.",
       "close": "Defending someone can take one plain, true sentence."
      },
      "later": {
       "label": "Find Arjun at the end of the shift and say quietly, “I know it wasn’t you”",
       "impact": "That might mean a great deal to him, since he now knows someone saw the truth. But the supervisor and the team still believe he caused it. Your support stayed private while the blame stayed public, and he is the one left carrying it.",
       "next": "Go one step further: “Want me to come with you and tell Ms. Halvorsen what really happened?”",
       "close": "Private comfort is good. Public truth finishes the job."
      }
     }
    }
   }
  },
  {
   "id": "justice-turns",
   "title": "Same names every week",
   "place": "Youth room · Sunday morning",
   "verse": {
    "ref": "Romans 2:11",
    "usfm": "ROM.2.11"
   },
   "text": "At youth group, Mrs. Castellanos picks who will lead the opening game and read the Bible passage. For the fourth week in a row, she picks you and your friend Diego. Noor, who always sits near the front, lowers her raised hand again. Your cheeks feel warm.",
   "ask": "Youth group is about to start. What do you do?",
   "alt": "In a church room, a girl in a hijab looks down while your leader smiles and talks, and you stand rubbing your neck.",
   "talk": "Who around you gets overlooked, at church, school or home? What is one way you could make room for them?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k6",
      "down",
      "down"
     ],
     [
      "leader",
      "smile",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "After group, ask Mrs. Castellanos, “Could Noor have a turn next week? She’s raised her hand a lot”",
     "impact": "Leaders in a busy room often don’t notice who keeps getting missed. A quiet, respectful question helps Mrs. Castellanos see it without embarrassing anyone. Noor gets a real chance, and the change can last longer than one Sunday.",
     "next": "Next week, sit near Noor and cheer her on when it’s her turn. Afterward, tell her one thing you liked.",
     "close": "Noticing who gets missed is one way to love them."
    },
    {
     "id": "enjoy",
     "kind": "risky",
     "act": "giveIn",
     "label": "Head up front with Diego. You didn’t make the choice, so it isn’t your problem",
     "impact": "It’s true you didn’t pick yourself, and being chosen feels good. But you saw Noor’s hand go down, and nobody else may say anything. Being passed over week after week can teach someone that they don’t matter much here.",
     "next": "Next time, say to Mrs. Castellanos after group, “I think Noor would love a turn.”",
     "close": "Seeing something unfair is the first step to helping."
    },
    {
     "id": "swap",
     "kind": "mixed",
     "act": "share",
     "to": 0,
     "label": "Give Noor your turn this week without saying anything to Mrs. Castellanos",
     "impact": "That’s generous, and Noor gets to lead today. But Mrs. Castellanos still doesn’t see the pattern, so next week things may go right back to the same names. Your kindness fixed one Sunday, not the habit.",
     "next": "Add a quiet word after group: “Could we take turns in order? Some people never get one.”",
     "close": "A kind swap helps today. A kind word can help every week."
    }
   ],
   "levels": {
    "upper": {
     "place": "Kids’ church · Sunday morning",
     "text": "At kids’ church, Mrs. Castellanos picks helpers for the snack cart and the puppet show. For the fourth week in a row, she picks you and Diego. Noor raises her hand every week. She lowers it again. Your cheeks feel warm.",
     "ask": "Kids’ church is starting. What do you do?",
     "talk": "Who gets left out or forgotten at your church or school? What could you do to make room for them?",
     "choices": {
      "ask": {
       "label": "After church, ask Mrs. Castellanos, “Could Noor have a turn next week?”",
       "impact": "Busy leaders don’t always notice who gets missed. Your polite question helps Mrs. Castellanos see it. Noor gets a real turn, and it can last longer than one week.",
       "next": "Next week, sit near Noor and cheer her on. Afterward, tell her one thing she did well.",
       "close": "Noticing who gets missed is one way to love them."
      },
      "enjoy": {
       "label": "Go help with Diego. You didn’t pick yourself, so it’s not your problem",
       "impact": "You didn’t choose, and getting picked feels good. But you saw Noor’s hand go down. If nobody says anything, she might start to feel she doesn’t matter.",
       "next": "Next time, tell Mrs. Castellanos after church, “I think Noor would love a turn.”",
       "close": "Seeing something unfair is the first step to helping."
      },
      "swap": {
       "label": "Give Noor your turn this week, but don’t tell Mrs. Castellanos why",
       "impact": "That is generous, and Noor gets to help today. But Mrs. Castellanos still doesn’t notice. Next week, the same kids might get picked again.",
       "next": "Add a polite word after church: “Could everyone take turns? Some kids never get one.”",
       "close": "A kind swap helps today. A kind word helps every week."
      }
     }
    },
    "early": {
     "place": "Kids’ church · Sunday morning",
     "text": "Mrs. Castellanos picks helpers for snack time. She picks you again. Noor puts her hand up every week. She never gets picked. Noor looks sad.",
     "ask": "Snack time is soon. What do you do?",
     "talk": "Who gets left out where you go? How could you help?",
     "choices": {
      "ask": {
       "label": "Ask, “Can Noor help next time?”",
       "impact": "Mrs. Castellanos did not see it. Now she knows. Noor gets a turn, and she feels happy.",
       "next": "Next week, smile at Noor when she helps.",
       "close": "God sees everyone. You can too."
      },
      "enjoy": {
       "label": "Go help and do not think about Noor",
       "impact": "It is fun to be picked. But Noor still never gets a turn. She feels left out.",
       "next": "Next time, ask, “Can Noor have a turn?”",
       "close": "You can notice who is left out."
      },
      "swap": {
       "label": "Give Noor your turn, but say nothing",
       "impact": "That is kind. Noor helps today. But next week, she might not get picked.",
       "next": "Tell Mrs. Castellanos, “Can we all take turns?”",
       "close": "Kind words can help every week."
      }
     }
    },
    "high": {
     "title": "Same singers every month",
     "place": "Youth room · Wednesday rehearsal",
     "text": "On the youth worship team, Mrs. Castellanos chooses who sings lead each month. Once again, it’s you and Diego. Noor, who practices harder than anyone and has a strong voice, nods and studies her music stand. You can tell she’s trying not to look disappointed. Something about it sits wrong with you.",
     "ask": "Rehearsal is about to start. What do you do?",
     "talk": "Where do you see the same people always getting the spotlight, at church, school or work? What would making room for someone else cost you?",
     "choices": {
      "ask": {
       "label": "After rehearsal, ask Mrs. Castellanos, “Could Noor take a lead next month? She’s ready”",
       "impact": "Leaders juggling a lot often default to the people they already trust, without meaning to. A respectful question helps Mrs. Castellanos notice the pattern without anyone feeling accused. Noor gets a real shot, and the rotation may change for good.",
       "next": "When Noor sings lead, help her prepare if she wants it, and tell her afterward what landed for you.",
       "close": "Making room for someone else is a way of loving them."
      },
      "enjoy": {
       "label": "Take the lead again. You didn’t make the schedule, so it isn’t your call",
       "impact": "You didn’t choose yourself, and being trusted with the lead feels good. But you noticed Noor’s face, and you might be the only one who did. Being passed over month after month can quietly teach someone there’s no place for them here.",
       "next": "Next time, mention it to Mrs. Castellanos after rehearsal: “I think Noor is ready for a lead.”",
       "close": "Noticing an unfair pattern is the first step to changing it."
      },
      "swap": {
       "label": "Quietly hand Noor your solo this month without explaining anything to Mrs. Castellanos",
       "impact": "That’s generous, and Noor gets her moment. But the pattern that kept passing her over is still in place, so next month may look exactly like the last four. You fixed one Sunday, not the habit behind it.",
       "next": "Follow up with Mrs. Castellanos: “Could we rotate leads? Some people never get a turn.”",
       "close": "A generous swap helps once. An honest word can help every month."
      }
     }
    },
    "adult": {
     "title": "Same soloists every season",
     "place": "Choir room · Thursday rehearsal",
     "text": "In the church choir, Mrs. Castellanos chooses the soloists for each season. For the third time this year, it’s you and Diego. Noor, a quiet alto who never misses rehearsal, smiles politely and folds up her music. You have heard her sing on her own, and she is good. She hasn’t had a solo in two years.",
     "ask": "The director is moving on to warm-ups. What do you do?",
     "talk": "Where do the same people always get the opportunities, at church, at work or among friends? What would it cost you to make room for someone else?",
     "choices": {
      "ask": {
       "label": "After rehearsal, ask Mrs. Castellanos, “Would you consider Noor for a solo? She’s ready”",
       "impact": "Busy directors tend to rely on the voices they already trust, usually without meaning to. A respectful question helps Mrs. Castellanos see the pattern without anyone feeling accused. Noor gets a fair hearing, and the habit of the whole choir may shift.",
       "next": "If Noor gets the solo, offer to run it with her before Sunday, and tell her afterward what moved you.",
       "close": "Making room for someone else is a way of loving them."
      },
      "enjoy": {
       "label": "Accept the solo and stay out of it. The director makes those choices, not you",
       "impact": "You didn’t choose yourself, and being trusted with a solo is a good feeling. But you noticed Noor, and you may be the only one who did. Years of being overlooked can quietly convince a faithful person that their gifts aren’t wanted here.",
       "next": "Next season, mention it to Mrs. Castellanos privately: “I’d love to hear Noor take a solo.”",
       "close": "Noticing an unfair pattern is the first step to changing it."
      },
      "swap": {
       "label": "Quietly offer Noor your solo this season without saying anything to the director",
       "impact": "That is generous, and Noor gets her moment. But the habit that kept passing her over is still in place, so next season may look exactly like the last few. You fixed one Sunday, not the pattern behind it.",
       "next": "Follow up with Mrs. Castellanos: “Could solos rotate? Some faithful voices never get a turn.”",
       "close": "A generous swap helps once. An honest word can help for years."
      }
     }
    }
   }
  },
  {
   "id": "justice-visitor",
   "title": "A wave from the hallway",
   "place": "Care home · Saturday visit",
   "verse": {
    "ref": "James 1:27",
    "usfm": "JAS.1.27"
   },
   "text": "You and Mom are walking down the hall to visit Great-Grandpa at his care home. Mrs. Delacroix, who lives two doors down, waves from her chair. “Do you have a minute, dear? Nobody’s come by all week.” You feel shy, and Great-Grandpa is waiting.",
   "ask": "Mom slows down beside you. What do you do?",
   "alt": "In a quiet hallway, an older woman waves hopefully while your mom looks on kindly and you hug your own arms.",
   "talk": "Who near you might be lonely, like an older neighbor or relative? What is one small thing you could do for them this week?",
   "adult": "mom",
   "scene": {
    "bg": "plain",
    "me": [
     "nervous",
     "hug"
    ],
    "them": [
     [
      "grandma",
      "hopeful",
      "wave"
     ],
     [
      "mom",
      "caring",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "wave",
     "kind": "risky",
     "act": "ignore",
     "to": 0,
     "label": "Give a quick wave and keep walking. You don’t even know her",
     "impact": "Talking to someone you don’t know can feel awkward, and you came to see Great-Grandpa. But to Mrs. Delacroix, a quick wave might feel like one more person passing by. A few minutes could have changed her whole day.",
     "next": "On the way out, stop at her door: “Hi, Mrs. Delacroix. Sorry I rushed. How was your week?”",
     "close": "A few minutes can mean a lot to someone who is lonely."
    },
    {
     "id": "sad",
     "kind": "mixed",
     "act": "think",
     "label": "Keep walking, but tell Mom later that you felt bad for her",
     "impact": "Feeling sad for her shows a caring heart, and telling Mom about it is good. But Mrs. Delacroix never finds out that anyone noticed. The kind feeling stayed inside you instead of reaching her.",
     "next": "Turn the feeling into a plan with Mom: “Can we stop and say hi to her before we leave?”",
     "close": "Compassion grows when it turns into something you do."
    },
    {
     "id": "stop",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Stop and say, “Hi, I’m visiting my great-grandpa. How are you?” Then listen for a few minutes",
     "impact": "A short visit tells Mrs. Delacroix that she is seen and worth stopping for. You don’t need the perfect words. Listening and asking one more question is usually enough, and Great-Grandpa can spare five minutes.",
     "next": "Ask Mom if you can bring Mrs. Delacroix a drawing or a card next time. Learn one thing she loves.",
     "close": "Being noticed can make a lonely day lighter."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Mom are visiting Great-Grandpa at his care home. In the hall, Mrs. Delacroix waves from her chair. She lives two doors down from him. “Do you have a minute, dear? Nobody has visited me all week.” You feel shy.",
     "ask": "Mom slows down. What do you do?",
     "talk": "Who near you might be lonely, like an older neighbor or relative? What small thing could you do for them?",
     "choices": {
      "wave": {
       "label": "Give a quick wave and keep walking. You don’t know her",
       "impact": "Talking to someone new can feel awkward. You came to see Great-Grandpa. But to Mrs. Delacroix, a quick wave might feel like being passed by again.",
       "next": "On the way out, stop at her door: “Hi, Mrs. Delacroix. How was your week?”",
       "close": "A few minutes can mean a lot to a lonely person."
      },
      "sad": {
       "label": "Keep walking, but tell Mom later that you felt sad for her",
       "impact": "Feeling sad for her shows you care. Telling Mom is good too. But Mrs. Delacroix never knows that anyone noticed her.",
       "next": "Make a plan with Mom: “Can we say hi to her before we go home?”",
       "close": "Caring grows when it turns into doing."
      },
      "stop": {
       "label": "Stop and say, “Hi, I’m visiting my great-grandpa. How are you?” Then listen",
       "impact": "A short visit shows Mrs. Delacroix that she matters. You don’t need perfect words. Listening and asking one question is enough.",
       "next": "Ask Mom if you can bring Mrs. Delacroix a drawing next time. Find out one thing she loves.",
       "close": "Being noticed can make a lonely day lighter."
      }
     }
    },
    "early": {
     "text": "You and Mom visit Great-Grandpa. A lady in the hall waves at you. Her name is Mrs. Delacroix. She says, “Can you stay a minute?” You feel shy.",
     "ask": "Mom stops walking. What do you do?",
     "talk": "Who do you know who might feel lonely?",
     "choices": {
      "wave": {
       "label": "Wave fast and keep walking",
       "impact": "You feel shy. That is okay. But Mrs. Delacroix is still alone. She wanted a friend.",
       "next": "On the way out, say, “Hi, Mrs. Delacroix!”",
       "close": "A little visit can mean a lot."
      },
      "sad": {
       "label": "Walk by, then tell Mom you feel sad for her",
       "impact": "You care about her. That is good. But she does not know you care.",
       "next": "Ask Mom, “Can we say hi to her?”",
       "close": "Caring can turn into doing."
      },
      "stop": {
       "label": "Stop and say, “Hi! How are you?”",
       "impact": "Mrs. Delacroix smiles. She is happy you stopped. Now she does not feel so alone.",
       "next": "Ask Mom if you can make her a picture.",
       "close": "God sees lonely people. You can too."
      }
     }
    },
    "high": {
     "text": "You drove Mom to the care home to see Great-Grandpa, and you have a shift at four. Mrs. Delacroix, who lives two doors down from him, waves from her chair. “Do you have a minute, dear? Nobody’s come by all week.” You feel awkward and glance at the time.",
     "ask": "Mom slows down next to you. What do you do?",
     "talk": "Who in your world is easy to walk past, like an older neighbor, a relative or someone at church? What would five minutes for them look like this week?",
     "choices": {
      "wave": {
       "label": "Smile, give a quick wave and keep moving. You barely know her and the clock is ticking",
       "impact": "The time pressure is real, and starting a conversation with someone you don’t know can feel strange. But Mrs. Delacroix asked directly, and a wave on the way past might confirm what she already feels, that nobody has time for her.",
       "next": "On the way out, knock on her door: “Sorry I rushed earlier. I have a few minutes now. How was your week?”",
       "close": "Five minutes can mean a great deal to someone who is lonely."
      },
      "sad": {
       "label": "Keep going, but mention to Mom in the car how sad it is that nobody visits her",
       "impact": "Feeling the weight of it is a sign of real compassion, and naming it out loud matters. But Mrs. Delacroix never knows anyone noticed. Compassion that stays a feeling can leave the lonely person exactly where they were.",
       "next": "Turn the feeling into a plan: “Next visit, let’s leave fifteen minutes for her.”",
       "close": "Compassion grows when it moves your feet."
      },
      "stop": {
       "label": "Stop and say, “I’m visiting my great-grandpa, but I’ve got a few minutes. How are you?”",
       "impact": "A short, unhurried visit tells Mrs. Delacroix she is seen and worth stopping for. You don’t need the perfect thing to say. Asking a real question and listening to the answer is usually the whole gift.",
       "next": "Ask about her life, like her favorite song or where she grew up, and bring something connected to it next time.",
       "close": "Being noticed can make a lonely week lighter."
      }
     }
    },
    "adult": {
     "place": "Care home · lunch-hour visit",
     "text": "You and Mom are visiting Grandpa at his care home on your lunch break, and you need to be back at work in forty minutes. Mrs. Delacroix, who lives two doors down, waves from her chair. “Have you got a minute, love? My son hasn’t visited in weeks.” You feel awkward, and Grandpa is waiting.",
     "ask": "Mom slows down beside you. What do you do?",
     "talk": "Who in your circle is easy to overlook, like an older neighbor or a relative who calls often? What would a small, steady kindness look like?",
     "choices": {
      "wave": {
       "label": "Smile, wave and keep walking. The lunch hour is short and Grandpa comes first",
       "impact": "Your time is genuinely limited, and family has a real claim on it. But Mrs. Delacroix asked directly, and a friendly wave on the way past may only confirm what she already suspects, that everyone is too busy for her.",
       "next": "On the way out, stop at her door: “Sorry I rushed. I have five minutes now. How have you been?”",
       "close": "Five minutes can mean a great deal to someone who is lonely."
      },
      "sad": {
       "label": "Keep going, and tell Mom afterward how sad it is that her son never comes",
       "impact": "Feeling that sorrow is real compassion, and it is right to name it. But Mrs. Delacroix never learns that anyone noticed, and talking about her son can turn into judging him instead of helping her.",
       "next": "Turn the feeling into a plan: “Next time, let’s leave fifteen minutes for her, and bring her a coffee.”",
       "close": "Compassion grows when it moves your feet."
      },
      "stop": {
       "label": "Stop and say, “I’m visiting my grandfather, but I have a few minutes. How are you?”",
       "impact": "An unhurried few minutes tell Mrs. Delacroix she is seen and worth stopping for. You don’t need wise words. A real question and patient listening are usually the whole gift, and Grandpa will not mind sharing you briefly.",
       "next": "Learn one thing about her life, like where she grew up, and make her a regular stop when you visit Grandpa.",
       "close": "Being noticed can make a lonely week lighter."
      }
     }
    }
   }
  },
  {
   "id": "justice-dinner",
   "title": "Everyone pays their own",
   "place": "Team bus · ride home",
   "verse": {
    "ref": "Luke 14:13–14",
    "usfm": "LUK.14.13-14"
   },
   "text": "On the bus home, Coach Brennan announces the team dinner: a fancy restaurant downtown, everyone pays their own way. Kids cheer. Sione goes quiet and mumbles, “I’ll probably be busy.” Last month he told you his mom’s hours got cut. Your stomach sinks.",
   "ask": "The bus is buzzing with plans. What do you do?",
   "alt": "On a bus, a boy with spiky hair looks down while your coach talks happily and you sit with your hand on your chin.",
   "talk": "Have you ever noticed a plan that left someone out because of money? What helped, or what could have helped?",
   "adult": "coach",
   "scene": {
    "bg": "bus",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k2",
      "down",
      "down"
     ],
     [
      "coach",
      "happy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "pay",
     "kind": "mixed",
     "act": "share",
     "to": 0,
     "label": "Say loudly, “Don’t worry, Sione, I’ll pay for you!”",
     "impact": "Wanting Sione there is generous and kind. But saying it in front of the whole bus tells everyone his family is short on money, which he may have wanted to keep private. He might say no just to save face.",
     "next": "Next time, offer quietly and give him an easy out: “If you want to come, I’ve got you. No big deal either way.”",
     "close": "Help that protects someone’s dignity is the kindest kind."
    },
    {
     "id": "park",
     "kind": "strong",
     "act": "ask",
     "to": 1,
     "label": "Ask Coach Brennan privately, “Could we do a cookout at the park instead, so everyone can come?”",
     "impact": "You changed the plan instead of pointing at the person. A cookout costs little, and nobody has to explain why they can’t afford it. Sione can come without feeling like a charity case, and the whole team gets one more night together.",
     "next": "Offer to help make it happen, like bringing a game or a dish. Then make sure Sione hears about the new plan.",
     "close": "A good plan makes room for everyone at the table."
    },
    {
     "id": "busy",
     "kind": "risky",
     "act": "giveIn",
     "label": "Take him at his word and start talking about what you’ll order",
     "impact": "He did say he was busy, and it’s easy to go along with an exciting plan. But you had a good guess about the real reason. The team will celebrate without him, and Sione might feel left out of a season he worked hard for.",
     "next": "It’s not too late. Talk to Coach Brennan tomorrow: “Could we pick something cheaper so the whole team can come?”",
     "close": "Sometimes “I’m busy” means “I can’t afford it.”"
    }
   ],
   "levels": {
    "upper": {
     "text": "On the bus home, Coach Brennan says the team party will be at a pizza place. Everyone pays for their own food. Kids cheer. Sione goes quiet and says, “I can’t come.” You know his family is short on money. Your stomach sinks.",
     "ask": "Everyone is talking about the party. What do you do?",
     "talk": "Have you ever seen a plan leave someone out because of money? What could help?",
     "choices": {
      "pay": {
       "label": "Say loudly, “Don’t worry, Sione, I’ll pay for you!”",
       "impact": "Wanting Sione there is kind. But now the whole bus knows his family is short on money. He might feel embarrassed and say no.",
       "next": "Next time, offer quietly: “If you want to come, I can help. No big deal.”",
       "close": "The kindest help doesn’t embarrass anyone."
      },
      "park": {
       "label": "Ask Coach quietly, “Could we have a picnic at the park so everyone can come?”",
       "impact": "You changed the plan instead of pointing at Sione. A picnic costs very little. Sione can come without explaining anything, and the whole team gets to celebrate.",
       "next": "Offer to bring a game or a snack. Make sure Sione hears about the new plan.",
       "close": "A good plan makes room for everyone."
      },
      "busy": {
       "label": "Say, “Okay,” and start talking about what pizza you’ll get",
       "impact": "He did say he can’t come, and the party sounds fun. But you can guess the real reason. The team might celebrate without him, and he might feel left out.",
       "next": "Tomorrow, ask Coach Brennan, “Could we do something free so the whole team can come?”",
       "close": "Sometimes “I can’t come” means “I can’t pay.”"
      }
     }
    },
    "early": {
     "text": "Your team is going for ice cream after the last game. Each kid must bring five dollars. Sione looks down. He says, “I can’t come.” You know he has no money for it.",
     "ask": "Everyone is happy but Sione. What do you do?",
     "talk": "Has anyone been left out because of money? How can we help?",
     "choices": {
      "pay": {
       "label": "Shout, “Sione, I will pay for you!”",
       "impact": "You want to help. That is kind. But now everyone looks at Sione. He feels shy and sad.",
       "next": "Next time, help in a quiet way.",
       "close": "Help can be quiet and kind."
      },
      "park": {
       "label": "Ask Coach, “Can we have popsicles at the field?”",
       "impact": "Now nobody has to pay. Sione can come too. The whole team has fun together.",
       "next": "Tell Sione, “You can come! It’s free now.”",
       "close": "Make room for everyone."
      },
      "busy": {
       "label": "Say, “Okay,” and talk about ice cream",
       "impact": "Ice cream sounds fun. But Sione is left out. He feels sad.",
       "next": "Ask Coach, “Can we do something free instead?”",
       "close": "You can help a friend join in."
      }
     }
    },
    "high": {
     "text": "On the bus home from the final game, Coach Brennan announces the season banquet at an upscale steakhouse, around forty dollars a person. People cheer. Sione, next to you, goes quiet and says, “I’ll probably have work.” You know his dad has been out of a job since spring. Your stomach sinks.",
     "ask": "The bus is already debating appetizers. What do you do?",
     "talk": "Where have you seen money quietly decide who gets included, on a team, in a friend group, at church? What could change that without singling anyone out?",
     "choices": {
      "pay": {
       "label": "Say to the whole row, “Come on, Sione, I’ll cover you. Easy”",
       "impact": "The impulse is generous, and you mean well. But announcing it in front of the team tells everyone his family is struggling, which he clearly wanted to keep quiet. He might turn you down just to keep his dignity.",
       "next": "If you want to help, do it privately and give him a real out: “If you want to come, I’ve got it. Zero pressure either way.”",
       "close": "Help that protects someone’s dignity is the best kind."
      },
      "park": {
       "label": "Text Coach Brennan later, “Could we do a cookout at the park instead? More people could come”",
       "impact": "You changed the plan rather than spotlighting the person. A cookout costs almost nothing, so nobody has to explain why they can’t afford it. Sione can show up as a teammate, not a charity case, and the whole team gets a better night together.",
       "next": "Offer to help pull it off, like bringing a grill or organizing a game, and make sure Sione hears about it.",
       "close": "A good plan makes room for everyone at the table."
      },
      "busy": {
       "label": "Take “I have work” at face value and get into the menu debate",
       "impact": "He gave a reason, and it’s easy to ride the excitement of the plan. But you had a pretty good guess about the real one. The team celebrates a season without someone who earned it, and that can quietly sting for a long time.",
       "next": "It’s not too late. Message Coach Brennan tomorrow: “Could we do something cheaper so the whole team can come?”",
       "close": "Sometimes “I have work” means “I can’t afford it.”"
      }
     }
    },
    "adult": {
     "title": "Dinner after the tournament",
     "place": "Church van · ride home",
     "text": "On the church van home from the softball tournament, Coach Brennan, who organizes the team, suggests a celebration dinner at a pricey restaurant downtown. Everyone pays their own. People cheer. Sione, who mentioned last month that he was laid off, goes quiet. “I think I have something that night,” he says. Your stomach sinks.",
     "ask": "The van is already picking a date. What do you do?",
     "talk": "Where does money quietly decide who is included, at church, at work or among friends? What could change that without singling anyone out?",
     "choices": {
      "pay": {
       "label": "Say to the whole van, “Sione, come. Dinner’s on me”",
       "impact": "The impulse is generous, and you mean it kindly. But saying it in front of everyone announces that he is struggling, which he plainly wanted to keep private. Many people will decline a public offer simply to keep their dignity.",
       "next": "If you want to help, do it privately and leave him a graceful out: “If you’d like to come, I’ve got it. No pressure at all.”",
       "close": "Help that protects someone’s dignity is the best kind."
      },
      "park": {
       "label": "Ask Coach Brennan privately, “Could we do a potluck at the park? I think more people could make it”",
       "impact": "You changed the plan instead of spotlighting the person. A potluck costs little, so no one has to explain their finances. Sione can come as a teammate rather than a charity case, and families with tight budgets can join too.",
       "next": "Offer to help organize it, like bringing the grill or the drinks, and make sure Sione hears about the new plan.",
       "close": "A good plan makes room for everyone at the table."
      },
      "busy": {
       "label": "Take him at his word and start talking about which night works",
       "impact": "He gave a reason, and it is easy to go along with a happy plan. But you had a fair guess about the real one. The team celebrates without someone who has already lost a lot this year, and that can make a hard season lonelier.",
       "next": "It isn’t too late. Call Coach Brennan tomorrow: “Could we pick something everyone can afford?”",
       "close": "Sometimes “I’m busy” means “I can’t afford it.”"
      }
     }
    }
   }
  },
  {
   "id": "justice-readaloud",
   "title": "Stuck on a long word",
   "place": "Library book club · Thursday",
   "verse": {
    "ref": "Luke 6:36",
    "usfm": "LUK.6.36"
   },
   "text": "At book club, Rafaela reads aloud and trips over a long word three times. Hugo snickers and grins at you. Last month, Rafaela laughed when you mixed up a word, and your face burned for days. Part of you wants to laugh now.",
   "ask": "Hugo is waiting for you to join in. What do you do?",
   "alt": "In a library, a girl with long dark hair hides her face while a boy with a bob smirks, and you stand with your hand on your chin.",
   "talk": "When has someone shown you mercy you didn’t expect? Who is hard for you to be kind to right now?",
   "scene": {
    "bg": "library",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k10",
      "embarrassed",
      "faceHide"
     ],
     [
      "k3",
      "smirk",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "mercy",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Don’t laugh. Say, “That word is tricky. I’d mess it up too,” and let her try again",
     "impact": "Mercy means not paying someone back, even when you could. You had a reason to laugh and chose kindness instead. That eases Rafaela’s embarrassment, and it shows Hugo that laughing isn’t the only way to react.",
     "next": "Later, if you want, tell her calmly, “It hurt when you laughed at me last month. I didn’t want you to feel that too.”",
     "close": "Mercy gives kindness even when it wasn’t earned."
    },
    {
     "id": "inside",
     "kind": "mixed",
     "act": "think",
     "label": "Hold in your laugh, but secretly feel glad she knows how it feels now",
     "impact": "Not laughing out loud took real self-control, and that matters. But inside you’re keeping score, which can make last month harder to let go. Rafaela still sits alone in her embarrassment while Hugo laughs.",
     "next": "Tell God honestly, “I’m still hurt about last month.” Then try one kind word to Rafaela after club.",
     "close": "Mercy starts on the inside too."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "to": 1,
     "label": "Laugh along with Hugo. Now she knows how it feels",
     "impact": "Wanting her to feel what you felt is a very human reaction. But laughing passes the hurt along instead of ending it. Rafaela feels worse, Hugo learns that mocking works, and you might not feel better for long.",
     "next": "Repair it after club: “Sorry I laughed. I know how bad that feels.”",
     "close": "Paying back hurt usually just makes more of it."
    }
   ],
   "levels": {
    "upper": {
     "text": "At book club, Rafaela reads out loud. She trips over a long word three times. Hugo snickers and grins at you. Last month, Rafaela laughed when you mixed up a word. Your face burned for days. Part of you wants to laugh now.",
     "ask": "Hugo is waiting for you to laugh. What do you do?",
     "talk": "When has someone been kind to you when you didn’t expect it? Who is hard for you to be kind to?",
     "choices": {
      "mercy": {
       "label": "Don’t laugh. Say, “That word is tricky. I’d mess it up too”",
       "impact": "You had a reason to laugh, but you chose kindness. That is called mercy. Rafaela feels less embarrassed, and Hugo sees another way to act.",
       "next": "Later, you can tell her, “It hurt when you laughed at me. I didn’t want you to feel that too.”",
       "close": "Mercy is kindness that someone didn’t earn."
      },
      "inside": {
       "label": "Hold in your laugh, but feel glad she knows how it feels",
       "impact": "Not laughing took self-control. That matters. But inside, you are keeping score. Rafaela still feels alone and embarrassed.",
       "next": "Tell God, “I’m still hurt about last month.” Then say one kind thing to Rafaela.",
       "close": "Mercy starts on the inside too."
      },
      "laugh": {
       "label": "Laugh with Hugo. Now she knows how it feels",
       "impact": "Wanting her to feel what you felt makes sense. But laughing passes the hurt along. Rafaela feels worse, and you might not feel better for long.",
       "next": "After club, say, “Sorry I laughed. I know how bad that feels.”",
       "close": "Paying back hurt usually makes more hurt."
      }
     }
    },
    "early": {
     "place": "Library · story time",
     "text": "Rafaela reads out loud. She gets stuck on a big word. Hugo giggles. Last week Rafaela laughed at you. You want to laugh too.",
     "ask": "Hugo looks at you. What do you do?",
     "talk": "When was someone kind to you after you were not kind?",
     "choices": {
      "mercy": {
       "label": "Say, “That word is hard. You can do it”",
       "impact": "You do not laugh. Rafaela feels better. You were kind, even when it was hard.",
       "next": "Smile at Rafaela after story time.",
       "close": "God is kind to us. We can be kind too."
      },
      "inside": {
       "label": "Do not laugh, but feel glad inside",
       "impact": "You did not laugh. That is good. But you still feel mad at her inside.",
       "next": "Tell God, “I am still sad she laughed at me.”",
       "close": "Being kind starts in your heart."
      },
      "laugh": {
       "label": "Laugh with Hugo",
       "impact": "You are still sad about last week. But now Rafaela is sad too. Laughing made more sad.",
       "next": "Say, “Sorry I laughed at you.”",
       "close": "Being mean back makes more hurt."
      }
     }
    },
    "high": {
     "place": "Library teen book club · Thursday",
     "text": "At the library’s teen book club, Rafaela reads a passage aloud and stumbles over the same word three times. Hugo snorts and shoots you a look. Last spring, Rafaela laughed when you blanked in the middle of a presentation, and it stuck with you for weeks. Part of you really wants to laugh now.",
     "ask": "Hugo is waiting for you to back him up. What do you do?",
     "talk": "When has someone shown you mercy you didn’t expect, or didn’t deserve? Who is it hardest for you to show mercy to right now?",
     "choices": {
      "mercy": {
       "label": "Don’t laugh. Say, “Honestly, that word is brutal,” and let her keep going",
       "impact": "Mercy means not giving someone the payback you could easily give. You had a reason to laugh and chose not to. That takes the sting out of the moment for Rafaela, and it quietly tells Hugo that laughing isn’t the only option in the room.",
       "next": "If the old hurt is still there, tell her privately: “That presentation thing stung. I didn’t want to do the same to you.”",
       "close": "Mercy offers kindness that was never earned."
      },
      "inside": {
       "label": "Keep a straight face, but privately enjoy that she’s finally the embarrassed one",
       "impact": "Holding back the laugh took real restraint, and it matters. But inside, the scoreboard is still running, which keeps last spring alive in you. Rafaela is still alone in her embarrassment while Hugo enjoys it.",
       "next": "Be honest with God about the grudge: “I’m still hurt, and I kind of liked that.” Then find one kind thing to say to her afterward.",
       "close": "Mercy is something the heart learns, not just the face."
      },
      "laugh": {
       "label": "Laugh with Hugo. She did it to you first",
       "impact": "Wanting her to feel what you felt is a very human reaction, and it might even feel fair. But payback passes the hurt along instead of ending it. Rafaela leaves smaller, Hugo learns that mocking pays, and the satisfaction tends to fade fast.",
       "next": "Repair it before the next meeting: “Sorry I laughed. I know exactly how that feels.”",
       "close": "Paying back hurt usually just multiplies it."
      }
     }
    },
    "adult": {
     "place": "Library book group · Tuesday evening",
     "text": "At the Tuesday book group at the library, Rafaela reads a passage aloud and stumbles over a long word three times. Hugo, beside you, smirks and catches your eye. A few months ago, Rafaela made an unkind remark about your reading in front of everyone, and you still remember how it felt. Part of you wants to smirk back.",
     "ask": "Hugo is waiting for your reaction. What do you do?",
     "talk": "When has someone shown you mercy you did not deserve? Who is it hardest for you to show mercy to in this season of life?",
     "choices": {
      "mercy": {
       "label": "Don’t smirk. Say lightly, “That one trips everybody up,” and let her keep reading",
       "impact": "Mercy means withholding the payback you could easily give. You had every reason to enjoy this and chose kindness instead. That eases the moment for Rafaela, and it quietly signals to Hugo and the group that mocking is not the culture here.",
       "next": "If the old remark still stings, raise it privately and gently: “That comment a few months back hurt. I’d like us to move past it.”",
       "close": "Mercy offers kindness that was never earned."
      },
      "inside": {
       "label": "Keep a neutral face, but privately enjoy that she’s the one squirming now",
       "impact": "Restraint in the moment is real self-control, and it counts. But the private satisfaction keeps the old hurt alive and the scoreboard running. Rafaela is still alone in her embarrassment while Hugo enjoys it.",
       "next": "Name the grudge honestly to God: “I’m still hurt, and I liked seeing her struggle.” Then offer her one kind word afterward.",
       "close": "Mercy is something the heart learns, not just the face."
      },
      "laugh": {
       "label": "Share Hugo’s smirk. She was unkind to you first, after all",
       "impact": "Wanting her to taste what you felt is understandable, and it can even feel like justice. But payback passes the hurt along rather than ending it. Rafaela feels smaller, Hugo learns that mocking is welcome, and the satisfaction rarely lasts.",
       "next": "Repair it before next week: “I’m sorry I reacted that way. I know how that moment feels.”",
       "close": "Paying back hurt usually just multiplies it."
      }
     }
    }
   }
  },
  {
   "id": "justice-checkout",
   "title": "Snapped at the register",
   "place": "Grocery store · Saturday afternoon",
   "verse": {
    "ref": "1 Peter 3:8",
    "usfm": "1PE.3.8"
   },
   "text": "You and Dad are in a long checkout line. The man ahead of you is snapping at the young cashier, Mei-Lin. “You’re so slow. Do you even know how to do your job?” Her hands shake as she scans his groceries. Your shoulders tighten.",
   "ask": "It’s almost your turn. What do you do?",
   "alt": "In a store, a teenage cashier with two buns looks hurt while your dad stands nearby looking uneasy and you stand tense.",
   "talk": "When have you seen someone treated unkindly while they were doing their job? What could a kind word have done?",
   "adult": "dad",
   "scene": {
    "bg": "plain",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k8",
      "hurt",
      "down"
     ],
     [
      "dad",
      "uneasy",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "pray",
     "kind": "mixed",
     "act": "pray",
     "label": "Pray silently for Mei-Lin, then pay without looking up",
     "impact": "Praying for her is a real and good thing to do. But Mei-Lin can’t see a silent prayer, and a minute ago she was treated like she didn’t matter. Your kindness could have reached her face to face too.",
     "next": "Keep the prayer, and add a few words when it’s your turn: “Thanks for your help today. You’re doing fine.”",
     "close": "Prayer and kind words go well together."
    },
    {
     "id": "groan",
     "kind": "risky",
     "act": "giveIn",
     "label": "Roll your eyes and groan, “This line is taking forever”",
     "impact": "Waiting in a long line is boring, and complaining feels natural. But Mei-Lin can hear you, and it adds one more voice telling her she isn’t good enough. She’s trying her best on a hard afternoon.",
     "next": "Turn it around when you reach her. Smile and say, “Sorry about that line. You’re doing fine.”",
     "close": "The person behind the counter has feelings too."
    },
    {
     "id": "thank",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "When it’s your turn, smile and say, “You’re doing a good job. Thanks for your help”",
     "impact": "You can’t control what the man said, but you can make sure it isn’t the last thing Mei-Lin hears. A few warm words might steady her hands and remind her that most people see her as a person, not a slow line.",
     "next": "On the walk out, talk with Dad about it. Ask what else people can do when someone is treated unfairly in public.",
     "close": "A kind word can help undo an unkind one."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Dad are waiting in a long line at the store. The man ahead of you snaps at the young cashier, Mei-Lin. “You’re so slow. Do you even know how to do your job?” Her hands shake as she works. Your shoulders get tight.",
     "ask": "It’s almost your turn. What do you do?",
     "talk": "Have you seen someone treated unkindly while they were working? What could a kind word do?",
     "choices": {
      "pray": {
       "label": "Pray quietly for Mei-Lin, then pay without looking at her",
       "impact": "Praying for her is good. But Mei-Lin can’t hear a quiet prayer. She was just treated like she didn’t matter, and a kind word could reach her now.",
       "next": "Keep the prayer, and add some words: “Thanks for your help. You’re doing fine.”",
       "close": "Prayer and kind words go well together."
      },
      "groan": {
       "label": "Roll your eyes and groan, “This line is taking forever”",
       "impact": "Waiting is boring, so complaining feels natural. But Mei-Lin can hear you. It sounds like one more person saying she isn’t good enough.",
       "next": "When you reach her, smile and say, “Sorry about that. You’re doing fine.”",
       "close": "The person at the counter has feelings too."
      },
      "thank": {
       "label": "When it’s your turn, smile and say, “You’re doing a good job. Thank you”",
       "impact": "You can’t change what the man said. But his words don’t have to be the last thing she hears. Your kind words might help her feel calm again.",
       "next": "On the way out, talk with Dad. Ask what else people can do when someone is treated unfairly.",
       "close": "A kind word can help undo an unkind one."
      }
     }
    },
    "early": {
     "text": "You and Dad wait in line at the store. A man is grumpy with the girl at the checkout. He says, “You are too slow!” She looks sad.",
     "ask": "It is your turn next. What do you do?",
     "talk": "Have you seen someone be grumpy to a helper?",
     "choices": {
      "pray": {
       "label": "Pray for her in your head, then look away",
       "impact": "Praying for her is good. But she does not know you care. She still feels sad.",
       "next": "Pray, and then say, “Thank you for helping us.”",
       "close": "Pray and say kind words too."
      },
      "groan": {
       "label": "Say, “Ugh, this line is so slow”",
       "impact": "Waiting is hard. But she hears you. Now she feels even more sad.",
       "next": "Smile at her and say, “Thank you.”",
       "close": "Helpers have feelings too."
      },
      "thank": {
       "label": "Smile and say, “Thank you. You did a good job”",
       "impact": "She smiles a little. Your kind words help her feel better. Grumpy words are not the only ones now.",
       "next": "Ask Dad, “Was that man fair to her?”",
       "close": "Kind words can help a sad day."
      }
     }
    },
    "high": {
     "text": "You and Dad are stuck in a long checkout line. The man ahead of you is tearing into the cashier, Mei-Lin, who looks about your age. “You’re painfully slow. Do they train you at all?” Her hands are shaking as she scans. You know that feeling from your own job, and your jaw tightens.",
     "ask": "You’re next in line. What do you do?",
     "talk": "When have you seen someone treated badly while doing their job, or been that person yourself? What actually helped in that moment?",
     "choices": {
      "pray": {
       "label": "Pray silently for her, then pay quickly without making eye contact",
       "impact": "Praying for her is real and good. But Mei-Lin can’t see a silent prayer, and she has just been treated as if she didn’t matter. You know from your own shifts how much one decent customer can change the next hour.",
       "next": "Keep the prayer, and add a sentence at the register: “Rough one. You’re honestly doing fine.”",
       "close": "Prayer and kindness work best together."
      },
      "groan": {
       "label": "Sigh loudly and say to Dad, “This line is unreal”",
       "impact": "Long lines are annoying, and complaining is almost automatic. But she’s close enough to hear, and it lands as one more voice agreeing with the man. She’s doing her best on what is clearly a bad shift.",
       "next": "Turn it around at the register: “Sorry about that guy. You’re doing fine.”",
       "close": "The person behind the counter is having a day too."
      },
      "thank": {
       "label": "At the register, look her in the eye and say, “You’re doing a good job. Thanks”",
       "impact": "You can’t undo what the man said, but you can make sure it isn’t the last word she hears. A steady, warm sentence from someone her age can take the edge off the moment and remind her that most people see her as a person.",
       "next": "In the car, talk with Dad about it, including whether there’s a respectful way to say something in the moment next time.",
       "close": "A kind word can help undo an unkind one."
      }
     }
    },
    "adult": {
     "text": "You’re doing the weekly shopping with your elderly dad, and the checkout line is long. The man ahead of you is berating the young cashier, Mei-Lin. “You’re painfully slow. Do they train you at all?” Her hands are shaking as she scans his items. Dad glances at you, and your shoulders tighten.",
     "ask": "You are next in line. What do you do?",
     "talk": "When have you seen someone treated poorly while doing their job? What has a simple kind word done for you on a hard day at work?",
     "choices": {
      "pray": {
       "label": "Pray silently for her, then pay efficiently without saying much",
       "impact": "Praying for her is real and good. But Mei-Lin cannot see a silent prayer, and she has just been treated as if she did not matter. A few words from the next customer can shape how the rest of her shift feels.",
       "next": "Keep the prayer, and add a sentence at the register: “That wasn’t fair to you. You’re doing just fine.”",
       "close": "Prayer and kindness work best together."
      },
      "groan": {
       "label": "Sigh and say to Dad, “This line is ridiculous today”",
       "impact": "Long lines are frustrating, and the comment slips out easily. But she is close enough to hear, and it lands as one more voice siding with the man. She is doing her best on what is clearly a hard shift.",
       "next": "Turn it around at the register: “Sorry about him. You’re doing fine.”",
       "close": "The person behind the counter is having a day too."
      },
      "thank": {
       "label": "At the register, look her in the eye and say, “You’re doing a good job. Thank you”",
       "impact": "You cannot undo what the man said, but you can make sure it is not the last word she hears. A calm, warm sentence can steady her and remind her that most customers see her as a person. Dad sees it too.",
       "next": "If it happens again, consider a respectful word in the moment, such as, “She’s going as fast as she can.”",
       "close": "A kind word can help undo an unkind one."
      }
     }
    }
   }
  },
  {
   "id": "justice-yourcall",
   "title": "Your call",
   "place": "Living room · Saturday morning",
   "verse": {
    "ref": "Micah 6:8",
    "usfm": "MIC.6.8"
   },
   "text": "Your little sister Zuri was playing with the robot you built from a kit, and now one arm is snapped off. She’s crying, “I’m sorry, I’m sorry.” Dad says, “It’s your robot. You decide what’s fair.” Your face is hot. That robot took you two weeks.",
   "ask": "Zuri is waiting to hear what you decide. What do you do?",
   "alt": "In a living room, a little girl with hair puffs holds her hands together, full of regret, while you stand with your arms crossed.",
   "talk": "When has someone shown you mercy after you messed up? How do you decide what is fair and what is merciful?",
   "scene": {
    "bg": "home",
    "me": [
     "angry",
     "crossed"
    ],
    "them": [
     [
      "k7",
      "regret",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "week",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “She should lose her tablet for a whole week,” and turn away from her sorry",
     "impact": "You’re hurt, and wanting her to pay for it makes sense. But a big punishment won’t fix the robot, and turning away from her apology might leave her feeling she isn’t worth forgiving. Fair can turn into payback fast.",
     "next": "When you cool down, try again: “I’m still upset, but you can help me fix it. Then we’re good.”",
     "close": "Justice fixes things. Payback only hurts back."
    },
    {
     "id": "fix",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Say, “I forgive you. Help me glue the arm back on, and ask me first next time”",
     "impact": "This is fair and merciful at the same time. Zuri helps repair what she broke and learns to ask first, but she isn’t crushed over an accident. Your anger is real, and you let it lead to a fix instead of a punishment.",
     "next": "Pick a time to fix it together today. Give Zuri a small job, like holding the arm still while the glue dries.",
     "close": "Mercy doesn’t ignore what happened. It chooses to rebuild."
    },
    {
     "id": "cold",
     "kind": "mixed",
     "act": "silent",
     "to": 0,
     "label": "Mutter, “Whatever, it’s fine,” then stay cold to her all day",
     "impact": "Choosing not to punish her is kind. But “it’s fine” isn’t true, and the cold shoulder punishes her anyway, just quietly. Zuri can tell something is wrong, but she doesn’t know how to make it right.",
     "next": "Be honest with her: “I was really upset. I forgive you. Want to help me fix it?”",
     "close": "Real mercy is honest about the hurt."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your little sister Zuri was playing with the model plane you built. Now one wing is snapped off. She’s crying, “I’m sorry!” Dad says, “It’s your plane. You decide what’s fair.” Your face feels hot. That plane took you two weeks.",
     "ask": "Zuri is waiting. What do you decide?",
     "talk": "When has someone been gentle with you after you made a mistake? How do you decide what is fair?",
     "choices": {
      "week": {
       "label": "Say, “She should lose her tablet for a whole week,” and turn away",
       "impact": "You’re hurt, and wanting her to pay makes sense. But a big punishment won’t fix the plane. Turning away from her sorry might make her feel unforgiven.",
       "next": "When you calm down, try again: “I’m still upset, but you can help me fix it.”",
       "close": "Fair fixes things. Payback only hurts back."
      },
      "fix": {
       "label": "Say, “I forgive you. Help me glue it, and ask me first next time”",
       "impact": "This is fair and kind at the same time. Zuri helps fix what she broke and learns to ask. But she doesn’t get in huge trouble for an accident.",
       "next": "Fix it together today. Let Zuri hold the wing while the glue dries.",
       "close": "Mercy doesn’t forget the hurt. It helps rebuild."
      },
      "cold": {
       "label": "Mutter, “Whatever, it’s fine,” then ignore her all day",
       "impact": "Not punishing her is kind. But “it’s fine” isn’t true. Ignoring her is a quiet punishment, and Zuri doesn’t know how to fix it.",
       "next": "Be honest: “I was really upset. I forgive you. Want to help me fix it?”",
       "close": "Real mercy is honest about the hurt."
      }
     }
    },
    "early": {
     "title": "You get to choose",
     "text": "Your little sister Zuri broke the clay dog you made. She cries, “Sorry!” Dad says, “It is yours. You can choose what happens.” You feel mad.",
     "ask": "Zuri is waiting. What do you do?",
     "talk": "When was someone kind to you after you made a mistake?",
     "choices": {
      "week": {
       "label": "Say, “She can’t play with my toys ever!”",
       "impact": "You are mad. That makes sense. But this does not fix the dog. Zuri feels very sad.",
       "next": "Later, say, “I’m still sad. Can you help me fix it?”",
       "close": "Fixing is better than being mean back."
      },
      "fix": {
       "label": "Say, “I forgive you. Help me fix it”",
       "impact": "You fix the dog together. Zuri learns to be careful. You both feel better.",
       "next": "Get the glue with Dad. Let Zuri help.",
       "close": "God is kind to us. We can be kind too."
      },
      "cold": {
       "label": "Say, “Fine,” and do not play with her",
       "impact": "You did not punish her. But you are still mad. Zuri feels sad and alone.",
       "next": "Say, “I was mad. I forgive you now.”",
       "close": "You can say how you feel and forgive."
      }
     }
    },
    "high": {
     "place": "Living room · Saturday afternoon",
     "text": "Your younger sister Zuri borrowed your headphones without asking, the ones you bought with three weekends of paychecks, and sat on them. The band is cracked. She’s near tears: “I’m so sorry. I’ll pay you back somehow.” Dad says, “They’re yours. You decide what’s fair.” Your jaw clenches.",
     "ask": "Zuri is waiting on your answer. What do you decide?",
     "talk": "When has someone shown you mercy you didn’t earn? Where is the line for you between holding someone accountable and making them pay?",
     "choices": {
      "week": {
       "label": "Say, “She pays for a new pair, all of it, and she doesn’t touch my stuff again”",
       "impact": "You worked for those, and wanting full payment is understandable. But a younger sibling can’t realistically cover it, so the debt just hangs over her for months. Brushing off her apology can also teach her that sorry doesn’t count for much with you.",
       "next": "When you’ve cooled down, scale it back: “Help me fix them, chip in what you can, and ask first next time.”",
       "close": "Justice aims to repair. Payback aims to hurt."
      },
      "fix": {
       "label": "Say, “I forgive you. Help me see if they can be fixed, and always ask first”",
       "impact": "This holds both justice and mercy. Zuri takes some responsibility and learns a clear boundary, but she isn’t crushed over an accident she already feels terrible about. You let real anger move you toward repair instead of revenge.",
       "next": "Look up a repair together today. If a small part is needed, let her chip in a little, so the fix is shared.",
       "close": "Mercy doesn’t ignore what happened. It chooses to rebuild."
      },
      "cold": {
       "label": "Say, “Forget it, it’s fine,” and then give her the cold shoulder all weekend",
       "impact": "Letting go of payment is generous. But “it’s fine” isn’t honest, and the cold shoulder is still a punishment, just an unspoken one. Zuri knows she’s in trouble but has no way to make it right.",
       "next": "Be straight with her: “I was really upset. I forgive you. Let’s figure out the repair together.”",
       "close": "Real mercy is honest about the hurt."
      }
     }
    },
    "adult": {
     "place": "Kitchen · after a practice drive",
     "text": "Your fifteen-year-old daughter, Zuri, backed the car into the mailbox post on a practice drive, and the bumper is cracked. She is standing in the kitchen near tears: “I’m so sorry. I wasn’t paying attention.” Your spouse is away this week, so the consequence is your call. You feel your frustration rising.",
     "ask": "Zuri is waiting for your answer. What do you decide?",
     "talk": "When has God or another person shown you mercy you did not earn? How do you hold justice and mercy together as a parent, a boss or a friend?",
     "choices": {
      "week": {
       "label": "Say, “No more driving for a month, and you’re paying for the whole bumper”",
       "impact": "The damage is real and costly, and accountability matters. But a penalty sized to your frustration can overshadow her apology and teach her to hide mistakes next time. She needs practice to become a safe driver, not just a debt.",
       "next": "Once you’ve cooled down, revisit it: “Let’s talk about what’s fair. You’ll help with part of the cost, and we’ll practice together.”",
       "close": "Justice aims to repair. Payback aims to hurt."
      },
      "fix": {
       "label": "Say, “I forgive you. You’ll help pay for part of it, and we’ll practice backing up together”",
       "impact": "This holds justice and mercy together. Zuri takes real responsibility, but she isn’t crushed over an accident she already regrets. You also keep her driving with you, which is how she learns to be safer.",
       "next": "Work out a small, doable share of the cost with her, and schedule a practice drive this weekend.",
       "close": "Mercy doesn’t ignore what happened. It chooses to rebuild."
      },
      "cold": {
       "label": "Say, “It’s fine. Just go,” and stay short with her for the rest of the evening",
       "impact": "Not imposing a heavy penalty is gracious. But “it’s fine” isn’t honest, and the cool distance still punishes her, only silently. She knows she is in trouble but has no clear way to make it right.",
       "next": "Go back and be direct: “I was upset. I forgive you. Here’s what I’d like you to do to help fix it.”",
       "close": "Real mercy is honest about the hurt."
      }
     }
    }
   }
  },
  {
   "id": "justice-custodian",
   "title": "Mr. Ochieng’s cart",
   "place": "Cafeteria · end of lunch",
   "verse": {
    "ref": "Romans 12:16",
    "usfm": "ROM.12.16"
   },
   "text": "Lunch is ending, and your table is a mess of spilled milk, wrappers and crumbs. Bao stands up and says, “Leave it. Mr. Ochieng gets paid to clean.” Ingrid laughs and drops her napkin on the floor. Mr. Ochieng is already pushing his cart your way.",
   "ask": "Your friends are heading out. What do you do?",
   "alt": "In a cafeteria, a boy with curly hair smirks and a girl with braids laughs beside a messy table while you rub your neck.",
   "talk": "Who works hard around you but rarely gets noticed? How could you show them that they matter?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k9",
      "smirk",
      "crossed"
     ],
     [
      "k1",
      "laugh",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "clean",
     "kind": "strong",
     "act": "help",
     "to": "solo",
     "label": "Say, “Go ahead, I’ve got it,” then clear the table and thank Mr. Ochieng by name",
     "impact": "Cleaning up your own table treats Mr. Ochieng as a person, not a machine that makes messes disappear. You didn’t lecture anyone, but your friends saw what you did. Thanking him by name tells him his work is noticed.",
     "next": "Make it a habit. Next time, ask a friend to help: “Grab the napkins? It takes one minute.”",
     "close": "Nobody’s job makes them less worth respecting."
    },
    {
     "id": "snap",
     "kind": "mixed",
     "act": "yell",
     "to": 0,
     "label": "Snap at Bao, “That’s so rude,” then storm off to clean the table yourself",
     "impact": "You’re right that leaving the mess isn’t fair, and cleaning it shows respect. But snapping might make Bao defend himself instead of thinking about it. Your point could get lost in the argument.",
     "next": "Try a lighter invite: “Come on, two minutes. Mr. Ochieng has a hundred tables to do.”",
     "close": "Doing right is stronger when it invites others in."
    },
    {
     "id": "leave",
     "kind": "risky",
     "act": "walk",
     "label": "Laugh, push your tray onto the pile and head out with them",
     "impact": "Going along with friends is easy, and lots of tables leave messes. But every tray left behind is more work for one person who already has plenty to do. Treating someone like they’re only there to clean up after you says they matter less.",
     "next": "Go back for a minute, clear your spot, and say, “Thanks, Mr. Ochieng.” Next time, clean up before you leave.",
     "close": "Seeing the people who serve you is part of loving them."
    }
   ],
   "levels": {
    "upper": {
     "text": "Lunch is ending. Your table is covered in spilled milk, wrappers and crumbs. Bao stands up and says, “Leave it. Mr. Ochieng gets paid to clean.” Ingrid laughs and drops her napkin on the floor. Mr. Ochieng is pushing his cart your way.",
     "ask": "Your friends are leaving. What do you do?",
     "talk": "Who works hard around you but doesn’t get noticed much? How could you thank them?",
     "choices": {
      "clean": {
       "label": "Say, “Go ahead, I’ve got it,” then clean the table and thank Mr. Ochieng",
       "impact": "Cleaning your table treats Mr. Ochieng like a person, not a machine. You didn’t lecture anyone, but your friends saw it. Saying thanks shows him his work matters.",
       "next": "Make it a habit. Next time, ask a friend: “Grab the napkins? It takes one minute.”",
       "close": "Every job deserves respect."
      },
      "snap": {
       "label": "Snap at Bao, “That’s so rude,” and stomp off to clean it yourself",
       "impact": "You’re right that leaving the mess isn’t fair. Cleaning it shows respect. But snapping might make Bao argue instead of think.",
       "next": "Try a friendly invite: “Come on, two minutes. Mr. Ochieng has so many tables.”",
       "close": "Doing right works better when you invite others in."
      },
      "leave": {
       "label": "Laugh, push your tray onto the pile and leave with them",
       "impact": "Going along with friends is easy. But every messy tray is more work for Mr. Ochieng. Leaving it for him can make him feel like he matters less.",
       "next": "Go back, clear your spot and say, “Thanks, Mr. Ochieng.” Next time, clean up first.",
       "close": "Notice the people who help you every day."
      }
     }
    },
    "early": {
     "text": "Lunch is over. Your table is very messy. Bao says, “Leave it. Mr. Ochieng will clean it.” Ingrid laughs. Mr. Ochieng is coming with his cart.",
     "ask": "Your friends are leaving. What do you do?",
     "talk": "Who helps you every day? How can you say thank you?",
     "choices": {
      "clean": {
       "label": "Clean the table and say, “Thank you, Mr. Ochieng”",
       "impact": "Mr. Ochieng smiles. He has less to clean. He feels thanked and seen.",
       "next": "Next time, ask a friend to help you clean.",
       "close": "Every helper matters to God."
      },
      "snap": {
       "label": "Yell, “That’s rude!” and clean it by yourself",
       "impact": "Cleaning is good. But yelling makes Bao mad. Now he does not want to help.",
       "next": "Try, “Can you help me? It is quick.”",
       "close": "Ask friends to help in a kind way."
      },
      "leave": {
       "label": "Laugh and leave the mess too",
       "impact": "It is easy to do what friends do. But now Mr. Ochieng has more work. That is not fair to him.",
       "next": "Go back. Clean your spot and say thank you.",
       "close": "Notice the people who help you."
      }
     }
    },
    "high": {
     "text": "Lunch is wrapping up, and your table looks like a storm hit it: spilled soda, wrappers, half a sandwich. Bao grabs his bag and says, “Leave it. That’s literally Mr. Ochieng’s job.” Ingrid laughs and flicks a napkin onto the floor. Mr. Ochieng is already working his way toward you with the cart.",
     "ask": "Your friends are halfway to the door. What do you do?",
     "talk": "Who keeps your school, team or workplace running without much credit? What would it look like to treat their work as if it mattered as much as yours?",
     "choices": {
      "clean": {
       "label": "Say, “Go ahead, I’ll catch up,” then clear the table and thank Mr. Ochieng by name",
       "impact": "Clearing your own mess treats Mr. Ochieng as a person, not a service that makes things disappear. You didn’t preach at anyone, but your friends noticed. Using his name tells him someone actually sees the work he does.",
       "next": "Make it routine. Next time, recruit someone casually: “Grab the cups? Takes a minute.”",
       "close": "Nobody’s job makes them less worth respecting."
      },
      "snap": {
       "label": "Say sharply to Bao, “Wow, that’s gross of you,” then clean it all yourself, annoyed",
       "impact": "Your instinct is right, and cleaning up shows real respect. But calling Bao out with an edge can make him dig in and defend it rather than reconsider. The point about Mr. Ochieng might get lost in the argument.",
       "next": "Try an invitation instead of a verdict: “Come on, two minutes. The guy has a whole cafeteria.”",
       "close": "Doing right is stronger when it invites others in."
      },
      "leave": {
       "label": "Laugh, stack your tray on the mess and follow them out",
       "impact": "Going with the flow is easy, and plenty of tables do the same. But every tray left behind becomes one man’s extra work. Acting like someone exists to clean up after you quietly says their time is worth less than yours.",
       "next": "Head back for one minute, clear your spot and say, “Thanks, Mr. Ochieng.” Next time, clean up before you go.",
       "close": "Seeing the people who serve you is part of loving them."
      }
     }
    },
    "adult": {
     "title": "Before the night crew comes",
     "place": "Office break room · after a team lunch",
     "text": "After a team lunch in the break room, the table is covered with takeout containers, spilled coffee and crumbs. Bao grabs his phone and says, “Leave it. The cleaning crew handles this.” Ingrid laughs and tosses a napkin toward the bin and misses. Down the hall, you can see Mr. Ochieng starting his evening rounds.",
     "ask": "Your coworkers are heading back to their desks. What do you do?",
     "talk": "Who keeps your workplace, church or home running with little thanks? How could you honor their work this week?",
     "choices": {
      "clean": {
       "label": "Say, “Go ahead, I’ll get this,” then clear the table and greet Mr. Ochieng by name",
       "impact": "Clearing your own mess treats Mr. Ochieng as a colleague, not a service that makes problems vanish. You didn’t preach, but your coworkers noticed. Knowing and using his name tells him his work is seen and valued.",
       "next": "Make it the norm. Next time, suggest casually, “Let’s all take two minutes before we head back.”",
       "close": "Nobody’s job makes them less worth respecting."
      },
      "snap": {
       "label": "Say pointedly to Bao, “That’s pretty disrespectful,” then clean it all yourself, irritated",
       "impact": "Your instinct is right, and cleaning up shows real respect. But a sharp rebuke in front of others can make Bao defensive instead of thoughtful. The point about how Mr. Ochieng is treated might get lost in office tension.",
       "next": "Try an invitation instead of a verdict: “Let’s grab this together. It takes two minutes.”",
       "close": "Doing right is stronger when it invites others in."
      },
      "leave": {
       "label": "Laugh, push your container onto the pile and follow them back",
       "impact": "Going with the group is easy, and it is how the break room usually works. But every container left behind is extra work for one person at the end of a long day. Assuming someone exists to clean up after you quietly says their time matters less.",
       "next": "Go back for a minute, clear your spot and say, “Thanks, Mr. Ochieng.” Next time, clean up before you leave.",
       "close": "Seeing the people who serve you is part of loving them."
      }
     }
    }
   }
  },
  {
   "id": "justice-offline",
   "title": "Three missed assignments",
   "place": "School hallway · after first period",
   "verse": {
    "ref": "Psalm 82:3",
    "usfm": "PSA.82.3"
   },
   "text": "In class, Mr. Brandt said in front of everyone, “Marisol, that’s three online assignments missed. You need to take this seriously.” Now she’s walking beside you in the hall, eyes down. You know her family has no internet at home. Your stomach twists.",
   "ask": "Marisol hasn’t said a word. What do you do?",
   "alt": "In a school hallway, a girl with twists and glasses hugs her arms sadly while your teacher stands nearby and you look worried.",
   "talk": "Have you seen someone get in trouble for something that wasn’t really in their control? What could help them?",
   "adult": "teacher",
   "scene": {
    "bg": "hall",
    "me": [
     "worried",
     "down"
    ],
    "them": [
     [
      "k11",
      "sad",
      "hug"
     ],
     [
      "teacher",
      "neutral",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "blurt",
     "kind": "mixed",
     "act": "tell",
     "to": "adult",
     "label": "Go straight to Mr. Brandt and say, “It’s not her fault. She doesn’t even have internet at home”",
     "impact": "Standing up for Marisol is brave, and Mr. Brandt does need to know. But that’s her family’s private business, and you shared it without asking her. She might feel embarrassed instead of helped.",
     "next": "Check with Marisol first: “Is it okay if I tell Mr. Brandt why? Or do you want to tell him yourself?”",
     "close": "Standing up for someone works best when they get a say."
    },
    {
     "id": "space",
     "kind": "risky",
     "act": "ignore",
     "to": 0,
     "label": "Give her some space and head to your next class. It’s between her and Mr. Brandt",
     "impact": "It is between them, and you don’t want to make things awkward. But Marisol might be too embarrassed to explain, and she could keep getting in trouble for something she can’t fix on her own.",
     "next": "Catch her at lunch: “That wasn’t fair. Want help figuring out what to do?”",
     "close": "Noticing an unfair problem is a chance to help."
    },
    {
     "id": "come",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Say quietly, “That wasn’t fair. Want me to come with you to explain to Mr. Brandt?”",
     "impact": "You let Marisol decide, so her private life stays hers. Going together makes the conversation easier, and most teachers want to know when a student has no internet. Mr. Brandt might offer paper copies or more time.",
     "next": "Ask your family if Marisol can do homework at your house sometimes, or find out when the library is open late.",
     "close": "Standing with someone means walking beside them."
    }
   ],
   "levels": {
    "upper": {
     "text": "In class, Mr. Brandt said in front of everyone, “Marisol, that’s three online assignments missed. You need to try harder.” Now she walks beside you in the hall with her eyes down. You know her family has no internet at home. Your stomach twists.",
     "ask": "Marisol is quiet. What do you do?",
     "talk": "Have you seen someone get in trouble for something they couldn’t help? What could help them?",
     "choices": {
      "blurt": {
       "label": "Tell Mr. Brandt, “It’s not her fault. She doesn’t have internet at home”",
       "impact": "Standing up for Marisol is brave. Mr. Brandt does need to know. But that is her family’s private business, and you didn’t ask her first.",
       "next": "Ask Marisol first: “Is it okay if I tell Mr. Brandt? Or do you want to tell him?”",
       "close": "Let the person you’re helping have a say."
      },
      "space": {
       "label": "Leave her alone and go to your next class. It’s not your business",
       "impact": "You don’t want to make it awkward. But Marisol might be too shy to explain. She could keep getting in trouble for something she can’t fix alone.",
       "next": "Find her at lunch: “That wasn’t fair. Want help figuring out what to do?”",
       "close": "Noticing an unfair problem is a chance to help."
      },
      "come": {
       "label": "Say quietly, “That wasn’t fair. Want me to come with you to talk to Mr. Brandt?”",
       "impact": "You let Marisol choose, so her private life stays private. Going together makes it easier to talk. Mr. Brandt might give her paper copies or more time.",
       "next": "Ask your family if Marisol can do homework at your house sometimes.",
       "close": "Standing with someone means walking beside them."
      }
     }
    },
    "early": {
     "title": "The reading log",
     "place": "School hallway · after reading time",
     "text": "Mr. Brandt says, “Marisol, no reading log again?” But you know her mom works at night. Nobody is home to sign it. Marisol looks sad.",
     "ask": "Marisol walks next to you. What do you do?",
     "talk": "Have you seen someone in trouble when it was not their fault?",
     "choices": {
      "blurt": {
       "label": "Tell Mr. Brandt, “Her mom is never home!”",
       "impact": "You want to help. That is good. But Marisol did not want everyone to know. She feels shy.",
       "next": "Ask Marisol first, “Can I tell Mr. Brandt?”",
       "close": "Ask your friend before you tell."
      },
      "space": {
       "label": "Go play and say nothing",
       "impact": "It is not your job. But Marisol is still sad. She might get in trouble again.",
       "next": "Say, “That was not fair. Can I help?”",
       "close": "You can help a sad friend."
      },
      "come": {
       "label": "Say, “Want me to come with you to tell him?”",
       "impact": "Marisol says yes. You go together. Now Mr. Brandt knows, and he can help.",
       "next": "Hold her hand and walk to Mr. Brandt together.",
       "close": "Friends help friends be brave."
      }
     }
    },
    "high": {
     "text": "In class, Mr. Brandt said in front of everyone, “Marisol, that’s three online assignments missed. You need to take this seriously.” Now she’s walking beside you, staring at the floor. You know she works after school, her family has no internet, and her phone data runs out by midmonth. Your stomach twists.",
     "ask": "Marisol hasn’t said a word since class. What do you do?",
     "talk": "When have you seen someone judged for something that was really about their circumstances? What kind of help respected their dignity?",
     "choices": {
      "blurt": {
       "label": "Go to Mr. Brandt yourself: “That’s not fair. She doesn’t even have internet at home”",
       "impact": "Defending her takes guts, and Mr. Brandt honestly needs the information. But it’s her family’s situation, and you put it out there without asking. She may feel exposed rather than defended, especially if it gets around.",
       "next": "Talk to Marisol first: “Want me to tell him, or would you rather? I’ll back you up either way.”",
       "close": "Standing up for someone works best when they get a say."
      },
      "space": {
       "label": "Give her space and head to your next class. It’s her business, not yours",
       "impact": "Respecting her privacy is a fair instinct, and you don’t want to make it weird. But people are often too embarrassed to explain money problems to a teacher, so she may just keep taking the hits for something she can’t fix alone.",
       "next": "Find her at lunch: “That was unfair. If you want help figuring it out, I’m in.”",
       "close": "Noticing an unfair problem is a chance to help."
      },
      "come": {
       "label": "Say quietly, “That was unfair. Want me to come with you to explain to Mr. Brandt?”",
       "impact": "You leave the decision with Marisol, which protects her dignity. Having someone beside her makes the conversation far easier, and most teachers want to know when a student lacks internet access. He may offer paper copies, extra time or a school hotspot.",
       "next": "Offer something practical too, like a regular study spot at your place, or help finding when the library is open late.",
       "close": "Standing with someone means walking beside them."
      }
     }
    },
    "adult": {
     "title": "Late again",
     "place": "Office hallway · Monday morning",
     "text": "In the team meeting, your manager, Mr. Brandt, said in front of everyone, “Marisol, that’s the third late arrival this month. I need people who take this seriously.” Now she’s walking beside you in the hall, eyes down. You know her car broke down and she now takes two buses after dropping her kids at daycare. Your stomach twists.",
     "ask": "Marisol hasn’t said a word. What do you do?",
     "talk": "When have you seen someone judged for something that was really about their circumstances? What kind of help respected their dignity?",
     "choices": {
      "blurt": {
       "label": "Go to Mr. Brandt yourself: “That wasn’t fair. Her car broke down and she’s on two buses”",
       "impact": "Advocating for her takes courage, and Mr. Brandt does need context. But her finances and family logistics are hers to share, and you shared them without asking. She may feel exposed rather than defended, especially at work.",
       "next": "Talk to Marisol first: “Would you like me to say something to Mr. Brandt, or would you rather? I’ll back you up.”",
       "close": "Standing up for someone works best when they get a say."
      },
      "space": {
       "label": "Give her space and head back to your desk. It’s between her and her manager",
       "impact": "Respecting her privacy is a reasonable instinct. But people are often reluctant to explain money troubles to a boss, so she may keep absorbing the criticism for something she cannot fix alone. A quiet word from a colleague might change that.",
       "next": "Catch her at lunch: “That was hard to watch. Is there anything that would help?”",
       "close": "Noticing an unfair problem is a chance to help."
      },
      "come": {
       "label": "Say quietly, “That was rough. Want me to come with you to talk to Mr. Brandt?”",
       "impact": "You leave the decision with Marisol, which protects her dignity. Having a colleague beside her makes the conversation easier, and many managers will adjust a schedule once they understand. You also offer what you actually can, not just sympathy.",
       "next": "If your routes line up, offer a ride for a few weeks while her car is fixed, or help her ask about a later start time.",
       "close": "Standing with someone means walking beside them."
      }
     }
    }
   }
  },
  {
   "id": "justice-attendance",
   "title": "Fake names for the sub",
   "place": "Classroom · Friday morning",
   "verse": {
    "ref": "Zechariah 7:9–10",
    "usfm": "ZEC.7.9-10"
   },
   "text": "Your class has a substitute, Mr. Adeyemi, who speaks with an accent and is taking attendance carefully. Colby leans over and whispers, “Let’s all give him fake names. He won’t know.” Kids are already giggling. Mr. Adeyemi smiles at you. “And your name?”",
   "ask": "Everyone is listening for your answer. What do you do?",
   "alt": "In a classroom, a substitute teacher smiles and holds a paper while a boy with glasses grins, and you stand feeling uneasy.",
   "talk": "Have you seen someone treated differently because of how they talk or where they come from? What helped, or what could have?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "teacher",
      "smile",
      "hold",
      "paper"
     ],
     [
      "k4",
      "cheeky",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "fake",
     "kind": "risky",
     "act": "joke",
     "to": 1,
     "label": "Give a silly fake name and grin at Colby",
     "impact": "It looks like harmless fun, and you don’t want to be the only one who won’t play. But Mr. Adeyemi is a guest doing his best, and the joke is really about the way he speaks. Being laughed at by a whole room is lonely, even for a grown-up.",
     "next": "Fix it before class ends: “Sorry, Mr. Adeyemi. I gave you the wrong name. That wasn’t kind.” Then tell him your real one.",
     "close": "Respect doesn’t depend on someone’s accent."
    },
    {
     "id": "real",
     "kind": "strong",
     "act": "calm",
     "to": 1,
     "label": "Give your real name, then whisper to Colby, “Come on, he’s nice. Let’s not”",
     "impact": "Answering honestly treats Mr. Adeyemi with respect, and a quiet word to Colby can slow the joke before it spreads. You didn’t need to make a scene. When one person won’t play along, others often stop too.",
     "next": "Help the day go well. Ask Mr. Adeyemi how to say his name correctly, and use it when you ask a question.",
     "close": "One honest answer can change a whole room."
    },
    {
     "id": "duck",
     "kind": "mixed",
     "act": "hide",
     "label": "Give your real name, then keep your head down while the others do it",
     "impact": "You didn’t join the joke, and that matters. But staying quiet while the room laughs leaves Mr. Adeyemi on his own. He might not know whom to trust for the rest of the day.",
     "next": "Add one kind step. After class, say, “Thanks for teaching us today, Mr. Adeyemi.”",
     "close": "Not joining in is good. Standing with someone is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your class has a substitute, Mr. Adeyemi. He speaks with an accent and is calling names slowly. Colby whispers, “Let’s all give him fake names. He won’t know.” Kids start to giggle. Mr. Adeyemi smiles at you. “And your name?”",
     "ask": "Everyone is listening. What do you do?",
     "talk": "Have you seen someone treated differently because of how they talk? What could help?",
     "choices": {
      "fake": {
       "label": "Say a silly fake name and grin at Colby",
       "impact": "It seems like harmless fun, and you don’t want to be left out. But the joke is really about how Mr. Adeyemi talks. Being laughed at by a whole class feels lonely.",
       "next": "Before class ends, say, “Sorry, Mr. Adeyemi. That wasn’t my real name.” Then tell him your real one.",
       "close": "Everyone deserves respect, whatever their accent."
      },
      "real": {
       "label": "Say your real name, then whisper to Colby, “Come on, he’s nice. Let’s not”",
       "impact": "Answering honestly shows respect. Your quiet word to Colby can stop the joke from spreading. When one person won’t play along, others often stop too.",
       "next": "Ask Mr. Adeyemi how to say his name the right way, and use it.",
       "close": "One honest answer can change a whole room."
      },
      "duck": {
       "label": "Say your real name, then keep your head down while others do it",
       "impact": "You didn’t join the joke, and that matters. But staying quiet leaves Mr. Adeyemi alone while the class laughs.",
       "next": "After class, say, “Thanks for teaching us today, Mr. Adeyemi.”",
       "close": "Not joining in is good. Standing with someone is better."
      }
     }
    },
    "early": {
     "text": "You have a new teacher for today, Mr. Adeyemi. He talks a little differently. Colby says, “Let’s say silly names when he calls us!” Kids giggle.",
     "ask": "Mr. Adeyemi asks your name. What do you do?",
     "talk": "Do you know someone who talks a little differently?",
     "choices": {
      "fake": {
       "label": "Say a silly name and giggle",
       "impact": "It feels funny. But Mr. Adeyemi is trying hard. The joke can make him feel sad.",
       "next": "Say, “Sorry. That was not my real name.” Then tell him your name.",
       "close": "Be kind to people who talk differently."
      },
      "real": {
       "label": "Say your real name and tell Colby, “Let’s not”",
       "impact": "You are kind and honest. Colby stops too. Mr. Adeyemi feels welcome.",
       "next": "Say, “Thank you for teaching us today.”",
       "close": "One kind answer can help a lot."
      },
      "duck": {
       "label": "Say your real name and look down",
       "impact": "You did not join the joke. Good. But Mr. Adeyemi still feels alone.",
       "next": "Smile at him and say, “Thank you.”",
       "close": "You can help, not just stay out of it."
      }
     }
    },
    "high": {
     "text": "Your class has a sub, Mr. Adeyemi, who has a strong accent and is taking attendance with real care. Colby leans across the aisle: “Everybody give him a fake name. He’ll never figure it out.” Half the room is already smirking. Mr. Adeyemi looks up, smiles at you and asks, “And your name, please?”",
     "ask": "The room is waiting to see what you do. What do you do?",
     "talk": "When have you seen someone treated as less because of their accent, background or the way they speak? What would it look like to stand with them?",
     "choices": {
      "fake": {
       "label": "Give a ridiculous fake name with a straight face, then glance at Colby",
       "impact": "It feels like harmless class chaos, and nobody wants to be the one who ruins the joke. But underneath, the joke is about the way he speaks, and he’s a guest doing his best. Being quietly laughed at by a whole room is isolating at any age.",
       "next": "Own it before the bell: “Sorry, Mr. Adeyemi, I gave you a fake name. That wasn’t right.” Then give him your real one.",
       "close": "Respect doesn’t depend on someone’s accent."
      },
      "real": {
       "label": "Give your real name, then say low to Colby, “He’s fine, man. Let’s not”",
       "impact": "Answering straight treats Mr. Adeyemi with ordinary respect, and a quiet word to Colby can deflate the joke before it builds. You didn’t make a speech. When one person visibly opts out, the rest of the room often follows.",
       "next": "Help the day go well. Ask him the correct way to say his name, then use it when you participate.",
       "close": "One honest answer can change a whole room."
      },
      "duck": {
       "label": "Give your real name, then stare at your desk while everyone else plays along",
       "impact": "You didn’t join in, and that counts for something. But silence while the room laughs still leaves Mr. Adeyemi to absorb it alone. He may spend the rest of the day unsure whom he can trust.",
       "next": "Add one visible step. At the end of class, say, “Thanks for subbing today, Mr. Adeyemi.”",
       "close": "Not joining in is good. Standing with someone is better."
      }
     }
    },
    "adult": {
     "title": "The trainer’s accent",
     "place": "Training room · staff development day",
     "text": "At a staff training day, the trainer, Mr. Adeyemi, speaks with a strong accent and is going around the room for introductions. Your coworker Colby murmurs, “Let’s all say ‘Sorry, what?’ every time he talks. Should be fun.” A few people smirk. Mr. Adeyemi turns to you with a smile. “And you are?”",
     "ask": "The room is waiting on you. What do you do?",
     "talk": "When have you seen someone treated as less because of an accent or background? What does standing with them look like at work or at church?",
     "choices": {
      "fake": {
       "label": "Squint, say, “Sorry, what?” and glance at Colby with a grin",
       "impact": "It feels like a small, harmless bit to get through a long training day. But the joke is entirely about how he speaks, and he is a professional doing his job. Being mocked by a room of adults is isolating, and he will likely notice.",
       "next": "Repair it at the break: “I’m sorry about earlier. That wasn’t respectful.” Then engage with his material in good faith.",
       "close": "Respect doesn’t depend on someone’s accent."
      },
      "real": {
       "label": "Introduce yourself warmly, then say quietly to Colby, “He’s fine. Let’s not”",
       "impact": "A normal, warm introduction treats Mr. Adeyemi with ordinary respect, and a low word to Colby can deflate the bit before it catches on. You didn’t make a scene. When one person visibly opts out, others often follow.",
       "next": "Help the session go well. Ask a genuine question during the training, and thank him by name at the end.",
       "close": "One honest answer can change a whole room."
      },
      "duck": {
       "label": "Introduce yourself normally, then stay quiet while others play along",
       "impact": "You didn’t take part, and that matters. But silence while the room smirks still leaves Mr. Adeyemi to absorb it alone. He may spend the day unsure whether anyone here takes him seriously.",
       "next": "Add one visible step. At the end, thank him by name and mention something useful you learned.",
       "close": "Not joining in is good. Standing with someone is better."
      }
     }
    }
   }
  }
 ]
});
