/* ChoiceLabs — Rules and fair play (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js fairness */
CRData.pack({
 "topic": "fairness",
 "scenarios": [
  {
   "id": "fairness-line",
   "title": "A spot near the front",
   "place": "Cafeteria · pizza day",
   "text": "It’s pizza day, and the lunch line stretches past the trophy case. You’re near the very back when Kenji, almost at the front, waves you over. “Get in here, I saved you a spot.” Abril, right behind him, sighs loudly. Your stomach growls.",
   "ask": "Kenji is waving you over. What do you do?",
   "alt": "In a cafeteria, a friend near the front of the line waves you over while the girl behind him crosses her arms.",
   "talk": "Has someone ever cut in front of you? What made it feel fair or unfair?",
   "scene": {
    "bg": "cafe",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k5",
      "happy",
      "wave"
     ],
     [
      "k3",
      "annoyed",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "cutin",
     "kind": "risky",
     "act": "giveIn",
     "label": "Slide in next to Kenji and say, “Thanks, I’m starving”",
     "impact": "Being hungry and seeing a friend wave you in makes this an easy yes. But everyone behind Kenji just got pushed back a spot, and they waited too. Abril might feel like the line only works for people with friends at the front.",
     "next": "Step back out and say, “Sorry, Abril. I’ll go to the end.” Next time, catch up with Kenji at the table instead.",
     "close": "A line is fair when it works the same for everyone."
    },
    {
     "id": "back",
     "kind": "strong",
     "act": "walk",
     "label": "Say, “Thanks, but I’ll wait. Save me a seat instead,” and head to the back",
     "impact": "Kenji was being friendly, and you answered in a friendly way too. You still get lunch with him, just a few minutes later. Abril and the others see that the line counts for you the same as it does for them.",
     "next": "Sit with Kenji when you get your tray. If he asks why, say, “People behind you had been waiting a while.”",
     "close": "You can say no to the spot and yes to the friend."
    },
    {
     "id": "callout",
     "kind": "mixed",
     "act": "refuse",
     "label": "Stay put and call out, “Kenji, you can’t save spots. That’s the rule.”",
     "impact": "You kept the line fair, and you were right about the rule. But saying it loudly in front of everyone might embarrass Kenji, who was only trying to be nice to you. He may feel called out instead of thanked.",
     "next": "Catch him at the table and say, “Thanks for thinking of me. I just didn’t want to cut. Sorry if I sounded harsh.”",
     "close": "Being right lands better when it’s said kindly."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s pizza day, and the lunch line is long. You’re near the back. Your friend Kenji is almost at the front. He waves you over. “Get in here, I saved you a spot!” Abril, right behind him, sighs.",
     "ask": "Kenji is waving you over. What do you do?",
     "talk": "Has someone ever cut in front of you in a line? How did it feel?",
     "choices": {
      "cutin": {
       "label": "Slide in next to Kenji and say, “Thanks, I’m starving”",
       "impact": "You’re hungry, and your friend waved you in, so it’s easy to say yes. But everyone behind Kenji has to wait longer now. Abril waited too.",
       "next": "Step out and say, “Sorry, Abril. I’ll go to the end.” Sit with Kenji at the table instead.",
       "close": "A line is fair when it’s the same for everyone."
      },
      "back": {
       "label": "Say, “Thanks, but I’ll wait. Save me a seat,” and go to the back",
       "impact": "Kenji was being nice, and you were nice back. You still eat with him, just a little later. The kids behind him see that you waited your turn too.",
       "next": "Sit with Kenji at lunch. If he asks why, say, “Other kids were waiting a long time.”",
       "close": "You can say no to the spot and yes to the friend."
      },
      "callout": {
       "label": "Stay put and call out, “Kenji, no saving spots. That’s the rule.”",
       "impact": "You were right about the rule. But saying it loudly might embarrass Kenji in front of everyone. He was only trying to be nice to you.",
       "next": "At the table, say, “Thanks for thinking of me. Sorry I said it so loud.”",
       "close": "Being right works better when you’re kind."
      }
     }
    },
    "early": {
     "text": "You are at the back of the lunch line. Your friend Kenji is at the front. He waves at you. “Come stand with me!” Abril is right behind him. She frowns.",
     "ask": "Kenji waves at you. What do you do?",
     "talk": "How do you feel when someone cuts in line?",
     "choices": {
      "cutin": {
       "label": "Run up and stand with Kenji",
       "impact": "It feels fun to be with your friend. But now Abril has to wait longer. She waited too.",
       "next": "Go back. Say, “Sorry, Abril. I will wait my turn.”",
       "close": "Lines are fair when we all wait."
      },
      "back": {
       "label": "Say, “No thanks. Save me a seat!”",
       "impact": "Kenji is still your friend. You get to sit with him soon. Abril and the other kids feel it is fair.",
       "next": "Wait your turn. Then sit by Kenji and say hi.",
       "close": "You can wait and still have fun."
      },
      "callout": {
       "label": "Yell, “Kenji, no saving spots!”",
       "impact": "You are right. Saving spots is not fair. But yelling makes Kenji feel bad. He was just being nice.",
       "next": "Tell Kenji, “Thank you. Sorry I yelled.”",
       "close": "Say it kind, not loud."
      }
     }
    }
   }
  },
  {
   "id": "fairness-recess",
   "title": "Five minutes for everyone",
   "place": "Classroom · just before recess",
   "text": "A few kids at the back table kept talking during the fire drill, and now Ms. Haddad says the whole class loses five minutes of recess. You were silent the entire time. Your jaw tightens. Next to you, Joaquín mutters, “This is so unfair.”",
   "ask": "Ms. Haddad starts the timer. What do you do?",
   "alt": "In a classroom, your teacher stands firm with one hand raised while she explains the lost recess, and you cross your arms.",
   "talk": "When has a whole group been treated the same for something only a few people did? What would have felt fairer to you?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "teacher",
      "firm",
      "stop"
     ]
    ]
   },
   "choices": [
    {
     "id": "blurt",
     "kind": "risky",
     "act": "yell",
     "label": "Say loudly, “That’s not fair. I didn’t even say anything.”",
     "impact": "You were quiet, so it stings to lose time you didn’t lose on your own. But calling it out in front of everyone can turn it into a contest with Ms. Haddad. She might hold firm, and the class could end up with even less recess.",
     "next": "Take a breath, then find her later and say, “Sorry I blurted that out. Can I tell you how it felt?”",
     "close": "A fair point is easier to hear at the right moment."
    },
    {
     "id": "stew",
     "kind": "mixed",
     "act": "worry",
     "label": "Sit through the five minutes, then complain about it all through recess",
     "impact": "Staying calm in class was a good call, and you didn’t make things worse. But spending all of recess on how unfair it was uses up the time you still have. And Ms. Haddad never hears your side.",
     "next": "Pick one calm moment to tell her how it felt. Then let the rest of recess be yours.",
     "close": "Recess is too short to spend it stewing."
    },
    {
     "id": "later",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Wait it out, then ask Ms. Haddad after recess, “Could quiet kids keep their recess next time?”",
     "impact": "Waiting shows you can follow a rule even when you disagree with it. Asking later, when she isn’t managing the whole class, gives her room to really listen. She might explain her reason or try a new plan.",
     "next": "Keep it about you and the idea, not about who was talking. Then accept her answer, even if it’s still no.",
     "close": "Disagreeing calmly gives a rule a chance to change."
    }
   ],
   "levels": {
    "upper": {
     "text": "Some kids talked during the fire drill. Now Ms. Haddad says the whole class loses five minutes of recess. You were quiet the whole time. Your face feels hot. Joaquín whispers, “That’s so unfair.”",
     "ask": "Ms. Haddad starts the timer. What do you do?",
     "talk": "Has your whole group ever lost something because of a few people? What would have been fairer?",
     "choices": {
      "blurt": {
       "label": "Say loudly, “That’s not fair. I didn’t even talk.”",
       "impact": "You were quiet, so it makes sense to feel upset. But saying it in front of everyone can turn into an argument. The class might lose even more recess.",
       "next": "Later, say, “Sorry I blurted that out. Can I tell you how I felt?”",
       "close": "A fair point works best at the right time."
      },
      "stew": {
       "label": "Wait the five minutes, then complain all through recess",
       "impact": "Staying calm in class was smart. But complaining the whole time uses up the recess you still have. And Ms. Haddad never hears how you feel.",
       "next": "Tell her once, calmly, how it felt. Then go play.",
       "close": "Don’t let five minutes take all of recess."
      },
      "later": {
       "label": "Wait, then ask Ms. Haddad later, “Can quiet kids keep recess next time?”",
       "impact": "Waiting shows you can follow a rule you don’t like. Asking later gives her time to really listen. She might explain why, or try a new plan.",
       "next": "Keep it about you and the idea, not about who talked. Then accept her answer.",
       "close": "A calm question can help a rule get better."
      }
     }
    },
    "early": {
     "text": "Some kids talked during quiet time. Now the whole class gets less recess. You were quiet. Your face feels hot.",
     "ask": "Your teacher starts the timer. What do you do?",
     "talk": "Have you ever lost play time because of someone else?",
     "choices": {
      "blurt": {
       "label": "Yell, “No fair! I was quiet!”",
       "impact": "You were quiet. It is OK to feel mad. But yelling can make the class lose more play time.",
       "next": "Later say, “Sorry I yelled. Can I tell you how I feel?”",
       "close": "Calm words get heard better."
      },
      "stew": {
       "label": "Wait, then be grumpy all recess",
       "impact": "You waited, and that was good. But being grumpy uses up your play time. Your teacher still does not know how you feel.",
       "next": "Tell your teacher once how you feel. Then go play.",
       "close": "Save your recess for fun."
      },
      "later": {
       "label": "Wait, then tell your teacher how you feel",
       "impact": "Waiting shows you can follow the rule. Later, your teacher has time to listen. She may tell you why.",
       "next": "Say, “I was quiet. It felt unfair to me.”",
       "close": "You can follow a rule and still talk about it."
      }
     }
    }
   }
  },
  {
   "id": "fairness-foursquare",
   "title": "Lines are in now?",
   "place": "Blacktop · lunch recess",
   "text": "You’re finally in the top square, and Priyanka’s ball just bounced right on the line. That’s always been out. But Priyanka grins and says, “New rule. Lines are in now.” Tobias, waiting his turn to play, rolls his eyes. Your hands tighten on the ball.",
   "ask": "Everyone is looking at you. What do you say?",
   "alt": "Outside by a wall, a grinning classmate points at the ground while another waits nearby with arms crossed.",
   "talk": "Why do you think people change the rules in the middle of a game? What helps a group agree on rules?",
   "scene": {
    "bg": "brick",
    "me": [
     "confused",
     "hold",
     "ball"
    ],
    "them": [
     [
      "k8",
      "cheeky",
      "point"
     ],
     [
      "k11",
      "annoyed",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "nextgame",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Okay, lines can be in, starting next game. This one stays the same.”",
     "impact": "You didn’t say no to her idea, so Priyanka doesn’t have to defend herself. You just set a fair time for it to start. Most people can agree that a rule should be the same for everyone from the first serve.",
     "next": "If she argues, ask the group, “Who wants lines in for next game?” and go with what most people say.",
     "close": "New rules work best when they start fresh."
    },
    {
     "id": "quit",
     "kind": "risky",
     "act": "walk",
     "label": "Toss the ball down, say, “Forget it, you always cheat,” and walk off",
     "impact": "It’s frustrating when someone changes the rules right when they’re about to lose. But walking off ends the game for everyone, including Tobias, who was waiting. And “always cheat” could start a bigger fight than the one about the line.",
     "next": "Come back and say, “Sorry, I got mad. Can we decide the line rule together before the next game?”",
     "close": "Leaving the game doesn’t fix the rule."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Shrug and keep playing with her new rule",
     "impact": "Keeping the game going was generous, and recess stayed fun for a while. But Priyanka learned that changing the rules works when she’s losing. Next time, everyone might start inventing rules in the middle of a point.",
     "next": "Before the next game, say to everyone, “Let’s agree on the line rule now, so it’s the same all game.”",
     "close": "Easygoing is good. Fair is good too."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re in the top square at four square. Priyanka’s ball lands right on the line. That has always been out. But she grins. “New rule! Lines are in now.” Tobias, waiting his turn, rolls his eyes.",
     "ask": "Everyone is looking at you. What do you say?",
     "talk": "Why do people change rules in the middle of a game? How can a group agree on rules?",
     "choices": {
      "nextgame": {
       "label": "Say, “Okay, lines can be in next game. This game stays the same.”",
       "impact": "You didn’t say no to her idea, so she doesn’t have to argue. You just picked a fair time to start it. A rule should be the same from start to finish.",
       "next": "If she argues, ask everyone, “Who wants lines in next game?” Go with what most kids say.",
       "close": "New rules start with a new game."
      },
      "quit": {
       "label": "Drop the ball, say, “You always cheat,” and walk off",
       "impact": "It’s frustrating when someone changes the rules to stay in. But walking off ends the game for everyone, even Tobias. And “always cheat” could start a bigger fight.",
       "next": "Come back and say, “Sorry I got mad. Can we decide the line rule together?”",
       "close": "Walking away doesn’t fix the rule."
      },
      "fine": {
       "label": "Shrug and play by her new rule",
       "impact": "Keeping the game going was kind, and it stayed fun for a while. But Priyanka learned that new rules help when she’s losing. Others might start doing it too.",
       "next": "Before the next game, say, “Let’s pick the line rule now for the whole game.”",
       "close": "Being easygoing is good. So is being fair."
      }
     }
    },
    "early": {
     "text": "You are playing ball with Priyanka. Her ball lands on the line. That means she is out. But she says, “New rule! The line is in!” Tobias frowns.",
     "ask": "What do you say to Priyanka?",
     "talk": "What do you do when someone changes the rules?",
     "choices": {
      "nextgame": {
       "label": "Say, “Okay, new rule next game.”",
       "impact": "Priyanka gets to use her idea. The game stays the same for now. That is fair for all.",
       "next": "Next game, ask everyone if they like the new rule.",
       "close": "New rules start with a new game."
      },
      "quit": {
       "label": "Say, “You cheat!” and walk away",
       "impact": "It is OK to feel mad. But now the game is over for everyone. Priyanka feels bad too.",
       "next": "Go back. Say, “Sorry. Can we pick the rules together?”",
       "close": "Walking away ends the fun."
      },
      "fine": {
       "label": "Shrug and play her way",
       "impact": "The game keeps going. That is nice. But Priyanka may change the rules again.",
       "next": "Next game, say, “Let’s pick the rules first.”",
       "close": "Pick the rules before you play."
      }
     }
    }
   }
  },
  {
   "id": "fairness-cards",
   "title": "Hamid’s cards are showing",
   "place": "Hamid’s kitchen · Saturday afternoon",
   "text": "You and Hamid are one round from the end of a long card game, and he’s ahead by two points. He jumps up to help his mom, and his cards slide off the table and land face up. He’ll be gone a minute. Nobody would ever know if you looked.",
   "ask": "The cards are right there. What do you do?",
   "alt": "In a kitchen, you sit alone at a table with playing cards spread out, thinking, with a hand on your chin.",
   "talk": "Have you ever had a chance to win by cheating that nobody would notice? What made it hard or easy to say no?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "chin"
    ],
    "them": [],
    "extra": "table"
   },
   "choices": [
    {
     "id": "look",
     "kind": "risky",
     "act": "hide",
     "label": "Take a quick look, then flip them back over before he returns",
     "impact": "You’ve been losing all afternoon, so wanting one small edge makes sense. But even if you win, you’ll know how you got there. And if Hamid notices the cards were moved, he might start to wonder about every game you play together.",
     "next": "Tell him when he’s back, “Your cards fell and I saw them. Let’s redeal this round.”",
     "close": "A win you peeked at doesn’t feel like yours."
    },
    {
     "id": "ignore",
     "kind": "mixed",
     "act": "ignore",
     "label": "Look away, turn the cards over without peeking, and say nothing",
     "impact": "You didn’t look, and that took real self-control. But Hamid doesn’t know his cards were showing, so he might worry later that you saw them. A quick word would clear it up for both of you.",
     "next": "When he sits down, say, “Your cards slid off. I flipped them back without looking.”",
     "close": "Saying what happened keeps a game clean."
    },
    {
     "id": "redeal",
     "kind": "strong",
     "act": "honest",
     "label": "Stack the cards facedown and tell Hamid, “Your cards fell. We should redeal.”",
     "impact": "Saying it out loud means neither of you has to wonder. Hamid can trust that whoever wins, the win is real. Redealing costs you a minute, and it keeps the game fair from here to the end.",
     "next": "Play the last round the way you’d want him to play if your cards were the ones that fell.",
     "close": "Fair is the same whether anyone sees or not."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Hamid are playing cards at his house. He’s winning by two points. He gets up to help his mom, and his cards slide off the table, face up. Nobody would know if you looked.",
     "ask": "The cards are right there. What do you do?",
     "talk": "Have you ever had a chance to cheat that no one would see? What helped you decide?",
     "choices": {
      "look": {
       "label": "Take a quick peek, then flip them back before he returns",
       "impact": "You’ve been losing, so wanting a little help makes sense. But you’ll know how you won. If Hamid finds out, he might not trust your games anymore.",
       "next": "Tell him, “Your cards fell and I saw them. Let’s deal again.”",
       "close": "A peeked win doesn’t feel like yours."
      },
      "ignore": {
       "label": "Look away, flip them over, and say nothing",
       "impact": "You didn’t peek, and that took self-control. But Hamid doesn’t know his cards were showing. He might wonder later if you saw them.",
       "next": "When he’s back, say, “Your cards fell. I flipped them without looking.”",
       "close": "Saying what happened keeps a game fair."
      },
      "redeal": {
       "label": "Stack the cards facedown and say, “Hamid, your cards fell. Let’s redeal.”",
       "impact": "Now neither of you has to wonder. Hamid knows the game is fair, whoever wins. Dealing again only takes a minute.",
       "next": "Keep playing the way you’d want him to play if your cards fell.",
       "close": "Fair is fair, even when nobody sees."
      }
     }
    },
    "early": {
     "text": "You and Hamid play a card game. He gets up to help his mom. His cards fall and land face up. You can see them!",
     "ask": "The cards are right there. What do you do?",
     "talk": "Is it hard to play fair when no one is looking?",
     "choices": {
      "look": {
       "label": "Peek at Hamid’s cards",
       "impact": "Peeking may help you win. But the win is not real. Hamid would feel sad to know.",
       "next": "Tell Hamid, “I saw your cards. Let’s start over.”",
       "close": "A peeked win is not a real win."
      },
      "ignore": {
       "label": "Look away and turn them over",
       "impact": "You did not peek. That was hard to do. But Hamid does not know his cards fell. He may worry.",
       "next": "Tell Hamid, “Your cards fell. I did not look.”",
       "close": "Tell what happened. It keeps things fair."
      },
      "redeal": {
       "label": "Say, “Hamid, your cards fell. Let’s mix them.”",
       "impact": "Hamid knows you did not cheat. The game is fair. You both can have fun.",
       "next": "Mix up the cards and play the game again.",
       "close": "Play fair, even when no one sees."
      }
     }
    }
   }
  },
  {
   "id": "fairness-swings",
   "title": "Both swings taken",
   "place": "Park · Saturday morning",
   "text": "You and Bo have had the park’s only two swings for a long time. A little girl named Lucía stands nearby, watching and waiting. Bo leans over and whispers, “Just pretend you don’t see her.” You keep pumping your legs, but your stomach feels funny.",
   "ask": "Lucía is still waiting. What do you do?",
   "alt": "In a park, a laughing friend stands beside you while a younger girl waits nearby, looking hopeful.",
   "talk": "How do you decide how long a turn should be? What helps when lots of people want the same thing?",
   "scene": {
    "bg": "field",
    "me": [
     "thinking",
     "down"
    ],
    "them": [
     [
      "k2",
      "laugh",
      "down"
     ],
     [
      "k7",
      "hopeful",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "turn",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Hop off and say, “You can have this one. Can I have it back when you’re done?”",
     "impact": "Lucía gets a turn without having to ask, which can be hard for a little kid. You still get your swing back later. Bo might even follow along once he sees one swing open up.",
     "next": "While you wait, offer to give Lucía a push, or find something else to do with Bo.",
     "close": "Taking turns works best when someone starts."
    },
    {
     "id": "soon",
     "kind": "mixed",
     "act": "kind",
     "to": 1,
     "label": "Call over to her, “We’ll be done soon,” and keep swinging",
     "impact": "Noticing Lucía and talking to her was kind. But “soon” could mean almost anything, and little kids often wait a long time without saying a word. She’s still standing there while you swing.",
     "next": "Make it clear and real: “Two more minutes, then it’s yours.” Then really hop off.",
     "close": "A turn you promise should come with a time."
    },
    {
     "id": "pretend",
     "kind": "risky",
     "act": "ignore",
     "to": 1,
     "label": "Go along with Bo and keep looking the other way",
     "impact": "You got there first and you’re having fun, so not wanting to stop makes sense. But Lucía might decide big kids don’t share, or that the park isn’t for her. Looking away doesn’t make her stop waiting.",
     "next": "Slow down, hop off, and say, “Sorry, I didn’t mean to make you wait. Your turn.”",
     "close": "Pretending not to see doesn’t make it fair."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Bo have had the only two swings for a long time. A little girl named Lucía is standing close by, waiting. Bo whispers, “Pretend you don’t see her.” You keep swinging, but your stomach feels funny.",
     "ask": "Lucía is still waiting. What do you do?",
     "talk": "How long should a turn be? What helps when lots of kids want the same thing?",
     "choices": {
      "turn": {
       "label": "Hop off and say, “You can have this one. Can I have it back after?”",
       "impact": "Lucía gets a turn without having to ask, which is hard for little kids. You can swing again later. Bo might hop off soon too.",
       "next": "While you wait, give Lucía a push or play something else with Bo.",
       "close": "Taking turns starts with one person."
      },
      "soon": {
       "label": "Call out, “We’ll be done soon,” and keep swinging",
       "impact": "It was kind to notice Lucía. But “soon” can mean a long time to a little kid. She’s still waiting while you swing.",
       "next": "Make it clear: “Two more minutes, then it’s yours.” Then really hop off.",
       "close": "A promised turn needs a time."
      },
      "pretend": {
       "label": "Go along with Bo and keep looking away",
       "impact": "You got there first and you’re having fun. But Lucía might think big kids don’t share. Looking away doesn’t make her stop waiting.",
       "next": "Hop off and say, “Sorry you had to wait. Your turn.”",
       "close": "Pretending not to see isn’t fair."
      }
     }
    },
    "early": {
     "text": "You and Bo are on the swings. A little girl named Lucía is waiting. Bo says, “Don’t look at her.” You want to keep swinging.",
     "ask": "Lucía is waiting. What do you do?",
     "talk": "How do you take turns at the park?",
     "choices": {
      "turn": {
       "label": "Hop off and say, “Your turn!”",
       "impact": "Lucía gets to swing. She feels happy. You can swing again after her.",
       "next": "Give Lucía a push while you wait.",
       "close": "Taking turns is fair."
      },
      "soon": {
       "label": "Say, “Soon!” and keep swinging",
       "impact": "It is nice to talk to Lucía. But she does not know when. She waits and waits.",
       "next": "Say, “Two more swings, then it’s you.” Then get off.",
       "close": "Tell her when her turn is."
      },
      "pretend": {
       "label": "Keep swinging and look away",
       "impact": "Swinging is fun. But Lucía is still waiting. She feels left out.",
       "next": "Hop off. Say, “Sorry. Your turn now.”",
       "close": "Everyone gets a turn."
      }
     }
    }
   }
  },
  {
   "id": "fairness-tag",
   "title": "No more tag",
   "place": "Playground · Monday recess",
   "text": "After two kids bumped heads last week, the school made a new rule: no tag at recess. Tag is your favorite part of the day. Zainab nudges you toward the far corner by the fence. “The aides can’t see back there. Let’s just play.” Your feet itch to run.",
   "ask": "Zainab is already heading over. What do you do?",
   "alt": "Outside by a wall, a friend leans toward you with one hand out, talking, while you stand with your hands on your hips.",
   "talk": "Is there a rule you wish you could change? Who could you share your idea with, and how?",
   "scene": {
    "bg": "brick",
    "me": [
     "annoyed",
     "hip"
    ],
    "them": [
     [
      "k6",
      "cheeky",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "grumble",
     "kind": "mixed",
     "act": "silent",
     "label": "Stay on the blacktop and spend recess saying how unfair the rule is",
     "impact": "Following the rule even when you really don’t like it shows real self-control. But complaining doesn’t reach the people who made it. And recess slips by while you’re stuck on the one thing you can’t do.",
     "next": "Find a game you can play today, like a relay race or jump rope, and save your energy for sharing an idea.",
     "close": "Following a rule doesn’t mean you can’t speak up about it."
    },
    {
     "id": "letter",
     "kind": "strong",
     "act": "write",
     "label": "Play something else today, then write the principal a note with an idea for safer tag",
     "impact": "You followed the rule and still spoke up about it, which is how rules often change. An idea like tag only on the grass shows you heard the reason for the rule. The principal might not say yes, but now she knows what students think.",
     "next": "Ask Zainab and a few friends to add their names and ideas. Then bring the note to the office together.",
     "close": "The best way to disagree with a rule is out in the open."
    },
    {
     "id": "sneak",
     "kind": "risky",
     "act": "hide",
     "label": "Follow Zainab to the corner by the fence and play where nobody can see",
     "impact": "Wanting to play the game you love makes sense, and losing it feels like a big deal. But the rule came from someone getting hurt, and the corner is where no grown-up could help fast. If you’re caught, tag might be even harder to bring back.",
     "next": "Head back and say, “Let’s not. Let’s ask if tag can come back with some new rules.”",
     "close": "Playing in secret makes a rule harder to change."
    }
   ],
   "levels": {
    "upper": {
     "text": "Last week two kids bumped heads during tag. Now the school says no tag at recess. Tag is your favorite game. Zainab pulls your sleeve. “The aides can’t see by the back fence. Let’s just play.”",
     "ask": "Zainab is already walking over. What do you do?",
     "talk": "Is there a rule you wish you could change? Who could you share your idea with?",
     "choices": {
      "grumble": {
       "label": "Stay on the blacktop and complain about the rule all recess",
       "impact": "Following a rule you don’t like takes self-control. But complaining doesn’t reach the people who made it. And recess slips away.",
       "next": "Play something else today, like jump rope. Save your energy for sharing an idea.",
       "close": "You can follow a rule and still speak up."
      },
      "letter": {
       "label": "Play something else, then write the principal an idea for safer tag",
       "impact": "You followed the rule and still spoke up. An idea like tag on the grass only shows you know why the rule was made. The principal might not say yes, but she will know what kids think.",
       "next": "Ask Zainab and some friends to sign it. Bring it to the office together.",
       "close": "Speaking up in the open helps rules change."
      },
      "sneak": {
       "label": "Follow Zainab to the back fence and play there",
       "impact": "Wanting to play your favorite game makes sense. But the rule came from someone getting hurt. If you get caught, tag might not come back for a long time.",
       "next": "Turn around and say, “Let’s not. Let’s ask if tag can come back.”",
       "close": "Sneaking makes a rule harder to change."
      }
     }
    },
    "early": {
     "text": "Two kids bumped heads playing tag. Now there is a new rule. No tag at recess. Zainab says, “Let’s play by the fence. No one will see.”",
     "ask": "Zainab wants to play. What do you do?",
     "talk": "Is there a rule you wish you could change?",
     "choices": {
      "grumble": {
       "label": "Stand by the wall and be grumpy",
       "impact": "You did follow the rule. That is good. But being grumpy does not change it. Recess goes by.",
       "next": "Play a different game today, like jump rope.",
       "close": "You can follow a rule and still feel sad."
      },
      "letter": {
       "label": "Draw your teacher an idea for safe tag",
       "impact": "You follow the rule. You also share your idea. Your teacher can show it to the principal.",
       "next": "Ask Zainab to help you draw it.",
       "close": "Grown-ups like to hear kids’ ideas."
      },
      "sneak": {
       "label": "Go play tag by the fence",
       "impact": "Tag is fun. But the rule is there to keep kids safe. No one can help fast back there.",
       "next": "Say, “Let’s not. Let’s ask if tag can come back.”",
       "close": "Some rules help keep us safe."
      }
     }
    }
   }
  },
  {
   "id": "fairness-truck",
   "title": "Someone steps in front",
   "place": "Street fair · food truck line",
   "text": "You’ve waited in the taco truck line for ten minutes, and you’re almost at the window. Rory, a kid you know from school, walks up from the side looking at his phone and steps right in front of you. He doesn’t seem to see the line at all. Heat rises up your neck.",
   "ask": "He’s about to order. What do you do?",
   "alt": "Outside on a busy street, a kid looking at his phone stands just in front of you in a line.",
   "talk": "When someone cuts in front of you, what do you usually do? What words could you try next time?",
   "scene": {
    "bg": "brick",
    "me": [
     "annoyed",
     "down"
    ],
    "them": [
     [
      "k12",
      "neutral",
      "phone",
      "phone"
     ]
    ]
   },
   "choices": [
    {
     "id": "snap",
     "kind": "risky",
     "act": "joke",
     "label": "Say loudly, “Wow, nice move. The line’s back there, you know.”",
     "impact": "You waited a long time, so feeling annoyed is fair. But a sharp comment in front of people might make Rory defensive, even if he never meant to cut. Now it’s an argument instead of a quick fix.",
     "next": "Try again more calmly: “Sorry, that came out mean. The line actually starts back here.”",
     "close": "Most cuts get fixed faster with a calm voice."
    },
    {
     "id": "letgo",
     "kind": "mixed",
     "act": "breathe",
     "label": "Take a breath and tell yourself it’s only one more person",
     "impact": "Staying calm kept things peaceful, and one person really isn’t much. But the people behind you lost a spot too, and Rory might keep stepping into lines without knowing it. Your annoyed feeling may stick around.",
     "next": "Next time, try one friendly sentence: “Hey, I think the line’s back here.”",
     "close": "Speaking up calmly is part of keeping things fair."
    },
    {
     "id": "askhim",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Hey, Rory, did you see the line? It starts back here.”",
     "impact": "This gives Rory an easy way out, since he may really not have noticed. Most people step back when they’re asked kindly. And everyone behind you gets their place back too.",
     "next": "If he moves, say, “Thanks,” and let it be over. If he doesn’t, ask the adult you came with to help.",
     "close": "Assuming the best makes it easier for people to do right."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’ve waited in the taco truck line for ten minutes. You’re almost at the front. Rory, a kid from school, walks up looking at his phone. He steps right in front of you. He doesn’t seem to see the line.",
     "ask": "He’s about to order. What do you do?",
     "talk": "What do you usually do when someone cuts in front of you? What could you say next time?",
     "choices": {
      "snap": {
       "label": "Say loudly, “Wow, nice move. The line’s back there, you know.”",
       "impact": "You waited a long time, so being annoyed makes sense. But a sharp comment might make Rory argue back, even if he didn’t mean to cut.",
       "next": "Try again calmly: “Sorry, that sounded mean. The line starts back here.”",
       "close": "A calm voice fixes most cuts faster."
      },
      "letgo": {
       "label": "Take a breath and tell yourself it’s just one person",
       "impact": "Staying calm kept the peace. But the kids behind you lost a spot too. And Rory doesn’t even know he stepped in front.",
       "next": "Next time, try one friendly line: “Hey, I think the line is back here.”",
       "close": "Speaking up calmly helps keep things fair."
      },
      "askhim": {
       "label": "Say, “Hey, Rory, did you see the line? It starts back here.”",
       "impact": "Rory may really not have noticed. Asking kindly gives him an easy way to fix it. Most people step back when asked nicely.",
       "next": "If he moves, say, “Thanks,” and let it go. If not, ask the adult you came with.",
       "close": "Thinking the best of people helps them do right."
      }
     }
    },
    "early": {
     "text": "You wait in a long line for a snack. You are almost at the front. A boy named Rory steps in front of you. He is not looking at the line.",
     "ask": "Rory is in front of you. What do you do?",
     "talk": "What can you say if someone steps in front of you?",
     "choices": {
      "snap": {
       "label": "Say, “Hey! Go to the back!”",
       "impact": "You waited a long time. It is OK to feel mad. But loud words can start a fight.",
       "next": "Say it softer: “Sorry. The line is back there.”",
       "close": "A calm voice works better."
      },
      "letgo": {
       "label": "Take a big breath and wait",
       "impact": "You stay calm. That is good. But the kids behind you wait longer too. And Rory does not know.",
       "next": "Next time, say, “Hi, the line is back here.”",
       "close": "Kind words can fix a line."
      },
      "askhim": {
       "label": "Ask, “Hi Rory, did you see the line?”",
       "impact": "Maybe Rory did not see it. Now he knows. He can go to the back.",
       "next": "If he moves, say, “Thanks!” If not, tell your grown-up.",
       "close": "Ask kindly first."
      }
     }
    }
   }
  },
  {
   "id": "fairness-lavaball",
   "title": "Your game, your rules",
   "place": "Backyard · after dinner",
   "text": "You made up Lava Ball, and the neighborhood kids play it in your backyard most evenings. Tonight you win again, thanks to your rule that the inventor gets an extra life. Femi drops the ball. “Every rule you make helps you win.” Ingrid nods. Your cheeks burn.",
   "ask": "Everyone is waiting for you. What do you say?",
   "alt": "Outdoors in the evening, one friend points at you with a frown while another stands nearby with arms crossed.",
   "talk": "Who makes the rules when you and your friends play together? What makes a set of rules feel fair to everyone?",
   "scene": {
    "bg": "dusk",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k1",
      "annoyed",
      "point"
     ],
     [
      "k10",
      "firm",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "vote",
     "kind": "strong",
     "act": "share",
     "label": "Say, “Okay, fair. Let’s go through the rules together and vote on each one.”",
     "impact": "Admitting the rules tipped toward you takes courage, especially in front of friends. Letting everyone vote turns your game into the group’s game. People usually play harder and longer when the rules feel like theirs too.",
     "next": "Start with your extra-life rule: “Should everyone get one, or nobody?” Then go with the vote.",
     "close": "A game is more fun when anyone could win it."
    },
    {
     "id": "mine",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “It’s my game. If you don’t like the rules, don’t play.”",
     "impact": "It makes sense to feel proud of a game you invented. But telling friends to leave might mean they really do. A game with rules that only help you can turn into a game you play alone.",
     "next": "Try, “Sorry. You’re right, it isn’t fair. Which rule should we change first?”",
     "close": "Inventing the game doesn’t make the rules fair."
    },
    {
     "id": "drop",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Mumble, “Fine, no extra life for me,” and keep playing",
     "impact": "Dropping your extra life was a real step, and the game can keep going. But Femi said every rule helps you, and the others haven’t changed. A quiet fix to one rule might not feel like enough to the group.",
     "next": "Before the next game, ask, “Are there any other rules that feel unfair?” and really listen.",
     "close": "Fixing one rule is a start. Asking is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "You made up a game called Lava Ball. Your friends play it in your backyard most evenings. Tonight you win again because the inventor gets an extra life. Femi drops the ball. “Every rule helps you win.” Ingrid nods. Your cheeks burn.",
     "ask": "Everyone is waiting. What do you say?",
     "talk": "Who makes the rules when you play with friends? What makes rules feel fair?",
     "choices": {
      "vote": {
       "label": "Say, “Okay, fair. Let’s vote on each rule together.”",
       "impact": "Saying the rules helped you takes courage. Voting turns it into everyone’s game. Kids often play longer when the rules feel fair.",
       "next": "Start with the extra-life rule: “Everyone gets one, or nobody?”",
       "close": "A game is more fun when anyone can win."
      },
      "mine": {
       "label": "Say, “It’s my game. Don’t play if you don’t like it.”",
       "impact": "Being proud of your game makes sense. But your friends might really leave. Then you would be playing alone.",
       "next": "Try, “Sorry. You’re right. Which rule should we change first?”",
       "close": "Making the game doesn’t make the rules fair."
      },
      "drop": {
       "label": "Mumble, “Fine, no extra life,” and keep playing",
       "impact": "Dropping the extra life was a good step. But Femi said every rule helps you. The other rules still do.",
       "next": "Before the next game, ask, “Are any other rules unfair?” Then really listen.",
       "close": "Fixing one rule is a good start."
      }
     }
    },
    "early": {
     "text": "You made up a ball game. You play it with Femi and Ingrid. You always win. Femi says, “Your rules only help you!” Your face feels hot.",
     "ask": "Femi is upset. What do you say?",
     "talk": "How do you and your friends pick the rules?",
     "choices": {
      "vote": {
       "label": "Say, “Okay. Let’s pick the rules together.”",
       "impact": "Now everyone gets a say. Femi and Ingrid feel heard. Anyone can win.",
       "next": "Ask, “What rule should we change?”",
       "close": "Fair rules make games fun for all."
      },
      "mine": {
       "label": "Say, “My game, my rules!”",
       "impact": "You made the game. That is cool. But Femi and Ingrid may stop playing. Then you play alone.",
       "next": "Say, “Sorry. Let’s change the rules.”",
       "close": "Fair rules keep friends playing."
      },
      "drop": {
       "label": "Say, “Fine,” and change one rule",
       "impact": "Changing a rule is good. But the other rules still help only you. Femi is still upset.",
       "next": "Ask, “Any other rules you want to change?”",
       "close": "Ask your friends what is fair."
      }
     }
    }
   }
  },
  {
   "id": "fairness-upstairs",
   "title": "Cookies after lights-out",
   "place": "Yasmin’s room · sleepover night",
   "text": "It’s late at Yasmin’s sleepover, and her parents went to bed an hour ago. Their one rule was no food upstairs. Yasmin whispers, “I’ll sneak the cookies up. They’re asleep, they won’t know.” You’re hungry, and you don’t want to seem like no fun.",
   "ask": "Yasmin is already at the door. What do you say?",
   "alt": "In a bedroom at night, a friend whispers with a sly grin and one hand out while you hug your arms.",
   "talk": "What do you do when a friend’s family has a rule that’s different from yours? Why might their rule matter to them?",
   "scene": {
    "bg": "room",
    "me": [
     "uneasy",
     "hug"
    ],
    "them": [
     [
      "k4",
      "cheeky",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "sneak",
     "kind": "risky",
     "act": "giveIn",
     "label": "Whisper, “Okay, but be quiet,” and wait for her to bring them up",
     "impact": "Being hungry at a sleepover is real, and nobody wants to be the one who says no. But it’s her parents’ house and their rule, and crumbs upstairs are easy to find. If they do, they might think twice about the next sleepover.",
     "next": "Help clean up every crumb, and in the morning say, “We ate cookies upstairs. Sorry, we broke your rule.”",
     "close": "A host’s rules still count after they fall asleep."
    },
    {
     "id": "kitchen",
     "kind": "strong",
     "act": "kind",
     "label": "Whisper, “Let’s eat them in the kitchen instead, then come back up”",
     "impact": "You still get cookies, and Yasmin still gets her late-night snack. You didn’t make her feel silly, you just found a way that fits the rule. Her parents can wake up to a clean house and a sleepover that went well.",
     "next": "Tiptoe down together, eat at the table, and wipe it clean before you head back up.",
     "close": "You can respect a rule and still have fun."
    },
    {
     "id": "skip",
     "kind": "mixed",
     "act": "refuse",
     "label": "Say, “I’m not hungry,” and roll over to sleep",
     "impact": "You stayed out of breaking the rule, and that matters. But you weren’t honest about being hungry, and Yasmin might sneak the cookies up anyway. She might also feel like you left her on her own.",
     "next": "Try the real reason: “I’m hungry too, but your mom said no food upstairs. Kitchen?”",
     "close": "A real reason is easier to hear than an excuse."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s late at Yasmin’s sleepover. Her parents are asleep. Their one rule was no food upstairs. Yasmin whispers, “I’ll sneak the cookies up. They won’t know.” You’re hungry, and you don’t want to seem boring.",
     "ask": "Yasmin is at the door. What do you say?",
     "talk": "Has a friend’s family had a rule that’s different from yours? Why might it matter to them?",
     "choices": {
      "sneak": {
       "label": "Whisper, “Okay, but be quiet,” and wait for the cookies",
       "impact": "Being hungry is real, and nobody wants to be the one who says no. But it’s her parents’ rule. If they find crumbs, they might not say yes to the next sleepover.",
       "next": "Clean up every crumb. In the morning, say, “We ate upstairs. Sorry.”",
       "close": "House rules count even after bedtime."
      },
      "kitchen": {
       "label": "Whisper, “Let’s eat them in the kitchen, then come back up”",
       "impact": "You still get cookies, and so does Yasmin. You found a way that fits the rule. Her parents wake up to a clean house.",
       "next": "Tiptoe down, eat at the table, and wipe it clean after.",
       "close": "You can follow a rule and still have fun."
      },
      "skip": {
       "label": "Say, “I’m not hungry,” and roll over to sleep",
       "impact": "You didn’t break the rule, and that matters. But you weren’t honest about being hungry. Yasmin might sneak the cookies up anyway.",
       "next": "Try the truth: “I’m hungry too, but your mom said no food upstairs.”",
       "close": "The real reason is better than an excuse."
      }
     }
    },
    "early": {
     "text": "You sleep over at Yasmin’s house. Her mom said, “No snacks in the bedroom.” Now her mom is asleep. Yasmin says, “Let’s get cookies!”",
     "ask": "Yasmin wants cookies. What do you say?",
     "talk": "Does a friend’s house have different rules from yours?",
     "choices": {
      "sneak": {
       "label": "Say, “Okay!” and eat cookies in bed",
       "impact": "Cookies taste good. But her mom said no snacks in the bedroom. Crumbs get all over.",
       "next": "Clean up. Tell her mom, “Sorry, we ate in bed.”",
       "close": "Friends’ houses have rules too."
      },
      "kitchen": {
       "label": "Say, “Let’s eat them in the kitchen.”",
       "impact": "You both get a cookie. You follow the rule. Her mom will be glad.",
       "next": "Wipe the table when you are done.",
       "close": "You can follow rules and have fun."
      },
      "skip": {
       "label": "Say, “I’m not hungry,” and lie down",
       "impact": "You did not break the rule. But you are hungry. What you said was not true.",
       "next": "Say, “I am hungry. Let’s eat in the kitchen.”",
       "close": "Say the true reason."
      }
     }
    }
   }
  },
  {
   "id": "fairness-tickets",
   "title": "A handful of tickets",
   "place": "Classroom · Friday afternoon",
   "text": "Ms. Okonkwo trusts everyone to take one raffle ticket for each homework they turn in. Right now she’s at the door talking with a parent. Rafael tears a long strip off the roll and holds some out to you. “Everybody does it. Take a few.” The prize is a homework pass.",
   "ask": "Rafael is holding them out. What do you do?",
   "alt": "In a classroom, a classmate with a sly grin holds out a strip of paper tickets toward you.",
   "talk": "What rules at school only work because people are trusted to follow them? Why do those rules matter?",
   "scene": {
    "bg": "classroom",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k9",
      "cheeky",
      "offer",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Take only the tickets you earned and say nothing about Rafael’s",
     "impact": "Taking only what you earned keeps your own part fair, and that counts. But Rafael’s extra tickets still go in the jar, and everyone else’s real chances shrink. Saying nothing can feel a lot like going along.",
     "next": "Say something short and friendly: “Nah, I only did three. You should put those back.”",
     "close": "Being fair yourself is a start. Saying so helps more."
    },
    {
     "id": "nothanks",
     "kind": "strong",
     "act": "calm",
     "label": "Shake your head and say, “No thanks. Then my real tickets wouldn’t count for much.”",
     "impact": "You kept it light and about you, so Rafael doesn’t feel lectured. You also showed him that not everybody does it. He might quietly put some back, now that he isn’t the only one deciding.",
     "next": "Drop in only the tickets you earned. If extras keep showing up, let Ms. Okonkwo know the roll is easy to reach.",
     "close": "A rule built on trust works when people keep it."
    },
    {
     "id": "take",
     "kind": "risky",
     "act": "grab",
     "label": "Take a few, since everybody else seems to",
     "impact": "When it looks like everyone is doing it, holding back can feel pointless. But every extra ticket makes the drawing less fair for kids who only put in what they earned. And Ms. Okonkwo might stop trusting the whole class with the roll.",
     "next": "Pull the extras out before the drawing and put them back. Next time, say, “No thanks, I’ll just take mine.”",
     "close": "Everybody doing it doesn’t make it fair."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Okonkwo lets students take one raffle ticket for each homework they turn in. Today she is at the door talking to a parent. Rafael tears off a long strip of tickets. “Everybody does it. Take some.” The prize is a homework pass.",
     "ask": "Rafael holds them out. What do you do?",
     "talk": "Which rules at school work because people are trusted? Why do they matter?",
     "choices": {
      "quiet": {
       "label": "Take only the tickets you earned and say nothing",
       "impact": "Taking only what you earned is fair, and that counts. But Rafael’s extra tickets still go in the jar. Other kids have less of a chance.",
       "next": "Say something friendly: “Nah, I only did three. Put those back.”",
       "close": "Being fair is great. Saying it helps more."
      },
      "nothanks": {
       "label": "Say, “No thanks. Then my real tickets wouldn’t count,” and take only yours",
       "impact": "You kept it about you, so Rafael doesn’t feel bossed. He also sees that not everyone does it. He might put some back.",
       "next": "Put in only what you earned. If extras keep showing up, tell Ms. Okonkwo the roll is easy to reach.",
       "close": "Trust rules work when people keep them."
      },
      "take": {
       "label": "Take a few, since everyone else seems to",
       "impact": "When it seems like everyone does it, saying no can feel silly. But extra tickets make the drawing unfair for kids who were honest. Ms. Okonkwo might stop trusting the class.",
       "next": "Take your extras out before the drawing. Next time say, “No thanks, I’ll take mine.”",
       "close": "Everybody doing it doesn’t make it fair."
      }
     }
    },
    "early": {
     "title": "Extra stickers",
     "place": "Classroom · end of the day",
     "text": "You get one sticker for each book you read. You put it on the chart yourself. Rafael grabs five stickers. He says, “Take extra! Nobody will know.”",
     "ask": "Rafael holds out stickers. What do you do?",
     "talk": "What do you do when no one is checking?",
     "choices": {
      "quiet": {
       "label": "Take one sticker and say nothing",
       "impact": "You took only one. That is fair. But Rafael still has extra. That is not fair to the class.",
       "next": "Tell Rafael, “I just take one. You can put those back.”",
       "close": "Be fair, then help a friend be fair."
      },
      "nothanks": {
       "label": "Say, “No thanks. I read one book.”",
       "impact": "You tell the truth. Rafael sees that you play fair. He may put his extras back.",
       "next": "Put one sticker on the chart. Smile at Rafael.",
       "close": "One book, one sticker. That is fair."
      },
      "take": {
       "label": "Take some extra stickers",
       "impact": "Extra stickers look fun. But you did not read those books. Other kids did their reading.",
       "next": "Put the extras back. Say, “I just need one.”",
       "close": "Fair means taking only what you earned."
      }
     }
    }
   }
  }
 ]
});
