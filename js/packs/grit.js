/* ChoiceLabs — Hard things and not giving up (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js grit */
CRData.pack({
 "topic": "grit",
 "scenarios": [
  {
   "id": "grit-bars",
   "title": "The same four bars",
   "place": "Living room · after dinner",
   "text": "You have played your piano piece fifteen times tonight, and it falls apart at the same four bars every time. Your lesson with Ms. Ferreira is on Thursday. Your fingers feel stiff and your jaw is clenched. Another wrong note.",
   "ask": "The keys are waiting. What do you do?",
   "alt": "In a living room after dinner, you sit by yourself at the piano bench, holding your head in both hands.",
   "talk": "What is something you practiced until it finally clicked? What helped you keep going when it felt stuck?",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "headHold"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "quit",
     "kind": "risky",
     "act": "walk",
     "label": "Slam the lid shut and say, “I’m quitting piano”",
     "impact": "When the same mistake keeps happening, wanting to get away from it makes sense. But quitting in the angriest moment means you stop right before it could get easier. Tomorrow the piece might feel even bigger than it is.",
     "next": "Come back after a break and try just one bar. Saying “I’m done for tonight” is different from saying “I’m done forever.”",
     "close": "Stopping for tonight is not the same as quitting."
    },
    {
     "id": "slow",
     "kind": "strong",
     "act": "think",
     "label": "Play only those four bars, slowly, one hand at a time",
     "impact": "Playing the whole piece again mostly practices the mistake again. Shrinking the problem lets your fingers learn the tricky part without rushing. Slow, careful tries usually stick better than fast, frustrated ones.",
     "next": "Play each hand five times slowly, then put them together. Stop after ten minutes and come back to it tomorrow.",
     "close": "Hard parts get easier when you make them smaller."
    },
    {
     "id": "again",
     "kind": "mixed",
     "act": "worry",
     "label": "Keep playing the whole piece from the start, faster, until you get it right",
     "impact": "Not giving up is a real strength, and you clearly care about this piece. But racing through it again and again mostly repeats the same slip. Your hands get tired and your mood gets worse with each try.",
     "next": "Pause and ask yourself, “Which part is actually hard?” Then practice just that part, slowly.",
     "close": "Trying harder works best when you also try differently."
    }
   ],
   "levels": {
    "upper": {
     "text": "You have played your piano song fifteen times tonight. It falls apart at the same four bars every time. Your lesson with Ms. Ferreira is on Thursday. Your fingers feel stiff, and you hit another wrong note.",
     "ask": "The keys are waiting. What do you do?",
     "talk": "What is something you practiced until it finally worked? What helped you keep going?",
     "choices": {
      "quit": {
       "label": "Slam the lid and say, “I’m quitting piano”",
       "impact": "Wanting to get away from a hard part makes sense. But quitting while you are angry means you stop right before it could get easier.",
       "next": "Take a break, then try just one bar. Say, “I’m done for tonight,” not “I’m done forever.”",
       "close": "Stopping for tonight is not the same as quitting."
      },
      "slow": {
       "label": "Play only those four bars, slowly, one hand at a time",
       "impact": "Playing the whole song again just repeats the mistake. Going slow on the hard part helps your fingers learn it. Slow tries usually stick better than rushed ones.",
       "next": "Play each hand five times slowly. Then put them together. Stop after ten minutes.",
       "close": "Hard parts get easier when you make them smaller."
      },
      "again": {
       "label": "Play the whole song again, faster, until it works",
       "impact": "You are not giving up, and that is good. But racing through it again mostly repeats the same slip. Your hands get tired, and you feel worse.",
       "next": "Stop and ask, “Which part is hard?” Then practice just that part slowly.",
       "close": "Try hard, and also try a new way."
      }
     }
    },
    "early": {
     "text": "You are playing a song on the piano. You mess up the same part again. You have tried so many times. Your fingers feel tired.",
     "ask": "What do you do?",
     "talk": "What is something hard you kept practicing?",
     "choices": {
      "quit": {
       "label": "Slam the lid and say, “I quit!”",
       "impact": "You feel mad. That is okay. But if you quit now, the song stays hard.",
       "next": "Take a little break. Then try one small part.",
       "close": "A break is not the same as quitting."
      },
      "slow": {
       "label": "Play just the hard part, very slowly",
       "impact": "Slow notes are easier to get right. Your fingers learn the tricky part. It starts to feel easier.",
       "next": "Play it slowly three times. Then take a rest.",
       "close": "Make the hard part small."
      },
      "again": {
       "label": "Play the whole song fast, again and again",
       "impact": "You keep trying. That is good. But fast tries make the same mistake. You get more and more mad.",
       "next": "Stop and find the hard part. Play just that part slowly.",
       "close": "Try again, but try a new way."
      }
     }
    }
   }
  },
  {
   "id": "grit-skates",
   "title": "Just push and glide",
   "place": "Driveway · Sunday afternoon",
   "text": "Your cousin Rafa is teaching you to roller-skate, and he makes it look easy. “Just push and glide!” he calls, skating backward. You have fallen four times. Your knee pads are scuffed, your legs wobble, and your cheeks feel hot.",
   "ask": "Rafa calls, “Come on, try again!” What do you do?",
   "alt": "On a driveway by a brick wall, your cousin grins and points ahead while you stand stiffly with your arms tight.",
   "talk": "Who has taught you something new? What did you need them to do differently so you could learn it?",
   "scene": {
    "bg": "brick",
    "me": [
     "embarrassed",
     "tense"
    ],
    "them": [
     [
      "k5",
      "happy",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "slower",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Say, “Wait. Can you hold my hands and let me glide slowly first?”",
     "impact": "Rafa is going at the speed of someone who already knows how. Telling him what helps gives you a way to learn that fits where you are right now. Most people are glad to teach differently once they know what works.",
     "next": "Once gliding feels steady, ask for the next small step: “Now let go for three seconds, but stay close.”",
     "close": "Asking for a different way is part of not giving up."
    },
    {
     "id": "keepgoing",
     "kind": "mixed",
     "act": "giveIn",
     "to": 0,
     "label": "Keep trying it Rafa’s way and fall a few more times",
     "impact": "Getting back up again and again takes real courage. But the way he is teaching is too fast for you right now. More falls might leave your legs tired and your mind sure that you cannot do this.",
     "next": "Keep the courage and change the plan: “Can we try it slower? Hold my hands for a bit.”",
     "close": "Getting back up counts. So does changing the plan."
    },
    {
     "id": "notaskater",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Pull off the skates and say, “I’m just not a skater”",
     "impact": "After four falls, wanting to stop makes sense. But deciding you are “not a skater” on your first day turns one hard afternoon into a final answer. Nobody starts out as a skater.",
     "next": "Leave the door open: “I’m done for today. Can we try again next weekend, slower?”",
     "close": "Everyone who skates was once a beginner who fell."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your cousin Rafa is teaching you to roller-skate. “Just push and glide!” he calls, skating backward. You have fallen four times already. Your legs wobble, and your cheeks feel hot.",
     "ask": "Rafa calls, “Try again!” What do you do?",
     "talk": "Who has taught you something new? What helped you learn it?",
     "choices": {
      "slower": {
       "label": "Say, “Wait. Can you hold my hands while I glide slowly?”",
       "impact": "Rafa is going at the speed of someone who already knows how. When you tell him what helps, he can teach you in a way that fits.",
       "next": "When gliding feels steady, ask, “Now let go for three seconds, but stay close.”",
       "close": "Asking for a new way is part of not giving up."
      },
      "keepgoing": {
       "label": "Keep trying it Rafa’s way and fall a few more times",
       "impact": "Getting back up takes courage. But his way is too fast for you right now. More falls might make you sure you can’t do it.",
       "next": "Keep trying, but change the plan. Say, “Can we go slower? Hold my hands for a bit.”",
       "close": "Getting up counts. So does changing the plan."
      },
      "notaskater": {
       "label": "Pull off the skates and say, “I’m just not a skater”",
       "impact": "After four falls, wanting to stop makes sense. But one hard day does not decide what you can do. Nobody starts out as a skater.",
       "next": "Say, “I’m done for today. Can we try again next week, slower?”",
       "close": "Every skater was once a beginner who fell."
      }
     }
    },
    "early": {
     "text": "Your cousin Rafa is teaching you to skate. He goes fast. “Just push!” he says. You fall down again. Your legs feel wobbly.",
     "ask": "Rafa says, “Try again!” What do you do?",
     "talk": "Who helped you learn something new?",
     "choices": {
      "slower": {
       "label": "Say, “Can you hold my hands? Go slow.”",
       "impact": "Rafa was going too fast for you. Now he knows what helps. You can learn a little at a time.",
       "next": "When you feel ready, say, “Let go for a tiny bit.”",
       "close": "You can ask for a new way."
      },
      "keepgoing": {
       "label": "Keep trying fast and fall again",
       "impact": "You keep getting up. That is brave. But fast is too hard right now. You fall again.",
       "next": "Say, “Can we go slower, please?”",
       "close": "Getting up is brave. Asking is smart."
      },
      "notaskater": {
       "label": "Take off the skates. Say, “I can’t skate.”",
       "impact": "Falling is no fun. It makes sense to want to stop. But you are just starting. Everyone falls at first.",
       "next": "Say, “I’m done today. Can we try again soon?”",
       "close": "Everyone falls when they start."
      }
     }
    }
   }
  },
  {
   "id": "grit-ankle",
   "title": "Halfway around the lake",
   "place": "Lake trail · Saturday evening",
   "text": "You and Dad are training for the neighborhood fun run, and today’s goal is two full loops of the lake trail. Halfway through the first loop, your left ankle starts to hurt each time your foot lands. Dad jogs beside you, smiling. “Look at you go!”",
   "ask": "Your ankle hurts. What do you do?",
   "alt": "On a lake trail at dusk, your dad smiles and talks beside you while you hold your arms tight at your sides.",
   "talk": "When have you felt like you should stop but kept going? How can you tell the difference between hard and hurt?",
   "adult": "dad",
   "scene": {
    "bg": "dusk",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "dad",
      "happy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "pushon",
     "kind": "risky",
     "act": "giveIn",
     "to": 0,
     "label": "Keep running and say nothing so you don’t look like a quitter",
     "impact": "Wanting to finish what you started is a strong thing to want. But pain in a joint is your body asking for a stop, not a test of toughness. Running on it could turn a small ache into weeks of rest.",
     "next": "Stop now and say, “Dad, my ankle hurts. Can we walk?” It is not too late to look after it.",
     "close": "Listening to pain is not the same as giving up."
    },
    {
     "id": "hatethis",
     "kind": "mixed",
     "act": "refuse",
     "to": 0,
     "label": "Stop and say, “Running is the worst. I’m never doing this race”",
     "impact": "Stopping was the right call for your ankle. But Dad only hears that you want to quit, not that you are hurting. He might try to cheer you on instead of checking your ankle, and the whole plan ends on a bad day.",
     "next": "Say the real reason: “I’m not quitting. My ankle hurts, and I think I need to rest it.”",
     "close": "Say what hurts, not just that you are done."
    },
    {
     "id": "tellhim",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Slow to a walk and say, “Dad, my ankle hurts every time I land. Can we stop?”",
     "impact": "Saying exactly what hurts lets Dad help you decide what to do. Resting a sore ankle early is how runners stay able to run. Training can pick up again once it feels better.",
     "next": "Ask Dad to look at it at home, and plan together: “Can we try a shorter run when it stops hurting?”",
     "close": "Rest is part of training, not the end of it."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Dad are training for a fun run. Today the goal is two loops of the lake trail. Halfway through, your ankle starts to hurt every time your foot lands. “Look at you go!” Dad says.",
     "ask": "Your ankle hurts. What do you do?",
     "talk": "How can you tell the difference between something feeling hard and something that hurts?",
     "choices": {
      "pushon": {
       "label": "Keep running and say nothing so you don’t look like a quitter",
       "impact": "Wanting to finish is a good thing. But pain in your ankle is your body asking you to stop. Running on it could make it hurt for weeks.",
       "next": "Stop now and say, “Dad, my ankle hurts. Can we walk?”",
       "close": "Listening to pain is not giving up."
      },
      "hatethis": {
       "label": "Stop and say, “Running is the worst. I’m not doing this race”",
       "impact": "Stopping was right for your ankle. But Dad only hears that you want to quit. He may cheer you on instead of checking your ankle.",
       "next": "Tell him the real reason: “I’m not quitting. My ankle hurts.”",
       "close": "Say what hurts, not just that you are done."
      },
      "tellhim": {
       "label": "Slow down and say, “Dad, my ankle hurts. Can we stop?”",
       "impact": "Now Dad knows what is wrong and can help. Resting a sore ankle early helps it get better. You can train again when it feels okay.",
       "next": "Ask Dad to look at it at home. Then plan a shorter run for when it feels better.",
       "close": "Rest is part of training."
      }
     }
    },
    "early": {
     "text": "You and Dad are running at the lake. You are getting ready for a fun run. Your ankle starts to hurt. Dad says, “You’re doing great!”",
     "ask": "Your ankle hurts. What do you do?",
     "talk": "When did your body tell you to rest?",
     "choices": {
      "pushon": {
       "label": "Keep running and don’t say anything",
       "impact": "You want to finish. That is good. But your ankle hurts. Running more can make it worse.",
       "next": "Stop and say, “Dad, my ankle hurts.”",
       "close": "When it hurts, stop and tell."
      },
      "hatethis": {
       "label": "Stop and say, “No more running!”",
       "impact": "Stopping is good for your ankle. But Dad thinks you are just tired of running. He does not know it hurts.",
       "next": "Say, “My ankle hurts. That’s why I stopped.”",
       "close": "Say what hurts."
      },
      "tellhim": {
       "label": "Say, “Dad, my ankle hurts. Can we stop?”",
       "impact": "Now Dad knows. He can help your ankle. You can run again when it feels better.",
       "next": "Let Dad look at it. Rest, then try again another day.",
       "close": "Resting helps your body get strong."
      }
     }
    }
   }
  },
  {
   "id": "grit-dominoes",
   "title": "Three hundred dominoes",
   "place": "Basement · rainy Saturday",
   "text": "You have spent two hours setting up a domino path that curves all the way around the basement floor. You lean over to place the very last one, and your sleeve brushes a tile. Click, click, click. The whole line falls. Your stomach drops.",
   "ask": "The floor is covered in fallen dominoes. What do you do?",
   "alt": "In a basement on a rainy day, you sit by yourself with your hands over your face.",
   "talk": "What is something you had to start over? What helped you try again?",
   "scene": {
    "bg": "plain",
    "me": [
     "shock",
     "faceHide"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "gaps",
     "kind": "strong",
     "act": "breathe",
     "label": "Take a few slow breaths, then rebuild with a gap every twenty dominoes",
     "impact": "Losing two hours of work is a real letdown, and a few breaths give the sting time to settle. Leaving gaps means one bump can only knock down a small part next time. You start again, and you start smarter.",
     "next": "When the whole path is done, fill the gaps last, one at a time, with your sleeves pushed up.",
     "close": "Starting over can mean starting smarter."
    },
    {
     "id": "rush",
     "kind": "mixed",
     "act": "grab",
     "label": "Grab the dominoes and start rebuilding right away, as fast as you can",
     "impact": "Jumping straight back in shows you really want this. But rushing while you are upset makes shaky hands, and nothing about the setup has changed. One more bump could knock it all down again.",
     "next": "Stop for a minute first. Then change one thing, like leaving gaps so one fall can’t take down everything.",
     "close": "Going again is good. Going again with a plan is better."
    },
    {
     "id": "never",
     "kind": "risky",
     "act": "worry",
     "label": "Flop onto the couch and decide that dominoes are a waste of time",
     "impact": "That sinking feeling is real, and anyone would need a minute. But deciding the whole hobby is a waste turns one bad moment into the end of something you love. The dominoes will still be there tomorrow.",
     "next": "Give yourself a break, then try a smaller path first, just fifty dominoes, to get your spark back.",
     "close": "A setback can be a pause instead of an ending."
    }
   ],
   "levels": {
    "upper": {
     "text": "You spent two hours setting up a long domino path across the basement floor. As you place the last one, your sleeve brushes a tile. Click, click, click. The whole line falls. Your stomach drops.",
     "ask": "The floor is covered in dominoes. What do you do?",
     "talk": "What is something you had to start over? What helped you try again?",
     "choices": {
      "gaps": {
       "label": "Take slow breaths, then rebuild with a gap every twenty dominoes",
       "impact": "A few breaths let the upset settle. The gaps mean one bump can only knock down a small part. You start again, and you start smarter.",
       "next": "When the path is done, fill in the gaps last, one at a time.",
       "close": "Starting over can mean starting smarter."
      },
      "rush": {
       "label": "Grab the dominoes and rebuild as fast as you can",
       "impact": "Jumping back in shows you really want this. But fast, upset hands get shaky. One bump could knock it all down again.",
       "next": "Stop for a minute. Then try leaving gaps, so one fall can’t knock down everything.",
       "close": "Try again, and bring a plan."
      },
      "never": {
       "label": "Flop on the couch and decide dominoes are a waste of time",
       "impact": "That sinking feeling is real. But one bad moment does not have to end something you love. The dominoes will still be there later.",
       "next": "Take a break. Then try a small path first, just fifty dominoes.",
       "close": "A setback can be a pause, not an ending."
      }
     }
    },
    "early": {
     "text": "You set up a long line of dominoes. It took all morning. Your sleeve bumps one. They all fall down! You feel so sad.",
     "ask": "What do you do?",
     "talk": "What did you have to start over?",
     "choices": {
      "gaps": {
       "label": "Take three slow breaths, then build it again with gaps",
       "impact": "The breaths help you calm down. The gaps help too. If one falls, not all of them fall.",
       "next": "Fill in the gaps at the very end.",
       "close": "Start again, and try a new trick."
      },
      "rush": {
       "label": "Build it all again super fast",
       "impact": "You want to try again. That is great. But fast hands shake. They might all fall again.",
       "next": "Rest a minute. Then build slowly, with gaps.",
       "close": "Slow hands work better."
      },
      "never": {
       "label": "Flop on the couch and say, “Never again.”",
       "impact": "You feel sad. That is okay. But you love dominoes. You don’t have to stop forever.",
       "next": "Rest for a bit. Then try a short line.",
       "close": "A sad moment is not the end."
      }
     }
    }
   }
  },
  {
   "id": "grit-words",
   "title": "Grandma’s kitchen words",
   "place": "Grandma’s kitchen · Sunday",
   "text": "Grandma is teaching you the language she grew up speaking, and today it’s the names of things in the kitchen. She has said the word for spoon six times, and it still slips away from you. She says it again, patiently. Your face gets warm.",
   "ask": "Grandma waits for you to try. What do you do?",
   "alt": "In a kitchen, Grandma smiles kindly across the table holding a paper while you rub the back of your neck.",
   "talk": "How do you learn best: by seeing, hearing, moving or drawing? How could you tell someone that?",
   "scene": {
    "bg": "home",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "grandma",
      "caring",
      "hold",
      "paper"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "nod",
     "kind": "mixed",
     "act": "giveIn",
     "to": 0,
     "label": "Nod and repeat after her, hoping she won’t notice the words aren’t sticking",
     "impact": "Staying at the table and trying is kind, and Grandma loves this time with you. But repeating words you can’t hold on to keeps the lesson stuck. She may think her way of teaching works for you when it doesn’t yet.",
     "next": "Be honest with her: “I keep forgetting. Can we try a different way?”",
     "close": "Saying “this isn’t working” helps both of you."
    },
    {
     "id": "bad",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Push your chair back and say, “Can we stop? I’m just bad at languages”",
     "impact": "Feeling stuck after six tries is frustrating, and wanting it to be over makes sense. But calling yourself bad at it could end something Grandma hoped to share with you. One slippery word does not mean you can’t learn.",
     "next": "Tell her how you feel instead: “I’m frustrated. Can we take a break and try it another way?”",
     "close": "Stuck on one word is not the same as bad at it."
    },
    {
     "id": "labels",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Grab sticky notes and say, “Can we label things in here? I learn better when I can see it”",
     "impact": "You figured out what helps you learn and asked for it kindly. Seeing the word on the spoon drawer every day gives your memory something to hold on to. Grandma gets to keep teaching, in a way that works.",
     "next": "Say each label out loud when you use the thing. Next visit, ask Grandma to quiz you by pointing.",
     "close": "When one way doesn’t work, there is usually another."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma is teaching you the language she grew up speaking. Today it’s kitchen words. She has said the word for spoon six times, but you keep forgetting it. Your face gets warm.",
     "ask": "Grandma waits for you to try. What do you do?",
     "talk": "How do you learn best: by seeing, hearing, moving or drawing?",
     "choices": {
      "nod": {
       "label": "Nod and repeat after her, hoping she won’t notice you forgot",
       "impact": "Staying and trying is kind, and Grandma loves this time with you. But the words still aren’t sticking. She doesn’t know her way isn’t working for you.",
       "next": "Tell her, “I keep forgetting. Can we try a different way?”",
       "close": "Saying “this isn’t working” helps you both."
      },
      "bad": {
       "label": "Push back your chair and say, “Can we stop? I’m bad at this”",
       "impact": "Six tries is frustrating, so wanting to stop makes sense. But calling yourself bad at it could end something Grandma wanted to share. One hard word does not mean you can’t learn.",
       "next": "Say, “I’m frustrated. Can we take a break and try another way?”",
       "close": "Stuck on one word is not bad at it."
      },
      "labels": {
       "label": "Grab sticky notes and say, “Can we label things? I learn by seeing”",
       "impact": "You asked for what helps you learn. Seeing the word on the spoon drawer every day helps you remember. Grandma still gets to teach you.",
       "next": "Say each label out loud when you use the thing. Ask Grandma to quiz you by pointing.",
       "close": "When one way doesn’t work, try another."
      }
     }
    },
    "early": {
     "text": "Grandma is teaching you words in her language. She says the word for spoon. You forget it again. Your cheeks get hot.",
     "ask": "What do you do?",
     "talk": "How do you like to learn new things?",
     "choices": {
      "nod": {
       "label": "Nod and say it back, and hope she doesn’t notice",
       "impact": "You keep trying. That is kind. But you still forget the word. Grandma doesn’t know you need help.",
       "next": "Say, “I forgot again. Can we try a new way?”",
       "close": "It’s okay to say, “I don’t get it.”"
      },
      "bad": {
       "label": "Say, “Stop. I’m bad at this.”",
       "impact": "Forgetting feels bad. But you are not bad at this. Grandma wants to share her words with you.",
       "next": "Say, “Can we take a break? Then try again?”",
       "close": "New words take time."
      },
      "labels": {
       "label": "Hand her sticky notes and ask to label things",
       "impact": "Now you see the word on the spoon drawer. Seeing helps you remember. Grandma smiles.",
       "next": "Say each word when you touch the thing.",
       "close": "There is more than one way to learn."
      }
     }
    }
   }
  },
  {
   "id": "grit-rope",
   "title": "Jumping into the rope",
   "place": "School field · recess",
   "text": "Imani and Ximena are turning the long jump rope, and it’s your turn to jump in again. You have missed the timing five times, and the rope keeps slapping your shoes. Three kids are waiting behind you. Your heart is thumping.",
   "ask": "The rope is still turning. What do you do?",
   "alt": "On a school field at recess, one friend reaches out with a smile and another watches curiously while you stand nervously.",
   "talk": "What is a skill you watched other kids do before you could do it yourself? What helped you finally get it?",
   "scene": {
    "bg": "field",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "k7",
      "smile",
      "reach"
     ],
     [
      "k1",
      "curious",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "turn",
     "kind": "mixed",
     "act": "share",
     "to": 0,
     "label": "Say, “You go ahead,” and offer to turn the rope for everyone instead",
     "impact": "Taking a turn at the rope is helpful, and it gives you a break from the pressure. But if you turn every time, you never get the practice you need. The jump stays hard because you stopped trying it.",
     "next": "Turn for a few rounds and watch the rhythm closely. Then say, “Okay, I’m ready to try again.”",
     "close": "Taking a break is fine. Just come back to it."
    },
    {
     "id": "signal",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Ask, “Imani, can you say ‘now’ when it’s time for me to jump in?”",
     "impact": "The timing is the hard part, so asking for a signal gives you a new way to find it. Friends who turn the rope usually know its rhythm well. A clear “now” can turn a guess into a plan.",
     "next": "Watch the rope go around a few times and say “now” out loud with her. Then jump when it feels right.",
     "close": "Asking for help is a way of trying, not stopping."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "to": 0,
     "label": "Laugh, “Jump rope is for little kids anyway,” and walk off",
     "impact": "Laughing it off saves you from missing again in front of everyone, and that feels safer. But it can make your friends feel their game is silly. It also means you stop right when you are learning the rhythm.",
     "next": "Come back next recess and say, “Can I try again? Could you tell me when to jump?”",
     "close": "Walking away from hard things keeps them hard."
    }
   ],
   "levels": {
    "upper": {
     "text": "Imani and Ximena are turning the long jump rope. It’s your turn to jump in again. You have missed five times, and three kids are waiting behind you. Your heart is thumping.",
     "ask": "The rope is still turning. What do you do?",
     "talk": "What is a skill you watched other kids do before you could do it? What helped you get it?",
     "choices": {
      "turn": {
       "label": "Say, “You go ahead,” and offer to turn the rope instead",
       "impact": "Turning the rope helps everyone, and it gives you a break. But if you turn every time, you never get to practice. The jump stays hard.",
       "next": "Turn for a few rounds and watch the rhythm. Then say, “Okay, I’m ready to try.”",
       "close": "A break is fine. Just come back to it."
      },
      "signal": {
       "label": "Ask, “Imani, can you say ‘now’ when I should jump in?”",
       "impact": "The timing is the hard part. A signal gives you a new way to find it. Imani knows the rhythm, so her “now” can really help.",
       "next": "Watch the rope and say “now” with her a few times. Then jump in.",
       "close": "Asking for help is a way of trying."
      },
      "laugh": {
       "label": "Laugh, “Jump rope is for little kids,” and walk off",
       "impact": "Laughing it off saves you from missing again. But it may hurt your friends’ feelings. And you stop right when you are learning.",
       "next": "Next recess, say, “Can I try again? Can you tell me when to jump?”",
       "close": "Walking away keeps hard things hard."
      }
     }
    },
    "early": {
     "text": "Imani and Ximena turn the big jump rope. It’s your turn to jump in. You keep missing. Kids are waiting in line.",
     "ask": "What do you do?",
     "talk": "What is something hard you learned to do?",
     "choices": {
      "turn": {
       "label": "Say, “You go,” and just turn the rope",
       "impact": "Turning the rope is helpful. But then you don’t get to practice. Jumping in stays hard.",
       "next": "Turn for a bit. Then say, “Can I try again?”",
       "close": "Rest, then try again."
      },
      "signal": {
       "label": "Ask, “Can you say ‘now’ when I should jump?”",
       "impact": "Now you know when to jump. Imani helps you. Jumping in gets easier.",
       "next": "Say “now” with her. Then jump in.",
       "close": "It’s okay to ask for help."
      },
      "laugh": {
       "label": "Laugh and say, “This game is for babies”",
       "impact": "You feel better for a minute. But your friends feel sad. And you stop learning to jump.",
       "next": "Say sorry. Then ask to try again next time.",
       "close": "Keep trying, a little at a time."
      }
     }
    }
   }
  },
  {
   "id": "grit-cube",
   "title": "One more twist at bedtime",
   "place": "Bedroom · past bedtime",
   "text": "You have been working on your puzzle cube all evening, and you got two whole sides tonight. Now every twist seems to scramble it worse, and your eyes are stinging. Mom pokes her head in. “Lights out in five minutes, okay?”",
   "ask": "The cube is half done. What do you do?",
   "alt": "In a bedroom at night, Mom stands at the door talking kindly while you rest your chin in your hand, thinking.",
   "talk": "How can you tell when your brain or body needs a rest? What helps you come back to something after a break?",
   "scene": {
    "bg": "room",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "mom",
      "caring",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "notes",
     "kind": "strong",
     "act": "write",
     "to": "solo",
     "label": "Write down the moves that worked, set the cube on your desk, and turn off the light",
     "impact": "Tired eyes and a tired brain make more mistakes, which is why the cube kept getting worse. Writing down what worked keeps tonight’s progress safe. Sleep also helps your brain hold on to what you practiced.",
     "next": "In the morning, read your notes first and pick up right where you left off.",
     "close": "Rest is part of getting better at something."
    },
    {
     "id": "blanket",
     "kind": "risky",
     "act": "hide",
     "to": "solo",
     "label": "Say, “Okay,” then keep twisting under the blanket after Mom leaves",
     "impact": "Being this close to a breakthrough makes it hard to stop. But tired twisting usually undoes the progress you made, and you lose sleep too. Tomorrow you could feel grumpy and be further from solving it.",
     "next": "Put it down now and tell yourself, “It will still be here tomorrow.” Then write down the moves you remember.",
     "close": "Some puzzles are easier to solve after sleep."
    },
    {
     "id": "tenmore",
     "kind": "mixed",
     "act": "ask",
     "to": 0,
     "label": "Ask Mom for “just ten more minutes” and keep twisting",
     "impact": "Asking instead of sneaking is honest, and wanting to finish shows you care. But your eyes are already stinging, and ten more tired minutes might scramble the sides you worked for. Stopping at a good point is a skill too.",
     "next": "Use the minutes to save your progress instead. Write down the moves that worked, then go to sleep.",
     "close": "Stopping on a good note makes it easier to start again."
    }
   ],
   "levels": {
    "upper": {
     "text": "You have been working on your puzzle cube all evening. You solved two whole sides! Now every twist makes it worse, and your eyes sting. Mom pokes her head in. “Lights out in five minutes.”",
     "ask": "The cube is half done. What do you do?",
     "talk": "How can you tell when you need a rest? What helps you come back after a break?",
     "choices": {
      "notes": {
       "label": "Write down the moves that worked, put the cube away, and go to sleep",
       "impact": "A tired brain makes more mistakes, which is why the cube kept getting worse. Your notes keep tonight’s work safe. Sleep helps your brain remember what you learned.",
       "next": "In the morning, read your notes first and start where you stopped.",
       "close": "Rest is part of getting better."
      },
      "blanket": {
       "label": "Say, “Okay,” then keep twisting under the blanket",
       "impact": "It is hard to stop when you are so close. But tired twisting can undo your progress, and you lose sleep. Tomorrow you may feel grumpy.",
       "next": "Put it down and say, “It will be here tomorrow.” Then write down what you remember.",
       "close": "Some puzzles are easier after sleep."
      },
      "tenmore": {
       "label": "Ask Mom for “just ten more minutes” to keep going",
       "impact": "Asking is better than sneaking, and you clearly care. But your eyes already sting. Ten more tired minutes could mess up the sides you solved.",
       "next": "Use a few minutes to write down what worked. Then go to sleep.",
       "close": "Stopping at a good spot helps you start again."
      }
     }
    },
    "early": {
     "text": "You are trying to solve your puzzle cube. You made one side all one color! Now you are very tired. Mom says, “Time for bed soon.”",
     "ask": "What do you do?",
     "talk": "How does your body tell you it needs rest?",
     "choices": {
      "notes": {
       "label": "Draw your cube to remember, then go to bed",
       "impact": "Tired brains make mistakes. Your drawing helps you remember. Sleep helps your brain too.",
       "next": "In the morning, look at your drawing and try again.",
       "close": "Rest helps you get better."
      },
      "blanket": {
       "label": "Keep playing with it under the blanket",
       "impact": "You want to finish. That makes sense. But you are tired. Tired hands mix it up again.",
       "next": "Put it down. Say, “I can try tomorrow.”",
       "close": "Sleep first. Try again later."
      },
      "tenmore": {
       "label": "Ask, “Can I stay up a little more?”",
       "impact": "Asking is good. But you are very tired. More time might mess up your cube.",
       "next": "Put the cube somewhere safe. Then go to bed.",
       "close": "Stop while it is still going well."
      }
     }
    }
   }
  },
  {
   "id": "grit-seeds",
   "title": "Nothing came up",
   "place": "Back porch · after school",
   "text": "Three weeks ago, you helped your little brother Arjun plant bean seeds in paper cups on the back porch. You both watered them every single day. Today you lift the cups, and nothing has come up at all. Arjun’s lip wobbles. “Did we do it wrong?”",
   "ask": "Arjun is looking at you. What do you do?",
   "alt": "On a back porch, your little brother looks down sadly while you shrug beside him.",
   "talk": "What is something you tried that did not work the first time? What did you change when you tried again?",
   "scene": {
    "bg": "plain",
    "me": [
     "sad",
     "shrug"
    ],
    "them": [
     [
      "k2",
      "sad",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "dump",
     "kind": "risky",
     "act": "walk",
     "to": 0,
     "label": "Say, “Gardening is a waste of time,” and dump the cups in the trash",
     "impact": "Three weeks of watering for nothing is a real disappointment, and wanting to be done makes sense. But Arjun learns that when something fails, you throw it away. You both also lose the chance to find out what went wrong.",
     "next": "Sit down with Arjun and say, “I was frustrated. Let’s figure out why they didn’t grow, and try again.”",
     "close": "A try that failed still has something to teach."
    },
    {
     "id": "same",
     "kind": "mixed",
     "act": "share",
     "to": 0,
     "label": "Hand Arjun new seeds and plant them the exact same way right away",
     "impact": "Starting again quickly shows Arjun that you don’t give up, and that matters to him. But if you change nothing, the new seeds might not grow either. Then the disappointment comes twice.",
     "next": "Before you plant, look for clues together: “Was the dirt too wet? Was the porch too shady?” Change one thing.",
     "close": "Starting again works best when something changes."
    },
    {
     "id": "detectives",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Kneel down and say, “Let’s dig one up and be plant detectives,” then plan a new try",
     "impact": "Looking for the reason turns a sad moment into a puzzle you can solve together. Maybe the seeds were planted too deep or got too much water. Arjun learns that a setback is a place to learn, not just a place to quit.",
     "next": "Plant a new batch with one change, like a sunnier spot, and make a chart so you can check them together.",
     "close": "When something fails, get curious before you give up."
    }
   ],
   "levels": {
    "upper": {
     "text": "Three weeks ago, you helped your little brother Arjun plant bean seeds in cups. You both watered them every day. Today nothing has come up at all. Arjun’s lip wobbles. “Did we do it wrong?”",
     "ask": "Arjun is looking at you. What do you do?",
     "talk": "What did you try that didn’t work the first time? What did you change?",
     "choices": {
      "dump": {
       "label": "Say, “Gardening is a waste of time,” and dump the cups",
       "impact": "Three weeks with nothing to show is a real letdown. But Arjun learns to throw things away when they fail. You also miss the chance to find out why.",
       "next": "Sit with Arjun and say, “I was frustrated. Let’s figure out why, and try again.”",
       "close": "A try that failed can still teach you something."
      },
      "same": {
       "label": "Hand Arjun new seeds and plant them the exact same way",
       "impact": "Starting again shows Arjun you don’t give up. But if nothing changes, the new seeds may not grow either. Then you both feel let down twice.",
       "next": "First look for clues. Was the dirt too wet? Too shady? Change one thing.",
       "close": "Start again, but change something."
      },
      "detectives": {
       "label": "Kneel down and say, “Let’s dig one up and be plant detectives!”",
       "impact": "Looking for the reason turns a sad moment into a puzzle. Maybe the seeds were too deep or too wet. Arjun learns that a setback is a time to learn.",
       "next": "Plant new seeds with one change, like a sunnier spot. Check them together each day.",
       "close": "When something fails, get curious."
      }
     }
    },
    "early": {
     "text": "You and your little brother Arjun planted seeds. You watered them every day. Nothing grew. Arjun looks sad. “Did we do it wrong?”",
     "ask": "What do you do?",
     "talk": "What did you try again after it did not work?",
     "choices": {
      "dump": {
       "label": "Say, “I give up,” and throw them away",
       "impact": "You feel let down. That makes sense. But now you can’t find out why. Arjun feels sad too.",
       "next": "Say, “Let’s find out why. Then try again.”",
       "close": "You can learn from a try that didn’t work."
      },
      "same": {
       "label": "Plant new seeds the same way",
       "impact": "Trying again is good. But nothing is different. The new seeds might not grow.",
       "next": "Change one thing. Try a sunny spot.",
       "close": "Try again. Change one thing."
      },
      "detectives": {
       "label": "Say, “Let’s be plant detectives!”",
       "impact": "You look for clues together. Maybe the seeds were too deep. Now you can try a new way.",
       "next": "Plant new seeds in the sun. Check them every day.",
       "close": "When it doesn’t work, look for clues."
      }
     }
    }
   }
  },
  {
   "id": "grit-robot",
   "title": "The robot turns left again",
   "place": "Science lab · robot club",
   "text": "Your robot club has been building a little robot car for two weeks, and the showcase is on Friday. For the sixth time today, it turns left when it should go straight. Your teammate Bao drops into a chair. “Let’s just quit,” he groans.",
   "ask": "Bao is ready to give up. What do you do?",
   "alt": "In a science lab, your teammate holds his head in his hands and your club leader looks over thoughtfully while you rest your chin in your hand.",
   "talk": "When has a group you were in wanted to give up? What helped you keep going, or what do you wish you had tried?",
   "adult": "teacher",
   "scene": {
    "bg": "lab",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k11",
      "overwhelmed",
      "headHold"
     ],
     [
      "teacher",
      "thinking",
      "chin"
     ]
    ]
   },
   "choices": [
    {
     "id": "hopeless",
     "kind": "risky",
     "act": "giveIn",
     "to": 0,
     "label": "Sigh, “Yeah, it’s hopeless,” and start packing up the parts",
     "impact": "After six tries, agreeing with Bao is easy, and it takes the pressure off for now. But quitting together means nobody finds out what is wrong. Two weeks of work could end one small fix away from working.",
     "next": "Unpack one piece and say, “Let’s give it ten more minutes and test just one thing.”",
     "close": "Giving up together is still giving up."
    },
    {
     "id": "onething",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Say, “Let’s change one thing at a time and write down what happens”",
     "impact": "Changing everything at once makes it hard to tell what helped. Testing one thing at a time turns a mess into small steps. It also gives Bao something to do besides feel stuck.",
     "next": "Start with the wheels and check whether one is looser than the other. If you are still stuck, ask Mr. Osei, “Can you look at how we’re testing?”",
     "close": "Big problems often break into small ones."
    },
    {
     "id": "alone",
     "kind": "mixed",
     "act": "help",
     "to": 0,
     "label": "Tell Bao to take a break and try to fix the whole thing by yourself",
     "impact": "Giving Bao a rest is thoughtful, and your drive to keep going is real. But doing it all alone wears you out fast, and Bao may stop feeling like part of the team. Two tired brains with a plan usually beat one.",
     "next": "Give the break a time limit: “Rest five minutes, then let’s test the wheels together.”",
     "close": "Keeping going works better when you don’t carry it alone."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your robot club has been building a robot car for two weeks. The showcase is Friday. For the sixth time today, it turns left instead of going straight. Your teammate Bao groans. “Let’s just quit.”",
     "ask": "Bao wants to give up. What do you do?",
     "talk": "When has your group wanted to give up? What helped you keep going?",
     "choices": {
      "hopeless": {
       "label": "Say, “Yeah, it’s hopeless,” and pack up the parts",
       "impact": "Agreeing with Bao is easy after six tries. But if you quit together, nobody finds out what is wrong. You might be one small fix away.",
       "next": "Unpack one piece and say, “Ten more minutes. Let’s test one thing.”",
       "close": "Giving up together is still giving up."
      },
      "onething": {
       "label": "Say, “Let’s change one thing at a time and write down what happens”",
       "impact": "Changing everything at once makes it hard to know what helped. One change at a time turns a big mess into small steps. Bao gets a job too.",
       "next": "Check the wheels first. If you are still stuck, ask Mr. Osei to look at your tests.",
       "close": "Big problems break into small steps."
      },
      "alone": {
       "label": "Tell Bao to rest and try to fix it all by yourself",
       "impact": "Letting Bao rest is kind, and you want to keep going. But doing it alone wears you out. Bao may feel left out of the team.",
       "next": "Say, “Rest five minutes. Then let’s test the wheels together.”",
       "close": "Keep going, but not all alone."
      }
     }
    },
    "early": {
     "text": "You and Bao are building a robot car at robot club. It keeps turning the wrong way. Bao puts his head down. “Let’s quit,” he says.",
     "ask": "What do you do?",
     "talk": "When did you and a friend keep trying together?",
     "choices": {
      "hopeless": {
       "label": "Say, “Okay, let’s quit,” and put it away",
       "impact": "Quitting feels easier. But you never find out what is wrong. The robot stays stuck.",
       "next": "Say, “Let’s try one more thing.”",
       "close": "Try one more time together."
      },
      "onething": {
       "label": "Say, “Let’s fix one thing at a time.”",
       "impact": "One small thing is easier to fix. You and Bao both have a job. The robot gets better.",
       "next": "Check the wheels first. Ask Mr. Osei if you get stuck.",
       "close": "Big jobs get easier in small steps."
      },
      "alone": {
       "label": "Tell Bao to rest and fix it all by yourself",
       "impact": "Letting Bao rest is kind. But fixing it alone is a lot. Bao feels left out.",
       "next": "Say, “Rest a minute. Then let’s fix it together.”",
       "close": "Keep going together."
      }
     }
    }
   }
  },
  {
   "id": "grit-streak",
   "title": "Day one, again",
   "place": "Kitchen table · Tuesday morning",
   "text": "You were trying to draw something every day for fifty days, and the chart on the fridge said thirty-one. Then yesterday got busy, and you forgot. Now the chart has a gap, and your sketchbook sits open to a blank page. Your shoulders sag.",
   "ask": "The pencil is right there. What do you do?",
   "alt": "At a kitchen table, you sit alone looking down at a blank page with a pencil in your hand.",
   "talk": "Have you ever had a habit or a streak that broke? What helped you start again, or what could help next time?",
   "scene": {
    "bg": "home",
    "me": [
     "down",
     "hold",
     "pencil"
    ],
    "them": [],
    "extra": "table"
   },
   "choices": [
    {
     "id": "monday",
     "kind": "mixed",
     "act": "think",
     "label": "Decide to start fresh next Monday, when the week feels new",
     "impact": "Wanting a clean start is a natural feeling, and you haven’t given up on drawing. But waiting for the perfect day can stretch on, and the habit gets harder to pick back up. Today is already a fine day to begin.",
     "next": "Do a tiny drawing now, even a one-minute sketch, and call it “Day one, again.”",
     "close": "The best restart day is usually today."
    },
    {
     "id": "ruined",
     "kind": "risky",
     "act": "refuse",
     "label": "Close the sketchbook and say, “Well, the streak’s ruined. What’s the point?”",
     "impact": "Losing a streak you worked hard for really stings. But the thirty-one drawings still happened, and your hand learned from every one. Quitting because of one missed day throws away much more than one day.",
     "next": "Look at your first drawing and your newest one side by side. Then start a new streak with something small today.",
     "close": "Missing one day doesn’t erase the days you showed up."
    },
    {
     "id": "today",
     "kind": "strong",
     "act": "write",
     "label": "Draw something small right now and write “Day one, again” at the top",
     "impact": "Starting again right away keeps the habit alive while it is still strong. A small drawing counts, and it gets you past the blank page. Thirty-one days of practice are still in your hands.",
     "next": "Pick a set time for drawing each day, like right after breakfast, so one busy day doesn’t knock it out.",
     "close": "Starting again is a skill you can practice too."
    }
   ],
   "levels": {
    "upper": {
     "text": "You were drawing something every day for fifty days. The chart on the fridge says thirty-one. Then yesterday got busy, and you forgot. Now there is a gap, and your sketchbook is open to a blank page.",
     "ask": "The pencil is right there. What do you do?",
     "talk": "Have you ever missed a day of something you were practicing? How did you start again?",
     "choices": {
      "monday": {
       "label": "Decide to start fresh next Monday, when the week is new",
       "impact": "A clean start sounds nice, and you still like drawing. But waiting for a perfect day can go on and on. Today is a fine day to begin.",
       "next": "Do a tiny drawing now, even for one minute. Call it “Day one, again.”",
       "close": "The best day to restart is usually today."
      },
      "ruined": {
       "label": "Close the sketchbook and say, “The streak is ruined. What’s the point?”",
       "impact": "Losing your streak really stings. But those thirty-one drawings still happened, and your hand learned from each one. One missed day doesn’t undo that.",
       "next": "Look at your first drawing and your newest one. Then start again with something small.",
       "close": "One missed day doesn’t erase the rest."
      },
      "today": {
       "label": "Draw something small now and write “Day one, again” at the top",
       "impact": "Starting right away keeps the habit going. A small drawing counts, and it gets you past the blank page. Your practice is still in your hands.",
       "next": "Pick a set time to draw each day, like right after breakfast.",
       "close": "Starting again is something you can practice too."
      }
     }
    },
    "early": {
     "text": "You draw a picture every day. You get a sticker on your chart. Yesterday you forgot! Now your chart has a gap. You feel sad.",
     "ask": "What do you do?",
     "talk": "What do you like to practice every day?",
     "choices": {
      "monday": {
       "label": "Say, “I’ll start again next week”",
       "impact": "You still want to draw. That is good. But next week is far away. You can start today.",
       "next": "Draw one small picture right now.",
       "close": "Today is a good day to start again."
      },
      "ruined": {
       "label": "Close your book and say, “I quit drawing”",
       "impact": "Missing a day feels bad. But you drew so many pictures. One missed day is okay.",
       "next": "Look at your old pictures. Then draw a new one.",
       "close": "One missed day is okay."
      },
      "today": {
       "label": "Draw a small picture right now",
       "impact": "You start again right away. Small pictures count. Your chart gets a new sticker.",
       "next": "Draw at the same time each day, like after breakfast.",
       "close": "You can always start again."
      }
     }
    }
   }
  }
 ]
});
