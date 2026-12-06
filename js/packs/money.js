/* ChoiceLabs — Money and smart choices (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js money */
CRData.pack({
 "topic": "money",
 "scenarios": [
  {
   "id": "money-telescope",
   "title": "Halfway to the telescope",
   "place": "Park · spring fair, Saturday",
   "text": "You’ve been saving your allowance for a telescope, and the jar at home is almost half full. You brought a little of it to the fair today. Aiyana tugs you toward the prize games. “Just three more tries each!” The coins feel heavy in your pocket.",
   "ask": "Aiyana is already at the booth. What do you do?",
   "alt": "In a park, your friend happily points toward the fair games while you stand with your hand on your chin, thinking.",
   "talk": "What is something you have saved up for, or would like to? What makes it hard to keep saving?",
   "scene": {
    "bg": "field",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k1",
      "happy",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "sitout",
     "kind": "mixed",
     "act": "refuse",
     "label": "Say, “I’m saving,” and sit on the bench while she plays",
     "impact": "Keeping your money for the telescope shows real focus. But sitting out the whole time can feel lonely, and Aiyana may think you don’t want to be with her. Saving doesn’t have to mean missing every fun thing.",
     "next": "Next time, choose a small fun amount before you go, and join in with that. You can still cheer her on: “One more, you’ve got this!”",
     "close": "Saving goes better when it doesn’t feel like a punishment."
    },
    {
     "id": "oneround",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “I’ll play one round with you, then I’m keeping the rest for my telescope”",
     "impact": "You get to have fun with Aiyana and still protect your goal. Deciding your limit out loud makes it easier to stop when the game gets exciting. Your jar stays almost half full, and the fair is still fun.",
     "next": "When you get home, put the coins you didn’t spend back in the jar and mark how close you are now. Seeing progress makes the next choice easier.",
     "close": "A little fun and a big goal can fit in the same pocket."
    },
    {
     "id": "keepplaying",
     "kind": "risky",
     "act": "giveIn",
     "label": "Keep playing round after round until the panda is won or the coins are gone",
     "impact": "The games are fun, and winning feels possible every single time. But small amounts add up fast, and those coins were weeks of saving. On the walk home, the telescope could feel much farther away.",
     "next": "If it happens, don’t give up on the goal. Count what’s left, start the jar again, and next time set a limit before you go: “One round, then I’m done.”",
     "close": "Small spends add up, and so do small savings."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are saving your allowance for a telescope. Your jar at home is almost half full. You brought some coins to the fair today. Aiyana pulls you toward the prize games. “Just three more tries!” The coins feel heavy in your pocket.",
     "ask": "Aiyana is at the booth. What do you do?",
     "talk": "What would you like to save up for? What makes saving hard for you?",
     "choices": {
      "sitout": {
       "label": "Say, “I’m saving,” and sit on the bench while she plays",
       "impact": "You kept your money for the telescope, and that takes focus. But sitting out can feel lonely. Aiyana may think you don’t want to play with her.",
       "next": "Next time, pick a small amount to spend before you go. Then you can join in and still save the rest.",
       "close": "Saving doesn’t mean missing all the fun."
      },
      "oneround": {
       "label": "Say, “I’ll play one round, then I’m saving the rest”",
       "impact": "You have fun with Aiyana and still keep your goal. Saying your limit out loud makes it easier to stop. Your jar stays almost half full.",
       "next": "At home, put the extra coins back in the jar. Mark how close you are to the telescope now.",
       "close": "A little fun and a big goal can both fit."
      },
      "keepplaying": {
       "label": "Keep playing round after round until the coins are gone",
       "impact": "The games are fun, and it feels like you could win. But small amounts add up fast. Those coins took weeks to save.",
       "next": "Don’t give up on your goal. Start the jar again. Next time, say, “One round, then I’m done.”",
       "close": "Small spends add up, and so do small savings."
      }
     }
    },
    "early": {
     "text": "You are saving coins for a toy telescope. You bring a few coins to the fair. Aiyana says, “Let’s play the ring game again!” You want to play. You want the telescope too.",
     "ask": "What do you do with your coins?",
     "talk": "What would you like to save your coins for?",
     "choices": {
      "sitout": {
       "label": "Say, “I’m saving,” and just sit and watch",
       "impact": "You keep your coins. That is good. But you feel left out, and Aiyana plays alone.",
       "next": "Next time, pick one game to play. Save the rest of your coins.",
       "close": "Saving can still be fun."
      },
      "oneround": {
       "label": "Play one game with Aiyana, then save the rest",
       "impact": "You have fun with Aiyana. You still have coins for the telescope. You feel proud.",
       "next": "At home, put your coins back in your jar.",
       "close": "One game is fun. Saving is fun too."
      },
      "keepplaying": {
       "label": "Play again and again until your coins are gone",
       "impact": "The games are fun. But now your coins are gone. The telescope feels far away.",
       "next": "Start saving again. Next time, say, “Just one game.”",
       "close": "Little coins add up fast."
      }
     }
    }
   }
  },
  {
   "id": "money-payback",
   "title": "What you still owe",
   "place": "School bus · Monday morning",
   "text": "Two weeks ago, Kenji paid for your snack on the field trip. You promised to pay him back today. But you spent your allowance over the weekend. Kenji drops into the seat next to you. “Hey, about that snack money?” Your ears get hot.",
   "ask": "Kenji is waiting for an answer. What do you say?",
   "alt": "On a school bus, a friend sits next to you and asks a question while you rub the back of your neck.",
   "talk": "Have you ever borrowed something and found it hard to pay back? What helped, or what would have helped?",
   "scene": {
    "bg": "bus",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k5",
      "curious",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "athome",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Oh, I left it at home. Tomorrow for sure”",
     "impact": "Wanting to get out of an awkward moment fast makes sense. But a promise you can’t keep tomorrow only moves the problem a day. If it keeps happening, Kenji may start to feel you don’t take the loan seriously.",
     "next": "Go back to the truth before tomorrow: “Sorry, I said that too fast. I spent my money. Can I pay you half on Friday and the rest next week?”",
     "close": "The truth about money is easier to hear than another delay."
    },
    {
     "id": "sister",
     "kind": "mixed",
     "act": "calm",
     "label": "Tell Kenji, “Tomorrow,” then borrow the money from your sister tonight to pay him",
     "impact": "Kenji gets paid, and you keep your word, which matters. But now you owe your sister instead, so the debt just moved. Borrowing to pay back a loan can turn into a chain that is hard to get out of.",
     "next": "Pay your sister back from your next allowance, and set that money aside the day you get it, before you spend anything else.",
     "close": "Paying back with more borrowing only moves the problem."
    },
    {
     "id": "plan",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I haven’t forgotten. I spent my allowance, but I can pay you half Friday and the rest next week”",
     "impact": "Owning it right away shows Kenji you take the loan seriously. A clear plan with real days is easier to trust than “soon.” He may be a little disappointed, but most friends respect honesty more than excuses.",
     "next": "Put a reminder where you’ll see it on Friday, and hand him the first half before he has to ask.",
     "close": "Paying back on time is a way of saying thank you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Two weeks ago, Kenji paid for your snack on the field trip. You promised to pay him back today. But you spent your allowance on Saturday. Kenji sits down next to you. “Hey, about that snack money?” Your ears feel hot.",
     "ask": "Kenji is waiting. What do you say?",
     "talk": "Have you ever borrowed something and found it hard to give back? What helped?",
     "choices": {
      "athome": {
       "label": "Say, “Oh, I left it at home. Tomorrow for sure”",
       "impact": "You want the awkward moment to end, and that makes sense. But tomorrow you still won’t have the money. Kenji may stop believing your promises.",
       "next": "Tell the truth before tomorrow. “Sorry, I spent it. Can I pay you half Friday and the rest next week?”",
       "close": "The truth is easier to hear than another excuse."
      },
      "sister": {
       "label": "Tell Kenji, “Tomorrow,” then borrow from your sister to pay him",
       "impact": "Kenji gets paid, and you keep your word. That matters. But now you owe your sister instead, so the problem just moved.",
       "next": "Pay your sister back from your next allowance. Put that money aside first, before you spend any.",
       "close": "Borrowing more only moves the problem."
      },
      "plan": {
       "label": "Say, “I spent it, but I can pay you half Friday and the rest next week”",
       "impact": "You tell the truth right away. A plan with real days is easy to trust. Kenji may be a little let down, but he knows you didn’t forget.",
       "next": "Put a reminder where you’ll see it. On Friday, pay him before he has to ask.",
       "close": "Paying back on time says thank you."
      }
     }
    },
    "early": {
     "text": "Kenji gave you a coin for a snack last week. You said, “I will pay you back.” But your coins are gone now. Kenji sits by you on the bus.",
     "ask": "What do you tell Kenji?",
     "talk": "Have you ever had to give something back?",
     "choices": {
      "athome": {
       "label": "Say, “I left it at home.”",
       "impact": "It ends the talk for now. But it is not true. Tomorrow you still have no coin.",
       "next": "Tell the truth. Say, “Sorry. I spent it. I will pay you soon.”",
       "close": "The truth is better than a fib."
      },
      "sister": {
       "label": "Ask your big sister for a coin for Kenji",
       "impact": "Kenji gets his coin. That is good. But now you owe your sister a coin.",
       "next": "Save your next coins. Pay your sister back.",
       "close": "Borrowing again moves the problem."
      },
      "plan": {
       "label": "Say, “I spent it. I will pay you Friday.”",
       "impact": "You tell the truth. Kenji knows when to expect his coin. He can trust you.",
       "next": "On Friday, give Kenji his coin first thing.",
       "close": "Paying back says thank you."
      }
     }
    }
   }
  },
  {
   "id": "money-split",
   "title": "Split three ways",
   "place": "Noodle shop · after practice",
   "text": "After practice, you, Noor and Marco eat at the noodle shop. You had a big bowl and a plate of dumplings. Noor only had a small soup. When the bill comes, Marco says, “Let’s just split it three ways.” Noor looks at the bill and goes quiet.",
   "ask": "Marco is holding out his hand for the money. What do you do?",
   "alt": "In a restaurant, one friend talks with a hand out while another friend looks down quietly, and you stand at the table thinking.",
   "talk": "When friends share a cost, how do you decide what is fair? Has a split ever felt unfair to you?",
   "scene": {
    "bg": "cafe",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k2",
      "talk",
      "half"
     ],
     [
      "k6",
      "uneasy",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "byorder",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Noor just had soup. Let’s each pay for what we ordered.”",
     "impact": "Speaking up costs you a little more, and that’s why it means something. Noor doesn’t pay for food she didn’t eat, and she doesn’t have to be the one to ask. Paying for what you ordered is a simple rule the group can use every time.",
     "next": "Make it easy: read out each person’s part from the bill so nobody has to do the math alone.",
     "close": "An even split is only fair when everyone had about the same."
    },
    {
     "id": "slip",
     "kind": "mixed",
     "act": "share",
     "to": 1,
     "label": "Agree to the even split, then quietly hand Noor some money afterward",
     "impact": "You noticed Noor and tried to make it right, which is kind. But taking money in secret can feel awkward for her, and the group still thinks an even split was fine. The same thing may happen next time.",
     "next": "Next time, say it at the table: “Let’s each pay for what we got.” It’s easier for everyone than fixing it afterward.",
     "close": "Fairness said out loud helps more than fairness fixed in secret."
    },
    {
     "id": "even",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say, “Sure, easy,” and put in your third",
     "impact": "An even split is quick, and nobody likes doing math at the table. But you ate the most, so Noor ends up paying for part of your meal. She may not say anything, but she might think twice before eating out with the group again.",
     "next": "You can still fix it: “Wait, I had way more than Noor. Let me pay my real part.”",
     "close": "Easy for you can be costly for someone else."
    }
   ],
   "levels": {
    "upper": {
     "text": "After practice, you, Noor and Marco eat at a noodle shop. You had a big bowl and dumplings. Noor only had a small soup. Marco says, “Let’s split the bill three ways.” Noor looks at the bill and goes quiet.",
     "ask": "Marco is waiting for the money. What do you do?",
     "talk": "When friends share a cost, what is a fair way to split it?",
     "choices": {
      "byorder": {
       "label": "Say, “Noor just had soup. Let’s each pay for what we got.”",
       "impact": "You pay a little more, and that’s fair because you ate more. Noor doesn’t pay for food she didn’t eat. She doesn’t have to ask, either.",
       "next": "Help out by reading each person’s part from the bill.",
       "close": "Even is only fair when everyone had the same."
      },
      "slip": {
       "label": "Agree to split it, then give Noor some money later",
       "impact": "You noticed Noor and tried to help, which is kind. But taking money in secret can feel awkward. And next time, the group may split it the same way.",
       "next": "Next time, say it at the table: “Let’s each pay for what we got.”",
       "close": "Say what’s fair out loud."
      },
      "even": {
       "label": "Say, “Sure, easy,” and pay a third",
       "impact": "Splitting it evenly is quick. But you ate the most, so Noor pays for some of your food. She may not say anything, but it isn’t fair to her.",
       "next": "Fix it now. “Wait, I had more than Noor. Let me pay my real part.”",
       "close": "Easy for you can cost someone else."
      }
     }
    },
    "early": {
     "title": "Paying for snacks",
     "place": "Snack stand · at the park",
     "text": "You, Noor and Marco buy snacks at the park stand. You got two treats. Noor got one small juice. Marco says, “Let’s all pay the same.” Noor looks down.",
     "ask": "What do you say?",
     "talk": "What is a fair way to share the cost of something?",
     "choices": {
      "byorder": {
       "label": "Say, “Let’s each pay for what we got.”",
       "impact": "Noor pays for her juice. You pay for your two treats. That is fair for everyone.",
       "next": "Help count who pays what.",
       "close": "Fair means paying for what you got."
      },
      "slip": {
       "label": "Pay the same, then give Noor a coin later",
       "impact": "That is kind. But Noor may feel funny about it. And next time it is the same.",
       "next": "Next time, say, “Let’s each pay for our own.”",
       "close": "Say what is fair out loud."
      },
      "even": {
       "label": "Say, “Okay!” and pay the same",
       "impact": "It is quick. But you got more snacks. Noor pays for part of yours.",
       "next": "Say, “Wait. I got more. I will pay more.”",
       "close": "Quick is not always fair."
      }
     }
    }
   }
  },
  {
   "id": "money-yardsale",
   "title": "Three pieces missing",
   "place": "Driveway · Saturday yard sale",
   "text": "Your family is having a yard sale, and you’re running the toy table. Zuri from down the street picks up your old dinosaur puzzle. “Is it all there?” she asks, holding out her money. You know three pieces went missing years ago. Your stomach flips.",
   "ask": "Zuri is waiting with her money out. What do you say?",
   "alt": "On a driveway outside, a neighbor kid holds out money with a hopeful look while you stand there, tense.",
   "talk": "When you sell or trade something, what do you think the other person deserves to know?",
   "scene": {
    "bg": "brick",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "k7",
      "hopeful",
      "offer",
      "cash"
     ]
    ]
   },
   "choices": [
    {
     "id": "almost",
     "kind": "mixed",
     "act": "calm",
     "label": "Say, “It’s almost all there,” and take the full price",
     "impact": "You didn’t lie, and that matters. But “almost” is fuzzy, and Zuri might picture one piece gone, not three. When she finds out at home, she may feel she paid too much for what she got.",
     "next": "Be exact and let her choose: “Three pieces are missing. Do you still want it for less?”",
     "close": "Exact words make a fair deal."
    },
    {
     "id": "tell",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “Three pieces are missing. You can have it for half, or pick something else.”",
     "impact": "Zuri gets to decide with the whole truth in front of her. Lowering the price makes the deal fair for what the puzzle really is. Neighbors who trust you are more likely to come back to the next sale.",
     "next": "Write “3 pieces missing” on a sticky note and put it on the box, so the next buyer knows too.",
     "close": "A fair sale leaves both people glad they made it."
    },
    {
     "id": "allthere",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Yep, it’s all there,” and take her money",
     "impact": "Wanting to make the sale makes sense, and three pieces seem small. But Zuri will find the gaps once she starts building. She might feel tricked, and she lives right down the street.",
     "next": "Find her today: “I was wrong about the puzzle. Three pieces are missing. Do you want some money back?”",
     "close": "A sale is only good if both sides know what they’re getting."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your family is having a yard sale. You are running the toy table. Zuri from down the street picks up your old dinosaur puzzle. “Is it all there?” she asks. You know three pieces are missing. Your stomach flips.",
     "ask": "Zuri is holding out her money. What do you say?",
     "talk": "When you sell or trade something, what should the other person know about it?",
     "choices": {
      "almost": {
       "label": "Say, “It’s almost all there,” and take the full price",
       "impact": "That isn’t a lie, and that matters. But Zuri might think only one piece is gone. She may feel she paid too much when she finds out.",
       "next": "Be exact. “Three pieces are missing. Do you still want it for less?”",
       "close": "Exact words make a fair deal."
      },
      "tell": {
       "label": "Say, “Three pieces are missing. You can have it for half.”",
       "impact": "Zuri knows the whole truth and gets to choose. The lower price is fair for what the puzzle really is. She’ll trust you next time.",
       "next": "Put a note on the box that says “3 pieces missing,” so the next buyer knows too.",
       "close": "A fair sale makes both people glad."
      },
      "allthere": {
       "label": "Say, “Yep, it’s all there,” and take her money",
       "impact": "You want to make the sale, and three pieces seem small. But Zuri will find the holes when she builds it. She may feel tricked.",
       "next": "Find her today. “I was wrong. Three pieces are missing. Do you want some money back?”",
       "close": "Both sides should know what they’re getting."
      }
     }
    },
    "early": {
     "text": "You are selling old toys in front of your house. Zuri wants your dinosaur puzzle. She asks, “Is it all there?” But three pieces are lost.",
     "ask": "What do you tell Zuri?",
     "talk": "When you trade toys, what should the other kid know?",
     "choices": {
      "almost": {
       "label": "Say, “It’s almost all there.”",
       "impact": "That is not a lie. But Zuri thinks only one piece is gone. She pays too much.",
       "next": "Tell her, “Three pieces are lost. Do you want it for less?”",
       "close": "Say exactly what is wrong."
      },
      "tell": {
       "label": "Say, “Three pieces are lost. It costs less.”",
       "impact": "Zuri knows the truth. She gets to choose. The deal is fair.",
       "next": "Put a note on the box that says “3 lost.”",
       "close": "A fair deal makes both kids happy."
      },
      "allthere": {
       "label": "Say, “Yes, it’s all there.”",
       "impact": "You sell the puzzle. But Zuri finds holes in it. She feels tricked.",
       "next": "Go tell her the truth. Give some coins back.",
       "close": "Tell the truth when you sell."
      }
     }
    }
   }
  },
  {
   "id": "money-jacket",
   "title": "The jacket everyone has",
   "place": "Kitchen · after school",
   "text": "Half your class has the same puffy jacket now, including Lucía, who sits next to you. You show Dad a picture of it. He looks for a long moment and says, “Not this month. We have other things to cover first.” Your face goes hot.",
   "ask": "Dad is waiting to see how you take it. What do you do?",
   "alt": "In a kitchen, Dad talks gently with one hand out while you stand with your arms crossed.",
   "talk": "Is there something you’ve wanted because your friends have it? How can you tell a want from a need?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "pout",
     "crossed"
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
     "id": "saveup",
     "kind": "strong",
     "act": "ask",
     "label": "Ask, “Okay. Could I save up for part of it, or put it on my birthday list?”",
     "impact": "You still want it, and that’s fine. Asking about a plan shows Dad you heard his reason. It turns a no-for-now into something you can work toward, and he may be glad to help you think it through.",
     "next": "Work out what you could put in, like part of your allowance each week, and write the plan down together.",
     "close": "A no for now can turn into a plan."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "silent",
     "label": "Say, “Fine,” and go to your room without another word",
     "impact": "You didn’t argue, and that’s respectful. But the want is still there, and so is the hurt. Dad can’t help with a plan he doesn’t know you want, and you may stew about it for days.",
     "next": "Come back later and say, “I was disappointed. Is there a way I could work toward it?”",
     "close": "Disappointment is easier to carry once you name it."
    },
    {
     "id": "everyone",
     "kind": "risky",
     "act": "yell",
     "label": "Say, “Everyone else’s parents got it for them!” and storm off",
     "impact": "Feeling left out stings, especially when that jacket is everywhere. But comparing your family to others can make Dad feel he has let you down, even when he’s making careful choices. It also makes a yes less likely later.",
     "next": "Go back and say, “Sorry. I was upset. Can we talk about how I could save for it?”",
     "close": "Every family plans its money differently, and that’s okay."
    }
   ],
   "levels": {
    "upper": {
     "text": "Lots of kids in your class have the same puffy jacket now. Even Lucía, who sits next to you, has one. You show Dad a picture. He says, “Not this month. We have other things to pay for first.” Your face gets hot.",
     "ask": "Dad is waiting. What do you do?",
     "talk": "Have you ever wanted something because a friend had it? How did you handle it?",
     "choices": {
      "saveup": {
       "label": "Ask, “Okay. Could I save up for part of it?”",
       "impact": "You still want it, and that’s okay. Asking about a plan shows Dad you heard him. Now you have something to work toward.",
       "next": "Decide how much of your allowance to save each week. Write the plan down with Dad.",
       "close": "A no for now can turn into a plan."
      },
      "fine": {
       "label": "Say, “Fine,” and go to your room",
       "impact": "You didn’t argue, and that’s respectful. But you still feel hurt inside. Dad can’t help with a plan he doesn’t know about.",
       "next": "Later, tell Dad, “I was sad. Is there a way I could work for it?”",
       "close": "Sad feelings get lighter when you say them."
      },
      "everyone": {
       "label": "Say, “Everyone else gets one!” and stomp off",
       "impact": "Feeling left out is hard. But comparing families can make Dad feel bad, even when he is choosing carefully.",
       "next": "Go back and say, “Sorry. I was upset. Can we talk about saving for it?”",
       "close": "Every family plans differently, and that’s okay."
      }
     }
    },
    "early": {
     "text": "Lucía has a new puffy jacket. Lots of kids have one. You ask Dad for one too. Dad says, “Not right now.” You feel sad.",
     "ask": "What do you say to Dad?",
     "talk": "What is something you want because a friend has it?",
     "choices": {
      "saveup": {
       "label": "Ask, “Can I save up for it?”",
       "impact": "Dad hears you. He can help you make a plan. Now you have something to work for.",
       "next": "Put a coin in your jar each week.",
       "close": "Not now can mean later."
      },
      "fine": {
       "label": "Say, “Fine,” and walk away",
       "impact": "You do not yell. That is good. But you still feel sad inside.",
       "next": "Later, tell Dad, “I felt sad. Can we make a plan?”",
       "close": "It helps to say how you feel."
      },
      "everyone": {
       "label": "Yell, “Everyone else gets one!”",
       "impact": "Feeling left out is hard. But yelling makes Dad feel sad too.",
       "next": "Say, “Sorry I yelled. I really want it.”",
       "close": "Each family has its own plan."
      }
     }
    }
   }
  },
  {
   "id": "money-change",
   "title": "The change doesn’t add up",
   "place": "Corner store · after school",
   "text": "You and your little brother Tomás buy two juices at the corner store. Outside, you count the change and stop. The cashier gave you back almost as much as you paid. Tomás grins. “Whoa, we’re rich!” The store door is still swinging behind you.",
   "ask": "Tomás is already making plans. What do you do?",
   "alt": "Outside by a street wall, your little brother laughs happily while you stand holding money in your hand, surprised.",
   "talk": "Have you ever been given too much by mistake? What made it easy or hard to say something?",
   "scene": {
    "bg": "brick",
    "me": [
     "shock",
     "hold",
     "cash"
    ],
    "them": [
     [
      "k9",
      "laugh",
      "down"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "keepit",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Their mistake, not ours,” and split it with Tomás",
     "impact": "It feels like luck, and you didn’t do anything to cause it. But the cashier’s drawer will come up short tonight, and someone may have to cover it. Tomás is also learning from watching what you do.",
     "next": "It isn’t too late. Walk back in now, or on your next visit: “I think you gave us too much change yesterday.”",
     "close": "Money you know isn’t yours never quite feels like yours."
    },
    {
     "id": "nexttime",
     "kind": "mixed",
     "act": "think",
     "label": "Put the extra in your pocket and plan to return it the next time you’re here",
     "impact": "You know it isn’t yours, and you really mean to give it back. But “next time” can slide into never, and the cashier’s count could be off tonight. Waiting also makes it harder to explain later.",
     "next": "Turn around while the door is still swinging. Giving it back now takes about one minute.",
     "close": "Good plans work best when they happen right away."
    },
    {
     "id": "goback",
     "kind": "strong",
     "act": "honest",
     "label": "Walk back in and say, “I think you gave us too much change”",
     "impact": "It takes a moment of courage, and you give up money that felt like a gift. The cashier’s drawer will add up tonight, and they’ll likely be grateful. Tomás sees what honest looks like when nobody would have known.",
     "next": "Next time, count your change at the counter before you leave. Mistakes are easiest to fix on the spot.",
     "close": "Honesty is easiest right when you notice."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and your little brother Tomás buy two juices at the corner store. Outside, you count your change. The cashier gave you back way too much, almost as much as you paid. Tomás laughs. “We’re rich!”",
     "ask": "Tomás is excited. What do you do?",
     "talk": "Have you ever been given too much of something by mistake? What did you do?",
     "choices": {
      "keepit": {
       "label": "Laugh, say, “Their mistake,” and split it with Tomás",
       "impact": "It feels lucky, and you didn’t cause the mistake. But the store will be short tonight. Tomás also learns from what you do.",
       "next": "Go back in now, or next time you visit. “I think you gave us too much change.”",
       "close": "Money that isn’t yours doesn’t feel like yours."
      },
      "nexttime": {
       "label": "Keep the extra and plan to return it next time",
       "impact": "You mean to give it back, and that’s good. But you might forget. The store will be missing it tonight.",
       "next": "Turn around now. Giving it back only takes a minute.",
       "close": "Good plans work best right away."
      },
      "goback": {
       "label": "Walk back in and say, “You gave us too much change”",
       "impact": "It takes a little courage to give up the money. The cashier will be glad. Tomás sees you be honest even when nobody would know.",
       "next": "Next time, count your change at the counter before you leave.",
       "close": "Honesty is easiest right when you notice."
      }
     }
    },
    "early": {
     "text": "Dad lets you and Tomás pay for juice at the store. Outside, you look at your coins. The cashier gave you too many coins back. Tomás says, “Yay, more coins!”",
     "ask": "What do you do with the coins?",
     "talk": "Have you ever gotten too much of something by mistake?",
     "choices": {
      "keepit": {
       "label": "Say, “Yay!” and keep the extra coins",
       "impact": "It feels lucky. But the coins belong to the store. Now the store is missing them.",
       "next": "Go back in. Say, “You gave us too many coins.”",
       "close": "Keep only what is yours."
      },
      "nexttime": {
       "label": "Keep them and give them back next time",
       "impact": "You want to give them back. That is good. But you might forget.",
       "next": "Go back in now. It only takes a minute.",
       "close": "Do the right thing right away."
      },
      "goback": {
       "label": "Go back in and give the extra coins back",
       "impact": "The store gets its coins back. The cashier says thank you. Tomás sees you tell the truth.",
       "next": "Next time, count your coins before you leave.",
       "close": "Giving back is the honest thing."
      }
     }
    }
   }
  },
  {
   "id": "money-allowance",
   "title": "Paid for a full week",
   "place": "Kitchen · Sunday night",
   "text": "Every Sunday, Mom pays your allowance for the week’s chores. This week you skipped the dishes three nights in a row. Mom is busy on her laptop, and she hands you the full amount. “Thanks for all your help,” she says. The money feels strange in your hand.",
   "ask": "Mom is already back to her work. What do you do?",
   "alt": "In a kitchen, Mom smiles and holds out money across the table while you rub the back of your neck.",
   "talk": "What jobs do you do at home? How do you feel when you skip one and nobody notices?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "mom",
      "smile",
      "offer",
      "cash"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "ownup",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I skipped the dishes three nights. I should only get part of it.”",
     "impact": "Speaking up costs you some money, which is why it’s hard. Mom learns she can trust you about chores, even when she isn’t checking. That trust can lead to more freedom later.",
     "next": "Offer a way to make it right: “Can I do the dishes tonight and tomorrow to make up for it?”",
     "close": "Being paid fairly feels better than being paid fully."
    },
    {
     "id": "extra",
     "kind": "mixed",
     "act": "think",
     "label": "Keep the money and quietly do extra dishes next week to make up for it",
     "impact": "You want to make it right, and extra work is real effort. But Mom never learns what happened, so it stays a secret between you and the sink. If she notices later, a small slip could look bigger than it was.",
     "next": "Tell her and offer the plan together: “I skipped the dishes, so I’ll do extra next week. Is that okay?”",
     "close": "Fixing it quietly still leaves something unsaid."
    },
    {
     "id": "pocket",
     "kind": "risky",
     "act": "hide",
     "label": "Say, “Thanks, Mom,” and slide the money into your pocket",
     "impact": "She’s busy, and it seems easier not to bring it up. But you know the dishes didn’t get done, and that feeling can stick around. If Mom finds out later, she may start checking every chore.",
     "next": "Go back tonight: “Mom, I skipped the dishes this week. Can I give some of this back or make it up?”",
     "close": "Money for work you didn’t do rarely feels earned."
    }
   ],
   "levels": {
    "upper": {
     "text": "Every Sunday, Mom pays your allowance for doing chores. This week you skipped the dishes three nights. Mom is busy on her laptop. She hands you the whole amount. “Thanks for your help,” she says.",
     "ask": "Mom is back to her work. What do you do?",
     "talk": "What chores do you do at home? How does it feel to skip one when nobody notices?",
     "choices": {
      "ownup": {
       "label": "Say, “I skipped the dishes three nights. I should get less.”",
       "impact": "You lose some money, and that’s hard. But Mom learns she can trust you, even when she isn’t checking.",
       "next": "Offer to fix it. “Can I do the dishes tonight and tomorrow?”",
       "close": "Fair pay feels better than full pay."
      },
      "extra": {
       "label": "Keep the money and do extra dishes next week",
       "impact": "You want to make it right, and that’s good. But Mom never finds out what happened. It stays a secret.",
       "next": "Tell Mom your plan. “I skipped the dishes, so I’ll do extra next week.”",
       "close": "A quiet fix still leaves something unsaid."
      },
      "pocket": {
       "label": "Say, “Thanks, Mom,” and put the money away",
       "impact": "Mom is busy, so it seems easy. But you know you skipped the dishes. That feeling can stick with you.",
       "next": "Go back tonight. “Mom, I skipped the dishes. Can I give some back?”",
       "close": "Money you didn’t earn doesn’t feel earned."
      }
     }
    },
    "early": {
     "text": "Mom gives you coins each week for doing jobs. This week you did not set the table. Mom is busy. She gives you all the coins.",
     "ask": "What do you tell Mom?",
     "talk": "What jobs do you do at home?",
     "choices": {
      "ownup": {
       "label": "Say, “I didn’t set the table this week.”",
       "impact": "Mom is glad you told her. She knows she can trust you. You can fix it.",
       "next": "Ask, “Can I set the table tonight?”",
       "close": "The truth feels good inside."
      },
      "extra": {
       "label": "Keep the coins and do more jobs next week",
       "impact": "You want to fix it. That is good. But Mom does not know what happened.",
       "next": "Tell Mom your plan. Then do it.",
       "close": "Fix it out loud."
      },
      "pocket": {
       "label": "Say, “Thanks!” and keep all the coins",
       "impact": "Mom is busy, so it is easy. But you know you skipped a job. That feels yucky.",
       "next": "Tell Mom, “I skipped a job. Here are some coins back.”",
       "close": "Coins feel best when you earn them."
      }
     }
    }
   }
  },
  {
   "id": "money-lend",
   "title": "Can I borrow more?",
   "place": "Museum gift shop · field trip",
   "text": "On the field trip, Hana holds up a glowing star map. “Can I borrow some money? I’ll pay you back.” Last month you lent her money for a book, and she never paid it back. Oliver is standing right there. Your jaw tightens.",
   "ask": "Hana is holding out her hand. What do you do?",
   "alt": "In a gift shop, a friend reaches out asking for money while another kid watches nearby, and you stand with your arms crossed.",
   "talk": "Is it hard for you to say no to a friend about money? What would you want a friend to say to you?",
   "scene": {
    "bg": "plain",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "k8",
      "plead",
      "reach"
     ],
     [
      "k3",
      "curious",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "lendagain",
     "kind": "mixed",
     "act": "share",
     "to": 0,
     "label": "Hand her the money and say nothing, even though you’re annoyed",
     "impact": "Helping a friend is generous, and you skipped an awkward moment. But the old loan is still unpaid, and now there are two. The annoyance can grow until it comes out later in a worse way.",
     "next": "Bring it up soon, kindly: “Hey, I still need back the book money and today’s. Can you pay me by next week?”",
     "close": "Lending feels kinder when you aren’t keeping score in silence."
    },
    {
     "id": "callout",
     "kind": "risky",
     "act": "yell",
     "to": 0,
     "label": "Say loudly, “You still owe me from last time!” in front of Oliver",
     "impact": "You have a fair point, and being asked again stings. But saying it in front of Oliver can embarrass Hana, and she may get defensive instead of paying. Your point gets lost in how you made it.",
     "next": "Find her alone later: “Sorry I said that in front of Oliver. Could you pay me back for the book when you can?”",
     "close": "A fair point lands better when it’s said in private."
    },
    {
     "id": "notyet",
     "kind": "strong",
     "act": "refuse",
     "to": 0,
     "label": "Say quietly, “I can’t this time. I’m still waiting on the book money from last month.”",
     "impact": "You’re honest without making a scene. Hana gets a clear answer and a gentle reminder at the same time. She may feel a little embarrassed, but she knows where things stand, and the friendship can stay easy.",
     "next": "Once she pays you back, you can decide about lending again. Until then, a simple “Not today” is enough.",
     "close": "A kind no can protect your money and your friendship."
    }
   ],
   "levels": {
    "upper": {
     "text": "On the field trip, Hana wants a glowing star map from the gift shop. “Can I borrow some money?” she asks. Last month you lent her money for a book, and she never paid it back. Oliver is right there.",
     "ask": "Hana is holding out her hand. What do you do?",
     "talk": "Is it hard to say no to a friend about money? What would make it easier?",
     "choices": {
      "lendagain": {
       "label": "Give her the money and say nothing, even though you’re annoyed",
       "impact": "Helping a friend is kind. But the old money is still unpaid, and now she owes you twice. The annoyed feeling can grow.",
       "next": "Bring it up kindly soon. “Can you pay me back for the book and today by next week?”",
       "close": "Lending is easier when you aren’t mad about it."
      },
      "callout": {
       "label": "Say loudly, “You still owe me from last time!”",
       "impact": "You’re right that she owes you. But saying it in front of Oliver can embarrass Hana. She may get upset instead of paying.",
       "next": "Talk to her alone. “Sorry I said that in front of Oliver. Can you pay me back soon?”",
       "close": "Money talk goes better in private."
      },
      "notyet": {
       "label": "Say quietly, “Not this time. I’m still waiting on the book money.”",
       "impact": "You’re honest, and you say it kindly. Hana gets a clear answer and a gentle reminder. Nobody gets embarrassed.",
       "next": "After she pays you back, you can decide about lending again.",
       "close": "A kind no can keep your money and your friend."
      }
     }
    },
    "early": {
     "text": "At the museum shop, Hana wants a star sticker. “Can I have some of your coins?” she asks. Last time, she did not pay you back. Oliver is right there.",
     "ask": "What do you say to Hana?",
     "talk": "Is it hard to say no to a friend?",
     "choices": {
      "lendagain": {
       "label": "Give her coins, but feel mad inside",
       "impact": "You help Hana. That is kind. But you feel mad, and she still owes you.",
       "next": "Later, say, “Can you pay me back soon?”",
       "close": "Say it kindly when someone owes you."
      },
      "callout": {
       "label": "Yell, “You never paid me back!”",
       "impact": "She does owe you. But yelling makes Hana feel bad in front of Oliver.",
       "next": "Say sorry. Then ask her alone, “Can you pay me back?”",
       "close": "Talk about it quietly."
      },
      "notyet": {
       "label": "Say, “Not today. Please pay me back first.”",
       "impact": "Hana hears the truth. You say it kindly. She knows what to do next.",
       "next": "When she pays you back, you can share again.",
       "close": "A kind no is still kind."
      }
     }
    }
   }
  },
  {
   "id": "money-teamgift",
   "title": "Only if you chip in",
   "place": "Soccer field · last practice",
   "text": "The team is buying Coach Abara a thank-you gift. Priya is collecting the money and says, “Only people who chip in the full amount sign the card.” Ji-woo glances at you and says quietly, “I can only give a little.” Your shoulders tense.",
   "ask": "Priya is handing you the card. What do you do?",
   "alt": "On a sports field, a teammate holds a card and talks bossily while another teammate looks down, and you stand there, tense.",
   "talk": "When a group buys something together, how can everyone be included even if they give different amounts?",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k12",
      "bossy",
      "hold",
      "paper"
     ],
     [
      "k11",
      "down",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "aside",
     "kind": "mixed",
     "act": "ask",
     "to": 0,
     "label": "Ask Priya on the side if Ji-woo can sign since he gave something",
     "impact": "You stood up for Ji-woo, and that matters. But other teammates may be in the same spot and too shy to say so. The rule that leaves people out is still the rule.",
     "next": "Suggest a change for everyone: “What if everyone gives what they can and everyone signs?”",
     "close": "Fixing it for one person is good. Fixing it for everyone is better."
    },
    {
     "id": "everyone",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Say, “It’s from the whole team. Let’s give what we can, and everybody signs.”",
     "impact": "The gift is a thank-you from the team, so the whole team belongs on the card. Your idea takes the pressure off Ji-woo and anyone else who is short, without pointing at them. Priya may like a plan that still collects enough.",
     "next": "Help keep amounts private: everyone drops their money in an envelope, and nobody counts out loud.",
     "close": "A thank-you from the team should have the whole team on it."
    },
    {
     "id": "rules",
     "kind": "risky",
     "act": "giveIn",
     "to": 0,
     "label": "Sign the card and shrug, “Rules are rules, I guess”",
     "impact": "Priya is doing a lot of work, and going along keeps things simple. But Ji-woo gets left off a thank-you he wanted to be part of, just because of money. Coach may notice the missing names too.",
     "next": "It’s not too late: “Hey Priya, can we let everyone sign? Ji-woo wants to be part of it too.”",
     "close": "Money shouldn’t decide who gets to say thank you."
    }
   ],
   "levels": {
    "upper": {
     "text": "The team is buying Coach Abara a thank-you gift. Priya is collecting the money. She says, “Only people who pay the full amount sign the card.” Ji-woo whispers to you, “I can only give a little.”",
     "ask": "Priya hands you the card. What do you do?",
     "talk": "When a group buys a gift together, how can everyone be part of it?",
     "choices": {
      "aside": {
       "label": "Ask Priya quietly if Ji-woo can sign since he gave something",
       "impact": "You stood up for Ji-woo, and that matters. But other kids may feel the same and be too shy to say so. The rule still leaves people out.",
       "next": "Suggest a change for everyone. “What if we all give what we can and all sign?”",
       "close": "Helping one person is good. Helping everyone is better."
      },
      "everyone": {
       "label": "Say, “It’s from the whole team. Let’s give what we can and all sign.”",
       "impact": "The gift is from the team, so the whole team belongs on the card. Ji-woo can join without anyone pointing at him.",
       "next": "Use an envelope for the money, so nobody has to say how much they gave.",
       "close": "A team thank-you should have the whole team on it."
      },
      "rules": {
       "label": "Sign the card and say, “Rules are rules”",
       "impact": "Going along is easy, and Priya is working hard. But Ji-woo is left off the card just because of money.",
       "next": "Go back and ask, “Priya, can everyone sign? Ji-woo wants to be part of it.”",
       "close": "Money shouldn’t decide who says thank you."
      }
     }
    },
    "early": {
     "text": "Your team is making a card for Coach Abara. Priya says, “Only kids who bring coins can sign.” Ji-woo has no coins today. He looks sad.",
     "ask": "Priya has the card. What do you say?",
     "talk": "How can everyone join in when you make a gift?",
     "choices": {
      "aside": {
       "label": "Ask Priya to let just Ji-woo sign",
       "impact": "Ji-woo gets to sign. That is kind. But other kids may still be left out.",
       "next": "Say, “Let’s let everyone sign.”",
       "close": "Help everyone join in."
      },
      "everyone": {
       "label": "Say, “It’s from the team. Everyone signs.”",
       "impact": "Ji-woo gets to sign. Everyone is part of the thank you. Coach sees the whole team.",
       "next": "Help Ji-woo find a spot on the card to sign.",
       "close": "A team card is for the whole team."
      },
      "rules": {
       "label": "Sign the card and say nothing",
       "impact": "It is quick. But Ji-woo is left out. He feels sad.",
       "next": "Ask Priya, “Can Ji-woo sign too?”",
       "close": "Coins should not keep a friend out."
      }
     }
    }
   }
  },
  {
   "id": "money-jar",
   "title": "Borrowed from the jar",
   "place": "Bedroom · Thursday night",
   "text": "The class trip money is due tomorrow, and you’re short because you spent some on snacks. Your sister Amara’s savings jar is right there on the shelf. She won’t be home until late. You could take some now and pay it back Sunday. Your heart thumps.",
   "ask": "Nobody else is in the room. What do you do?",
   "alt": "In a bedroom at night, you stand alone hugging your arms, looking toward a shelf.",
   "talk": "Have you ever been short on money for something you needed? Who could you ask, and what would you say?",
   "adult": "mom",
   "scene": {
    "bg": "room",
    "me": [
     "worried",
     "hug"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "take",
     "kind": "risky",
     "act": "grab",
     "label": "Take what you need from the jar and plan to put it back Sunday",
     "impact": "You really do plan to pay it back, and the trip matters. But Amara didn’t get a say, and that is what makes it taking instead of borrowing. If she counts her jar before Sunday, she may feel she can’t trust her own room.",
     "next": "Tell her tonight when she gets home: “I took some from your jar for the trip. I’m sorry. I’ll pay it back Sunday.”",
     "close": "Borrowing starts with asking."
    },
    {
     "id": "askmom",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Ask Mom, “Could I get next week’s allowance early to pay for the trip?”",
     "impact": "You face the problem straight on instead of going around it. Mom may say yes, or she may help you find another way, like an extra job. Either way, nobody’s savings get touched without asking.",
     "next": "Be ready to explain what happened with the snacks, and offer to have it taken out of next week. A clear plan makes a yes easier.",
     "close": "Asking out loud solves more than borrowing in secret."
    },
    {
     "id": "note",
     "kind": "mixed",
     "act": "write",
     "label": "Take the money but leave Amara a note saying how much and when you’ll pay it back",
     "impact": "Leaving a note is honest, and you aren’t hiding anything. But Amara still didn’t get to say yes or no. She might have been saving that money for something of her own.",
     "next": "Next time, reach her first: “Can I borrow some from your jar until Sunday?” Then she gets to choose.",
     "close": "Being honest about it is good. Asking first is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "The class trip money is due tomorrow. You spent some of yours on snacks, so you are short. Your sister Amara’s savings jar is on the shelf. She is out until late. You could take some and pay it back Sunday.",
     "ask": "Nobody else is around. What do you do?",
     "talk": "Have you ever been short on money? Who could you ask for help?",
     "choices": {
      "take": {
       "label": "Take what you need and plan to put it back Sunday",
       "impact": "You do plan to pay it back, and the trip matters. But Amara didn’t say yes. Without asking, it isn’t really borrowing.",
       "next": "Tell her tonight. “I took some from your jar. I’m sorry. I’ll pay it back Sunday.”",
       "close": "Borrowing starts with asking."
      },
      "askmom": {
       "label": "Ask Mom, “Could I get next week’s allowance early?”",
       "impact": "You face the problem instead of hiding it. Mom may say yes or help you find another way. Amara’s savings stay safe.",
       "next": "Tell Mom what happened with the snacks. Offer to have it come out of next week.",
       "close": "Asking out loud works better than taking in secret."
      },
      "note": {
       "label": "Take the money but leave Amara a note",
       "impact": "The note is honest, and you aren’t hiding anything. But Amara didn’t get to say yes or no. She may be saving for something too.",
       "next": "Next time, ask her first. “Can I borrow some until Sunday?”",
       "close": "Honest is good. Asking first is better."
      }
     }
    },
    "early": {
     "text": "You need coins for the class trip tomorrow. You don’t have enough. Your sister Amara’s piggy bank is on the shelf. Amara is not home.",
     "ask": "What do you do now?",
     "talk": "Who can you ask when you need help?",
     "choices": {
      "take": {
       "label": "Take some coins from Amara’s piggy bank",
       "impact": "You need the coins. But they are Amara’s coins. She did not say yes.",
       "next": "Tell Amara. Say sorry. Give the coins back.",
       "close": "Ask before you borrow."
      },
      "askmom": {
       "label": "Ask Mom, “Can you help me with trip coins?”",
       "impact": "Mom can help you make a plan. Amara’s coins stay safe. You feel better.",
       "next": "Tell Mom what happened to your coins.",
       "close": "Asking for help is a good plan."
      },
      "note": {
       "label": "Take the coins and leave Amara a note",
       "impact": "The note tells the truth. That is good. But Amara did not get to say yes.",
       "next": "Next time, ask Amara first.",
       "close": "Asking first is best."
      }
     }
    }
   }
  }
 ]
});
