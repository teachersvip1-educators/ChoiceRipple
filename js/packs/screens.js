/* ChoiceLabs — Screen time and gaming (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js screens */
CRData.pack({
 "topic": "screens",
 "scenarios": [
  {
   "id": "screens-timer",
   "title": "The timer beeps first",
   "place": "Living room · Tuesday evening",
   "text": "You’ve been stuck on the last level all week, and tonight you finally reach the final gate. Then the kitchen timer beeps. “That’s your hour,” Mom calls. “Save it and come set the table.” Your hands are sweaty on the controller. You’re so close.",
   "ask": "Mom is waiting in the kitchen. What do you do?",
   "alt": "In a living room, Mom calls to you with one hand out while you hold a game controller and look nervous.",
   "talk": "What makes it hard to stop a game or a show when time is up? What helps you stop?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "hold",
     "controller"
    ],
    "them": [
     [
      "mom",
      "neutral",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "save",
     "kind": "strong",
     "act": "calm",
     "label": "Save, set the controller down, and say, “Coming. Could you warn me five minutes early next time?”",
     "impact": "Stopping right at the good part is hard, and you did it anyway. The level will still be there tomorrow. Asking for a five-minute warning gives you time to reach a save point instead of getting cut off.",
     "next": "Tomorrow, start your hour with the last level so you have the most time for it. Set your own reminder a few minutes before the timer.",
     "close": "The game will wait for you. It’s good at waiting."
    },
    {
     "id": "onesec",
     "kind": "risky",
     "act": "ignore",
     "label": "Call back, “One sec!” and keep playing until you beat it",
     "impact": "Wanting to finish something you’ve worked on all week makes sense. But one second can turn into ten minutes, and Mom is left waiting with the plates. Next time she might be less willing to stretch the rules.",
     "next": "Pause now and go help. Then say, “Sorry I kept you waiting. Can I get a five-minute warning next time so I can save?”",
     "close": "Keeping your word about time helps you get more of it."
    },
    {
     "id": "thump",
     "kind": "mixed",
     "act": "silent",
     "label": "Turn it off, drop the controller on the couch, and set the table without a word",
     "impact": "You stopped on time, and that matters. But the thump and the silence tell Mom you’re upset without telling her why. She may not know you were one move from the end.",
     "next": "Once you’ve cooled down, use words: “I was right at the last part. That was really hard to stop.”",
     "close": "Stopping on time counts, even on a grumpy night."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’ve tried to beat the last level all week. Tonight you finally reach the end. Then the kitchen timer beeps. “That’s your hour,” Mom calls. “Save it and come set the table.” You are so close.",
     "ask": "Mom is waiting in the kitchen. What do you do?",
     "talk": "What makes it hard to stop a game or a show when time is up? What helps you stop?",
     "choices": {
      "save": {
       "label": "Save, put it down, and say, “Coming. Can you warn me early next time?”",
       "impact": "Stopping at the best part is hard, and you did it. The level will be there tomorrow. A five-minute warning gives you time to save.",
       "next": "Tomorrow, play the last level first so you have the most time for it.",
       "close": "The game will wait for you."
      },
      "onesec": {
       "label": "Call back, “One sec!” and keep playing until you win",
       "impact": "You worked hard on this level, so wanting to finish makes sense. But one second turns into ten minutes. Mom is left waiting with the plates.",
       "next": "Pause now and go help. Say, “Sorry I made you wait. Can I get a warning next time?”",
       "close": "Keeping your word about time helps you get more of it."
      },
      "thump": {
       "label": "Turn it off, drop the controller, and set the table without a word",
       "impact": "You stopped on time, and that matters. But the thump tells Mom you’re upset without saying why. She may not know how close you were.",
       "next": "Later, use words. “I was right at the end. That was really hard to stop.”",
       "close": "Stopping on time counts, even when you’re grumpy."
      }
     }
    },
    "early": {
     "text": "You are almost at the end of your game. Then the timer beeps. Mom says, “Time’s up. Come help me set the table.” You are so close!",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What helps you stop a game when time is up?",
     "choices": {
      "save": {
       "label": "Stop and say, “Coming! Can you warn me next time?”",
       "impact": "Stopping is hard, and you did it. The game will be there tomorrow. A warning helps you get ready.",
       "next": "Tomorrow, play the hard part first.",
       "close": "The game can wait for you."
      },
      "onesec": {
       "label": "Say, “One more minute!” and keep playing",
       "impact": "You want to finish. That makes sense. But one minute gets long. Mom has to wait.",
       "next": "Stop now and go help. Say, “Sorry I made you wait.”",
       "close": "Stop when time is up."
      },
      "thump": {
       "label": "Stop, but drop the controller with a thump",
       "impact": "You stopped. That is good. But Mom does not know why you are mad.",
       "next": "Use words. Say, “It was hard to stop.”",
       "close": "Say how you feel with words."
      }
     }
    }
   }
  },
  {
   "id": "screens-tractor",
   "title": "The golden tractor button",
   "place": "Back seat of the car · road trip",
   "text": "You’re in the back seat on the long drive to Aunt Inés’s house, playing a farm game on the family tablet. A pop-up flashes: “Golden tractor! Buy now!” Dad’s card is saved on the tablet, so one tap would buy it. Your thumb hovers over the button.",
   "ask": "Nobody is watching the screen. What do you do?",
   "alt": "In the back seat of a car, you look curiously at a tablet in your hands while bright message bubbles pop up.",
   "talk": "Have you ever seen a game ask you to spend real money? How do you decide what is worth buying?",
   "adult": "dad",
   "scene": {
    "bg": "plain",
    "me": [
     "curious",
     "phone",
     "phone"
    ],
    "them": [],
    "extra": "chat"
   },
   "choices": [
    {
     "id": "tap",
     "kind": "risky",
     "act": "phone",
     "label": "Tap it. It’s only five dollars, and you can pay Dad back later",
     "impact": "Five dollars can feel small, and the tractor looks great. But it’s Dad’s money spent without asking, and he may find out from the bill instead of from you. Small buys also add up fast, because the next one is just as easy.",
     "next": "Tell Dad now, before he finds it: “I bought a tractor in the game with your card. I’m sorry. Can I pay you back from my allowance?”",
     "close": "Asking first is easier than explaining later."
    },
    {
     "id": "askdad",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Ask, “Dad, the game wants real money for a tractor. Could I spend my own allowance on it?”",
     "impact": "Asking puts the choice with the person whose card it is. Dad might say yes, no, or “let’s talk about it at home.” Either way, he knows you won’t spend his money behind his back, and that makes him trust you more.",
     "next": "If the answer is no, ask together whether the card can come off the tablet so nobody taps it by accident.",
     "close": "Real money is real, even inside a game."
    },
    {
     "id": "close",
     "kind": "mixed",
     "act": "refuse",
     "label": "Close the pop-up and keep playing, without saying anything about the saved card",
     "impact": "Saying no to the tractor took real self-control. But Dad’s card is still one tap away, and the game will ask again tomorrow. Your little sister could tap it next time without knowing what it means.",
     "next": "Tell Dad, “The game keeps asking me to buy things, and your card is saved on it. Can we take it off?”",
     "close": "Saying no once is good. Making the next no easier is even better."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re in the back seat on a long drive, playing a farm game on the family tablet. A pop-up flashes: “Golden tractor! Buy now!” Dad’s card is saved on the tablet. One tap would buy it.",
     "ask": "Nobody is watching the screen. What do you do?",
     "talk": "Has a game ever asked you to spend real money? How do you decide what is worth it?",
     "choices": {
      "tap": {
       "label": "Tap it. It’s only five dollars, and you can pay Dad back",
       "impact": "Five dollars seems small, and the tractor looks great. But it’s Dad’s money, and you didn’t ask. He may find out from the bill instead of from you.",
       "next": "Tell Dad now: “I bought a tractor with your card. I’m sorry. Can I pay you back?”",
       "close": "Asking first is easier than explaining later."
      },
      "askdad": {
       "label": "Ask, “Dad, the game wants real money. Can I use my allowance for it?”",
       "impact": "It’s Dad’s card, so the choice is his. He might say yes or no. Either way, he knows you won’t spend his money without asking.",
       "next": "If he says no, ask if the card can come off the tablet so nobody taps it by mistake.",
       "close": "Real money is real, even inside a game."
      },
      "close": {
       "label": "Close the pop-up and keep playing, but don’t mention the card",
       "impact": "Saying no to the tractor took self-control. But the card is still saved, and the game will ask again. Your little sister could tap it next time.",
       "next": "Tell Dad, “The game keeps asking me to buy things. Can we take your card off?”",
       "close": "Saying no once is good. Making it easier next time is better."
      }
     }
    },
    "early": {
     "text": "You play a farm game on the tablet in the car. A big button says, “Buy a gold tractor!” Dad’s card is saved on the tablet. One tap would buy it.",
     "ask": "What do you do?",
     "talk": "Has a game ever asked you to buy something?",
     "choices": {
      "tap": {
       "label": "Tap the button and buy the tractor",
       "impact": "The tractor looks fun. But that is Dad’s money. You did not ask him first.",
       "next": "Tell Dad now. Say, “I bought a tractor. I’m sorry.”",
       "close": "Ask before you spend money."
      },
      "askdad": {
       "label": "Ask, “Dad, can I buy a tractor in my game?”",
       "impact": "It is Dad’s money, so he gets to choose. He knows he can trust you. That feels good.",
       "next": "If he says no, play with the things you have.",
       "close": "Game money is real money."
      },
      "close": {
       "label": "Close the button and keep playing",
       "impact": "You did not buy it. That is good. But the button will come back. Someone else could tap it.",
       "next": "Tell Dad, “My game keeps asking me to buy things.”",
       "close": "Tell Dad about tricky buttons."
      }
     }
    }
   }
  },
  {
   "id": "screens-midnight",
   "title": "Episode four, still awake",
   "place": "Your bedroom · school night, 11:15",
   "text": "It’s 11:15 on a school night. You meant to watch one episode of your baking show in bed, and now the fourth one is starting on its own. Your eyes sting, and you have a science quiz first period. The house is quiet.",
   "ask": "The next episode is starting. What do you do?",
   "alt": "In a dark bedroom at night, you look at a glowing tablet in your hands with an uneasy face.",
   "talk": "What helps you put a screen away at night? How do you feel the next day when you stay up too late?",
   "scene": {
    "bg": "room",
    "me": [
     "uneasy",
     "phone",
     "phone"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "keep",
     "kind": "risky",
     "act": "phone",
     "label": "Turn the brightness down and keep watching. You can rest on the bus",
     "impact": "The show is relaxing, and late at night can feel like time that’s all yours. But your brain needs sleep to hold on to what you studied. Tomorrow’s quiz, and your mood, will probably feel the cost.",
     "next": "Stop at the end of this episode and put the tablet across the room. Tomorrow, pick a stop time before you press play.",
     "close": "Sleep is part of getting ready for tomorrow."
    },
    {
     "id": "pillow",
     "kind": "mixed",
     "act": "hide",
     "label": "Turn it off but keep it under your pillow, just in case you can’t fall asleep",
     "impact": "Turning it off is a real step. But with the tablet right there, it’s easy to grab it again the minute you feel restless. Lots of people end up back on a screen this way without meaning to.",
     "next": "Get up once more and set it on a charger outside your room, where reaching it takes a walk.",
     "close": "Out of reach makes it easier to stay off."
    },
    {
     "id": "charger",
     "kind": "strong",
     "act": "read",
     "label": "Plug the tablet in across the room and read a few pages of a book until you’re sleepy",
     "impact": "Stopping in the middle of a run of episodes takes effort. A book is calmer for your eyes and your brain than a bright screen, so sleep usually comes sooner. You’ll walk into the quiz more awake.",
     "next": "Make it a habit: tablet on the charger at the same time every school night, and a book by the bed.",
     "close": "The next episode will still be there after a good night’s sleep."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s late on a school night. You meant to watch one baking show in bed. Now the fourth one is starting by itself. Your eyes sting, and you have a spelling test tomorrow. The house is quiet.",
     "ask": "The next show is starting. What do you do?",
     "talk": "What helps you put a screen away at night? How do you feel after a late night?",
     "choices": {
      "keep": {
       "label": "Turn the screen down low and keep watching",
       "impact": "The show is relaxing, and staying up feels fun. But your brain needs sleep to remember your spelling words. Tomorrow could feel long and grumpy.",
       "next": "Stop after this show and put the tablet across the room. Next time, pick a stop time first.",
       "close": "Sleep helps you get ready for tomorrow."
      },
      "pillow": {
       "label": "Turn it off but keep it under your pillow, just in case",
       "impact": "Turning it off is a good step. But with the tablet so close, it’s easy to grab it again. Lots of people end up back on the screen this way.",
       "next": "Get up and put it on the charger outside your room.",
       "close": "Out of reach makes it easier to stay off."
      },
      "charger": {
       "label": "Plug the tablet in across the room and read a book until you’re sleepy",
       "impact": "Stopping in the middle is hard. A book is calmer for your eyes than a bright screen, so you fall asleep sooner. You’ll feel more awake for your test.",
       "next": "Make it a habit. Charge the tablet at the same time every school night.",
       "close": "The next show will still be there tomorrow."
      }
     }
    },
    "early": {
     "text": "It is bedtime. You are watching a show on the tablet in bed. One show ends. The next one starts by itself. Your eyes feel tired.",
     "ask": "What do you do?",
     "talk": "What helps you get sleepy at bedtime?",
     "choices": {
      "keep": {
       "label": "Keep watching the next show",
       "impact": "The show is fun. But your body needs sleep. You might feel grumpy tomorrow.",
       "next": "Turn it off after this one. Put it away from your bed.",
       "close": "Sleep helps you have a good day."
      },
      "pillow": {
       "label": "Turn it off and put it under your pillow",
       "impact": "You turned it off. That is good. But it is close. It is easy to turn it on again.",
       "next": "Put the tablet far from your bed.",
       "close": "Far away helps you stay off."
      },
      "charger": {
       "label": "Put the tablet away and read a book",
       "impact": "A book is calm for your eyes. You get sleepy faster. You wake up ready to play.",
       "next": "Do it every night. Tablet away, then a book.",
       "close": "Shows can wait until tomorrow."
      }
     }
    }
   }
  },
  {
   "id": "screens-worksheet",
   "title": "Amara brought her controller",
   "place": "Kitchen · after school",
   "text": "Amara comes over after school with her controller in her backpack. “Let’s race right now,” she says, already heading for the TV. Your math worksheet is due tomorrow, and it’s the kind that takes you a while. Your stomach tightens a little.",
   "ask": "Amara holds out the second controller. What do you do?",
   "alt": "In a kitchen, your friend happily holds out a game controller while you stand by the table holding a worksheet.",
   "talk": "When a friend wants to play and you have work to do, what could you say? What usually happens to homework you leave for later?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "hold",
     "paper"
    ],
    "them": [
     [
      "k7",
      "happy",
      "offer",
      "controller"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "rush",
     "kind": "mixed",
     "act": "write",
     "label": "Say, “Give me ten minutes,” and scribble through the worksheet as fast as you can",
     "impact": "Doing the work first is a good instinct. But racing through it to get to the game usually means mistakes, and the math may not really stick. Tomorrow it could feel as if you never did it at all.",
     "next": "Ask for a little more time: “Actually, give me twenty minutes so I do it right. You can pick the first track.”",
     "close": "Done fast is not the same as done."
    },
    {
     "id": "first",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Homework first. Give me twenty minutes, and you can pick the first track.”",
     "impact": "You’re being clear and friendly at the same time. Amara knows the plan and doesn’t feel turned away. When you do play, you can enjoy it without the worksheet hanging over you.",
     "next": "Give her something to do while she waits, like setting up the game or doing her own homework beside you. Then keep to your twenty minutes.",
     "close": "Fun feels better when nothing is waiting for you."
    },
    {
     "id": "play",
     "kind": "risky",
     "act": "giveIn",
     "label": "Grab the controller. You can do the worksheet after dinner",
     "impact": "Playing with a friend is fun, and after dinner sounds like plenty of time. But by then you’ll be tired, and the worksheet will be just as long. It often ends up rushed, or not done at all.",
     "next": "Pick a stopping point now and say it out loud: “Two races, then I really need to do my math.”",
     "close": "Later has a way of getting shorter."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friend Amara comes over after school with her controller. “Let’s race right now,” she says. Your math worksheet is due tomorrow, and it always takes you a while. Your stomach feels a little tight.",
     "ask": "Amara holds out a controller. What do you do?",
     "talk": "When a friend wants to play and you have homework, what could you say?",
     "choices": {
      "rush": {
       "label": "Say, “Give me ten minutes,” and rush through the worksheet",
       "impact": "Doing homework first is a good idea. But rushing to get to the game means more mistakes. The math may not stick in your head.",
       "next": "Ask for more time: “Give me twenty minutes so I do it right. You pick the first track.”",
       "close": "Done fast is not the same as done."
      },
      "first": {
       "label": "Say, “Homework first. Give me twenty minutes, then you pick the track.”",
       "impact": "You are clear and friendly at the same time. Amara knows the plan. When you play, you can have fun without worrying about the worksheet.",
       "next": "Give Amara something to do while she waits, like setting up the game.",
       "close": "Fun feels better when nothing is waiting for you."
      },
      "play": {
       "label": "Grab the controller. You can do the worksheet after dinner",
       "impact": "Playing with a friend is fun, and after dinner sounds like lots of time. But you’ll be tired by then. The worksheet often gets rushed or not done.",
       "next": "Pick a stopping point now. Say, “Two races, then I need to do my math.”",
       "close": "Later has a way of getting shorter."
      }
     }
    },
    "early": {
     "text": "Your friend Amara comes over to play. She wants to play a video game right now. You still have your homework page to do.",
     "ask": "Amara holds out a controller. What do you do?",
     "talk": "What do you do when you want to play but have homework?",
     "choices": {
      "rush": {
       "label": "Do your homework super fast and messy",
       "impact": "You did it first. That is good. But fast and messy work has mistakes. You did not learn much.",
       "next": "Slow down. Say, “Wait a little more, Amara.”",
       "close": "Slow and careful is better than fast."
      },
      "first": {
       "label": "Say, “Homework first, then let’s play!”",
       "impact": "Amara knows the plan. She does not feel left out. Then you can play with no worries.",
       "next": "Let Amara pick the first game while she waits.",
       "close": "Work first, then play."
      },
      "play": {
       "label": "Play the game and do homework later",
       "impact": "Playing is fun. But later you are tired. Then homework is hard to do.",
       "next": "Play one game. Then say, “Now I do my homework.”",
       "close": "Later can come too fast."
      }
     }
    }
   }
  },
  {
   "id": "screens-rated",
   "title": "His brother’s zombie game",
   "place": "Haruto’s house · Saturday afternoon",
   "text": "You’re at Haruto’s house down the street, and his older brother left out a game labeled for ages seventeen and up. “It’s so good,” Haruto says. “Zombies everywhere.” Your family has said no to games like that. Haruto is already loading it, grinning at you.",
   "ask": "Haruto hands you a controller. What do you do?",
   "alt": "In a living room, a grinning friend holds up a game controller while you rub the back of your neck.",
   "talk": "What can you say when a friend wants to play or watch something you aren’t allowed to? Why do you think games have age labels?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k10",
      "cheeky",
      "hold",
      "controller"
     ]
    ]
   },
   "choices": [
    {
     "id": "suggest",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “My family doesn’t let me play that one. Want to do the racing game instead?”",
     "impact": "You’re honest without making Haruto feel bad for asking. Offering something else keeps the afternoon fun. Most friends just shrug and switch, and you don’t carry home scenes you didn’t want to see.",
     "next": "Mention it to Mom later, so your family knows what’s at Haruto’s house and can help you plan if it comes up again.",
     "close": "You can say no to a game and still say yes to your friend."
    },
    {
     "id": "play",
     "kind": "risky",
     "act": "giveIn",
     "label": "Play it. Nobody will find out, and you don’t want to look like a little kid",
     "impact": "Not wanting to look left behind makes sense. But games made for older players can have scenes that are hard to forget, and some kids end up with bad dreams. Keeping it a secret can make it feel even heavier.",
     "next": "If you already played, tell a parent: “I played a game at Haruto’s that I’m not allowed to play, and some of it is stuck in my head.”",
     "close": "Some things are hard to unsee. That’s what age labels are for."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Make up a reason to go home early, like “I forgot I have to help my mom”",
     "impact": "Leaving keeps you away from the game, and that part works. But the made-up excuse leaves Haruto confused, and next time he may pull out the same game. You also lose the rest of an afternoon with a friend.",
     "next": "Next time, try the true reason with a new idea: “I’m not allowed to play that one. Want to go shoot hoops?”",
     "close": "The true reason is usually simpler than an excuse."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re at your neighbor Haruto’s house. His older brother has a game for ages seventeen and up. “It’s so good,” Haruto says. “Zombies everywhere.” Your family said no to games like that. Haruto is already starting it.",
     "ask": "Haruto hands you a controller. What do you do?",
     "talk": "What can you say when a friend wants to play something you aren’t allowed to?",
     "choices": {
      "suggest": {
       "label": "Say, “I’m not allowed to play that one. Want to race cars instead?”",
       "impact": "You are honest, and you don’t make Haruto feel bad. Offering a new game keeps it fun. Most friends just shrug and switch.",
       "next": "Tell Mom about it later. Then she can help you plan if it happens again.",
       "close": "You can say no to a game and yes to your friend."
      },
      "play": {
       "label": "Play it. Nobody will know, and you don’t want to look little",
       "impact": "Not wanting to look left out makes sense. But games for older kids can have scenes that are hard to forget. Some kids get bad dreams.",
       "next": "If you played, tell a parent. “I played a game I’m not allowed to, and it’s stuck in my head.”",
       "close": "Age labels are there to help you."
      },
      "leave": {
       "label": "Make up a reason to go home, like “I have to help my mom”",
       "impact": "Leaving keeps you away from the game. But the excuse confuses Haruto, and he may try the game again next time. You also miss time with your friend.",
       "next": "Next time, say the real reason and give a new idea. “Want to shoot hoops?”",
       "close": "The true reason is simpler than an excuse."
      }
     }
    },
    "early": {
     "text": "You are playing at Haruto’s house. He finds his big brother’s game. It is a scary game for big kids. You are not allowed to play it.",
     "ask": "Haruto wants to play it. What do you do?",
     "talk": "What can you say if a friend picks a scary game?",
     "choices": {
      "suggest": {
       "label": "Say, “I can’t play that. Let’s race cars!”",
       "impact": "You tell the truth. Haruto does not feel bad. You still have fun together.",
       "next": "Tell Mom about it when you get home.",
       "close": "You can say no and still play."
      },
      "play": {
       "label": "Play it so you don’t look little",
       "impact": "You want to fit in. That makes sense. But scary games can give you bad dreams.",
       "next": "Tell Mom or Dad. Say, “I saw a scary game.”",
       "close": "Big kid games are for big kids."
      },
      "leave": {
       "label": "Say, “I have to go home now.”",
       "impact": "You get away from the game. But Haruto does not know why. You miss playing with him.",
       "next": "Next time, say, “I can’t play that one.”",
       "close": "Telling the real reason is easier."
      }
     }
    }
   }
  },
  {
   "id": "screens-turns",
   "title": "When is it my turn?",
   "place": "Living room · Saturday morning",
   "text": "It’s Saturday morning, and you’ve been on the console for forty minutes. Your little brother Ikenna, who is six, is standing by the couch for the third time. “When is it my turn?” he asks. You’re in the middle of a level, and last time he messed up your saved game.",
   "ask": "Ikenna is waiting right beside you. What do you do?",
   "alt": "In a living room, your little brother pleads with his hands together while you hold a game controller and look annoyed.",
   "talk": "What is something you share at home, like a console, a tablet or a TV? What makes sharing it fair?",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "hold",
     "controller"
    ],
    "them": [
     [
      "k2",
      "plead",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "toolittle",
     "kind": "risky",
     "act": "ignore",
     "label": "Say, “This level is too hard for you,” and keep playing",
     "impact": "Protecting your progress makes sense, and some levels really are tricky. But Ikenna hears that he is too little to ever get a turn. He might go get a parent, and then someone else decides the turns for both of you.",
     "next": "Finish this level, then hand him the controller: “Okay, it’s yours for twenty minutes. I’ll set a timer.”",
     "close": "Younger kids remember who shared with them."
    },
    {
     "id": "coach",
     "kind": "mixed",
     "act": "help",
     "label": "Give him the controller, but tell him every move and take it back when he gets stuck",
     "impact": "Handing it over is generous. But when you keep taking it back, his turn quietly becomes yours again. Ikenna might end up frustrated, and he never gets to try things his own way.",
     "next": "Let him make his own mistakes. Only help if he wants it: “Want a tip, or do you want to figure it out?”",
     "close": "A real turn means letting go of the controller."
    },
    {
     "id": "timer",
     "kind": "strong",
     "act": "share",
     "label": "Say, “Let me save at the next checkpoint. Then it’s yours for twenty minutes, and I’ll set a timer.”",
     "impact": "You protect your progress and give Ikenna a clear answer. A timer makes the turns fair for both of you, so nobody has to keep asking or arguing. He learns that waiting really does pay off.",
     "next": "Help him start his own saved game so his turns never touch yours. Then use the timer for both of you.",
     "close": "Clear turns mean fewer fights."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’ve been playing on the console for forty minutes. Your little brother Ikenna, who is six, asks again, “When is it my turn?” You’re in the middle of a level. Last time, he messed up your saved game.",
     "ask": "Ikenna is waiting beside you. What do you do?",
     "talk": "What do you share at home, like a tablet or a TV? What makes sharing it fair?",
     "choices": {
      "toolittle": {
       "label": "Say, “This level is too hard for you,” and keep playing",
       "impact": "Wanting to protect your game makes sense. But Ikenna hears that he’s too little to ever play. He might get a parent, and then they decide the turns.",
       "next": "Finish this level. Then say, “It’s yours for twenty minutes. I’ll set a timer.”",
       "close": "Younger kids remember who shared with them."
      },
      "coach": {
       "label": "Give him a turn, but tell him every move and take it back when he’s stuck",
       "impact": "Giving him the controller is kind. But when you keep taking it back, it’s not really his turn. He may feel frustrated.",
       "next": "Let him try his own way. Ask, “Do you want a tip?”",
       "close": "A real turn means letting go."
      },
      "timer": {
       "label": "Say, “Let me save first. Then it’s yours for twenty minutes.”",
       "impact": "You keep your game safe, and Ikenna gets a clear answer. A timer makes turns fair for both of you. Nobody has to keep asking.",
       "next": "Help him start his own saved game so he never messes up yours.",
       "close": "Clear turns mean fewer fights."
      }
     }
    },
    "early": {
     "text": "You are playing a game on the TV. Your little brother Ikenna asks, “When is it my turn?” He asked two times already.",
     "ask": "Ikenna is waiting. What do you do?",
     "talk": "What do you have to share at home?",
     "choices": {
      "toolittle": {
       "label": "Say, “You’re too little,” and keep playing",
       "impact": "You want to keep playing. That makes sense. But Ikenna feels sad and left out.",
       "next": "Finish your part. Then say, “Your turn now.”",
       "close": "Little kids like a turn too."
      },
      "coach": {
       "label": "Give him a turn but keep grabbing it back",
       "impact": "You let him play. That is kind. But you keep taking it. It is not really his turn.",
       "next": "Let him play his own way.",
       "close": "A turn means letting go."
      },
      "timer": {
       "label": "Say, “I’ll stop soon. Then you get a turn.”",
       "impact": "Ikenna knows his turn is coming. A timer makes it fair. Nobody has to fight.",
       "next": "Set a timer. Take turns when it rings.",
       "close": "Taking turns is fair."
      }
     }
    }
   }
  },
  {
   "id": "screens-autoplay",
   "title": "Next episode in five",
   "place": "Grandma’s apartment · Saturday morning",
   "text": "You’re staying at Grandma’s, and you promised to go to the farmers market with her at ten. She’s by the door with her shopping bag. Your show just ended on a cliffhanger, and the next episode starts in five seconds. You really want to know what happens.",
   "ask": "The countdown has started. What do you do?",
   "alt": "In a living room, Grandma smiles and waves from the doorway while you stand thinking with a hand on your chin.",
   "talk": "Have you ever had a show keep you watching longer than you planned? What helped you stop?",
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
      "smile",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "sulk",
     "kind": "mixed",
     "act": "silent",
     "label": "Turn it off with a big sigh and walk to the market without saying much",
     "impact": "You kept your promise, and that matters. But the sighs and the quiet tell Grandma you’d rather be somewhere else. She may feel like a chore instead of someone you’re glad to spend the morning with.",
     "next": "Shake it off on the way: “Sorry I was grumpy, Grandma. Can I pick out the peaches?”",
     "close": "Showing up is good. Showing up glad is even better."
    },
    {
     "id": "go",
     "kind": "strong",
     "act": "kind",
     "label": "Turn it off and say, “Ready! I’ll watch the next one tonight. Can I carry the bag?”",
     "impact": "Stopping at a cliffhanger is really hard, because shows are built to pull you into the next one. Turning it off keeps your word to Grandma, and offering to help shows her you’re glad to go. The episode will be just as good tonight.",
     "next": "Next time, check the clock before you start a show, so you aren’t in the middle of one when it’s time to leave.",
     "close": "Shows are made to keep you watching. You still decide when to stop."
    },
    {
     "id": "onemore",
     "kind": "risky",
     "act": "ignore",
     "label": "Say, “Just one more, Grandma, it’s really short,” and let it start",
     "impact": "Wanting to know what happens is natural. But Grandma is ready now, and waiting could mean the market is picked over. One more episode often ends on another cliffhanger, and then it becomes two.",
     "next": "Pause it now and say, “Sorry, Grandma. Let’s go. I’ll finish it tonight.”",
     "close": "There will always be one more episode."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re at Grandma’s, and you promised to go to the market with her at ten. She’s by the door with her bag. Your show just ended at the most exciting part. The next one starts in five seconds.",
     "ask": "The countdown has started. What do you do?",
     "talk": "Has a show ever kept you watching longer than you planned? What helped you stop?",
     "choices": {
      "sulk": {
       "label": "Turn it off with a big sigh and walk to the market quietly",
       "impact": "You kept your promise, and that matters. But the sighs tell Grandma you don’t want to be with her. That might hurt her feelings.",
       "next": "Say on the way, “Sorry I was grumpy. Can I pick the peaches?”",
       "close": "Showing up glad is even better."
      },
      "go": {
       "label": "Turn it off and say, “Ready! I’ll watch it tonight. Can I carry the bag?”",
       "impact": "Stopping at the exciting part is hard. Shows are made to keep you watching. You kept your word, and Grandma can tell you’re glad to go.",
       "next": "Next time, look at the clock before you start a show.",
       "close": "You get to decide when to stop."
      },
      "onemore": {
       "label": "Say, “Just one more, Grandma,” and let it start",
       "impact": "Wanting to know what happens is natural. But Grandma is ready now. One more show often ends at another exciting part, and then it’s two.",
       "next": "Pause it now. Say, “Sorry, Grandma. Let’s go.”",
       "close": "There will always be one more show."
      }
     }
    },
    "early": {
     "text": "You are at Grandma’s house. You said you would go to the store with her. She is ready by the door. But a new show is about to start.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "What helps you turn off a show?",
     "choices": {
      "sulk": {
       "label": "Turn it off but frown the whole way",
       "impact": "You kept your promise. That is good. But Grandma sees your frown. She feels sad.",
       "next": "Say, “Sorry I was grumpy, Grandma.”",
       "close": "A smile helps Grandma too."
      },
      "go": {
       "label": "Turn it off and say, “I’m ready!”",
       "impact": "You kept your promise. Grandma is happy. The show will be there later.",
       "next": "Ask, “Can I help carry the bag?”",
       "close": "You can choose when to stop."
      },
      "onemore": {
       "label": "Say, “Just one more show!”",
       "impact": "You want to watch. That makes sense. But Grandma has to wait. Then you are late.",
       "next": "Turn it off now. Say, “Sorry. Let’s go.”",
       "close": "There is always one more show."
      }
     }
    }
   }
  },
  {
   "id": "screens-dinner",
   "title": "Under the table at dinner",
   "place": "Noodle restaurant · family birthday dinner",
   "text": "At Aunt Farida’s birthday dinner, you’ve been playing your handheld game under the table since everyone ordered. Your cousin Lucía is talking about her soccer tournament. “Right?” she says, looking at you. You have no idea what she said, and your cheeks get warm.",
   "ask": "Lucía is waiting for an answer. What do you do?",
   "alt": "In a restaurant, your cousin talks to you with one hand out while Dad looks on, and you rub the back of your neck at the table.",
   "talk": "When is it hard for you to put a game or screen away around other people? What helps you be there with them?",
   "adult": "dad",
   "scene": {
    "bg": "cafe",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k12",
      "talk",
      "half"
     ],
     [
      "dad",
      "neutral",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "missed",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Put the game in your pocket and say, “Sorry, I missed that. Can you tell me that part again?”",
     "impact": "Admitting you missed it is a little awkward, but it’s honest, and it shows Lucía you want to hear. Putting the game away means you’re really at the dinner, which is why everyone came. Most people are happy to tell a good story twice.",
     "next": "Keep the game away until you’re home. Ask Lucía one more question about her tournament, and really listen to the answer.",
     "close": "Being there is more than sitting at the table."
    },
    {
     "id": "uhhuh",
     "kind": "risky",
     "act": "lie",
     "to": 0,
     "label": "Say, “Yeah, totally,” and go back to your game",
     "impact": "Faking it gets you out of an awkward moment, and the game is fun. But Lucía can usually tell when someone isn’t listening, and it may sting on a night meant for family. Aunt Farida might notice too.",
     "next": "Turn it around now: “Sorry, I wasn’t really listening. Can you tell me again?” Then put the game away.",
     "close": "People can tell when you’re only half there."
    },
    {
     "id": "table",
     "kind": "mixed",
     "act": "phone",
     "label": "Say sorry, then set the game on the table and check it between bites",
     "impact": "Saying sorry and bringing the game out from under the table are both honest steps. But it still pulls your eyes away every few minutes. The conversation keeps moving, and you may keep missing the best parts.",
     "next": "Hand the game to Dad for the rest of dinner: “Can you hold this until we get home?”",
     "close": "Out of sight makes it easier to stay out of mind."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s Aunt Farida’s birthday dinner. You’ve been playing a game under the table the whole time. Your cousin Lucía is telling everyone about her soccer game. “Right?” she asks you. You didn’t hear a word, and your cheeks get warm.",
     "ask": "Lucía is waiting. What do you do?",
     "talk": "When is it hard to put a game away around other people? What helps?",
     "choices": {
      "missed": {
       "label": "Put the game away and say, “Sorry, I missed that. Can you tell me again?”",
       "impact": "It’s a little awkward, but it’s honest. Lucía can tell you want to hear her story. Now you’re really at the party with everyone.",
       "next": "Keep the game away until you get home. Ask Lucía one more question about her game.",
       "close": "Being there is more than sitting at the table."
      },
      "uhhuh": {
       "label": "Say, “Yeah, totally,” and go back to your game",
       "impact": "Pretending gets you out of an awkward moment. But Lucía can usually tell you weren’t listening. That might hurt her feelings on a family night.",
       "next": "Say, “Sorry, I wasn’t listening. Can you tell me again?” Then put the game away.",
       "close": "People can tell when you’re only half there."
      },
      "table": {
       "label": "Say sorry, then put the game on the table and check it between bites",
       "impact": "Saying sorry is a good step. But the game still pulls your eyes away. You may keep missing the best parts of the talk.",
       "next": "Ask Dad, “Can you hold my game until we get home?”",
       "close": "Out of sight is easier to forget."
      }
     }
    },
    "early": {
     "text": "It is Aunt Farida’s birthday dinner. You play a game on the tablet under the table. Your cousin Lucía asks you something. You did not hear her.",
     "ask": "Lucía is looking at you. What do you do?",
     "talk": "When do you put games away at your house?",
     "choices": {
      "missed": {
       "label": "Put it away and say, “Sorry, say it again?”",
       "impact": "You tell the truth. Lucía feels happy that you want to hear. Now you are part of the fun.",
       "next": "Keep the tablet away until you get home.",
       "close": "Look up and listen to your family."
      },
      "uhhuh": {
       "label": "Say, “Yeah,” and keep playing",
       "impact": "It is easy to say yeah. But Lucía can tell you did not listen. She might feel sad.",
       "next": "Say, “Sorry. Can you tell me again?”",
       "close": "People can tell when you don’t listen."
      },
      "table": {
       "label": "Say sorry, but keep peeking at the tablet",
       "impact": "Saying sorry is good. But your eyes keep going to the game. You miss what people say.",
       "next": "Give the tablet to Dad until dinner is over.",
       "close": "Put it away to stop peeking."
      }
     }
    }
   }
  },
  {
   "id": "screens-library",
   "title": "Five minutes over",
   "place": "Public library · after school",
   "text": "The library’s game computers are thirty minutes each, and your time ended five minutes ago. A girl named Noor is sitting behind you with her library card, watching the clock. The librarian is busy. You’re halfway through a puzzle you’ve almost cracked.",
   "ask": "Noor hasn’t said anything yet. What do you do?",
   "alt": "In a library, a girl waits quietly and hopefully while you rub the back of your neck.",
   "talk": "Where do you have to take turns with other kids, like a computer, a swing or a game? What helps when nobody is checking?",
   "scene": {
    "bg": "library",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "k6",
      "hopeful",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "turnaway",
     "kind": "risky",
     "act": "hide",
     "label": "Shift so the screen is turned away a little and keep playing, hoping she gives up",
     "impact": "It’s hard to stop in the middle, and Noor hasn’t said a word. But she is waiting on time that belongs to her, and turning away can feel unkind. Someone might also go get the librarian, which feels worse than just stopping.",
     "next": "Stop now and turn around: “Sorry, I went over. It’s your turn.” Then put your name back on the list for later.",
     "close": "Quiet people still notice when they’re skipped."
    },
    {
     "id": "finish",
     "kind": "mixed",
     "act": "ask",
     "label": "Ask, “Can I just finish this puzzle? It’s almost done.”",
     "impact": "Asking is polite, and Noor will probably say yes. But an almost-done puzzle can take much longer than you think, and she may feel she had no real choice. Her thirty minutes shrink either way.",
     "next": "If you ask, keep it tiny and honest: “Can I have one minute to save?” Then stand up when the minute is over.",
     "close": "A short ask should be really short."
    },
    {
     "id": "logoff",
     "kind": "strong",
     "act": "honest",
     "label": "Save, log off, and say, “Sorry, I went over. It’s all yours.”",
     "impact": "Owning the extra five minutes is honest, and Noor gets the whole turn she signed up for. Leaving a puzzle halfway stings for a moment. But the sign-up list only works because people follow it, and next time it will work for you too.",
     "next": "Add your name to the list again if there’s a spot later. Next time, keep an eye on the clock so you can save before your time ends.",
     "close": "Fair turns work when everyone keeps them, even when nobody is checking."
    }
   ],
   "levels": {
    "upper": {
     "text": "The library’s game computers are thirty minutes each. Your time ended five minutes ago. A girl named Noor is waiting behind you, watching the clock. The librarian is busy. You’re almost done with a puzzle.",
     "ask": "Noor hasn’t said anything. What do you do?",
     "talk": "Where do you take turns with other kids? What helps when nobody is checking?",
     "choices": {
      "turnaway": {
       "label": "Turn the screen away a little and keep playing",
       "impact": "It’s hard to stop in the middle, and Noor is quiet. But this is her time now. Turning away from her can feel unkind.",
       "next": "Stop now. Say, “Sorry, I went over. It’s your turn.”",
       "close": "Quiet people notice when they’re skipped."
      },
      "finish": {
       "label": "Ask, “Can I just finish this puzzle? It’s almost done.”",
       "impact": "Asking is polite, and Noor will probably say yes. But almost done can take a long time. Her turn gets shorter.",
       "next": "Keep it tiny: “Can I have one minute to save?” Then get up.",
       "close": "A short ask should be really short."
      },
      "logoff": {
       "label": "Save, log off, and say, “Sorry, I went over. It’s all yours.”",
       "impact": "You were honest about the extra time. Noor gets her whole turn. The sign-up list works because people follow it, and next time it will work for you.",
       "next": "Put your name on the list for later. Next time, watch the clock so you can save in time.",
       "close": "Fair turns work even when nobody is checking."
      }
     }
    },
    "early": {
     "text": "You are playing a game on the library computer. Your time is over. A girl named Noor is waiting for her turn. She is very quiet.",
     "ask": "What do you do?",
     "talk": "Where do you take turns with other kids?",
     "choices": {
      "turnaway": {
       "label": "Turn away from Noor and keep playing",
       "impact": "You want to keep playing. But it is Noor’s turn now. She feels left out.",
       "next": "Stop now. Say, “Sorry. Your turn.”",
       "close": "Quiet kids want a turn too."
      },
      "finish": {
       "label": "Ask, “Can I finish my game first?”",
       "impact": "Asking is polite. But your game takes a long time. Noor gets a short turn.",
       "next": "Ask for one minute. Then get up.",
       "close": "Keep it short when you ask."
      },
      "logoff": {
       "label": "Stop and say, “Sorry! Your turn, Noor.”",
       "impact": "You tell the truth. Noor gets her whole turn. Turns are fair that way.",
       "next": "Ask the librarian for another turn later.",
       "close": "Take turns, even when no one checks."
      }
     }
    }
   }
  },
  {
   "id": "screens-streak",
   "title": "Day sixty-three",
   "place": "Driveway · Saturday morning",
   "text": "Your family is leaving for a hike at the lake, and Dad says tablets stay home today. But your garden game gives you a prize for every day you log in, and you’re on day sixty-three. Miss today, and it’s back to zero. Your chest feels tight.",
   "ask": "Dad is loading the car. What do you do?",
   "alt": "Outside by the street, Dad talks to you kindly with one hand out while you hold a tablet and look worried.",
   "talk": "Is there a game or show that pulls you back every day? How do you feel when you take a break from it?",
   "adult": "dad",
   "scene": {
    "bg": "brick",
    "me": [
     "worried",
     "hold",
     "phone"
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
     "id": "sneak",
     "kind": "risky",
     "act": "hide",
     "label": "Slip the tablet into your backpack so you can log in at the lake",
     "impact": "Sixty-three days is a lot of work, so wanting to protect it makes sense. But sneaking it along means spending the hike worried about getting caught. If Dad finds it, he may be slower to trust you with screens.",
     "next": "Take it out before you leave and ask Dad instead: “Can I take one minute to log in before we go?”",
     "close": "A game that won’t let you take a day off is asking a lot."
    },
    {
     "id": "askdad",
     "kind": "strong",
     "act": "ask",
     "label": "Ask, “Can I log in for one minute before we go? If not, that’s okay.”",
     "impact": "You’re honest about what you want and ready to accept the answer. Dad might say yes, since it takes a minute. If he says no, you’ve shown you can handle a no, and you still get the whole day at the lake.",
     "next": "If the streak ends, notice how the next day feels. Lots of people find that letting a streak go makes a game feel lighter.",
     "close": "You can care about a game and still let it wait."
    },
    {
     "id": "mope",
     "kind": "mixed",
     "act": "worry",
     "label": "Leave the tablet home, but spend the whole hike thinking about your lost streak",
     "impact": "Leaving it home was the harder choice, and you made it. But if your mind is stuck on day sixty-three, you miss the lake you came to see. Games build streaks to tug at you, so the worry is normal, and it can pass.",
     "next": "When the worry pops up, name one thing you can see right now, like a heron or a boat. Then tell Dad, “I keep thinking about my game.”",
     "close": "The day you’re in is worth more than the streak."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your family is going for a hike at the lake. Dad says tablets stay home today. But your garden game gives you a prize every day you play, and you’re on day sixty-three. If you miss today, you start over at zero.",
     "ask": "Dad is loading the car. What do you do?",
     "talk": "Is there a game that pulls you back every day? How does it feel to take a break?",
     "choices": {
      "sneak": {
       "label": "Slip the tablet into your backpack so you can play at the lake",
       "impact": "You worked hard for sixty-three days, so it makes sense to care. But sneaking it means worrying all day about getting caught. Dad may trust you less with screens.",
       "next": "Take it out before you go. Ask Dad, “Can I log in for one minute first?”",
       "close": "A game that won’t give you a day off asks a lot."
      },
      "askdad": {
       "label": "Ask, “Can I log in for one minute before we go? If not, that’s okay.”",
       "impact": "You are honest about what you want. Dad might say yes, since it’s quick. If he says no, you still get a whole day at the lake.",
       "next": "If the streak ends, notice how you feel the next day. It might feel lighter.",
       "close": "You can care about a game and still let it wait."
      },
      "mope": {
       "label": "Leave the tablet home, but think about your streak the whole hike",
       "impact": "Leaving it home was hard, and you did it. But if you keep thinking about the game, you miss the lake. Games make streaks to pull at you.",
       "next": "When you think of it, name one thing you can see, like a bird or a boat.",
       "close": "Today is worth more than a streak."
      }
     }
    },
    "early": {
     "text": "Your game gives you a gold star every day you play. Today your family is going to the lake. Dad says the tablet stays home. You don’t want to miss a star.",
     "ask": "Dad is getting the car ready. What do you do?",
     "talk": "What do you like to do when the tablet is put away?",
     "choices": {
      "sneak": {
       "label": "Hide the tablet in your backpack",
       "impact": "You want your star. That makes sense. But hiding it feels bad. Dad might find it.",
       "next": "Take it out. Ask Dad, “Can I play for one minute?”",
       "close": "Ask, don’t hide."
      },
      "askdad": {
       "label": "Ask, “Can I get my star first?”",
       "impact": "You ask in a kind way. Dad might say yes. If he says no, you still have fun at the lake.",
       "next": "If Dad says no, say, “Okay,” and get in the car.",
       "close": "The game can wait. The lake is fun."
      },
      "mope": {
       "label": "Leave it home but feel sad all day",
       "impact": "You left it home. That is good. But you keep thinking about the star. You miss the fun.",
       "next": "Look for a duck or a boat at the lake.",
       "close": "Today is better than a star."
      }
     }
    }
   }
  }
 ]
});
