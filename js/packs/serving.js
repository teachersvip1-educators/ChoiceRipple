/* ChoiceLabs — Serving others (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js serving */
CRData.pack({
 "topic": "serving",
 "scenarios": [
  {
   "id": "serving-cones",
   "title": "Cones after the whistle",
   "place": "Soccer field · after the last game",
   "verse": {
    "ref": "Galatians 6:9",
    "usfm": "GAL.6.9"
   },
   "text": "The tournament is over, and your team lost the last game. Your legs feel like wet sand. Everyone drifts toward the parking lot, but Coach Adeyemi is still on the field, picking up cones, flags and water bottles by himself. Your ride is waiting.",
   "ask": "Nobody asked you to stay. What do you do?",
   "alt": "On a sports field after a game, your coach stands by himself holding a ball while you stand nearby with your arms at your sides.",
   "talk": "When is it hardest for you to help: when you are tired, sad or busy? Who has helped you when they were worn out too?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "down",
     "down"
    ],
    "them": [
     [
      "coach",
      "neutral",
      "hold",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "car",
     "kind": "risky",
     "act": "walk",
     "label": "Head for the car because you played the whole game and you have nothing left",
     "impact": "You really are worn out, and wanting to sit down is not selfish. But Coach has been on his feet all day too, and now he is doing the last job alone. Five more minutes from you could make his work much shorter.",
     "next": "It is not too late. Jog back and say, “Coach, I’ve got the cones.” Or next game, carry one thing before you leave the field.",
     "close": "Tired people can still do one small thing."
    },
    {
     "id": "cones",
     "kind": "strong",
     "act": "help",
     "label": "Tell your ride, “Two minutes,” and jog back to stack the cones with Coach",
     "impact": "Helping when you feel fresh is easy. Helping when your legs ache says something more, and Coach will likely feel it. With two people the job takes a few minutes, and you leave a hard day having done one good thing on purpose.",
     "next": "Next time, ask a teammate to grab the flags with you. Tonight, thank God for the strength to do one more thing, then rest.",
     "close": "Doing good when you are tired still counts, maybe more."
    },
    {
     "id": "own",
     "kind": "mixed",
     "act": "ignore",
     "label": "Pick up your own bottle and trash, then leave the rest for Coach",
     "impact": "Cleaning up after yourself is a good habit, and it does make Coach’s pile a little smaller. But it stops right where your own stuff ends. Serving starts one step past that, with the cone that is not yours.",
     "next": "Add one thing that is not yours. Carry the cone stack or the ball bag to Coach’s car on your way out.",
     "close": "Your own mess is the start, not the finish."
    }
   ],
   "levels": {
    "upper": {
     "text": "The tournament is over, and your team lost. Your legs feel heavy. Everyone walks to the parking lot. But Coach Adeyemi is still on the field, picking up cones and water bottles by himself. Your ride is waiting.",
     "ask": "Nobody asked you to stay. What do you do?",
     "talk": "When is it hard for you to help? Who has helped you even when they were tired?",
     "choices": {
      "car": {
       "label": "Head for the car because you are too tired to do anything else",
       "impact": "You really are tired, and wanting to sit down is okay. But Coach has been on his feet all day too. Now he is doing the last job alone.",
       "next": "It is not too late. Jog back and say, “Coach, I’ve got the cones.”",
       "close": "Tired people can still do one small thing."
      },
      "cones": {
       "label": "Tell your ride, “Two minutes,” and go stack the cones with Coach",
       "impact": "Helping is easy when you feel great. Helping when your legs ache means even more. With two people, the job takes only a few minutes.",
       "next": "Next time, ask a teammate to grab the flags with you. Tonight, thank God for strength, then rest.",
       "close": "Doing good when you are tired still counts."
      },
      "own": {
       "label": "Pick up your own bottle and trash, then leave",
       "impact": "Cleaning up after yourself is a good habit. But it stops where your own stuff ends. Serving goes one step more, to the cone that is not yours.",
       "next": "Add one thing that is not yours. Carry the cones to Coach’s car on your way out.",
       "close": "Your own mess is the start, not the finish."
      }
     }
    },
    "early": {
     "text": "Your team lost the game. Your legs are so tired. All the kids go to the cars. Coach Adeyemi picks up the cones all alone.",
     "ask": "No one asked you to help. What do you do?",
     "talk": "When is it hard to help? Who helps you when they are tired?",
     "choices": {
      "car": {
       "label": "Go to the car because you are too tired",
       "impact": "You are very tired. That is okay. But Coach is tired too, and he works alone.",
       "next": "Run back. Say, “Coach, I can get the cones.”",
       "close": "You can help even when you are tired."
      },
      "cones": {
       "label": "Run back and stack the cones with Coach",
       "impact": "You help with tired legs. Two people work fast. Coach is not alone now.",
       "next": "Tell God thank you for strong legs. Then go rest.",
       "close": "Tired helpers are a big help."
      },
      "own": {
       "label": "Pick up your own bottle, then go",
       "impact": "You clean up your own things. That is good. But Coach still has all the cones.",
       "next": "Pick up one more thing. Carry a cone to Coach.",
       "close": "Help with one thing that is not yours."
      }
     }
    },
    "high": {
     "text": "Your team just lost the last game of the tournament, and your legs feel like wet sand. Everyone is drifting toward the parking lot, talking about where to eat. Coach Adeyemi is still out on the field, collecting cones, corner flags and ball bags by himself. Your teammate is waiting to give you a ride.",
     "ask": "Nobody asked you to stay. What do you do?",
     "talk": "When is serving hardest for you: when you are tired, disappointed or unseen? Who has shown up for you when they were running on empty?",
     "choices": {
      "car": {
       "label": "Head for the car because you played the whole game and have nothing left",
       "impact": "You really are spent, and wanting to sit down is not selfish. But Coach has been on his feet since before warm-ups, and he is finishing the day alone while the team he coached walks away. Five minutes from you would shrink the job and tell him the day mattered to someone.",
       "next": "It is not too late. Jog back and say, “Coach, I’ve got the cones.” Or decide now that you never leave a field without carrying one thing.",
       "close": "Being tired is real. So is the person still working."
      },
      "cones": {
       "label": "Tell your ride, “Give me five,” and jog back to collect the cones with Coach",
       "impact": "Serving when you feel fresh costs little. Serving on aching legs after a loss is a different thing, and Coach will likely feel the difference. Paul urged people not to give up on doing good when they are worn out. You leave a hard day having chosen one good thing on purpose.",
       "next": "Next game, pull a teammate in: “Grab the flags with me.” Tonight, thank God for the strength to do one more thing, then actually rest.",
       "close": "Doing good when you are tired still counts, maybe more."
      },
      "own": {
       "label": "Pick up your own bottle and tape scraps, then leave the rest to Coach",
       "impact": "Cleaning up after yourself is basic decency, and it does shrink Coach’s pile a little. But it stops exactly where your own stuff ends, which is responsibility more than service. Serving begins one step past that line, with the cone that was never yours to carry.",
       "next": "Add one thing that isn’t yours. Carry the cone stack or a ball bag to Coach’s car on your way to the parking lot.",
       "close": "Your own mess is the starting line, not the finish."
      }
     }
    },
    "adult": {
     "title": "After the last game",
     "place": "Rec league field · Saturday, late afternoon",
     "text": "You have been at your daughter’s tournament since seven this morning, and you worked two shifts at the snack table. Your feet ache. The other families are loading their cars. Coach Adeyemi, a volunteer like you, is out on the field alone, pulling up corner flags and stacking cones. Your daughter is tugging you toward the car.",
     "ask": "Nobody asked you to stay. What do you do?",
     "talk": "When is serving hardest for you: when you are tired, unseen or already stretched? Who has shown up for you while running on empty?",
     "choices": {
      "car": {
       "label": "Head for the car because you have already given this day more than your share",
       "impact": "You have given a lot today, and being worn out is not a character flaw. But Coach has been on his feet just as long, and he is finishing alone while the families he served drive away. Ten minutes from one other adult would shrink the job and tell him the season was not a solo effort.",
       "next": "It is not too late. Walk back and say, “I’ve got the flags.” Or decide now that your family never leaves the field without carrying one thing.",
       "close": "Being tired is real. So is the person still working."
      },
      "cones": {
       "label": "Tell your daughter, “Ten more minutes,” and walk back together to help Coach pack up",
       "impact": "Serving when you are fresh costs little. Serving on sore feet at the end of a long day is a different thing, and Coach will likely feel the difference. Paul urged people not to give up on doing good when they are worn out. Your daughter also learns what your family does when work is left.",
       "next": "Next week, recruit one more parent before the final whistle. Tonight, thank God for the strength to do one more thing, then truly rest.",
       "close": "Doing good when you are tired still counts, maybe more."
      },
      "own": {
       "label": "Gather your own chairs, cooler and trash, then leave the field to Coach",
       "impact": "Packing out what you brought is basic courtesy, and it does leave Coach a little less to do. But it stops exactly where your own things end, which is responsibility more than service. Serving begins one step past that line, with the flag that was never yours to carry.",
       "next": "Add one thing that isn’t yours. Carry the flag bundle or a ball bag to Coach’s car on your way out.",
       "close": "Your own mess is the starting line, not the finish."
      }
     }
    }
   }
  },
  {
   "id": "serving-leaves",
   "title": "The yard nobody noticed",
   "place": "Front yard · Saturday at dusk",
   "verse": {
    "ref": "Hebrews 6:10",
    "usfm": "HEB.6.10"
   },
   "text": "You spent two hours raking the whole front yard as a surprise, and your palms sting with blisters. Dad pulls in, grabs his bag, and walks straight past the clean grass while talking on his phone. The door shuts behind him. Not one word.",
   "ask": "You are alone in the yard. What do you do?",
   "alt": "In a front yard at dusk, you stand by yourself with your arms at your sides, and nobody else is in sight.",
   "talk": "When have you done something good that nobody noticed? How did it feel, and what did you do with that feeling?",
   "adult": "dad",
   "scene": {
    "bg": "dusk",
    "me": [
     "down",
     "down"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "never",
     "kind": "mixed",
     "act": "worry",
     "label": "Say nothing, put the rake away, and decide you are done with surprises",
     "impact": "Keeping quiet skips an awkward moment, and the yard is still raked. But the hurt goes inside with you, and it can turn one missed thank-you into a rule: never again. Dad doesn’t know there is anything to notice, so he can’t fix it.",
     "next": "Let the feeling be honest without letting it decide. Tell God, “That stung.” Then ask yourself who the raking was really for.",
     "close": "One missed thank-you doesn’t undo the good you did."
    },
    {
     "id": "slam",
     "kind": "risky",
     "act": "yell",
     "to": "adult",
     "label": "March inside and say, “I raked the entire yard and you didn’t even look!”",
     "impact": "Wanting to be seen after hard work is normal, and the sting is real. But a surprise that arrives as an accusation stops feeling like a gift. Dad may feel ambushed in the middle of his call, and now the yard is about an argument.",
     "next": "Wait until he is off the phone and try again: “Dad, come see the yard. I wanted to surprise you.” That is sharing, not scolding.",
     "close": "A gift thrown at someone stops feeling like one."
    },
    {
     "id": "quiet",
     "kind": "strong",
     "act": "pray",
     "label": "Take a breath, tell God, “This one was for you and for Dad,” and put the rake away glad",
     "impact": "The yard is just as raked whether anyone claps or not. Handing the work to God lets it stay a gift, and the Bible says God does not forget the love people show by helping others. Dad will likely see it in the morning light.",
     "next": "It is fine to show Dad later, as sharing: “Come see the yard.” The test is whether you would still be glad if he never said a word.",
     "close": "God sees the work nobody else notices."
    }
   ],
   "levels": {
    "upper": {
     "text": "You raked the whole front yard as a surprise. It took two hours, and your hands sting. Dad pulls in and walks right past the clean grass, talking on his phone. The door shuts. He did not say one word.",
     "ask": "You are alone in the yard. What do you do?",
     "talk": "When did you do something good that nobody noticed? How did that feel?",
     "choices": {
      "never": {
       "label": "Say nothing, put the rake away, and decide to stop doing surprises",
       "impact": "Staying quiet skips an awkward moment. But the hurt goes inside with you. It can turn one missed thank-you into “never again.”",
       "next": "Tell God, “That stung.” Then ask yourself who you raked the yard for.",
       "close": "One missed thank-you does not undo the good you did."
      },
      "slam": {
       "label": "March inside and say, “I raked the whole yard and you didn’t even look!”",
       "impact": "Wanting Dad to see your hard work is normal. But a surprise that comes with yelling stops feeling like a gift. Dad may feel bad and confused in the middle of his call.",
       "next": "Wait until he is off the phone. Then say, “Dad, come see the yard. I wanted to surprise you.”",
       "close": "A gift thrown at someone stops feeling like a gift."
      },
      "quiet": {
       "label": "Take a breath and tell God, “This one was for you and for Dad”",
       "impact": "The yard is just as clean with or without a thank-you. Giving the work to God lets it stay a gift. The Bible says God does not forget the love you show.",
       "next": "You can still show Dad later: “Come see the yard.” Just share it. Don’t fish for a thank-you.",
       "close": "God sees the work nobody else notices."
      }
     }
    },
    "early": {
     "text": "You rake all the leaves in the yard. It is a surprise for Dad. Your hands hurt. Dad comes home on his phone. He walks right by and goes in.",
     "ask": "Dad did not see. What do you do?",
     "talk": "When did you help and no one saw? How did you feel?",
     "choices": {
      "never": {
       "label": "Say nothing and stop doing surprises",
       "impact": "You feel sad. That is okay. But Dad does not know you feel sad.",
       "next": "Tell God, “That made me sad.” God hears you.",
       "close": "Your good work is still good."
      },
      "slam": {
       "label": "Run in and yell, “You didn’t even look!”",
       "impact": "You want Dad to see your work. But yelling does not feel like a gift. Dad may feel bad.",
       "next": "Wait for Dad to hang up. Say, “Come see the yard!”",
       "close": "A gift is better with kind words."
      },
      "quiet": {
       "label": "Tell God, “I did this for you and Dad”",
       "impact": "The yard is clean. God saw every leaf. You can feel glad inside.",
       "next": "Show Dad later. Say, “Come see my surprise!”",
       "close": "God sees you when you help."
      }
     }
    },
    "high": {
     "text": "You gave up your Saturday afternoon to mow, edge and rake the whole yard as a surprise, and your palms are blistered. Dad pulls in, grabs his laptop bag, and walks straight past it all while finishing a work call. The front door shuts behind him. Not a word, not even a glance.",
     "ask": "You are alone in the yard. What do you do?",
     "talk": "When has something you did well gone completely unnoticed? What did your reaction show about who you were doing it for?",
     "choices": {
      "never": {
       "label": "Say nothing, put the tools away, and decide you’re done with surprises",
       "impact": "Staying quiet avoids an awkward scene, and the yard is still done. But the hurt goes inside with you, where it can harden one missed thank-you into a policy: never again. Dad has no idea there is anything to notice, so he has no chance to make it right.",
       "next": "Let the feeling be honest without letting it make the rules. Tell God, “That stung.” Then ask who the afternoon was really for.",
       "close": "One missed thank-you doesn’t undo the good you did."
      },
      "slam": {
       "label": "Walk in and say, “I did the entire yard and you didn’t even look up”",
       "impact": "Wanting to be seen after real work is normal, and the sting is fair. But a surprise delivered as an accusation stops being a gift and becomes a bill. Dad may feel ambushed mid-call, and the conversation turns into who owes whom instead of what you did for him.",
       "next": "Wait until he is off the call and try again: “Dad, come see the yard. I wanted to surprise you.” That is sharing, not sending a bill.",
       "close": "A gift thrown at someone stops feeling like one."
      },
      "quiet": {
       "label": "Take a breath, tell God, “This was for you and for Dad,” and put the tools away glad",
       "impact": "The yard is exactly as finished whether anyone applauds or not. Handing the work to God lets it stay a gift, and Scripture says God does not overlook the love people show by serving others. Dad will likely see it in daylight. Your peace does not have to wait for that.",
       "next": "It’s fine to show him later, as sharing: “Come see the yard.” The honest test is whether you would still be glad if he never mentioned it.",
       "close": "God sees the work nobody else notices."
      }
     }
    },
    "adult": {
     "place": "Dad’s front yard · Saturday at dusk",
     "text": "You gave up your Saturday to rake Dad’s whole yard and clear his gutters, because his knee won’t let him anymore. Your palms are blistered. He comes back from the pharmacy, on the phone with your brother, and walks straight past it all. The front door shuts behind him. Not a word, not even a glance.",
     "ask": "You are alone in the yard. What do you do?",
     "talk": "Where is your work going unnoticed right now? What does your reaction show about who you are doing it for?",
     "choices": {
      "never": {
       "label": "Say nothing, load the rake in the car, and decide he can hire someone next time",
       "impact": "Staying quiet avoids a scene, and the yard is still done. But the hurt rides home with you, where it can harden one missed thank-you into a policy. Dad has no idea there is anything to notice, so he has no chance to make it right, and next fall you both lose.",
       "next": "Let the feeling be honest without letting it make the rules. Tell God, “That stung.” Then ask who the Saturday was really for.",
       "close": "One missed thank-you doesn’t undo the good you did."
      },
      "slam": {
       "label": "Walk in and say, “I spent all day on your yard and you didn’t even look”",
       "impact": "Wanting to be seen after real work is human, and the sting is fair. But a gift delivered as an accusation becomes a bill. Dad may feel ambushed, or ashamed that he needs the help at all, and the evening turns into who owes whom instead of what you did for him.",
       "next": "Wait until he is off the phone and try again: “Dad, come see the yard before it gets dark.” That is sharing, not sending a bill.",
       "close": "A gift thrown at someone stops feeling like one."
      },
      "quiet": {
       "label": "Take a breath, tell God, “This was for you and for Dad,” and finish up glad",
       "impact": "The yard is exactly as finished whether anyone applauds or not. Handing the work to God lets it stay a gift, and Scripture says God does not overlook the love people show by serving others. Dad will likely see it in the morning. Your peace about it does not have to wait until then.",
       "next": "It’s fine to show him, as sharing: “Come see the yard.” The honest test is whether you would still be glad if he never mentioned it.",
       "close": "God sees the work nobody else notices."
      }
     }
    }
   }
  },
  {
   "id": "serving-signup",
   "title": "The last line on the sheet",
   "place": "Church lobby · workday morning",
   "verse": {
    "ref": "John 13:14–15",
    "usfm": "JHN.13.14-15"
   },
   "text": "It is church workday, and the sign-up sheet is almost full. Painting and planting are taken. Your friend Imani waves her paintbrush at you. The only empty line says “Scrub the bathrooms,” and Mrs. Castillo is holding out the pen. Your nose wrinkles.",
   "ask": "One line is left. What do you do?",
   "alt": "In a church, a leader smiles and holds out a paper to you while a friend waves happily nearby and you rub the back of your neck.",
   "talk": "What job at home or church does nobody want? What would change if you did it the way Jesus washed his friends’ feet?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "leader",
      "smile",
      "offer",
      "paper"
     ],
     [
      "k7",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "scrub",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Sign the last line and ask Mrs. Castillo, “Can you show me how to do it right?”",
     "impact": "Somebody has to clean the bathrooms, and everyone on Sunday will be glad it was done. Jesus washed his friends’ dusty feet, the lowest job in the house, and told them to serve the same way. Asking how to do it well turns the job into care.",
     "next": "Ask Imani to help when her painting is done. When you finish, look at your work the way a guest would see it.",
     "close": "No job is too low when it is done with love."
    },
    {
     "id": "paint",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Say, “I’ll just help Imani paint,” and squeeze in where the fun is",
     "impact": "Wanting to work beside a friend makes sense, and painting is still helping. But the painting crew is already full, and the bathrooms stay dirty. Mrs. Castillo might end up doing them alone after everyone leaves.",
     "next": "Go back to the sheet and say, “I’ll take the bathrooms after all.” Then ask Imani to join you while the paint is drying.",
     "close": "Serving is about what’s needed, not only what’s fun."
    },
    {
     "id": "fast",
     "kind": "mixed",
     "act": "write",
     "label": "Sign up, give the sinks a quick wipe, and hurry over to the painting",
     "impact": "You took the job nobody wanted, and that is worth something. But a rushed wipe leaves the hard parts for someone else to find on Sunday. A half-done job often costs more than it saves, because someone has to do it twice.",
     "next": "Go back with the brush and finish one thing fully: the sinks, the mirror or the floor. Then ask Mrs. Castillo to take a look.",
     "close": "A job done halfway still needs doing."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is workday at church, and the sign-up sheet is almost full. Painting and planting are taken. Your friend Imani waves her paintbrush at you. The only empty line says “Scrub the bathrooms.” Mrs. Castillo holds out the pen.",
     "ask": "One line is left. What do you do?",
     "talk": "What job at home or church does nobody want? How could you do it with love?",
     "choices": {
      "scrub": {
       "label": "Sign the last line and ask, “Can you show me how to do it right?”",
       "impact": "Somebody has to clean the bathrooms. Jesus washed his friends’ dusty feet, a job nobody wanted. He told them to serve each other the same way.",
       "next": "Ask Imani to help when her painting is done. Then look at your work the way a guest would.",
       "close": "No job is too low when you do it with love."
      },
      "paint": {
       "label": "Say, “I’ll just help Imani paint,” and go where the fun is",
       "impact": "Wanting to work with a friend makes sense. But the painting crew is already full, and the bathrooms stay dirty. Mrs. Castillo may have to clean them alone later.",
       "next": "Go back and say, “I’ll take the bathrooms.” Ask Imani to join you while the paint is drying.",
       "close": "Serving is about what is needed, not just what is fun."
      },
      "fast": {
       "label": "Sign up, wipe the sinks fast, and hurry over to the painting",
       "impact": "You took the job nobody wanted, and that is good. But a fast wipe leaves the hard parts for someone else. Then the job has to be done twice.",
       "next": "Go back and finish one thing all the way, like the sinks. Then ask Mrs. Castillo to take a look.",
       "close": "A job done halfway still needs doing."
      }
     }
    },
    "early": {
     "title": "The last job",
     "place": "Church · clean-up day",
     "text": "It is clean-up day at church. The fun jobs are all taken. Your friend Imani gets to paint. One job is left. It is picking up trash. Mrs. Castillo holds out the list.",
     "ask": "One job is left. What do you do?",
     "talk": "What job does no one want? Who does it at your home?",
     "choices": {
      "scrub": {
       "label": "Take the job and ask, “Can you show me how?”",
       "impact": "Trash is not a fun job. But it has to be done. Jesus did jobs that no one wanted.",
       "next": "Ask Imani to help you when she is done.",
       "close": "Small jobs matter to God."
      },
      "paint": {
       "label": "Say, “I’ll help Imani paint,” and go",
       "impact": "You want to be with your friend. But the trash is still there. Now someone else must pick it up.",
       "next": "Go back. Say, “I will do the trash job.”",
       "close": "Helping means doing what is needed."
      },
      "fast": {
       "label": "Pick up a little trash, then go paint",
       "impact": "You took the last job. That is good. But lots of trash is still there.",
       "next": "Go back and fill the bag all the way.",
       "close": "Finish the job you start."
      }
     }
    },
    "high": {
     "text": "It’s your church’s fall workday, and the sign-up board is nearly full. Painting, planting and the build crew are taken, mostly by friends. Imani waves a paint roller at you from across the lobby. The one empty line reads “Deep-clean the bathrooms,” and Mrs. Castillo is holding out the marker.",
     "ask": "One line is left. What do you do?",
     "talk": "Which jobs at home, school or church does everyone quietly avoid? What would it look like to take one the way Jesus took the towel?",
     "choices": {
      "scrub": {
       "label": "Sign the last line and ask Mrs. Castillo, “Can you show me how you want it done?”",
       "impact": "Somebody has to clean the bathrooms, and everyone who walks in on Sunday benefits without ever knowing who did it. Jesus took the lowest job in the house, washing dusty feet, and told his friends to serve the same way. Asking how to do it well turns a chore into care.",
       "next": "Invite Imani over when her wall is drying. Before you call it done, walk through once the way a first-time visitor would see it.",
       "close": "No job is beneath you when it is done with love."
      },
      "paint": {
       "label": "Say, “I’ll just jump in with Imani’s crew,” and head for the paint trays",
       "impact": "Wanting to work next to your friends makes sense, and painting is still helping. But that crew is full, so you add little there while the bathrooms stay undone. The likely result is Mrs. Castillo scrubbing alone after the pizza is gone and everyone has left.",
       "next": "Go back to the board: “I’ll take the bathrooms after all.” Then ask Imani to join you while the first coat dries.",
       "close": "Serving follows the need, not just the fun."
      },
      "fast": {
       "label": "Sign up, give the sinks a quick wipe, and slide over to the painting crew",
       "impact": "You took the job nobody wanted, and that deserves credit. But a token wipe leaves the hard parts for whoever finds them Sunday morning, and your name is on the line that says it was handled. Half-doing it can cost more than skipping it, because someone has to redo it.",
       "next": "Go back and finish one thing completely: the sinks, the mirrors or the floor. Then ask Mrs. Castillo to check it with you.",
       "close": "A job done halfway still needs doing."
      }
     }
    },
    "adult": {
     "text": "It’s your church’s fall workday, and the sign-up board is nearly full. The landscaping and painting crews are taken, mostly by people you would love to catch up with. Your friend Imani waves a paint roller at you from across the lobby. The one empty line reads “Deep-clean the bathrooms,” and Mrs. Castillo is holding out the marker.",
     "ask": "One line is left. What do you do?",
     "talk": "Which jobs at home, work or church does everyone quietly step around? What would it look like to take one the way Jesus took the towel?",
     "choices": {
      "scrub": {
       "label": "Sign the last line and ask Mrs. Castillo, “Where do you keep the supplies?”",
       "impact": "Somebody has to clean the bathrooms, and everyone who walks in on Sunday benefits without ever knowing who did it. Jesus took the lowest job in the house, washing dusty feet, and told his friends to do the same for each other. Doing it thoroughly turns a chore into an act of care.",
       "next": "Invite Imani over when her wall is drying. Before you call it done, walk through once the way a first-time visitor would see it.",
       "close": "No job is beneath you when it is done with love."
      },
      "paint": {
       "label": "Say, “I’ll just jump in with Imani’s crew,” and head for the paint trays",
       "impact": "Wanting to work beside friends makes sense, and painting is still helping. But that crew is full, so you add little there while the bathrooms stay undone. The likely result is Mrs. Castillo scrubbing alone after the coffee is gone and everyone has driven home.",
       "next": "Go back to the board: “I’ll take the bathrooms after all.” Then ask Imani to join you while the first coat dries.",
       "close": "Serving follows the need, not just the company."
      },
      "fast": {
       "label": "Sign up, give the sinks a quick wipe, and drift over to the painting crew",
       "impact": "You took the job nobody wanted, and that deserves credit. But a token wipe leaves the hard parts for whoever finds them Sunday morning, and your name is on the line that says it was handled. Half-doing it can cost more than declining it, because someone has to redo it.",
       "next": "Go back and finish one thing completely: the sinks, the mirrors or the floor. Then ask Mrs. Castillo what else she would want done.",
       "close": "A job done halfway still needs doing."
      }
     }
    }
   }
  },
  {
   "id": "serving-buddy",
   "title": "The grumpy reading buddy",
   "place": "School library · buddy time",
   "verse": {
    "ref": "Colossians 3:12",
    "usfm": "COL.3.12"
   },
   "text": "Every Thursday your class reads with the first graders, and your buddy is Oskar. Today he shoves the book away. “You read it wrong. I want a different helper,” he says, loud enough for the next table to hear. Your cheeks burn.",
   "ask": "Oskar folds his arms. What do you do?",
   "alt": "In a library, a younger child sits behind a table with his arms crossed and an annoyed face while you hold a book.",
   "talk": "Who is hard for you to help? What makes it easier to stay kind when someone is grumpy with you?",
   "adult": "teacher",
   "scene": {
    "bg": "library",
    "me": [
     "stung",
     "hold",
     "book"
    ],
    "them": [
     [
      "k4",
      "annoyed",
      "crossed"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "flat",
     "kind": "mixed",
     "act": "read",
     "label": "Keep reading in a flat voice and get through the pages without looking at him",
     "impact": "You stayed in your seat, and that took self-control. But reading at someone is not the same as reading with him. Oskar can tell you have checked out, and a little kid having a rough day usually gets grumpier when he feels ignored.",
     "next": "Try one warm thing: let him pick the next book, or ask, “Do you want to read the animal parts?” Small choices help a grumpy kid.",
     "close": "Showing up is good. Showing up kindly is better."
    },
    {
     "id": "pick",
     "kind": "strong",
     "act": "calm",
     "label": "Take a breath and say, “Rough day? You pick the book, and I’ll do the silly voices”",
     "impact": "A six-year-old who snaps is usually tired, hungry or upset about something else, and it is rarely about you. Staying gentle gives him a way to start over. The Bible talks about putting on patience and kindness like clothes.",
     "next": "If he stays grumpy, that is okay. Keep your voice kind, finish the time, and quietly tell your teacher that Oskar seemed off today.",
     "close": "Kindness doesn’t depend on a thank-you."
    },
    {
     "id": "fine",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Fine, find another helper then,” and move to a different table",
     "impact": "Those words stung, and nobody likes being told off by a first grader in front of people. But walking off leaves Oskar alone with his bad day and no buddy. He may decide that being grumpy makes people leave.",
     "next": "Go back and say, “I’m sorry I left. Want to start over? You choose the book.” Starting over is allowed, for both of you.",
     "close": "People who are hard to help still need help."
    }
   ],
   "levels": {
    "upper": {
     "text": "Every Thursday your class reads with the first graders. Your buddy is Oskar. Today he shoves the book away. “You read it wrong! I want a different helper,” he says loudly. Kids at the next table look over. Your cheeks burn.",
     "ask": "Oskar folds his arms. What do you do?",
     "talk": "Who is hard for you to help? What helps you stay kind when someone is grumpy?",
     "choices": {
      "flat": {
       "label": "Keep reading in a flat voice and do not look at him",
       "impact": "You stayed in your seat, and that took self-control. But Oskar can tell you stopped caring. A little kid often gets grumpier when he feels ignored.",
       "next": "Try one warm thing. Let him pick the next book, or ask, “Want to read the animal parts?”",
       "close": "Showing up is good. Showing up kindly is better."
      },
      "pick": {
       "label": "Take a breath and say, “Rough day? You pick the book, and I’ll do silly voices”",
       "impact": "A little kid who snaps is often tired, hungry or upset about something else. Staying gentle gives him a way to start over. The Bible says to put on patience and kindness like clothes.",
       "next": "If he stays grumpy, that is okay. Keep your voice kind, and tell your teacher Oskar seemed upset today.",
       "close": "Kindness does not need a thank-you."
      },
      "fine": {
       "label": "Say, “Fine, find another helper,” and move to a different table",
       "impact": "His words stung, and that is no fun in front of other kids. But walking off leaves Oskar alone with his bad day. He may think that being grumpy makes people leave.",
       "next": "Go back and say, “Sorry I left. Want to start over? You choose the book.”",
       "close": "People who are hard to help still need help."
      }
     }
    },
    "early": {
     "text": "Your class reads to the little kids today. Your buddy is Oskar. He pushes the book away. “I don’t want you!” he says. Your face feels hot.",
     "ask": "Oskar is grumpy. What do you do?",
     "talk": "Who is hard to help? What helps you stay kind?",
     "choices": {
      "flat": {
       "label": "Read fast and do not look at him",
       "impact": "You stay with Oskar. That is good. But he can tell you are mad.",
       "next": "Ask, “Do you want to pick the book?”",
       "close": "Kind helpers look and smile."
      },
      "pick": {
       "label": "Say, “You pick the book. I’ll do funny voices”",
       "impact": "Oskar is having a hard day. You stay kind. Now he can try again.",
       "next": "If he is still grumpy, stay kind. Tell your teacher.",
       "close": "You can be kind to a grumpy friend."
      },
      "fine": {
       "label": "Say, “Fine!” and go to a new table",
       "impact": "His words hurt you. But now Oskar is all alone. He still needs a buddy.",
       "next": "Go back. Say, “Sorry I left. Let’s try again.”",
       "close": "Grumpy kids need help too."
      }
     }
    },
    "high": {
     "title": "He wants the other tutor",
     "place": "Public library · after-school reading club",
     "text": "You volunteer at the library’s after-school reading club, and your assigned kid is Oskar, a second grader. Today he shoves the book across the table. “You do it wrong. I want the other tutor,” he announces, loud enough that two parents look up. Your face goes hot. You gave up a free afternoon for this.",
     "ask": "Oskar folds his arms. What do you do?",
     "talk": "Who is hardest for you to serve, and why? What helps you stay kind when the person you are helping gives nothing back?",
     "choices": {
      "flat": {
       "label": "Keep going in a flat voice and get through the pages without really engaging him",
       "impact": "You stayed at the table, and that took restraint. But reading at a kid is not the same as reading with him, and Oskar can tell you have checked out. A seven-year-old having a rough day usually gets pricklier when he senses he is being endured.",
       "next": "Try one warm move: let him choose the next book, or ask, “Want to read the dragon’s lines?” A small choice gives a grumpy kid somewhere to go.",
       "close": "Showing up is good. Showing up warmly is better."
      },
      "pick": {
       "label": "Take a breath and say, “Rough day? You pick the book, and I’ll do the ridiculous voices”",
       "impact": "A kid who snaps is usually tired, hungry or embarrassed about something that has nothing to do with you. Staying gentle gives him a way back without losing face. Paul describes putting on patience and kindness like clothing, so you can choose them before you feel them.",
       "next": "If he stays prickly, let that be okay. Keep your tone kind, finish the session, and mention to the coordinator that Oskar seemed off today.",
       "close": "Kindness doesn’t depend on a thank-you."
      },
      "fine": {
       "label": "Say, “Fine, I’ll get you someone else,” and go sit at another table",
       "impact": "That stung, and being dismissed by a seven-year-old in front of parents is no fun. But walking off leaves Oskar alone with his bad day, and it teaches him that being difficult makes people leave. The hardest kids to help often most need someone to stay.",
       "next": "Go back and say, “Sorry I walked off. Want to start over? You choose the book.” Starting over is allowed, for both of you.",
       "close": "People who are hard to serve still need serving."
      }
     }
    },
    "adult": {
     "title": "He wants someone else",
     "place": "School library · Thursday lunch hour",
     "text": "You give up your Thursday lunch hour to read with Oskar, a second grader, through a school mentoring program. Today he shoves the book across the table. “You do it wrong. I want the other grown-up,” he announces, loud enough that the librarian looks up. Your face goes hot. You moved two meetings to be here.",
     "ask": "Oskar folds his arms. What do you do?",
     "talk": "Who is hardest for you to serve right now, and why? What helps you stay gentle when the person you are helping gives nothing back?",
     "choices": {
      "flat": {
       "label": "Keep going in a flat voice and get through the pages while watching the clock",
       "impact": "You stayed at the table, and that took restraint. But reading at a child is not the same as reading with him, and Oskar can tell you have checked out. A seven-year-old having a rough day usually gets pricklier when he senses he is being endured, so the hour gets longer for you both.",
       "next": "Try one warm move: let him choose the next book, or ask, “Want to read the dragon’s lines?” A small choice gives a grumpy child somewhere to go.",
       "close": "Showing up is good. Showing up warmly is better."
      },
      "pick": {
       "label": "Take a breath and say, “Rough day? You pick the book, and I’ll do the ridiculous voices”",
       "impact": "A child who snaps is usually tired, hungry or embarrassed about something that has nothing to do with you. Staying gentle gives him a way back without losing face. Paul describes putting on patience and kindness like clothing, so you can choose them before you feel them.",
       "next": "If he stays prickly, let that be okay. Keep your tone kind, finish the session, and mention to his teacher that Oskar seemed off today.",
       "close": "Kindness doesn’t depend on a thank-you."
      },
      "fine": {
       "label": "Say, “All right, I’ll see if someone else is free,” and pack up early",
       "impact": "That stung, and being dismissed by a seven-year-old after rearranging your day is no fun. But leaving early tells Oskar that being difficult makes adults go away. Mentoring works mostly through the plain fact of coming back, and the hardest children to help often most need someone to stay.",
       "next": "Sit back down and say, “I’m not going anywhere. Want to start over? You choose the book.” Then come back next Thursday.",
       "close": "People who are hard to serve still need serving."
      }
     }
    }
   }
  },
  {
   "id": "serving-signs",
   "title": "A few signs you know",
   "place": "Church lobby · before the service",
   "verse": {
    "ref": "Romans 12:6–8",
    "usfm": "ROM.12.6-8"
   },
   "text": "A new girl is at the welcome desk, signing a question. Her name tag says Noor. Mr. Halloran doesn’t know sign language, and her parents are still parking the car. You know a few signs from your cousin, but only the basics. Your hands feel clumsy.",
   "ask": "Noor looks around the lobby. What do you do?",
   "alt": "In a church, a man shrugs with a confused look and a girl stands beside him looking worried while you hold your arms close.",
   "talk": "What is something you can do that could help someone else? What keeps you from offering it?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "nervous",
     "hug"
    ],
    "them": [
     [
      "leader",
      "confused",
      "shrug"
     ],
     [
      "k6",
      "worried",
      "down"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "shoes",
     "kind": "risky",
     "act": "hide",
     "label": "Look at your shoes and hope someone who signs better comes along",
     "impact": "Being afraid of getting it wrong is normal, especially in front of people. But nobody else in the lobby knows any signs, so the wait could be long. Noor is left standing in a new place with no way to ask her question.",
     "next": "Walk over and sign “hi” and your name. If you get stuck, smile and spell the word out. Trying counts for more than you think.",
     "close": "A small gift helps more than a hidden one."
    },
    {
     "id": "pass",
     "kind": "mixed",
     "act": "tell",
     "label": "Whisper to Mr. Halloran what Noor is asking, then slip away to your seat",
     "impact": "You solved the puzzle, and Mr. Halloran can point Noor to the right room now. That is real help. But she still hasn’t met anyone who can talk with her, and the one person who could has gone to sit down.",
     "next": "Go back and sign “hi” and your name. Offer to walk her to the kids’ room, even if most of the walk is smiles and pointing.",
     "close": "Help is good. Help with a hello is better."
    },
    {
     "id": "sign",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Walk over, sign “Hi, my name is,” and let her know you only know a little",
     "impact": "You don’t need to be an expert to make someone feel welcome. Your few signs may be the first ones Noor has seen in this new place. The Bible says God gives people different gifts to use for each other, even small ones.",
     "next": "Ask Noor to teach you one new sign today. Later, ask your cousin or a grown-up how you could learn more.",
     "close": "God can use the little you know."
    }
   ],
   "levels": {
    "upper": {
     "text": "A new girl is at the welcome desk at church. Her name tag says Noor. She signs a question, but Mr. Halloran does not know sign language. You know a few signs from your cousin, but only a little. Your hands feel clumsy.",
     "ask": "Noor looks around the lobby. What do you do?",
     "talk": "What can you do that could help someone else? What makes it hard to offer it?",
     "choices": {
      "shoes": {
       "label": "Look at your shoes and hope someone who signs better comes",
       "impact": "Being afraid to get it wrong is normal. But nobody else here knows any signs. Noor is left in a new place with no way to ask her question.",
       "next": "Walk over and sign “hi” and your name. If you get stuck, smile and spell the word out.",
       "close": "A small gift helps more than a hidden one."
      },
      "pass": {
       "label": "Tell Mr. Halloran what Noor is asking, then go to your seat",
       "impact": "You solved the puzzle, and that is real help. But Noor still has not met anyone who can talk with her. The one person who could has gone to sit down.",
       "next": "Go back and sign “hi” and your name. Offer to walk her to the kids’ room.",
       "close": "Help is good. Help with a hello is better."
      },
      "sign": {
       "label": "Walk over, sign “Hi, my name is,” and show her you know a little",
       "impact": "You do not have to be perfect to make someone feel welcome. Your few signs may be the first ones Noor has seen here. The Bible says God gives people gifts to use for each other.",
       "next": "Ask Noor to teach you one new sign today. Later, ask your cousin to teach you more.",
       "close": "God can use the little you know."
      }
     }
    },
    "early": {
     "text": "A new girl is at church. Her name is Noor. She is deaf and talks with her hands. Mr. Halloran does not know what she is asking. You know a few signs.",
     "ask": "Noor looks around. What do you do?",
     "talk": "What are you good at? How can it help someone?",
     "choices": {
      "shoes": {
       "label": "Look down and wait for someone else",
       "impact": "You feel shy. That is okay. But no one else knows signs, so Noor waits.",
       "next": "Go to Noor. Sign “hi” and smile.",
       "close": "A little help is still help."
      },
      "pass": {
       "label": "Tell Mr. Halloran what she asks, then go sit",
       "impact": "You help Mr. Halloran know. That is good. But Noor still has no one to talk with.",
       "next": "Go back. Sign “hi” and your name.",
       "close": "Say hello when you help."
      },
      "sign": {
       "label": "Go to Noor and sign, “Hi”",
       "impact": "You only know a few signs. But now Noor has someone to talk with. She is not alone.",
       "next": "Ask Noor to show you one new sign.",
       "close": "God can use what you know."
      }
     }
    },
    "high": {
     "place": "Church lobby · before youth group",
     "text": "A new girl is at the welcome desk before youth group, signing a question that Mr. Halloran clearly can’t follow. Her name tag says Noor. He shrugs and smiles, stuck. You took a year of sign language as an elective, and you remember maybe a third of it. Your hands feel clumsy just thinking about it.",
     "ask": "Noor looks around the lobby. What do you do?",
     "talk": "What ability do you have that you tend to write off as too small to offer? Whose small skill has made a real difference for you?",
     "choices": {
      "shoes": {
       "label": "Check your phone and hope someone who signs better turns up",
       "impact": "Being afraid of looking foolish is normal, especially with a half-remembered language. But nobody else in the lobby has even your one year, so the wait could be long. Noor is left standing in a new place with no way to ask her question, and what you learned stays unused.",
       "next": "Walk over and sign “hi” and your name. If you get stuck, fingerspell or type on your phone. An imperfect attempt lands better than you expect.",
       "close": "A small gift offered beats a polished one held back."
      },
      "pass": {
       "label": "Quietly tell Mr. Halloran what Noor is asking, then head for your seat",
       "impact": "You solved the immediate problem, and Mr. Halloran can point her to the right room. That is real help. But Noor still hasn’t met a single person who can talk with her, and the one who could has just walked away from the chance.",
       "next": "Go back and introduce yourself in sign. Offer to walk her to the youth room, even if half the conversation ends up typed.",
       "close": "Help is good. Help with a hello is better."
      },
      "sign": {
       "label": "Walk over, sign “Hi, my name is,” and admit you only know a little",
       "impact": "You don’t have to be fluent to make someone feel welcome. Your rusty signs may be the first Noor has seen in this building, and that can change how this place feels. Paul says gifts differ and are given to be used for others. He never says they have to be impressive.",
       "next": "Ask Noor to correct you and teach you one new sign tonight. Then think about brushing up, since you now have a reason to.",
       "close": "God can use the little you know."
      }
     }
    },
    "adult": {
     "text": "A visitor is at the welcome desk before the service, signing a question that Mr. Halloran clearly can’t follow. Her name tag says Noor. He shrugs and smiles, stuck. You took two semesters of sign language in college, years ago, and you remember maybe a third of it. Your hands feel clumsy just thinking about trying in front of people.",
     "ask": "Noor looks around the lobby. What do you do?",
     "talk": "What ability do you have that you tend to write off as too small or too rusty to offer? Whose modest skill has made a real difference for you?",
     "choices": {
      "shoes": {
       "label": "Study the bulletin and hope someone who signs better turns up",
       "impact": "Being afraid of looking foolish is normal, especially with a half-remembered language. But nobody else in the lobby has even your two rusty semesters, so the wait could be long. Noor is left standing in a new place with no way to ask her question, and what you learned stays unused.",
       "next": "Walk over and sign “hi” and your name. If you get stuck, fingerspell or type on your phone. An imperfect attempt lands better than you expect.",
       "close": "A small gift offered beats a polished one held back."
      },
      "pass": {
       "label": "Quietly tell Mr. Halloran what Noor is asking, then head for your seat",
       "impact": "You solved the immediate problem, and Mr. Halloran can point her in the right direction. That is real help. But Noor still hasn’t met a single person who can talk with her, and the one who could has just walked away from the chance.",
       "next": "Go back and introduce yourself in sign. Offer to sit with her, even if half the conversation ends up typed on a phone.",
       "close": "Help is good. Help with a hello is better."
      },
      "sign": {
       "label": "Walk over, sign “Hi, my name is,” and admit you only know a little",
       "impact": "You don’t have to be fluent to make someone feel welcome. Your rusty signs may be the first Noor has seen in this building, and that can change what kind of place it feels like. Paul says gifts differ and are given to be used for others. He never says they have to be impressive.",
       "next": "Ask Noor to correct you and teach you one new sign today. Then ask what would make Sunday mornings easier for her to follow.",
       "close": "God can use the little you know."
      }
     }
    }
   }
  },
  {
   "id": "serving-dishes",
   "title": "Everyone else is playing",
   "place": "Kitchen · after Sunday dinner",
   "verse": {
    "ref": "Luke 10:38–42",
    "usfm": "LUK.10.38-42"
   },
   "text": "The family came for Sunday dinner, and the sink is piled high. You have been drying plates with Mom for twenty minutes. Through the doorway you can see your cousin Leilani on the couch, laughing over a board game. You set a plate down harder than you meant to.",
   "ask": "Mom glances over at you. What do you do?",
   "alt": "In a kitchen at home, your mom looks at you with a caring face while your cousin laughs nearby and you stand with your arms crossed.",
   "talk": "When have you helped while feeling grumpy that others weren’t helping? What do you wish you had said?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "mom",
      "caring",
      "half"
     ],
     [
      "k10",
      "laugh",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "say",
     "kind": "strong",
     "act": "honest",
     "to": 0,
     "label": "Tell Mom, “I’m getting grumpy doing this alone. Can I ask Leilani to dry with me?”",
     "impact": "Saying it keeps the grumpiness from leaking out through the plates. Mom finds out how you feel, and Leilani gets a chance to help instead of being silently blamed. Martha once told Jesus the same kind of thing, and he answered her gently.",
     "next": "Ask Leilani in a friendly way: “Come dry with me, then I’ll join the next round.” If Mom says to take a break, take it without guilt.",
     "close": "Honest words serve better than loud dishes."
    },
    {
     "id": "clatter",
     "kind": "mixed",
     "act": "silent",
     "to": 0,
     "label": "Keep drying, but sigh loudly and clatter the plates so somebody notices",
     "impact": "You are still helping, and the dishes are getting done. But sighs and clatter are a message nobody can answer, so the feeling just grows. Mom may sense you are upset without knowing why, and the gift of helping starts to feel like a grudge.",
     "next": "Trade the sigh for a sentence: “Mom, I’m feeling left out in here. Can someone take a turn?”",
     "close": "Help with a grudge inside is heavy to carry."
    },
    {
     "id": "quit",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Drop the towel and say, “If Leilani isn’t helping, neither am I”",
     "impact": "It does feel unfair, and wanting to be in on the fun makes sense. But quitting leaves Mom alone with the whole sink, and she is not the one you are upset with. The unfairness doesn’t get fixed. It just lands on someone else.",
     "next": "Go back and say, “Sorry, Mom. I got mad that I was the only one. Can we get more helpers?” Then pick the towel back up.",
     "close": "Unfair feels bad. Passing it on doesn’t fix it."
    }
   ],
   "levels": {
    "upper": {
     "text": "The whole family came for Sunday dinner, and the sink is piled high. You have been drying plates with Mom for a long time. You can see your cousin Leilani on the couch, laughing over a board game. You set a plate down too hard.",
     "ask": "Mom looks over at you. What do you do?",
     "talk": "When have you helped while feeling grumpy that others did not? What did you do?",
     "choices": {
      "say": {
       "label": "Tell Mom, “I’m getting grumpy. Can I ask Leilani to dry with me?”",
       "impact": "Saying it out loud keeps the grumpy feeling from coming out through the plates. Mom learns how you feel. Leilani gets a chance to help too.",
       "next": "Ask Leilani in a friendly way: “Come dry with me, then I’ll play the next round.”",
       "close": "Honest words work better than loud dishes."
      },
      "clatter": {
       "label": "Keep drying, but sigh and bang the plates so someone notices",
       "impact": "You are still helping, and that is good. But sighs and bangs are a message nobody can answer. Mom may know you are upset without knowing why.",
       "next": "Trade the sigh for words: “Mom, I feel left out in here. Can someone take a turn?”",
       "close": "Helping with a grudge feels heavy."
      },
      "quit": {
       "label": "Drop the towel and say, “If Leilani isn’t helping, I’m not either”",
       "impact": "It does feel unfair, and you want to play too. But quitting leaves Mom alone with the whole sink. She is not the one you are upset with.",
       "next": "Go back and say, “Sorry, Mom. I got mad. Can we get more helpers?” Then pick up the towel.",
       "close": "Passing on the unfair part does not fix it."
      }
     }
    },
    "early": {
     "text": "The family ate a big dinner. Now you dry dishes with Mom. Your cousin Leilani plays a game on the couch. She laughs. You feel grumpy.",
     "ask": "Mom looks at you. What do you do?",
     "talk": "When do you feel grumpy helping? What can you say?",
     "choices": {
      "say": {
       "label": "Tell Mom, “I feel grumpy. Can Leilani help?”",
       "impact": "You use your words. Now Mom knows how you feel. She can ask Leilani to help.",
       "next": "Ask Leilani, “Will you dry with me?”",
       "close": "You can tell Mom how you feel."
      },
      "clatter": {
       "label": "Keep drying, but bang the dishes",
       "impact": "You still help. That is good. But banging does not tell Mom what is wrong.",
       "next": "Stop banging. Say, “Mom, I feel left out.”",
       "close": "Use words, not loud dishes."
      },
      "quit": {
       "label": "Drop the towel and say, “I quit!”",
       "impact": "It does not feel fair. But now Mom has to do it all alone.",
       "next": "Go back. Say, “Sorry, Mom. I got mad.”",
       "close": "Mom still needs your help."
      }
     }
    },
    "high": {
     "text": "The whole family came for Sunday dinner, and the kitchen looks like it. You have been scrubbing pans beside Mom for half an hour. Through the doorway, your cousin Leilani and the others are loud over a card game, and nobody has so much as carried in a glass. You set a pan down harder than you meant to.",
     "ask": "Mom glances over at you. What do you do?",
     "talk": "When has serving turned into resentment for you? What do you think Jesus was offering Martha when he answered her complaint so gently?",
     "choices": {
      "say": {
       "label": "Tell Mom, “I’m getting resentful in here. Can I pull Leilani in to dry?”",
       "impact": "Naming it keeps the resentment from leaking out through the pans. Mom learns where you are, and Leilani gets a chance to help instead of being silently judged from the sink. Martha brought the same complaint to Jesus, and he answered her worry gently, without shaming her.",
       "next": "Ask Leilani without an edge: “Come dry with me, and I’ll join the next hand.” If Mom tells you to go sit down, take the break without guilt.",
       "close": "Honest words serve better than loud dishes."
      },
      "clatter": {
       "label": "Keep scrubbing, but sigh and bang the pans until somebody gets the hint",
       "impact": "You are still doing the work, and the kitchen is getting cleaner. But sighs and clatter are a message nobody can answer, so the feeling only grows. Mom may sense you are upset without knowing why, and what started as a gift quietly turns into your case against everyone else.",
       "next": "Trade the sigh for a sentence: “Mom, I’m feeling like the only one in here. Can someone take a turn?”",
       "close": "Service with a grudge inside is heavy to carry."
      },
      "quit": {
       "label": "Toss the towel on the counter: “If nobody else is helping, neither am I”",
       "impact": "It is unfair, and wanting to be at the card table makes sense. But walking out leaves Mom alone with the whole kitchen, and she is the one person who was working beside you. The unfairness doesn’t get solved. It just moves onto someone who didn’t cause it.",
       "next": "Go back and say, “Sorry, Mom. I got angry about being the only one. Can we draft some help?” Then pick the towel back up.",
       "close": "Unfair is real. Passing it down the line doesn’t fix it."
      }
     }
    },
    "adult": {
     "place": "Mom’s kitchen · after Sunday dinner",
     "text": "The whole family came to Mom’s for Sunday dinner, and the kitchen looks like it. You cooked half the meal, and you have been scrubbing pans beside her for half an hour. Through the doorway, your cousin Leilani and the others are loud over a card game, and nobody has so much as carried in a glass. You set a pan down harder than you meant to.",
     "ask": "Mom glances over at you. What do you do?",
     "talk": "Where has serving turned into resentment for you? What do you think Jesus was offering Martha when he answered her complaint so gently?",
     "choices": {
      "say": {
       "label": "Tell Mom, “I’m getting resentful in here. I’m going to ask Leilani to come dry”",
       "impact": "Naming it keeps the resentment from leaking out through the pans. Mom learns where you are, and Leilani gets a chance to help instead of being silently judged from the sink. Martha brought the same complaint to Jesus, and he answered her worry gently, without shaming her for it.",
       "next": "Ask Leilani without an edge: “Come dry with me, and I’ll join the next hand.” Before the next gathering, suggest a cleanup rotation.",
       "close": "Honest words serve better than loud dishes."
      },
      "clatter": {
       "label": "Keep scrubbing, but sigh and bang the pans until somebody gets the hint",
       "impact": "You are still doing the work, and the kitchen is getting cleaner. But sighs and clatter are a message nobody can answer, so the feeling only grows. Mom may sense you are upset without knowing why, and what started as a gift quietly turns into your case against the rest of the family.",
       "next": "Trade the sigh for a sentence: “Mom, I’m feeling like the only one in here. I’m going to ask for a hand.”",
       "close": "Service with a grudge inside is heavy to carry."
      },
      "quit": {
       "label": "Hang up the towel: “If nobody else is helping, I’m done for tonight too”",
       "impact": "It is unfair, and wanting to sit down with everyone else makes sense. But walking out leaves Mom alone with the whole kitchen, and she is the one person who was working beside you. The unfairness doesn’t get solved. It just moves onto someone who didn’t cause it.",
       "next": "Go back and say, “Sorry, Mom. I got angry about being the only one. Let me get us some help.” Then pick the towel back up.",
       "close": "Unfair is real. Passing it down the line doesn’t fix it."
      }
     }
    }
   }
  },
  {
   "id": "serving-phone",
   "title": "Grandma’s phone, again",
   "place": "Grandma’s living room · Sunday afternoon",
   "verse": {
    "ref": "Galatians 5:13",
    "usfm": "GAL.5.13"
   },
   "text": "You are everybody’s tech helper, and Grandma knows it. For the third time this month, her photos have “disappeared,” and she holds out the phone with a worried frown. Your cousins are outside starting a game of tag. You showed her this exact thing last week.",
   "ask": "Grandma is waiting. What do you do?",
   "alt": "In a living room, your grandma holds out a phone with a worried face while you rub your chin, thinking.",
   "talk": "What are you good at that people often ask you for? How does it feel to be asked again and again?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "grandma",
      "worried",
      "offer",
      "phone"
     ]
    ]
   },
   "choices": [
    {
     "id": "fix",
     "kind": "mixed",
     "act": "phone",
     "label": "Take the phone, fix it in ten seconds without a word, and run outside",
     "impact": "The photos are back, and Grandma is relieved. That is real help. But your thumbs moved too fast for her to follow, so she learned nothing, and the silence can make her feel like a bother. She will likely need you for the same thing next week.",
     "next": "Next time, hand the phone back and let her do the taps while you point. Slower today means she can do it herself later.",
     "close": "Fast help fixes the phone. Patient help serves the person."
    },
    {
     "id": "dunno",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “I don’t know, Grandma, ask Dad,” and head for the door",
     "impact": "Being asked the same thing again and again gets tiring, and the game outside is calling. But you do know, and Grandma is left stuck and a little embarrassed for asking. A skill is a gift, and it helps nobody while you hide it.",
     "next": "Turn around and say, “Actually, I can show you. Let’s do it together.” If you truly need a break first, say when: “Right after this game.”",
     "close": "A gift you hide helps no one."
    },
    {
     "id": "teach",
     "kind": "strong",
     "act": "help",
     "label": "Sit down beside her and say, “Let’s do it together. You tap, and I’ll point”",
     "impact": "Five patient minutes say something a quick fix can’t: you are worth my time. Letting Grandma do the tapping helps it stick, so she may not need to ask next week. The Bible says to serve each other with love, and love often looks like patience.",
     "next": "Write the steps on a card in big letters and tuck it inside her phone case. Then go and enjoy the game.",
     "close": "Patience is a way of serving, too."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are the family’s tech helper, and Grandma knows it. For the third time this month, her photos have “disappeared.” She holds out her phone with a worried frown. Your cousins are outside starting a game of tag. You showed her this last week.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "What are you good at that people ask you for? How does it feel to be asked again and again?",
     "choices": {
      "fix": {
       "label": "Take the phone, fix it fast without a word, and run outside",
       "impact": "The photos are back, and that is real help. But your thumbs moved too fast for Grandma to follow. She may feel like a bother, and she will need you again next week.",
       "next": "Next time, let her do the taps while you point. Going slow now means she can do it herself later.",
       "close": "Fast help fixes the phone. Patient help cares for Grandma."
      },
      "dunno": {
       "label": "Say, “I don’t know, Grandma, ask Dad,” and head for the door",
       "impact": "Being asked the same thing over and over gets tiring. But you do know how, and now Grandma is stuck. She may feel embarrassed that she asked.",
       "next": "Turn around and say, “I can show you. Let’s do it together.” Or tell her when: “Right after this game.”",
       "close": "A gift you hide helps no one."
      },
      "teach": {
       "label": "Sit beside her and say, “Let’s do it together. You tap, and I’ll point”",
       "impact": "Five patient minutes tell Grandma she is worth your time. When she does the tapping, she remembers it better. The Bible says to serve each other with love.",
       "next": "Write the steps on a card in big letters for her. Then go and enjoy the game.",
       "close": "Being patient is a way of serving too."
      }
     }
    },
    "early": {
     "text": "Grandma can’t find the photos on her phone. She asks you for help again. You showed her last week. Your cousins are playing tag outside.",
     "ask": "Grandma holds out her phone. What do you do?",
     "talk": "What are you good at? Who asks you for help a lot?",
     "choices": {
      "fix": {
       "label": "Fix it fast and run outside",
       "impact": "The photos are back. That is good. But you went too fast for Grandma to learn.",
       "next": "Next time, go slow. Let Grandma tap the phone.",
       "close": "Slow help is kind help."
      },
      "dunno": {
       "label": "Say, “I don’t know,” and go play",
       "impact": "You want to play tag. But you do know how to help. Now Grandma is stuck.",
       "next": "Go back. Say, “I can show you, Grandma.”",
       "close": "You can use what you know to help."
      },
      "teach": {
       "label": "Sit with her and say, “Let’s do it together”",
       "impact": "You go slow. Grandma taps the phone herself. She knows you care about her.",
       "next": "Draw the steps on a card for Grandma. Then go play.",
       "close": "Being patient shows love."
      }
     }
    },
    "high": {
     "text": "You are the family’s unofficial tech support, and Grandma knows it. For the third time this month her photos have “disappeared,” and she holds out the phone with a worried frown. Your cousins are heading outside to shoot hoops, and your own phone keeps buzzing. You walked her through this last week.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "What skill of yours do people lean on most? When does being needed start to feel like being used, and what helps then?",
     "choices": {
      "fix": {
       "label": "Take the phone, fix it in ten seconds without a word, and head outside",
       "impact": "The photos are back, and Grandma is relieved, which is real help. But your thumbs moved too fast for her to follow, so she learned nothing, and the silence can make her feel like a nuisance. You have set up the same request for next week, which serves neither of you.",
       "next": "Next time, hand the phone back and have her do the taps while you point. Slower today is what lets her manage alone later.",
       "close": "Fast help fixes the phone. Patient help serves the person."
      },
      "dunno": {
       "label": "Say, “No idea, Grandma, ask Dad,” and follow your cousins outside",
       "impact": "Being asked the same thing over and over is wearing, and wanting your afternoon back is fair. But you do know, and Grandma is left stuck and a little embarrassed for asking. A skill is a gift meant for other people, and pretending not to have it helps nobody, including you.",
       "next": "Turn around: “Actually, I can show you. Let’s do it together.” If you truly need a break first, name a time and keep it: “Right after this game.”",
       "close": "A gift you hide helps no one."
      },
      "teach": {
       "label": "Sit down next to her and say, “Let’s do it together. You tap, and I’ll point”",
       "impact": "Five unhurried minutes say something a quick fix can’t: you are worth my time. Having Grandma do the tapping helps it stick, so she may not need to ask again. Paul writes about serving one another through love, and with people we know well, love usually looks like patience.",
       "next": "Write the steps on a card in large print and tuck it in her phone case. Then go enjoy the game with a clear conscience.",
       "close": "Patience is a form of service."
      }
     }
    },
    "adult": {
     "text": "You are the family’s unofficial tech support, and Grandma knows it. For the third time this month her photos have “disappeared,” and she holds the phone out to you with a worried frown. You have forty minutes before you need to leave and a week’s worth of errands waiting. You walked her through this exact thing last Sunday.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "What skill of yours do people lean on most? When does being needed start to feel like being used, and what helps then?",
     "choices": {
      "fix": {
       "label": "Take the phone, fix it in ten seconds without a word, and check your watch",
       "impact": "The photos are back, and Grandma is relieved, which is real help. But your thumbs moved too fast for her to follow, so she learned nothing, and the silence can leave her feeling like a burden. You have also set up the same request for next Sunday, which serves neither of you.",
       "next": "Next time, hand the phone back and have her do the taps while you point. Slower today is what lets her manage alone later.",
       "close": "Fast help fixes the phone. Patient help serves the person."
      },
      "dunno": {
       "label": "Say, “I’m not sure, Grandma. Have Dad look at it,” and reach for your keys",
       "impact": "Being asked the same thing over and over is wearing, and guarding a crowded afternoon is fair. But you do know, and Grandma is left stuck and a little embarrassed for asking. A skill is a gift meant for other people, and pretending not to have it helps nobody, including you.",
       "next": "Turn around: “Actually, I can show you. Let’s do it together.” If today truly won’t work, name a time and keep it: “Tuesday after work.”",
       "close": "A gift you hide helps no one."
      },
      "teach": {
       "label": "Sit down next to her and say, “Let’s do it together. You tap, and I’ll point”",
       "impact": "Ten unhurried minutes say something a quick fix can’t: you are worth my time. Having Grandma do the tapping helps it stick, so she may not need to ask again. Paul writes about serving one another through love, and with the people we know best, love usually looks like patience.",
       "next": "Write the steps on a card in large print and tuck it in her phone case. The errands will still fit, or some will wait.",
       "close": "Patience is a form of service."
      }
     }
    }
   }
  },
  {
   "id": "serving-tray",
   "title": "Tariq’s lunch tray",
   "place": "Cafeteria · lunch line",
   "verse": {
    "ref": "Mark 10:51",
    "usfm": "MRK.10.51"
   },
   "text": "Your friend Tariq has a splint on his sprained wrist. In the lunch line, he balances his tray on one hand, and the milk carton wobbles. You reach over and take the whole tray. “Hey, I can do it,” he says, frowning. People in line turn to look.",
   "ask": "You are holding his tray. What do you do?",
   "alt": "In a cafeteria, a friend frowns and holds up one hand to stop you while you stand holding his lunch, confused.",
   "talk": "When has someone helped you in a way you didn’t want? How can you find out what a person really needs?",
   "scene": {
    "bg": "cafe",
    "me": [
     "confused",
     "hold",
     "lunchbox"
    ],
    "them": [
     [
      "k5",
      "annoyed",
      "stop"
     ]
    ]
   },
   "choices": [
    {
     "id": "carry",
     "kind": "mixed",
     "act": "grab",
     "label": "Say, “It’s fine, I’ve got it,” and carry the tray to the table anyway",
     "impact": "You meant it kindly, and the milk did not spill. But Tariq told you what he wanted, and the help rolled right over it. Being helped like that in front of everyone can make a person feel small, even when the helper’s heart is good.",
     "next": "At the table, say, “Sorry, I should have asked first. Tomorrow, tell me what would help, if anything.”",
     "close": "Good help listens before it lifts."
    },
    {
     "id": "check",
     "kind": "strong",
     "act": "ask",
     "label": "Hand the tray back and say, “Sorry. Do you want a hand with anything, or are you good?”",
     "impact": "Asking puts Tariq back in charge of his own lunch. He might want you to carry the milk, or nothing at all, and either is fine. Jesus once asked a blind man what he wanted before helping him. Good help starts with the other person’s answer.",
     "next": "Believe his answer. If he says he is good, walk beside him and talk about something else. Stay close in case he changes his mind.",
     "close": "Asking first is part of serving."
    },
    {
     "id": "huff",
     "kind": "risky",
     "act": "walk",
     "label": "Push the tray back, say, “Fine, I was only trying to help,” and go sit somewhere else",
     "impact": "It stings when kindness gets pushed away, and you really were trying to help. But the huff turns the moment into being about your feelings. Tariq is left juggling his tray and a friend who is mad at him, on a day that was already awkward.",
     "next": "Find him and say, “Sorry I got huffy. I should have asked first.” Then ask if there is anything he does want help with.",
     "close": "Help is for them, not for the helper."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friend Tariq sprained his wrist. Today he is in the lunch line with a splint on one arm. His tray wobbles in his other hand. You reach over and take the whole tray. “Hey, I can do it,” he says with a frown. Kids in line turn to look.",
     "ask": "You are holding his tray. What do you do?",
     "talk": "When did someone help you in a way you did not want? How can you find out what a person needs?",
     "choices": {
      "carry": {
       "label": "Say, “It’s fine, I’ve got it,” and carry the tray to the table anyway",
       "impact": "You meant to be kind, and nothing spilled. But Tariq told you what he wanted, and you did not listen. Being helped like that in front of everyone can make a kid feel small.",
       "next": "At the table, say, “Sorry, I should have asked first. Tell me if you want help tomorrow.”",
       "close": "Good help listens first."
      },
      "check": {
       "label": "Hand the tray back and say, “Sorry. Do you want help with anything?”",
       "impact": "Asking puts Tariq back in charge of his own lunch. He might want you to carry the milk, or nothing at all. Jesus once asked a man what he wanted before he helped him.",
       "next": "Believe his answer. If he says no, walk with him and talk about something else.",
       "close": "Asking first is part of helping."
      },
      "huff": {
       "label": "Push the tray back, say, “Fine, I was only trying to help,” and walk off",
       "impact": "It stings when your help gets pushed away. But the huff makes the moment about your feelings. Now Tariq has a wobbly tray and a friend who is mad at him.",
       "next": "Find him and say, “Sorry I got mad. I should have asked first.”",
       "close": "Help is for them, not for the helper."
      }
     }
    },
    "early": {
     "text": "Your friend Tariq hurt his wrist. He holds his lunch tray with one hand. It wobbles. You grab the tray from him. “Hey! I can do it,” he says.",
     "ask": "You have his tray. What do you do?",
     "talk": "When do you want to do things by yourself? How can you ask first?",
     "choices": {
      "carry": {
       "label": "Say, “I’ve got it,” and carry it anyway",
       "impact": "You want to be kind. But Tariq said he can do it. He may feel like a baby.",
       "next": "Say, “Sorry. I should have asked you first.”",
       "close": "Ask first. Then help."
      },
      "check": {
       "label": "Give it back and ask, “Do you want help?”",
       "impact": "You ask Tariq what he wants. He gets to choose. That is kind help.",
       "next": "Listen to what he says. Walk with him.",
       "close": "Good helpers ask first."
      },
      "huff": {
       "label": "Say, “Fine!” and walk away mad",
       "impact": "Your feelings are hurt. But now Tariq has no friend to walk with.",
       "next": "Go back. Say, “Sorry I got mad.”",
       "close": "Helping is for your friend, not for you."
      }
     }
    },
    "high": {
     "title": "Tariq on crutches",
     "text": "Your friend Tariq is on crutches after spraining his ankle at practice, and he is working his way through the lunch line with a tray balanced against one handle. The drink is sliding. You reach over and take the whole tray out of his hands. “I’ve got it,” he says, jaw tight. People in line turn to look.",
     "ask": "You are holding his tray. What do you do?",
     "talk": "When has someone helped you in a way that made you feel smaller? How do you find out what a person actually wants before you step in?",
     "choices": {
      "carry": {
       "label": "Say, “Relax, I’ve got it,” and carry the tray to your table anyway",
       "impact": "You meant it kindly, and nothing spilled. But Tariq told you what he wanted, and the help rolled straight over it. For someone who is tired of being treated as fragile, being overruled in front of people can sting worse than a dropped drink.",
       "next": "At the table, say, “Sorry, I should have asked. For the next few weeks, just tell me what’s useful and what isn’t.”",
       "close": "Good help listens before it lifts."
      },
      "check": {
       "label": "Hand it back and say, “Sorry. Want a hand with anything, or are you good?”",
       "impact": "Asking puts Tariq back in charge of his own lunch. He might want you to take the drink, or nothing at all, and either is fine. Jesus asked a blind man what he wanted before healing him, though the need looked obvious. Real service starts with the other person’s answer.",
       "next": "Take his answer at face value. If he says he’s good, walk with him and talk about something else, and stay close enough to help if he asks.",
       "close": "Asking first is part of serving."
      },
      "huff": {
       "label": "Push the tray back, say, “Fine. I was only trying to help,” and sit elsewhere",
       "impact": "It stings when kindness gets pushed away, and your intentions really were good. But the reaction turns the moment into a story about your feelings. Tariq is left managing crutches, a tray and an offended friend, on a day that was already awkward enough.",
       "next": "Find him and say, “Sorry I got defensive. I should have asked first.” Then ask whether there is anything he does want help with.",
       "close": "Service is for them, not for the one serving."
      }
     }
    },
    "adult": {
     "title": "Tariq on crutches",
     "place": "Office cafeteria · lunch hour",
     "text": "Your coworker Tariq is back at the office on crutches after breaking his ankle, and he is working his way through the cafeteria line with a tray balanced against one handle. The coffee is sliding. You reach over and take the whole tray out of his hands. “I’ve got it,” he says, jaw tight. A few colleagues turn to look.",
     "ask": "You are holding his tray. What do you do?",
     "talk": "When has someone’s help made you feel smaller? How do you find out what a person actually wants before you step in?",
     "choices": {
      "carry": {
       "label": "Say, “Don’t be silly, I’ve got it,” and carry the tray to a table anyway",
       "impact": "You meant it kindly, and nothing spilled. But Tariq told you what he wanted, and the help rolled straight over it. For someone who is tired of being treated as fragile, being overruled in front of colleagues can sting worse than a dropped coffee.",
       "next": "At the table, say, “Sorry, I should have asked. While you’re on those, just tell me what’s useful and what isn’t.”",
       "close": "Good help listens before it lifts."
      },
      "check": {
       "label": "Hand it back and say, “Sorry. Want a hand with anything, or are you good?”",
       "impact": "Asking puts Tariq back in charge of his own lunch. He might want you to take the coffee, or nothing at all, and either answer is fine. Jesus asked a blind man what he wanted before healing him, though the need looked obvious. Real service starts with the other person’s answer.",
       "next": "Take his answer at face value. If he says he’s fine, walk with him and talk about something else, and stay close enough to help if he asks.",
       "close": "Asking first is part of serving."
      },
      "huff": {
       "label": "Set the tray down, say, “Fine. I was only trying to help,” and sit elsewhere",
       "impact": "It stings when kindness gets pushed away, and your intentions really were good. But the reaction turns the moment into a story about your feelings. Tariq is left managing crutches, a tray and an offended coworker, on a day that was already awkward enough.",
       "next": "Stop by his desk and say, “Sorry I got defensive. I should have asked first.” Then ask whether anything would actually help this month.",
       "close": "Service is for them, not for the one serving."
      }
     }
    }
   }
  },
  {
   "id": "serving-sickday",
   "title": "Mom’s sick day",
   "place": "Home · Saturday morning",
   "verse": {
    "ref": "Proverbs 3:27",
    "usfm": "PRO.3.27"
   },
   "text": "Mom has a bad cold and is asleep on the couch with a box of tissues. Your little sister Mei stands in the kitchen in her pajamas. “I’m hungry,” she whispers, holding an empty bowl. Nobody has asked you to do anything. Your show is paused in the other room.",
   "ask": "Mei looks up at you. What do you do?",
   "alt": "In a kitchen at home, your little sister looks up at you with a pleading face while you rub your chin, thinking.",
   "talk": "What is something at home you could do without being asked? How do you notice when someone needs help?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k8",
      "plead",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "cereal",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Whisper, “I’ve got you,” pour Mei some cereal, and bring Mom a glass of water",
     "impact": "Nobody asked, and that is what makes it a gift. Mei gets breakfast, Mom gets to keep resting, and the house stays calm. The Bible says not to hold back good from someone when you are able to do it, and you are able to pour cereal.",
     "next": "Look for one more quiet thing, like putting the bowls in the sink. If something is too big for you, like the stove, wait and ask Mom.",
     "close": "You don’t need to be asked to see a need."
    },
    {
     "id": "show",
     "kind": "risky",
     "act": "ignore",
     "to": 0,
     "label": "Tell Mei, “Wait till Mom wakes up,” and go back to your show",
     "impact": "It is a day off, and nobody gave you this job. But Mei is little and hungry, and waiting could mean an hour. She will probably wake Mom, who needs the sleep to get better, or try to reach the high shelf by herself.",
     "next": "Pause the show and say, “Sorry, Mei. Let’s find breakfast.” It takes five minutes, and your show will still be there.",
     "close": "“Not my job” still leaves someone hungry."
    },
    {
     "id": "wake",
     "kind": "mixed",
     "act": "tell",
     "label": "Wake Mom gently and ask, “Mei’s hungry. What should I give her?”",
     "impact": "You noticed Mei, and checking with Mom shows you care about doing it right. But cereal is something you already know how to do, and Mom loses the rest she needs. Asking first is wise for big things. For small things, you can just help.",
     "next": "Next time, ask yourself, “Can I do this safely by myself?” If yes, do it. Save waking Mom for things you can’t handle.",
     "close": "Small help doesn’t have to wait to be asked."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom has a bad cold. She is asleep on the couch with a box of tissues. Your little sister Mei stands in the kitchen in her pajamas. “I’m hungry,” she whispers, holding an empty bowl. Nobody asked you to do anything. Your show is paused.",
     "ask": "Mei looks up at you. What do you do?",
     "talk": "What could you do at home without being asked? How do you notice when someone needs help?",
     "choices": {
      "cereal": {
       "label": "Whisper, “I’ve got you,” pour Mei some cereal, and bring Mom some water",
       "impact": "Nobody asked you, and that is what makes it a gift. Mei gets breakfast, and Mom gets to rest. The Bible says not to hold back good when you are able to do it.",
       "next": "Look for one more quiet thing, like putting the bowls in the sink. For big things, like the stove, ask Mom.",
       "close": "You do not need to be asked to see a need."
      },
      "show": {
       "label": "Tell Mei, “Wait till Mom wakes up,” and go back to your show",
       "impact": "It is your day off, and nobody gave you this job. But Mei is little and hungry. She may wake Mom, who needs sleep to get better.",
       "next": "Pause the show and say, “Sorry, Mei. Let’s find breakfast.” Your show will still be there.",
       "close": "“Not my job” still leaves someone hungry."
      },
      "wake": {
       "label": "Wake Mom gently and ask, “Mei’s hungry. What should I give her?”",
       "impact": "You noticed Mei, and that is good. But you already know how to pour cereal, and Mom needs her rest. Asking first is smart for big things, not small ones.",
       "next": "Next time, ask yourself, “Can I do this safely by myself?” If yes, go ahead and help.",
       "close": "Small help does not have to wait to be asked."
      }
     }
    },
    "early": {
     "text": "Mom has a cold. She is asleep on the couch. Your little sister Mei holds an empty bowl. “I’m hungry,” she says. Your show is on.",
     "ask": "Mei looks at you. What do you do?",
     "talk": "How can you help at home without being asked?",
     "choices": {
      "cereal": {
       "label": "Pour Mei some cereal and let Mom sleep",
       "impact": "No one asked you. You saw Mei was hungry. Now Mei can eat and Mom can rest.",
       "next": "Put the bowls in the sink. Ask Mom for big jobs.",
       "close": "You can help without being asked."
      },
      "show": {
       "label": "Say, “Wait for Mom,” and watch your show",
       "impact": "You want to see your show. But Mei is hungry now. She may wake Mom up.",
       "next": "Stop the show. Say, “Let’s get you cereal, Mei.”",
       "close": "Mei needs you right now."
      },
      "wake": {
       "label": "Wake Mom and ask what to give Mei",
       "impact": "You care about Mei. That is good. But Mom is sick and needs to sleep.",
       "next": "Next time, think, “Can I do this myself?”",
       "close": "You can do small jobs on your own."
      }
     }
    },
    "high": {
     "text": "Mom has the flu and is asleep on the couch, tissues everywhere. Your little sister Mei wanders into the kitchen in her pajamas holding an empty bowl. “I’m hungry,” she whispers. Dad is at work until three. Nobody has asked you to do anything, and you had planned to spend the morning on your own stuff.",
     "ask": "Mei looks up at you. What do you do?",
     "talk": "What need at home do you usually wait to be asked about? What would change if you treated noticing it as the invitation?",
     "choices": {
      "cereal": {
       "label": "Say, “I’ve got you,” make Mei breakfast, and set a glass of water by Mom",
       "impact": "Nobody asked, which is exactly what makes it a gift. Mei gets fed, Mom keeps resting, and the house stays calm. Proverbs says that when you are able to do someone good, you should not hold it back, and scrambled eggs are well within your ability.",
       "next": "Look for the next quiet need: dishes, laundry, keeping Mei busy until three. Text Dad that things are covered so he can stop worrying.",
       "close": "You don’t need an assignment to see a need."
      },
      "show": {
       "label": "Tell Mei, “Wait until Mom’s up,” and go back to your room",
       "impact": "It is your Saturday, and nobody assigned you this. But Mei is small and hungry, and waiting could mean hours. She will probably wake Mom, who needs the sleep to recover, and you are the only other person in the house who can make a real breakfast.",
       "next": "Come back out and say, “Sorry, Mei. Let’s find breakfast.” It costs twenty minutes, and your morning will still be there.",
       "close": "“Not my job” still leaves someone hungry."
      },
      "wake": {
       "label": "Wake Mom gently and ask, “Mei’s hungry. What do you want me to do?”",
       "impact": "You noticed Mei, and checking in looks responsible. But breakfast is something you already know how to handle, and the question costs Mom the rest she needs. Asking permission can be a way of handing the job back. With small things, the more helpful move is to do them.",
       "next": "Next time, ask yourself, “Is this mine to just handle?” If yes, handle it, and save waking Mom for what truly needs her.",
       "close": "Some needs are their own invitation."
      }
     }
    },
    "adult": {
     "place": "Mom’s house · Saturday morning",
     "text": "You stop by Mom’s to return a casserole dish and find her asleep on the couch with the flu, tissues everywhere. Your niece Mei, whom she watches on Saturdays, is standing in the kitchen in pajamas with an empty bowl. “I’m hungry,” she whispers. You have a full day planned, and nobody has asked you for anything.",
     "ask": "Mei looks up at you. What do you do?",
     "talk": "What need in your family do you usually wait to be asked about? What would change if you treated noticing it as the invitation?",
     "choices": {
      "cereal": {
       "label": "Say, “I’ve got you,” make Mei breakfast, and set a glass of water by Mom",
       "impact": "Nobody asked, which is exactly what makes it a gift. Mei gets fed, Mom keeps resting, and the house stays calm. Proverbs says that when you are able to do someone good, you should not hold it back. Your errands can move. A sick mother and a hungry five-year-old cannot.",
       "next": "Text Mei’s parents so they know, and stay until someone can take over. Then look for the next quiet need: dishes, soup, the pharmacy.",
       "close": "You don’t need an assignment to see a need."
      },
      "show": {
       "label": "Tell Mei, “Grandma will be up soon,” leave the dish, and slip out to your errands",
       "impact": "Your day really is full, and nobody assigned you this. But Mei is small and hungry, and “soon” could mean hours. She will probably wake Mom, who needs the sleep to recover, and you are the only well adult in the house. The errands will keep better than this will.",
       "next": "Turn around at the door and say, “Actually, Mei, let’s find breakfast.” Then call her parents and work out the rest of the day.",
       "close": "“Not my job” still leaves someone hungry."
      },
      "wake": {
       "label": "Wake Mom gently and ask, “Do you need me to stay, or are you okay?”",
       "impact": "You noticed, and checking in looks considerate. But the question costs Mom the rest she needs, and most mothers will answer, “I’m fine, go on.” Asking permission can be a way of handing the job back. With a need this plain, the more helpful move is simply to meet it.",
       "next": "Next time, ask yourself, “Is this mine to just handle?” If yes, handle it, and let Mom wake up to a quiet house and a fed child.",
       "close": "Some needs are their own invitation."
      }
     }
    }
   }
  },
  {
   "id": "serving-photo",
   "title": "The cleanup photo",
   "place": "Maple Street · cleanup morning",
   "verse": {
    "ref": "Matthew 6:1",
    "usfm": "MAT.6.1"
   },
   "text": "Your youth group is picking up litter along Maple Street, and your bag is half full. Malia holds up her phone. “Group photo with the bags, then smoothies,” she says. Callum grabs a bag someone else filled and poses. Half the block is still covered in wrappers.",
   "ask": "Malia waves you into the picture. What do you do?",
   "alt": "On a street beside a brick wall, one friend happily holds up a phone and another grins with his hands on his hips while you stand unsure.",
   "talk": "When have you done a good thing mostly so people would see? How is serving different when nobody is watching?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k1",
      "happy",
      "phone",
      "phone"
     ],
     [
      "k2",
      "cheeky",
      "hip"
     ]
    ]
   },
   "choices": [
    {
     "id": "pose",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Jump in the photo, grab a full bag to hold, and leave with them for smoothies",
     "impact": "Wanting to be in the picture with friends is natural, and you did pick up some trash. But the photo will say the street is clean when half is not. Jesus warned about doing good mainly to be seen, because then being seen is all you get.",
     "next": "Say, “Hey, let’s finish this side first. Ten minutes.” If they go anyway, stay with whoever is still working.",
     "close": "The street doesn’t get cleaner in a photo."
    },
    {
     "id": "alone",
     "kind": "mixed",
     "act": "silent",
     "to": 0,
     "label": "Skip the photo, keep working by yourself, and think about how fake they are",
     "impact": "You stayed with the real job, and the street needs it. But doing right while looking down on your friends swaps one way of showing off for another. Now it is about being better than them, and they have no idea why you went cold.",
     "next": "Invite them instead of judging them. Call over, “Come help me finish this side, then I’ll be in the photo.”",
     "close": "Serving and scorekeeping don’t mix well."
    },
    {
     "id": "finish",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Say, “One quick photo, then let’s finish this side. I’ll race you to the corner”",
     "impact": "A photo is not the problem. Stopping for it is. By saying yes to the picture and yes to the work, you keep your friends with you and the job honest. Making it a race gives them a reason to stay that isn’t a lecture.",
     "next": "When the block is done, take a second photo of the clean street. Then go and enjoy the smoothie.",
     "close": "Do the good thing first. The picture can wait."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your church group is picking up litter on Maple Street. Your bag is only half full. Malia holds up her phone. “Group photo with the bags, then smoothies!” she says. Callum grabs a full bag that someone else filled. Half the block is still messy.",
     "ask": "Malia waves you into the picture. What do you do?",
     "talk": "When have you done a good thing so people would see? How is helping different when nobody is watching?",
     "choices": {
      "pose": {
       "label": "Jump in the photo with a full bag, then leave for smoothies",
       "impact": "Wanting to be in the picture with your friends is normal. But the photo will say the street is clean when half of it is not. Jesus warned about doing good things just to be seen.",
       "next": "Say, “Let’s finish this side first. Ten minutes.” If they go anyway, stay with whoever is still working.",
       "close": "The street does not get cleaner in a photo."
      },
      "alone": {
       "label": "Skip the photo, work by yourself, and think about how fake they are",
       "impact": "You stayed with the real job, and the street needs it. But looking down on your friends is its own kind of showing off. They do not even know why you went quiet.",
       "next": "Invite them instead of judging them. Call, “Come help me finish this side, then I’ll be in the photo.”",
       "close": "Serving and keeping score do not mix."
      },
      "finish": {
       "label": "Say, “One quick photo, then let’s finish. Race you to the corner”",
       "impact": "The photo is not the problem. Stopping for it is. You say yes to the picture and yes to the work, so your friends stay with you. A race is more fun than a lecture.",
       "next": "When the block is done, take another photo of the clean street. Then enjoy the smoothie.",
       "close": "Do the good thing first. The picture can wait."
      }
     }
    },
    "early": {
     "text": "Your church group picks up trash on Maple Street. Lots of trash is left. Malia holds up a camera. “Picture time! Then snacks!” she says. Callum grabs a bag he did not fill.",
     "ask": "Malia calls you over. What do you do?",
     "talk": "Do you help when no one is looking? How does it feel?",
     "choices": {
      "pose": {
       "label": "Get in the picture, then go for snacks",
       "impact": "You want to be with your friends. But the street is still messy. The picture does not clean it.",
       "next": "Say, “Let’s pick up the rest first.”",
       "close": "A picture does not clean the street."
      },
      "alone": {
       "label": "Skip the picture and think they are lazy",
       "impact": "You keep working. That is good. But mean thoughts about friends do not help.",
       "next": "Call, “Come help me! Then we take a picture.”",
       "close": "Ask friends to help you."
      },
      "finish": {
       "label": "Say, “One picture, then let’s finish!”",
       "impact": "A picture is fine. Then you all go back to work. The job gets done together.",
       "next": "Take a new picture of the clean street.",
       "close": "Do the job first."
      }
     }
    },
    "high": {
     "text": "Your youth group is clearing litter on Maple Street, and it counts toward service hours. Your bag is half full. Malia holds up her phone. “Group shot with the bags for the youth page, then smoothies,” she says. Callum grabs a bag someone else filled and strikes a pose. Half the block is still littered.",
     "ask": "Malia waves you into the shot. What do you do?",
     "talk": "How much of your serving depends on someone seeing it? What is one good thing you could do this week that nobody will ever find out about?",
     "choices": {
      "pose": {
       "label": "Step into the shot with a borrowed full bag, then leave with them for smoothies",
       "impact": "Wanting to be in the picture with your friends is natural, and you did pick up some trash. But the post will say the street is clean when half of it isn’t. Jesus warned about doing good in order to be seen, because then the attention is the whole reward.",
       "next": "Say, “Let’s finish this side first. Ten minutes.” If they leave anyway, stay with whoever is still working and catch up later.",
       "close": "The street doesn’t get cleaner in a photo."
      },
      "alone": {
       "label": "Skip the photo, keep working alone, and privately write them off as fake",
       "impact": "You stayed with the actual job, and the street needs it. But doing right while looking down on your friends trades one kind of performance for another, and they have no idea why you went cold. Quiet superiority still wants an audience, even if it is only you.",
       "next": "Invite instead of judging. Call over, “Come help me finish this side, then I’m in the photo.”",
       "close": "Serving and scorekeeping don’t mix well."
      },
      "finish": {
       "label": "Say, “One quick shot, then let’s finish this side. Race you to the corner”",
       "impact": "A photo isn’t the problem. Stopping for it is. Saying yes to the picture and yes to the work keeps your friends with you and keeps the post honest. Turning the rest into a contest gives them a reason to stay that isn’t a sermon from you.",
       "next": "When the block is done, take a second photo of the clean street. Then try one helpful thing this week that you tell nobody about.",
       "close": "Do the good first. The picture can wait."
      }
     }
    },
    "adult": {
     "place": "Maple Street · company volunteer day",
     "text": "Your company’s volunteer day has your team clearing litter along Maple Street, and your bag is half full. Malia holds up her phone. “Team shot with the bags for the newsletter, then lunch is on the company,” she says. Callum picks up a full bag someone else filled and strikes a pose. Half the block is still covered in wrappers.",
     "ask": "Malia waves you into the shot. What do you do?",
     "talk": "How much of your serving depends on someone seeing it? What good could you do this week that nobody would ever find out about?",
     "choices": {
      "pose": {
       "label": "Step into the shot with a borrowed full bag, then head to lunch with the team",
       "impact": "Wanting to be in the picture with your team is natural, and you did pick up some trash. But the newsletter will say the street is clean when half of it isn’t. Jesus warned about doing good in order to be seen, because then the attention is the whole reward, and the block stays dirty.",
       "next": "Say, “Let’s finish this side first. Fifteen minutes.” If they leave anyway, stay with whoever is still working and join them later.",
       "close": "The street doesn’t get cleaner in a photo."
      },
      "alone": {
       "label": "Skip the photo, keep working alone, and privately write them off as shallow",
       "impact": "You stayed with the actual job, and the street needs it. But doing right while looking down on your coworkers trades one kind of performance for another, and they have no idea why you went cold. Quiet superiority still wants an audience, even if it is only you.",
       "next": "Invite instead of judging. Call over, “Come help me finish this side, then I’m in the photo.”",
       "close": "Serving and scorekeeping don’t mix well."
      },
      "finish": {
       "label": "Say, “One quick shot, then let’s finish this side before lunch. It won’t take long”",
       "impact": "A photo isn’t the problem. Stopping for it is. Saying yes to the picture and yes to the work keeps your team with you and keeps the newsletter honest. An easy, friendly ask gives people a reason to stay that isn’t a sermon from you.",
       "next": "When the block is done, take a second photo of the clean street. Then try one helpful thing this week that you tell nobody about.",
       "close": "Do the good first. The picture can wait."
      }
     }
    }
   }
  }
 ]
});
