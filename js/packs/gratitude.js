/* ChoiceLabs — Gratitude and jealousy (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js gratitude */
CRData.pack({
 "topic": "gratitude",
 "scenarios": [
  {
   "id": "gratitude-solo",
   "title": "Yusuf got the solo",
   "place": "Music room · after school",
   "text": "The spring concert list is taped to the music room door. You and Yusuf both tried out for the solo, and you practiced every night for weeks. His name is at the top. He spins around, grinning. “I got it!” Your throat feels tight, and your smile feels stuck on.",
   "ask": "Yusuf is waiting for you to say something. What do you do?",
   "alt": "In a music classroom, a friend smiles happily with his hands together while you stand with your arms hugged tight.",
   "talk": "When has a friend gotten something you really wanted? What helped you be happy for them and still be honest about your own feelings?",
   "scene": {
    "bg": "classroom",
    "me": [
     "stung",
     "hug"
    ],
    "them": [
     [
      "k5",
      "happy",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "shrug",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Well, you only got it because Ms. Ferreira likes you best”",
     "impact": "Losing something you worked hard for really hurts, and a joke can feel like a way to hide that. But Yusuf may hear that his win doesn’t count. His happy moment could turn into a sore spot between you.",
     "next": "Catch him before he leaves: “That was a rude thing to say. You earned it. I’m just disappointed for me.”",
     "close": "Your disappointment is real. It doesn’t have to shrink his good news."
    },
    {
     "id": "both",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Congrats, you really earned it. I’m bummed, but I’m glad it’s you”",
     "impact": "You told the truth about both feelings, and that is hard to do. Yusuf gets a real friend in his big moment. Being honest about the sting also means you don’t have to pretend all week.",
     "next": "Later, go somewhere quiet and let yourself feel let down. Then ask Ms. Ferreira what you could work on for next time.",
     "close": "You can be glad for a friend and sad for yourself at the same time."
    },
    {
     "id": "fake",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Say, “Great job,” fast, then say you have to go and leave",
     "impact": "You said something kind, and that matters. But leaving so quickly might make Yusuf wonder if you’re upset with him. And you walk home carrying a big feeling all by yourself.",
     "next": "Tonight, tell someone at home how much you wanted it. Tomorrow, ask Yusuf, “Want to practice your solo with me listening?”",
     "close": "A short congrats is a start. A real one takes a little more time."
    }
   ],
   "levels": {
    "upper": {
     "text": "The list for the spring concert is on the music room door. You and Yusuf both tried out for the solo. You practiced every night. His name is at the top. “I got it!” he shouts. Your throat feels tight.",
     "ask": "Yusuf is looking at you. What do you do?",
     "talk": "When did a friend get something you wanted? What helped you feel happy for them?",
     "choices": {
      "shrug": {
       "label": "Laugh and say, “You only got it because the teacher likes you”",
       "impact": "Losing hurts, and a joke can hide that. But Yusuf may think his win doesn’t count. His happy day could turn sour.",
       "next": "Find him before he goes. Say, “That was rude. You earned it. I’m just sad for me.”",
       "close": "Your sad feeling is real. His good news is real too."
      },
      "both": {
       "label": "Say, “Congrats, you earned it. I’m sad, but I’m glad it’s you”",
       "impact": "You were honest about both feelings. Yusuf gets a real friend on his big day. And you don’t have to pretend all week.",
       "next": "Later, take some quiet time to feel sad. Then ask Ms. Ferreira what to practice for next time.",
       "close": "You can be glad for a friend and sad for you."
      },
      "fake": {
       "label": "Say, “Great job,” fast, and hurry out the door",
       "impact": "You said something kind, and that counts. But Yusuf might wonder if you are mad at him. And you carry your sad feeling home alone.",
       "next": "Tell someone at home how much you wanted it. Tomorrow, offer to listen to Yusuf practice.",
       "close": "A real congrats takes a little more time."
      }
     }
    },
    "early": {
     "title": "Yusuf gets the song",
     "place": "Music room · after school",
     "text": "You and Yusuf both want to sing the special song. You practiced a lot. The teacher picks Yusuf. He jumps up and down. You feel sad inside.",
     "ask": "Yusuf looks at you. What do you do?",
     "talk": "How do you feel when a friend gets a turn you wanted?",
     "choices": {
      "shrug": {
       "label": "Say, “The teacher just likes you more”",
       "impact": "You feel sad, so you tease. But Yusuf feels bad now. His happy day is not happy anymore.",
       "next": "Say, “Sorry. You sing great. I just wanted it too.”",
       "close": "Your sad is okay. Teasing is not the fix."
      },
      "both": {
       "label": "Say, “Yay for you! I’m a little sad too”",
       "impact": "You tell the truth. Yusuf feels happy. You still get to feel sad, and that is okay.",
       "next": "Tell a grown-up you feel sad. Ask for a hug.",
       "close": "You can be happy and sad at once."
      },
      "fake": {
       "label": "Say, “Good job,” and run away fast",
       "impact": "You said a kind thing. That is good. But Yusuf thinks you are mad. You feel sad alone.",
       "next": "Tomorrow say, “I want to hear you sing!”",
       "close": "Stay a little. Friends like that."
      }
     }
    }
   }
  },
  {
   "id": "gratitude-scooter",
   "title": "Lucía’s new scooter",
   "place": "Sidewalk · Saturday afternoon",
   "text": "Your neighbor Lucía rolls up on a brand-new scooter with light-up wheels. Your scooter leans on the steps, scraped, with tape on one grip. Yesterday it seemed fine. Now it looks old. “Want to ride to the corner?” Lucía asks. Your stomach sinks a little.",
   "ask": "Lucía is waiting at the curb. What do you do?",
   "alt": "On a sidewalk by a brick wall, your neighbor waves happily while you stand with a small hopeful smile.",
   "talk": "What is something you own that you used to love and now feel less excited about? What made it change?",
   "scene": {
    "bg": "brick",
    "me": [
     "hopeful",
     "down"
    ],
    "them": [
     [
      "k7",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "race",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Those wheels are so cool! Let me grab mine. Race you to the corner?”",
     "impact": "Noticing her scooter out loud lets the jealous feeling pass instead of growing. Then you get what you actually wanted, an afternoon riding with a friend. Your old scooter still goes just as fast as it did yesterday.",
     "next": "While you ride, notice one thing you like about your own scooter, like how well you know its brakes.",
     "close": "What you have didn’t change. Only what you were comparing it to."
    },
    {
     "id": "inside",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “I don’t feel like it,” and go back inside",
     "impact": "It makes sense not to want your old scooter next to her shiny one. But going inside means you lose the whole afternoon. Lucía may think you don’t want to play with her, which isn’t true.",
     "next": "Go back out and say, “Sorry, I changed my mind. Can I still come?” Then bring your scooter.",
     "close": "Comparing can cost you more than the thing you wanted."
    },
    {
     "id": "borrow",
     "kind": "mixed",
     "act": "ask",
     "label": "Ask, “Can I just ride yours the whole time? Mine is junk”",
     "impact": "Wanting to try her new scooter is normal, and asking is better than grabbing. But asking for the whole time leaves Lucía with nothing to ride. And calling yours junk makes you like it even less.",
     "next": "Ask for a fair trade instead: “Want to switch for one ride down the block?”",
     "close": "A turn is fair. Taking the whole thing is not."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your neighbor Lucía rolls up on a new scooter with light-up wheels. Your scooter leans on the steps. The paint is scraped, and one grip has tape on it. Now it looks old. “Want to ride to the corner?” Lucía asks.",
     "ask": "Lucía is waiting. What do you do?",
     "talk": "What is something you used to love that now seems less exciting? What changed?",
     "choices": {
      "race": {
       "label": "Say, “Those wheels are cool! Race you to the corner?”",
       "impact": "Saying something nice helps the jealous feeling pass. Then you get an afternoon of riding with a friend. Your scooter is still fast.",
       "next": "As you ride, think of one thing you like about your own scooter.",
       "close": "Your scooter didn’t change. Only what you compared it to."
      },
      "inside": {
       "label": "Say, “I don’t feel like it,” and go inside",
       "impact": "It’s hard to ride an old scooter next to a new one. But going in means you miss all the fun. Lucía may think you don’t like her.",
       "next": "Go back out and say, “Sorry, I changed my mind. Can I come?”",
       "close": "Comparing can cost you the fun."
      },
      "borrow": {
       "label": "Ask, “Can I ride yours the whole time? Mine is junk”",
       "impact": "Wanting to try her scooter is normal, and asking is good. But then Lucía has nothing to ride. And calling yours junk makes you like it less.",
       "next": "Ask for a fair trade: “Want to switch for one ride down the block?”",
       "close": "A turn is fair. The whole time is not."
      }
     }
    },
    "early": {
     "text": "Lucía has a new scooter. The wheels light up! Your scooter is old and scraped. Now you don’t like it. Lucía says, “Want to ride?”",
     "ask": "What do you do?",
     "talk": "What old toy do you still love to play with?",
     "choices": {
      "race": {
       "label": "Say, “Cool wheels! Let’s ride together!”",
       "impact": "You say a nice thing. Then you both ride and have fun. Your scooter still goes fast.",
       "next": "As you ride, think of one thing you like about your scooter.",
       "close": "Playing together is the best part."
      },
      "inside": {
       "label": "Say, “No,” and go inside",
       "impact": "You feel sad about your old scooter. But now you miss the fun. Lucía rides alone.",
       "next": "Go back out. Say, “Can I still come ride?”",
       "close": "Your old scooter still works."
      },
      "borrow": {
       "label": "Ask, “Can I ride yours the whole time?”",
       "impact": "Asking is good. But now Lucía has no scooter to ride. That is not fair to her.",
       "next": "Say, “Can we trade for one ride?”",
       "close": "Take turns. That is fair."
      }
     }
    }
   }
  },
  {
   "id": "gratitude-swap",
   "title": "The gift swap",
   "place": "Art club · last meeting before break",
   "text": "At the art club gift swap, you gave Ngozi gel pens you chose carefully. Now you unwrap her gift to you: a coloring book of cartoon puppies, the kind your little cousin likes. Ngozi watches, twisting her sleeve. Your face goes still.",
   "ask": "Ngozi is waiting to see what you think. What do you do?",
   "alt": "In a club room, a classmate watches nervously with her hands together while you hold a book and think.",
   "talk": "Have you ever gotten a gift that wasn’t what you hoped for? What did you say, and how did it go?",
   "scene": {
    "bg": "plain",
    "me": [
     "confused",
     "hold",
     "book"
    ],
    "them": [
     [
      "k3",
      "nervous",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "babyish",
     "kind": "risky",
     "act": "joke",
     "label": "Hold it up and laugh, “Puppies? How old do you think I am?”",
     "impact": "It’s disappointing to give something great and get something that feels too young. A joke might get a laugh from the table. But Ngozi probably chose it with care, and being laughed at in front of the group could really sting.",
     "next": "Talk to her before club ends: “Sorry I joked about your gift. That wasn’t kind. Thanks for picking something for me.”",
     "close": "A gift is someone’s try at making you happy."
    },
    {
     "id": "polite",
     "kind": "mixed",
     "act": "silent",
     "label": "Say a flat “Thanks” and set it under your chair",
     "impact": "You didn’t say anything unkind, and that is real self-control. But a flat voice and a hidden gift can tell Ngozi you didn’t like it. She may spend the rest of club wondering what she did wrong.",
     "next": "Find one true thing to add: “Thanks, Ngozi. These drawings are really detailed. My cousin and I could color these together.”",
     "close": "You don’t have to love a gift to be warm about it."
    },
    {
     "id": "notice",
     "kind": "strong",
     "act": "kind",
     "label": "Flip through it and say, “Thanks, Ngozi! This one looks like your dog. Is that why you picked it?”",
     "impact": "You found something real to say instead of pretending. Asking about it lets Ngozi share why she chose it, which often turns out to be sweet. The gift may not be your style, but the thought behind it is easy to thank.",
     "next": "Later you can color a page with your cousin, or pass the book along to someone who will love it.",
     "close": "You can be thankful for the thought even when the gift isn’t your style."
    }
   ],
   "levels": {
    "upper": {
     "text": "Art club is doing a gift swap. You gave Ngozi a set of gel pens you picked out with care. Now you open her gift to you. It’s a coloring book of cartoon puppies, like the ones your little cousin likes. Ngozi watches you.",
     "ask": "Ngozi is waiting. What do you do?",
     "talk": "Have you ever gotten a gift you didn’t like? What did you say?",
     "choices": {
      "babyish": {
       "label": "Hold it up and laugh, “Puppies? I’m not a baby”",
       "impact": "It’s disappointing to get something that feels too young. But Ngozi chose it for you. Being laughed at in front of everyone could really hurt.",
       "next": "Before club ends, say, “Sorry I joked about your gift. Thanks for picking it.”",
       "close": "A gift is someone trying to make you happy."
      },
      "polite": {
       "label": "Say a flat “Thanks” and put it under your chair",
       "impact": "You didn’t say anything mean, and that took self-control. But your flat voice tells Ngozi you didn’t like it. She may worry the rest of club.",
       "next": "Add one true thing: “These drawings are so detailed. My cousin and I can color these.”",
       "close": "You don’t have to love a gift to be warm."
      },
      "notice": {
       "label": "Say, “Thanks, Ngozi! This puppy looks like your dog!”",
       "impact": "You found something true to say. Now Ngozi can tell you why she picked it. The gift isn’t your style, but her thought is easy to thank.",
       "next": "Later, color it with your cousin, or give it to someone who will love it.",
       "close": "You can be thankful for the thought behind a gift."
      }
     }
    },
    "early": {
     "text": "Your club trades gifts. Ngozi gives you a coloring book. It has baby puppies on it. You wanted something else. Ngozi watches you.",
     "ask": "What do you say to Ngozi?",
     "talk": "What can you say when you don’t like a gift?",
     "choices": {
      "babyish": {
       "label": "Laugh and say, “This is for babies!”",
       "impact": "You wanted a different gift. But Ngozi picked this for you. Now she feels sad.",
       "next": "Say, “Sorry, Ngozi. Thank you for my gift.”",
       "close": "Gifts come from kind hearts."
      },
      "polite": {
       "label": "Say “Thanks” in a flat voice",
       "impact": "You were not mean. That is good. But your voice sounds sad. Ngozi worries you don’t like it.",
       "next": "Smile and say, “The puppies are cute.”",
       "close": "A warm voice makes thanks feel real."
      },
      "notice": {
       "label": "Say, “Thank you! This puppy looks like yours!”",
       "impact": "You say a true, kind thing. Ngozi smiles. She tells you about her dog.",
       "next": "Color it with a friend or a cousin.",
       "close": "Say thank you for the kind thought."
      }
     }
    }
   }
  },
  {
   "id": "gratitude-cones",
   "title": "Last practice of the season",
   "place": "Soccer field · last practice",
   "text": "The last whistle of the season blows, and everyone sprints for the parking lot. Coach Mensah is alone, picking up cones. All season she stayed late to help with your left foot. Rosa waves from the gate. “Hurry, my mom’s waiting!” Your feet feel stuck.",
   "ask": "Rosa is waving, and Coach is still out there. What do you do?",
   "alt": "On a sports field, your coach looks up thoughtfully while a teammate waves from the side and you stand still, thinking.",
   "talk": "Who is a grown-up who has helped you this year without being asked? How might they know you noticed?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "coach",
      "thinking",
      "down"
     ],
     [
      "k12",
      "talk",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "shout",
     "kind": "mixed",
     "act": "kind",
     "to": 0,
     "label": "Yell, “Thanks, Coach!” across the field as you jog toward Rosa",
     "impact": "You said thank you, and Coach will probably smile. But a quick shout from far away can get lost in all the noise. She might not know which part of the season meant the most to you.",
     "next": "Next week, write her a short note with one real detail: “Thanks for staying late to work on my left foot. I scored with it twice.”",
     "close": "A thank-you lands better when it names what the person did."
    },
    {
     "id": "stack",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Tell Rosa “One minute!” and run over to help Coach stack the last cones",
     "impact": "Helping with the cones gives you a minute to say a real thank-you: “Thanks for all the extra practice. My left foot is way better.” Coach sees that her time mattered to you. Rosa can wait sixty seconds.",
     "next": "On the way to the car, think of one other adult who helped you this season, and plan to thank them too.",
     "close": "A minute of your time can mean a whole season to someone."
    },
    {
     "id": "run",
     "kind": "risky",
     "act": "walk",
     "to": 1,
     "label": "Run to catch up with Rosa and figure Coach knows you’re grateful",
     "impact": "It’s easy to think a coach just knows, especially when a friend is waiting. But Coach might not, and the season is over. The chance to thank her face to face may not come around again.",
     "next": "It isn’t too late. Ask a parent to help you send Coach a short message tonight saying what her extra help meant.",
     "close": "Thanks that stay in your head can’t reach anyone."
    }
   ],
   "levels": {
    "upper": {
     "text": "The last practice of the season is over. Everyone runs for the parking lot. Coach Mensah is picking up cones alone. All season she stayed late to help you. Rosa waves from the gate. “Hurry, my mom’s waiting!”",
     "ask": "Rosa is waiting. What do you do?",
     "talk": "Who is a grown-up who has helped you a lot this year? How could you thank them?",
     "choices": {
      "shout": {
       "label": "Yell, “Thanks, Coach!” as you jog toward Rosa",
       "impact": "You said thanks, and Coach will smile. But a quick yell from far away can get lost. She won’t know what part meant the most to you.",
       "next": "Write her a short note: “Thanks for staying late to help my left foot. It got so much better.”",
       "close": "The best thanks names what the person did."
      },
      "stack": {
       "label": "Tell Rosa “One minute!” and help Coach stack cones",
       "impact": "Now you have time to say a real thank-you. Coach sees that her extra help mattered. Rosa only waits one minute.",
       "next": "Think of one more grown-up who helped you this year. Thank them too.",
       "close": "One minute can mean a lot to someone."
      },
      "run": {
       "label": "Run to Rosa and figure Coach knows you’re thankful",
       "impact": "It’s easy to think Coach just knows. But she might not. The season is over, and the chance may not come back.",
       "next": "Ask a grown-up at home to help you send Coach a thank-you message tonight.",
       "close": "Thanks in your head can’t reach anyone."
      }
     }
    },
    "early": {
     "text": "Soccer is over for the year. Everyone runs to the cars. Coach Mensah picks up cones all by herself. Your friend Rosa calls, “Come on!”",
     "ask": "What do you do?",
     "talk": "Who helps you a lot? How can you say thank you?",
     "choices": {
      "shout": {
       "label": "Yell, “Thanks, Coach!” and keep running",
       "impact": "You said thanks. That is good. But you are far away. Coach may not hear you.",
       "next": "Next time, go close and say thank you.",
       "close": "Thank you is best up close."
      },
      "stack": {
       "label": "Help Coach pick up cones and say thanks",
       "impact": "Coach smiles big. She knows you liked her help. Rosa waits just a little.",
       "next": "Tell Coach one thing you liked, like kicking practice.",
       "close": "Saying thank you makes people glad."
      },
      "run": {
       "label": "Run to Rosa and go home",
       "impact": "Your friend is waiting, so you run. But Coach does not hear thank you. Soccer is over now.",
       "next": "Make Coach a thank-you picture at home.",
       "close": "It is never too late to say thanks."
      }
     }
    }
   }
  },
  {
   "id": "gratitude-poster",
   "title": "The only blue left",
   "place": "Mom’s car · Sunday evening",
   "text": "Your project is due tomorrow, and you forgot poster board. After her long shift, Mom drove you to three stores. The last one only had pale blue, and you planned for white. Mom rubs her eyes at a red light. Your chest feels tight.",
   "ask": "The car is quiet. What do you say?",
   "alt": "In a car, Mom gives a tired smile with one hand out while you hold a large paper on your lap.",
   "talk": "When has someone at home gone out of their way for you? How did you let them know you noticed?",
   "adult": "mom",
   "scene": {
    "bg": "plain",
    "me": [
     "down",
     "hold",
     "paper"
    ],
    "them": [
     [
      "mom",
      "smile",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "groan",
     "kind": "risky",
     "act": "yell",
     "label": "Groan, “It’s the wrong color. Now my whole project is going to look weird”",
     "impact": "You’re stressed, and a surprise change to your plan feels like one more problem. But Mom spent her evening fixing a problem you forgot about. Hearing only complaints might make her feel her effort went unseen.",
     "next": "Try again before you get home: “Sorry, Mom. I’m stressed, but thanks for driving all over for this.”",
     "close": "Stress is real. So is the help that got you here."
    },
    {
     "id": "mumble",
     "kind": "mixed",
     "act": "silent",
     "label": "Mumble “thanks” and stare out the window the rest of the way",
     "impact": "You did say thanks, and that counts. But a mumble can sound more like a sigh than a real thank-you. Mom may still be wondering if the trip was worth it.",
     "next": "When you get home, look at her and say it clearly: “Thanks for the three stores, Mom. That was a lot.”",
     "close": "Thanks means more when the person can hear it."
    },
    {
     "id": "plan",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Thanks for driving everywhere, Mom. Can you help me figure out what goes with blue?”",
     "impact": "You thanked her for the effort, not just the poster board. Asking for her ideas turns the drive home into time together instead of a grumpy ride. And blue might work better than you expect.",
     "next": "At home, sketch a quick plan that fits the blue. Next time, check your supply list on Friday.",
     "close": "A thank-you can turn a rough evening into a good one."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your project is due tomorrow, and you forgot to buy poster board. Mom drove you to three stores after work. The last one only had pale blue. You wanted white. Mom rubs her tired eyes at a red light.",
     "ask": "The car is quiet. What do you say?",
     "talk": "When did someone at home go out of their way for you? How did you show you noticed?",
     "choices": {
      "groan": {
       "label": "Groan, “It’s the wrong color. Now my project will look weird”",
       "impact": "You’re stressed, and that makes sense. But Mom spent her evening helping you. Hearing only complaints might make her feel her help didn’t count.",
       "next": "Try again: “Sorry, Mom. I’m stressed, but thank you for driving all over.”",
       "close": "Stress is real. So is the help you got."
      },
      "mumble": {
       "label": "Mumble “thanks” and look out the window",
       "impact": "You said thanks, and that counts. But a mumble sounds more like a sigh. Mom may wonder if the trip was worth it.",
       "next": "At home, look at Mom and say it clearly: “Thanks for the three stores.”",
       "close": "Thanks counts more when it is heard."
      },
      "plan": {
       "label": "Say, “Thanks for driving everywhere. Can you help me plan with blue?”",
       "impact": "You thanked Mom for her time, not just the poster. Now the ride home is fun planning time. Blue might look great.",
       "next": "Sketch a plan that fits the blue. Next time, check your supply list early.",
       "close": "A thank-you can turn a rough night around."
      }
     }
    },
    "early": {
     "title": "Blue paper",
     "place": "Mom’s car · after dinner",
     "text": "You need big paper for school. Mom drives to three stores to find it. She looks tired. The paper is blue. You wanted white.",
     "ask": "What do you say to Mom?",
     "talk": "Who helped you this week? Did you say thank you?",
     "choices": {
      "groan": {
       "label": "Groan, “Blue? That’s the wrong color!”",
       "impact": "You wanted white. That is okay. But Mom tried so hard. Now she feels sad.",
       "next": "Say, “Sorry, Mom. Thank you for finding it.”",
       "close": "Mom worked hard to help you."
      },
      "mumble": {
       "label": "Say “thanks” very quietly",
       "impact": "You said thanks. That is good. But Mom can’t hear it well. She is not sure you mean it.",
       "next": "Look at Mom. Say it again, nice and clear.",
       "close": "Say thanks so people can hear."
      },
      "plan": {
       "label": "Say, “Thanks, Mom! Help me make it pretty?”",
       "impact": "Mom smiles. She knows you are glad. Now you make plans together.",
       "next": "At home, draw your plan on the blue paper.",
       "close": "Blue can be pretty too."
      }
     }
    }
   }
  },
  {
   "id": "gratitude-snowtrip",
   "title": "Amina’s snow trip",
   "place": "Cafeteria · Friday lunch",
   "text": "At lunch, Amina is showing pictures of the cabin her family rented for winter break. Snow, sledding, a fireplace. Bao keeps asking questions. You’re staying home all break, like always, and you’ve never seen real snow. Your sandwich suddenly tastes like nothing.",
   "ask": "Amina asks what you’re doing for break. What do you say?",
   "alt": "In a cafeteria, a friend talks excitedly while another friend leans in curiously and you sit with your arms crossed.",
   "talk": "What is something you look forward to that doesn’t cost much or happen far away? Why does it matter to you?",
   "scene": {
    "bg": "cafe",
    "me": [
     "pout",
     "crossed"
    ],
    "them": [
     [
      "k6",
      "talk",
      "half"
     ],
     [
      "k2",
      "curious",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Say, “Just home. My cousins are coming for game night. Have you ever been sledding before?”",
     "impact": "You were honest about your break without making it sound small. Asking about sledding lets Amina enjoy her news, and you get to hear about snow. Saying your own plan out loud also reminds you that it is something to look forward to.",
     "next": "Tonight, make a short list of three things you’re excited about at home this break.",
     "close": "Someone else’s good news doesn’t take anything away from yours."
    },
    {
     "id": "mustbenice",
     "kind": "risky",
     "act": "ignore",
     "to": 0,
     "label": "Look away and say, “Must be nice. Some of us just stay home”",
     "impact": "Feeling left out when someone has a big trip is very normal. But this answer can make Amina feel guilty for being excited. Lunch could get awkward, and the feeling inside you stays just as heavy.",
     "next": "Fix it with something true: “Sorry, that came out sour. I’m a little jealous. Send me a picture of the snow?”",
     "close": "Naming jealousy out loud can shrink it."
    },
    {
     "id": "cool",
     "kind": "mixed",
     "act": "silent",
     "to": 0,
     "label": "Say, “Nothing much. Cool trip, though,” and go quiet for the rest of lunch",
     "impact": "You were polite and didn’t take anything from Amina, which is good. But “nothing much” isn’t really true, and it makes your own break sound empty. Going quiet keeps the jealous feeling inside where it grows.",
     "next": "Before the bell, add your real plans: “Actually, my cousins are coming. We do game night every year.”",
     "close": "Your plans count, even if they stay close to home."
    }
   ],
   "levels": {
    "upper": {
     "text": "At lunch, Amina shows pictures of the cabin her family rented for winter break. There’s snow, sledding and a fireplace. Bao asks lots of questions. You are staying home all break. You have never seen real snow.",
     "ask": "Amina asks, “What are you doing for break?” What do you do?",
     "talk": "What is something fun you look forward to at home? Why do you like it?",
     "choices": {
      "ask": {
       "label": "Say, “Just home. My cousins are coming! Have you ever been sledding?”",
       "impact": "You told the truth without making your break sound small. Amina gets to share her news. And saying your plan out loud reminds you it’s fun too.",
       "next": "Tonight, list three things you’re excited about at home this break.",
       "close": "A friend’s good news doesn’t take away yours."
      },
      "mustbenice": {
       "label": "Look away and say, “Must be nice. Some of us stay home”",
       "impact": "Feeling left out is normal. But this can make Amina feel bad for being happy. Lunch gets awkward, and you still feel heavy inside.",
       "next": "Say something true: “Sorry, I’m a little jealous. Will you send me a snow picture?”",
       "close": "Saying “I’m jealous” can make it smaller."
      },
      "cool": {
       "label": "Say, “Nothing much. Cool trip,” and go quiet",
       "impact": "You were polite, and that is good. But “nothing much” isn’t true. It makes your break sound empty, and the jealous feeling grows.",
       "next": "Add your real plan: “Actually, my cousins are coming for game night.”",
       "close": "Your plans count, even close to home."
      }
     }
    },
    "early": {
     "text": "Amina is going on a trip. She will play in the snow! You are staying home. You have never seen snow. You feel a little sad.",
     "ask": "Amina asks, “What will you do?” What do you say?",
     "talk": "What is something fun you do at home?",
     "choices": {
      "ask": {
       "label": "Say, “My cousins are coming! Is snow cold?”",
       "impact": "Amina is happy you asked. You tell your fun plan too. Now you both feel good.",
       "next": "Tonight, tell a grown-up three fun things at home.",
       "close": "Home can be fun too."
      },
      "mustbenice": {
       "label": "Look away and say, “I don’t care”",
       "impact": "You feel left out. That is okay. But Amina feels bad now. You still feel sad too.",
       "next": "Say, “Sorry. I wish I could see snow too.”",
       "close": "It is okay to say, “I wish.”"
      },
      "cool": {
       "label": "Say, “Nothing,” and stop talking",
       "impact": "You were not mean. That is good. But you do have a plan. Now nobody knows it.",
       "next": "Say, “My cousins are coming. We play games!”",
       "close": "Your plans count too."
      }
     }
    }
   }
  },
  {
   "id": "gratitude-markers",
   "title": "Forty-eight markers",
   "place": "Kitchen table · after dinner",
   "text": "Your little sister Lina finished her whole reading chart, so Mom brought home a box of forty-eight markers as a prize. Lina lines them up across the kitchen table. Your own markers are dried out. “Want to draw with me?” Lina asks. Your jaw clenches.",
   "ask": "Lina is holding out a marker. What do you do?",
   "alt": "At a kitchen table, your little sister happily holds out a paper while Mom smiles nearby and you stand with your arms crossed.",
   "talk": "When has a brother, sister or cousin gotten something and you didn’t? What helped the jealous feeling pass?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "k8",
      "happy",
      "offer",
      "paper"
     ],
     [
      "mom",
      "smile",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "notfair",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Say, “No. Why does she get a prize? I read way more than her”",
     "impact": "It can feel unfair when a sibling gets something new and you don’t. But Lina might hear that her hard work doesn’t count. Mom may feel stuck in the middle, and you miss out on drawing anyway.",
     "next": "Try again in a calmer voice: “Sorry, Lina. Your chart was hard work. Can I still draw with you?”",
     "close": "Your turn for good things can come without taking away hers."
    },
    {
     "id": "draw",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Sit down and say, “Sure. You worked really hard on that chart. Which color should I use?”",
     "impact": "You noticed Lina’s effort, which makes her prize feel even better to her. Letting her pick a color for you shows you’re on her side. And now you get to use forty-eight fresh markers too.",
     "next": "If you still feel left out later, tell Mom calmly: “I was a little jealous. Can I earn something new too?”",
     "close": "Celebrating someone can make room for you too."
    },
    {
     "id": "grab",
     "kind": "mixed",
     "act": "grab",
     "to": 0,
     "label": "Sit down to draw, but scoop up all the best colors and keep them on your side",
     "impact": "Saying yes to drawing with Lina is a kind start. But taking the best colors from her prize can make her feel like it isn’t really hers. She might stop wanting to share.",
     "next": "Push some back to her side and ask, “Can I borrow the purple when you’re done with it?”",
     "close": "Sharing works when it’s fair on both sides."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your little sister Lina finished her reading chart. Mom gave her a box of forty-eight markers as a prize. Lina spreads them out on the table. Your markers are all dried out. “Want to draw with me?” Lina asks.",
     "ask": "Lina holds out a marker. What do you do?",
     "talk": "When did a brother, sister or cousin get something you didn’t? What helped?",
     "choices": {
      "notfair": {
       "label": "Say, “No. Why does she get a prize? I read more than her”",
       "impact": "It can feel unfair when a sister gets something new. But Lina may think her hard work doesn’t count. And you miss out on drawing.",
       "next": "Try again: “Sorry, Lina. Your chart was hard. Can I still draw with you?”",
       "close": "Your good things can come without taking hers."
      },
      "draw": {
       "label": "Sit down and say, “Sure! You worked hard on that chart. Pick a color for me?”",
       "impact": "You noticed Lina’s hard work, and that makes her proud. Letting her pick shows you’re on her side. And you get to draw with new markers.",
       "next": "If you still feel left out, tell Mom calmly: “I felt jealous. Can I earn something too?”",
       "close": "Cheering for someone makes room for you too."
      },
      "grab": {
       "label": "Draw with her, but keep all the best colors on your side",
       "impact": "Drawing with Lina is a kind start. But taking her best colors makes the prize feel less like hers. She may not want to share again.",
       "next": "Push some back and ask, “Can I use the purple when you’re done?”",
       "close": "Sharing works when it’s fair for both."
      }
     }
    },
    "early": {
     "text": "Your little sister Lina did all her reading. Mom gives her new markers. Your markers are old and dry. Lina says, “Draw with me?”",
     "ask": "What do you do?",
     "talk": "How do you feel when someone else gets something new?",
     "choices": {
      "notfair": {
       "label": "Say, “No! That’s not fair!”",
       "impact": "You wanted new markers too. That is okay. But Lina feels sad. And you don’t get to draw.",
       "next": "Say, “Sorry, Lina. Can I draw with you?”",
       "close": "Be glad for her. Your turn will come."
      },
      "draw": {
       "label": "Say, “Yes! You did great reading!”",
       "impact": "Lina feels proud. You draw together. You both use the new markers.",
       "next": "Tell Mom if you still feel sad inside.",
       "close": "Being glad for others feels good."
      },
      "grab": {
       "label": "Draw, but take all the best colors",
       "impact": "You sit with Lina. That is nice. But she has no good colors now. That is not fair.",
       "next": "Give some back. Say, “We can share.”",
       "close": "Share the colors with her."
      }
     }
    }
   }
  },
  {
   "id": "gratitude-sprinkles",
   "title": "The night before your party",
   "place": "Kitchen · the night before your birthday",
   "text": "Tomorrow is your party: five friends, pizza in the backyard. Dad is frosting a homemade cake. But Zara’s party last week had a bounce house and a magician, and everyone still talks about it. Dad holds out the sprinkles. “Want to do the top?” Your shoulders slump.",
   "ask": "Dad is smiling, sprinkles in hand. What do you do?",
   "alt": "In a kitchen, Dad smiles and holds out his hand over a table while you stand with your head down.",
   "talk": "What is something simple your family does that you would miss if it stopped? What makes it special?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "down",
     "down"
    ],
    "them": [
     [
      "dad",
      "smile",
      "offer"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "babyish",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Never mind. Nobody’s going to think my party is fun,” and leave the kitchen",
     "impact": "Comparing your party to a big one is easy to do, and the worry is real. But Dad has been working on this all evening, and walking away might hurt. Your friends are coming to see you, not a magician.",
     "next": "Go back and say, “Sorry, Dad. I was comparing. Can I still do the sprinkles?”",
     "close": "Your friends are coming for you."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Shake on the sprinkles without a word, still thinking about Zara’s party",
     "impact": "You helped, and Dad gets some time with you. But your mind is somewhere else, so you both miss out on the fun part. Dad may notice you seem down and not know why.",
     "next": "Say what’s on your mind: “Zara’s party was huge. Do you think mine will be fun?” Dad will probably have a good answer.",
     "close": "A worry shared at the table usually gets smaller."
    },
    {
     "id": "rainbow",
     "kind": "strong",
     "act": "help",
     "label": "Take the sprinkles and say, “Can we make a rainbow on top? Thanks for making this, Dad”",
     "impact": "The comparing thoughts may not vanish right away, but you chose to notice what is in front of you. Dad hears that his work matters. And a cake you decorated yourself is something no rented castle can give you.",
     "next": "Before bed, think of three things you’re looking forward to tomorrow, like the friends who are coming.",
     "close": "A party is good because of who is there, not how big it is."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your birthday party is tomorrow. Five friends are coming for pizza in the backyard. Dad is frosting a homemade cake. But Zara’s party had a bounce house and a magician. Dad holds out the sprinkles. “Want to do the top?”",
     "ask": "Dad is waiting. What do you do?",
     "talk": "What simple thing does your family do that you love? What makes it special?",
     "choices": {
      "babyish": {
       "label": "Say, “Never mind. My party won’t be fun,” and leave",
       "impact": "It’s easy to compare your party to a big one. But Dad worked all evening on this. Walking away might hurt him.",
       "next": "Go back and say, “Sorry, Dad. I was comparing. Can I do the sprinkles?”",
       "close": "Your friends are coming for you."
      },
      "quiet": {
       "label": "Shake on sprinkles without a word, still thinking about Zara’s party",
       "impact": "You helped, and that’s good. But your mind is far away, so you both miss the fun. Dad may wonder why you seem sad.",
       "next": "Tell Dad, “Zara’s party was huge. Will mine be fun?” He can help.",
       "close": "A worry you share gets smaller."
      },
      "rainbow": {
       "label": "Say, “Can we make a rainbow on top? Thanks for making this, Dad”",
       "impact": "You chose to notice what is right in front of you. Dad hears that his work matters. And a cake you decorated is extra special.",
       "next": "Before bed, think of three things you can’t wait for tomorrow.",
       "close": "Parties are about who is there, not how big."
      }
     }
    },
    "early": {
     "text": "Your party is tomorrow. Dad is making your cake. But Zara had a big bounce house at her party. Dad says, “Want to add sprinkles?”",
     "ask": "What do you do?",
     "talk": "What do you love about birthdays at your house?",
     "choices": {
      "babyish": {
       "label": "Say, “My party won’t be fun,” and walk away",
       "impact": "You wish you had a bounce house. That is okay. But Dad made the cake for you. He feels sad.",
       "next": "Go back. Say, “Sorry, Dad. Can I help?”",
       "close": "Your friends come to see you."
      },
      "quiet": {
       "label": "Add the sprinkles but frown the whole time",
       "impact": "You help Dad. That is good. But you look sad. Dad does not know why.",
       "next": "Tell Dad what you feel. He can help.",
       "close": "Tell Dad when you feel sad."
      },
      "rainbow": {
       "label": "Say, “Yes! Thank you for my cake, Dad!”",
       "impact": "Dad smiles big. You make the cake pretty together. Now you feel happy too.",
       "next": "Think of the friends coming to play.",
       "close": "Friends make a party fun."
      }
     }
    }
   }
  },
  {
   "id": "gratitude-lastcopy",
   "title": "The last copy",
   "place": "Public library · Tuesday after school",
   "text": "You’ve waited weeks for book three of your favorite series. Today you race to the library shelf, and it’s gone. Then you see it in Arjun’s hands at the checkout desk. He holds it up and grins. “Finally got it! Have you read this series?” Your stomach drops.",
   "ask": "Arjun is waiting for an answer. What do you say?",
   "alt": "In a library, a classmate smiles and holds up a book while you stand with your hands clasped, a little nervous.",
   "talk": "When have you had to wait for something someone else got first? What helped you wait?",
   "scene": {
    "bg": "library",
    "me": [
     "worried",
     "together"
    ],
    "them": [
     [
      "k11",
      "happy",
      "hold",
      "book"
     ]
    ]
   },
   "choices": [
    {
     "id": "next",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Lucky! I’ve been waiting for that one. Tell me if it’s good,” then ask to put it on hold",
     "impact": "You admitted you wanted it without making Arjun feel bad for getting it first. Now you have someone to talk about the series with. Putting it on hold means your turn is coming.",
     "next": "While you wait, ask the librarian what else you might like, or reread book two so you’re ready.",
     "close": "Waiting your turn is easier when you’re glad for the person ahead of you."
    },
    {
     "id": "boring",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “I heard that one’s kind of boring,” hoping he puts it back",
     "impact": "Wanting the book that badly makes sense, and the trick might even work. But it isn’t true, and Arjun may feel tricked if he finds out. You could also spoil a book you’re both excited about.",
     "next": "Take it back right away: “Actually, I don’t know that. I’ve just been waiting for it. Tell me what happens. No spoilers!”",
     "close": "Wanting something doesn’t make it yours."
    },
    {
     "id": "shrug",
     "kind": "mixed",
     "act": "read",
     "label": "Shrug, grab a different book and tell yourself you didn’t want it that much",
     "impact": "Staying calm and moving on is a good skill. But telling yourself you didn’t care isn’t quite true, and you skip the easy step of putting it on hold. You might end up waiting even longer.",
     "next": "Before you leave, ask at the desk: “Can I get on the hold list for book three?”",
     "close": "It’s okay to admit you really want something."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’ve waited weeks for book three in your favorite series. Today the shelf is empty. Then you see the book in Arjun’s hands at the checkout desk. He grins. “Finally got it! Have you read these?” Your stomach drops.",
     "ask": "Arjun is waiting. What do you say?",
     "talk": "When did you have to wait for something someone else got first? What helped?",
     "choices": {
      "next": {
       "label": "Say, “Lucky! I want that one too,” and ask to get on the hold list",
       "impact": "You told the truth without making Arjun feel bad. Now you have someone to talk about the books with. Your turn is coming.",
       "next": "While you wait, ask the librarian for another good book, or reread book two.",
       "close": "Waiting is easier when you’re glad for the person ahead."
      },
      "boring": {
       "label": "Say, “I heard that one is boring,” so he puts it back",
       "impact": "Wanting the book so much makes sense. But it isn’t true, and Arjun may feel tricked. It could spoil the book for him.",
       "next": "Take it back: “Actually, I don’t know that. I just really want to read it.”",
       "close": "Wanting something doesn’t make it yours."
      },
      "shrug": {
       "label": "Shrug, grab another book and say you didn’t care anyway",
       "impact": "Staying calm is a good skill. But you did care, and now you skip the hold list. You may wait even longer.",
       "next": "Before you leave, ask, “Can I get on the hold list for book three?”",
       "close": "It’s okay to say you really want something."
      }
     }
    },
    "early": {
     "text": "You go to the library for your favorite book. It is not on the shelf. Arjun has it! He smiles at you.",
     "ask": "What do you say to Arjun?",
     "talk": "How does it feel to wait for your turn?",
     "choices": {
      "next": {
       "label": "Say, “I love that book! Can I go next?”",
       "impact": "Arjun says yes. He is happy you like it too. Now you have a turn coming.",
       "next": "Ask the librarian to save it for you.",
       "close": "Your turn will come."
      },
      "boring": {
       "label": "Say, “That book is boring,” so he puts it back",
       "impact": "You really want the book. But that is not true. Arjun feels tricked.",
       "next": "Say, “Sorry. It’s not boring. I just want it.”",
       "close": "Wanting it does not make it yours."
      },
      "shrug": {
       "label": "Say, “I didn’t want it anyway”",
       "impact": "You stay calm. That is good. But you did want it. Now no one saves it for you.",
       "next": "Ask, “Can I read it when Arjun is done?”",
       "close": "It is okay to say, “I want that.”"
      }
     }
    }
   }
  },
  {
   "id": "gratitude-papers",
   "title": "Papers all over the hall",
   "place": "Hallway · between classes",
   "text": "Your folder slips, and worksheets fan out across the busy hallway. Oren, a quiet kid you’ve hardly talked to, kneels and gathers them before they get stepped on. Your friend Hana smirks. “Aw, you have a helper.” A few kids look over, and your ears burn.",
   "ask": "Oren is holding out your papers. What do you do?",
   "alt": "In a school hallway with lockers, a quiet classmate holds out papers while a friend smirks and you rub your neck.",
   "talk": "Who has helped you in a small way lately? Was it easy or hard to thank them, and why?",
   "scene": {
    "bg": "hall",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k4",
      "neutral",
      "offer",
      "papers"
     ],
     [
      "k10",
      "smirk",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "mutter",
     "kind": "mixed",
     "act": "ignore",
     "to": 0,
     "label": "Mutter “thanks” without looking at him and hurry off with Hana",
     "impact": "You did say thanks, and that is something. But not looking at Oren can make it feel like you’re embarrassed by him. He helped you when nobody else did.",
     "next": "Next time you see him, look at him and say it properly: “Thanks for grabbing my papers earlier. That saved me.”",
     "close": "A thank-you counts more when you look at the person."
    },
    {
     "id": "thank",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Look at Oren and say, “Thanks a lot. That would’ve been a disaster,” and help him pick up the rest",
     "impact": "You thanked him clearly, even with people watching. Oren sees that his kindness was noticed. And Hana sees that being helped is nothing to be embarrassed about.",
     "next": "If Hana teases later, keep it light: “He helped me. I’m not going to be weird about that.”",
     "close": "Saying thanks out loud takes a little courage. It’s worth it."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "to": 0,
     "label": "Take the papers fast and laugh along with Hana, “Yeah, my personal assistant”",
     "impact": "When people are staring, laughing it off can feel like the quickest way out. But Oren went out of his way for you, and now the joke is on him. He might think twice before helping anyone again.",
     "next": "Find Oren later: “Sorry about that joke. Thanks for helping me. You didn’t have to.”",
     "close": "Help deserves thanks, not a laugh."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your folder slips, and papers spill across the busy hallway. Oren, a quiet kid you hardly know, kneels down to help pick them up. Your friend Hana smirks. “Aw, you have a helper.” Some kids look over. Your ears burn.",
     "ask": "Oren holds out your papers. What do you do?",
     "talk": "Who helped you in a small way lately? Was it easy to thank them?",
     "choices": {
      "mutter": {
       "label": "Mumble “thanks” without looking at him and walk off with Hana",
       "impact": "You said thanks, and that is something. But not looking at Oren can feel like you are embarrassed by him. He helped when nobody else did.",
       "next": "Next time you see him, look at him and say, “Thanks for helping with my papers.”",
       "close": "Look at people when you thank them."
      },
      "thank": {
       "label": "Look at Oren and say, “Thanks so much!” Then help him pick up the rest",
       "impact": "You thanked him clearly, even with kids watching. Oren knows his help mattered. Hana sees that getting help is no big deal.",
       "next": "If Hana teases later, say, “He helped me. That was nice.”",
       "close": "Saying thanks out loud takes a little courage."
      },
      "laugh": {
       "label": "Grab the papers and laugh with Hana, “Yeah, my helper”",
       "impact": "Laughing feels like a quick way out when kids stare. But Oren was kind to you, and now the joke is on him. He may not help next time.",
       "next": "Find Oren later and say, “Sorry about that joke. Thanks for helping.”",
       "close": "Help deserves a thank-you, not a laugh."
      }
     }
    },
    "early": {
     "text": "Your papers fall on the floor. Oren helps you pick them up. Your friend Hana giggles at you. Your face gets hot.",
     "ask": "Oren gives you the papers. What do you do?",
     "talk": "Who helped you today? How did you say thanks?",
     "choices": {
      "mutter": {
       "label": "Say “thanks” but look away",
       "impact": "You said thanks. That is good. But you did not look at Oren. He is not sure you mean it.",
       "next": "Look at Oren. Say, “Thank you for helping.”",
       "close": "Look at people when you say thanks."
      },
      "thank": {
       "label": "Look at Oren and say, “Thank you!”",
       "impact": "Oren smiles. He feels good he helped. Hana sees it is nice to help.",
       "next": "Help Oren pick up the last papers.",
       "close": "Saying thank you is brave and kind."
      },
      "laugh": {
       "label": "Laugh with Hana and take the papers",
       "impact": "You laugh because you feel shy. But Oren was kind. Now he feels sad.",
       "next": "Say, “Sorry, Oren. Thank you for helping.”",
       "close": "Say thank you when someone helps."
      }
     }
    }
   }
  }
 ]
});
