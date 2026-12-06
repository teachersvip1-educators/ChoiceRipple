/* ChoiceLabs — Teamwork and group projects (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js teamwork */
CRData.pack({
 "topic": "teamwork",
 "scenarios": [
  {
   "id": "teamwork-garage",
   "title": "The heavy end of the job",
   "place": "Garage · Saturday morning",
   "text": "Dad asked you and your sister Nadia to clean out the garage. Nadia called “sorting!” first, so she sits on a stool going through old toys while you haul box after box to the curb. An hour in, your arms ache. She’s humming.",
   "ask": "You set down another box. What do you do?",
   "alt": "In a garage, your sister happily holds a stack of old papers while you stand nearby with your hands on your hips.",
   "talk": "When you split up a job at home, how do you decide who does what? What feels fair to you?",
   "scene": {
    "bg": "plain",
    "me": [
     "annoyed",
     "hip"
    ],
    "them": [
     [
      "k7",
      "happy",
      "hold",
      "papers"
     ]
    ]
   },
   "choices": [
    {
     "id": "quit",
     "kind": "risky",
     "act": "refuse",
     "label": "Drop the box and say, “I’m done. You can haul the rest.”",
     "impact": "Your arms really are tired, and wanting a turn off makes sense. But walking away leaves half a garage and a sister who may dig in too. Dad could come back to two kids arguing and a job that still isn’t done.",
     "next": "Pick the box back up and try, “Sorry. Can we switch jobs for a while? My arms need a break.”",
     "close": "Stopping the work doesn’t make the split any fairer."
    },
    {
     "id": "switch",
     "kind": "strong",
     "act": "ask",
     "label": "Ask, “Want to switch every ten boxes? Then we both get a rest.”",
     "impact": "This names the problem without blaming Nadia, who may not have noticed how lopsided it got. A simple swap gives you both a turn at the heavy part and the easy part. Most people say yes to a plan that sounds fair to them too.",
     "next": "Count out loud as you go so the switch happens on time, and thank her when she takes over the hauling.",
     "close": "Fair splits often come from asking, not from waiting."
    },
    {
     "id": "stew",
     "kind": "mixed",
     "act": "silent",
     "label": "Keep hauling without a word and tell Dad about it at lunch",
     "impact": "You kept working, and Dad does need to know how the morning went. But Nadia never got a chance to fix it herself. Hearing it first from Dad could feel like being told on, and the next job may start out tense.",
     "next": "Say it to Nadia first, while you’re still working: “This split isn’t even. Can we trade for a while?”",
     "close": "Speak up during the job, not only after it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dad asked you and your sister Nadia to clean the garage. Nadia called “sorting!” first. Now she sits on a stool looking at old toys. You carry box after box to the curb. Your arms ache, and she’s humming.",
     "ask": "You put down another box. What do you do?",
     "talk": "When you share a job at home, how do you decide who does what?",
     "choices": {
      "quit": {
       "label": "Drop the box and say, “I’m done. You carry the rest.”",
       "impact": "Your arms are tired, so wanting a break makes sense. But walking off leaves the job half done. Nadia might get upset too, and Dad could come back to an argument.",
       "next": "Pick the box back up and say, “Sorry. Can we switch jobs for a while?”",
       "close": "Quitting doesn’t make the split fair."
      },
      "switch": {
       "label": "Ask, “Want to switch every ten boxes? Then we both get a rest.”",
       "impact": "You named the problem without blaming Nadia. Maybe she didn’t notice how unfair it got. Switching gives you both a turn at the heavy part.",
       "next": "Count the boxes out loud so you switch on time. Thank her when she takes over.",
       "close": "Asking for a fair split often works."
      },
      "stew": {
       "label": "Keep carrying boxes and tell Dad about it at lunch",
       "impact": "You kept working, and that’s good. But Nadia never got a chance to fix it. Hearing it from Dad first might feel like being told on.",
       "next": "Tell Nadia first, while you’re working: “This isn’t even. Can we trade for a while?”",
       "close": "Speak up during the job, not just after."
      }
     }
    },
    "early": {
     "text": "You and your sister Nadia clean the garage. Nadia sorts the toys. You carry all the boxes. Your arms are tired. Nadia is humming.",
     "ask": "You put a box down. What do you do?",
     "talk": "How do you share jobs at your house?",
     "choices": {
      "quit": {
       "label": "Drop the box and say, “I quit!”",
       "impact": "You are tired. That is okay. But now the job is not done. Nadia may get mad too.",
       "next": "Say, “Sorry. Can we switch jobs?”",
       "close": "Quitting does not make it fair."
      },
      "switch": {
       "label": "Ask, “Can we take turns with the boxes?”",
       "impact": "Nadia did not see how tired you are. Now she knows. You both get a rest.",
       "next": "Count the boxes. Switch after ten.",
       "close": "Asking can make a job fair."
      },
      "stew": {
       "label": "Keep carrying and tell Dad later",
       "impact": "You keep working. That is good. But Nadia does not know you are upset. She cannot fix it.",
       "next": "Tell Nadia now. Say, “Can we trade jobs?”",
       "close": "Tell Nadia, not only Dad."
      }
     }
    }
   }
  },
  {
   "id": "teamwork-bakesale",
   "title": "Three jobs and a test",
   "place": "Cafeteria · art club meeting",
   "text": "At art club, Mr. Haddad reads the bake sale list out loud. Your name is next to cookies, signs and the cash box. You said yes to all three, and you also have a science test that week. Your stomach drops when he asks, “Everyone good with their jobs?”",
   "ask": "Mr. Haddad is looking around the table. What do you say?",
   "alt": "In a cafeteria, your club leader smiles and holds up a list at the table while a friend looks on and you hold your head.",
   "talk": "Have you ever said yes to more than you could do? What made it hard to say so?",
   "adult": "leader",
   "scene": {
    "bg": "cafe",
    "me": [
     "overwhelmed",
     "headHold"
    ],
    "them": [
     [
      "leader",
      "smile",
      "hold",
      "paper"
     ],
     [
      "k3",
      "curious",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "speakup",
     "kind": "strong",
     "act": "honest",
     "to": "adult",
     "label": "Say, “I think I took on too much. Could someone take the signs?”",
     "impact": "It takes a little courage to say this in front of the group. But moving a job now is much easier than the night before the sale. Hana or someone else might be glad to have a part, and you can do your other two jobs well.",
     "next": "Before you leave, find out who took the signs and share what you had planned, like the colors and the prices.",
     "close": "Handing off one job can help the whole team."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "share",
     "to": 1,
     "label": "Say nothing now, then ask Hana after the meeting to make the signs for you",
     "impact": "Getting help is a good idea, and Hana might say yes. But Mr. Haddad still thinks you’re doing the signs, so the plan on his list is wrong. If Hana is busy too, you’re right back where you started.",
     "next": "Ask Hana, then tell Mr. Haddad together: “Hana’s taking the signs now. Is that okay?”",
     "close": "A team plan works best when everyone knows it."
    },
    {
     "id": "allgood",
     "kind": "risky",
     "act": "worry",
     "to": "solo",
     "label": "Say, “All good!” and plan to stay up late to get it all done",
     "impact": "Wanting to keep your word makes sense, and nobody likes to back out. But three jobs plus a test can mean little sleep and rushed work. The signs or the cookies might not be ready, and the team could find out at the last minute.",
     "next": "It’s not too late. Tell Mr. Haddad tomorrow: “I said yes to too much. Can someone take one of my jobs?”",
     "close": "Asking for help early is part of keeping your word."
    }
   ],
   "levels": {
    "upper": {
     "text": "At art club, Mr. Haddad reads the bake sale list. Your name is next to three jobs: cookies, signs and the cash box. You also have a science test that week. Your stomach drops when he asks, “Is everyone okay with their jobs?”",
     "ask": "Mr. Haddad looks around the table. What do you say?",
     "talk": "Have you ever said yes to too many things? What did you do?",
     "choices": {
      "speakup": {
       "label": "Say, “I took on too much. Could someone take the signs?”",
       "impact": "It takes courage to say this in front of everyone. But moving a job now is easier than the night before. Hana or someone else might be glad to help.",
       "next": "Before you leave, tell the new sign maker your ideas, like colors and prices.",
       "close": "Handing off one job can help the whole team."
      },
      "quiet": {
       "label": "Say nothing now, then ask Hana later to make the signs",
       "impact": "Asking for help is smart, and Hana might say yes. But Mr. Haddad still thinks you’re doing the signs. Now his list is wrong.",
       "next": "Ask Hana, then tell Mr. Haddad together that she has the signs now.",
       "close": "A team plan works best when everyone knows it."
      },
      "allgood": {
       "label": "Say, “All good!” and plan to stay up late to finish",
       "impact": "You want to keep your word, and that’s good. But three jobs and a test is a lot. You might get tired, and something might not get done.",
       "next": "Tell Mr. Haddad tomorrow: “I said yes to too much. Can someone take one job?”",
       "close": "Asking for help early is part of keeping your word."
      }
     }
    },
    "early": {
     "text": "Mr. Haddad has the bake sale list. You said you would make cookies. And signs. And help sell. That is a lot of jobs. Your tummy feels funny.",
     "ask": "Mr. Haddad asks, “All good?” What do you say?",
     "talk": "What do you do when you have too much to do?",
     "choices": {
      "speakup": {
       "label": "Say, “Can someone help me with the signs?”",
       "impact": "Mr. Haddad can help fix it. Maybe Hana makes the signs. Now your jobs are not too big.",
       "next": "Tell Hana your sign ideas, like the colors.",
       "close": "It is okay to ask for help."
      },
      "quiet": {
       "label": "Say nothing, then ask Hana later",
       "impact": "Asking Hana is a good idea. But Mr. Haddad does not know. His list is wrong now.",
       "next": "Tell Mr. Haddad, “Hana is making the signs now.”",
       "close": "Tell the whole team the plan."
      },
      "allgood": {
       "label": "Say, “All good!” and try to do it all",
       "impact": "You want to do your jobs. That is good. But it is too much. You get tired, and the signs are not done.",
       "next": "Tell Mr. Haddad, “I have too many jobs. Can you help?”",
       "close": "Ask for help early."
      }
     }
    }
   }
  },
  {
   "id": "teamwork-band",
   "title": "Two songs, one slot",
   "place": "Leo’s living room · after school",
   "text": "Your band gets one song at the talent show. Leo wants the fast song he just wrote. You think the band sounds much better on the slow song you’ve practiced for weeks. Zara looks back and forth between you two, and your jaw tightens.",
   "ask": "Leo says, “So we’re doing mine, right?” What do you do?",
   "alt": "In a living room, a friend talks excitedly while holding a sheet of paper, another friend looks unsure, and you stand with your arms crossed.",
   "talk": "When you and a friend want different things for a group, how do you usually decide? What has worked well?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "crossed"
    ],
    "them": [
     [
      "k5",
      "happy",
      "hold",
      "paper"
     ],
     [
      "k10",
      "nervous",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "quit",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “If we play that one, count me out,” and pack up your guitar",
     "impact": "You care about the show going well, and that matters. But a threat to leave turns a music choice into a test of the friendship. Leo might dig in, and Zara gets stuck in the middle of a fight she didn’t start.",
     "next": "Come back and say, “Sorry, I don’t want to quit. Can we try both songs and decide together?”",
     "close": "Threatening to leave rarely helps a group listen."
    },
    {
     "id": "goalong",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Shrug and say, “Fine, we’ll do yours,” even though you’re worried",
     "impact": "Keeping the peace is a real kindness, and Leo will be happy. But your worry is still there, and it might show in how you play. The band also loses your honest opinion, which is part of why you’re in it.",
     "next": "Say it kindly before the next practice: “I’m in, but can we run the slow one once too, just to compare?”",
     "close": "Going along is easier when you’ve been heard first."
    },
    {
     "id": "both",
     "kind": "strong",
     "act": "share",
     "label": "Say, “Let’s play each song twice, record it, and pick the best one together”",
     "impact": "This moves the argument from who wins to what sounds best. Listening back is fairer than either of you just insisting. Leo’s song might surprise you, or he might hear what you hear. Either way, Zara gets a say too.",
     "next": "Set up the recording right now, and agree before you listen that you’ll go with what most of the band picks.",
     "close": "A fair test can settle what an argument can’t."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your band gets one song at the talent show. Leo wants to play the fast song he just wrote. You think the band sounds better on the slow song you’ve practiced for weeks. Zara looks back and forth at you both.",
     "ask": "Leo says, “So we’re doing mine, right?” What do you do?",
     "talk": "When you and a friend want different things, how do you decide?",
     "choices": {
      "quit": {
       "label": "Say, “If we play that one, I quit,” and pack up your guitar",
       "impact": "You want the show to go well, and that matters. But saying you’ll quit turns a song choice into a fight. Zara ends up stuck in the middle.",
       "next": "Come back and say, “Sorry, I don’t want to quit. Can we try both songs?”",
       "close": "Threatening to quit doesn’t help a band listen."
      },
      "goalong": {
       "label": "Shrug and say, “Fine, we’ll do yours,” even though you’re worried",
       "impact": "Keeping the peace is kind, and Leo will be happy. But your worry is still there. The band also misses hearing what you really think.",
       "next": "Before next practice, say, “I’m in. Can we try the slow one once too, just to compare?”",
       "close": "It’s easier to go along after you’ve been heard."
      },
      "both": {
       "label": "Say, “Let’s play each song twice, record it, and pick together”",
       "impact": "Now it’s about what sounds best, not who wins. Listening back is fair to both of you. And Zara gets a say too.",
       "next": "Record both songs now. Agree to go with what most of the band picks.",
       "close": "A fair test can settle an argument."
      }
     }
    },
    "early": {
     "text": "You and your friends have a band. You get one song at the class show. Leo wants his fast song. You want the slow song. Zara looks at you both.",
     "ask": "Leo says, “Let’s do mine!” What do you do?",
     "talk": "What do you do when friends want different things?",
     "choices": {
      "quit": {
       "label": "Say, “Then I won’t play!” and walk away",
       "impact": "You want the show to go well. But walking away makes Leo sad. Zara feels stuck.",
       "next": "Come back. Say, “Sorry. Can we try both songs?”",
       "close": "Walking away does not fix it."
      },
      "goalong": {
       "label": "Say, “Fine, we’ll do yours,” and frown",
       "impact": "Leo is happy. That is kind of you. But you still feel worried inside.",
       "next": "Say, “Can we try my song once too?”",
       "close": "Your idea matters too."
      },
      "both": {
       "label": "Say, “Let’s play both and pick one.”",
       "impact": "Now nobody has to win. You all hear both songs. Then you pick together.",
       "next": "Play both songs. Then everyone votes.",
       "close": "Trying both is fair."
      }
     }
    }
   }
  },
  {
   "id": "teamwork-lab",
   "title": "Just passing the beakers",
   "place": "Science lab · Tuesday",
   "text": "You and Kofi are timing how fast ice melts in salt water. Kofi was out sick when the class learned the steps. So far he just passes you beakers and stares at the worksheet. You glance at the clock. It would be so much faster to do it all yourself.",
   "ask": "Kofi slides the timer toward you. What do you do?",
   "alt": "In a science lab, your partner frowns at a paper at the table while you stand thinking with a hand on your chin.",
   "talk": "Have you ever been the one who was lost in a group? What helped you catch up?",
   "adult": "teacher",
   "scene": {
    "bg": "lab",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k4",
      "worried",
      "hold",
      "paper"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "teach",
     "kind": "strong",
     "act": "help",
     "label": "Say, “Want me to show you the steps? Then you run the timer and I’ll write.”",
     "impact": "Kofi gets to catch up without being called out, and you get a real partner instead of someone who just passes beakers. It costs two minutes now. It may save you from doing every lab alone for the rest of the unit.",
     "next": "Point to step one on the worksheet and let him try it, even if he’s slower than you would be.",
     "close": "Helping a teammate catch up makes the whole team faster."
    },
    {
     "id": "solo",
     "kind": "risky",
     "act": "write",
     "to": "solo",
     "label": "Do the whole lab yourself and let Kofi copy your answers at the end",
     "impact": "You want to finish on time, and that’s a fair worry. But Kofi still won’t know the steps, and he may feel even more left out. On the test he’s on his own, and next lab you could be in the same spot.",
     "next": "Next time, hand him one job: “Can you read me the times while I write?” Then show him the rest after class.",
     "close": "Doing it all can leave your partner further behind."
    },
    {
     "id": "report",
     "kind": "mixed",
     "act": "tell",
     "to": "adult",
     "label": "Raise your hand and tell Ms. Bauer that Kofi isn’t doing anything",
     "impact": "Getting the teacher involved makes sense, since she can help him catch up. But the words matter. “Isn’t doing anything” makes it sound like Kofi doesn’t care, when really he missed the lesson. He might feel embarrassed.",
     "next": "Try instead: “Ms. Bauer, Kofi was out Monday. Could you go over the steps with us?”",
     "close": "Say what’s really going on, not just what it looks like."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Kofi are timing how fast ice melts in salt water. Kofi was out sick when the class learned the steps. He just passes you cups and stares at the worksheet. It would be faster to do it all yourself.",
     "ask": "Kofi slides the timer to you. What do you do?",
     "talk": "Have you ever been lost in a group? What helped you catch up?",
     "choices": {
      "teach": {
       "label": "Say, “Want me to show you the steps? Then you run the timer.”",
       "impact": "Kofi gets to catch up, and you get a real partner. It takes two minutes now. It might save you from doing every lab alone.",
       "next": "Point to step one and let him try it, even if he’s slow.",
       "close": "Helping a teammate catch up helps the whole team."
      },
      "solo": {
       "label": "Do the whole lab yourself and let Kofi copy at the end",
       "impact": "You want to finish on time. That makes sense. But Kofi still won’t know the steps, and he may feel left out. Next lab, you’re stuck again.",
       "next": "Give him one job: “Can you read me the times?” Show him the rest after class.",
       "close": "Doing it all can leave your partner behind."
      },
      "report": {
       "label": "Raise your hand and tell Ms. Bauer that Kofi isn’t helping",
       "impact": "Ms. Bauer can help him catch up, so asking her is smart. But “isn’t helping” sounds like Kofi doesn’t care. Really, he missed the lesson.",
       "next": "Try: “Ms. Bauer, Kofi was out Monday. Can you show us the steps?”",
       "close": "Say what’s really going on."
      }
     }
    },
    "early": {
     "text": "You and Kofi watch ice melt for science. Kofi was sick when the class learned what to do. He does not know the steps. You want to go fast.",
     "ask": "Kofi looks at you. What do you do?",
     "talk": "Who helped you when you did not know what to do?",
     "choices": {
      "teach": {
       "label": "Say, “I can show you. Then you try.”",
       "impact": "Kofi learns the steps. Now he can help. You have a real partner.",
       "next": "Show him step one. Then let Kofi do it.",
       "close": "Help your partner learn."
      },
      "solo": {
       "label": "Do it all by yourself",
       "impact": "You want to be fast. But Kofi still does not know how. He feels left out.",
       "next": "Give Kofi a job. Say, “Can you hold the timer?”",
       "close": "Do it together, not alone."
      },
      "report": {
       "label": "Tell Ms. Bauer, “Kofi won’t help.”",
       "impact": "Ms. Bauer can help Kofi. But Kofi does want to help. He just does not know how.",
       "next": "Say, “Kofi was sick. Can you show us?”",
       "close": "Tell the whole story."
      }
     }
    }
   }
  },
  {
   "id": "teamwork-vote",
   "title": "Outvoted on the display",
   "place": "School library · club meeting",
   "text": "Your library club just voted on the display for reading month. Space won, three to one. You wanted the ocean and drew a whole sketch at home. It’s folded in your pocket, and your cheeks feel warm. Ms. Ferreira asks, “Who wants to make the planets?”",
   "ask": "Ms. Ferreira looks your way. What do you do?",
   "alt": "In a library, your teacher smiles and holds up a paper while a friend grins beside her and you look down at the floor.",
   "talk": "How do you feel when a group picks someone else’s idea? What helps you join in anyway?",
   "adult": "teacher",
   "scene": {
    "bg": "library",
    "me": [
     "down",
     "down"
    ],
    "them": [
     [
      "teacher",
      "smile",
      "hold",
      "paper"
     ],
     [
      "k8",
      "happy",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "revote",
     "kind": "risky",
     "act": "ask",
     "label": "Say, “Two people were absent. Shouldn’t we vote again next week?”",
     "impact": "Wanting every voice counted sounds fair, and two people really were away. But asking right after you lost can look like you just want a different result. The club loses a week, and the others may feel their votes didn’t count.",
     "next": "If you truly think the vote was unfair, talk to Ms. Ferreira privately later. For now, try, “Okay, space it is. I’ll help.”",
     "close": "A vote only works when everyone accepts it, even after losing."
    },
    {
     "id": "join",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “I’ll do the planets,” and save your ocean sketch for another time",
     "impact": "You show the club you’re still on the team, even when the vote didn’t go your way. That isn’t easy, and people notice. Your idea isn’t gone either. It’s just waiting for a better moment.",
     "next": "After the meeting, show Ms. Ferreira your ocean sketch and ask if it could be the theme for a future display.",
     "close": "Losing a vote is a chance to show what kind of teammate you are."
    },
    {
     "id": "sigh",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Say, “Fine, I guess,” and cut out planets without talking to anyone",
     "impact": "You did join in, and the planets will get made. But a flat “fine” tells the club you’re still upset, and the quiet can make the meeting feel heavy. You also miss the fun part of building something together.",
     "next": "Give it a fresh start. Tell Mira, “Your stars look great. Want to match the planet colors?”",
     "close": "You can be disappointed and still be a good teammate."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your library club voted on a theme for the reading month display. Space won, three to one. You wanted the ocean. You even drew a sketch at home. Ms. Ferreira asks, “Who wants to make the planets?”",
     "ask": "Ms. Ferreira looks your way. What do you do?",
     "talk": "How do you feel when a group picks someone else’s idea?",
     "choices": {
      "revote": {
       "label": "Say, “Two people were away. Can we vote again next week?”",
       "impact": "Wanting everyone counted sounds fair. But asking right after you lost can look like you just want to win. The others may feel their votes didn’t count.",
       "next": "If you still think it was unfair, tell Ms. Ferreira later. For now, say, “Okay, I’ll help.”",
       "close": "A vote works when everyone accepts it."
      },
      "join": {
       "label": "Say, “I’ll do the planets,” and save your sketch for another time",
       "impact": "You show the club you’re still on the team. That’s not easy after losing a vote. Your ocean idea can wait for a better time.",
       "next": "Later, show Ms. Ferreira your ocean sketch. Ask if it could be next month’s display.",
       "close": "Losing a vote shows what kind of teammate you are."
      },
      "sigh": {
       "label": "Say, “Fine, I guess,” and cut out planets without talking",
       "impact": "You did join in, and that helps. But a flat “fine” shows you’re still upset. The meeting starts to feel heavy.",
       "next": "Try a fresh start. Tell Mira, “Your stars look great. Want to match colors?”",
       "close": "You can be sad and still be a good teammate."
      }
     }
    },
    "early": {
     "text": "Your library club votes on a wall picture. Space wins. You wanted the ocean. You feel sad. Ms. Ferreira asks, “Who will make the planets?”",
     "ask": "Ms. Ferreira looks at you. What do you do?",
     "talk": "How do you feel when the group picks a different idea?",
     "choices": {
      "revote": {
       "label": "Say, “Let’s vote again!”",
       "impact": "You really want the ocean. But the group already picked. Voting again feels unfair to them.",
       "next": "Say, “Okay. I can help with space.”",
       "close": "When the group picks, join in."
      },
      "join": {
       "label": "Say, “I can make the planets!”",
       "impact": "You help the group. That is kind. Your ocean idea can wait for next time.",
       "next": "Show Ms. Ferreira your ocean picture later.",
       "close": "You can help even when your idea did not win."
      },
      "sigh": {
       "label": "Say, “Fine,” and work all alone",
       "impact": "You help. That is good. But you are quiet and sad. It is less fun for everyone.",
       "next": "Tell Mira, “Your stars look nice!”",
       "close": "Work with your team, not alone."
      }
     }
    }
   }
  },
  {
   "id": "teamwork-garden",
   "title": "By the wheelbarrow",
   "place": "Community garden · Saturday",
   "text": "Your group is planting the community garden. You and Bruno have been joking and digging all morning. Yasmin, who joined last week, stands alone by the wheelbarrow. Bruno whispers, “She’s fine. Let’s just finish our row.” You glance back at her.",
   "ask": "Bruno hands you the seed packet. What do you do?",
   "alt": "At a park garden, a new girl stands quietly by herself while a friend talks to you with one hand out.",
   "talk": "When were you the new or quiet one in a group? What did someone do that helped?",
   "scene": {
    "bg": "field",
    "me": [
     "thinking",
     "down"
    ],
    "them": [
     [
      "k6",
      "nervous",
      "down"
     ],
     [
      "k2",
      "talk",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "stay",
     "kind": "risky",
     "act": "ignore",
     "label": "Take the seeds and keep working with Bruno",
     "impact": "You’re having fun, and it’s easy to think Yasmin would speak up if she wanted in. But many people won’t join a group that hasn’t asked them. She might spend the whole morning on the edge and decide this group isn’t for her.",
     "next": "It’s not too late. Walk over with the extra seeds: “Want to do this row with us?”",
     "close": "The fun can stretch to fit one more."
    },
    {
     "id": "job",
     "kind": "mixed",
     "act": "share",
     "label": "Call over, “Yasmin, you could water the beans!” and go back to your row",
     "impact": "You noticed her and gave her something to do, which is a real step. But a job across the garden still leaves her working alone while you and Bruno have fun. She’s busy now, but she still isn’t part of the group.",
     "next": "When she finishes, invite her closer: “Come help us with this row. You can drop in the seeds.”",
     "close": "Including someone means making room next to you."
    },
    {
     "id": "invite",
     "kind": "strong",
     "act": "kind",
     "label": "Walk over and say, “Want to plant with us? You dig, I’ll drop the seeds.”",
     "impact": "A specific invite is easier to say yes to than “join if you want.” Working side by side gives Yasmin a way in without needing to talk much at first. Bruno will likely go along, and the row might go faster with three.",
     "next": "Ask her one easy question while you work, like, “Have you ever grown anything before?”",
     "close": "Quiet often means waiting to be asked."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your group is planting the community garden. You and Bruno have been joking and digging all morning. Yasmin is new. She stands alone by the wheelbarrow. Bruno whispers, “She’s fine. Let’s finish our row.”",
     "ask": "Bruno hands you the seeds. What do you do?",
     "talk": "Have you ever been the new or quiet one? What helped you?",
     "choices": {
      "stay": {
       "label": "Take the seeds and keep working with Bruno",
       "impact": "You’re having fun, and maybe Yasmin will ask to join. But many kids won’t join unless someone asks them. She might feel left out all morning.",
       "next": "Walk over with some seeds: “Want to plant this row with us?”",
       "close": "The fun can stretch to fit one more."
      },
      "job": {
       "label": "Call out, “Yasmin, you can water the beans!” and keep digging",
       "impact": "You noticed her and gave her a job. That’s a good start. But she’s still working alone while you and Bruno have fun.",
       "next": "When she’s done, say, “Come help us with this row!”",
       "close": "Including someone means making room next to you."
      },
      "invite": {
       "label": "Walk over and say, “Want to plant with us? You dig, I’ll drop seeds.”",
       "impact": "A clear invite is easy to say yes to. Working side by side helps Yasmin join in without talking a lot. The row might go faster with three.",
       "next": "Ask her one easy question, like, “Have you grown anything before?”",
       "close": "Quiet often means waiting to be asked."
      }
     }
    },
    "early": {
     "text": "You and Bruno plant seeds in the garden. You are having fun. Yasmin is new. She stands all alone. Bruno says, “Let’s just finish.”",
     "ask": "Bruno gives you seeds. What do you do?",
     "talk": "Were you ever new? Who helped you?",
     "choices": {
      "stay": {
       "label": "Keep planting with Bruno",
       "impact": "You are having fun. But Yasmin is all alone. She may feel sad.",
       "next": "Go to Yasmin. Say, “Come plant with us!”",
       "close": "There is room for one more."
      },
      "job": {
       "label": "Say, “Yasmin, you can water!”",
       "impact": "You gave her a job. That is nice. But she is still all alone.",
       "next": "Then say, “Come plant with us too!”",
       "close": "Make room next to you."
      },
      "invite": {
       "label": "Say, “Want to plant with us?”",
       "impact": "Yasmin is not alone now. You dig together. It is more fun with three.",
       "next": "Ask her, “What is your favorite flower?”",
       "close": "Ask the quiet kid to join."
      }
     }
    }
   }
  },
  {
   "id": "teamwork-fair",
   "title": "The judge asks you",
   "place": "School gym · science fair night",
   "text": "You and Rosa built a solar oven for the science fair. You made the poster, and Rosa worked out how to angle the foil flap. The judge turns to you, since you’ve done all the talking so far. “So how does the flap work?” Rosa looks at her shoes.",
   "ask": "The judge waits with a pen ready. What do you do?",
   "alt": "In a school gym, a judge smiles and holds up a paper while your partner looks down shyly beside you.",
   "talk": "Who on your teams does work that people don’t always see? How could you help others notice it?",
   "adult": "teacher",
   "scene": {
    "bg": "plain",
    "me": [
     "nervous",
     "half"
    ],
    "them": [
     [
      "teacher",
      "smile",
      "hold",
      "paper"
     ],
     [
      "k11",
      "embarrassed",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "answer",
     "kind": "risky",
     "act": "calm",
     "to": 0,
     "label": "Answer the question yourself, explaining the flap as best you can",
     "impact": "You’re good at talking, and you want your team to look sharp. But Rosa knows this part best, and a half-right answer could cost points. She also loses her chance to show what she figured out.",
     "next": "Turn to her partway through: “Actually, Rosa worked this out. Rosa, can you show the tilt?”",
     "close": "The person who built it usually explains it best."
    },
    {
     "id": "handoff",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Say, “Rosa figured that out. Rosa, want to show how you tilt it?”",
     "impact": "The judge gets the best answer, and Rosa gets seen for her work. Even if she’s nervous, a simple “show me” is easier than a speech. You can jump back in if she needs a word.",
     "next": "Hold the oven steady while she shows the flap, and let her finish before you add anything.",
     "close": "Credit belongs where the work happened."
    },
    {
     "id": "mention",
     "kind": "mixed",
     "act": "kind",
     "to": 1,
     "label": "Explain the flap yourself, then add, “Rosa did most of this part.”",
     "impact": "Naming Rosa is kind and honest, and the judge hears it. But you still answered for her, so the judge only gets your version. Rosa may feel thanked but still left on the side.",
     "next": "On the next question, let Rosa go first: “Rosa, you take this one. I’ll add anything you miss.”",
     "close": "Saying someone helped is good. Letting them speak is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Rosa built a solar oven for the science fair. You made the poster. Rosa figured out the foil flap. The judge turns to you, because you’ve done all the talking. “How does the flap work?” Rosa looks at her shoes.",
     "ask": "The judge is waiting. What do you do?",
     "talk": "Who on your teams does work people don’t see? How could you help them get noticed?",
     "choices": {
      "answer": {
       "label": "Answer the question yourself as best you can",
       "impact": "You’re good at talking, and you want your team to look good. But Rosa knows this part best. Your answer might be wrong, and she misses her chance.",
       "next": "Turn to her and say, “Actually, Rosa worked this out. Can you show the judge?”",
       "close": "The one who built it can explain it best."
      },
      "handoff": {
       "label": "Say, “Rosa figured that out. Rosa, want to show how it tilts?”",
       "impact": "The judge gets the best answer, and Rosa gets noticed for her work. Showing is easier than giving a speech. You can help if she gets stuck.",
       "next": "Hold the oven steady while she shows the flap. Let her finish first.",
       "close": "Credit belongs where the work happened."
      },
      "mention": {
       "label": "Explain it yourself, then add, “Rosa did most of this part.”",
       "impact": "Naming Rosa is kind and true. But the judge still only hears you. Rosa gets thanked but stays on the side.",
       "next": "On the next question, say, “Rosa, you take this one. I’ll help if you need it.”",
       "close": "Letting someone speak beats speaking for them."
      }
     }
    },
    "early": {
     "text": "You and Rosa made a sun oven for the science fair. Rosa made the shiny flap. The judge asks you, “How does the flap work?” Rosa looks at her shoes.",
     "ask": "The judge waits. What do you do?",
     "talk": "Did someone ever talk about your work for you?",
     "choices": {
      "answer": {
       "label": "Answer the question yourself",
       "impact": "You want to help. But Rosa made the flap. She knows it best, and she does not get a turn.",
       "next": "Say, “Rosa made it. Rosa, can you show?”",
       "close": "Let the builder tell about it."
      },
      "handoff": {
       "label": "Say, “Rosa made it. Rosa, show them!”",
       "impact": "Rosa shows the flap. The judge sees her good work. Rosa can feel proud.",
       "next": "Stand by Rosa. Help if she gets stuck.",
       "close": "Let your partner shine too."
      },
      "mention": {
       "label": "Answer, then say, “Rosa helped.”",
       "impact": "Saying Rosa helped is kind. But Rosa made the flap. She did not get to show it.",
       "next": "Next time, let Rosa talk first.",
       "close": "Let your partner have a turn."
      }
     }
    }
   }
  },
  {
   "id": "teamwork-cookies",
   "title": "Too many sprinkles",
   "place": "Grandma’s kitchen · Sunday afternoon",
   "text": "You and Grandma are packing cookie bags for the block party tonight. Your cousin Theo, who is five, wants to help. He has spilled sprinkles everywhere and tied two bows that fell right off. Grandma takes a phone call, and your shoulders tense.",
   "ask": "Theo grabs another bag and grins. What do you do?",
   "alt": "In a kitchen, your little cousin grins and holds something out at the table while Grandma talks on her phone nearby.",
   "talk": "When a younger kid wants to help with something you’re doing, what jobs could they do well?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k9",
      "cheeky",
      "offer"
     ],
     [
      "grandma",
      "talk",
      "phone",
      "phone"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "onejob",
     "kind": "strong",
     "act": "help",
     "label": "Give Theo one job: “You put one cookie in each bag, and I’ll tie the bows.”",
     "impact": "Theo gets to really help, and you keep the tricky part. Little kids often do better with one clear job than with a bit of everything. The bags still get done, and Theo gets to feel like part of the team.",
     "next": "Show him once: “One cookie, then pass it to me.” Cheer when he gets a few in a row right.",
     "close": "A small helper needs a small, clear job."
    },
    {
     "id": "shoo",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “Theo, you’re making a mess. Go play in the other room.”",
     "impact": "You’re trying to get the job done, and the mess is real. But Theo might only hear that he isn’t wanted, and he may cry or go find Grandma. That could take more time than letting him help.",
     "next": "Call him back: “Sorry, Theo. Want a job just for you? You can count the bags.”",
     "close": "Being in a hurry doesn’t have to mean being unkind."
    },
    {
     "id": "redo",
     "kind": "mixed",
     "act": "hide",
     "label": "Let Theo keep going, then quietly redo his bags when he isn’t looking",
     "impact": "You kept Theo happy and the bags look nice, which is a lot to manage. But you’re doing every bag twice, and Theo isn’t learning how. If he sees you fixing them, he might feel his help didn’t count.",
     "next": "Instead of fixing his bags later, give him a job he can do right the first time, like counting or stacking.",
     "close": "Help that gets undone can still sting."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Grandma are packing cookie bags for the block party tonight. Your cousin Theo is five, and he wants to help. He spilled sprinkles everywhere and tied bows that fell off. Grandma is on the phone.",
     "ask": "Theo grabs another bag. What do you do?",
     "talk": "When a younger kid wants to help, what jobs could they do well?",
     "choices": {
      "onejob": {
       "label": "Give Theo one job: “You put one cookie in each bag. I’ll tie the bows.”",
       "impact": "Theo gets to really help, and you keep the tricky part. Little kids often do better with one clear job. The bags still get done.",
       "next": "Show him once: “One cookie, then pass it to me.” Cheer when he gets it right.",
       "close": "A small helper needs a small, clear job."
      },
      "shoo": {
       "label": "Say, “Theo, you’re making a mess. Go play somewhere else.”",
       "impact": "You want to get the job done, and the mess is real. But Theo may only hear that he’s not wanted. He might cry, and that takes more time.",
       "next": "Call him back: “Sorry, Theo. Want your own job? You can count the bags.”",
       "close": "Being in a hurry doesn’t mean being unkind."
      },
      "redo": {
       "label": "Let Theo help, then fix his bags when he isn’t looking",
       "impact": "You kept Theo happy, and the bags look nice. But now you do every bag twice. If Theo sees, he might feel his help didn’t count.",
       "next": "Give him a job he can do right the first time, like counting or stacking.",
       "close": "Help that gets undone can still hurt."
      }
     }
    },
    "early": {
     "text": "You and Grandma pack cookie bags. Your little cousin Theo wants to help. He spills sprinkles. His bows fall off. You want to go fast.",
     "ask": "Theo grabs a bag. What do you do?",
     "talk": "How can little kids help at your house?",
     "choices": {
      "onejob": {
       "label": "Say, “Theo, you put in the cookies.”",
       "impact": "Theo has one job he can do. You tie the bows. You finish together.",
       "next": "Show him how. Then say, “Good job!”",
       "close": "Give little helpers a little job."
      },
      "shoo": {
       "label": "Say, “Go away, Theo. You make a mess.”",
       "impact": "You want to go fast. But Theo feels sad. He may cry.",
       "next": "Say, “Sorry, Theo. You can count the bags.”",
       "close": "Be kind, even in a hurry."
      },
      "redo": {
       "label": "Fix his bags when he does not look",
       "impact": "Theo is happy. But you do each bag two times. If he sees, he may feel sad.",
       "next": "Give Theo a job he can do, like counting.",
       "close": "Let his help count."
      }
     }
    }
   }
  },
  {
   "id": "teamwork-poster",
   "title": "Your half, already done",
   "place": "School bus · Monday morning",
   "text": "Aisha drops into the seat next to you and unrolls your group poster. “Surprise! I finished it last night, even your half!” You were going to do your half at lunch today, and you had a whole plan for it. Part of you is relieved. Part of you feels pushed aside.",
   "ask": "Aisha is waiting for you to say something. What do you do?",
   "alt": "On a school bus, a friend happily holds out a rolled-up paper while you sit beside her with your hands together.",
   "talk": "Have you ever had someone do your part for you? How did you feel, and what did you say?",
   "scene": {
    "bg": "bus",
    "me": [
     "confused",
     "together"
    ],
    "them": [
     [
      "k1",
      "happy",
      "offer",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "thanks",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say, “Wow, thanks! You can do my part anytime.”",
     "impact": "Being let off the hook feels nice, and Aisha was trying to help. But she may think you don’t care about the project, and she might keep doing more than her share. Your teacher could also ask about a half you didn’t make.",
     "next": "Before class, say, “Thanks, really. But I want to do my part. Can I add the labels and do the talking?”",
     "close": "A team works best when everyone gets a real part."
    },
    {
     "id": "snap",
     "kind": "mixed",
     "act": "ignore",
     "label": "Say, “That was my half. I had a plan,” and turn to the window",
     "impact": "Your feelings make sense, and it’s honest to say your plan mattered. But turning away could make Aisha feel her hard work was a mistake. Now she’s hurt, and you still have no part in the poster.",
     "next": "Turn back and try, “Sorry. I know you worked hard. Can I still add something of mine?”",
     "close": "Honest words land softer when you stay facing the person."
    },
    {
     "id": "thankask",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “You worked so hard! Next time, can you save my half for me? Can I add the labels today?”",
     "impact": "You thank Aisha for real effort and say what you need, both at once. She probably didn’t mean to leave you out. Asking for a piece now gives you a real part, and next time she’ll know to wait.",
     "next": "At lunch, add your labels, and tell your teacher who did which part when you turn the poster in.",
     "close": "You can thank someone and still ask for your share."
    }
   ],
   "levels": {
    "upper": {
     "text": "Aisha sits next to you on the bus and unrolls your group poster. “Surprise! I finished it last night, even your half!” You were going to do your half at lunch. You feel glad and a little pushed aside.",
     "ask": "Aisha waits for you to say something. What do you do?",
     "talk": "Has someone ever done your part for you? How did you feel?",
     "choices": {
      "thanks": {
       "label": "Say, “Wow, thanks! You can do my part anytime.”",
       "impact": "Getting out of work feels nice, and Aisha was trying to help. But she might think you don’t care. She may keep doing more than her share.",
       "next": "Before class, say, “Thanks. But I want a part too. Can I add the labels?”",
       "close": "Everyone on a team needs a real part."
      },
      "snap": {
       "label": "Say, “That was my half,” and turn to the window",
       "impact": "Your feelings make sense. But turning away could make Aisha feel her hard work was wrong. Now she’s hurt, and you still have no part.",
       "next": "Turn back and say, “Sorry. I know you worked hard. Can I still add something?”",
       "close": "Honest words are softer when you face the person."
      },
      "thankask": {
       "label": "Say, “You worked hard! Next time, save my half. Can I add the labels today?”",
       "impact": "You thank Aisha and say what you need. She probably didn’t mean to leave you out. Now you get a part too.",
       "next": "At lunch, add your labels. Tell your teacher who did each part.",
       "close": "You can say thanks and still ask for your part."
      }
     }
    },
    "early": {
     "text": "Aisha sits by you on the bus. She shows your class poster. “I made it all! Even your half!” You wanted to make your half.",
     "ask": "Aisha smiles at you. What do you say?",
     "talk": "Did someone ever do your part? How did you feel?",
     "choices": {
      "thanks": {
       "label": "Say, “Thanks! You can always do mine.”",
       "impact": "You did not have to work. But now you have no part. Aisha does all the work.",
       "next": "Say, “Thanks. Can I add something too?”",
       "close": "Everyone needs a part."
      },
      "snap": {
       "label": "Say, “That was mine!” and look away",
       "impact": "You feel upset. That is okay. But Aisha feels sad. She worked hard.",
       "next": "Say, “Sorry. Can I still add something?”",
       "close": "Say how you feel, but stay kind."
      },
      "thankask": {
       "label": "Say, “Thanks! Can I add some pictures?”",
       "impact": "Aisha feels thanked. You get a part too. Now it is both of yours.",
       "next": "Add your pictures. Then show your teacher.",
       "close": "Say thanks, then ask for a turn."
      }
     }
    }
   }
  },
  {
   "id": "teamwork-carwash",
   "title": "Everyone wants the sign",
   "place": "School parking lot · car wash Saturday",
   "text": "Your drama club is raising money with a car wash. Jada and Arjun both want to wave the big sign by the road, and nobody wants to scrub tires. Their voices keep getting louder. Arjun turns to you. “Tell her it’s my turn!” Your sponge drips on your shoes.",
   "ask": "Jada and Arjun are both staring at you. What do you do?",
   "alt": "Outside by a wall, one friend points angrily and another stands with arms crossed while you hold up a hand between them.",
   "talk": "When two friends argue on a team, what do you usually do? What helps calm things down?",
   "scene": {
    "bg": "brick",
    "me": [
     "firm",
     "stop"
    ],
    "them": [
     [
      "k12",
      "angry",
      "point"
     ],
     [
      "k5",
      "annoyed",
      "crossed"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "grab",
     "kind": "risky",
     "act": "grab",
     "label": "Grab the sign yourself and say, “Fine, then nobody gets it.”",
     "impact": "Ending the fight fast is tempting, and it does stop the yelling. But now both of them could be mad at you, and the sign still isn’t out by the road. The car wash may miss customers while everyone stays upset.",
     "next": "Hand it back and try, “Sorry. Let’s take turns instead. I’ll keep time.”",
     "close": "Taking it away ends the fight, but not the problem."
    },
    {
     "id": "timer",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Let’s flip a coin and switch every fifteen minutes. I’ll scrub with whoever’s waiting.”",
     "impact": "A coin and a timer are fair in a way neither of them can argue with. Offering to scrub with the one who waits makes the boring job less lonely. And the sign gets out to the road, which is the whole point.",
     "next": "Set a timer right away and call out each switch yourself, so nobody has to fight about it again.",
     "close": "A fair rule can end an argument nobody can win."
    },
    {
     "id": "walk",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “Figure it out yourselves,” and go back to washing cars",
     "impact": "Staying out of their fight makes sense, and someone has to wash the cars. But they asked you because they’re stuck, and walking off could leave them arguing for a while. Meanwhile, nobody is holding the sign.",
     "next": "Come back with one idea: “What if you switch every fifteen minutes?” Then let them decide.",
     "close": "You don’t have to pick a side to help a fight end."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your club is having a car wash to raise money. Jada and Arjun both want to wave the sign by the road. Nobody wants to scrub tires. They turn to you. Arjun says, “Tell her it’s my turn!”",
     "ask": "Jada and Arjun are both staring at you. What do you do?",
     "talk": "When two friends argue, what do you usually do? What helps?",
     "choices": {
      "grab": {
       "label": "Grab the sign and say, “Fine, then nobody gets it.”",
       "impact": "Ending the fight fast is tempting. But now they might both be mad at you. And the sign still isn’t by the road.",
       "next": "Hand it back and say, “Sorry. Let’s take turns. I’ll keep time.”",
       "close": "Taking it away doesn’t fix the problem."
      },
      "timer": {
       "label": "Say, “Let’s flip a coin and switch every fifteen minutes.”",
       "impact": "A coin and a timer are fair, so it’s hard to argue. Taking turns means both get the fun job. The sign gets out to the road.",
       "next": "Offer to scrub with whoever is waiting. Call out when it’s time to switch.",
       "close": "A fair rule can end an argument."
      },
      "walk": {
       "label": "Say, “Figure it out yourselves,” and go back to washing",
       "impact": "Staying out of it makes sense. But they asked you because they’re stuck. They might argue for a long time, and nobody holds the sign.",
       "next": "Come back with one idea: “What if you switch every fifteen minutes?”",
       "close": "You can help without picking a side."
      }
     }
    },
    "early": {
     "text": "Your club has a car wash. Jada and Arjun both want to hold the big sign. They are yelling. Arjun looks at you. “Tell her it is my turn!”",
     "ask": "What do you do?",
     "talk": "What do you do when friends fight over a turn?",
     "choices": {
      "grab": {
       "label": "Grab the sign and say, “Nobody gets it!”",
       "impact": "The yelling stops. But now they are mad at you. No one holds the sign.",
       "next": "Give it back. Say, “Let’s take turns.”",
       "close": "Grabbing does not fix it."
      },
      "timer": {
       "label": "Say, “Let’s take turns. Flip a coin!”",
       "impact": "A coin is fair. Each friend gets a turn. Nobody has to fight.",
       "next": "Ask a grown-up to tell you when to switch.",
       "close": "Taking turns is fair."
      },
      "walk": {
       "label": "Say, “I don’t care,” and walk away",
       "impact": "You don’t want to fight. That is okay. But your friends are still mad. No one holds the sign.",
       "next": "Go back. Say, “How about turns?”",
       "close": "You can help friends share."
      }
     }
    }
   }
  }
 ]
});
