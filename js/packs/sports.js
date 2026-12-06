/* ChoiceLabs — Sportsmanship and competition (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js sports */
CRData.pack({
 "topic": "sports",
 "scenarios": [
  {
   "id": "sports-bee",
   "title": "One letter off",
   "place": "School library · spelling bee final",
   "text": "It is down to you and Ingrid in the school spelling bee. You spell “rhythm” with one letter wrong, and the bell dings. Ingrid gets it right and wins. Everyone claps as she turns to you with her hand out. Your eyes sting, because you knew that word.",
   "ask": "Ingrid’s hand is out. What do you do?",
   "alt": "In a library, a classmate smiles and holds out her hand to you while you stand stiffly, stung by the loss.",
   "talk": "What helps you when you lose something you really wanted to win? What do you want the winner to do?",
   "scene": {
    "bg": "library",
    "me": [
     "stung",
     "tense"
    ],
    "them": [
     [
      "k3",
      "smile",
      "offer"
     ]
    ]
   },
   "choices": [
    {
     "id": "walk",
     "kind": "risky",
     "act": "walk",
     "label": "Walk straight back to your seat without looking at her",
     "impact": "Losing by one letter in front of everyone hurts, and wanting to get away is normal. But Ingrid is left standing with her hand out, and the whole room sees it. Her big moment gets a little smaller, and that is not what you meant.",
     "next": "Find her before the day ends. Say, “Sorry I walked off. I was upset about my word. You spelled really well. Congratulations.”",
     "close": "The sting fades fast. How you treated the winner lasts longer."
    },
    {
     "id": "quick",
     "kind": "mixed",
     "act": "ignore",
     "label": "Shake her hand fast and mutter, “I knew that word, though”",
     "impact": "You stayed and shook hands, which took effort when you were hurting. But the muttered line makes her win sound like your slip and not her spelling. She may walk away feeling a bit less proud than she should.",
     "next": "Keep the handshake and swap the words. “Congratulations” is enough. Save “I knew that word” for the ride home with someone who gets it.",
     "close": "You can be disappointed and still let her have her moment."
    },
    {
     "id": "congrats",
     "kind": "strong",
     "act": "kind",
     "label": "Shake her hand, look at her and say, “Congratulations. You earned it”",
     "impact": "It costs you something to say it while your eyes still sting, and that is why it means so much. Ingrid gets to enjoy her win, and you get through a hard moment in a way you can feel good about. You are still allowed to be sad about your word.",
     "next": "Let yourself be sad later with someone you trust. Then look up the word once more, so it is yours for good next time.",
     "close": "Losing well is a skill, and you just practiced it."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is down to you and Ingrid in the school spelling bee. You spell “rhythm” with one wrong letter, and the bell dings. Ingrid spells it right and wins. Everyone claps. She turns to you and holds out her hand. Your eyes sting.",
     "ask": "Ingrid’s hand is out. What do you do?",
     "talk": "What helps you when you lose something you really wanted to win?",
     "choices": {
      "walk": {
       "label": "Walk back to your seat without looking at her",
       "impact": "Losing by one letter hurts, and you want to get away. But Ingrid is left with her hand out, and everyone sees it. That can hurt her on her big day.",
       "next": "Find her later today. Say, “Sorry I walked off. I was upset. You spelled really well.”",
       "close": "The sting goes away. How you treat the winner lasts."
      },
      "quick": {
       "label": "Shake fast and mutter, “I knew that word, though”",
       "impact": "You stayed and shook her hand, and that was hard. But your words make her win sound like your mistake. Her big moment may feel smaller.",
       "next": "Keep the handshake and change the words. Just say, “Congratulations.” Talk about your word later at home.",
       "close": "You can feel sad and still let her have her moment."
      },
      "congrats": {
       "label": "Shake her hand and say, “Congratulations. You earned it”",
       "impact": "It is hard to say that when your eyes sting. That is why it means a lot. Ingrid gets to enjoy her win, and you can feel good about how you acted.",
       "next": "Be sad later with someone you trust. Then look up the word, so you know it next time.",
       "close": "Losing well is a skill. You just practiced it."
      }
     }
    },
    "early": {
     "place": "Library · spelling game",
     "text": "Your class plays a spelling game. It is down to you and Ingrid. You miss your word. Ingrid gets it right and wins. She holds out her hand. You feel sad.",
     "ask": "Ingrid’s hand is out. What do you do?",
     "talk": "How do you feel when you lose a game?",
     "choices": {
      "walk": {
       "label": "Walk away and do not look at her",
       "impact": "Losing feels bad, and you want to go. But Ingrid’s hand is still out. Now she feels sad too.",
       "next": "Go back. Say, “Sorry I walked off. Good job, Ingrid.”",
       "close": "The sad feeling will not last long."
      },
      "quick": {
       "label": "Shake fast and say, “I knew that word”",
       "impact": "You shook her hand. That was hard to do. But your words make her win feel small.",
       "next": "Next time, just say, “Good job, Ingrid.”",
       "close": "You can be sad and still be kind."
      },
      "congrats": {
       "label": "Shake her hand and say, “Good job! You won”",
       "impact": "Ingrid feels happy and proud. You were kind at a hard time. You can still feel sad after.",
       "next": "Tell a grown-up you feel sad. Then learn the word.",
       "close": "Losing kindly is hard. You did it."
      }
     }
    }
   }
  },
  {
   "id": "sports-call",
   "title": "Safe or out?",
   "place": "Softball field · last inning",
   "text": "Last inning, tie game. You slide into home and feel your foot touch the plate before the tag. “Out!” the umpire calls. Your team groans, and Coach Ferreira holds up a hand from the dugout. Your heart pounds, and you are sure you were safe.",
   "ask": "The umpire has made the call. What do you do?",
   "alt": "On a sports field, your coach holds up a calming hand while you stand with clenched fists, angry, under a small storm cloud.",
   "talk": "Think of a time a call or a decision went against you. What did you do with the angry feeling?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "angry",
     "fists"
    ],
    "them": [
     [
      "coach",
      "caring",
      "stop"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "argue",
     "kind": "risky",
     "act": "yell",
     "to": "solo",
     "label": "Jump up and shout, “No way! I was safe! Are you even watching?”",
     "impact": "When you are sure you were safe, shouting feels like standing up for the truth. But umpires almost never change a call because a player yells. You could be sent to the bench, and your team may lose its focus right when it needs it.",
     "next": "Go back and say, “Sorry I yelled. I was frustrated.” Next time, let Coach Ferreira do the asking. That is a coach’s job.",
     "close": "You can’t change the call. You can choose what you do next."
    },
    {
     "id": "breathe",
     "kind": "strong",
     "act": "breathe",
     "label": "Take one slow breath, jog to the dugout and grab your glove",
     "impact": "You may well have been right, and the call still stands. A slow breath gives the anger somewhere to go, so it doesn’t come out at the umpire. When your team sees you move on, it is easier for them to get ready for the next play too.",
     "next": "If it still bothers you after the game, ask Coach, “Did you see that play at home? What should I do when I think a call is wrong?”",
     "close": "The next play is the one you can still change."
    },
    {
     "id": "grumble",
     "kind": "mixed",
     "act": "worry",
     "label": "Say nothing on the field, then tell the whole dugout, “That umpire robbed us”",
     "impact": "Holding your tongue on the field took real control, and it kept you in the game. But complaining in the dugout spreads the anger around. Soon the whole team may be thinking about the umpire and not about the next three outs.",
     "next": "Say it once to get it out: “I thought I was safe.” Then turn it around: “Okay. Three outs. Let’s get them.”",
     "close": "Anger passed along the bench doesn’t shrink. It grows."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is the last inning of a tie game. You slide into home. You feel your foot touch the plate before the tag. “Out!” the umpire calls. Coach Ferreira holds up a hand. Your heart pounds. You are sure you were safe.",
     "ask": "The umpire has made the call. What do you do?",
     "talk": "Has a call ever gone against you? What did you do with the angry feeling?",
     "choices": {
      "argue": {
       "label": "Jump up and shout, “No way! I was safe!”",
       "impact": "You are sure you were safe, so you want to shout. But umpires almost never change a call because of yelling. You might have to sit out, and your team needs you.",
       "next": "Say, “Sorry I yelled. I was upset.” Next time, let Coach Ferreira ask about the call.",
       "close": "You can’t change the call. You can choose what you do next."
      },
      "breathe": {
       "label": "Take a slow breath and jog back to the dugout",
       "impact": "Maybe you were safe, but the call stays. A slow breath helps the anger pass. Your team sees you move on, so they can get ready too.",
       "next": "After the game, ask Coach, “What should I do when I think a call is wrong?”",
       "close": "The next play is the one you can still change."
      },
      "grumble": {
       "label": "Stay quiet on the field, then complain to the whole dugout",
       "impact": "You did not yell at the umpire, and that took control. But complaining spreads the anger. Soon the whole team is thinking about the umpire, not the game.",
       "next": "Say it once: “I thought I was safe.” Then say, “Okay. Let’s get three outs.”",
       "close": "Complaining makes anger bigger, not smaller."
      }
     }
    },
    "early": {
     "place": "Ball field · kickball game",
     "text": "You play kickball. You run to home base as fast as you can. You think you are safe. A grown-up calls, “Out!” Coach Ferreira holds up a hand. You feel mad.",
     "ask": "The call is “Out.” What do you do?",
     "talk": "What do you do when you feel mad in a game?",
     "choices": {
      "argue": {
       "label": "Shout, “No! I was safe!”",
       "impact": "You feel sure you were safe. But yelling does not change the call. You may have to sit out.",
       "next": "Say, “Sorry I yelled. I was mad.”",
       "close": "Yelling does not change the call."
      },
      "breathe": {
       "label": "Take a slow breath and go sit down",
       "impact": "The call stays the same. Your slow breath helps the mad feeling pass. Now you are ready to play again.",
       "next": "After the game, ask Coach, “Was I safe? What should I do?”",
       "close": "Breathe. Then play the next one."
      },
      "grumble": {
       "label": "Stay quiet, then tell your team it was not fair",
       "impact": "You did not yell. That is good. But now your whole team feels mad too.",
       "next": "Say it one time. Then say, “Let’s keep playing!”",
       "close": "Say it once. Then let it go."
      }
     }
    }
   }
  },
  {
   "id": "sports-boardgame",
   "title": "The last roll",
   "place": "Living room · family game night",
   "text": "It is game night, and your little brother Tomás has been ahead all evening. Then you roll a six, pass him on the very last turn and win. Grandma claps. Tomás stares at the board, and his chin starts to wobble. A victory dance is bubbling up in your legs.",
   "ask": "You won, and Tomás is close to tears. What do you do?",
   "alt": "In a living room, your little brother pouts behind a table with his arms crossed while Grandma smiles kindly beside him.",
   "talk": "What does a good winner do? How do you like people to act when they beat you?",
   "scene": {
    "bg": "home",
    "me": [
     "happy",
     "raise"
    ],
    "them": [
     [
      "k2",
      "pout",
      "crossed"
     ],
     [
      "grandma",
      "smile",
      "together"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "goodgame",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Good game. You almost had me the whole time. Rematch?”",
     "impact": "You still get to enjoy the win, and Tomás hears that he played well, which is true. A loss stings less when the winner respects how close it was. He is more likely to want to play with you again next week.",
     "next": "Let him pick who goes first in the rematch. If he wins that one, say “Good game” in just the same way.",
     "close": "A win feels better when people still want to play you."
    },
    {
     "id": "dance",
     "kind": "risky",
     "act": "joke",
     "label": "Jump up and dance. “Boom! I crushed you at the very end!”",
     "impact": "Winning on the last turn is exciting, and wanting to celebrate is natural. But a dance right in front of Tomás makes his sadness part of your fun. He may storm off, and game night could end with nobody wanting to play.",
     "next": "Sit back down and say, “Sorry, I got carried away. You led almost the whole game. Want a rematch?”",
     "close": "Be glad that you won, not glad that he lost."
    },
    {
     "id": "letwin",
     "kind": "mixed",
     "act": "share",
     "label": "Offer a rematch and quietly lose on purpose so he feels better",
     "impact": "It is kind to notice his feelings and want to fix them. But kids can usually tell when someone lets them win, and it can feel like being babied. He also misses the chance to find out that losing is something he can get through.",
     "next": "Play the rematch for real, and be generous in other ways. Tell him one smart move he made, or teach him a trick you use.",
     "close": "Respect means playing your real game, kindly."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is game night. Your little brother Tomás has been ahead the whole game. Then you roll a six, pass him on the last turn and win. Grandma claps. Tomás stares at the board, and his chin wobbles. You feel like dancing.",
     "ask": "You won, and Tomás is almost crying. What do you do?",
     "talk": "What does a good winner do? How do you want others to act when they beat you?",
     "choices": {
      "goodgame": {
       "label": "Say, “Good game. You almost had me. Rematch?”",
       "impact": "You still get to enjoy your win. Tomás hears that he played well, and that is true. Losing stings less when the winner is kind.",
       "next": "Let him pick who goes first next time. If he wins, say “Good game” the same way.",
       "close": "A win feels better when people still want to play with you."
      },
      "dance": {
       "label": "Jump up and dance. “Boom! I crushed you!”",
       "impact": "Winning on the last turn is exciting. But dancing in front of Tomás makes his sad feeling bigger. He may storm off, and game night could be over.",
       "next": "Sit down and say, “Sorry, I got carried away. You were ahead almost the whole game.”",
       "close": "Be glad you won, not glad he lost."
      },
      "letwin": {
       "label": "Play again and lose on purpose so he feels better",
       "impact": "It is kind to care about his feelings. But kids can often tell when someone lets them win. It can make him feel like a baby.",
       "next": "Play the next game for real. Then tell him one smart move he made.",
       "close": "Play your real game, and be kind about it."
      }
     }
    },
    "early": {
     "text": "It is game night. Your little brother Tomás is winning. Then you roll a six. You pass him and win! Grandma claps. Tomás looks sad. You want to dance.",
     "ask": "You won. Tomás is sad. What do you do?",
     "talk": "How should a winner act? How should a loser act?",
     "choices": {
      "goodgame": {
       "label": "Say, “Good game! You almost won. Play again?”",
       "impact": "You are still happy you won. Tomás hears that he played well. He wants to play again.",
       "next": "Let Tomás go first in the next game.",
       "close": "Kind winners get to play again."
      },
      "dance": {
       "label": "Jump up and dance. “I beat you!”",
       "impact": "Winning is fun. But your dance makes Tomás more sad. He may not want to play.",
       "next": "Say, “Sorry. You played a good game.”",
       "close": "Be happy you won. Be kind too."
      },
      "letwin": {
       "label": "Play again and lose on purpose",
       "impact": "You care how Tomás feels. That is kind. But he can tell, and he feels little.",
       "next": "Play for real. Tell him, “That was a smart move!”",
       "close": "Play your best, and be kind."
      }
     }
    }
   }
  },
  {
   "id": "sports-chess",
   "title": "Just lucky",
   "place": "Room 14 · chess club at lunch",
   "text": "At chess club, you finally beat Arjun, who has won your last five games. You planned that trap for three moves. Arjun tips his king over and says, “You just got lucky. I wasn’t even trying.” Two other players look up. Your chest goes tight.",
   "ask": "Arjun says your win was luck. What do you say?",
   "alt": "In a classroom, a classmate sits behind a table with his arms crossed, annoyed, while you stand across from him, stung.",
   "talk": "What is it like to play with someone who is a sore loser? Have you ever been one yourself?",
   "scene": {
    "bg": "classroom",
    "me": [
     "stung",
     "down"
    ],
    "them": [
     [
      "k5",
      "annoyed",
      "crossed"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "fireback",
     "kind": "risky",
     "act": "yell",
     "label": "Snap, “Lucky? You walked right into my trap. Maybe you’re just not that good”",
     "impact": "You earned that win, so hearing it called luck stings, and wanting to set the record straight makes sense. But hitting back turns a chess game into a fight about who is better. Arjun may dig in, and your win gets buried under the argument.",
     "next": "Cool it down: “That came out harsh. I’m sorry. I did plan that trap, though. I can show you how it works if you want.”",
     "close": "You don’t have to win the argument to keep the win."
    },
    {
     "id": "agree",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Shrug and say, “Yeah, probably just luck,” to keep things calm",
     "impact": "Wanting peace with a friend who is upset is a kind instinct, and it does cool things down. But it isn’t true, and it erases three moves of real planning. Arjun may also learn that sulking gets him out of losing.",
     "next": "Stay calm and stay honest: “I think you’re frustrated. I planned that one, and you’ve beaten me five times. Good game.”",
     "close": "Being kind to him doesn’t mean being unfair to yourself."
    },
    {
     "id": "letgo",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Good game. You’ve beaten me five times, so I needed that one. Play again?”",
     "impact": "You don’t argue about luck, and you don’t give your win away either. Reminding Arjun of his five wins gives him a way to feel okay without you taking the bait. Sore feelings usually fade quickly when nobody feeds them.",
     "next": "Set up the pieces and let the next game do the talking. If he says it again, tell him once, “I worked for that win,” and leave it there.",
     "close": "You know how you won. That is enough."
    }
   ],
   "levels": {
    "upper": {
     "text": "At chess club, you finally beat Arjun. He has won your last five games. You planned your trap for three moves. Arjun tips over his king and says, “You just got lucky. I wasn’t even trying.” Your chest feels tight.",
     "ask": "Arjun says your win was luck. What do you say?",
     "talk": "What is it like to play with a sore loser? Have you ever been one?",
     "choices": {
      "fireback": {
       "label": "Snap, “Lucky? Maybe you’re just not that good”",
       "impact": "You earned that win, so his words sting. But snapping back turns a chess game into a fight. Arjun will probably argue more, and your win gets lost.",
       "next": "Say, “That came out mean. I’m sorry. I did plan that trap. Want me to show you?”",
       "close": "You don’t have to win the argument to keep the win."
      },
      "agree": {
       "label": "Shrug and say, “Yeah, probably just luck”",
       "impact": "You want to keep the peace, and that is kind. But it isn’t true. You planned that trap, and Arjun may learn that sulking works.",
       "next": "Stay calm and tell the truth. “I planned that one. You’ve beaten me five times. Good game.”",
       "close": "Be kind to him and fair to yourself."
      },
      "letgo": {
       "label": "Say, “Good game. You’ve beaten me five times. Play again?”",
       "impact": "You don’t argue about luck, and you don’t give your win away. Hearing about his five wins helps Arjun feel okay. Sore feelings fade when nobody feeds them.",
       "next": "Set up the pieces again. If he keeps saying it, tell him once, “I worked for that win.”",
       "close": "You know how you won. That is enough."
      }
     }
    },
    "early": {
     "place": "Classroom · game time",
     "text": "You play checkers with Arjun. He wins almost every time. Today you win! Arjun pushes the board away. He says, “You just got lucky.” You feel hurt.",
     "ask": "Arjun says it was luck. What do you say?",
     "talk": "How do you feel when a friend is mad about losing?",
     "choices": {
      "fireback": {
       "label": "Say, “You are just bad at this game!”",
       "impact": "His words hurt you. So you say mean words back. Now you are both mad.",
       "next": "Say, “Sorry. That was mean. Good game.”",
       "close": "Mean words do not fix a hurt."
      },
      "agree": {
       "label": "Say, “Okay. It was just luck”",
       "impact": "Arjun calms down. But it is not true. You played well, and you won.",
       "next": "Say, “I played hard. You did too. Good game.”",
       "close": "You can be kind and tell the truth."
      },
      "letgo": {
       "label": "Say, “Good game. You win a lot. Play again?”",
       "impact": "You do not fight about luck. Arjun starts to feel better. Soon you two can play again.",
       "next": "Set up the board. Play one more game.",
       "close": "You know you played well."
      }
     }
    }
   }
  },
  {
   "id": "sports-bench",
   "title": "Still on the bench",
   "place": "School gym · second set",
   "text": "It is the second set of your volleyball match, and you have not played a single point. Coach Nakamura calls for a sub, and it is Delphine again, not you. Your warm-up jacket is still zipped. You practiced hard all week, and your stomach sinks.",
   "ask": "The match goes on without you. What do you do?",
   "alt": "In a gym, your coach studies a paper, thinking, while you stand nearby with your arms wrapped around yourself, feeling down.",
   "talk": "When have you had to wait for your turn to play or perform? What made the waiting easier or harder?",
   "adult": "coach",
   "scene": {
    "bg": "plain",
    "me": [
     "down",
     "hug"
    ],
    "them": [
     [
      "coach",
      "thinking",
      "hold",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "slump",
     "kind": "risky",
     "act": "silent",
     "label": "Slide to the end of the bench, stare at the floor and stop watching",
     "impact": "Feeling left out after a week of hard practice is real, and you can’t just switch it off. But coaches notice the bench too. If you get called in suddenly, you won’t know the score or the rotation, and that makes it harder to play well.",
     "next": "Sit up, find the score and call out one good thing to a teammate. It is the fastest way back into the match from where you are.",
     "close": "You are on the team for every point, even the ones you watch."
    },
    {
     "id": "ready",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Stay ready and cheer, then ask Coach after the match what to work on",
     "impact": "Cheering keeps you inside the match, so you are ready the second your name is called. Asking afterward, when Coach has time to think, shows you want to earn your minutes. You also leave with something you can actually practice.",
     "next": "After the match, try, “Coach, I want to play more. What is one thing I should work on?” Then practice that one thing this week.",
     "close": "A good question can open a door that sulking can’t."
    },
    {
     "id": "now",
     "kind": "mixed",
     "act": "calm",
     "to": "adult",
     "label": "Walk over in the middle of the set and say, “Coach, when do I get to go in?”",
     "impact": "Speaking up for yourself takes courage, and Coach does need to know you want to play. But in the middle of a set, a coach is tracking six players and the score. The question can sound like a complaint, and you probably won’t get a real answer.",
     "next": "Hold the same question until after the match, and make it about getting better: “What would help me earn more time on the court?”",
     "close": "A fair question lands better at the right time."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is the second set of your volleyball match. You have not played one point yet. Coach Nakamura calls for a sub. It is Delphine again, not you. You practiced hard all week. Your stomach sinks.",
     "ask": "The match goes on without you. What do you do?",
     "talk": "When have you had to wait for your turn to play? What made waiting easier?",
     "choices": {
      "slump": {
       "label": "Slide down the bench, stare at the floor and stop watching",
       "impact": "Feeling left out after a week of practice hurts. But coaches watch the bench too. If you get called in, you won’t know the score or where to stand.",
       "next": "Sit up and find the score. Then call out one good thing to a teammate.",
       "close": "You are on the team for every point, even the ones you watch."
      },
      "ready": {
       "label": "Stay ready and cheer, then ask Coach later what to work on",
       "impact": "Cheering keeps you in the match, so you are ready when your name is called. Asking later shows Coach you want to earn your turn.",
       "next": "After the match, say, “Coach, I want to play more. What should I work on?”",
       "close": "A good question can open a door."
      },
      "now": {
       "label": "Walk over right now and say, “Coach, when do I go in?”",
       "impact": "Speaking up takes courage, and Coach should know you want to play. But Coach is busy watching the match right now. It can sound like complaining.",
       "next": "Save your question for after the match. Ask, “What would help me earn more time?”",
       "close": "A good question needs a good time."
      }
     }
    },
    "early": {
     "place": "Gym · game day",
     "text": "Your team has a game today. You sit on the bench. You wait and wait. Coach Nakamura picks Delphine to go in, not you. You feel sad.",
     "ask": "You are still on the bench. What do you do?",
     "talk": "Is it hard to wait for your turn? What helps?",
     "choices": {
      "slump": {
       "label": "Look at the floor and stop watching",
       "impact": "Waiting is hard, and you feel sad. But now you miss the game. You will not be ready for your turn.",
       "next": "Sit up tall. Watch the game. Cheer for a friend.",
       "close": "You are on the team, even on the bench."
      },
      "ready": {
       "label": "Cheer for your team, then ask Coach later",
       "impact": "Cheering keeps you part of the game. Coach sees you are ready. Later, Coach has time to talk.",
       "next": "After the game, ask, “Coach, how can I get better?”",
       "close": "Cheer now. Ask later."
      },
      "now": {
       "label": "Go ask Coach now, “When is my turn?”",
       "impact": "It is good to say you want to play. But Coach is busy with the game. Coach cannot talk now.",
       "next": "Wait until the game is over. Then ask Coach.",
       "close": "Ask at a good time."
      }
     }
    }
   }
  },
  {
   "id": "sports-tryout",
   "title": "Your name, not hers",
   "place": "Gym hallway · team list day",
   "text": "The soccer team list is taped to the gym door, and your name is on it. Your best friend Maribel is reading beside you. Her name is not there. Behind you, kids who made it start cheering. Your happy feeling gets tangled up with a heavy one.",
   "ask": "Maribel didn’t make the team. What do you do?",
   "alt": "In a school hallway, your best friend stands with her arms at her sides, looking sad, while you rub the back of your neck.",
   "talk": "Have you ever gotten something a friend wanted too? How did you handle your good news around them?",
   "scene": {
    "bg": "hall",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k9",
      "sad",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "sorry",
     "kind": "strong",
     "act": "help",
     "label": "Put your cheering on hold and say, “I’m really sorry. That stinks. Want to walk home together?”",
     "impact": "You don’t pretend you aren’t glad, and you don’t rub it in either. Maribel gets a friend standing next to her at a hard moment, which matters more than any perfect words. Your own celebrating can wait an hour.",
     "next": "Celebrate later with your family. In a few days, ask Maribel, “Want to kick a ball around at the park on Saturday?” and let her decide.",
     "close": "Your good news and her bad news can both be true."
    },
    {
     "id": "cheer",
     "kind": "risky",
     "act": "joke",
     "label": "Spin around and join the cheering, high-fiving everyone who made it",
     "impact": "You worked hard for this, and wanting to shout is natural. But Maribel is right there, and the noise can feel like it is about her not making it. She may slip away and feel alone on a hard day.",
     "next": "Find her today and say, “I got excited and didn’t think. I’m sorry you didn’t make it. I’d still love to practice with you.”",
     "close": "You can celebrate and still notice who is hurting."
    },
    {
     "id": "hush",
     "kind": "mixed",
     "act": "hide",
     "label": "Hide how happy you are and say, “It’s no big deal. I’ll probably just sit on the bench”",
     "impact": "Toning down your excitement shows you care about Maribel. But brushing off your news isn’t quite honest, and she may see through it. Shrinking your joy doesn’t really help her. Knowing you are on her side does.",
     "next": "Be honest and kind at the same time: “I’m happy I made it, and I’m sad you didn’t. Want to walk home together?”",
     "close": "You don’t have to shrink your news to be a good friend."
    }
   ],
   "levels": {
    "upper": {
     "text": "The soccer team list is on the gym door. Your name is on it! Your best friend Maribel is reading next to you. Her name is not there. Kids behind you start cheering. You feel happy and sad at the same time.",
     "ask": "Maribel didn’t make the team. What do you do?",
     "talk": "Have you ever gotten something a friend wanted too? What did you do?",
     "choices": {
      "sorry": {
       "label": "Say, “I’m really sorry. That stinks. Want to walk home together?”",
       "impact": "You don’t pretend you aren’t glad, and you don’t rub it in. Maribel has a friend next to her on a hard day. Your cheering can wait a little.",
       "next": "Celebrate later at home. In a few days, ask her to kick a ball around at the park.",
       "close": "Your good news and her bad news can both be true."
      },
      "cheer": {
       "label": "Turn around and join the cheering with the kids who made it",
       "impact": "You worked hard, so wanting to cheer makes sense. But Maribel is right there. The noise can make her feel even more left out.",
       "next": "Find her today. Say, “Sorry I got so loud. I’m sad you didn’t make it.”",
       "close": "You can celebrate and still notice who is hurting."
      },
      "hush": {
       "label": "Hide your happy feeling and say, “It’s no big deal”",
       "impact": "Being quiet about it shows you care about Maribel. But it is a big deal to you, and she may know that. What helps her most is knowing you are on her side.",
       "next": "Say both things: “I’m happy I made it. I’m sad you didn’t. Want to walk home together?”",
       "close": "You don’t have to hide good news to be a good friend."
      }
     }
    },
    "early": {
     "title": "One ribbon",
     "place": "School hall · after the contest",
     "text": "Your class has a jump rope contest. You win a ribbon! Your best friend Maribel does not get one. She looks sad. Kids cheer for you.",
     "ask": "Maribel feels sad. What do you do?",
     "talk": "What can you do when a friend feels sad?",
     "choices": {
      "sorry": {
       "label": "Say, “I’m sorry, Maribel. Want to play?”",
       "impact": "You still have your ribbon. Maribel has a friend with her. She feels a little better.",
       "next": "Later, jump rope with her at recess.",
       "close": "Happy and sad can come at the same time."
      },
      "cheer": {
       "label": "Jump up and down with the kids who cheer",
       "impact": "You feel so happy. That is fine. But Maribel feels left out and more sad.",
       "next": "Go to her. Say, “Sorry. I want to be with you.”",
       "close": "Be happy, and look for who is sad."
      },
      "hush": {
       "label": "Hide your ribbon and say, “It’s no big deal”",
       "impact": "You care how Maribel feels. That is kind. But hiding your ribbon does not help her.",
       "next": "Say, “I’m sorry you feel sad. Want to play?”",
       "close": "You do not have to hide good news."
      }
     }
    }
   }
  },
  {
   "id": "sports-shin",
   "title": "Off your shin",
   "place": "Park field · Saturday pickup game",
   "text": "It is a pickup soccer game at the park, with no referee. The ball glances off your shin and rolls over the sideline. Ji-ho, on the other team, didn’t see it. “Whose ball?” he asks. Your teammates shout, “Ours!” and your face goes warm.",
   "ask": "Ji-ho is waiting for an answer. What do you say?",
   "alt": "On a sports field, a kid from the other team holds the ball and looks confused while you stand stiffly nearby.",
   "talk": "Is it harder to play fair when nobody is watching? What helps you do it anyway?",
   "scene": {
    "bg": "field",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "k11",
      "confused",
      "hold",
      "ball"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "ours",
     "kind": "risky",
     "act": "lie",
     "label": "Go along with your team and say, “Off you. Our ball”",
     "impact": "Your team wants the ball, and nobody saw it, so it feels like a small thing. But games with no referee only work when players call things honestly. If Ji-ho figures it out, he may stop trusting your calls.",
     "next": "Fix it before the throw-in: “Wait, sorry. It actually hit me last. Your ball.”",
     "close": "It’s never too late in the game to make it right."
    },
    {
     "id": "redo",
     "kind": "mixed",
     "act": "ask",
     "label": "Say, “I’m not sure. Want to just do a drop ball?”",
     "impact": "A drop ball sounds fair, and it keeps the game moving without a fight. But you are sure, and saying you aren’t hides what happened. Ji-ho’s team loses a throw-in it really earned.",
     "next": "Say what you know: “It touched me last. Your ball.” Being clear now makes it easier for everyone else to be honest too.",
     "close": "If you know the answer, say it plainly."
    },
    {
     "id": "theirs",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “It came off me. Your ball,” even though your team groans",
     "impact": "Your team may groan, but you gave up one throw-in, not the game. Ji-ho learns he can trust your calls, which usually keeps a game calmer. When a close call goes your way later, people will believe you.",
     "next": "If a teammate grumbles, keep it light: “It hit me. We’ll get it back.” Then hustle back on defense.",
     "close": "A game with no referee runs on honest calls."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are playing soccer at the park, and there is no referee. The ball bounces off your leg and rolls out. Ji-ho, on the other team, didn’t see it. “Whose ball?” he asks. Your teammates yell, “Ours!” Your face feels warm.",
     "ask": "Ji-ho is waiting. What do you say?",
     "talk": "Is it harder to play fair when nobody is watching? Why?",
     "choices": {
      "ours": {
       "label": "Go along with your team and say, “Our ball”",
       "impact": "Your team wants the ball, and nobody saw. It feels like a small thing. But games with no referee only work when everyone is honest.",
       "next": "Fix it now: “Wait, sorry. It hit me last. Your ball.”",
       "close": "It’s never too late in the game to make it right."
      },
      "redo": {
       "label": "Say, “I’m not sure. Let’s just do it over”",
       "impact": "Doing it over stops a fight. But you are sure, so it isn’t quite honest. Ji-ho’s team loses a ball they earned.",
       "next": "Say what you know: “It touched me last. Your ball.”",
       "close": "If you know the answer, say it plainly."
      },
      "theirs": {
       "label": "Say, “It hit me. Your ball,” even if your team groans",
       "impact": "Your team might groan for a second. But it is one throw-in, not the whole game. Ji-ho learns he can trust you, and the game stays fair.",
       "next": "If a teammate grumbles, say, “It hit me. We’ll get it back.” Then keep playing hard.",
       "close": "A game with no referee runs on honest calls."
      }
     }
    },
    "early": {
     "title": "Who touched it?",
     "place": "Park · soccer with friends",
     "text": "You play soccer at the park. No grown-up is calling the game. The ball hits your leg and rolls out. Ji-ho asks, “Whose ball?” Your team yells, “Ours!”",
     "ask": "The ball hit you last. What do you say?",
     "talk": "Is it hard to be fair when no one is looking?",
     "choices": {
      "ours": {
       "label": "Say, “Our ball!” just like your team",
       "impact": "Your team is happy. But it is not true. Now the game is not fair.",
       "next": "Say, “Wait. It hit me. It is your ball.”",
       "close": "You can fix it right away."
      },
      "redo": {
       "label": "Say, “I don’t know. Let’s do it over”",
       "impact": "Doing it over stops a fight. But you do know. The ball hit you.",
       "next": "Say, “It hit me. Your ball.”",
       "close": "Say what you know."
      },
      "theirs": {
       "label": "Say, “It hit me. Your ball”",
       "impact": "Your team is sad for a bit. But the game is fair. Ji-ho knows he can trust you.",
       "next": "Run back and keep playing hard.",
       "close": "Fair games are the most fun."
      }
     }
    }
   }
  },
  {
   "id": "sports-showoff",
   "title": "Just give it to me",
   "place": "Rec center gym · Thursday league game",
   "text": "Your teammate Kalani has scored eight points and keeps showing off. When Amara misses an open shot, Kalani laughs and says, “Just give it to me. You guys can’t shoot.” Amara stares at her sneakers. Your team is winning, but your jaw is tight.",
   "ask": "Your team huddles for a timeout. What do you do?",
   "alt": "In a gym, one teammate smirks and points while another looks down, embarrassed, and you stand with your arms crossed.",
   "talk": "Have you played with someone who shows off? What helps a team play well together?",
   "scene": {
    "bg": "plain",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "k10",
      "smirk",
      "point"
     ],
     [
      "k7",
      "embarrassed",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "freeze",
     "kind": "risky",
     "act": "refuse",
     "label": "Decide to stop passing to Kalani for the rest of the game",
     "impact": "After what she said, wanting Kalani to feel left out is understandable. But freezing her out hurts the whole team, Amara included. Kalani may also blame everyone else if the game slips away.",
     "next": "Pass to whoever is open, Kalani too. Answer her words with words: “Hey, we’re a team. Ease up on Amara.”",
     "close": "Payback on the court usually costs the whole team."
    },
    {
     "id": "word",
     "kind": "strong",
     "act": "calm",
     "label": "Tell Kalani quietly, “You’re playing great. Ease up on Amara, though. We need her”",
     "impact": "Starting with something true and kind makes Kalani more likely to listen and less likely to get defensive. Saying it quietly means nobody is embarrassed. Amara also learns that someone on the team has her back.",
     "next": "Back on the court, pass to Amara when she is open and say, “Next one’s yours.” A teammate’s trust can help her shake off the miss.",
     "close": "A team plays best when everyone feels part of it."
    },
    {
     "id": "lift",
     "kind": "mixed",
     "act": "help",
     "to": 1,
     "label": "Say nothing to Kalani, but tell Amara, “Shake it off. That was a good look”",
     "impact": "Lifting Amara up is a kind move, and she will probably remember it. But Kalani’s put-downs keep going, and the next teammate who misses may hear the same thing. The problem itself is still on the court.",
     "next": "Keep encouraging Amara, and add one calm line to Kalani: “Hey, ease up. We’re all on the same team.”",
     "close": "Comfort helps. Speaking up can stop the next one."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your teammate Kalani has scored eight points and keeps showing off. Amara misses an open shot. Kalani laughs and says, “Just give it to me. You guys can’t shoot.” Amara looks at the floor. Your jaw feels tight.",
     "ask": "Your team huddles for a timeout. What do you do?",
     "talk": "Have you played with someone who shows off? What helps a team get along?",
     "choices": {
      "freeze": {
       "label": "Stop passing to Kalani for the rest of the game",
       "impact": "Wanting Kalani to feel left out makes sense after what she said. But not passing to her hurts the whole team, Amara too.",
       "next": "Pass to whoever is open. Then say to Kalani, “Hey, ease up on Amara.”",
       "close": "Payback on the court hurts the whole team."
      },
      "word": {
       "label": "Tell Kalani quietly, “You’re playing great. Ease up on Amara, though”",
       "impact": "You start with something true and kind, so Kalani is more likely to listen. You say it quietly, so nobody is embarrassed. Amara sees that you have her back.",
       "next": "Pass to Amara when she is open and say, “Next one’s yours.”",
       "close": "A team plays best when everyone feels part of it."
      },
      "lift": {
       "label": "Say nothing to Kalani, but tell Amara, “Shake it off”",
       "impact": "Cheering Amara up is kind, and she will remember it. But Kalani keeps putting people down. The next kid who misses may hear it too.",
       "next": "Keep cheering Amara on. Then tell Kalani, “Hey, we’re all on the same team.”",
       "close": "Helping is good. Speaking up can help even more."
      }
     }
    },
    "early": {
     "place": "Gym · ball game",
     "text": "You play ball with your team. Kalani makes a lot of baskets. Amara misses one. Kalani laughs and says, “You can’t shoot!” Amara looks sad.",
     "ask": "Your team takes a break. What do you do?",
     "talk": "What makes someone a good teammate?",
     "choices": {
      "freeze": {
       "label": "Do not pass the ball to Kalani anymore",
       "impact": "You are mad at Kalani. That makes sense. But now your whole team plays worse.",
       "next": "Pass to anyone who is open. Tell Kalani, “Be nice.”",
       "close": "Being mean back hurts the team."
      },
      "word": {
       "label": "Tell Kalani, “Nice shots. Please be kind to Amara”",
       "impact": "Kalani hears something nice first. So she listens. Amara knows you are on her side.",
       "next": "Pass to Amara. Say, “You can do it!”",
       "close": "Good teams are kind to each other."
      },
      "lift": {
       "label": "Tell Amara, “It’s okay,” but say nothing to Kalani",
       "impact": "Amara feels better. That is kind. But Kalani may say mean things again.",
       "next": "Also tell Kalani, “Please be kind.”",
       "close": "Helping is good. Speaking up helps too."
      }
     }
    }
   }
  },
  {
   "id": "sports-artcontest",
   "title": "Just the hands",
   "place": "Kitchen table · night before the art contest",
   "text": "Your drawing for the library art contest is due tomorrow. The rules say kids must work alone. Your big sister Mariko leans over it. “The hands look off,” she says. “Give me the pencil. Five minutes and it could win.” You stare at the hands you drew.",
   "ask": "Mariko is reaching for your pencil. What do you do?",
   "alt": "In a kitchen, your big sister smiles and reaches across the table while you hold your pencil, unsure.",
   "talk": "Why do contests have rules about doing your own work? When is help okay, and when is it not?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "hold",
     "pencil"
    ],
    "them": [
     [
      "k8",
      "smile",
      "reach"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "mine",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “Thanks, but it has to be all mine,” and keep the pencil",
     "impact": "The drawing may not be perfect, but every line is yours, so whatever happens is yours too. The rule keeps the contest fair for every kid who entered. Mariko meant well, and a friendly “no thanks” keeps things kind.",
     "next": "After the contest, ask her, “Will you teach me how you draw hands?” That way her skill helps you next time, fair and square.",
     "close": "A ribbon only means something if the work is yours."
    },
    {
     "id": "handover",
     "kind": "risky",
     "act": "giveIn",
     "label": "Hand her the pencil. Nobody at the library will ever know",
     "impact": "Wanting your drawing to look its best is natural, and she really is good. But the drawing would no longer be only yours, and the other kids followed the rule. If it wins, the ribbon may feel strange to look at.",
     "next": "It’s not too late. Erase her part, draw it again yourself and tell her, “Thanks, but I need it to be mine.”",
     "close": "Your own wobbly lines beat someone else’s perfect ones."
    },
    {
     "id": "trace",
     "kind": "mixed",
     "act": "share",
     "label": "Let her draw one hand on scrap paper, then copy it onto yours",
     "impact": "Wanting to learn from her is a good instinct, and you would still hold the pencil. But copying her hand tonight still bends the rule, because the shape is hers. You also miss the chance to figure it out yourself.",
     "next": "Look at your own hand and draw what you really see. Save her lessons for after the contest.",
     "close": "Learn from her after the contest, not during it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your drawing for the library art contest is due tomorrow. The rules say kids must work alone. Your big sister Mariko looks at it. “The hands look off,” she says. “Give me the pencil. I can fix it fast.” You stare at the hands you drew.",
     "ask": "Mariko reaches for your pencil. What do you do?",
     "talk": "Why do contests have rules about doing your own work?",
     "choices": {
      "mine": {
       "label": "Say, “Thanks, but it has to be all mine,” and keep the pencil",
       "impact": "Your drawing may not be perfect, but it is all yours. The rule keeps the contest fair for everyone. Mariko meant well, so a friendly “no thanks” is enough.",
       "next": "After the contest, ask her, “Will you teach me how to draw hands?”",
       "close": "A prize only means something if the work is yours."
      },
      "handover": {
       "label": "Give her the pencil. Nobody will ever know",
       "impact": "You want your drawing to look great, and she is really good. But then it isn’t all yours. The other kids followed the rule.",
       "next": "Erase her part and draw it again yourself. Tell her, “I need it to be mine.”",
       "close": "Your own lines are better than borrowed ones."
      },
      "trace": {
       "label": "Let her draw a hand on scrap paper, then copy it",
       "impact": "Wanting to learn from her is a good idea. But copying her drawing tonight still bends the rule. The shape is hers, not yours.",
       "next": "Look at your own hand and draw what you see. Ask her for tips after the contest.",
       "close": "Learn from her after the contest, not during it."
      }
     }
    },
    "early": {
     "place": "Kitchen table · after dinner",
     "text": "You made a picture for a library contest. The rule is to do it all by yourself. Your big sister Mariko says, “I can fix the hands. Give me the pencil.”",
     "ask": "What do you tell Mariko?",
     "talk": "Why is it fair to do your own work?",
     "choices": {
      "mine": {
       "label": "Say, “No, thanks. I want it to be all mine”",
       "impact": "Your picture is all yours. That is fair to the other kids. You can be proud of it.",
       "next": "After the contest, ask Mariko to show you how to draw hands.",
       "close": "Your own work is the best kind."
      },
      "handover": {
       "label": "Give her the pencil to fix it",
       "impact": "You want a nice picture. But now part of it is not yours. That is not fair to the other kids.",
       "next": "Draw that part again by yourself.",
       "close": "Your own lines are the best lines."
      },
      "trace": {
       "label": "Let her draw a hand, then copy it",
       "impact": "You want to learn. That is good. But it is still her hand, not yours.",
       "next": "Look at your own hand. Draw what you see.",
       "close": "Learn from her after the contest."
      }
     }
    }
   }
  },
  {
   "id": "sports-handshake",
   "title": "The handshake line",
   "place": "Soccer field · after the final whistle",
   "text": "Your team just lost to the Hawks, and their striker, Greta, teased you all game. Now the teams are lining up to shake hands. Your teammate Yesenia tugs your sleeve. “Let’s skip it,” she whispers. “They don’t deserve it.” Your face is still hot.",
   "ask": "The line is starting. What do you do?",
   "alt": "On a sports field, your teammate stands with her arms crossed, annoyed, while a player from the other team smirks nearby.",
   "talk": "Why do teams shake hands after a game, even a hard one? How do you act when someone has been rude to you?",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k1",
      "annoyed",
      "crossed"
     ],
     [
      "k12",
      "smirk",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "limp",
     "kind": "mixed",
     "act": "silent",
     "to": 1,
     "label": "Go through the line but stare at the ground and say nothing",
     "impact": "Showing up for the line was the right call, and it wasn’t easy after that game. But a silent, limp handshake still sends a message. Greta may take it as proof that her teasing got to you.",
     "next": "Next time, look up and say two words: “Good game.” You are saying it about the game, not about her teasing.",
     "close": "Two words can end a hard game on your terms."
    },
    {
     "id": "skip",
     "kind": "risky",
     "act": "walk",
     "label": "Walk off the field with Yesenia and skip the line",
     "impact": "After a whole game of teasing, skipping the line feels fair, and Yesenia is on your side. But the handshake is about the game, not about Greta. Walking off may end up being what people remember about your team.",
     "next": "Head back while the line is still going and ask Yesenia, “Come with me? It takes one minute.” Then say “Good game” to everyone.",
     "close": "Being a good sport doesn’t depend on the other team being one."
    },
    {
     "id": "shake",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Tell Yesenia, “Come on, it’s one minute,” and say “Good game” to every player, Greta too",
     "impact": "Greta’s teasing was not okay, and you don’t have to pretend it was. But shaking her hand shows that her words didn’t decide how you act. Yesenia may follow you, and your team leaves the field with its head up.",
     "next": "If the teasing still bugs you later, tell your coach about it. Then let it go and start thinking about the next game.",
     "close": "You decide how you leave the field, not the other team."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your team just lost to the Hawks. Their striker, Greta, teased your team the whole game. Now both teams line up to shake hands. Your teammate Yesenia whispers, “Let’s skip it. They don’t deserve it.” Your face still feels hot.",
     "ask": "The line is starting. What do you do?",
     "talk": "Why do teams shake hands after a game? How do you act when someone was rude to you?",
     "choices": {
      "limp": {
       "label": "Go through the line, but look down and say nothing",
       "impact": "Going through the line was the right thing, and it wasn’t easy. But a silent handshake still shows you are upset. Greta may think her teasing worked.",
       "next": "Next time, look up and say, “Good game.” You mean the game, not her teasing.",
       "close": "Two words can end a hard game well."
      },
      "skip": {
       "label": "Walk off the field with Yesenia and skip the line",
       "impact": "After all that teasing, skipping feels fair. But the handshake is about the game, not about Greta. Walking off may be what people remember.",
       "next": "Go back while the line is still going. Ask Yesenia, “Come with me? It’s quick.”",
       "close": "Be a good sport, even when the other team isn’t."
      },
      "shake": {
       "label": "Say, “Come on, it’s quick,” and tell every player “Good game,” Greta too",
       "impact": "Greta’s teasing wasn’t okay, and you don’t have to pretend it was. Shaking hands shows her words didn’t decide how you act. Your team leaves with heads up.",
       "next": "If the teasing still bugs you later, tell your coach. Then think about the next game.",
       "close": "You decide how you leave the field."
      }
     }
    },
    "early": {
     "place": "Soccer field · end of the game",
     "text": "Your team lost the soccer game. Greta on the other team teased you all game. Now it is time to shake hands. Yesenia says, “Let’s not.”",
     "ask": "Time to shake hands. What do you do?",
     "talk": "Why do we say “good game” at the end?",
     "choices": {
      "limp": {
       "label": "Shake hands but look down and say nothing",
       "impact": "You went to shake hands. That was good. But you look mad, and Greta can tell.",
       "next": "Next time, look up. Say, “Good game.”",
       "close": "Two words can end a game well."
      },
      "skip": {
       "label": "Walk away with Yesenia and skip it",
       "impact": "You feel mad at Greta. That makes sense. But the other kids played fair, and they get no handshake.",
       "next": "Go back. Say, “Good game,” to each kid.",
       "close": "Be kind, even when others are not."
      },
      "shake": {
       "label": "Say “Good game” to each kid, even Greta",
       "impact": "Greta’s teasing was not nice. But you stay kind. You and your team feel proud.",
       "next": "Tell your coach about the teasing later.",
       "close": "You choose how you act."
      }
     }
    }
   }
  }
 ]
});
