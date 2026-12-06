/* ChoiceLabs — Loving your neighbor (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js neighbor */
CRData.pack({
 "topic": "neighbor",
 "scenarios": [
  {
   "id": "neighbor-goalie",
   "title": "The other team’s goalie",
   "place": "Soccer fields · after the last game",
   "verse": {
    "ref": "Luke 10:33–34",
    "usfm": "LUK.10.33-34"
   },
   "text": "The tournament is over, and the parking lot is almost empty. Coach Salazar honks. The team is leaving for pizza. By the fence sits Kenji, the goalie from the team that just beat you. He is alone, pressing a phone that stays dark. Your stomach growls.",
   "ask": "The van door is open. What do you do?",
   "alt": "Outside at dusk, a player in a jersey looks worried and holds a phone while your coach waves you over.",
   "talk": "When has someone you barely knew stopped to help you? Who near you is easy to walk past?",
   "adult": "coach",
   "scene": {
    "bg": "dusk",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k12",
      "worried",
      "hold",
      "phone"
     ],
     [
      "coach",
      "neutral",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "pizza",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Climb into the van. His own coach is probably around somewhere",
     "impact": "You are tired and hungry, and it is fair to guess that an adult from his team is nearby. But it is only a guess. If everyone who passes Kenji thinks the same thing, he could sit there a long time with no way to call anyone.",
     "next": "Speak up before the van pulls out: “Coach, that goalie is alone and his phone won’t turn on. Can we check on him?”",
     "close": "“Someone else will help” is what everyone else is thinking too."
    },
    {
     "id": "phone",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Jog over, offer Kenji your phone to call home, and ask Coach Salazar to wait",
     "impact": "It costs you ten minutes and a hot slice of pizza. But Kenji gets to reach his family, and an adult knows to stay until his ride comes. In the story Jesus told, the neighbor was the one who stopped for someone outside his own group.",
     "next": "Let Coach decide who waits with Kenji until his ride arrives. While you wait, ask him about that save in the second half.",
     "close": "A neighbor is anyone close enough to help."
    },
    {
     "id": "report",
     "kind": "mixed",
     "act": "tell",
     "label": "Tell Coach, “Somebody should check on that kid,” and take your seat in the van",
     "impact": "Telling an adult is wise, and Coach can make sure Kenji is safe. But you handed the caring to someone else. You have a working phone in your pocket, and a friendly face his own age might be what Kenji needs most right now.",
     "next": "Go with Coach when he walks over. Hold out your phone and say, “Want to call your ride? Good game, by the way.”",
     "close": "Pointing at a need is a start. Walking toward it is love."
    }
   ],
   "levels": {
    "upper": {
     "text": "The tournament is over, and the parking lot is almost empty. Coach Salazar honks. The team is going for pizza. Kenji, the goalie from the other team, sits alone by the fence. He keeps pressing a phone that stays dark. Your stomach growls.",
     "ask": "The van door is open. What do you do?",
     "talk": "When did someone you barely knew help you? Who near you is easy to walk past?",
     "choices": {
      "pizza": {
       "label": "Climb into the van. His own coach is probably nearby",
       "impact": "You are tired and hungry, and maybe his coach is close. But that is only a guess. If everyone guesses the same thing, Kenji could wait a long time alone.",
       "next": "Speak up before the van leaves: “Coach, that goalie is alone and his phone won’t turn on. Can we check on him?”",
       "close": "“Someone else will help” is what everyone thinks."
      },
      "phone": {
       "label": "Jog over, offer Kenji your phone, and ask Coach Salazar to wait",
       "impact": "It costs you ten minutes and some hot pizza. But Kenji can call his family, and Coach knows to stay. In the story Jesus told, the neighbor was the one who stopped.",
       "next": "Let Coach decide who waits with Kenji. While you wait, ask Kenji about his big save.",
       "close": "A neighbor is anyone close enough to help."
      },
      "report": {
       "label": "Tell Coach, “Somebody should check on that kid,” and sit down",
       "impact": "Telling an adult is wise, and Coach can keep Kenji safe. But you left the caring to someone else. A friendly kid his own age might help Kenji most.",
       "next": "Go with Coach when he walks over. Hold out your phone and say, “Want to call your ride?”",
       "close": "Pointing at a need is a start. Going is love."
      }
     }
    },
    "early": {
     "text": "The game is over. Coach Salazar honks. It is time for pizza! Kenji from the other team sits all alone. His phone will not turn on. No one has come for him.",
     "ask": "The van is waiting. What do you do?",
     "talk": "Who helped you when you were alone? Who can you help?",
     "choices": {
      "pizza": {
       "label": "Get in the van for pizza",
       "impact": "You are hungry. That makes sense. But Kenji is still alone, and no one knows.",
       "next": "Say, “Coach, that boy is all alone. Can we help?”",
       "close": "Stop and look for who needs help."
      },
      "phone": {
       "label": "Tell Coach, then go with him to help Kenji",
       "impact": "Coach calls Kenji’s mom. You wait with Kenji. Now he is not alone.",
       "next": "Stay close to Coach. Tell Kenji, “Good game!”",
       "close": "A neighbor is anyone you can help."
      },
      "report": {
       "label": "Tell Coach about Kenji, then sit down",
       "impact": "Telling Coach is smart. Coach can keep Kenji safe. But Kenji could use a friend too.",
       "next": "Walk over with Coach. Say, “Hi, Kenji. Good game.”",
       "close": "Telling is good. Going too is better."
      }
     }
    },
    "high": {
     "place": "Soccer complex · after the semifinal",
     "text": "The tournament is over and the lot is nearly empty. Teammates are piling into cars for pizza, and Coach Salazar waves you toward the last one. By the fence sits Kenji, the keeper from the team that just knocked you out, alone and thumbing a phone that stays dark. You’re sore, starving and a little bitter.",
     "ask": "The last car is waiting on you. What do you do?",
     "talk": "Who is easy for you to walk past because they’re on the other side of something? When has a stranger stopped for you?",
     "choices": {
      "pizza": {
       "label": "Get in the car. His own coach or his parents must be around somewhere",
       "impact": "You’re worn out, and it’s reasonable to assume some adult from his team has this covered. But it is an assumption, and everyone leaving the lot is making the same one. Kenji could sit there a long time with no way to call, and losing to him doesn’t change that.",
       "next": "Say something before the car pulls out: “Coach, their keeper is alone and his phone won’t turn on. Can we check on him before we go?”",
       "close": "“Someone else will handle it” is the thought everyone has at once."
      },
      "phone": {
       "label": "Walk over, hand Kenji your phone to call his ride, and ask Coach Salazar to hold up",
       "impact": "It costs you ten minutes, the first slices and maybe a little pride. But Kenji reaches his family, and an adult knows to stay until his ride shows. In the story Jesus told, the neighbor turned out to be the one who stopped for someone from the other side of an old divide.",
       "next": "Let Coach decide who stays with him until the ride arrives. While you wait, tell him the truth about that save in the second half.",
       "close": "A neighbor is whoever is close enough to help."
      },
      "report": {
       "label": "Mention to Coach that someone should check on that kid, then get in the car",
       "impact": "Flagging it to an adult is sensible, and Coach can make sure Kenji is safe. But you’ve passed the caring along to someone else. You have a working phone in your pocket, and a player his own age walking over might mean more to him right now than a coach he doesn’t know.",
       "next": "Walk over with Coach. Hold out your phone and say, “Want to call your ride? Good game, by the way.”",
       "close": "Pointing at a need is a start. Walking toward it is love."
      }
     }
    },
    "adult": {
     "text": "Your daughter’s tournament is over and the lot is nearly empty. Her team is leaving for pizza, and Coach Salazar waves your car into the line. By the fence sits Kenji, the goalkeeper from the team that just beat hers, alone and pressing a phone that stays dark. You’re tired, the kids in back are hungry, and he isn’t yours to look after.",
     "ask": "The line of cars is moving. What do you do?",
     "talk": "Whose child, parent or problem is easy to see as someone else’s job? When has a stranger stopped for you or your family?",
     "choices": {
      "pizza": {
       "label": "Pull out with the others and assume his own coach has it handled",
       "impact": "You’re tired, and it is reasonable to think an adult from his team is nearby. But every parent leaving the lot is making the same assumption. A boy with no working phone could wait a long while, and your own kids are watching what you do when a child who isn’t yours needs something.",
       "next": "Stop the car and say to Coach Salazar, “Their goalkeeper is alone and his phone won’t turn on. Let’s check on him before we go.”",
       "close": "“Someone else will handle it” is the thought everyone has at once."
      },
      "phone": {
       "label": "Park, walk over with Coach Salazar, and offer Kenji your phone to call home",
       "impact": "It costs you ten minutes and some grumbling from the back seat. But Kenji reaches his family, and two adults waiting together is wiser for everyone than one. In the story Jesus told, the neighbor was the one who stopped for a stranger from the other side of an old divide.",
       "next": "Wait with Coach until Kenji’s ride arrives. On the drive to pizza, ask your kids what they noticed and why they think you stopped.",
       "close": "A neighbor is whoever is close enough to help."
      },
      "report": {
       "label": "Roll down the window, tell Coach someone should check on him, and drive on",
       "impact": "Alerting the coach is sensible, and he may well handle it. But you have passed the caring along and can’t know how it ends. It also leaves Coach as the only adult waiting with someone else’s child, when a second adult could simply stay.",
       "next": "Turn back into a parking space. Walk over with Coach, offer your phone and wait together until Kenji’s family comes.",
       "close": "Pointing at a need is a start. Walking toward it is love."
      }
     }
    }
   }
  },
  {
   "id": "neighbor-snow",
   "title": "First snow next door",
   "place": "Your street · snowy Saturday morning",
   "verse": {
    "ref": "James 2:15–16",
    "usfm": "JAS.2.15-16"
   },
   "text": "Mom said you can go sledding with Lucía. Next door, the Asante family, who moved from Ghana in August, is facing their first real snow. Kwame is scraping the driveway with a dustpan while his dad’s car spins in place. Your sled rope is cold in your hand.",
   "ask": "Lucía is waiting at the hill. What do you do?",
   "alt": "On a snowy street, a boy next door stands tense and worried while you stop with your hand on your chin.",
   "talk": "Who near you is facing something new that you already know how to do? When has helping cost you something, and was it worth it?",
   "scene": {
    "bg": "brick",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k5",
      "worried",
      "tense"
     ]
    ]
   },
   "choices": [
    {
     "id": "shovel",
     "kind": "strong",
     "act": "help",
     "label": "Text Lucía you’ll be an hour late, grab your shovel and go help Kwame clear the driveway",
     "impact": "It costs you an hour on the hill, and your arms will ache. But you know how to handle snow, and the Asantes don’t yet. The Bible says kind wishes are not enough when someone is out in the cold. Love shows up with a shovel.",
     "next": "Show Kwame how to push the snow instead of lifting it. When the driveway is clear, invite him to come sledding with you and Lucía.",
     "close": "Love often looks like a shovel and a cold hour."
    },
    {
     "id": "wave",
     "kind": "mixed",
     "act": "kind",
     "label": "Call out, “Welcome to winter!” and tell Kwame he should get a real shovel, then head to the hill",
     "impact": "A friendly greeting and good advice are both kind, and you still keep your plans. But the car is stuck right now, and the stores might not even open in this snow. Kwame is left with the right idea and the wrong tool.",
     "next": "Before you go, ask Mom if you can lend Kwame your family’s shovel. Show him the trick of pushing, not lifting.",
     "close": "Kind words help more when your hands help too."
    },
    {
     "id": "hill",
     "kind": "risky",
     "act": "walk",
     "label": "Head to the hill. They’ll figure it out, and snow days don’t come very often",
     "impact": "You’ve waited all winter for this, so the hill pulls hard. But the Asantes are new, with no family nearby to call. Being walked past on their first snow day could make them feel alone on a street that is supposed to be home.",
     "next": "It isn’t too late. Turn around, knock and say, “Want some help? I’ve done this before.” The hill will still be there in an hour.",
     "close": "The hill can wait. A neighbor stuck in the snow can’t."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom said you can go sledding with Lucía. Next door, the Asante family moved here from Ghana in August, and this is their first real snow. Kwame is scraping the driveway with a dustpan. His dad’s car is stuck. Your sled rope feels cold.",
     "ask": "Lucía is waiting at the hill. What do you do?",
     "talk": "Who near you is trying something new that you already know how to do? How could you help them?",
     "choices": {
      "shovel": {
       "label": "Text Lucía you’ll be late, grab a shovel and help Kwame clear the driveway",
       "impact": "It costs you an hour of sledding, and your arms will get tired. But you know snow, and the Asantes don’t yet. The Bible says kind wishes are not enough when someone is out in the cold.",
       "next": "Show Kwame how to push the snow instead of lifting it. When you’re done, invite him to go sledding with you.",
       "close": "Love can look like a shovel and a cold hour."
      },
      "wave": {
       "label": "Call, “Welcome to winter!” and tell Kwame to get a real shovel, then go",
       "impact": "Saying hi and giving a tip are both kind. But the car is stuck right now, and the store may be closed. Kwame has a good idea and still no tool.",
       "next": "Ask Mom if you can lend Kwame your shovel. Show him how to push the snow, not lift it.",
       "close": "Kind words help more when your hands help too."
      },
      "hill": {
       "label": "Run to the hill. They’ll figure it out, and snow days don’t come often",
       "impact": "You waited a long time for snow, so the hill is hard to skip. But the Asantes are new and have nobody nearby to call. They could feel alone on their very first snow day.",
       "next": "Turn around, knock and say, “Want some help? I’ve done this before.” The hill will still be there.",
       "close": "The hill can wait. A stuck neighbor can’t."
      }
     }
    },
    "early": {
     "text": "It snowed, and you are going sledding. Next door, Kwame’s family is new here. They have never seen snow. Kwame is digging with a little dustpan. His dad’s car is stuck.",
     "ask": "Your sled is ready. What do you do?",
     "talk": "Who is new near you? How could you help them?",
     "choices": {
      "shovel": {
       "label": "Ask Mom, then help Kwame dig with your shovel",
       "impact": "You miss some sledding. But you know how to dig snow. Now Kwame is not stuck alone.",
       "next": "Show Kwame how to push the snow. Then ask him to come sledding.",
       "close": "Love can look like a shovel."
      },
      "wave": {
       "label": "Yell, “Hi! Get a big shovel!” and go sledding",
       "impact": "Saying hi is kind. But Kwame does not have a big shovel. He is still stuck.",
       "next": "Ask Mom if Kwame can use your shovel.",
       "close": "Kind words and kind hands go together."
      },
      "hill": {
       "label": "Go sledding. They will figure it out",
       "impact": "Sledding is fun, and you waited a long time. But Kwame’s family is new. They need help now.",
       "next": "Go back and say, “Can I help? I know how.”",
       "close": "The hill can wait a little."
      }
     }
    },
    "high": {
     "place": "Your street · snow day morning",
     "text": "School is canceled, and Lucía keeps texting you to bring the sled. Next door, the Asante family, who moved from Ghana in August, is meeting their first real snowstorm. Kwame is attacking the driveway with a dustpan while his dad’s car spins in place. Your shovel is leaning against the garage.",
     "ask": "Lucía just texted again. What do you do?",
     "talk": "Who near you is facing something you already know how to handle? What has helping someone cost you, and what did it give back?",
     "choices": {
      "shovel": {
       "label": "Text Lucía you’ll be an hour late, grab your shovel and go help Kwame dig out",
       "impact": "It costs you the best hour of fresh snow and probably sore shoulders. But you grew up with this, and they didn’t. The Bible is blunt that wishing someone well while leaving them in the cold isn’t love. Showing up with a shovel is.",
       "next": "Teach Kwame the push-not-lift trick so his back survives the winter. When the driveway is clear, invite him to the hill.",
       "close": "Love often looks like a shovel and a cold hour."
      },
      "wave": {
       "label": "Shout, “Welcome to winter!” and tell Kwame to pick up a real shovel, then leave",
       "impact": "A warm welcome and a useful tip are both real kindness, and you keep your plans. But the car is stuck now, and the stores may not even open today. Kwame is left with the right idea and still no way to act on it.",
       "next": "Before you go, lend him your shovel for the day and show him the push-not-lift trick. Pick it up on your way home.",
       "close": "Good advice lands better with a shovel attached."
      },
      "hill": {
       "label": "Head for the hill. They’ll work it out, and snow days don’t come often",
       "impact": "Snow days are rare, and you’ve earned a morning off, so the pull is real. But the Asantes have no family nearby and no idea yet how this goes. Being walked past in their first storm could tell them this street isn’t really theirs.",
       "next": "Turn around, knock and say, “Want a hand? I’ve done this a hundred times.” The hill will still be there in an hour.",
       "close": "The hill can wait. A neighbor stuck in the snow can’t."
      }
     }
    },
    "adult": {
     "place": "Your street · snowy Saturday",
     "text": "You have a rare free Saturday and plans for brunch across town. Next door, the Asante family, who moved from Ghana in August, is facing their first real snowstorm. Kwame is clearing the driveway with a dustpan while his wife tries to rock the car out of a drift. Your shovel and a bag of salt sit by your garage.",
     "ask": "Brunch starts in forty minutes. What do you do?",
     "talk": "Who near you is facing something you learned to handle long ago? What has showing up for someone cost you, and what did it give back?",
     "choices": {
      "shovel": {
       "label": "Text your friend you’ll be late, carry your shovel and salt next door and dig in with Kwame",
       "impact": "It costs you most of brunch and maybe a sore back on Monday. But you know winter, and they don’t yet. The Bible is blunt that wishing someone warmth while leaving them in the cold is not love at all. Love shows up with a shovel and a bag of salt.",
       "next": "Show Kwame how to push rather than lift, and tell him where to buy salt. Before you go, give him your number for the next storm.",
       "close": "Love often looks like a shovel and a cold hour."
      },
      "wave": {
       "label": "Call out a warm welcome, recommend the hardware store on Main and drive to brunch",
       "impact": "A friendly welcome and a practical tip are both kind, and you keep a plan you were looking forward to. But the car is stuck right now, and the store may not open in this weather. The Asantes are left with good information and no way to use it this morning.",
       "next": "Before you leave, lend Kwame your shovel and salt and show him how to push rather than lift. Collect them when you get home.",
       "close": "Good advice lands better with a shovel attached."
      },
      "hill": {
       "label": "Back out carefully and go. Someone on the street with more time will help them",
       "impact": "Free Saturdays are rare, and you have given a lot this month, so this is understandable. But the Asantes have no family here and no one to call yet. Being passed by in their first storm could tell them this street will never quite be home.",
       "next": "Pull back in, knock and say, “Can I give you a hand? I’ve cleared a lot of these.” Text your friend that you’ll come late.",
       "close": "Brunch can wait. A neighbor stuck in the snow can’t."
      }
     }
    }
   }
  },
  {
   "id": "neighbor-buddy",
   "title": "Tomasz’s second day",
   "place": "Cafeteria · lunch on day two",
   "verse": {
    "ref": "Leviticus 19:34",
    "usfm": "LEV.19.34"
   },
   "text": "Ms. Ferreira asked you to be Tomasz’s buddy this week. He just moved from Poland and is still learning English, so yesterday’s lunch was quiet and awkward. Today Jada waves you to the seat she saved at your usual table. Tomasz stands with his tray, looking for you.",
   "ask": "Jada and Tomasz are both waiting. What do you do?",
   "alt": "In the cafeteria, a boy with glasses holds his lunch and looks nervous while a friend at a table waves you over.",
   "talk": "When have you been the new one, and who made it easier? Who near you is still learning how things work here?",
   "scene": {
    "bg": "cafe",
    "me": [
     "confused",
     "shrug"
    ],
    "them": [
     [
      "k4",
      "nervous",
      "hold",
      "lunchbox"
     ],
     [
      "k9",
      "happy",
      "wave"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "saved",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Sit with Jada. You were his buddy yesterday, and lunch is your one time with your friends",
     "impact": "Wanting time with your friends is fair, and yesterday really was hard work. But Tomasz doesn’t know anyone else yet. If his buddy walks past him on day two, he might decide this school isn’t a place for him.",
     "next": "Go back before he sits down alone. Say, “Tomasz, come sit with us,” and point to the seat next to yours.",
     "close": "Day two matters as much as day one."
    },
    {
     "id": "corner",
     "kind": "mixed",
     "act": "help",
     "to": 0,
     "label": "Sit with Tomasz at the quiet table again, even though the silence feels long",
     "impact": "Keeping your word is kind, and Tomasz won’t eat alone. But the two of you are cut off, and he isn’t meeting anyone else. You may also start to feel stuck between him and your friends.",
     "next": "Tomorrow, bring Tomasz to your usual table and introduce him. Ask him to teach everyone one word in Polish.",
     "close": "A good buddy opens the door to more friends."
    },
    {
     "id": "both",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Wave Tomasz over to Jada’s table and say, “Everyone, this is Tomasz. He just moved from Poland”",
     "impact": "You keep your word and still sit with your friends. Tomasz gets to meet a whole table instead of one person. The Bible tells God’s people to love the newcomer as themselves, since they once knew what it was to be strangers.",
     "next": "Ask easy questions with short answers, like “Do you like soccer?” Name things as you go so Tomasz can pick up words.",
     "close": "Loving a newcomer can be as simple as making room at the table."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Ferreira asked you to be Tomasz’s buddy this week. He just moved from Poland and is learning English. Yesterday’s lunch was quiet and awkward. Today Jada saved you a seat at your usual table. Tomasz holds his tray and looks for you.",
     "ask": "Jada and Tomasz are both waiting. What do you do?",
     "talk": "When have you been the new kid, and who helped? Who near you is still learning how things work?",
     "choices": {
      "saved": {
       "label": "Sit with Jada. You sat with him yesterday, and lunch is your friend time",
       "impact": "Wanting time with friends is fair, and yesterday was hard work. But Tomasz doesn’t know anyone else yet. If his buddy walks past him, he might feel he doesn’t belong here.",
       "next": "Go back before he sits alone. Say, “Tomasz, come sit with us,” and point to the seat next to you.",
       "close": "Day two matters as much as day one."
      },
      "corner": {
       "label": "Sit with Tomasz at a quiet table again, even though it feels awkward",
       "impact": "Keeping your word is kind, and Tomasz won’t eat alone. But he isn’t meeting anyone else. You might start to feel stuck between him and your friends.",
       "next": "Tomorrow, bring Tomasz to your usual table. Ask him to teach everyone a word in Polish.",
       "close": "A good buddy helps a new kid meet more friends."
      },
      "both": {
       "label": "Wave Tomasz over and say, “Everyone, this is Tomasz. He’s from Poland”",
       "impact": "You keep your word and still sit with your friends. Tomasz meets a whole table, not just you. The Bible tells God’s people to love newcomers as they love themselves.",
       "next": "Ask easy questions, like “Do you like soccer?” Point to things and say their names so Tomasz learns words.",
       "close": "Making room at the table is a way to love."
      }
     }
    },
    "early": {
     "place": "Lunchroom · lunchtime",
     "text": "Your teacher asked you to help Tomasz this week. He is new. He came from far away and is learning English. Your friend Jada saved you a seat. Tomasz looks around for you.",
     "ask": "Who do you sit with?",
     "talk": "When were you new? Who helped you feel okay?",
     "choices": {
      "saved": {
       "label": "Sit with Jada and your friends",
       "impact": "You want to sit with your friends. That makes sense. But Tomasz has no one else. He might eat alone.",
       "next": "Go get Tomasz. Say, “Come sit with us.”",
       "close": "New kids need a friend every day."
      },
      "corner": {
       "label": "Sit with Tomasz by yourselves",
       "impact": "That is kind. Tomasz is not alone. But he does not meet any other kids.",
       "next": "Tomorrow, take Tomasz to Jada’s table too.",
       "close": "Help a new friend meet more friends."
      },
      "both": {
       "label": "Bring Tomasz to sit with you and Jada",
       "impact": "You keep your promise. You sit with your friends too. Now Tomasz meets lots of kids.",
       "next": "Tell everyone his name. Ask him what he likes to play.",
       "close": "There is room for one more."
      }
     }
    },
    "high": {
     "text": "Ms. Ferreira asked you to show Tomasz around for his first week. He moved from Poland, his English is improving fast, and yesterday’s lunch was mostly polite silence. Today your friends have saved you a spot at your usual table, and Jada is waving. Tomasz is standing with his tray, scanning the room for you.",
     "ask": "Jada and Tomasz are both waiting. What do you do?",
     "talk": "When have you been the outsider, and who made the difference? Who around you is still figuring out how things work here?",
     "choices": {
      "saved": {
       "label": "Sit with Jada. You did your shift yesterday, and lunch is your one break with your people",
       "impact": "Wanting time with your friends is fair, and yesterday honestly took effort. But Tomasz doesn’t know anyone else yet. If the one person assigned to him walks past on day two, he may quietly decide this school isn’t going to be his.",
       "next": "Catch him before he sits alone: “Tomasz, over here. Come sit with us.” Save him the seat beside you.",
       "close": "Day two matters as much as day one."
      },
      "corner": {
       "label": "Sit with Tomasz at a quiet table again and push through the awkward silence",
       "impact": "Keeping your word matters, and he won’t eat alone. But the two of you are walled off, and he isn’t meeting anyone else. You may also start to feel pulled between him and your friends, which isn’t sustainable.",
       "next": "Tomorrow, bring him to your usual table and introduce him properly. Ask what he misses about home or what music he listens to.",
       "close": "A good guide opens doors to more people, not just to you."
      },
      "both": {
       "label": "Wave Tomasz over to your table and say, “Everyone, this is Tomasz. He just moved from Poland”",
       "impact": "You keep your word and still sit with your friends. Tomasz meets a whole table at once instead of depending on one person. The Bible tells God’s people to love the newcomer as themselves, since they once knew what it was to be strangers.",
       "next": "Ask questions that are easy to answer, and translate inside jokes so he isn’t left out. Find out what he’s into and invite him to it.",
       "close": "Loving a newcomer can be as simple as making room at the table."
      }
     }
    },
    "adult": {
     "title": "The new hire’s second day",
     "place": "Office break room · lunchtime",
     "text": "Your manager, Ms. Ferreira, asked you to look after Tomasz, a new engineer who just moved from Poland, during his first week. Yesterday’s lunch together was mostly polite silence. Today your usual group has saved you a seat, and Jada is waving you over. Tomasz stands by the microwave with his lunch, looking for you.",
     "ask": "Jada and Tomasz are both waiting. What do you do?",
     "talk": "When have you been the outsider at work or in a new town, and who made the difference? Who near you is still learning how things work here?",
     "choices": {
      "saved": {
       "label": "Sit with Jada. You covered lunch yesterday, and this is your one real break of the day",
       "impact": "Wanting a break with your colleagues is fair, and yesterday honestly took effort. But Tomasz knows no one else here yet. If the person assigned to him walks past on day two, he may quietly conclude that this place will never be easy for him.",
       "next": "Catch him before he sits alone: “Tomasz, come join us.” Pull out the chair next to yours.",
       "close": "Day two matters as much as day one."
      },
      "corner": {
       "label": "Eat with Tomasz at a separate table again and push through the polite silence",
       "impact": "Keeping your word matters, and he won’t eat alone. But the two of you are walled off, and he isn’t meeting the people he will work with. You may also start to feel pulled between him and your own friends here.",
       "next": "Tomorrow, bring him to your usual table and introduce him properly. Mention one thing he is good at so the conversation has somewhere to go.",
       "close": "A good guide opens doors to more people, not just to you."
      },
      "both": {
       "label": "Wave Tomasz over and say, “Everyone, this is Tomasz. He just moved here from Poland”",
       "impact": "You keep your commitment and still eat with your friends. Tomasz meets a whole table at once instead of depending on one person. The Bible tells God’s people to love the newcomer as themselves, since they once knew what it was to be far from home.",
       "next": "Ask questions that are easy to answer, and explain the office shorthand so he isn’t left out. Invite him to the next team lunch too.",
       "close": "Loving a newcomer can be as simple as making room at the table."
      }
     }
    }
   }
  },
  {
   "id": "neighbor-grace",
   "title": "Grace with a guest",
   "place": "Kitchen table · Friday dinner",
   "verse": {
    "ref": "Colossians 4:5–6",
    "usfm": "COL.4.5-6"
   },
   "text": "Your friend Ananya is staying for dinner for the first time. Her family is Hindu, and she has never been at a table where people pray to Jesus. Mom smiles and asks you to say grace tonight. Ananya glances at you and sets her fork back down. Your mind goes blank.",
   "ask": "Everyone is waiting on you. What do you do?",
   "alt": "At the kitchen table, your friend sits with her hands together looking unsure while your mom smiles kindly beside her.",
   "talk": "How can you help a friend who believes differently feel at home with your family? Who has made you feel welcome somewhere new?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "k10",
      "uneasy",
      "together"
     ],
     [
      "mom",
      "caring",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "skip",
     "kind": "mixed",
     "act": "giveIn",
     "to": 1,
     "label": "Say, “Let’s just eat tonight,” so Ananya doesn’t feel awkward",
     "impact": "Wanting your friend to feel comfortable is kind. But skipping grace hides something that matters to your family, and Mom may be confused. Ananya also misses seeing your family as it really is, which is part of being welcomed into a home.",
     "next": "Try, “We usually thank God before we eat. You can just sit with us.” Then keep the prayer short and warm.",
     "close": "Welcoming someone means letting them see who you really are."
    },
    {
     "id": "welcome",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Tell Ananya, “We thank God before we eat. Join in or just sit, either’s fine,” then keep it short",
     "impact": "Explaining first means she isn’t left guessing, and giving her a choice shows respect. A short, warm prayer lets her see your family as it is, without pressure. The Bible says to be wise and full of grace with people who don’t share your faith.",
     "next": "In your prayer, thank God for the food and for your friend. After dinner, ask Ananya what mealtimes are like at her house.",
     "close": "Grace at the table can include thanking God for your guest."
    },
    {
     "id": "long",
     "kind": "risky",
     "act": "pray",
     "label": "Pray a long prayer out loud, asking God to help Ananya come to know Jesus",
     "impact": "You care about Ananya, and wanting good things for a friend comes from love. But praying about her in front of everyone can make her feel like a project, not a guest. She might feel singled out and not want to come back.",
     "next": "Pray for Ananya on your own, any time. At the table, thank God for the food and for her friendship, and keep it short.",
     "close": "Friends are guests to welcome, not problems to fix."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friend Ananya is staying for dinner for the first time. Her family is Hindu, and she has never heard a Christian grace before. Mom asks you to pray tonight. Ananya looks at you and puts her fork down. Your mind goes blank.",
     "ask": "Everyone is waiting. What do you do?",
     "talk": "How can you help a friend who believes differently feel welcome? Who made you feel welcome somewhere new?",
     "choices": {
      "skip": {
       "label": "Say, “Let’s just eat tonight,” so Ananya won’t feel weird",
       "impact": "Wanting your friend to be comfortable is kind. But skipping grace hides something your family cares about. Mom may be confused, and Ananya doesn’t see what your family is really like.",
       "next": "Try, “We thank God before we eat. You can just sit with us.” Then pray short and warm.",
       "close": "Welcoming someone means letting them see the real you."
      },
      "welcome": {
       "label": "Tell Ananya, “We thank God before we eat. You can join or just sit,” then pray",
       "impact": "Telling her first means she isn’t left guessing. Giving her a choice shows respect. The Bible says to be wise and full of grace with people who believe differently.",
       "next": "Thank God for the food and for your friend. After dinner, ask Ananya what dinner is like at her house.",
       "close": "You can thank God for your guest."
      },
      "long": {
       "label": "Pray a long prayer out loud that Ananya will believe in Jesus",
       "impact": "You care about Ananya, and that comes from love. But praying about her in front of everyone can make her feel like a project, not a guest. She might not want to come back.",
       "next": "Pray for Ananya on your own. At the table, thank God for the food and for her, and keep it short.",
       "close": "Friends are guests to welcome, not problems to fix."
      }
     }
    },
    "early": {
     "text": "Your friend Ananya is at your house for dinner. Her family is Hindu. They pray in a different way. Mom asks you to thank God for the food. Ananya looks at you.",
     "ask": "What do you do?",
     "talk": "How can you help a friend feel happy at your house?",
     "choices": {
      "skip": {
       "label": "Say, “Let’s just eat,” and skip the prayer",
       "impact": "You want Ananya to feel okay. That is kind. But praying is part of your family. Mom feels mixed up.",
       "next": "Say, “We thank God first. You can just sit with us.”",
       "close": "Friends can see the real you."
      },
      "welcome": {
       "label": "Tell Ananya what you do, then pray short",
       "impact": "Ananya knows what will happen. She does not have to pray. She feels like a welcome guest.",
       "next": "Thank God for the food and for Ananya.",
       "close": "You can thank God for a friend."
      },
      "long": {
       "label": "Pray a long prayer all about Ananya",
       "impact": "You care about Ananya. But a long prayer about her can make her feel shy. She may not want to come back.",
       "next": "Pray for Ananya at bedtime. At dinner, keep it short.",
       "close": "Friends are guests to welcome."
      }
     }
    },
    "high": {
     "text": "Ananya, your lab partner and now a real friend, is over for dinner for the first time. Her family is Hindu, and she has never sat through a Christian grace. Your mom smiles and asks you to pray tonight. Ananya glances at you, sets her fork back down and waits. Your usual words suddenly feel very loud.",
     "ask": "Everyone is waiting on you. What do you do?",
     "talk": "How do you make a friend who sees God differently feel at home with your family? When has someone welcomed you without needing you to be like them?",
     "choices": {
      "skip": {
       "label": "Say, “Let’s just eat tonight,” to spare Ananya an awkward moment",
       "impact": "Protecting your friend from discomfort is a kind instinct. But skipping grace hides something that matters to your family, and your mom may be thrown. It can also send the message that your faith is embarrassing, which isn’t true and isn’t what you want her to see.",
       "next": "Try, “We usually thank God before we eat. You’re welcome to just sit with us.” Then keep the prayer short and real.",
       "close": "Welcoming someone means letting them see who you really are."
      },
      "welcome": {
       "label": "Tell Ananya, “We thank God before we eat. Join in or just sit, either’s fine,” then keep it brief",
       "impact": "Explaining first means she isn’t left guessing, and offering a choice treats her with respect. A short, honest prayer lets her see your family as it is without any pressure. The Bible says to be wise and gracious with people outside the faith.",
       "next": "In your prayer, thank God for the food and for her friendship. Later, ask what mealtimes look like at her house, and actually listen.",
       "close": "Grace at the table can include thanking God for your guest."
      },
      "long": {
       "label": "Pray a long prayer out loud asking God to open Ananya’s heart to Jesus",
       "impact": "You care about her, and hoping a friend will know God comes from love. But praying about her in front of your family turns her into the subject of the prayer instead of a guest at the table. She may feel ambushed, and it could make honest conversation later much harder.",
       "next": "Pray for Ananya privately, as often as you like. At the table, thank God for the food and for her, and leave room for real talk to happen on its own.",
       "close": "Friends are guests to welcome, not problems to fix."
      }
     }
    },
    "adult": {
     "place": "Your dining room · Friday dinner",
     "text": "You’ve invited Ananya, a coworker who has become a friend, to dinner for the first time. She grew up Hindu and has never been at a table where people pray to Jesus. Your mom, visiting for the week, smiles and asks you to say grace. Ananya glances your way and quietly sets down her fork.",
     "ask": "Everyone is waiting on you. What do you do?",
     "talk": "How do you make a friend of another faith feel at home with your family? When has someone welcomed you without needing you to be like them?",
     "choices": {
      "skip": {
       "label": "Say, “Let’s just eat tonight,” to spare Ananya an awkward moment",
       "impact": "Protecting a guest from discomfort is a gracious instinct. But skipping grace hides something that matters in your home, and your mom may be thrown. Ananya also misses seeing your family as it really is, which is a large part of being welcomed into it.",
       "next": "Try, “We usually thank God before we eat. You’re welcome to just sit with us.” Then keep the prayer short and sincere.",
       "close": "Welcoming someone means letting them see who you really are."
      },
      "welcome": {
       "label": "Tell Ananya, “We thank God before meals. Join in or just sit, either is fine,” then keep it brief",
       "impact": "Explaining first means she isn’t left guessing, and offering a choice treats her as a guest, not an audience. A short, honest prayer lets her see your faith as it is without pressure. The Bible says to be wise and gracious with people outside the faith.",
       "next": "In your prayer, thank God for the food and for her friendship. Later, ask about the traditions she grew up with, and listen with real interest.",
       "close": "Grace at the table can include thanking God for your guest."
      },
      "long": {
       "label": "Pray at length, asking God to draw Ananya to Jesus while she sits there",
       "impact": "You care about her, and hoping a friend will know God comes from love. But praying about her in front of your family makes her the subject of the prayer rather than a guest at the table. She may feel cornered, and a friendship that could hold honest conversation may cool.",
       "next": "Pray for Ananya privately and often. At the table, thank God for the food and for her, and trust that real conversations grow best from real friendship.",
       "close": "Friends are guests to welcome, not problems to fix."
      }
     }
    }
   }
  },
  {
   "id": "neighbor-plate",
   "title": "The plate from next door",
   "place": "The Haddads’ front step · Sunday afternoon",
   "verse": {
    "ref": "1 Peter 2:17",
    "usfm": "1PE.2.17"
   },
   "text": "The Haddads next door brought your family date cookies for Eid, a big Muslim holiday. Now Dad has sent you to return the clean plate. Laughter and music spill out from inside. Leila Haddad is in your grade, but you hardly ever talk. Your hand hovers by the bell.",
   "ask": "The plate is in your hands. What do you do?",
   "alt": "Outside by a brick wall, you stand alone at a neighbor’s front door with your arms held tight.",
   "talk": "What do you know about the families who live near you? How could you show respect for something that matters to a neighbor?",
   "scene": {
    "bg": "brick",
    "me": [
     "nervous",
     "tense"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "ring",
     "kind": "strong",
     "act": "kind",
     "label": "Ring the bell and tell whoever answers, “Thank you for the cookies. Happy Eid”",
     "impact": "Your nerves are real, but a warm thank-you takes less than a minute. Naming their holiday shows you noticed what matters to them. The Bible says to show respect to everyone, and this is what that can look like on a front step.",
     "next": "If Leila answers, ask, “What’s your favorite part of Eid?” Later, ask Dad if your family can bring the Haddads something at Christmas.",
     "close": "Respect starts with noticing what matters to your neighbor."
    },
    {
     "id": "quick",
     "kind": "mixed",
     "act": "walk",
     "label": "Ring, hold out the plate, mumble “Thanks,” and hurry home before anyone can talk",
     "impact": "You did the job, and that took courage when you felt shy. But a rushed thank-you can sound like you didn’t want to be there. The Haddads shared something special, and they might wonder if you noticed.",
     "next": "Next time you see Leila, try, “Your family’s cookies were really good. Did you have a fun Eid?”",
     "close": "A few more seconds can turn a chore into a kindness."
    },
    {
     "id": "bench",
     "kind": "risky",
     "act": "hide",
     "label": "Set the plate on the bench by their door and slip away without ringing",
     "impact": "Knocking on a door full of people you barely know is hard, so this feels much easier. But the Haddads might not know who returned it, or whether their gift was enjoyed. A thank-you that never gets said can keep neighbors feeling far apart.",
     "next": "Go back, ring the bell and say, “I left your plate on the bench. Thank you for the cookies.”",
     "close": "Shy is okay. One brave minute can bring neighbors closer."
    }
   ],
   "levels": {
    "upper": {
     "text": "The Haddads next door brought your family date cookies for Eid, a big Muslim holiday. Dad asked you to take the clean plate back. You can hear laughing and music inside. Leila Haddad is in your grade, but you hardly ever talk. You feel shy.",
     "ask": "The plate is in your hands. What do you do?",
     "talk": "What do you know about the families near you? How can you show respect for something special to a neighbor?",
     "choices": {
      "ring": {
       "label": "Ring the bell and say, “Thank you for the cookies. Happy Eid”",
       "impact": "You feel nervous, but a thank-you takes less than a minute. Saying “Happy Eid” shows you noticed their special day. The Bible says to show respect to everyone.",
       "next": "If Leila answers, ask, “What’s your favorite part of Eid?” Later, ask Dad if you can bring them a treat sometime.",
       "close": "Respect means noticing what matters to your neighbor."
      },
      "quick": {
       "label": "Ring, push the plate into their hands, say “Thanks,” and rush home",
       "impact": "You did the job, and that took courage. But a rushed thank-you can sound like you didn’t want to come. The Haddads shared something special with you.",
       "next": "Next time you see Leila, say, “Your family’s cookies were really good. Did you have a fun Eid?”",
       "close": "A few more seconds can make a chore a kindness."
      },
      "bench": {
       "label": "Leave the plate on their bench and sneak away without ringing",
       "impact": "Knocking feels scary, so this is easier. But the Haddads may not know who brought it back, or if you liked their gift. Neighbors can stay strangers that way.",
       "next": "Go back, ring the bell and say, “I left your plate on the bench. Thank you for the cookies.”",
       "close": "Shy is okay. One brave minute helps a lot."
      }
     }
    },
    "early": {
     "text": "Your neighbors gave your family cookies. It was for Eid, a special day for them. Now Dad asks you to take back their plate. You stand at their door. You feel shy.",
     "ask": "What do you do?",
     "talk": "Who lives near you? What is special to them?",
     "choices": {
      "ring": {
       "label": "Ring and say, “Thank you! Happy Eid!”",
       "impact": "You feel shy, but you say it. Your neighbors smile. They know you liked their gift.",
       "next": "Ask Leila, “What do you do on Eid?”",
       "close": "Kind neighbors say thank you."
      },
      "quick": {
       "label": "Give the plate, say “Thanks,” and run home",
       "impact": "You gave back the plate. That is good. But it was very fast. They might think you did not want to come.",
       "next": "Next time, smile and say, “The cookies were yummy.”",
       "close": "A smile makes a thank-you warm."
      },
      "bench": {
       "label": "Leave the plate by the door and run",
       "impact": "Knocking feels scary. But no one knows you brought it back. No one hears thank you.",
       "next": "Go back with Dad. Ring the bell and say thank you.",
       "close": "Being brave for a minute helps."
      }
     }
    },
    "high": {
     "text": "The Haddads next door sent over date cookies for Eid, the Muslim holiday at the end of Ramadan. Your dad asks you to return the plate on your way out. Now you’re on their front step, hearing a house full of relatives laughing inside. Leila Haddad is in your grade, but you’ve barely spoken since middle school.",
     "ask": "The plate is in your hands. What do you do?",
     "talk": "How well do you actually know the families who live closest to you? What would it look like to honor something that matters to a neighbor?",
     "choices": {
      "ring": {
       "label": "Ring the bell and tell whoever answers, “Thank you for the cookies. Eid Mubarak”",
       "impact": "It’s a little awkward, and it takes about a minute. But naming their holiday tells them you noticed what matters to them, not just that you got free cookies. The Bible says to show respect to everyone, and on a front step that sounds like a real thank-you.",
       "next": "If Leila answers, ask how her family celebrates. Suggest to your parents that you bring the Haddads something at Christmas.",
       "close": "Respect starts with noticing what matters to your neighbor."
      },
      "quick": {
       "label": "Ring, hand over the plate with a quick “Thanks,” and leave before it gets awkward",
       "impact": "You did what you were asked, and that counts. But a rushed handoff can read as obligation, and the Haddads shared something meaningful to them. They might wonder whether your family even noticed it was a holiday.",
       "next": "Next time you pass Leila, try, “Your family’s cookies were amazing. How was Eid?” A sentence like that can thaw years of silence.",
       "close": "A few more seconds can turn a chore into a kindness."
      },
      "bench": {
       "label": "Leave the plate on the bench by their door and head to your car without ringing",
       "impact": "Walking into a houseful of someone else’s relatives is genuinely uncomfortable, so this is tempting. But the Haddads may not know who returned it or whether the gift was appreciated. Small missed moments like this are how neighbors stay strangers for years.",
       "next": "Go back, ring and say, “I left your plate on the bench. Thank you for the cookies.” It will be over in thirty seconds.",
       "close": "One brave minute can bring neighbors closer."
      }
     }
    },
    "adult": {
     "text": "Your neighbors, the Haddads, brought over date cookies for Eid, the Muslim holiday that ends Ramadan. You’ve lived beside them for a year and know little more than their names. Now you’re on their front step with the clean plate, hearing a houseful of relatives inside. You’re tired, and leaving it on the bench would be easy.",
     "ask": "The plate is in your hands. What do you do?",
     "talk": "How well do you know the people who live closest to you? What would it look like to honor something that matters to a neighbor of another faith?",
     "choices": {
      "ring": {
       "label": "Ring the bell and tell whoever answers, “Thank you for the cookies. Eid Mubarak”",
       "impact": "It costs a minute and a little awkwardness. But naming their holiday tells the Haddads you noticed what matters to them, not just that the cookies were good. The Bible says to show respect to everyone, and on a neighbor’s step that sounds like a warm, specific thank-you.",
       "next": "Ask how the celebration is going, and mean it. At Christmas, bring the Haddads something of your own, with a note.",
       "close": "Respect starts with noticing what matters to your neighbor."
      },
      "quick": {
       "label": "Ring, hand back the plate with a quick “Thanks so much,” and excuse yourself",
       "impact": "You returned it promptly and politely, and that matters. But a rushed handoff can feel like obligation, and the Haddads shared something meaningful. After a year of nods across the driveway, this was an easy door to walk through, and it closes again.",
       "next": "Next time you see them outside, say, “Those cookies were wonderful. How was Eid?” Then ask one more question.",
       "close": "A few more seconds can turn a chore into a kindness."
      },
      "bench": {
       "label": "Leave the plate on the bench by their door and walk back home without ringing",
       "impact": "Interrupting a family celebration feels intrusive, and you’re worn out, so this is understandable. But the Haddads may not know who returned it or whether the gift was welcome. Small missed moments like this are how neighbors stay strangers for years.",
       "next": "Go back, ring and say, “I left your plate on the bench. Thank you for the cookies.” Then let the conversation go where it goes.",
       "close": "One brave minute can bring neighbors closer."
      }
     }
    }
   }
  },
  {
   "id": "neighbor-homesick",
   "title": "Sniffling in the dark",
   "place": "Your bedroom · late at night",
   "verse": {
    "ref": "1 Thessalonians 5:14",
    "usfm": "1TH.5.14"
   },
   "text": "Family friends from Brazil are staying with you for two weeks, and their son Luca sleeps on an air mattress in your room. It’s after eleven, and you have a test tomorrow. In the dark, you hear him sniffling into his pillow. Your eyes burn with tiredness.",
   "ask": "Luca sniffles again. What do you do?",
   "alt": "In a dark bedroom, a boy with glasses hugs his arms and looks sad as you sit up and turn toward him.",
   "talk": "When have you felt far from home or from what you know? What helps you most when you are sad, a fix or someone close by?",
   "scene": {
    "bg": "room",
    "me": [
     "worried",
     "chin"
    ],
    "them": [
     [
      "k11",
      "sad",
      "hug"
     ]
    ]
   },
   "choices": [
    {
     "id": "hush",
     "kind": "risky",
     "act": "ignore",
     "label": "Groan, “Luca, I have a test. Can you please be quiet?” and roll over",
     "impact": "You really do need sleep, and that’s a fair thing to want. But Luca is far from home and trying not to be heard. A grumpy word in the dark could make him feel even more alone, and he may hide how he feels for the rest of the visit.",
     "next": "In the morning, try, “Sorry I was grumpy last night. Do you miss home? You can tell me.”",
     "close": "Tired is real. So is a friend who is far from home."
    },
    {
     "id": "pretend",
     "kind": "mixed",
     "act": "silent",
     "label": "Pretend to be asleep, and plan to be extra nice to him tomorrow",
     "impact": "Giving him privacy can be kind, and being extra friendly tomorrow is a real plan. But right now Luca is crying alone in a strange room. Even one quiet sentence might help him feel less far from home.",
     "next": "Whisper, “Hey, are you okay?” If he wants to talk, listen. If not, say, “I’m right here,” and let that be enough.",
     "close": "You don’t need the right words to keep someone company."
    },
    {
     "id": "whisper",
     "kind": "strong",
     "act": "help",
     "label": "Whisper, “Do you miss home? Want to tell me about it?” and listen for a few minutes",
     "impact": "It costs you a little sleep, but you’ll still get rest. Luca finds out he isn’t alone in a strange country. The Bible says to encourage people who are discouraged, and sometimes that just means listening in the dark.",
     "next": "If he’s still homesick tomorrow, tell your parents so they can help his parents. Ask Luca to teach you a game kids play in Brazil.",
     "close": "Staying close to someone sad is a way to love them."
    }
   ],
   "levels": {
    "upper": {
     "text": "Family friends from Brazil are staying with you for two weeks. Their son Luca sleeps on an air mattress in your room. It’s late, and you have a test tomorrow. In the dark, you hear Luca sniffling into his pillow. You are so tired.",
     "ask": "Luca sniffles again. What do you do?",
     "talk": "When have you missed home? What helps you most when you are sad?",
     "choices": {
      "hush": {
       "label": "Groan, “Luca, I have a test. Please be quiet,” and roll over",
       "impact": "You really do need sleep, and that’s fair. But Luca is far from home. A grumpy word could make him feel even more alone, and he might hide his feelings after that.",
       "next": "In the morning, say, “Sorry I was grumpy. Do you miss home? You can tell me.”",
       "close": "Tired is real. So is missing home."
      },
      "pretend": {
       "label": "Pretend to be asleep, and plan to be extra nice tomorrow",
       "impact": "Giving him some privacy can be kind. But right now Luca is crying alone in a strange room. One quiet sentence might help him a lot.",
       "next": "Whisper, “Are you okay?” If he wants to talk, listen. If not, say, “I’m right here.”",
       "close": "You don’t need perfect words to be a good friend."
      },
      "whisper": {
       "label": "Whisper, “Do you miss home? Want to tell me about it?” and listen",
       "impact": "You lose a little sleep, but you’ll still rest. Luca learns he isn’t alone. The Bible says to cheer up people who feel down, and listening is one way to do that.",
       "next": "If he’s still sad tomorrow, tell your parents. Ask Luca to teach you a game from Brazil.",
       "close": "Staying close to someone sad is a way to love them."
      }
     }
    },
    "early": {
     "text": "A boy named Luca is staying at your house. His home is far away in Brazil. He sleeps in your room. It is night. You hear Luca crying softly.",
     "ask": "What do you do?",
     "talk": "When did you miss home? What helps when you are sad?",
     "choices": {
      "hush": {
       "label": "Say, “Be quiet. I want to sleep”",
       "impact": "You are tired. That is okay. But Luca is sad and far from home. Now he feels more alone.",
       "next": "In the morning, say, “Sorry. Do you miss home?”",
       "close": "Sad friends need kind words."
      },
      "pretend": {
       "label": "Pretend you are asleep",
       "impact": "You let Luca be. But he is sad all by himself. A kind word could help.",
       "next": "Whisper, “Are you okay? I’m here.”",
       "close": "You can be near a sad friend."
      },
      "whisper": {
       "label": "Whisper, “Do you miss home?” and listen",
       "impact": "You stay awake a little longer. Luca tells you about home. He feels less alone.",
       "next": "Tell your mom or dad in the morning. They can help Luca too.",
       "close": "God helps us love sad friends."
      }
     }
    },
    "high": {
     "text": "Old family friends from Brazil are staying with you for two weeks, and their son Luca is on an air mattress in your room. It’s past midnight, you have a calculus test at eight, and in the dark you can hear him trying hard not to cry. You’re exhausted, and you don’t really know him that well yet.",
     "ask": "Luca’s breath catches again. What do you do?",
     "talk": "When have you been homesick or out of place? When you are struggling, do you want answers, or just someone who stays?",
     "choices": {
      "hush": {
       "label": "Mutter, “Dude, I have a test at eight,” and pull the pillow over your head",
       "impact": "You genuinely need sleep, and wanting it isn’t selfish. But Luca is a long way from home and clearly trying not to be heard. A short word in the dark could tell him his feelings are a nuisance here, and he may keep them hidden for the rest of the trip.",
       "next": "In the morning, own it: “Sorry I was short last night. It’s a lot, being this far from home. Want to talk about it?”",
       "close": "Tired is real. So is a guest who is far from home."
      },
      "pretend": {
       "label": "Lie still, pretend to be asleep, and plan to make it up to him tomorrow",
       "impact": "Giving someone privacy can be a kindness, and a better day tomorrow is a real plan. But right now he’s crying alone in a stranger’s room. One quiet sentence could change the night more than a whole day of being nice later.",
       "next": "Whisper, “Hey, you okay?” If he wants to talk, listen. If not, “I’m awake if you need anything” is enough.",
       "close": "You don’t need the right words to keep someone company."
      },
      "whisper": {
       "label": "Whisper, “Missing home? You can talk if you want,” and listen for a while",
       "impact": "It costs you some sleep before a test, and that’s a real cost. But Luca learns he isn’t alone in a foreign country, and that changes the whole visit. The Bible says to encourage the discouraged and be patient with everyone, and often that starts with listening in the dark.",
       "next": "If he’s still struggling tomorrow, let your parents know so they can talk with his. Ask what he’d be doing back home right now.",
       "close": "Staying close to someone sad is a way to love them."
      }
     }
    },
    "adult": {
     "place": "Your guest room door · late at night",
     "text": "Your old college friend Luca moved here from Brazil for a new job and is staying in your guest room until his apartment is ready. It’s nearly midnight, you have an early meeting, and passing his door you hear him finish a call home and then cry quietly. You’re worn out, and you’re not sure he’d want you to know.",
     "ask": "The crying hasn’t stopped. What do you do?",
     "talk": "When have you been far from home or out of your depth? When you are struggling, do you want answers, or someone who simply stays?",
     "choices": {
      "hush": {
       "label": "Go to bed and turn on a fan so you don’t have to hear it",
       "impact": "You need sleep, and giving a grown man his privacy feels respectful. But Luca is alone in a new country, and tonight was hard. Shutting it out leaves him to carry it alone, and he may decide this house isn’t a place to be honest.",
       "next": "In the morning, say, “I heard last night was rough. I’m sorry. Want to talk over coffee?” Then really listen.",
       "close": "Tired is real. So is a friend who is far from home."
      },
      "pretend": {
       "label": "Say nothing tonight, and plan to take him out for dinner later this week",
       "impact": "Respecting his privacy is reasonable, and a dinner out is a kind idea. But tonight is when he is hurting, and a whole week is a long wait. A single quiet knock could matter more than a nice evening later.",
       "next": "Knock softly and say, “Hey, I heard. No need to explain. Want some tea?” If he says no, let him know you’re up a while.",
       "close": "You don’t need the right words to keep someone company."
      },
      "whisper": {
       "label": "Knock softly and say, “Rough call? I can make tea if you want to talk”",
       "impact": "It costs you some sleep before a busy day. But Luca learns he isn’t alone in a new country, and that he can be honest in your home. The Bible says to encourage the discouraged, and sometimes that is just a cup of tea and listening.",
       "next": "Let him lead. Ask what he misses most, and later this week help him find some people from Brazil nearby.",
       "close": "Staying close to someone sad is a way to love them."
      }
     }
    }
   }
  },
  {
   "id": "neighbor-pepper",
   "title": "Pepper needs a walk",
   "place": "Kitchen · Sunday evening",
   "verse": {
    "ref": "1 John 3:18",
    "usfm": "1JN.3.18"
   },
   "text": "Mrs. Lindgren across the street broke her wrist, and her beagle, Pepper, needs a walk every morning. Mom asks if you’ll do it this week. That means getting up half an hour early, even on Saturday. You think about your warm bed and groan.",
   "ask": "Mom is waiting for an answer. What do you do?",
   "alt": "In the kitchen, your mom talks with one hand out while you stand with your arms crossed.",
   "talk": "Who near you could use a hand this week? What is something helpful you didn’t feel like doing but did anyway?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "pout",
     "crossed"
    ],
    "them": [
     [
      "mom",
      "talk",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "weekdays",
     "kind": "mixed",
     "act": "think",
     "label": "Say yes to the school days, but not Saturday, your one morning to sleep in",
     "impact": "Saying yes to five mornings is real help, and wanting one slow morning makes sense. But Pepper needs a walk on Saturday too, and Mrs. Lindgren still can’t hold a leash. Someone else will have to fill the gap.",
     "next": "Ask Mom, “If I do Saturday too, can I go to bed early Friday instead?” Then cover the whole week.",
     "close": "Love sometimes means the whole week, not just the easy days."
    },
    {
     "id": "yes",
     "kind": "strong",
     "act": "calm",
     "label": "Groan, then say, “Okay, I’ll do it. Can you help me set an alarm?”",
     "impact": "You’re allowed to groan. Loving people doesn’t mean you always feel like it. A week of early walks is a small, real cost, and it’s a big help to someone who can’t do it herself. The Bible says love shows up in actions, not just words.",
     "next": "Lay out your clothes the night before. On the first morning, ask Mrs. Lindgren how Pepper likes to walk and where the treats are.",
     "close": "Love is often a cold morning and a happy dog."
    },
    {
     "id": "who",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “Why me? Can’t she ask somebody else?”",
     "impact": "Early mornings are hard, and it’s fair to wish this weren’t your job. But Mrs. Lindgren lives right across the street, and you are close enough to help. Saying no this fast could leave her stuck, with Pepper waiting by the door.",
     "next": "Go back to Mom and say, “Sorry. I was thinking about my sleep. I can do it.” Then plan the mornings together.",
     "close": "Sometimes it’s you because you live closest."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mrs. Lindgren across the street broke her wrist. Her beagle, Pepper, needs a walk every morning. Mom asks if you will do it this week. That means getting up early, even on Saturday. You think about your warm bed and groan.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "Who near you could use some help this week? When did you help even though you didn’t feel like it?",
     "choices": {
      "weekdays": {
       "label": "Say yes to school days, but not Saturday, your sleep-in day",
       "impact": "Five mornings is real help, and wanting one slow morning makes sense. But Pepper needs a walk on Saturday too. Mrs. Lindgren still can’t hold the leash.",
       "next": "Ask Mom, “If I walk Pepper Saturday, can I go to bed early Friday?” Then do the whole week.",
       "close": "Love can mean the whole week, not just the easy days."
      },
      "yes": {
       "label": "Groan, then say, “Okay, I’ll do it. Can you help me set an alarm?”",
       "impact": "It’s okay to groan. Love doesn’t mean you always feel like it. A week of early walks is a big help to someone who can’t do it herself. The Bible says love shows up in what we do.",
       "next": "Put your clothes out the night before. Ask Mrs. Lindgren where Pepper likes to walk.",
       "close": "Love can be a cold morning and a happy dog."
      },
      "who": {
       "label": "Say, “Why me? Can’t she ask somebody else?”",
       "impact": "Early mornings are hard, so that makes sense. But Mrs. Lindgren lives right across the street, and you can help. Saying no fast could leave Pepper stuck inside.",
       "next": "Go back to Mom and say, “Sorry. I was thinking about sleep. I can do it.”",
       "close": "Sometimes it’s you because you live closest."
      }
     }
    },
    "early": {
     "text": "Mrs. Lindgren lives across the street. She hurt her arm. Her dog, Pepper, needs a walk each morning. Mom asks if you will help her walk Pepper. You like to sleep in.",
     "ask": "What do you say to Mom?",
     "talk": "Who near you needs help? How can you help them?",
     "choices": {
      "weekdays": {
       "label": "Say yes to some days, but not Saturday",
       "impact": "Some days is good help. But Pepper needs a walk every day. Mrs. Lindgren can’t do it yet.",
       "next": "Say, “Okay, Saturday too. Can I go to bed early?”",
       "close": "Love can mean every day."
      },
      "yes": {
       "label": "Say, “Okay. Can you wake me up?”",
       "impact": "It is hard to get up early. But you help anyway. Pepper gets his walk.",
       "next": "Get your coat ready the night before.",
       "close": "Love is what you do."
      },
      "who": {
       "label": "Say, “No. Ask someone else”",
       "impact": "You like your bed. That makes sense. But Mrs. Lindgren lives close to you. Pepper needs help now.",
       "next": "Tell Mom, “Sorry. I can help.”",
       "close": "You live close, so you can help."
      }
     }
    },
    "high": {
     "text": "Mrs. Lindgren across the street broke her wrist, and her beagle, Pepper, needs walking every morning for the next three weeks. Your mom asks if you’ll take it on. You already work two closing shifts a week, and mornings are the only time you really sleep. You feel the groan coming.",
     "ask": "Your mom is waiting for an answer. What do you do?",
     "talk": "Who near you could use practical help right now? What is something you did for someone even though you didn’t feel like it, and how did it go?",
     "choices": {
      "weekdays": {
       "label": "Agree to weekdays, but not the mornings after your closing shifts",
       "impact": "Committing to most mornings is real help, and protecting some sleep is reasonable with your schedule. But Pepper doesn’t skip days, and Mrs. Lindgren still can’t manage a leash. Someone will have to cover the gaps, and she may feel bad asking twice.",
       "next": "Ask your mom or a sibling to split those mornings with you so the week is covered, and tell Mrs. Lindgren exactly who is coming when.",
       "close": "Love sometimes means the whole week, not just the easy days."
      },
      "yes": {
       "label": "Sigh, then say, “Okay, I’ll do it. Remind me how early that is?”",
       "impact": "You’re allowed to sigh. Love isn’t always a feeling, and this will cost you real sleep. But three weeks of early walks is a big help to someone who can’t do it herself. The Bible says love shows up in actions, not just good intentions.",
       "next": "Go to bed thirty minutes earlier on school nights. On the first morning, ask Mrs. Lindgren how Pepper likes his walk, and how her wrist is doing.",
       "close": "Love is often a cold morning and a happy dog."
      },
      "who": {
       "label": "Say, “Why is that my job? Can’t she pay a dog walker?”",
       "impact": "Your schedule really is full, and it’s fair to feel stretched. But Mrs. Lindgren lives across the street, and you are the one nearby. A quick no might leave her stuck, and it suggests that helping neighbors is only worth it when it’s convenient.",
       "next": "Go back and say, “Sorry, that came out wrong. I’m tired, but I can do it. Can we plan around my shifts?”",
       "close": "Sometimes it’s you because you live closest."
      }
     }
    },
    "adult": {
     "text": "Your elderly neighbor, Mrs. Lindgren, broke her wrist, and her beagle, Pepper, needs walking every morning for a month. Your mom, over for Sunday dinner, mentions it and asks if you could take it on. You already leave early for work, and mornings with the kids are chaos. You feel a sigh building.",
     "ask": "Your mom is waiting for an answer. What do you do?",
     "talk": "Who near you needs practical help right now? What has saying yes to someone cost you, and what did it give back?",
     "choices": {
      "weekdays": {
       "label": "Offer weekends only, since weekday mornings are already too packed",
       "impact": "Two mornings a week is real help, and your weekdays really are full. But Pepper needs walking every day, and Mrs. Lindgren can’t manage a leash yet. She is left to find several other people, which is hard to do with one working hand.",
       "next": "Ask whether your older kids could take a weekday walk with you before school. Divide the week so it is fully covered, and give her a schedule.",
       "close": "Love sometimes means the whole week, not just the easy days."
      },
      "yes": {
       "label": "Sigh, then say, “Okay, I’ll do it. Help me figure out how to fit it in”",
       "impact": "You’re allowed to sigh. Love isn’t always a feeling, and this will cost you sleep and some calm mornings. But a month of walks is a large help to someone who can’t do it herself. The Bible says love shows up in actions, not just good intentions.",
       "next": "Bring one of the kids along when you can, so they learn it too. Check on Mrs. Lindgren when you drop Pepper off, not just the dog.",
       "close": "Love is often a cold morning and a happy dog."
      },
      "who": {
       "label": "Say, “Mom, I can’t take on one more thing. Can’t she hire someone?”",
       "impact": "Your plate really is full, and setting limits is sometimes wise. But Mrs. Lindgren lives across the street, and hiring help may not be easy for her. A quick no closes the door before you have even checked whether a smaller yes is possible.",
       "next": "Go back and say, “Sorry, I reacted fast. I can’t do every day, but let’s see what I can do and who else can help.”",
       "close": "Sometimes it’s you because you live closest."
      }
     }
    }
   }
  },
  {
   "id": "neighbor-catchup",
   "title": "Two weeks behind",
   "place": "Library · lunch period",
   "verse": {
    "ref": "Romans 15:2",
    "usfm": "ROM.15.2"
   },
   "text": "Farah just got back from two weeks visiting family in Pakistan. At the library table beside you, she stares at a stack of missed work, with a test on Thursday. You don’t know her well. You already understand this unit, and you were planning to read all lunch.",
   "ask": "Farah sighs and flips a page. What do you do?",
   "alt": "In the library, a girl with braids holds a stack of papers and looks overwhelmed while you hold a book.",
   "talk": "When has someone helped you catch up? What do you know well that could help someone near you?",
   "scene": {
    "bg": "library",
    "me": [
     "uneasy",
     "hold",
     "book"
    ],
    "them": [
     [
      "k1",
      "overwhelmed",
      "hold",
      "papers"
     ]
    ]
   },
   "choices": [
    {
     "id": "copy",
     "kind": "mixed",
     "act": "share",
     "label": "Slide her your notes and say, “You can copy these,” then go back to your book",
     "impact": "Sharing your notes is generous, and they will help. But copying pages doesn’t explain what they mean, and the unit might still be confusing. Farah could finish copying and still feel lost on Thursday.",
     "next": "Before you open your book again, ask, “Which part makes the least sense? I can show you.”",
     "close": "Notes help. Someone to explain them helps more."
    },
    {
     "id": "read",
     "kind": "risky",
     "act": "read",
     "label": "Keep reading. If she needs help, she can ask the teacher",
     "impact": "Your lunch is your own, and you’ve been looking forward to that book. But Farah may feel too shy to ask anyone, especially after two weeks away. Sitting right next to someone who is struggling and saying nothing can make them feel invisible.",
     "next": "Close the book for a minute and say, “Welcome back. Want help with any of that?”",
     "close": "Sometimes your neighbor is in the very next chair."
    },
    {
     "id": "explain",
     "kind": "strong",
     "act": "help",
     "label": "Say, “Welcome back. I get this unit. Want to go through it together at lunch this week?”",
     "impact": "It costs you some reading time, maybe a few lunches. But Farah gets more than pages. She gets someone to explain them. The Bible says to look out for your neighbor’s good and help build them up.",
     "next": "Start with what is on Thursday’s test. Ask about her trip too, so it feels like friendship and not just homework.",
     "close": "Sharing what you know is one way to share the load."
    }
   ],
   "levels": {
    "upper": {
     "text": "Farah just got back from two weeks visiting family in Pakistan. At the library table next to you, she stares at a big stack of missed work. There’s a test on Thursday. You don’t know her well. You already get this unit, and you wanted to read.",
     "ask": "Farah sighs and turns a page. What do you do?",
     "talk": "When has someone helped you catch up? What do you know well that could help someone else?",
     "choices": {
      "copy": {
       "label": "Give her your notes, say, “You can copy these,” and go back to reading",
       "impact": "Sharing your notes is generous. But copying doesn’t explain what the notes mean. Farah could finish copying and still feel lost on the test.",
       "next": "Before you start reading again, ask, “Which part is hardest? I can show you.”",
       "close": "Notes help. A friend to explain them helps more."
      },
      "read": {
       "label": "Keep reading. If she needs help, she can ask the teacher",
       "impact": "Your free time is yours, and you love that book. But Farah may feel too shy to ask. Sitting next to someone who is stuck and saying nothing can make them feel alone.",
       "next": "Close your book for a minute and say, “Welcome back. Want some help?”",
       "close": "Sometimes your neighbor is in the next chair."
      },
      "explain": {
       "label": "Say, “Welcome back. I get this. Want to go over it together at lunch?”",
       "impact": "It costs you some reading time. But Farah gets someone to explain the work, not just pages. The Bible says to help build up the people near you.",
       "next": "Start with what is on Thursday’s test. Ask about her trip too.",
       "close": "Sharing what you know shares the load."
      }
     }
    },
    "early": {
     "place": "Library · reading time",
     "text": "Farah was away for two weeks. She went to see family far away. Now she missed lots of new things in class. She looks sad. You were going to read your book.",
     "ask": "What do you do?",
     "talk": "Who helped you when you were stuck? What can you help with?",
     "choices": {
      "copy": {
       "label": "Give Farah your papers and go read",
       "impact": "Sharing is kind. But Farah still does not know what the papers mean. She is still stuck.",
       "next": "Ask, “Which part is hard? I can show you.”",
       "close": "Showing helps more than papers."
      },
      "read": {
       "label": "Keep reading your book",
       "impact": "You like your book. That makes sense. But Farah sits right next to you, and she feels alone.",
       "next": "Put your book down. Say, “Do you want help?”",
       "close": "A friend can be in the next chair."
      },
      "explain": {
       "label": "Say, “I know this. I can help you”",
       "impact": "You stop reading for a while. Farah learns the new things. She feels happy you helped.",
       "next": "Show her one thing at a time. Ask about her trip.",
       "close": "Helping a friend is a way to love."
      }
     }
    },
    "high": {
     "place": "Library · free period",
     "text": "Farah just got back from three weeks with family in Pakistan, and she’s at the next library table buried in missed chemistry, with a test on Thursday. You barely know her. You aced this unit, and you’d planned to use your free period to get ahead on your own essay.",
     "ask": "Farah rubs her eyes and flips back a page. What do you do?",
     "talk": "When has someone given up their time to help you catch up? What do you understand well that someone near you is struggling with?",
     "choices": {
      "copy": {
       "label": "Pass her your notes with a quick “Feel free to copy these,” then get back to your essay",
       "impact": "Sharing your notes is genuinely generous, and they’ll help. But copying three weeks of chemistry doesn’t explain it, and much of the unit only makes sense with someone talking it through. She could finish copying and still walk into Thursday lost.",
       "next": "Before you go back to your essay, ask, “Which part is the most confusing? I can walk you through it.”",
       "close": "Notes help. Someone to explain them helps more."
      },
      "read": {
       "label": "Keep working on your essay. If she needs help, she can go to the teacher",
       "impact": "Your free period is legitimately yours, and the essay is real. But after three weeks away, Farah may feel awkward asking anyone, and teachers have limited time. Sitting a few feet from someone who is drowning and saying nothing can leave them feeling invisible.",
       "next": "Take one minute: “Welcome back. That unit is a lot. Want help with any of it?”",
       "close": "Sometimes your neighbor is in the very next chair."
      },
      "explain": {
       "label": "Say, “Welcome back. I actually get this unit. Want to go through it together this week?”",
       "impact": "It costs you a couple of free periods and some essay progress. But Farah gets an explanation, not just pages, and someone who noticed. The Bible says to seek your neighbor’s good and build them up, and explaining a hard unit does exactly that.",
       "next": "Start with what is most likely on Thursday’s test. Ask about her trip too, so it feels like friendship and not tutoring.",
       "close": "Sharing what you know is one way to share the load."
      }
     }
    },
    "adult": {
     "place": "College library · before evening class",
     "text": "You’re taking an evening course at the community college. Farah, a classmate, just returned from three weeks with family in Pakistan and is at the next table with a pile of missed material and an exam on Thursday. You don’t know her well. You understand this unit, and you’d planned to use this hour for your own project.",
     "ask": "Farah sighs and flips back a page. What do you do?",
     "talk": "When has someone given up their time to help you catch up? What do you understand well that someone near you is struggling with?",
     "choices": {
      "copy": {
       "label": "Pass her your notes, say, “Feel free to copy these,” and get back to your work",
       "impact": "Sharing your notes is genuinely generous, and they will help. But copying three weeks of material doesn’t explain it, and some of this unit only makes sense when someone talks it through. She could finish copying and still walk into Thursday lost.",
       "next": "Before you return to your project, ask, “Which part is the most confusing? I can walk you through it.”",
       "close": "Notes help. Someone to explain them helps more."
      },
      "read": {
       "label": "Keep working. If she needs help, the instructor has office hours",
       "impact": "This hour is legitimately yours, and you have plenty of your own pressure. But after three weeks away, Farah may feel awkward asking anyone, and office hours may not fit her schedule. Sitting a few feet from someone who is overwhelmed and saying nothing can leave them feeling unseen.",
       "next": "Take one minute: “Welcome back. That unit is a lot. Want help with any of it?”",
       "close": "Sometimes your neighbor is at the very next table."
      },
      "explain": {
       "label": "Say, “Welcome back. I understand this unit well. Want to go through it together this week?”",
       "impact": "It costs you an hour or two you had other plans for. But Farah gets an explanation, not just pages, and someone who noticed she was struggling. The Bible says to seek your neighbor’s good and build them up, and explaining a hard unit does exactly that.",
       "next": "Start with what is most likely on the exam. Ask about her trip and her family too, so it feels like friendship rather than tutoring.",
       "close": "Sharing what you know is one way to share the load."
      }
     }
    }
   }
  },
  {
   "id": "neighbor-holiday",
   "title": "Frozen pizza for Thanksgiving",
   "place": "School pickup · the day before Thanksgiving",
   "verse": {
    "ref": "Romans 12:13",
    "usfm": "ROM.12.13"
   },
   "text": "At pickup, you ask Joon-ho about Thanksgiving. He shrugs. His mom has to work a hospital shift, so he and his big brother will just heat up a frozen pizza. Your house will be packed with cousins and way too much food. Mom waves from the gate.",
   "ask": "Joon-ho starts to turn away. What do you do?",
   "alt": "At the school gate, a boy shrugs and looks down while your mom smiles and waves nearby.",
   "talk": "Who near you might be alone on a day when you are surrounded by people? How does your family make room for guests?",
   "adult": "mom",
   "scene": {
    "bg": "gate",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k3",
      "down",
      "shrug"
     ],
     [
      "mom",
      "smile",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "invite",
     "kind": "strong",
     "act": "ask",
     "to": 1,
     "label": "Ask Mom, “Could Joon-ho and his brother come to our Thanksgiving?” before he walks away",
     "impact": "It might feel awkward, and you’ll share your cousin time with someone new. But nobody should eat frozen pizza alone on a holiday when a table nearby has room. The Bible tells believers to open their homes to others, and this is one simple way.",
     "next": "If Mom says yes, invite Joon-ho yourself: “We have tons of food. Want to come? Your brother too.” Let him say no if he wants to.",
     "close": "There is almost always room for one more chair."
    },
    {
     "id": "pie",
     "kind": "mixed",
     "act": "kind",
     "to": 0,
     "label": "Say, “That stinks. I’ll bring you some pie on Monday”",
     "impact": "Thinking of him is kind, and leftover pie is a real gift. But Joon-ho still spends the holiday at home with just his brother. A plate later can’t fill the empty chairs at his table tomorrow.",
     "next": "Ask Mom on the way home whether there’s room for Joon-ho and his brother. One phone call could change their whole day.",
     "close": "Remembering someone is good. Including them is even better."
    },
    {
     "id": "bye",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Oh. Well, happy Thanksgiving,” and head for the car",
     "impact": "Hearing something sad can make you freeze, and inviting someone might not feel like your job. But Joon-ho told you the truth, and a quick goodbye could make him feel it didn’t matter to you.",
     "next": "Tell Mom about it on the drive home. Ask, “Is there any way they could come to our house?”",
     "close": "Sometimes a whole holiday turns on one question."
    }
   ],
   "levels": {
    "upper": {
     "text": "At pickup, you ask Joon-ho about Thanksgiving. He shrugs. His mom has to work at the hospital, so he and his big brother will eat frozen pizza. Your house will be full of cousins and lots of food. Mom waves from the gate.",
     "ask": "Joon-ho starts to walk away. What do you do?",
     "talk": "Who near you might be alone on a holiday? How does your family make room for guests?",
     "choices": {
      "invite": {
       "label": "Ask Mom, “Could Joon-ho and his brother come to our Thanksgiving?”",
       "impact": "It might feel a little awkward, and you’ll share your cousin time. But nobody should eat frozen pizza alone on a holiday. The Bible tells us to open our homes to others.",
       "next": "If Mom says yes, invite Joon-ho: “We have lots of food. Want to come? Your brother too.”",
       "close": "There is almost always room for one more chair."
      },
      "pie": {
       "label": "Say, “That stinks. I’ll bring you some pie on Monday”",
       "impact": "That is a kind thought, and pie is a nice gift. But Joon-ho still spends the holiday with just his brother. Pie later can’t fill his table tomorrow.",
       "next": "On the way home, ask Mom if there’s room for Joon-ho and his brother.",
       "close": "Remembering someone is good. Including them is better."
      },
      "bye": {
       "label": "Say, “Oh. Well, happy Thanksgiving,” and go to the car",
       "impact": "Sad news can make you freeze, and inviting someone might not feel like your job. But Joon-ho told you something true. A quick goodbye might make him feel you didn’t care.",
       "next": "Tell Mom on the drive home. Ask, “Could they come to our house?”",
       "close": "One question can change a whole holiday."
      }
     }
    },
    "early": {
     "text": "Joon-ho says his mom has to work on Thanksgiving. He will eat pizza at home with his big brother. Your house will be full of family and food. Mom is here to pick you up.",
     "ask": "What do you do?",
     "talk": "Who could you invite to your house? How do you make guests feel happy?",
     "choices": {
      "invite": {
       "label": "Ask Mom, “Can Joon-ho come to our house?”",
       "impact": "Mom can call Joon-ho’s mom. Your table gets one more chair. Joon-ho is not alone.",
       "next": "If Mom says yes, tell Joon-ho, “Come eat with us.”",
       "close": "There is room for one more."
      },
      "pie": {
       "label": "Say, “I will save you some pie”",
       "impact": "That is kind. Joon-ho will like the pie. But on Thanksgiving, he is still at home without his mom.",
       "next": "Ask Mom if Joon-ho can come to your house.",
       "close": "Asking a friend in is very kind."
      },
      "bye": {
       "label": "Say, “Oh. Bye,” and get in the car",
       "impact": "You did not know what to say. That is okay. But Joon-ho feels sad, and no one helps.",
       "next": "Tell Mom what Joon-ho said in the car.",
       "close": "One question can help a lot."
      }
     }
    },
    "high": {
     "place": "School parking lot · day before Thanksgiving",
     "text": "After practice, you ask Joon-ho about his Thanksgiving plans. He shrugs. His mom is working a double at the hospital, so he and his older brother will microwave something and call it a day. Your house will be loud with cousins and a ridiculous amount of food. Your mom just pulled up and is waving you over.",
     "ask": "Joon-ho is turning to go. What do you do?",
     "talk": "Who in your life might be alone on a day when you are surrounded by people? What would it cost your family to make room, and what might it give?",
     "choices": {
      "invite": {
       "label": "Ask your mom, “Could Joon-ho and his brother come to ours tomorrow?” before he leaves",
       "impact": "It might be awkward, and your family day will look a little different. But no one should spend a holiday with a microwave dinner when there’s a crowded table nearby. The Bible tells believers to practice hospitality, and this is what that looks like on a Wednesday afternoon.",
       "next": "If she says yes, invite him without making it a big deal: “We’ll have way too much food. You and your brother should come.” Let him say no.",
       "close": "There is almost always room for one more chair."
      },
      "pie": {
       "label": "Say, “That’s rough, man. I’ll bring you a plate of leftovers Friday”",
       "impact": "Thinking of him is kind, and leftovers are a genuine gift. But he still spends the actual day without much of a holiday at all. A plate on Friday is thoughtful, and it still leaves the empty chairs at his table on Thursday.",
       "next": "Talk to your mom on the drive home about whether there’s room. A quick text tonight could change his whole day.",
       "close": "Remembering someone is good. Including them is even better."
      },
      "bye": {
       "label": "Say, “Oh. Well, happy Thanksgiving,” and head for your mom’s car",
       "impact": "Hearing something like that can catch you off guard, and inviting people isn’t usually your call. But he answered honestly, and a quick exit might tell him it didn’t register. It also lets the one moment you could do something slip by.",
       "next": "Mention it to your mom in the car: “Joon-ho’s alone tomorrow. Is there any way they could come?”",
       "close": "Sometimes a whole holiday turns on one question."
      }
     }
    },
    "adult": {
     "place": "School pickup · day before Thanksgiving",
     "text": "Your mom, who hosts the family Thanksgiving, has come with you to pick up your kids. Joon-ho, a dad you know from pickup, mentions that his wife has to work a hospital shift tomorrow, so he and their son will just heat up a frozen pizza. Your mom’s table will be crowded with cousins and food. She smiles and waves from the gate.",
     "ask": "Joon-ho is turning to go. What do you do?",
     "talk": "Who in your life might be alone on a day when you are surrounded by people? What would it cost your family to make room, and what might it give?",
     "choices": {
      "invite": {
       "label": "Ask your mom, “Could Joon-ho and his son join us tomorrow?” before he leaves",
       "impact": "It adds two places to a full table and a little awkwardness to a family day. But no one should spend a holiday with a frozen pizza when there’s a crowded table nearby. The Bible tells believers to practice hospitality, and this is what it looks like at a school gate.",
       "next": "If she agrees, invite him lightly: “We’ll have far too much food. You two should come.” Offer to send a plate home for his wife.",
       "close": "There is almost always room for one more chair."
      },
      "pie": {
       "label": "Say, “That’s hard. We’ll drop off a plate of leftovers on Friday”",
       "impact": "Thinking of them is kind, and a plate of leftovers is a real gift. But he and his son still spend the day itself on their own. A plate on Friday is thoughtful, and it still leaves the empty chairs at their table on Thursday.",
       "next": "Talk to your mom on the drive home about whether there is room, then call Joon-ho tonight with a real invitation.",
       "close": "Remembering someone is good. Including them is even better."
      },
      "bye": {
       "label": "Say, “Oh, I’m sorry. Happy Thanksgiving,” and herd the kids to the car",
       "impact": "With kids to wrangle and a holiday to prepare, moving on is understandable, and it isn’t your table to offer. But he answered honestly, and a quick exit may tell him it didn’t register. The one moment you could have asked slips by.",
       "next": "Raise it with your mom on the drive: “Joon-ho and his son are alone tomorrow. Is there any way they could come?”",
       "close": "Sometimes a whole holiday turns on one question."
      }
     }
    }
   }
  },
  {
   "id": "neighbor-court",
   "title": "Kids from the new apartments",
   "place": "Pine Park court · Saturday afternoon",
   "verse": {
    "ref": "Matthew 5:46–47",
    "usfm": "MAT.5.46-47"
   },
   "text": "You and Ruby are shooting hoops at Pine Park. Two kids from the new apartments walk up, talking in Vietnamese. The girl, Linh, points at the hoop and smiles at you, a little unsure. Ruby mutters, “Ugh. They want our court.” The ball is in your hands.",
   "ask": "Linh is still waiting. What do you do?",
   "alt": "At the park, a girl with two buns smiles hopefully with one hand out while a friend with puffs crosses her arms.",
   "talk": "Who near you is easy to see as not from here? What helps you welcome someone when your friends aren’t sure?",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "hold",
     "ball"
    ],
    "them": [
     [
      "k7",
      "annoyed",
      "crossed"
     ],
     [
      "k8",
      "hopeful",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "split",
     "kind": "mixed",
     "act": "share",
     "to": 1,
     "label": "Point to the other hoop and say, “You can have that side”",
     "impact": "Sharing the court is fair, and nobody gets left out of playing. But splitting it keeps two groups apart on purpose. Linh and her brother might feel welcome at the park but not with you.",
     "next": "After a few minutes, call over, “Want to play two on two?” Mix up the teams so it’s not new kids against old.",
     "close": "Making room is good. Inviting someone in is love."
    },
    {
     "id": "ours",
     "kind": "risky",
     "act": "giveIn",
     "to": 0,
     "label": "Agree with Ruby and keep shooting like you didn’t notice them",
     "impact": "Going along with your friend is easy, and you were here first. But Linh and her brother are your neighbors now. Acting like they’re invisible could teach them this park isn’t for them.",
     "next": "Turn around, smile and say, “Hey, want to shoot with us?” Even a wave can open the door.",
     "close": "Neighbors include the new ones."
    },
    {
     "id": "game",
     "kind": "strong",
     "act": "ask",
     "to": 1,
     "label": "Hold up the ball and ask Linh, “Want to play two on two?” Then tell Ruby, “It’ll be more fun”",
     "impact": "Ruby might roll her eyes at first, and the game may be clumsy with few shared words. But a ball doesn’t need much English. Jesus said that being friendly only to your own group is easy, and that his followers are called to more.",
     "next": "Trade names and mix the teams. Ask Linh how to say “nice shot” in Vietnamese, and use it.",
     "close": "Love reaches past your own group."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Ruby are shooting hoops at Pine Park. Two kids from the new apartments walk up, talking in Vietnamese. The girl, Linh, points at the hoop and smiles at you. Ruby mutters, “Ugh. They want our court.” You’re holding the ball.",
     "ask": "Linh is still waiting. What do you do?",
     "talk": "Who near you might feel like they’re not from here? How can you welcome someone when your friends aren’t sure?",
     "choices": {
      "split": {
       "label": "Point to the other hoop and say, “You can have that side”",
       "impact": "Sharing the court is fair, and everyone gets to play. But it keeps two groups apart. Linh and her brother might feel welcome at the park but not with you.",
       "next": "After a few minutes, call over, “Want to play two on two?” Mix up the teams.",
       "close": "Making room is good. Inviting someone in is love."
      },
      "ours": {
       "label": "Agree with Ruby and keep shooting like you didn’t see them",
       "impact": "Going along with your friend is easy, and you were here first. But Linh and her brother are your neighbors now. Ignoring them could make them feel the park isn’t for them.",
       "next": "Turn around, smile and say, “Hey, want to play with us?”",
       "close": "Neighbors include the new ones."
      },
      "game": {
       "label": "Hold up the ball and ask Linh, “Want to play two on two?”",
       "impact": "Ruby might roll her eyes at first. But a ball doesn’t need many words. Jesus said being friendly only to your own group is easy, and he calls us to more.",
       "next": "Learn their names and mix the teams. Ask Linh how to say “nice shot” in Vietnamese.",
       "close": "Love reaches past your own group."
      }
     }
    },
    "early": {
     "place": "The park · Saturday",
     "text": "You and Ruby play ball at the park. Two new kids walk over. They speak Vietnamese. Linh smiles and points at the hoop. Ruby says, “That’s our hoop.”",
     "ask": "What do you do?",
     "talk": "Who is new near you? How can you make them feel welcome?",
     "choices": {
      "split": {
       "label": "Say, “You can use the other hoop”",
       "impact": "Sharing is fair. Everyone gets to play. But you and the new kids stay apart.",
       "next": "Later, say, “Do you want to play with us?”",
       "close": "Playing together is even better."
      },
      "ours": {
       "label": "Keep playing and act like you don’t see them",
       "impact": "Ruby is your friend, so that is easy. But the new kids feel left out. They are your neighbors too.",
       "next": "Smile and wave. Say, “Want to play?”",
       "close": "New kids are neighbors too."
      },
      "game": {
       "label": "Ask Linh, “Do you want to play with us?”",
       "impact": "Ruby is not sure at first. But you can play ball without many words. Now there are four friends.",
       "next": "Learn their names. Tell them yours.",
       "close": "Jesus wants us to love everyone."
      }
     }
    },
    "high": {
     "text": "You and Ruby are shooting around at Pine Park on a Saturday. Two teens from the new apartment complex across the street wander over, talking in Vietnamese. Linh, the older one, nods at the hoop and gives you a hopeful half-smile. Ruby mutters, “Great. There goes our court.” The ball is in your hands.",
     "ask": "Linh is still waiting. What do you do?",
     "talk": "Who in your area is easy to see as not from here? What makes it hard to welcome someone when your friends aren’t on board?",
     "choices": {
      "split": {
       "label": "Point to the far hoop and say, “That one’s open if you want it”",
       "impact": "Sharing the court is fair, and nobody is shut out. But splitting it keeps the groups neatly apart, and it quietly says “near us, not with us.” Linh and her brother may feel tolerated rather than welcomed, and that gap tends to stay.",
       "next": "Ten minutes in, call over, “You want to run two on two?” Mix the teams so it isn’t old neighbors against new ones.",
       "close": "Making room is good. Inviting someone in is love."
      },
      "ours": {
       "label": "Go along with Ruby and keep shooting like you never saw them",
       "impact": "Backing your friend is the easy move, and you were here first. But these are your neighbors now. Treating them as invisible teaches them the park belongs to people like you, and that lesson can spread through a whole neighborhood.",
       "next": "Turn around and say, “Hey, you want to shoot with us?” Even a nod and a pass of the ball says plenty.",
       "close": "Neighbors include the new ones."
      },
      "game": {
       "label": "Bounce the ball to Linh and ask, “Two on two?” Then tell Ruby, “Come on, it’ll be better”",
       "impact": "Ruby may sulk for a few minutes, and the game might be awkward with few shared words. But basketball doesn’t need much translation. Jesus said that being warm only to your own group is nothing special, and that his followers are called to more.",
       "next": "Trade names and mix the teams. Ask Linh how to say “nice shot” in Vietnamese, and use it every time she scores.",
       "close": "Love reaches past your own group."
      }
     }
    },
    "adult": {
     "text": "Your Saturday pickup game at Pine Park is down to you and Ruby, an old friend from church. Two people from the new apartment complex across the street walk up, talking in Vietnamese. One of them, Linh, nods at the hoop with a hopeful half-smile. Ruby mutters, “Can we just get one quiet game?”",
     "ask": "Linh is still waiting. What do you do?",
     "talk": "Who in your neighborhood is easy to see as not from here? What makes it hard to welcome someone when your friends aren’t on board?",
     "choices": {
      "split": {
       "label": "Point to the far hoop and say, “That one’s free if you want it”",
       "impact": "Sharing the court is fair, and nobody is shut out. But splitting it keeps the groups neatly apart and quietly says “near us, not with us.” New neighbors can feel tolerated rather than welcomed, and that distance often stays for years.",
       "next": "After a few minutes, call over, “Want to run two on two?” Mix the teams so it isn’t old neighbors against new ones.",
       "close": "Making room is good. Inviting someone in is love."
      },
      "ours": {
       "label": "Go along with Ruby and keep playing as if you hadn’t noticed them",
       "impact": "Backing a friend is the easy move, and you were there first. But these are your neighbors now, and they will remember how the park greeted them. Small moments like this decide whether a new building becomes part of the neighborhood or stays apart from it.",
       "next": "Turn and say, “Hey, want to join us?” Even a nod and a pass of the ball says plenty.",
       "close": "Neighbors include the new ones."
      },
      "game": {
       "label": "Bounce the ball to Linh and ask, “Two on two?” Then tell Ruby, “Come on, it’ll be good”",
       "impact": "Ruby may grumble for a few minutes, and the game may be awkward with few shared words. But a ball doesn’t need much translation. Jesus said that being warm only to your own group is nothing special, and that his followers are called to more.",
       "next": "Trade names and mix the teams. Afterward, ask where they moved from and whether they would like to play next Saturday.",
       "close": "Love reaches past your own group."
      }
     }
    }
   }
  }
 ]
});
