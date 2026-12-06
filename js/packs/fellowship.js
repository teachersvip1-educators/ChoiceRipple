/* ChoiceLabs — Church family and belonging (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js fellowship */
CRData.pack({
 "topic": "fellowship",
 "scenarios": [
  {
   "id": "fellowship-welcome",
   "title": "Someone by the door",
   "place": "Youth room · Wednesday night",
   "verse": {
    "ref": "Romans 15:7",
    "usfm": "ROM.15.7"
   },
   "text": "Your friends are picking teams for a game at youth group. A girl with a name tag that says Sadie stands by the door, staring at the floor. Ms. Castillo, the youth leader, catches your eye and nods toward her. Your friends call, “Hurry, you’re on our team!”",
   "ask": "Your team is waiting. What do you do?",
   "alt": "In a church youth room, a girl holding a paper stands by the door while your youth leader points toward her.",
   "talk": "What helped you, or could have helped you, the first time you went somewhere new? Who at church might be waiting for someone to notice them?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k4",
      "nervous",
      "hold",
      "paper"
     ],
     [
      "leader",
      "caring",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "someone",
     "kind": "risky",
     "act": "refuse",
     "to": 1,
     "label": "Shrug at Ms. Castillo and say, “Can someone else do it? They need me for the game”",
     "impact": "Wanting to stay with your friends makes sense, and the game is fun. But Sadie might stand there a while longer, wondering if anyone here wants her. A first visit is often decided in the first few minutes.",
     "next": "Go over, even late, and say, “Hi, sorry that took me so long. Want to be on our team?”",
     "close": "Someone’s first few minutes matter more than one game."
    },
    {
     "id": "wave",
     "kind": "mixed",
     "act": "kind",
     "to": 0,
     "label": "Wave Sadie over to a chair, say hi, then run back to your team",
     "impact": "You noticed her, and a hello really does help. But Sadie ends up sitting alone, watching a game she doesn’t know how to join. A chair is a start, but she still doesn’t have a person.",
     "next": "Before the game starts, go back and ask, “Want to play? You can be on my team.” Then tell her two people’s names.",
     "close": "A seat is good. A person to sit with is better."
    },
    {
     "id": "walk",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Walk over and say, “Hi, I’m glad you came. Want to be on our team? I’ll show you how it works”",
     "impact": "Your friends can wait one minute. Walking over shows Sadie that someone noticed her and wants her here. Bringing her into the game gives her something to do besides stand by the door.",
     "next": "Introduce her to each person on your team. After the game, sit with her for the talk and ask what she thought.",
     "close": "Welcoming someone is a small picture of how Jesus welcomes us."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friends are picking teams for a game at church. A girl with a name tag that says Sadie stands by the door. She is looking at the floor. Ms. Castillo, the leader, nods toward her. Your friends call, “Hurry, you’re on our team!”",
     "ask": "Your team is waiting. What do you do?",
     "talk": "What helped you the first time you went somewhere new? Who at church might need someone to notice them?",
     "choices": {
      "someone": {
       "label": "Tell Ms. Castillo, “Can someone else do it? They need me for the game”",
       "impact": "Wanting to stay with your friends makes sense. But Sadie might stand there even longer. She could start to think nobody wants her here.",
       "next": "Go over, even late, and say, “Hi, sorry I took so long. Want to be on our team?”",
       "close": "A new person’s first few minutes matter a lot."
      },
      "wave": {
       "label": "Wave Sadie over to a chair, say hi, then run back to your team",
       "impact": "You noticed her, and saying hi helps. But Sadie ends up sitting alone. She watches a game she does not know how to join.",
       "next": "Go back before the game starts and ask, “Want to play? You can be on my team.”",
       "close": "A seat is good. A friend to sit with is better."
      },
      "walk": {
       "label": "Walk over and say, “Hi, I’m glad you came. Want to be on our team?”",
       "impact": "Your friends can wait one minute. Walking over shows Sadie that someone is glad she came. Now she has a team and something to do.",
       "next": "Tell her the names of the kids on your team. Sit with her after the game too.",
       "close": "Jesus welcomes us, so we can welcome others."
      }
     }
    },
    "early": {
     "title": "A new girl at church",
     "text": "Kids at church are starting a game. A new girl named Sadie stands by the door. She looks shy. Ms. Castillo points at her. Your friends call, “Come play!”",
     "ask": "Your friends are calling. What do you do?",
     "talk": "How did you feel the first time you went somewhere new?",
     "choices": {
      "someone": {
       "label": "Say, “Someone else can help her”",
       "impact": "You want to play. That makes sense. But Sadie is still alone by the door.",
       "next": "Go to Sadie now. Say, “Hi! Do you want to play with us?”",
       "close": "Being new is easier with a friend."
      },
      "wave": {
       "label": "Wave hi, then run back to the game",
       "impact": "Waving is kind. But Sadie sits all alone. She does not know how to play.",
       "next": "Go back to Sadie. Say, “Come play with us.”",
       "close": "A wave is good. A friend is better."
      },
      "walk": {
       "label": "Go to Sadie and ask her to play",
       "impact": "Sadie sees you are glad she came. Now she gets to play too. Your friends can wait a minute.",
       "next": "Tell Sadie the names of your friends. Sit by her after the game.",
       "close": "Jesus welcomes you. You can welcome others."
      }
     }
    },
    "high": {
     "text": "You’re on the student leadership team, which mostly means helping run the games. Tonight a game is about to start when a girl you’ve never seen, name tag reading Sadie, slips in and stands by the back wall. Ms. Castillo looks at you and tilts her head toward her. Your team is already shouting your name.",
     "ask": "The game is about to start. What do you do?",
     "talk": "What made the difference for you the first time you walked into a new group? Who in your church might be waiting to be noticed?",
     "choices": {
      "someone": {
       "label": "Tell Ms. Castillo, “Can someone else grab her? I’m running this game”",
       "impact": "You do have a job tonight, so this feels reasonable. But Sadie is left standing by the wall, reading the room and deciding whether she belongs. A first visit is often settled in the first few minutes, long before anyone asks how it went.",
       "next": "Hand the game to a friend for a minute, then go over and say, “Hey, I’m glad you came. Want to jump in?”",
       "close": "Someone’s first five minutes can matter more than your plans."
      },
      "wave": {
       "label": "Point Sadie to a seat, say a quick hello, then get back to running the game",
       "impact": "You noticed her, and that already counts for something. But she ends up alone in a row of chairs, watching people who all know each other. A seat answers where to sit, not whether anyone cares she came.",
       "next": "When the game ends, go find her and ask, “What brought you tonight?” Then introduce her to two people by name.",
       "close": "A seat is a start. A person is a welcome."
      },
      "walk": {
       "label": "Jog over and say, “Hey, I’m glad you’re here. Want to be on my team? I’ll explain it”",
       "impact": "The game can wait thirty seconds. Walking over tells Sadie that someone here saw her and wants her in the room. Pulling her onto your team gives her a place to stand that isn’t the back wall, and a person she now knows.",
       "next": "Introduce her to your team by name. After the game, sit with her for the talk and ask what she thought of the night.",
       "close": "Welcoming someone is a small picture of how Jesus welcomes us."
      }
     }
    },
    "adult": {
     "place": "Church lobby · after the service",
     "text": "After the service, your usual friends are making lunch plans in the lobby. A woman whose name tag says Sadie stands near the welcome table with a visitor card, scanning the room. Ms. Castillo, who leads the welcome team, catches your eye and nods toward her. Your friends call, “Are you coming? We need a headcount.”",
     "ask": "Your friends are waiting. What do you do?",
     "talk": "What made you feel at home, or not, the first time you visited a church? Who in your congregation might be waiting to be noticed?",
     "choices": {
      "someone": {
       "label": "Tell Ms. Castillo, “Could someone else? My friends are waiting on me”",
       "impact": "Your friendships matter, and lunch after church is part of how they grow. But Sadie might stand by that table a while longer, wondering whether anyone here wants to know her. Visitors often decide about a church in the first few minutes, not during the sermon.",
       "next": "Go over before she leaves and say, “Hi, I’m sorry I didn’t come sooner. Is this your first time here?”",
       "close": "Someone’s first few minutes matter more than one lunch."
      },
      "wave": {
       "label": "Say hello to Sadie, point her to the coffee, then rejoin your friends",
       "impact": "You noticed her and spoke first, and that is kind. But she ends up holding a cup alone in a room full of people who know each other. Coffee answers where to stand, not whether anyone is glad she came.",
       "next": "Go back before your group leaves and ask, “What brought you here today?” Then introduce her to one person by name.",
       "close": "A cup of coffee is a start. A person is a welcome."
      },
      "walk": {
       "label": "Walk over, introduce yourself, and invite Sadie to join your group for lunch",
       "impact": "Your friends can wait a minute, and they will probably make room. Walking over shows Sadie that someone here noticed her and wants to know her. Lunch with a few people often does more than a whole morning of friendly nods.",
       "next": "Introduce her to each friend by name. Before you part, ask if she would like you to save her a seat next Sunday.",
       "close": "Welcoming someone is a small picture of how Jesus welcomes us."
      }
     }
    }
   }
  },
  {
   "id": "fellowship-couch",
   "title": "Room on the couch",
   "place": "Youth room · Sunday evening",
   "verse": {
    "ref": "Romans 12:10",
    "usfm": "ROM.12.10"
   },
   "text": "Every week you sit on the same old couch at youth group with Kenji and two other friends. Hana, who started coming this fall, walks up with her snack and asks, “Can I squeeze in?” Kenji laughs and says, “Sorry, it’s kind of our couch.” Hana’s smile slips.",
   "ask": "Hana is still standing there. What do you do?",
   "alt": "In a church youth room, a girl stands with a hopeful look while a boy beside you smirks with his arms crossed.",
   "talk": "Is there a group you belong to that is hard for new people to join? What could you do to make a little more room?",
   "scene": {
    "bg": "church",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k7",
      "hopeful",
      "down"
     ],
     [
      "k2",
      "smirk",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "scoot",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Scoot over and say, “There’s room. Kenji, slide down a little”",
     "impact": "Making room takes two seconds and tells Hana she belongs here too. Saying it lightly to Kenji keeps it friendly instead of turning it into a fight. Groups usually stay closed only because nobody is the first to move.",
     "next": "Ask Hana something about her week. Next Sunday, save her a spot before she has to ask.",
     "close": "Honoring others can be as simple as moving over."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Laugh along with Kenji and look down at your snack",
     "impact": "Laughing along is easy, especially when Kenji is your friend and he was half joking. But Hana might not hear it as a joke. She hears that this group is closed, and she might stop trying to join anyone here.",
     "next": "Find Hana after the talk and say, “Hey, that wasn’t okay. Sit with us next week, for real.”",
     "close": "A small laugh can close a door you never meant to close."
    },
    {
     "id": "floor",
     "kind": "mixed",
     "act": "help",
     "to": 0,
     "label": "Give Hana your spot and go sit on the floor by yourself",
     "impact": "Giving up your seat is generous, and Hana gets to sit. But now she is squeezed in next to people who just told her no, and you are on the floor. The rule about the couch is still there for the next new person.",
     "next": "Ask the whole group to make room: “Come on, we can fit five if we squish.”",
     "close": "Kindness goes further when the whole group makes room."
    }
   ],
   "levels": {
    "upper": {
     "text": "Every week you sit on the same couch at church with Kenji and two other friends. Hana started coming this fall. She walks up and asks, “Can I squeeze in?” Kenji laughs and says, “Sorry, it’s kind of our couch.” Hana stops smiling.",
     "ask": "Hana is still standing there. What do you do?",
     "talk": "Is there a group you are in that is hard for new kids to join? How could you make room?",
     "choices": {
      "scoot": {
       "label": "Scoot over and say, “There’s room. Kenji, slide down a little”",
       "impact": "Making room only takes a second. It tells Hana she belongs here too. Saying it in a friendly way to Kenji keeps it from turning into a fight.",
       "next": "Ask Hana something about her week. Next Sunday, save her a spot before she asks.",
       "close": "Honoring others can be as simple as moving over."
      },
      "laugh": {
       "label": "Laugh along with Kenji and look down at your snack",
       "impact": "Laughing along is easy when Kenji is your friend. But Hana may not think it is funny. She might feel like nobody wants her here.",
       "next": "Find Hana later and say, “That wasn’t okay. Please sit with us next week.”",
       "close": "A small laugh can still hurt someone."
      },
      "floor": {
       "label": "Give Hana your spot and go sit on the floor by yourself",
       "impact": "Giving up your seat is kind, and Hana gets to sit. But she is next to kids who just said no. And the couch is still closed to the next new kid.",
       "next": "Ask everyone to make room: “Come on, we can fit five if we squish.”",
       "close": "It works best when the whole group makes room."
      }
     }
    },
    "early": {
     "title": "Room on the rug",
     "place": "Kids’ church · Sunday morning",
     "text": "You sit on the same rug spot every week with Kenji. Hana asks, “Can I sit here?” Kenji says, “No, this is our spot.” Hana looks sad.",
     "ask": "Hana is waiting. What do you do?",
     "talk": "How can you make room for a new friend?",
     "choices": {
      "scoot": {
       "label": "Scoot over and say, “There’s room!”",
       "impact": "Hana gets a spot. She feels like she belongs. Kenji can scoot over too.",
       "next": "Ask Hana her favorite song. Save her a spot next week.",
       "close": "Love makes room for others."
      },
      "laugh": {
       "label": "Laugh with Kenji and look away",
       "impact": "Kenji is your friend, so laughing is easy. But Hana feels left out. She may not ask again.",
       "next": "Find Hana later. Say, “Sorry. Sit with us next time.”",
       "close": "Laughing along can hurt a friend."
      },
      "floor": {
       "label": "Give Hana your spot and sit alone",
       "impact": "That is kind. But now you sit all alone. And Kenji still says no to new kids.",
       "next": "Say, “Let’s all scoot. We can fit one more.”",
       "close": "It is best when everyone makes room."
      }
     }
    },
    "high": {
     "text": "Since freshman year, the worn-out couch in the youth room has belonged to you, Kenji and two friends. Hana, who transferred this fall and has come every week since, walks over with her plate and asks, “Mind if I squeeze in?” Kenji grins and says, “Sorry, it’s kind of reserved.” Hana’s smile slips.",
     "ask": "Hana is still standing there. What do you do?",
     "talk": "Which of your groups would be hard to break into if you were new? What would it take to make it a little more open?",
     "choices": {
      "scoot": {
       "label": "Scoot over and say, “Nah, there’s room. Kenji, slide down”",
       "impact": "Making room costs you a few inches and tells Hana she is part of this, not a guest at the edge of it. Saying it lightly to Kenji keeps it from becoming a confrontation. Most groups stay closed simply because nobody is the first to move.",
       "next": "Ask Hana how the move has gone so far. Next week, save her a spot before she has to ask again.",
       "close": "Honoring others can be as simple as moving over."
      },
      "laugh": {
       "label": "Smirk along with Kenji and go back to your phone",
       "impact": "Going along is easy when Kenji is your friend and he is half joking. But Hana hears something else: the people who have been here longest have closed ranks. She may quietly stop trying with anyone in the group.",
       "next": "Find her after the talk and say, “That was a bad joke. Seriously, sit with us next week.”",
       "close": "A small laugh can close a door you never meant to close."
      },
      "floor": {
       "label": "Give Hana your spot and go sit on the floor by the wall",
       "impact": "Giving up your seat is generous, and she does get to sit. But now she is wedged between people who just told her no, and you have removed yourself. The unspoken rule about the couch is still there for the next new person.",
       "next": "Speak to the whole group instead: “Come on, we fit five if we squish.” Then sit back down with everyone.",
       "close": "Kindness goes further when the whole group makes room."
      }
     }
    },
    "adult": {
     "title": "Room at the table",
     "place": "Fellowship hall · after church",
     "text": "Every Sunday after the service, you and three friends take the same table in the fellowship hall for coffee. Hana, who joined the church this fall, comes over with her cup and asks, “Mind if I join you?” Kenji laughs and says, “Sorry, this table’s kind of a standing thing.” Hana’s smile fades.",
     "ask": "Hana is still standing there. What do you do?",
     "talk": "Which circles in your church would be hard to enter if you were new? What would it take to open yours a little wider?",
     "choices": {
      "scoot": {
       "label": "Pull up a chair and say, “There’s always room. Kenji, scoot your cup over”",
       "impact": "Pulling up a chair takes a few seconds and tells Hana she is part of this church, not a visitor to it. Saying it lightly to Kenji keeps the moment warm rather than awkward. Long-standing groups usually stay closed only because nobody is the first to move.",
       "next": "Ask Hana how she found the church and what she is hoping for here. Next Sunday, look for her before she has to ask.",
       "close": "Honoring others can be as simple as pulling up a chair."
      },
      "laugh": {
       "label": "Chuckle along with Kenji and take a long sip of coffee",
       "impact": "Going along is easy when Kenji is a dear friend and clearly half joking. But Hana may not hear a joke. She hears that the people who have been here longest are full, and she might quietly stop trying.",
       "next": "Catch her before she leaves and say, “That came out wrong. We’d really like you to join us next week.”",
       "close": "A small laugh can close a door you never meant to close."
      },
      "floor": {
       "label": "Give Hana your seat and go chat with someone at another table",
       "impact": "Giving up your seat is gracious, and she does get to sit. But now she is next to people who just turned her away, without the one person who welcomed her. The unspoken rule about the table is still there for the next newcomer.",
       "next": "Speak to the whole table instead: “Let’s grab another chair. There’s room for five.” Then sit back down with everyone.",
       "close": "Welcome goes further when the whole table makes room."
      }
     }
    }
   }
  },
  {
   "id": "fellowship-missed",
   "title": "Spotted at the park",
   "place": "Park · Saturday afternoon",
   "verse": {
    "ref": "Hebrews 10:24–25",
    "usfm": "HEB.10.24-25"
   },
   "text": "Tomás used to sit next to you at church every week, but he hasn’t come in about two months. Nobody seems to know why. Now you spot him at the park, shooting hoops by himself. He looks up and sees you, and your stomach twists a little.",
   "ask": "Tomás has seen you. What do you do?",
   "alt": "At a park, a boy holding a basketball looks over at you with an unsure face.",
   "talk": "Is there someone who used to be around and isn’t anymore? What is a low-pressure way to let them know they are missed?",
   "scene": {
    "bg": "field",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "k5",
      "uneasy",
      "hold",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "duck",
     "kind": "risky",
     "act": "hide",
     "label": "Pretend you didn’t see him and take the long way around",
     "impact": "It feels awkward, and you don’t know what to say, so avoiding him seems easier. But Tomás saw you. He might decide that nobody from church cares whether he is there or not.",
     "next": "Walk back over and say, “Hey, Tomás. Want to shoot around?” You don’t have to bring up church at all.",
     "close": "Avoiding someone can say more than you meant."
    },
    {
     "id": "miss",
     "kind": "strong",
     "act": "ask",
     "label": "Walk over and say, “Hey! We miss you on Sundays. How have you been?” Then really listen",
     "impact": "Hearing he is missed lets Tomás know he still has a place. Asking how he is, instead of why he stopped coming, keeps it from feeling like pressure. He might have a reason that is hard to talk about, and now he knows someone cares.",
     "next": "Shoot hoops with him for a while. Later, send a short note: “Saving you a seat anytime. No pressure.”",
     "close": "Church family notices when someone is missing."
    },
    {
     "id": "hoops",
     "kind": "mixed",
     "act": "kind",
     "label": "Say hi and hang out, but talk about everything except church",
     "impact": "Saying hi is kind, and hanging out keeps your friendship going. But Tomás might never find out that people at church noticed he was gone. Leaving it out completely can feel like nobody missed him.",
     "next": "Before you leave, add one sentence: “By the way, we really miss you on Sundays.” Then let it be.",
     "close": "Sometimes people need to hear they were missed."
    }
   ],
   "levels": {
    "upper": {
     "text": "Tomás used to sit next to you at church every week. But he has not come in about two months, and nobody knows why. Now you see him at the park, shooting hoops alone. He looks up and sees you. Your stomach feels tight.",
     "ask": "Tomás has seen you. What do you do?",
     "talk": "Is there someone who used to be around and isn’t now? How could you let them know they are missed?",
     "choices": {
      "duck": {
       "label": "Pretend you didn’t see him and walk the other way",
       "impact": "It feels awkward, so walking away seems easier. But Tomás saw you. He might think nobody from church cares about him.",
       "next": "Go back and say, “Hey, Tomás. Want to shoot hoops?” You don’t have to talk about church.",
       "close": "Walking away can say more than you meant."
      },
      "miss": {
       "label": "Walk over and say, “Hey! We miss you at church. How are you?”",
       "impact": "Now Tomás knows he is missed. Asking how he is feels kind, not pushy. He might have a hard reason, and now he knows you care.",
       "next": "Shoot hoops with him for a while. Tell him, “I’ll save you a seat anytime.”",
       "close": "Church family notices when someone is gone."
      },
      "hoops": {
       "label": "Say hi and play, but don’t say anything about church",
       "impact": "Playing together is kind, and it keeps you friends. But Tomás might never know that people at church missed him.",
       "next": "Before you go, say, “By the way, we miss you at church.” Then let it be.",
       "close": "People like to hear that they were missed."
      }
     }
    },
    "early": {
     "text": "Tomás from church has not come in a long time. Now you see him at the park. He is playing ball by himself. He looks at you.",
     "ask": "Tomás sees you. What do you do?",
     "talk": "Who do you miss? How can you tell them?",
     "choices": {
      "duck": {
       "label": "Hide and walk the other way",
       "impact": "You feel shy. That is okay. But Tomás saw you. He may think nobody cares.",
       "next": "Go back. Say, “Hi, Tomás! Can I play too?”",
       "close": "A friend likes to be seen."
      },
      "miss": {
       "label": "Say, “Hi! I miss you at church!”",
       "impact": "Tomás smiles. He knows you miss him. He knows he has friends at church.",
       "next": "Play ball with him. Tell him you will save him a seat.",
       "close": "Church friends miss each other."
      },
      "hoops": {
       "label": "Play ball, but do not talk about church",
       "impact": "Playing is fun and kind. But Tomás does not know you miss him.",
       "next": "Before you go, say, “I miss you at church.”",
       "close": "It feels good to be missed."
      }
     }
    },
    "high": {
     "text": "Tomás has been in your youth group since sixth grade, but he hasn’t shown up since summer. Someone said he is working weekends now. Nobody really knows. Now you spot him on the park courts, shooting free throws alone. He glances over and sees you, and you feel a twist of awkwardness.",
     "ask": "Tomás has seen you. What do you do?",
     "talk": "Who has drifted out of your circle lately? What could you say that would sound like care rather than pressure?",
     "choices": {
      "duck": {
       "label": "Act like you didn’t notice him and cut across the far side of the park",
       "impact": "It is awkward, and you have no script, so skipping the moment feels easier. But Tomás saw you see him. He may read it as proof that nobody from youth group cares whether he comes back.",
       "next": "Turn around and say, “Hey, man. Mind if I shoot with you?” You don’t need to mention church at all.",
       "close": "Avoiding someone can say more than you meant."
      },
      "miss": {
       "label": "Walk over and say, “Hey, we miss you on Wednesdays. How’ve you been?” Then actually listen",
       "impact": "Hearing he is missed tells Tomás he still has a place. Asking how he is, not why he left, keeps it from sounding like a recruiting pitch. He may have a reason that is hard to say out loud, and now he knows someone cares either way.",
       "next": "Shoot around with him for a while. Later, text, “Saving you a seat anytime. No pressure either way.”",
       "close": "Church family notices when someone is missing."
      },
      "hoops": {
       "label": "Say hey and shoot around, but steer clear of anything about church",
       "impact": "Hanging out keeps the friendship real, and that matters. But Tomás may never learn that anyone at youth group noticed he was gone. Silence on the subject can feel like nobody missed him.",
       "next": "Before you leave, add one line: “For what it’s worth, it’s not the same without you on Wednesdays.” Then drop it.",
       "close": "Sometimes people need to hear they were missed."
      }
     }
    },
    "adult": {
     "text": "Tomás was in your small group for three years, then stopped coming sometime in the spring. You meant to check on him, but the months got busy. Now you spot him at the park on a Saturday, shooting baskets alone. He looks up and sees you, and you feel a twist of guilt and awkwardness.",
     "ask": "Tomás has seen you. What do you do?",
     "talk": "Who has quietly drifted away from your church or your circle? What could you say that would sound like care rather than pressure?",
     "choices": {
      "duck": {
       "label": "Act as if you didn’t see him and take the path around the other side",
       "impact": "It is awkward, and the guilt of not calling makes it worse, so avoiding him feels easier. But Tomás saw you. He may take it as confirmation that nobody from small group really noticed he was gone.",
       "next": "Turn around and say, “Tomás, good to see you. Mind if I shoot a few?” You don’t need to bring up church.",
       "close": "Avoiding someone can say more than you meant."
      },
      "miss": {
       "label": "Walk over and say, “We’ve missed you. I should have called. How are you doing?” Then listen",
       "impact": "Owning that you didn’t call clears the air, and hearing he is missed tells him he still has a place. Asking how he is, not why he left, keeps it from feeling like an obligation. He may be carrying something he has not told anyone.",
       "next": "Stay and talk as long as he wants. This week, send a short message: “Coffee sometime? No agenda.”",
       "close": "Church family notices when someone is missing."
      },
      "hoops": {
       "label": "Chat warmly about work and family, and leave church out of it",
       "impact": "Friendly conversation keeps the relationship alive, and that matters. But Tomás might never learn that anyone from small group noticed his empty chair. Leaving it unsaid can feel like nobody missed him.",
       "next": "Before you part, add one sentence: “For what it’s worth, the group isn’t the same without you.” Then let it rest.",
       "close": "Sometimes people need to hear they were missed."
      }
     }
    }
   }
  },
  {
   "id": "fellowship-chorus",
   "title": "A song in Spanish",
   "place": "Church · joint Sunday service",
   "verse": {
    "ref": "Revelation 7:9",
    "usfm": "REV.7.9"
   },
   "text": "Once a year, your church and the Spanish-speaking church that shares your building worship together. The band starts a song you don’t know, in Spanish. Valentina, from the other church, sings beside you with her eyes closed. Jordan nudges you and giggles.",
   "ask": "The chorus is starting again. What do you do?",
   "alt": "In a church, a girl beside you sings happily with her hands together while a boy giggles behind his hand.",
   "talk": "When have you been somewhere that felt unfamiliar? What helped you join in, or what could have?",
   "scene": {
    "bg": "church",
    "me": [
     "confused",
     "down"
    ],
    "them": [
     [
      "k10",
      "happy",
      "together"
     ],
     [
      "k2",
      "laugh",
      "mouthCover"
     ]
    ],
    "extra": "light"
   },
   "choices": [
    {
     "id": "learn",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Lean over and ask Valentina, “Can you help me with the chorus?” Then try singing it",
     "impact": "Trying the words, even badly, shows you are glad to worship with her church. Asking Valentina for help turns a strange moment into a shared one. The giggling usually fades when someone nearby is joining in.",
     "next": "After the service, thank Valentina and ask what the song means. Learn one line so you can sing it next year.",
     "close": "God’s family sings in many languages."
    },
    {
     "id": "giggle",
     "kind": "risky",
     "act": "joke",
     "to": 1,
     "label": "Giggle with Jordan and whisper funny guesses about what the words mean",
     "impact": "Feeling lost in a song is uncomfortable, and laughing lets some of that out. But Valentina is right beside you, and she might think you are laughing at her church. Something precious to her could start to feel like a joke.",
     "next": "Stop and whisper to Jordan, “Let’s try it instead.” After church, go say hi to Valentina.",
     "close": "What feels strange to you might be dear to someone else."
    },
    {
     "id": "stand",
     "kind": "mixed",
     "act": "silent",
     "label": "Stand still with your hands in your pockets and wait for a song you know",
     "impact": "Not joining the giggling is a good choice, and standing quietly is respectful. But you miss a chance to worship with people who are part of God’s family too. Valentina might wonder if you even want to be there.",
     "next": "Hum along, or ask Valentina to point to the words as they go. Even trying one line counts.",
     "close": "You can worship before you know every word."
    }
   ],
   "levels": {
    "upper": {
     "text": "Once a year, your church and the Spanish-speaking church in your building have church together. The band starts a song you don’t know. The words are in Spanish. Valentina sings next to you with her eyes closed. Jordan starts to giggle.",
     "ask": "The chorus is starting again. What do you do?",
     "talk": "When have you been somewhere that felt new and strange? What helped you join in?",
     "choices": {
      "learn": {
       "label": "Ask Valentina, “Can you help me with the chorus?” Then try to sing it",
       "impact": "Trying the words shows you are glad to be there. Asking Valentina turns a strange moment into a shared one. Jordan might even stop giggling and join in.",
       "next": "After church, thank Valentina. Ask her what the song means.",
       "close": "God’s family sings in many languages."
      },
      "giggle": {
       "label": "Giggle with Jordan and whisper silly guesses about the words",
       "impact": "Feeling lost is uncomfortable, and laughing can help with that. But Valentina is right next to you. She might think you are laughing at her church.",
       "next": "Whisper to Jordan, “Let’s try it instead.” After church, say hi to Valentina.",
       "close": "What feels strange to you might be special to someone else."
      },
      "stand": {
       "label": "Stand still and wait for a song you know",
       "impact": "Not giggling is a good choice, and standing quietly is polite. But you miss a chance to worship with God’s family. Valentina might wonder if you want to be there.",
       "next": "Try humming along, or ask Valentina to point to the words.",
       "close": "You can worship before you know every word."
      }
     }
    },
    "early": {
     "text": "Today two churches have church together. A new song starts. The words are in Spanish. Valentina sings next to you. Jordan starts to giggle.",
     "ask": "The song keeps going. What do you do?",
     "talk": "What helps you when something feels new?",
     "choices": {
      "learn": {
       "label": "Ask Valentina to help you sing",
       "impact": "Valentina smiles and helps you. Now you sing together. It feels good.",
       "next": "Say thank you to Valentina after church.",
       "close": "God’s family sings in many ways."
      },
      "giggle": {
       "label": "Giggle with Jordan",
       "impact": "The song is new, so it feels funny. But Valentina might feel sad. She loves this song.",
       "next": "Stop giggling. Try to sing along.",
       "close": "Someone else might love this song."
      },
      "stand": {
       "label": "Stand still and wait for the song to end",
       "impact": "You did not giggle. That is good. But you did not sing with God’s family.",
       "next": "Try to hum along next time.",
       "close": "You can sing to God in any way."
      }
     }
    },
    "high": {
     "text": "Once a year, your church and the Spanish-speaking congregation that shares the building hold one combined service. The worship team launches into a song you have never heard, in Spanish. Valentina, from the other congregation, sings beside you with her eyes closed. Jordan elbows you and starts to snicker.",
     "ask": "The chorus is coming around again. What do you do?",
     "talk": "When have you been the outsider in a room full of people who knew what to do? What helped you join in, or what might have?",
     "choices": {
      "learn": {
       "label": "Ask Valentina, “Can you walk me through the chorus?” Then actually sing it",
       "impact": "Attempting the words, accent and all, tells her congregation you are glad to worship with them. Asking Valentina for help turns an awkward moment into a shared one. Snickering tends to fade once someone close by is joining in.",
       "next": "After the service, thank her and ask what the song means to her. Learn a line or two before next year.",
       "close": "God’s family sings in many languages."
      },
      "giggle": {
       "label": "Snicker with Jordan and trade whispered guesses about the lyrics",
       "impact": "Not knowing a song is uncomfortable, and humor is an easy release valve. But Valentina is standing right there. To her it may sound like you are mocking her church, and something precious to her becomes a punchline.",
       "next": "Catch Jordan’s eye and mouth, “Let’s just try it.” Afterward, introduce yourself to Valentina.",
       "close": "What feels foreign to you might be dear to someone else."
      },
      "stand": {
       "label": "Stand politely with your hands in your pockets until an English song comes",
       "impact": "Staying out of the snickering is a good call, and standing respectfully matters. But you miss worshipping alongside people who are your family in Christ. Valentina may wonder whether your church actually wanted this service.",
       "next": "Hum the melody, or ask Valentina to point out the words as they go. Trying one line is enough.",
       "close": "You can worship before you know every word."
      }
     }
    },
    "adult": {
     "text": "Once a year, your church and the Spanish-speaking congregation that meets in your building on Sunday afternoons hold one combined service. The worship team begins a song you have never heard, in Spanish. Valentina, from the other congregation, sings beside you with her eyes closed. Jordan, from your small group, starts to chuckle.",
     "ask": "The chorus is coming around again. What do you do?",
     "talk": "When have you been the outsider in a room where everyone else knew what to do? What helped you join in, or what might have?",
     "choices": {
      "learn": {
       "label": "Ask Valentina, “Would you help me with the chorus?” Then sing it as best you can",
       "impact": "Attempting the words, however clumsily, tells her congregation you are glad to share this day. Asking her for help turns an awkward moment into a shared one. Chuckling tends to fade when someone nearby is visibly joining in.",
       "next": "After the service, thank Valentina and ask what the song means to her. Consider suggesting the two churches share a meal before next year.",
       "close": "God’s family sings in many languages."
      },
      "giggle": {
       "label": "Chuckle with Jordan and whisper guesses about what the lyrics mean",
       "impact": "Not knowing a song is uncomfortable, and humor eases it. But Valentina is right beside you. To her it may sound like her congregation is being laughed at by the people who own the building, which is the last thing either church wants.",
       "next": "Quietly say to Jordan, “Let’s give it a go.” Afterward, introduce yourself to Valentina and thank her for the song.",
       "close": "What feels foreign to you might be dear to someone else."
      },
      "stand": {
       "label": "Stand respectfully with your hands folded and wait for a song you know",
       "impact": "Staying out of the chuckling matters, and quiet respect is not nothing. But you miss worshipping alongside people who are your family in Christ. Valentina may wonder whether your congregation really wanted to share this service.",
       "next": "Hum the melody, or ask Valentina to point out the words as they go. Trying one line is enough.",
       "close": "You can worship before you know every word."
      }
     }
    }
   }
  },
  {
   "id": "fellowship-drawing",
   "title": "Nico’s drawing",
   "place": "Church potluck · after lunch",
   "verse": {
    "ref": "Matthew 19:14",
    "usfm": "MAT.19.14"
   },
   "text": "At the church potluck, you’re finally getting to talk with Hannah about the youth trip. Nico, who is five, tugs your sleeve for the third time. He holds up a crayon drawing and says, “Look! It’s you and me at church!” Hannah raises an eyebrow and waits.",
   "ask": "Both of them are waiting. What do you do?",
   "alt": "In a church dining room, a small boy holds out a drawing with a hopeful face while a girl stands nearby with her hands on her hips.",
   "talk": "Who are the younger kids at your church, and who knows their names? When did an older person make time for you?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "half"
    ],
    "them": [
     [
      "k11",
      "hopeful",
      "offer",
      "paper"
     ],
     [
      "k8",
      "curious",
      "hip"
     ]
    ]
   },
   "choices": [
    {
     "id": "notnow",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “Not now, Nico. Go find your mom,” and turn back to Hannah",
     "impact": "Being interrupted three times is frustrating, and you were in the middle of something. But Nico probably doesn’t hear “not now.” He might hear that the big kids at church don’t want him around.",
     "next": "Find Nico before you leave and say, “Can I see your drawing now? I want to look at it properly.”",
     "close": "Little kids remember who had time for them."
    },
    {
     "id": "glance",
     "kind": "mixed",
     "act": "ignore",
     "label": "Glance at the drawing, say, “Nice!” and go right back to talking",
     "impact": "You answered him kindly, and that counts. But Nico made the drawing for you, and a two-second look can tell him it didn’t matter much. He will probably keep tugging your sleeve.",
     "next": "Turn back for one more minute and ask, “Which one is me? What are we doing?”",
     "close": "One minute of real attention goes a long way."
    },
    {
     "id": "crouch",
     "kind": "strong",
     "act": "kind",
     "label": "Tell Hannah, “Hold that thought,” then crouch down and ask Nico about his drawing",
     "impact": "Hannah can wait a minute, and she might even join in. Getting down to Nico’s level and asking about his picture tells him he matters at church too, not only the grown-ups and big kids. Then you can go back to your talk.",
     "next": "Thank Nico and ask if you can keep the drawing. Then turn to Hannah: “Okay, the trip. Go on.”",
     "close": "Jesus made time for little kids, and you can too."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the church potluck, you are finally talking with Hannah about the youth trip. Nico, who is five, tugs your sleeve for the third time. He holds up a crayon drawing. “Look! It’s you and me at church!” Hannah raises an eyebrow and waits.",
     "ask": "Both of them are waiting. What do you do?",
     "talk": "Which younger kids at church know your name? When did an older kid or grown-up make time for you?",
     "choices": {
      "notnow": {
       "label": "Say, “Not now, Nico. Go find your mom,” and turn back to Hannah",
       "impact": "Being interrupted three times is annoying. But Nico may not hear “not now.” He might think the big kids at church don’t want him around.",
       "next": "Find Nico before you leave. Say, “Can I see your drawing now?”",
       "close": "Little kids remember who had time for them."
      },
      "glance": {
       "label": "Glance at the drawing, say, “Nice!” and go back to talking",
       "impact": "You answered kindly, and that counts. But Nico made the drawing for you. A quick look might tell him it didn’t matter much.",
       "next": "Turn back for one more minute. Ask, “Which one is me? What are we doing?”",
       "close": "One minute of real attention goes a long way."
      },
      "crouch": {
       "label": "Tell Hannah, “Hold on,” then crouch down and ask Nico about his drawing",
       "impact": "Hannah can wait one minute. Asking about the picture shows Nico he matters at church too. Then you can go back to your talk.",
       "next": "Thank Nico and ask if you can keep the drawing. Then say to Hannah, “Okay, the trip!”",
       "close": "Jesus made time for little kids, and you can too."
      }
     }
    },
    "early": {
     "text": "You are at a church lunch. You are talking with your friend Hannah. Little Nico is three. He pulls your sleeve again. He shows you a drawing.",
     "ask": "Nico is waiting. What do you do?",
     "talk": "Who are the little kids at your church?",
     "choices": {
      "notnow": {
       "label": "Say, “Not now, Nico. Go find your mom”",
       "impact": "You want to talk to Hannah. That is okay. But Nico feels sad. He made it for you.",
       "next": "Find Nico later. Say, “Can I see your picture now?”",
       "close": "Little kids want big kids to see them."
      },
      "glance": {
       "label": "Say, “Nice,” and look back at Hannah",
       "impact": "You were nice to Nico. But you only looked for a second. Nico wanted you to really see it.",
       "next": "Turn back. Ask Nico, “What did you draw?”",
       "close": "A minute with Nico means a lot."
      },
      "crouch": {
       "label": "Bend down and ask Nico about his picture",
       "impact": "Nico is so happy. He tells you all about it. Then you talk with Hannah again.",
       "next": "Say thank you to Nico. Ask if you can keep it.",
       "close": "Jesus loves little kids. You can too."
      }
     }
    },
    "high": {
     "place": "Church picnic · after lunch",
     "text": "At the church picnic, you’ve finally gotten a few minutes with Hannah to talk through your college visits. Nico, a five-year-old who has decided you are his favorite, tugs your sleeve for the third time. He holds up a crayon drawing: “It’s you and me at church!” Hannah raises an eyebrow and waits.",
     "ask": "Both of them are waiting. What do you do?",
     "talk": "Which younger kids at your church look up to you, whether you asked for it or not? Who made time for you when you were small?",
     "choices": {
      "notnow": {
       "label": "Say, “Not right now, buddy. Go find your mom,” and turn back to Hannah",
       "impact": "Three interruptions is a lot, and this conversation actually matters to you. But Nico will not hear “not right now” the way you mean it. He may simply hear that the teenagers at church don’t have room for him.",
       "next": "Find him before you leave and say, “Okay, show me that drawing. I want to see it properly.”",
       "close": "Little kids remember who had time for them."
      },
      "glance": {
       "label": "Give the drawing a quick look, say, “Love it,” and pick up where you left off",
       "impact": "You were kind, and he got a response. But he made the drawing for you, and a two-second glance can tell him it was not worth much. He will likely keep tugging until he gets a real look.",
       "next": "Turn back for one more minute and ask, “Which one is me? What are we doing?” Then return to Hannah.",
       "close": "One minute of real attention goes a long way."
      },
      "crouch": {
       "label": "Tell Hannah, “Give me one second,” then crouch down and ask Nico about his drawing",
       "impact": "Hannah can spare a minute, and she may even get pulled in. Getting down to his level tells Nico that he counts at church, not just the adults and the big kids. Then you can return to your conversation with him content.",
       "next": "Thank him and ask if you can keep it. Then turn back to Hannah: “Sorry. Okay, the campus visit. Go on.”",
       "close": "Jesus made time for little kids, and you can too."
      }
     }
    },
    "adult": {
     "text": "At the church potluck, you’re finally catching up with Hannah, a friend you rarely get to see since her new job. Nico, a five-year-old from the children’s ministry, tugs your sleeve for the third time. He holds up a crayon drawing and announces, “It’s you and me at church!” Hannah raises an eyebrow and waits.",
     "ask": "Both of them are waiting. What do you do?",
     "talk": "Which children in your church know you by name? Who made time for you when you were small, and what did it mean?",
     "choices": {
      "notnow": {
       "label": "Say, “Not now, sweetheart. Go find your mom,” and turn back to Hannah",
       "impact": "Three interruptions is a lot, and adult friendship needs uninterrupted time too. But Nico is unlikely to hear “not now” as you mean it. He may simply hear that the grown-ups at church are too busy for him.",
       "next": "Find him before you leave and say, “I’d love to see that drawing now. Will you show me?”",
       "close": "Children remember who had time for them."
      },
      "glance": {
       "label": "Give the drawing a quick look, say, “Beautiful,” and pick the conversation back up",
       "impact": "You responded kindly, and that counts. But he made the drawing for you, and a glance can tell him it was not worth much. He will likely keep trying until he gets a real look.",
       "next": "Turn back for one more minute and ask, “Which one is me? What are we doing?” Then return to Hannah.",
       "close": "One minute of real attention goes a long way."
      },
      "crouch": {
       "label": "Tell Hannah, “Hold that thought,” then crouch down and ask Nico about his drawing",
       "impact": "Hannah can spare a minute, and she may enjoy it too. Getting down to his level tells Nico that he belongs to this church family as much as any adult. Then you can return to your friend with him satisfied.",
       "next": "Thank him and ask if you can keep it. Then turn back to Hannah: “Sorry. Tell me about the new job.”",
       "close": "Jesus made time for little children, and you can too."
      }
     }
    }
   }
  },
  {
   "id": "fellowship-story",
   "title": "Everyone knows this one",
   "place": "Sunday school room · Sunday morning",
   "verse": {
    "ref": "1 Corinthians 12:18",
    "usfm": "1CO.12.18"
   },
   "text": "You started coming to church a few months ago. In Sunday school, everyone seems to know the story of Ruth already. Mei answers almost before the question ends. Then Ms. Okoye turns to you: “What do you think Ruth was feeling?” Your face gets hot.",
   "ask": "Everyone is looking at you. What do you do?",
   "alt": "In a classroom at church, your teacher asks a question with a kind look while a girl beside you smiles.",
   "talk": "When have you felt like everyone else knew something you didn’t? What helps you ask when you’re not sure?",
   "adult": "leader",
   "scene": {
    "bg": "classroom",
    "me": [
     "embarrassed",
     "hug"
    ],
    "them": [
     [
      "leader",
      "caring",
      "half"
     ],
     [
      "k3",
      "smile",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "fake",
     "kind": "risky",
     "act": "lie",
     "to": 0,
     "label": "Say, “She was, um, really happy,” and hope nobody asks anything else",
     "impact": "Wanting to fit in is normal, and a guess feels safer than saying you don’t know. But if the guess is off, it can feel even worse. Pretending also keeps you feeling like the only one who doesn’t belong.",
     "next": "Try, “Actually, I don’t know the story yet. Can someone tell me how it starts?”",
     "close": "You don’t have to pretend to belong here."
    },
    {
     "id": "honest",
     "kind": "strong",
     "act": "honest",
     "to": 0,
     "label": "Say, “I don’t actually know this story yet. Can someone fill me in?”",
     "impact": "Saying it out loud takes courage, and it is usually a relief. Ms. Okoye gets to tell the story, and Mei might be glad to help. Anyone else who was quietly lost will probably feel better too.",
     "next": "Listen, then try the question again. After class, ask Ms. Okoye which Bible story you could read next.",
     "close": "God put you in this group on purpose, questions and all."
    },
    {
     "id": "pass",
     "kind": "mixed",
     "act": "silent",
     "label": "Shrug, say, “I’ll pass,” and plan to look it up at home",
     "impact": "Passing gets you out of the spotlight, and looking it up later shows you care. But the group misses your thoughts, and you go home still feeling like an outsider. Ms. Okoye might not know you need help catching up.",
     "next": "After class, tell Ms. Okoye, “A lot of these stories are new to me. Where’s a good place to start?”",
     "close": "Not knowing yet is a starting place, not a sign you don’t fit."
    }
   ],
   "levels": {
    "upper": {
     "text": "You started coming to church a few months ago. In Sunday school, everyone seems to know the story of Ruth already. Mei answers right away. Then Ms. Okoye turns to you. “What do you think Ruth was feeling?” Your face gets hot.",
     "ask": "Everyone is looking at you. What do you do?",
     "talk": "When have you felt like everyone knew something you didn’t? What helps you ask questions?",
     "choices": {
      "fake": {
       "label": "Say, “She was, um, really happy,” and hope nobody asks more",
       "impact": "Wanting to fit in is normal. A guess feels safer than saying you don’t know. But pretending makes you feel even more left out.",
       "next": "Try saying, “Actually, I don’t know this story yet. How does it start?”",
       "close": "You don’t have to pretend to belong here."
      },
      "honest": {
       "label": "Say, “I don’t know this story yet. Can someone tell me?”",
       "impact": "That takes courage, and it feels like a relief. Ms. Okoye gets to tell the story. Other kids who were confused might feel better too.",
       "next": "Listen, then try the question again. After class, ask Ms. Okoye what story to read next.",
       "close": "God put you in this group on purpose, questions and all."
      },
      "pass": {
       "label": "Shrug, say, “I’ll pass,” and plan to look it up at home",
       "impact": "Passing gets everyone to stop looking at you. Looking it up later is a good idea. But you still feel left out, and Ms. Okoye doesn’t know you need help.",
       "next": "After class, tell Ms. Okoye, “These stories are new to me. Where should I start?”",
       "close": "Not knowing yet is okay. Everyone starts somewhere."
      }
     }
    },
    "early": {
     "text": "Ms. Okoye tells a Bible story at church. Everyone knows it but you. Mei answers fast. Then Ms. Okoye asks you a question. Your face gets hot.",
     "ask": "Everyone is looking. What do you do?",
     "talk": "Is it okay to not know something? Who can you ask?",
     "choices": {
      "fake": {
       "label": "Pretend you know the story",
       "impact": "You want to fit in. That makes sense. But pretending feels bad inside.",
       "next": "Say, “I don’t know this story yet.”",
       "close": "You don’t have to pretend."
      },
      "honest": {
       "label": "Say, “I don’t know this story yet”",
       "impact": "That is brave. Ms. Okoye smiles. She tells you the story, and now you know it too.",
       "next": "Ask Ms. Okoye to tell you another story next week.",
       "close": "God wants you here, just as you are."
      },
      "pass": {
       "label": "Shrug and say nothing",
       "impact": "Now nobody is looking at you. But you still don’t know the story. You feel left out.",
       "next": "After class, ask Ms. Okoye to tell you the story.",
       "close": "It is okay not to know yet."
      }
     }
    },
    "high": {
     "place": "Youth small group · Wednesday night",
     "text": "You started coming to youth group with a friend last fall, and church is still new to you. Tonight the small group is on Ruth, and everyone else seems to have known the story since preschool. Mei answers instantly. Then Ms. Okoye turns to you: “What do you think Ruth was feeling?” Your face gets hot.",
     "ask": "Everyone is looking at you. What do you do?",
     "talk": "Where do you feel like you are a step behind everyone else? What makes it easier to admit you don’t know something?",
     "choices": {
      "fake": {
       "label": "Say, “She was, uh, grateful, I guess,” and hope nobody follows up",
       "impact": "Wanting to fit in is normal, and a guess feels safer than admitting you are lost. But a vague answer can lead to a follow-up you can’t handle. Pretending also keeps alive the feeling that you are the only one who doesn’t belong.",
       "next": "Try, “Honestly, I don’t know this story yet. Can someone give me the short version?”",
       "close": "You don’t have to pretend to belong here."
      },
      "honest": {
       "label": "Say, “I don’t actually know this story yet. Can someone fill me in?”",
       "impact": "Saying it out loud takes nerve, and it usually brings relief. Ms. Okoye gets to retell the story, and Mei may be glad to help. Groups often get more honest when one person admits not knowing.",
       "next": "Listen, then take a real shot at the question. Afterward, ask Ms. Okoye where someone new should start reading.",
       "close": "God put you in this group on purpose, questions and all."
      },
      "pass": {
       "label": "Say, “I’ll pass,” and make a note to look it up later",
       "impact": "Passing gets you out of the spotlight, and looking it up shows you care. But the group misses your perspective, which is probably fresher than anyone else’s. Ms. Okoye also doesn’t learn that you need a way in.",
       "next": "After group, tell Ms. Okoye, “A lot of this is new to me. Where’s a good place to start?”",
       "close": "Not knowing yet is a starting place, not a sign you don’t fit."
      }
     }
    },
    "adult": {
     "place": "Weeknight Bible study · a church classroom",
     "text": "You came to faith last year and recently joined a weeknight Bible study. Everyone else has been in church for decades and flips to Ruth instantly, while you are still searching the contents page. Mei finishes the leader’s sentences. Then Ms. Okoye turns to you: “What do you think Ruth was feeling?” Your face gets hot.",
     "ask": "Everyone is looking at you. What do you do?",
     "talk": "Where in your life do you feel a step behind everyone else? What makes it easier to admit you are still learning?",
     "choices": {
      "fake": {
       "label": "Offer a safe-sounding answer, “Grateful, I suppose,” and hope nobody follows up",
       "impact": "Wanting to fit in is natural, especially among people who seem so sure of everything. But a vague answer can invite a follow-up you are not ready for. Pretending also reinforces the feeling that you are the only one who does not belong.",
       "next": "Try, “Honestly, I don’t know this story yet. Could someone give me the outline?”",
       "close": "You don’t have to pretend to belong here."
      },
      "honest": {
       "label": "Say, “I don’t actually know this story yet. Could someone fill me in?”",
       "impact": "Admitting it takes courage, and it is usually a relief. Ms. Okoye gets to retell the story, and longtime members often enjoy hearing it through new eyes. Your honesty may also give someone else permission to admit what they never learned.",
       "next": "Listen, then answer the question as yourself. Afterward, ask Ms. Okoye or Mei which book they would suggest you read first.",
       "close": "God put you in this group on purpose, questions and all."
      },
      "pass": {
       "label": "Say, “I’ll pass this time,” and resolve to study up at home",
       "impact": "Passing takes you out of the spotlight, and studying at home shows real commitment. But the group misses the perspective of someone reading with fresh eyes. Ms. Okoye also doesn’t learn that you would welcome some help.",
       "next": "After study, tell Ms. Okoye, “Much of this is new to me. Where would you start?”",
       "close": "Not knowing yet is a starting place, not a sign you don’t fit."
      }
     }
    }
   }
  },
  {
   "id": "fellowship-sides",
   "title": "Caught in the middle",
   "place": "Church parking lot · after the service",
   "verse": {
    "ref": "Psalm 133:1",
    "usfm": "PSA.133.1"
   },
   "text": "Amara and Zoe have been your church friends since you were little, but this week they had a big fight over a sleepover. After the service, Amara pulls you aside: “You’re on my side, right?” Then Zoe walks over and says, “Tell her what she did.” Your chest tightens.",
   "ask": "They are both looking at you. What do you do?",
   "alt": "Outside by a wall, one girl stands with her arms crossed and an angry look while another girl points with a hurt face.",
   "talk": "Have you ever been stuck between two friends? What helped, or what would have helped, everyone stay friends?",
   "scene": {
    "bg": "brick",
    "me": [
     "worried",
     "tense"
    ],
    "them": [
     [
      "k1",
      "angry",
      "crossed"
     ],
     [
      "k9",
      "hurt",
      "point"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "both",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “I care about you both, so I’m not picking a side. Can you two talk to each other?”",
     "impact": "Staying out of the middle lets you stay a friend to both of them. Saying out loud that you care about both is different from ignoring the fight. It points them toward each other instead of toward you.",
     "next": "Offer to sit with them while they talk, if they want. Let them do the talking, and pray for them both tonight.",
     "close": "It is good when God’s family can stay together."
    },
    {
     "id": "agree",
     "kind": "risky",
     "act": "giveIn",
     "to": 0,
     "label": "Nod and tell Amara, “Yeah, Zoe was being really unfair”",
     "impact": "Amara is upset and you want to support her, so agreeing feels loyal. But now Zoe feels like two people are against her. Taking a side usually makes a fight bigger and harder to fix.",
     "next": "Go to Zoe and say, “I shouldn’t have taken a side. I care about you both.”",
     "close": "Standing by one friend doesn’t have to mean turning on another."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “I’m staying out of this,” and walk to your parents’ car",
     "impact": "Staying out of the middle is wise, and walking off keeps you from saying something you might regret. But your friends might think you don’t care about either of them. They are still stuck, and nobody is helping them find their way back.",
     "next": "Later, send each of them a short note: “I care about you. I really hope you two can talk.”",
     "close": "Staying out of a fight is good. Staying close to both is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Amara and Zoe have been your church friends since you were little. This week they had a big fight. After church, Amara pulls you aside. “You’re on my side, right?” Then Zoe walks over. “Tell her what she did.” Your chest feels tight.",
     "ask": "They are both looking at you. What do you do?",
     "talk": "Have you ever been stuck between two friends? What helped everyone stay friends?",
     "choices": {
      "both": {
       "label": "Say, “I care about you both. I’m not picking a side. Can you two talk?”",
       "impact": "This way you stay friends with both of them. You are not ignoring the fight. You are pointing them toward each other.",
       "next": "Offer to sit with them while they talk. Pray for them both tonight.",
       "close": "It is good when God’s family sticks together."
      },
      "agree": {
       "label": "Nod and tell Amara, “Yeah, Zoe was being really unfair”",
       "impact": "Amara is upset, so agreeing feels loyal. But now Zoe feels like two people are against her. Taking sides usually makes a fight bigger.",
       "next": "Tell Zoe, “I shouldn’t have picked a side. I care about you both.”",
       "close": "You can stand by one friend without turning on another."
      },
      "leave": {
       "label": "Say, “I’m staying out of this,” and walk to your parents’ car",
       "impact": "Staying out of the fight is smart. But your friends might think you don’t care about them. They are still stuck and upset.",
       "next": "Later, tell each of them, “I care about you. I hope you two can talk.”",
       "close": "Staying out is good. Staying close to both is better."
      }
     }
    },
    "early": {
     "title": "Two mad friends",
     "text": "Amara and Zoe are your church friends. Today they are mad at each other. Amara says, “You’re on my side, right?” Zoe frowns. Your tummy feels tight.",
     "ask": "They both look at you. What do you do?",
     "talk": "What can you do when two friends are mad?",
     "choices": {
      "both": {
       "label": "Say, “I like you both. Can you talk?”",
       "impact": "You stay friends with both girls. You do not pick a side. Now they can try to fix it.",
       "next": "Sit with them while they talk. Pray for them too.",
       "close": "God likes it when friends get along."
      },
      "agree": {
       "label": "Tell Amara, “Yes, Zoe was mean”",
       "impact": "You want to help Amara. But now Zoe feels all alone. The fight gets bigger.",
       "next": "Tell Zoe, “Sorry. I like you both.”",
       "close": "You can be kind to both friends."
      },
      "leave": {
       "label": "Say, “Not me,” and walk away",
       "impact": "You stay out of the fight. That is okay. But your friends are still mad and sad.",
       "next": "Later, tell each one, “I hope you can be friends again.”",
       "close": "Stay close to both friends."
      }
     }
    },
    "high": {
     "text": "Amara and Zoe have been your friends at church since the nursery, but this week a fight that started at a party has turned cold. After the service, Amara pulls you aside: “You saw what she did. You’re with me, right?” Then Zoe walks up, arms folded: “Go ahead. Tell her what she said.” Your chest tightens.",
     "ask": "They are both waiting on you. What do you do?",
     "talk": "When have you been asked to choose between two people you care about? What helped you stay a friend to both, or what might have?",
     "choices": {
      "both": {
       "label": "Say, “I love you both too much to pick a side. You two need to talk to each other”",
       "impact": "Declining to take sides keeps you trusted by both of them. Saying plainly that you care is not the same as dodging the fight. It sends them back toward each other, which is the only place this actually gets fixed.",
       "next": "Offer to be in the room when they talk, if that helps, without being the referee. Pray for them both this week.",
       "close": "It is good when God’s family can stay together."
      },
      "agree": {
       "label": "Tell Amara, “Honestly, yeah. Zoe was way out of line”",
       "impact": "Amara is hurting and you want to back her, so agreeing feels loyal. But now Zoe is facing two people instead of one. Taking a side tends to harden a fight and can split a whole friend group.",
       "next": "Go to Zoe and say, “I shouldn’t have weighed in. I care about you both, and I’m staying out of the middle.”",
       "close": "Standing by one friend doesn’t have to mean turning on another."
      },
      "leave": {
       "label": "Say, “Leave me out of it,” and head straight for your car",
       "impact": "Refusing to be used in the fight is wise. But walking off can sound like you don’t care about either of them. They are still stuck, and you were the one person both of them trusted.",
       "next": "Later, text each of them: “I care about you. I hope you two can talk it out.”",
       "close": "Staying out of a fight is good. Staying close to both is better."
      }
     }
    },
    "adult": {
     "text": "Amara and Zoe co-lead your church’s food pantry, and you have been friends with both for years. This month they fell out over how the pantry should be run, and it has gotten personal. After the service, Amara pulls you aside: “You agree with me, don’t you?” Then Zoe walks over: “Tell her what you told me.” Your chest tightens.",
     "ask": "They are both waiting on you. What do you do?",
     "talk": "When have you been pulled into a conflict between people you care about at church? What helped keep the relationships intact, or what might have?",
     "choices": {
      "both": {
       "label": "Say, “I care about you both too much to pick a side. You two need to talk directly”",
       "impact": "Declining to take sides keeps you trusted by both of them. Naming that you care is not the same as dodging the conflict. It sends them back toward each other, which is where this actually gets resolved, and it protects the ministry they both love.",
       "next": "Offer to sit in on a conversation, or suggest asking a pastor to help. Pray for them both this week.",
       "close": "It is good when God’s family can stay together."
      },
      "agree": {
       "label": "Tell Amara, “Honestly, I think you’re right. Zoe has been difficult”",
       "impact": "Amara is frustrated and you may even agree with her on the details, so siding with her feels honest. But now Zoe is facing two people, and the disagreement starts to look like camps. Church conflicts usually spread when friends start taking sides.",
       "next": "Go to Zoe and say, “I shouldn’t have weighed in like that. I care about you both and I’d like to stay out of the middle.”",
       "close": "Standing by one friend doesn’t have to mean turning on another."
      },
      "leave": {
       "label": "Say, “I’d rather stay out of this,” and head for the parking lot",
       "impact": "Refusing to be pulled into the middle is wise. But leaving abruptly can sound like you don’t care about either of them. They are still stuck, and you may be one of the few people both of them trust.",
       "next": "Later this week, message each of them: “I care about you and the pantry. I hope you two can sit down together.”",
       "close": "Staying out of a fight is good. Staying close to both is better."
      }
     }
    }
   }
  },
  {
   "id": "fellowship-request",
   "title": "Any prayer requests?",
   "place": "Small group at the Nguyens’ house · Friday",
   "verse": {
    "ref": "James 5:16",
    "usfm": "JAS.5.16"
   },
   "text": "Your small group meets in the Nguyens’ living room. Mr. Nguyen goes around asking for prayer requests: a test, a grandma’s sore knee, a lost cat. Your best friend Lucía moved away last week, and you miss her a lot. Now it’s your turn, and your throat feels tight.",
   "ask": "It’s your turn. What do you say?",
   "alt": "In a living room, your small group leader leans forward with a kind face, waiting for you to speak.",
   "talk": "Who are the people you would let pray for you about something hard? What makes it easier or harder to share?",
   "adult": "leader",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "together"
    ],
    "them": [
     [
      "leader",
      "caring",
      "half"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "joke",
     "kind": "risky",
     "act": "joke",
     "label": "Grin and say, “Pray I get a puppy,” so everyone laughs and moves on",
     "impact": "Joking is an easy way out when something feels too tender to say. But the group never finds out you are hurting. You go home carrying it alone, after a room full of people offered to help.",
     "next": "After the laugh, add, “Actually, for real, my best friend moved away and I miss her.”",
     "close": "Your church family can only carry what you let them see."
    },
    {
     "id": "alone",
     "kind": "mixed",
     "act": "pray",
     "label": "Say, “I’m good,” and plan to pray about it on your own tonight",
     "impact": "Praying about it yourself is a good thing, and God hears you either way. But the group was ready to pray with you, and now they don’t know. Missing someone usually gets lighter when the people around you know about it.",
     "next": "After group, tell Mr. Nguyen quietly, “Can you pray for me? I really miss Lucía.”",
     "close": "God hears you alone, and he also gives you people."
    },
    {
     "id": "share",
     "kind": "strong",
     "act": "share",
     "label": "Say, “My best friend Lucía moved away, and I really miss her. Could you pray for that?”",
     "impact": "Saying it out loud can feel a little scary, but it lets the group care for you. Someone might check on you this week, or tell you about a time they missed a friend too. Praying for each other is one way a church becomes a family.",
     "next": "Ask if the group can pray for Lucía in her new town too. Then plan a way to send her a letter.",
     "close": "Church family carries hard things together."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your small group meets in the Nguyens’ living room. Mr. Nguyen asks each kid for a prayer request. Kids ask for a test, a sore knee, a lost cat. Your best friend Lucía moved away last week, and you miss her a lot. Now it’s your turn.",
     "ask": "It’s your turn. What do you say?",
     "talk": "Who would you let pray for you about something hard? What makes it easier to share?",
     "choices": {
      "joke": {
       "label": "Grin and say, “Pray I get a puppy,” so everyone laughs",
       "impact": "Joking is an easy way out when something feels too sad to say. But now nobody knows you are hurting. You go home carrying it alone.",
       "next": "After the laugh, say, “Really, my best friend moved away, and I miss her.”",
       "close": "Your church family can only help with what they know."
      },
      "alone": {
       "label": "Say, “I’m good,” and plan to pray about it by yourself tonight",
       "impact": "Praying by yourself is good, and God hears you. But the group wanted to pray with you, and now they don’t know. Missing someone is easier when others know.",
       "next": "After group, tell Mr. Nguyen, “Can you pray for me? I really miss Lucía.”",
       "close": "God hears you, and he gives you people too."
      },
      "share": {
       "label": "Say, “My best friend Lucía moved away. I miss her. Can you pray?”",
       "impact": "Saying it out loud feels a little scary. But now the group can care for you. Someone might check on you this week or share a time they missed a friend.",
       "next": "Ask the group to pray for Lucía in her new town too. Then write her a letter.",
       "close": "Church family helps carry hard things."
      }
     }
    },
    "early": {
     "text": "You are at small group at the Nguyens’ house. Mr. Nguyen asks, “What can we pray for?” Your best friend Lucía moved away. You miss her. Now it is your turn.",
     "ask": "It is your turn. What do you say?",
     "talk": "Who can you tell when you feel sad?",
     "choices": {
      "joke": {
       "label": "Say something silly so everyone laughs",
       "impact": "Being silly is easy. But nobody knows you are sad. You feel sad all alone.",
       "next": "Say, “Really, I miss my friend Lucía.”",
       "close": "Your church friends want to know."
      },
      "alone": {
       "label": "Say, “Nothing,” and pray alone later",
       "impact": "Praying alone is good. God hears you. But your group does not know you are sad.",
       "next": "Tell Mr. Nguyen later, “I miss Lucía.”",
       "close": "God gives you people to help."
      },
      "share": {
       "label": "Say, “I miss my friend Lucía. Please pray”",
       "impact": "That is brave. Now your group prays with you. They are kind to you.",
       "next": "Pray for Lucía too. Draw her a picture.",
       "close": "Church family helps when you are sad."
      }
     }
    },
    "high": {
     "text": "Small group meets in the Nguyens’ living room, and Mr. Nguyen is going around for prayer requests: a chem test, a job interview. Lucía, your closest friend since sixth grade, moved across the country last week, and the gap she left is bigger than you expected. Now it’s your turn, and your throat tightens.",
     "ask": "It’s your turn. What do you say?",
     "talk": "Who would you actually let pray for you about something that hurts? What makes that easier or harder?",
     "choices": {
      "joke": {
       "label": "Deadpan, “Pray I survive calculus,” and let the laugh move things along",
       "impact": "A joke is a reliable exit when something feels too raw to say. But the group never finds out you are struggling. You leave carrying it alone, from a room full of people who were ready to help.",
       "next": "After the laugh, add, “Okay, the real one. Lucía moved, and it’s been harder than I thought.”",
       "close": "Your church family can only carry what you let them see."
      },
      "alone": {
       "label": "Say, “I’m good this week,” and plan to bring it to God on your own",
       "impact": "Taking it to God yourself is real and good, and he hears you either way. But the group was ready to stand with you, and now they don’t know to. Loneliness usually shrinks when people around you know about it.",
       "next": "After group, tell Mr. Nguyen, “Could you pray for me? I’m missing Lucía more than I’m letting on.”",
       "close": "God hears you alone, and he also gives you people."
      },
      "share": {
       "label": "Say, “Lucía moved, and honestly I’m kind of lonely. Could you pray for that?”",
       "impact": "Admitting loneliness in a group takes guts, but it lets people care for you. Someone may text you this week, or admit they have felt the same way. Praying for each other is one of the ways a group becomes a church family.",
       "next": "Ask the group to pray for Lucía in her new city too. Then set up a regular time to call her.",
       "close": "Church family carries hard things together."
      }
     }
    },
    "adult": {
     "text": "Your small group meets in the Nguyens’ living room, and Mr. Nguyen is going around for prayer requests: a biopsy result, a teenager’s exams, a job search. Lucía, your closest friend for fifteen years, moved across the country last month, and the empty space has been heavier than you expected. Now it’s your turn, and your throat tightens.",
     "ask": "It’s your turn. What do you say?",
     "talk": "Who in your church would you let pray for you about something tender? What makes it easier or harder to ask?",
     "choices": {
      "joke": {
       "label": "Smile and say, “Pray for my patience in traffic,” and let the laugh move things along",
       "impact": "Humor is an easy exit when something feels too tender to name, especially when others are facing bigger things. But the group never finds out you are struggling. You go home carrying it alone, from a room full of people who were ready to help.",
       "next": "After the laugh, add, “The real one is that Lucía moved, and I’ve been lonelier than I expected.”",
       "close": "Your church family can only carry what you let them see."
      },
      "alone": {
       "label": "Say, “Nothing big this week,” and plan to bring it to God privately",
       "impact": "Bringing it to God yourself is good, and he hears you either way. But comparing your loss to others’ may have talked you out of it. The group was ready to stand with you, and loneliness usually eases when people know.",
       "next": "Afterward, tell Mr. Nguyen, “Would you pray for me? Missing Lucía has been harder than I’ve said.”",
       "close": "God hears you alone, and he also gives you people."
      },
      "share": {
       "label": "Say, “Lucía moved, and honestly I’ve been lonely. Would you pray for that?”",
       "impact": "Naming loneliness among peers takes humility, and it lets people care for you. Someone may call this week, or admit they have felt the same. Praying for each other is how a small group becomes a church family.",
       "next": "Ask the group to pray for Lucía as she settles in too. Then set a regular time to call her.",
       "close": "Church family carries hard things together."
      }
     }
    }
   }
  },
  {
   "id": "fellowship-upstairs",
   "title": "First night upstairs",
   "place": "Youth room · first Wednesday",
   "verse": {
    "ref": "1 Timothy 4:12",
    "usfm": "1TI.4.12"
   },
   "text": "It’s your first night at youth group instead of kids’ church downstairs. The room is loud and full of older kids who all know each other. Rosa, an eighth grader, waves at you from a beanbag. Part of you wants to go back downstairs and help with the little kids.",
   "ask": "You’re standing in the doorway. What do you do?",
   "alt": "In a busy church youth room, an older girl smiles and waves at you from across the room.",
   "talk": "What helps you walk into a room where you’re the youngest or the newest? Who has made you feel welcome somewhere?",
   "scene": {
    "bg": "church",
    "me": [
     "worried",
     "down"
    ],
    "them": [
     [
      "k12",
      "smile",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "wall",
     "kind": "mixed",
     "act": "silent",
     "to": "solo",
     "label": "Sit by the wall, look at your phone, and leave the second it ends",
     "impact": "You came, and that was the hardest part. But looking at your phone tells everyone you want to be left alone, so they probably will leave you alone. Next week will feel just as new.",
     "next": "Put the phone away for the last ten minutes and say hi to one person, maybe Rosa.",
     "close": "Showing up is step one. Saying hi is step two."
    },
    {
     "id": "rosa",
     "kind": "strong",
     "act": "kind",
     "label": "Take a breath, walk over to Rosa, and say, “Hi, it’s my first time up here”",
     "impact": "Walking over to the one person who waved is a small, brave step. Telling her it’s your first time lets Rosa help, and older kids often remember their own first night. Being younger doesn’t mean you have less to bring.",
     "next": "Ask Rosa how youth group works and who else she knows. Try to learn three names tonight.",
     "close": "You don’t have to be older to belong here."
    },
    {
     "id": "down",
     "kind": "risky",
     "act": "walk",
     "label": "Slip back downstairs and ask if they need a helper with the little kids",
     "impact": "Helping is a good thing, and downstairs feels safe and familiar. But if helping is a way to escape, youth group stays scary, and you miss the place that is meant for you now. Rosa might think you didn’t want to talk to her.",
     "next": "Go back up and find Rosa: “Sorry, I got nervous. Can I sit with you?”",
     "close": "New places get less scary each time you walk in."
    }
   ],
   "levels": {
    "upper": {
     "text": "Tonight you go to the older kids’ group at church instead of your old class downstairs. The room is loud, and the kids are bigger. Rosa, an older girl, waves at you from a beanbag. Part of you wants to go back downstairs.",
     "ask": "You’re standing in the doorway. What do you do?",
     "talk": "What helps you walk into a room where you are the youngest? Who has made you feel welcome?",
     "choices": {
      "wall": {
       "label": "Sit by the wall, stay quiet, and leave the second it ends",
       "impact": "You came, and that was the hardest part. But sitting alone tells everyone you want to be left alone. Next week will feel just as new.",
       "next": "Before it ends, say hi to one person, maybe Rosa.",
       "close": "Showing up is step one. Saying hi is step two."
      },
      "rosa": {
       "label": "Take a breath, walk over to Rosa, and say, “Hi, it’s my first time”",
       "impact": "Walking over to Rosa is a brave step. Now she knows to help you. Older kids often remember their own first night.",
       "next": "Ask Rosa how things work here. Try to learn three names tonight.",
       "close": "You don’t have to be older to belong here."
      },
      "down": {
       "label": "Go back downstairs and ask if they need a helper",
       "impact": "Helping is good, and downstairs feels safe. But if you hide there, the new room stays scary. Rosa might think you didn’t want to talk.",
       "next": "Go back up and find Rosa. Say, “Sorry, I got nervous. Can I sit with you?”",
       "close": "New places get less scary each time you go."
      }
     }
    },
    "early": {
     "title": "The big kids’ room",
     "place": "Church · first Sunday in a new room",
     "text": "Today you go to the big kids’ room at church. It is loud. The kids are bigger. Rosa waves at you. You want to go back to your old room.",
     "ask": "You are at the door. What do you do?",
     "talk": "What helps you when you go somewhere new?",
     "choices": {
      "wall": {
       "label": "Sit by the wall and don’t talk",
       "impact": "You came in. That is brave. But nobody knows you want a friend.",
       "next": "Before you go, say hi to Rosa.",
       "close": "Saying hi is a good next step."
      },
      "rosa": {
       "label": "Walk to Rosa and say, “Hi, I’m new!”",
       "impact": "That is brave. Rosa smiles. She shows you around the big room.",
       "next": "Ask Rosa her favorite song. Learn one more name.",
       "close": "You belong here too."
      },
      "down": {
       "label": "Go back to your old room",
       "impact": "Your old room feels safe. That makes sense. But the big room stays scary.",
       "next": "Go back with a grown-up. Find Rosa and say hi.",
       "close": "New rooms get easier each time."
      }
     }
    },
    "high": {
     "text": "It’s your first night in the high school group instead of the middle school one down the hall. The room is louder, the jokes go over your head, and the seniors seem almost like adults. Rosa, a senior, waves at you from a beanbag. Part of you wants to go volunteer with the middle schoolers instead.",
     "ask": "You’re standing in the doorway. What do you do?",
     "talk": "When have you been the youngest in a room? What helped you take up your place there, or what might have?",
     "choices": {
      "wall": {
       "label": "Grab a seat by the wall, scroll your phone, and leave the second it ends",
       "impact": "You showed up, and that was the hardest part. But a phone in your face tells everyone you would rather be left alone, and most people will respect that. Next week will feel exactly as new.",
       "next": "Pocket the phone for the last ten minutes and say hi to one person, maybe Rosa.",
       "close": "Showing up is step one. Saying hi is step two."
      },
      "rosa": {
       "label": "Take a breath, walk over to Rosa, and say, “Hey, it’s my first night up here”",
       "impact": "Walking toward the one person who waved is small but real courage. Naming that it’s your first night lets Rosa help, and seniors often remember being the youngest. Being a freshman doesn’t mean you have less to bring to the group.",
       "next": "Ask Rosa how things run and who she’d introduce you to. Try to leave knowing three names.",
       "close": "You don’t have to be older to belong here."
      },
      "down": {
       "label": "Head back down the hall and offer to help with the middle school group",
       "impact": "Serving is good, and the old room feels safe. But if it becomes your escape route, the new group stays intimidating and you miss the place that fits you now. Rosa may also read it as you not wanting to talk.",
       "next": "Go back and find Rosa: “Sorry, I bailed. I was nervous. Mind if I sit with you?”",
       "close": "New places get less intimidating each time you walk in."
      }
     }
    },
    "adult": {
     "place": "Church classroom · first small group night",
     "text": "You have aged out of the young adults group, and tonight is your first time at a small group where most people are twenty years older. They talk about mortgages and grandchildren, and you feel very junior. Rosa, a longtime member, waves you over to a chair. Part of you wants to go back to volunteering in the nursery instead.",
     "ask": "You’re standing in the doorway. What do you do?",
     "talk": "Where are you the youngest, or the newest, in your church life? What helps you take your place there rather than hang back?",
     "choices": {
      "wall": {
       "label": "Take a chair near the door, check your phone, and leave right when it ends",
       "impact": "You came, and that was the hardest part. But a phone in your hand signals that you would rather be left alone, and polite people will oblige. Next week will feel exactly as unfamiliar.",
       "next": "Put the phone away and, before you leave, start one conversation, perhaps with Rosa.",
       "close": "Showing up is step one. Saying hello is step two."
      },
      "rosa": {
       "label": "Take a breath, sit by Rosa, and say, “It’s my first night. I feel a bit young here”",
       "impact": "Accepting the one open invitation is a small act of courage. Naming how you feel lets Rosa help, and older members often remember being the youngest themselves. Your age does not make what you bring to the group any smaller.",
       "next": "Ask Rosa how the group got started and who she would introduce you to. Try to leave knowing three names and one story.",
       "close": "You don’t have to be older to belong here."
      },
      "down": {
       "label": "Slip out and offer to help in the nursery instead, where you feel useful",
       "impact": "Serving is good, and feeling useful is easier than feeling young. But if service becomes your escape, you miss the fellowship meant for you in this stage of life. Rosa may also wonder why the chair she offered stayed empty.",
       "next": "Go back next week and sit by Rosa: “Sorry I disappeared. I was nervous. Can I join you?”",
       "close": "New places get less intimidating each time you walk in."
      }
     }
    }
   }
  },
  {
   "id": "fellowship-cards",
   "title": "Her third card",
   "place": "Kitchen table · Sunday afternoon",
   "verse": {
    "ref": "1 Thessalonians 5:11",
    "usfm": "1TH.5.11"
   },
   "text": "Mrs. Lindqvist is eighty-one and sits two rows behind you at church. Since fall she has mailed you three cards saying she prays for you every Tuesday. You haven’t written back once. The newest card sits on the kitchen table, and you have no idea what to say.",
   "ask": "The card is in your hands. What do you do?",
   "alt": "In a kitchen, you sit at the table holding a card and thinking.",
   "talk": "Who is an older person in your church who cares about you? How could you encourage them back?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "hold",
     "paper"
    ],
    "them": [],
    "extra": "table"
   },
   "choices": [
    {
     "id": "write",
     "kind": "strong",
     "act": "write",
     "label": "Write back a short note about your week and thank her for praying",
     "impact": "It doesn’t have to be long or fancy. A few real sentences about your life tell Mrs. Lindqvist that her prayers reached someone. Older people at church can feel forgotten, and your note might be the best mail she gets all month.",
     "next": "Hand it to her on Sunday. Ask her something too, like what church was like when she was your age.",
     "close": "Encouragement can travel both ways between young and old."
    },
    {
     "id": "drawer",
     "kind": "risky",
     "act": "hide",
     "to": "solo",
     "label": "Put the card in the drawer with the other two and tell yourself you’ll write later",
     "impact": "Writing to someone so much older feels awkward, and “later” is an easy place to park it. But later often turns into never. Mrs. Lindqvist keeps praying and writing without knowing if her cards ever mattered.",
     "next": "Take the cards back out and write just three sentences tonight. Short is fine.",
     "close": "A short reply beats a perfect one that never gets sent."
    },
    {
     "id": "mom",
     "kind": "mixed",
     "act": "tell",
     "to": "adult",
     "label": "Ask Mom to thank Mrs. Lindqvist for you after church",
     "impact": "Making sure she gets a thank-you is thoughtful, and Mom will probably pass it on. But Mrs. Lindqvist has been writing to you, not to Mom. Hearing it secondhand isn’t the same as hearing it from you.",
     "next": "Walk over with Mom and say it yourself: “Thank you for the cards. They really mean a lot.”",
     "close": "Some thank-yous are best said in your own words."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mrs. Lindqvist is eighty-one and sits behind you at church. Since fall she has mailed you three cards. Each one says she prays for you every Tuesday. You have never written back. The newest card is on the kitchen table.",
     "ask": "The card is in your hands. What do you do?",
     "talk": "Which older person at church cares about you? How could you cheer them on too?",
     "choices": {
      "write": {
       "label": "Write back a short note about your week and thank her for praying",
       "impact": "It doesn’t have to be long. A few real sentences show Mrs. Lindqvist that her prayers matter to you. Your note might be the best mail she gets all month.",
       "next": "Give it to her on Sunday. Ask her what church was like when she was a kid.",
       "close": "Kind words can go both ways, young and old."
      },
      "drawer": {
       "label": "Put the card in a drawer and tell yourself you’ll write later",
       "impact": "Writing to a grown-up you barely know feels awkward. But “later” often turns into never. Mrs. Lindqvist won’t know if her cards mattered.",
       "next": "Take the card back out. Write just three sentences tonight.",
       "close": "A short note is better than no note."
      },
      "mom": {
       "label": "Ask Mom to say thank you to Mrs. Lindqvist for you",
       "impact": "Making sure she gets a thank-you is kind. But Mrs. Lindqvist wrote to you, not to Mom. Hearing it from Mom isn’t the same.",
       "next": "Go with Mom and say it yourself: “Thank you for the cards. I like them.”",
       "close": "Some thank-yous are best in your own words."
      }
     }
    },
    "early": {
     "title": "A card from church",
     "place": "Kitchen table · Sunday",
     "text": "Mrs. Lindqvist is an older lady from church. She sent you a card. It says she prays for you. You never sent her one back.",
     "ask": "You hold her card. What do you do?",
     "talk": "Who is a grown-up at church who is kind to you?",
     "choices": {
      "write": {
       "label": "Draw her a picture and say thank you",
       "impact": "Mrs. Lindqvist will be so happy. She will know you liked her card. Now you both feel loved.",
       "next": "Give her the picture on Sunday. Give her a smile too.",
       "close": "Kind notes can go both ways."
      },
      "drawer": {
       "label": "Put the card away and forget it",
       "impact": "Writing back feels hard. That makes sense. But Mrs. Lindqvist will not know you liked her card.",
       "next": "Get the card out. Draw her one small picture.",
       "close": "A little note is a big gift."
      },
      "mom": {
       "label": "Ask Mom to say thank you for you",
       "impact": "That is nice. But Mrs. Lindqvist wrote to you. She wants to hear from you.",
       "next": "Go with Mom. Say, “Thank you for my card!”",
       "close": "Say thank you with your own words."
      }
     }
    },
    "high": {
     "text": "Mrs. Lindqvist is eighty-one and has sat behind your family for as long as you can remember. She mailed you a card before finals, another before your driving test, and now a third before tryouts, each saying she prays for you every Tuesday. You have never written back. The newest card is on the counter.",
     "ask": "The card is in your hands. What do you do?",
     "talk": "Which older people in your church have quietly been in your corner? What would it look like to encourage them back?",
     "choices": {
      "write": {
       "label": "Write back a short note about how things actually went, and thank her for praying",
       "impact": "It doesn’t need to be long or polished. A few honest sentences tell Mrs. Lindqvist her prayers landed on a real person. Older members can feel invisible to the youth, and your note may be the best thing in her mailbox all month.",
       "next": "Hand it to her on Sunday. Ask her a real question too, like what she was praying about at your age.",
       "close": "Encouragement can travel both ways between young and old."
      },
      "drawer": {
       "label": "Add the card to the stack in your desk and promise yourself you’ll write eventually",
       "impact": "Writing to someone sixty years older is awkward, and “eventually” is a comfortable place to leave it. But eventually tends to become never. She keeps praying and writing without knowing if any of it reached you.",
       "next": "Pull the cards back out and write three honest sentences tonight. Short is fine.",
       "close": "A short reply beats a perfect one that never gets sent."
      },
      "mom": {
       "label": "Ask Mom to pass along your thanks the next time she sees Mrs. Lindqvist",
       "impact": "Making sure she hears thanks is considerate, and Mom will likely pass it on. But Mrs. Lindqvist has been writing to you, not your mom. A message relayed secondhand doesn’t carry the same weight.",
       "next": "Walk over with Mom on Sunday and say it yourself: “Thank you for the cards. They’ve meant more than you know.”",
       "close": "Some thank-yous are best said in your own words."
      }
     }
    },
    "adult": {
     "place": "Your kitchen · a weekday evening",
     "text": "Mrs. Lindqvist taught your Sunday school class thirty years ago and is now in her nineties. Every year on your birthday she mails a card to say she still prays for you every Tuesday. You have never once written back. This year’s card is on your kitchen counter, and you are not sure what to say after so long.",
     "ask": "The card is in your hands. What do you do?",
     "talk": "Which older believers have quietly prayed for you over the years? How could you encourage one of them this month?",
     "choices": {
      "write": {
       "label": "Write back a real note about your life now and thank her for decades of prayer",
       "impact": "It doesn’t need to be long or eloquent. A few honest sentences tell Mrs. Lindqvist that her faithfulness reached a real person. Older saints can feel forgotten, and hearing how a former student turned out may be the gift of her year.",
       "next": "Mail it this week. If you are ever back in town, ask Mom whether you could visit her together.",
       "close": "Encouragement can travel both ways between young and old."
      },
      "drawer": {
       "label": "File the card with the others and tell yourself you’ll write when you have time",
       "impact": "Writing after years of silence is awkward, and “when I have time” is a comfortable place to leave it. But that time rarely arrives on its own. She keeps praying without knowing whether any of it reached you.",
       "next": "Take the cards back out tonight and write three honest sentences. Short is fine.",
       "close": "A short reply beats a perfect one that never gets sent."
      },
      "mom": {
       "label": "Ask Mom, who still attends that church, to pass along your thanks",
       "impact": "Making sure she hears thanks is considerate, and Mom will gladly pass it on. But Mrs. Lindqvist has been writing to you for years, not to your mother. Gratitude relayed secondhand does not carry the same weight.",
       "next": "Send your own note along with Mom, or call Mrs. Lindqvist yourself: “Thank you. Your cards have meant more than you know.”",
       "close": "Some thank-yous are best said in your own words."
      }
     }
    }
   }
  }
 ]
});
