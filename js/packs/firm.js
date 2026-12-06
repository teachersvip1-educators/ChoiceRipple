/* ChoiceLabs — Standing firm under pressure (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js firm */
CRData.pack({
 "topic": "firm",
 "scenarios": [
  {
   "id": "firm-assembly",
   "title": "The side door",
   "place": "Hallway · before the Friday assembly",
   "verse": {
    "ref": "Exodus 23:2",
    "usfm": "EXO.23.2"
   },
   "text": "Your class is walking to the Friday assembly. Kiara whispers the plan: when the lights go down, she and Tobias will slip out the side door and sit by the lockers until the bell. “Come with us. Nobody counts,” Tobias says. Your heart speeds up.",
   "ask": "The line is almost at the gym doors. What do you do?",
   "alt": "In a school hallway, a girl with two buns whispers with a cheeky grin while a boy waves you over and you rub the back of your neck.",
   "talk": "When have friends asked you to slip away from somewhere you were supposed to be? How did God help you choose?",
   "scene": {
    "bg": "hall",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k8",
      "cheeky",
      "half"
     ],
     [
      "k2",
      "smile",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "follow",
     "kind": "risky",
     "act": "giveIn",
     "label": "Slip out the side door with them when the lights go down",
     "impact": "Being with your friends feels better than sitting alone in the dark, so this makes sense. But skipping still counts even if nobody counts heads. You could spend the hour worried, and if a teacher notices, all three of you are in trouble.",
     "next": "Next time, decide before the lights go down. Try, “I’m staying, but save me a seat at lunch.”",
     "close": "You can like your friends and still not follow them out the door."
    },
    {
     "id": "stay",
     "kind": "strong",
     "act": "kind",
     "label": "Smile and say, “I’m staying. Save me a seat at lunch, okay?”",
     "impact": "A short, friendly no lets you keep both the friendship and your choice. You aren’t lecturing them or telling on them. You are just deciding for yourself. Friends often respect a calm no more than you expect, and one of them might even stay.",
     "next": "Enjoy the assembly, then greet them at lunch like normal. If they tease you, smile, shrug and change the subject.",
     "close": "A kind no is still a strong no."
    },
    {
     "id": "lecture",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “That’s so silly. You’re going to get caught,” and walk ahead of them",
     "impact": "Staying in the assembly was a good call. But calling their plan silly can sound like you think you’re better than them, and that stings. They might stop hearing the good reason under your words, and a small thing turns into an awkward one.",
     "next": "Find them after and say, “Sorry I snapped. I just didn’t want to skip. Still on for lunch?”",
     "close": "You can say no to the plan without putting down the people."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your class is walking to the Friday assembly. Kiara whispers a plan. When the lights go down, she and Tobias will sneak out the side door and sit by the lockers. “Come with us. Nobody counts,” Tobias says. Your heart beats fast.",
     "ask": "The line is almost at the gym. What do you do?",
     "talk": "When have friends asked you to sneak away? How can God help you choose?",
     "choices": {
      "follow": {
       "label": "Sneak out the side door with them when the lights go down",
       "impact": "Being with friends feels better than sitting alone, so this makes sense. But skipping still counts, even if nobody checks. You might spend the whole time worried about getting caught.",
       "next": "Next time, decide before the lights go down. Try, “I’m staying, but save me a seat at lunch.”",
       "close": "You can like your friends and still not follow them."
      },
      "stay": {
       "label": "Smile and say, “I’m staying. Save me a seat at lunch, okay?”",
       "impact": "A short, friendly no keeps your friends and your choice. You are not bossing them or telling on them. Friends often respect a calm no more than you think.",
       "next": "Enjoy the assembly. Then say hi at lunch like normal. If they tease you, smile and talk about something else.",
       "close": "A kind no is still a strong no."
      },
      "lecture": {
       "label": "Say, “That’s so silly. You’ll get caught,” and walk ahead",
       "impact": "Staying was a good choice. But calling their plan silly can sound like you think you are better. That can hurt their feelings and make things awkward.",
       "next": "Find them later and say, “Sorry I snapped. I just didn’t want to skip. Lunch?”",
       "close": "Say no to the plan, not to the people."
      }
     }
    },
    "early": {
     "title": "Sneak to the cubbies",
     "place": "School hallway · show day",
     "text": "Your class walks to a big show in the gym. Kiara whispers, “Let’s hide by the cubbies instead.” Tobias giggles. They want you to come too.",
     "ask": "The line keeps moving. What do you do?",
     "talk": "Have friends asked you to sneak away? Who helps you say no?",
     "choices": {
      "follow": {
       "label": "Sneak off to the cubbies with them",
       "impact": "You want to be with your friends. But your teacher will not know where you are. You might feel scared and miss the show.",
       "next": "Next time, say, “I’m going to the show. Come sit with me!”",
       "close": "You can say no to a friend."
      },
      "stay": {
       "label": "Smile and say, “I’m going to the show”",
       "impact": "You stay with your class. You are kind, not bossy. Your friends might come with you.",
       "next": "Save a spot for Kiara and Tobias. Wave them over.",
       "close": "A kind no is a strong no."
      },
      "lecture": {
       "label": "Say, “That’s silly!” and walk away",
       "impact": "You made a good choice to stay. But “silly” can hurt. Your friends might feel sad.",
       "next": "Say, “Sorry. I just want to stay with the class.”",
       "close": "Be kind when you say no."
      }
     }
    },
    "high": {
     "title": "Out before the bell",
     "place": "Hallway · before the pep rally",
     "text": "The whole school is heading to the gym for a pep rally that nobody takes attendance at. Kiara catches your arm: she and Tobias are slipping out the side door to grab food and be back before last bell. “It’s one rally,” Tobias says. “You’ll be back before anyone notices.” You feel the pull to just say yes.",
     "ask": "The crowd is carrying you toward the gym. What do you do?",
     "talk": "When is it hardest for you to say no to friends you really like? Where have you seen God give you a steady moment like this one?",
     "choices": {
      "follow": {
       "label": "Go with them and plan to slip back in before the last bell",
       "impact": "It is a small thing, and time with friends matters, so the pull makes sense. But leaving campus without permission is still leaving, and small things are where habits get built. If it goes wrong, you are explaining it to the office together.",
       "next": "Next time, settle it before the moment comes. Try, “I’m staying, but text me where you end up after school.”",
       "close": "The crowd you love still doesn’t get to make your choices."
      },
      "stay": {
       "label": "Say easily, “I’m good here. Grab me fries and I’ll pay you back?”",
       "impact": "A relaxed no with a joke keeps it from becoming a big moral moment. You are not judging them or reporting them, only choosing for yourself. People tend to respect a no that comes without a sermon, and sometimes one of them quietly stays too.",
       "next": "Watch the rally, and catch up with them after school like nothing happened. If they rib you, laugh along and leave it there.",
       "close": "A light no can still be a firm one."
      },
      "lecture": {
       "label": "Tell them, “That’s honestly kind of immature,” and keep walking",
       "impact": "Staying was the right call for you. But “immature” puts them below you, and people tend to dig in when they feel judged. The reason you had gets lost under the tone, and the friendship takes a hit over something small.",
       "next": "Text later: “Sorry, that came out rude. I just didn’t want to leave. We good?”",
       "close": "Holding your ground doesn’t require looking down on anyone."
      }
     }
    },
    "adult": {
     "title": "Sign in and slip out",
     "place": "Conference hall · staff training day",
     "text": "Your company’s all-day training has just started. During the break, Kiara and Tobias from your team make a plan: sign the attendance sheet, then slip out the side door to a café for the afternoon. “It’s the same slides as last year,” Kiara says. “Nobody checks.” You like them both, and you would honestly rather be at the café.",
     "ask": "The break is almost over. What do you do?",
     "talk": "Where at work do small shortcuts feel normal because everyone takes them? How does your faith shape what you go along with?",
     "choices": {
      "follow": {
       "label": "Sign the sheet and head to the café with them",
       "impact": "The training may really be a repeat, and an afternoon with colleagues you like sounds better. But signing in and leaving means your name says you were somewhere you weren’t. It is small, and that is exactly how a quiet habit of stretching the truth begins.",
       "next": "If you go, go honestly: ask your manager whether you can skip the repeat sections. Otherwise, try, “I’ll stay, but save me a seat at lunch.”",
       "close": "Your signature is a small promise. Keep it true."
      },
      "stay": {
       "label": "Say warmly, “I’m going to stick it out. Tell me if the café is any good”",
       "impact": "A friendly no lets you keep your integrity and your working relationships. You are not reporting them or preaching, only choosing for yourself. Colleagues usually respect a calm boundary, and your steadiness may make it easier for them next time.",
       "next": "Go back in and find something useful in the afternoon. Greet them the next morning as warmly as ever.",
       "close": "Integrity can be quiet, friendly and firm at once."
      },
      "lecture": {
       "label": "Say, “That’s a bit unprofessional, don’t you think?” and go back in",
       "impact": "Staying was the right choice for you. But calling them unprofessional puts you above them, and it may be the only thing they remember from the conversation. People tend to get defensive when they feel judged, and the working relationship cools.",
       "next": "Catch them later and say, “Sorry, I sounded like a hall monitor. I just didn’t want to sign and leave.”",
       "close": "You can hold a line without looking down on anyone."
      }
     }
    }
   }
  },
  {
   "id": "firm-substitute",
   "title": "Wrong names for the sub",
   "place": "Classroom · Monday, with a substitute",
   "verse": {
    "ref": "Luke 6:31",
    "usfm": "LUK.6.31"
   },
   "text": "Mr. Brennan, the substitute, is about to take attendance from the seating chart. Lucia passes the word down the rows: everyone switched seats, so everyone answers to someone else’s name. Kids are already biting back giggles. Lucia nudges you. “You’re Marcus today.”",
   "ask": "Mr. Brennan calls the first name. What do you do?",
   "alt": "In a classroom, a girl with long dark hair whispers with a cheeky grin while a substitute teacher smiles at the front holding papers.",
   "talk": "Why might a joke on a substitute feel different from a joke with a friend? How did Jesus treat people who were new or alone?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "k10",
      "cheeky",
      "half"
     ],
     [
      "teacher",
      "smile",
      "hold",
      "papers"
     ]
    ]
   },
   "choices": [
    {
     "id": "own",
     "kind": "mixed",
     "act": "honest",
     "label": "Stay in Marcus’s seat, but answer to your own name when it’s called",
     "impact": "Using your real name is honest, and it takes some nerve when the room is in on a joke. But the rest of the prank keeps rolling, and Mr. Brennan may spend the morning confused. You did your own part, and nobody helped him with the rest.",
     "next": "After class, add a quiet word: “Just so you know, we switched seats. Sorry about that.”",
     "close": "Being honest about yourself is a good start."
    },
    {
     "id": "play",
     "kind": "risky",
     "act": "joke",
     "label": "Call out “Here” when he says Marcus, and grin at Lucia",
     "impact": "It is funny in the moment, and nobody wants to be the one who spoils the joke. But Mr. Brennan is a guest trying to do a hard job, and a room laughing at him can feel lonely. Jokes on someone who can’t be in on them usually stop being fun.",
     "next": "Before class ends, say, “Sorry, Mr. Brennan. I’m actually in that seat over there.” Others might own up too.",
     "close": "A joke is only fun if everyone can laugh."
    },
    {
     "id": "real",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Slide back to your own seat and whisper, “I’m out. That would feel awful on my first day”",
     "impact": "Moving back is small and quiet, and your reason is about him, not about anyone being bad. Lucia might roll her eyes, but a few others may follow you. A prank is hard to keep going once it starts to come apart.",
     "next": "Answer to your own name with a friendly smile. If Mr. Brennan looks lost later, offer, “Want me to show you where things are?”",
     "close": "Treat a guest the way you would want to be treated."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mr. Brennan is your substitute today. He is about to call names from the seat chart. Lucia passes the word: everyone switched seats and will answer to the wrong name. Kids try not to giggle. Lucia nudges you. “You’re Marcus today.”",
     "ask": "Mr. Brennan calls the first name. What do you do?",
     "talk": "Why is a joke on a sub different from a joke with a friend? How did Jesus treat people who were new?",
     "choices": {
      "own": {
       "label": "Stay in Marcus’s seat, but answer to your own name",
       "impact": "Using your real name is honest, and that takes nerve. But the rest of the joke keeps going. Mr. Brennan might stay confused all morning.",
       "next": "After class, say quietly, “We switched seats. Sorry about that.”",
       "close": "Being honest about yourself is a good start."
      },
      "play": {
       "label": "Call out “Here” when he says Marcus, and grin at Lucia",
       "impact": "It feels funny, and nobody wants to spoil the joke. But Mr. Brennan is a guest doing a hard job. A whole class laughing at him can feel lonely.",
       "next": "Before class ends, say, “Sorry, Mr. Brennan. My real seat is over there.” Others might own up too.",
       "close": "A joke is only fun if everyone can laugh."
      },
      "real": {
       "label": "Go back to your own seat and whisper, “That would feel bad on my first day”",
       "impact": "Moving back is small and quiet. Your reason is about being kind to him. A few kids may follow you, and the joke falls apart.",
       "next": "Answer to your own name with a smile. Later, offer to show Mr. Brennan where things are.",
       "close": "Treat a guest the way you want to be treated."
      }
     }
    },
    "early": {
     "title": "Swap the name tags",
     "place": "Classroom · new teacher day",
     "text": "A new teacher, Mr. Brennan, is here today. Lucia says, “Let’s swap name tags. He won’t know!” Kids giggle. Lucia holds out her name tag to you.",
     "ask": "Mr. Brennan is calling names. What do you do?",
     "talk": "How does it feel to be new? How did Jesus treat new people?",
     "choices": {
      "own": {
       "label": "Keep your own name tag, but say nothing",
       "impact": "You tell the truth about you. That is good. But Mr. Brennan still gets mixed up.",
       "next": "Tell him, “Some of us swapped tags. Sorry.”",
       "close": "Telling the truth is a good start."
      },
      "play": {
       "label": "Wear Lucia’s tag and giggle",
       "impact": "It feels funny. But Mr. Brennan is new. He might feel sad and mixed up.",
       "next": "Say, “Sorry, Mr. Brennan. This is my real name.”",
       "close": "A joke is fun when everyone laughs."
      },
      "real": {
       "label": "Say, “No thanks. He’s new,” and keep your tag",
       "impact": "You are kind to the new teacher. You are kind to Lucia too. Other kids might stop too.",
       "next": "Smile at Mr. Brennan. Help him if he looks lost.",
       "close": "Be kind to someone new."
      }
     }
    },
    "high": {
     "text": "Your chemistry teacher is out, and Mr. Brennan, a young substitute, is about to take roll from the seating chart. Lucia has organized the whole room: everyone switched seats and will answer to someone else’s name. People are already trying not to laugh. Lucia leans over. “You’re Marcus. Commit to it.”",
     "ask": "Mr. Brennan reads the first name. What do you do?",
     "talk": "Why does a prank feel harmless from inside and different from the other side? Where have you felt God nudge you toward kindness in a crowd?",
     "choices": {
      "own": {
       "label": "Stay in Marcus’s seat, but answer to your own name when it comes up",
       "impact": "Answering honestly takes nerve when the room is committed to the bit. But the rest of it rolls on, and Mr. Brennan may lose half the period sorting it out. You kept yourself clean of it without actually helping the person on the receiving end.",
       "next": "On your way out, say, “Heads up, the seating chart was off today. Sorry about that.” It costs you little and helps him a lot.",
       "close": "Honesty about yourself is a start. Kindness goes one step further."
      },
      "play": {
       "label": "Answer “Here” to Marcus and catch Lucia’s eye",
       "impact": "It is funny, and nobody wants to be the one who spoils the joke. But Mr. Brennan is a guest trying to hold a room of strangers, and a coordinated joke on him can feel isolating. Pranks on people who can’t be in on them tend to land harder than intended.",
       "next": "Before the bell, own your piece: “Sorry, I’m actually over there.” Owning it first often gives others room to do the same.",
       "close": "If one person can’t laugh, it isn’t really a joke."
      },
      "real": {
       "label": "Move back to your seat and tell Lucia lightly, “Pass. Day one is hard enough”",
       "impact": "Quietly moving back is a small act, and framing it around him keeps it from sounding like a judgment on the room. Lucia may be annoyed for a minute. A few others may follow, and once the setup cracks, the joke usually fades on its own.",
       "next": "Answer to your real name with a friendly nod. If he seems lost later, offer to show him where the lab supplies are.",
       "close": "Treat a stranger the way you would want to be treated."
      }
     }
    },
    "adult": {
     "title": "The new manager’s first day",
     "place": "Office · Monday morning",
     "text": "Your team’s new manager, Mr. Brennan, starts today and is about to meet everyone from the seating plan HR gave him. Lucia, the unofficial team comedian, has a plan: everyone has swapped desks and will answer to each other’s names for the first hour. People are grinning. Lucia whispers, “You’re Marcus. Just go with it.”",
     "ask": "Mr. Brennan walks over with his list. What do you do?",
     "talk": "How do you respond when your group starts something you are unsure about? How did Jesus treat people who were new or on the outside?",
     "choices": {
      "own": {
       "label": "Stay at Marcus’s desk, but introduce yourself by your real name",
       "impact": "Using your real name is honest, and it takes some nerve when everyone else is in on it. But the bit carries on around you, and Mr. Brennan still spends his first morning trying to work out who anyone is. You kept your own hands clean without helping him much.",
       "next": "Later, mention it lightly: “Fair warning, the desks were shuffled this morning. Happy to point everyone out.”",
       "close": "Being honest about yourself is a good start."
      },
      "play": {
       "label": "Shake his hand as Marcus and trade a look with Lucia",
       "impact": "It is good-natured, and nobody wants to be the one who spoils it. But a first day is already disorienting, and a joke he can’t be in on may leave him wondering what kind of team he has joined. Pranks on new people tend to land harder than intended.",
       "next": "Before lunch, set it right: “Sorry, I’m actually not Marcus. Welcome aboard.” It often frees others to come clean too.",
       "close": "If the new person can’t laugh, it isn’t really a joke."
      },
      "real": {
       "label": "Go back to your desk and tell Lucia kindly, “I’ll sit this one out. First days are hard enough”",
       "impact": "Moving back is low-key, and your reason is about him, not about anyone being in the wrong. Lucia may be disappointed for a moment. Others often follow once someone steps out, and the joke fades without a scene.",
       "next": "Greet Mr. Brennan by your own name and offer, “If you want a quick tour later, I’m glad to help.”",
       "close": "Treat a newcomer the way you would want to be treated."
      }
     }
    }
   }
  },
  {
   "id": "firm-scrimmage",
   "title": "Don’t pass to him",
   "place": "Soccer field · Tuesday practice",
   "verse": {
    "ref": "James 2:1",
    "usfm": "JAS.2.1"
   },
   "text": "It’s scrimmage time, and Mateo, the new kid, is on your side. Before kickoff, Brianna said, “Don’t pass to him. He’ll just lose it.” Two others nodded. Now the ball is at your feet, and Mateo is wide open on the wing, waving. Your chest feels tight.",
   "ask": "Brianna is open too. What do you do?",
   "alt": "On a sports field, you hold a ball while a girl in a jersey points away and a curly-haired boy waves for a pass.",
   "talk": "What does it feel like to be the new person on a team? How has someone made room for you, the way God makes room for us?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "hold",
     "ball"
    ],
    "them": [
     [
      "k12",
      "bossy",
      "point"
     ],
     [
      "k9",
      "hopeful",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "pass",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Pass to Mateo and call, “Nice run. Go!”",
     "impact": "Passing to an open teammate is just good soccer, and it quietly shows you won’t freeze anyone out. You don’t have to argue with Brianna at all. If Mateo loses the ball, that is part of being new, and he will remember who gave him a chance.",
     "next": "After practice, tell Brianna lightly, “He’s new. Give him a few weeks.” Then wave Mateo over to the water break with the group.",
     "close": "Making room for someone is part of how God made room for you."
    },
    {
     "id": "freeze",
     "kind": "risky",
     "act": "giveIn",
     "to": 0,
     "label": "Pass to Brianna instead, like everyone agreed",
     "impact": "Going with the team plan feels safer, and Brianna is a strong player. But Mateo can usually tell when every pass goes around him, and being left out on purpose hurts more than missing a shot. The team also never learns what he can do.",
     "next": "Next play, pass to him once. Later, tell him, “Nice runs today.” Small things help someone feel part of the team.",
     "close": "Nobody gets better if nobody passes to them."
    },
    {
     "id": "coach",
     "kind": "mixed",
     "act": "tell",
     "label": "Stop the play and tell Coach Lindgren that Brianna is freezing Mateo out",
     "impact": "Wanting Coach to know is fair, and Coach can make sure everyone touches the ball. But the open pass is right in front of you now, and Brianna may feel told on over one comment. You could have fixed this moment yourself with one kick.",
     "next": "Pass to Mateo now. If the freezing out keeps happening over several practices, talk to Coach privately afterward.",
     "close": "Some things you can fix with your own feet."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s scrimmage time, and Mateo, the new kid, is on your team. Before kickoff, Brianna said, “Don’t pass to him. He’ll lose it.” Two kids nodded. Now you have the ball, and Mateo is wide open, waving. Your chest feels tight.",
     "ask": "Brianna is open too. What do you do?",
     "talk": "What does it feel like to be new on a team? Who has made room for you?",
     "choices": {
      "pass": {
       "label": "Pass to Mateo and call, “Nice run. Go!”",
       "impact": "Passing to an open player is good soccer. It also shows you won’t leave anyone out. If Mateo loses the ball, that is okay. He is new, and he will remember your kindness.",
       "next": "After practice, tell Brianna, “He’s new. Give him time.” Invite Mateo to the water break.",
       "close": "God made room for you. You can make room for others."
      },
      "freeze": {
       "label": "Pass to Brianna instead, like everyone said",
       "impact": "Going along feels safer, and Brianna is good. But Mateo can tell when nobody passes to him. Being left out on purpose really hurts.",
       "next": "Next play, pass to him once. Later, tell him, “Nice runs today.”",
       "close": "Nobody gets better if nobody passes to them."
      },
      "coach": {
       "label": "Stop and tell Coach Lindgren that Brianna is leaving Mateo out",
       "impact": "Coach can help, so telling makes sense. But the pass is right in front of you now. Brianna may feel told on over one comment.",
       "next": "Pass to Mateo now. If it keeps happening, talk to Coach after practice.",
       "close": "Some things you can fix with your own feet."
      }
     }
    },
    "early": {
     "title": "Throw it to Mateo",
     "place": "Gym class · outside ball game",
     "text": "You are playing ball in gym class. Mateo is new. Brianna says, “Don’t throw it to him.” Now you have the ball. Mateo waves his hands. He wants a turn.",
     "ask": "Who gets the ball? What do you do?",
     "talk": "How does it feel to be new? How can you help a new friend?",
     "choices": {
      "pass": {
       "label": "Throw the ball to Mateo and smile",
       "impact": "Mateo gets a turn. He feels happy. You did not have to fight with Brianna.",
       "next": "Ask Mateo to play again tomorrow.",
       "close": "God loves when we share."
      },
      "freeze": {
       "label": "Throw it to Brianna like she said",
       "impact": "It feels easy to go along. But Mateo feels sad. He wants to play too.",
       "next": "Throw the ball to Mateo next time.",
       "close": "Everyone wants a turn."
      },
      "coach": {
       "label": "Stop the game and run to tell Coach",
       "impact": "Coach can help. But you can help right now. Just throw the ball to Mateo.",
       "next": "Throw it to Mateo first. Tell a grown-up if it keeps happening.",
       "close": "You can help with one throw."
      }
     }
    },
    "high": {
     "text": "Mateo transferred in two weeks ago and is still finding his footing on the team. Before the scrimmage, Brianna, one of the captains, said quietly, “Don’t feed him. He’ll just turn it over.” A couple of starters nodded. Now the ball is at your feet, Mateo is wide open on the wing, and eyes are on you.",
     "ask": "Brianna is open too. What do you do?",
     "talk": "When have you seen a group decide, without saying so, who counts and who doesn’t? Where do you sense God asking you to make room for someone?",
     "choices": {
      "pass": {
       "label": "Play it to Mateo and call, “Good run, take him on”",
       "impact": "Hitting an open teammate is simply good soccer, and it signals that you won’t take part in freezing anyone out. You don’t need to confront Brianna. If Mateo turns it over, that is what new players do, and he will remember who trusted him first.",
       "next": "After practice, tell Brianna without heat, “Give him a few weeks. He’ll get there.” Then pull Mateo into the group heading to the cars.",
       "close": "You were welcomed by God first. Pass that on."
      },
      "freeze": {
       "label": "Play it to Brianna instead, the way the starters agreed",
       "impact": "Going with the captains is the safe move, and Brianna is a strong option. But players notice when the ball never comes their way, and being shut out on purpose cuts deeper than a bad touch. The team also never finds out what Mateo can do.",
       "next": "Find him on the next possession. Afterward, a simple “Good runs today” goes further than you would think.",
       "close": "Nobody improves if nobody passes to them."
      },
      "coach": {
       "label": "Stop play and tell Coach Lindgren what Brianna said about Mateo",
       "impact": "Coach should know if this becomes a pattern, so the instinct is fair. But the pass is in front of you now, and stopping play makes a public issue out of one comment. Brianna may feel reported, and the actual fix was one kick away.",
       "next": "Pass to Mateo now. If the freeze-out continues over several practices, raise it with Coach privately.",
       "close": "Some things you can fix with your own feet."
      }
     }
    },
    "adult": {
     "title": "Don’t throw to the new guy",
     "place": "Softball field · church league night",
     "text": "Your church softball team has a new player, Mateo, who joined after moving to town last month. In the dugout, Brianna, the team’s best hitter, muttered, “Don’t throw to him on the plays that matter.” A few people chuckled. Now a grounder comes to you, the play is at second, and Mateo is covering with his glove up.",
     "ask": "Brianna is calling for it at first. What do you do?",
     "talk": "Where in your church or workplace do newcomers quietly get passed over? Who made room for you when you were new, and what did it mean to you?",
     "choices": {
      "pass": {
       "label": "Throw to Mateo at second and call, “Nice cover”",
       "impact": "Making the right play to the person in position is simply good softball, and it quietly shows you won’t take part in sidelining anyone. You don’t have to confront Brianna. If Mateo drops it, it is a rec league, and he will remember who trusted him first.",
       "next": "After the game, tell Brianna lightly, “He’s new. Give him a season.” Then invite Mateo along to the post-game dinner.",
       "close": "We were welcomed first. That is why we welcome."
      },
      "freeze": {
       "label": "Go to first instead, the safe throw Brianna wants",
       "impact": "Taking the sure out makes sense, and Brianna is reliable. But Mateo will likely notice when the ball never comes his way, and being sidelined in a church league stings in a particular way. The team also never learns what he can do.",
       "next": "Get him involved on the next play. Afterward, a simple “Good to have you out here” helps him feel he belongs.",
       "close": "Nobody grows into a team that never throws to them."
      },
      "coach": {
       "label": "Call time and tell the team captain what Brianna said",
       "impact": "The captain may need to know if this becomes a pattern, so that is fair. But the throw is in front of you, and stopping the game makes one muttered remark into a public issue. Brianna may feel reported, and the welcome Mateo needed was one throw away.",
       "next": "Make the throw to Mateo now. If he keeps being left out, talk with the captain privately after the game.",
       "close": "Some welcomes you can give with your own arm."
      }
     }
    }
   }
  },
  {
   "id": "firm-busseats",
   "title": "Come sit in the back",
   "place": "School bus · ride home",
   "verse": {
    "ref": "Titus 3:1–2",
    "usfm": "TIT.3.1-2"
   },
   "text": "After last week’s noisy ride, Mr. Haddad gave everyone assigned seats. Yours is up front. From the back row, Amara and Nils wave you over and pat the empty spot between them. “He only checks the mirror at stops,” Nils says. Your seat feels very far from the fun.",
   "ask": "The bus pulls away from the curb. What do you do?",
   "alt": "On a school bus, a girl with hair puffs waves you to the back while a boy with glasses smiles and pats the seat beside him.",
   "talk": "Which rules are easiest to break when nobody will notice? How can respecting leaders be a way to follow God?",
   "scene": {
    "bg": "bus",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k7",
      "happy",
      "wave"
     ],
     [
      "k4",
      "smile",
      "reach"
     ]
    ]
   },
   "choices": [
    {
     "id": "ignore",
     "kind": "mixed",
     "act": "ignore",
     "label": "Stay in your seat and pretend you didn’t see them waving",
     "impact": "Keeping your seat follows the rule, and that is a real choice. But pretending not to see them can feel like a snub. Amara and Nils might decide you’re mad at them, and the ride gets lonely and awkward on both ends.",
     "next": "Turn around and give them a friendly answer, like, “Can’t today. Walk with me from the stop?”",
     "close": "You can keep a rule and still keep the friendship warm."
    },
    {
     "id": "stay",
     "kind": "strong",
     "act": "refuse",
     "label": "Call back with a grin, “Can’t, assigned seats. Save me a spot at the stop!”",
     "impact": "A cheerful no lets them know you still like them, while you do what Mr. Haddad asked. You are not scolding anyone or reporting them. Keeping a small rule when nobody checks is how people learn they can count on you.",
     "next": "At your stop, catch up with them on the sidewalk. If the seats feel unfair, you could ask Mr. Haddad when they might change.",
     "close": "Being trusted is built in small, unwatched moments."
    },
    {
     "id": "move",
     "kind": "risky",
     "act": "giveIn",
     "label": "Slip to the back row while Mr. Haddad is watching the road",
     "impact": "The back row is where your friends are, so this is easy to want. But Mr. Haddad set the seats so he can drive without distraction. If he notices, the whole bus might lose a privilege, and he may trust your row less after that.",
     "next": "Move back to your seat at the next stop. You could tell him, “Sorry I moved. I’m back where I belong.”",
     "close": "Small rules matter most to the person who made them."
    }
   ],
   "levels": {
    "upper": {
     "text": "After a noisy week, the bus driver, Mr. Haddad, gave everyone assigned seats. Yours is up front. In the back, Amara and Nils wave you over. “He only looks in the mirror at stops,” Nils says. Your seat feels far from the fun.",
     "ask": "The bus pulls away. What do you do?",
     "talk": "Which rules are easy to break when nobody is watching? How can keeping them honor God?",
     "choices": {
      "ignore": {
       "label": "Stay in your seat and pretend you didn’t see them",
       "impact": "Staying in your seat follows the rule. That is good. But ignoring them can feel unfriendly. They might think you are mad.",
       "next": "Turn and say, “Can’t today. Walk with me from the stop?”",
       "close": "You can keep a rule and stay friendly."
      },
      "stay": {
       "label": "Call back, “Can’t, assigned seats. Save me a spot at the stop!”",
       "impact": "A cheerful no shows you still like them. You do what Mr. Haddad asked, without bossing anyone. Keeping small rules helps people trust you.",
       "next": "At your stop, catch up with them. If the seats feel unfair, ask Mr. Haddad when they will change.",
       "close": "Trust is built in small moments."
      },
      "move": {
       "label": "Sneak to the back while Mr. Haddad watches the road",
       "impact": "Sitting with friends is fun, so this is tempting. But Mr. Haddad needs to focus on driving. If he notices, the whole bus might lose a treat.",
       "next": "Go back to your seat at the next stop. Say, “Sorry I moved, Mr. Haddad.”",
       "close": "Small rules matter to the people who made them."
      }
     }
    },
    "early": {
     "text": "Mr. Haddad drives the bus. He says, “Sit in your own seat today.” Amara and Nils wave from the back. “Sit with us!” they say. You want to.",
     "ask": "The bus starts to go. What do you do?",
     "talk": "What rules are hard for you to keep? How can God help you?",
     "choices": {
      "ignore": {
       "label": "Stay in your seat and look away",
       "impact": "You stay in your seat. That is good. But your friends think you are mad.",
       "next": "Wave and say, “I’ll see you at the stop.”",
       "close": "You can keep a rule and be friendly."
      },
      "stay": {
       "label": "Smile and say, “I can’t. See you soon!”",
       "impact": "You keep the rule. You are still kind to your friends. Mr. Haddad can drive safely.",
       "next": "Play with Amara and Nils after the bus stops.",
       "close": "Keeping small rules is a big help."
      },
      "move": {
       "label": "Sneak to the back to sit with them",
       "impact": "Sitting with friends is fun. But Mr. Haddad asked you not to. Now he has to worry.",
       "next": "Go back to your seat. Say, “Sorry, Mr. Haddad.”",
       "close": "Rules help the driver too."
      }
     }
    },
    "high": {
     "text": "After a rowdy week, Mr. Haddad, the bus driver, assigned seats, and yours is in the second row next to a freshman you barely know. In the back, Amara and Nils wave you over and make a show of clearing space. “He literally never looks back there,” Nils says. Ten minutes up front sounds bleak.",
     "ask": "The bus pulls out of the lot. What do you do?",
     "talk": "Which small rules do you bend because they feel pointless? How does respect for authority fit with following Jesus when nobody checks?",
     "choices": {
      "ignore": {
       "label": "Keep your seat and act like you didn’t notice them waving",
       "impact": "Staying put respects the rule, and that is a real choice. But pretending not to see them reads as a snub, and Amara and Nils may wonder what they did. You avoided the awkward moment and created a different one.",
       "next": "Turn around and answer: “Assigned seats, I’m stuck. Walk from the stop?” It takes five seconds and clears it up.",
       "close": "Keeping a rule doesn’t mean going cold on people."
      },
      "stay": {
       "label": "Shake your head with a grin and say, “Can’t risk it. Save me a spot at the stop”",
       "impact": "A good-natured no keeps the friendship warm while you do what Mr. Haddad asked. You are not lecturing anyone or reporting them. Being someone who keeps small rules without fuss is how people learn they can rely on you.",
       "next": "Say hi to the freshman next to you. Catch up with your friends at the stop, and if the seats seem unfair, ask Mr. Haddad about it.",
       "close": "Reliability is mostly built when nobody is watching."
      },
      "move": {
       "label": "Wait for a curve and slide into the back row",
       "impact": "Your friends are back there and your seat is dull, so it is an easy call to make. But Mr. Haddad assigned seats so he can drive without chaos behind him. If he notices, the whole route may lose a privilege, and he may trust your crowd a little less.",
       "next": "Move back at the next stop. A quick “Sorry, I moved. I’m back,” to Mr. Haddad usually goes a long way.",
       "close": "Small rules matter most to the person who has to enforce them."
      }
     }
    },
    "adult": {
     "title": "Sit with someone new",
     "place": "Church bus · retreat weekend",
     "text": "On the bus to the church retreat, Pastor Haddad asked everyone to sit with someone they don’t know well, so the weekend can mix people up. You are in the third row beside a quiet older man. In the back, your friends Amara and Nils wave you over and point at the open seat. “He’ll never notice,” Nils mouths. Two hours is a long ride.",
     "ask": "The bus is pulling onto the highway. What do you do?",
     "talk": "Which small requests from leaders do you find easy to quietly ignore? Where have you found God in a conversation you didn’t choose?",
     "choices": {
      "ignore": {
       "label": "Stay where you are and pretend you didn’t see your friends",
       "impact": "Staying honors what Pastor Haddad asked, which is a real choice. But pretending not to see your friends can come across as a snub, and they may wonder what is wrong. The ride gets quietly awkward in two directions at once.",
       "next": "Give them a smile and a shrug that says, “Assigned seats.” Then turn and actually get to know the man beside you.",
       "close": "You can honor a request without going cold on friends."
      },
      "stay": {
       "label": "Wave back with a grin, mouth “Later,” and introduce yourself to your seatmate",
       "impact": "A friendly signal keeps the friendship warm while you do what was asked. You are not judging anyone who moved. And the man beside you may turn out to be the best conversation of the weekend, which is the point of the request.",
       "next": "Ask him how long he has been at the church and what he hopes for this weekend. Catch up with your friends at the first stop.",
       "close": "Small obedience often opens unexpected doors."
      },
      "move": {
       "label": "Excuse yourself at a red light and slide into the back with them",
       "impact": "Two hours with friends sounds far better, and the request may feel like a suggestion. But Pastor Haddad asked for a reason, and the man beside you now rides alone. If others follow your lead, the plan for the weekend quietly falls apart.",
       "next": "At the first stop, go back to your seat. Tell the man, “Sorry I wandered off. Mind if I sit with you again?”",
       "close": "Small requests matter most to the person who made them."
      }
     }
    }
   }
  },
  {
   "id": "firm-singing",
   "title": "The high note in row three",
   "place": "Church · Sunday worship",
   "verse": {
    "ref": "Psalm 1:1",
    "usfm": "PSA.1.1"
   },
   "text": "Mrs. Abernathy, in the row ahead, sings every hymn loudly and a bit off-key. Wes starts copying her wobbly high notes under his breath. Ingrid snorts and hides her face in the hymnal. They both glance at you, grinning. A laugh is already tickling your throat.",
   "ask": "The song has two more verses. What do you do?",
   "alt": "In a church, a boy with twists and glasses smirks and covers his mouth while a girl with braids laughs beside him.",
   "talk": "When is it hardest for you not to laugh along? How do you think God feels about someone who sings with their whole heart?",
   "scene": {
    "bg": "church",
    "me": [
     "uneasy",
     "mouthCover"
    ],
    "them": [
     [
      "k11",
      "smirk",
      "mouthCover"
     ],
     [
      "k1",
      "laugh",
      "faceHide"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh along behind your hymnal and nudge Wes to keep going",
     "impact": "Holding in a laugh is really hard, especially with friends, so this is understandable. But a shared laugh can grow louder than you meant, and Mrs. Abernathy might turn and see. Being laughed at for the way you worship can hurt for a long time.",
     "next": "Stop now and sing the next verse yourself. If she noticed, say after church, “I’m sorry we were laughing. I like how much you love the songs.”",
     "close": "A laugh feels small to the one laughing, not always to the one laughed at."
    },
    {
     "id": "still",
     "kind": "mixed",
     "act": "silent",
     "label": "Bite your lip, stare straight ahead and say nothing",
     "impact": "Not joining in took real self-control. But silence beside a joke can look a lot like agreement, and Wes and Ingrid will probably keep going. Mrs. Abernathy is still in range of it, and nobody has given the joke a reason to stop.",
     "next": "Add one friendly whisper: “She really loves this song. Let’s sing it.” Then join in.",
     "close": "Not laughing is a start. Changing the moment is braver."
    },
    {
     "id": "sing",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Whisper, “She loves this one. Come on,” and start singing out yourself",
     "impact": "Your whisper is light and friendly, not a scolding, so it is easy for them to drop the joke without losing face. When you start singing, you give them something else to do. Wes and Ingrid may roll their eyes, then join you.",
     "next": "After church, say hello to Mrs. Abernathy and tell her one thing you liked about the songs. It turns the moment around for you too.",
     "close": "It is more joyful to sing along than to mock along."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mrs. Abernathy, in the row ahead, sings every song loudly and a little off-key. Wes copies her wobbly high notes. Ingrid snorts and hides behind her songbook. They both look at you, grinning. A laugh tickles your throat.",
     "ask": "The song is not over yet. What do you do?",
     "talk": "When is it hard for you not to laugh along? How do you think God feels when someone sings with all their heart?",
     "choices": {
      "laugh": {
       "label": "Laugh along behind your songbook and nudge Wes to keep going",
       "impact": "Holding in a laugh is really hard with friends. But laughs get louder than you mean. Mrs. Abernathy might turn and see, and that could hurt her.",
       "next": "Stop now and sing the next part. After church, tell her, “I like how much you love the songs.”",
       "close": "A small laugh can feel big to the one laughed at."
      },
      "still": {
       "label": "Bite your lip, look straight ahead and say nothing",
       "impact": "Not laughing took self-control. But staying quiet can look like you agree. Wes and Ingrid will probably keep going.",
       "next": "Add a friendly whisper: “She loves this song. Let’s sing.” Then sing with her.",
       "close": "Not laughing is a start. Helping it stop is braver."
      },
      "sing": {
       "label": "Whisper, “She loves this one. Come on,” and start singing",
       "impact": "Your whisper is kind, not bossy. That makes it easy for them to stop. When you sing, they have something else to do, and they may join you.",
       "next": "After church, say hello to Mrs. Abernathy. Tell her one thing you liked about the songs.",
       "close": "Singing along is better than laughing at someone."
      }
     }
    },
    "early": {
     "text": "At church, Mrs. Abernathy sings very loud. Her voice wobbles. Wes copies her. Ingrid giggles. They look at you to laugh too.",
     "ask": "What do you do?",
     "talk": "Is it hard not to laugh with friends? How does God like it when we sing?",
     "choices": {
      "laugh": {
       "label": "Giggle with Wes and Ingrid",
       "impact": "It is hard not to laugh. But Mrs. Abernathy might see. Her feelings could get hurt.",
       "next": "Stop and sing the song with her.",
       "close": "Laughing at someone can hurt."
      },
      "still": {
       "label": "Stay quiet and look away",
       "impact": "You did not laugh. That is good. But Wes and Ingrid keep going.",
       "next": "Whisper, “Let’s sing too.” Then sing.",
       "close": "You can help the laughing stop."
      },
      "sing": {
       "label": "Whisper, “Let’s sing,” and start singing",
       "impact": "You are kind, not bossy. Now your friends have something to do. They might sing too.",
       "next": "Say hi to Mrs. Abernathy after church.",
       "close": "God loves to hear us sing."
      }
     }
    },
    "high": {
     "text": "Mrs. Abernathy, a few rows ahead, sings every hymn at full volume, eyes closed, reaching for high notes that don’t quite arrive. Wes starts a whispered impression of her vibrato, and Ingrid is shaking with silent laughter. They both look at you, waiting. You can feel the laugh coming.",
     "ask": "There are two more verses. What do you do?",
     "talk": "When do you find it hardest not to laugh along with your group? How do you think God sees people who worship without caring how they sound?",
     "choices": {
      "laugh": {
       "label": "Crack up behind your hymnal and egg Wes on",
       "impact": "Holding in laughter next to your friends is nearly impossible, so this is understandable. But shared laughter tends to get louder than anyone plans, and if Mrs. Abernathy turns around, she learns that people mock how she worships. That kind of thing can stay with someone.",
       "next": "Stop now and sing the next verse yourself. If she noticed, find her afterward: “Sorry about us. Honestly, I love how much you mean it.”",
       "close": "A laugh feels small to the one laughing, not to the one laughed at."
      },
      "still": {
       "label": "Keep a straight face, eyes forward, and don’t react",
       "impact": "Not joining took real restraint. But silence next to a joke can read as quiet approval, and without a reaction either way, Wes and Ingrid will likely keep going. Mrs. Abernathy is still a few feet from being on the receiving end.",
       "next": "Add one light line: “She means every word. Let’s just sing it.” It gives them an easy exit.",
       "close": "Not laughing is a start. Changing the moment is braver."
      },
      "sing": {
       "label": "Murmur, “She’s all in. Respect,” then start singing yourself",
       "impact": "A light, admiring comment flips the frame without scolding anyone, so they can drop it without losing face. When you start singing, you hand them something else to do. They may roll their eyes, then come along.",
       "next": "After the service, say hello to Mrs. Abernathy and mention a song you liked. It changes how you see her too.",
       "close": "There is more joy in singing along than in mocking along."
      }
     }
    },
    "adult": {
     "title": "The impression at rehearsal",
     "place": "Choir room · Thursday rehearsal",
     "text": "Mrs. Abernathy has sung in the church choir for forty years, and her voice now wavers on every high note. During the break, Wes does a quiet but very accurate impression of her solo, and Ingrid has to cover her mouth to keep from laughing. They both turn to you. It is genuinely funny, and you feel it.",
     "ask": "Mrs. Abernathy is just across the room. What do you do?",
     "talk": "What do the jokes in your circle say about the people they are about? How do you think God sees people who serve faithfully long after their best years?",
     "choices": {
      "laugh": {
       "label": "Laugh along and add, “Do the part where she holds it”",
       "impact": "It is funny, and laughing with friends is one of the ways people bond. But this kind of laughter tends to grow, and if Mrs. Abernathy overhears, she learns how her fellow choir members see her after forty years of faithful service. That can stay with someone.",
       "next": "Change direction now. If she may have noticed, go to her later: “I’m sorry about the joking. Your faithfulness here means a lot.”",
       "close": "A laugh feels small to the one laughing, not to the one laughed at."
      },
      "still": {
       "label": "Give a tight smile, say nothing and look at your music",
       "impact": "Not joining took real restraint. But a tight smile can easily read as agreement, and without any pushback the impression will probably continue. Mrs. Abernathy is still a few steps away from overhearing it.",
       "next": "Add one gracious line: “She’s been here longer than any of us. I hope I’m still singing at her age.”",
       "close": "Not laughing is a start. Changing the moment is braver."
      },
      "sing": {
       "label": "Say warmly, “Forty years in this choir. I hope that’s me someday,” and change the subject",
       "impact": "A warm, admiring comment shifts the mood without scolding anyone, so they can drop it without embarrassment. You also remind everyone, yourself included, what her wavering voice actually represents. Most people quietly appreciate the reset.",
       "next": "Before rehearsal ends, go thank Mrs. Abernathy for something specific she brings to the choir.",
       "close": "There is more joy in honoring than in mocking."
      }
     }
    }
   }
  },
  {
   "id": "firm-nickname",
   "title": "Morning, Officer",
   "place": "Cafeteria · the next day at lunch",
   "verse": {
    "ref": "2 Timothy 1:7",
    "usfm": "2TI.1.7"
   },
   "text": "Yesterday you went home instead of joining the doorbell-ditch game on Maple Street. Today, as you sit down at lunch, Kofi salutes. “Morning, Officer.” The table cracks up, and Zara adds, “Careful, Officer’s watching.” Your ears burn.",
   "ask": "Everyone is waiting to see what you do. What do you do?",
   "alt": "In a cafeteria at a table, a boy with a bob grins and points while a girl in a hijab laughs.",
   "talk": "Have you ever been teased for doing what you thought was right? Where did your courage come from, and how might God give you more?",
   "scene": {
    "bg": "cafe",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k3",
      "cheeky",
      "point"
     ],
     [
      "k6",
      "laugh",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "laugh",
     "kind": "strong",
     "act": "joke",
     "label": "Laugh and say, “Officer reporting for lunch duty. Pass the chips?”",
     "impact": "Laughing along with them, not at yourself, takes the sting out of the nickname without taking back your choice. You don’t have to defend yesterday or prove anything. Teasing usually fades fast when it gets no rise.",
     "next": "If the nickname keeps coming for days, tell Kofi privately, “I’m fine with jokes, but I’m done with that one.”",
     "close": "You can take a joke and still keep your choice."
    },
    {
     "id": "promise",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say, “I’ll come next time, okay? I just had to get home”",
     "impact": "Wanting the teasing to stop right now makes complete sense. But you have just signed up for the thing you didn’t want to do, and dropped the real reason you said no. Next time, the pressure starts from a promise.",
     "next": "Take it back gently later: “Actually, doorbell ditch isn’t my thing. But I’m in for the park on Saturday.”",
     "close": "You don’t have to win friends back by giving yourself away."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Pick up your tray without a word and go sit somewhere else",
     "impact": "Walking away from teasing can be healthy, and you didn’t say anything you would regret. But leaving might tell them the nickname worked, and it costs you your lunch table over a joke that could be over by tomorrow.",
     "next": "Sit with them again tomorrow. If Kofi says it, smile and say, “Still Officer. Still hungry.”",
     "close": "Walking away is okay. Coming back is okay too."
    }
   ],
   "levels": {
    "upper": {
     "text": "Yesterday you went home instead of playing doorbell ditch with friends. Today at lunch, Kofi salutes you. “Morning, Officer.” The whole table laughs. Zara adds, “Careful, Officer’s watching.” Your ears get hot.",
     "ask": "Everyone is looking at you. What do you do?",
     "talk": "Have you been teased for doing what you thought was right? How can God help you be brave?",
     "choices": {
      "laugh": {
       "label": "Laugh and say, “Officer reporting for lunch. Pass the chips?”",
       "impact": "Laughing along takes the sting out of the name. You don’t have to argue or change your choice. Teasing often stops fast when it gets no big reaction.",
       "next": "If the name keeps going for days, tell Kofi alone, “I’m okay with jokes, but not that one.”",
       "close": "You can take a joke and keep your choice."
      },
      "promise": {
       "label": "Say, “I’ll come next time, okay? I just had to go home”",
       "impact": "Wanting the teasing to stop makes sense. But now you promised to do the thing you didn’t want to do. Next time will be even harder.",
       "next": "Later, say, “Actually, doorbell ditch isn’t for me. But I’m in for the park on Saturday.”",
       "close": "You don’t have to give yourself away to keep friends."
      },
      "leave": {
       "label": "Pick up your tray and go sit somewhere else",
       "impact": "Walking away from teasing can be okay. You didn’t say anything mean. But now you lost your lunch table over a joke that might end tomorrow.",
       "next": "Sit with them again tomorrow. If Kofi says it, smile and say, “Still hungry.”",
       "close": "Walking away is okay. Coming back is okay too."
      }
     }
    },
    "early": {
     "title": "Rule kid",
     "place": "Lunch table · the next day",
     "text": "Yesterday the teacher said, “Stay out of the mud.” Your friends jumped in anyway. You did not. Today Kofi says, “Hi, Rule Kid!” Zara laughs. Your face feels hot.",
     "ask": "What do you do?",
     "talk": "Has anyone teased you for doing the right thing? What helped?",
     "choices": {
      "laugh": {
       "label": "Smile and say, “Hi! Can I sit here?”",
       "impact": "You smile, so the joke gets small. You still made a good choice. Now you can eat with friends.",
       "next": "If it keeps up, say, “Please stop calling me that.”",
       "close": "God helps you be brave and kind."
      },
      "promise": {
       "label": "Say, “I’ll jump in the mud next time”",
       "impact": "You want the teasing to stop. But now you said yes to something you don’t want. That feels bad inside.",
       "next": "Tell them, “I don’t like mud. Let’s play tag!”",
       "close": "You can say no and stay friends."
      },
      "leave": {
       "label": "Walk away and sit alone",
       "impact": "Walking away is okay. But now you eat alone. The joke might be over tomorrow.",
       "next": "Sit with them again tomorrow. Smile and say hi.",
       "close": "You can always try again."
      }
     }
    },
    "high": {
     "text": "Friday night you passed on helping your friends hide the junior class’s homecoming float decorations as a prank. By Monday lunch, it has become a bit. Kofi salutes as you sit down. “Morning, Officer.” The table laughs, and Zara adds, “Watch it, Officer’s taking names.” Your ears burn.",
     "ask": "The whole table is watching. What do you do?",
     "talk": "When have you been teased for a choice you made on purpose? Where does that kind of courage come from for you, and where does God fit in?",
     "choices": {
      "laugh": {
       "label": "Grin and say, “Officer on lunch break. Somebody pass the fries”",
       "impact": "Owning the joke drains most of its power, and you don’t have to defend Friday or take it back. Teasing that gets no rise usually runs out of steam within days. You stay at the table as yourself, which is the whole point.",
       "next": "If it drags on past the point of funny, tell Kofi one-on-one, “I can take a joke, but I’m done with that one.”",
       "close": "You can take a joke without taking back your choice."
      },
      "promise": {
       "label": "Say, “Relax, I’m in next time. I just had somewhere to be”",
       "impact": "Wanting the joke to end fast is completely understandable. But you have just traded your actual reason for an excuse and committed to the very thing you passed on. Next time, the pressure starts with your own promise.",
       "next": "Walk it back later: “Honestly, pranks like that aren’t my thing. Count me in for the game Saturday, though.”",
       "close": "You don’t have to buy back belonging with your convictions."
      },
      "leave": {
       "label": "Pick up your tray without a word and find another table",
       "impact": "Stepping away from teasing is sometimes wise, and you didn’t escalate it. But leaving can signal that the nickname landed, and you lose your lunch table over a joke that might have been forgotten by Wednesday.",
       "next": "Sit with them again tomorrow. If it comes up, shrug and say, “Still Officer. Still eating.”",
       "close": "Walking away is fine. Walking back is fine too."
      }
     }
    },
    "adult": {
     "title": "Morning, HR",
     "place": "Break room · Monday lunch",
     "text": "On Friday, a few coworkers left two hours early and logged a full day, and you stayed until five. By Monday it has become a running joke. As you sit down with your lunch, Kofi gives a little salute. “Afternoon, HR.” The table laughs, and Zara adds, “Careful, HR is taking notes.” It is mostly friendly, but your face goes warm.",
     "ask": "Everyone is waiting to see how you take it. What do you do?",
     "talk": "When has a choice you made on principle become a joke among people you like? How has God helped you hold steady without growing distant?",
     "choices": {
      "laugh": {
       "label": "Laugh and say, “HR is off the clock. Who brought the good snacks?”",
       "impact": "Taking the joke in good humor drains most of its power, and you neither defend Friday nor take it back. Workplace teasing that gets no rise usually fades within days. You stay part of the group without bending on what you did.",
       "next": "If it keeps coming, tell Kofi privately, “I’m fine with jokes, but that one’s getting old. I wasn’t judging anyone.”",
       "close": "You can take a joke without taking back your choice."
      },
      "promise": {
       "label": "Say, “I had a deadline. Next Friday I’m out the door with you”",
       "impact": "Wanting to belong at work is entirely human, and the joke stings. But you have swapped your real reason for an excuse and promised to do the thing you chose not to do. Next Friday, the pressure starts with your own words.",
       "next": "Walk it back calmly later: “Truthfully, I just wasn’t comfortable logging hours I didn’t work. No judgment. Coffee Friday morning instead?”",
       "close": "You don’t have to buy back belonging with your integrity."
      },
      "leave": {
       "label": "Smile thinly, pick up your lunch and eat at your desk",
       "impact": "Stepping away from teasing can be wise, and you didn’t escalate anything. But retreating can signal that the label landed, and it slowly cuts you off from people you work with every day over a joke that may soon pass.",
       "next": "Join them again tomorrow. If it comes up, say lightly, “Still HR. Still hungry.”",
       "close": "Stepping away is fine. Coming back is fine too."
      }
     }
    }
   }
  },
  {
   "id": "firm-cousins",
   "title": "Lights out at Grandma’s",
   "place": "Grandma’s den · sleepover night",
   "verse": {
    "ref": "Matthew 5:16",
    "usfm": "MAT.5.16"
   },
   "text": "Grandma said lights out and no TV, because she sleeps lightly. Now your cousin Malik has the remote. “One show, super quiet,” he whispers. Your little cousins, Pearl and Tomasz, sit up and look straight at you, the oldest. Your stomach knots.",
   "ask": "Malik’s thumb is on the power button. What do you do?",
   "alt": "In a dark bedroom at night, a boy with a short fade grins and holds out a remote while you hug your arms.",
   "talk": "Who watches what you do, even when you don’t notice? How can your choices help others see God’s goodness?",
   "adult": "grandma",
   "scene": {
    "bg": "room",
    "me": [
     "uneasy",
     "hug"
    ],
    "them": [
     [
      "k5",
      "cheeky",
      "hold",
      "controller"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "watch",
     "kind": "risky",
     "act": "giveIn",
     "label": "Whisper, “Okay, but really quiet,” and settle in to watch",
     "impact": "A show with your cousins sounds fun, and “quiet” makes it feel almost fine. But TV is rarely as quiet as people plan, and Grandma asked for a reason. The little ones follow your lead, and they learn the rule only mattered while she was awake.",
     "next": "Turn it off at the next break and say, “Let’s stop. Grandma asked us.” In the morning, be honest with her if she asks.",
     "close": "Younger eyes learn the most from what you do when it’s easy to bend."
    },
    {
     "id": "pretend",
     "kind": "mixed",
     "act": "hide",
     "label": "Roll over, pull up your blanket and pretend you’re already asleep",
     "impact": "Not joining in is a real choice, and it avoids an argument. But Malik may take your silence as a yes, and Pearl and Tomasz still don’t know what to do. If Grandma wakes up, you are all in the same room with the same TV on.",
     "next": "Sit up and add one sentence: “I’m not watching. Grandma said no.” Then lie back down.",
     "close": "Quiet is good. A quiet word is even better."
    },
    {
     "id": "stories",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Grandma said no TV. Want to do flashlight stories instead?”",
     "impact": "Pointing to Grandma’s rule keeps it from being about you being bossy. Offering something fun instead gives Malik a way to say yes without losing face. Pearl and Tomasz get a good memory, and Grandma gets her sleep.",
     "next": "Start the first story yourself and keep it short and silly. Let Malik tell the next one so it is his idea too.",
     "close": "A good example can still be a lot of fun."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma said lights out and no TV, because she wakes up easily. Now your cousin Malik holds the remote. “One show, super quiet,” he whispers. Your little cousins Pearl and Tomasz sit up and look right at you. Your tummy feels tight.",
     "ask": "Malik is about to press the button. What do you do?",
     "talk": "Who watches what you do, even when you don’t notice? How can you shine God’s light for them?",
     "choices": {
      "watch": {
       "label": "Whisper, “Okay, but really quiet,” and watch",
       "impact": "A show with cousins sounds fun. But TV is hard to keep quiet, and Grandma asked for a reason. The little ones copy you, so they learn rules only count when Grandma is awake.",
       "next": "Turn it off soon and say, “Let’s stop. Grandma asked us.” Be honest if she asks in the morning.",
       "close": "Little cousins learn a lot from what you do."
      },
      "pretend": {
       "label": "Pull up your blanket and pretend to be asleep",
       "impact": "Not joining in is a real choice. But Malik may think you don’t mind. Pearl and Tomasz still don’t know what to do.",
       "next": "Sit up and say one thing: “I’m not watching. Grandma said no.” Then lie back down.",
       "close": "Quiet is good. A quiet word is even better."
      },
      "stories": {
       "label": "Say, “Grandma said no TV. Want to do flashlight stories?”",
       "impact": "Talking about Grandma’s rule keeps you from sounding bossy. A fun idea gives Malik an easy way to say yes. Everyone has fun, and Grandma sleeps.",
       "next": "Start a short, silly story. Then let Malik tell the next one.",
       "close": "A good example can be a lot of fun."
      }
     }
    },
    "early": {
     "text": "You are sleeping over at Grandma’s. She said, “No TV now.” Your cousin Malik grabs the remote. “Just one show,” he says. Your little cousins look at you.",
     "ask": "What do you do?",
     "talk": "Who copies what you do? How can you be a good helper?",
     "choices": {
      "watch": {
       "label": "Say, “Okay,” and watch TV",
       "impact": "TV sounds fun. But Grandma said no. The little ones copy you.",
       "next": "Turn it off. Say, “Grandma said no TV.”",
       "close": "Little ones watch what you do."
      },
      "pretend": {
       "label": "Hide under your blanket",
       "impact": "You do not watch. That is good. But the little ones don’t know what to do.",
       "next": "Peek out and say, “Grandma said no.”",
       "close": "You can say one kind word."
      },
      "stories": {
       "label": "Say, “No TV. Let’s tell stories!”",
       "impact": "You keep Grandma’s rule. You have a fun idea too. Everyone gets to play.",
       "next": "Tell a short, silly story. Let Malik tell one too.",
       "close": "God helps you shine for others."
      }
     }
    },
    "high": {
     "text": "You are spending the weekend at Grandma’s with your cousins, and she went to bed asking for no TV after eleven. At midnight, your cousin Malik grabs the remote. “One movie, volume on four.” Pearl and Tomasz, eight and nine, are wide awake and watching you, because you are the oldest.",
     "ask": "Malik is scrolling for a movie. What do you do?",
     "talk": "Who is quietly learning from how you handle small rules? How might God use your example in someone else’s life?",
     "choices": {
      "watch": {
       "label": "Say, “Fine, but keep it low,” and get comfortable",
       "impact": "A late movie with cousins is the kind of thing that makes a weekend, and volume four sounds harmless. But it rarely stays that low, and Grandma asked for a reason. The younger two take their cue from you, and they learn that rules last only until the adults are asleep.",
       "next": "Call it after a few minutes: “Okay, let’s actually stop. She asked.” If Grandma asks tomorrow, tell her straight.",
       "close": "Younger eyes learn most from what you do when bending is easy."
      },
      "pretend": {
       "label": "Turn toward the wall, earbuds in, and stay out of it",
       "impact": "Opting out is a real choice, and it avoids a standoff with Malik. But he will read silence as a green light, and the younger two are left to guess. If Grandma comes down the hall, you are all in the same room with the same screen glowing.",
       "next": "Take your earbuds out long enough to say, “I’m out. She asked for no TV.” Then leave it there.",
       "close": "Staying out is good. Saying so is even better."
      },
      "stories": {
       "label": "Say, “She asked for no TV. Card game by flashlight instead?”",
       "impact": "Pointing to Grandma’s request keeps this from being about you acting like the boss. Offering a real alternative gives Malik a way to say yes without backing down. The younger two get a good memory, and Grandma sleeps.",
       "next": "Deal the first hand and let Malik pick the next game so it is his idea too.",
       "close": "A good example doesn’t have to be a boring one."
      }
     }
    },
    "adult": {
     "title": "Quiet hours at Grandma’s",
     "place": "Grandma’s den · holiday visit",
     "text": "The whole family is at Grandma’s for the holidays. She asked for quiet after ten, since she is up at five and sleeps lightly. Your niece Pearl and nephew Tomasz are on air mattresses in the den with you and your cousin Malik, who grabs the remote at eleven. “The game’s in overtime. Sound low.” The kids sit up, watching what you will do.",
     "ask": "Malik is already finding the channel. What do you do?",
     "talk": "Who in your family is quietly learning from the way you handle small rules? Where have you seen God use an ordinary example to shape someone?",
     "choices": {
      "watch": {
       "label": "Say, “Fine, but keep it really low,” and pull up a chair",
       "impact": "Overtime with your cousin is a real pleasure, and low volume seems harmless. But game noise rarely stays low, and Grandma asked in her own home for a reason. The kids notice that the adults bent the rule as soon as she was asleep, and they file that away.",
       "next": "Turn it off at the next break: “Let’s check the score in the morning. She asked.” If Grandma mentions it, be straight with her.",
       "close": "Children learn most from what adults do when it is easy to bend."
      },
      "pretend": {
       "label": "Roll over on the couch and stay out of it",
       "impact": "Not joining is a real choice, and it avoids a standoff with Malik. But silence reads as consent, and the kids are left unsure what the rule actually is. If Grandma comes down the hall, you are in the same room with the same screen on.",
       "next": "Sit up and say kindly, “I’m out. Grandma asked for quiet.” Then let it rest.",
       "close": "Staying out is good. Saying so is better."
      },
      "stories": {
       "label": "Say, “Grandma asked for quiet. Check the score on your phone, and I’ll read the kids a story?”",
       "impact": "Pointing to Grandma’s request keeps you from sounding like the household police. A practical alternative lets Malik follow the game without backing down. The kids get a story, and Grandma gets her sleep.",
       "next": "Pick a short book and let the kids choose the next one. Tomorrow, tell Grandma the house stayed quiet for her.",
       "close": "A good example can be warm and fun."
      }
     }
    }
   }
  },
  {
   "id": "firm-shortcut",
   "title": "Through Mr. Pak’s garden",
   "place": "Side street · after practice",
   "verse": {
    "ref": "Matthew 7:13–14",
    "usfm": "MAT.7.13-14"
   },
   "text": "You and Rafael are running late after practice. The fastest way home is through Mr. Pak’s backyard, past his sign that says “Please stay out of the garden.” Rafael already has his hand on the gate. “He’s at work,” he says. Your tired legs agree with him.",
   "ask": "Rafael is lifting the latch. What do you do?",
   "alt": "Outside by a brick wall, a curly-haired boy grins and reaches for a gate while you stand thinking.",
   "talk": "When is a shortcut most tempting for you? Jesus talked about a narrow way. When has the longer way turned out better?",
   "scene": {
    "bg": "brick",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k9",
      "cheeky",
      "reach"
     ]
    ]
   },
   "choices": [
    {
     "id": "through",
     "kind": "risky",
     "act": "giveIn",
     "label": "Follow Rafael through the yard and step carefully around the plants",
     "impact": "You are tired, and being careful feels like it makes it okay. But Mr. Pak asked people to stay out, and it is his garden, not a path. Two people in a hurry can easily crush something he worked hard on, and he may never know who did it.",
     "next": "Next time, decide at the corner, before the gate. If something got stepped on, knock and tell Mr. Pak, “We cut through. I’m sorry.”",
     "close": "The quick way is not always the kind way."
    },
    {
     "id": "around",
     "kind": "strong",
     "act": "walk",
     "label": "Say, “Not through his garden. Race you the long way?” and start running",
     "impact": "Turning it into a race makes the long way fun instead of a lecture. You respect Mr. Pak’s request without making Rafael feel like he did something awful. He may grumble, but most friends will follow someone who is already running.",
     "next": "Keep it light the whole way. If Rafael does go through, don’t make a big deal of it. Just meet him at the corner.",
     "close": "The long way can still be the good way."
    },
    {
     "id": "alone",
     "kind": "mixed",
     "act": "silent",
     "label": "Go around by yourself without a word and let Rafael take the yard",
     "impact": "You kept Mr. Pak’s request, and that matters. But leaving without a word gives Rafael no reason to change his mind. A walk home that could have been fun together becomes two separate trips.",
     "next": "Next time, give him a reason to come with you: “Race you the long way?” A friendly invite works better than silence.",
     "close": "Doing right alone is good. Inviting a friend along is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Rafael are late getting home from practice. The fastest way is through Mr. Pak’s backyard. His sign says, “Please stay out of the garden.” Rafael opens the gate. “He’s at work. It’s way faster,” he says. Your legs are tired.",
     "ask": "Rafael is going in. What do you do?",
     "talk": "When is a shortcut tempting for you? Jesus talked about a harder, better road. When did the long way help?",
     "choices": {
      "through": {
       "label": "Follow Rafael through the yard and step around the plants",
       "impact": "You are tired, and being careful feels okay. But Mr. Pak asked people to stay out. In a hurry, it is easy to crush a plant he worked hard on.",
       "next": "Next time, decide before the gate. If something got stepped on, tell Mr. Pak, “We cut through. I’m sorry.”",
       "close": "The quick way is not always the kind way."
      },
      "around": {
       "label": "Say, “Not through his garden. Race you the long way?” and run",
       "impact": "A race makes the long way fun. You respect Mr. Pak without making Rafael feel bad. Most friends will follow someone who is already running.",
       "next": "Keep it fun. If Rafael goes through anyway, don’t make a big deal. Meet him at the corner.",
       "close": "The long way can still be the good way."
      },
      "alone": {
       "label": "Go around by yourself without saying anything",
       "impact": "You kept Mr. Pak’s rule. That matters. But Rafael has no reason to change, and you walk home alone.",
       "next": "Next time, invite him: “Race you the long way?” A friendly invite works better than silence.",
       "close": "Doing right with a friend is even better."
      }
     }
    },
    "early": {
     "title": "Through the flowers",
     "place": "Playground edge · after school",
     "text": "Rafael wants to get to the slide fast. He says, “Let’s run through the flowers!” A sign says, “Please stay off.” The long way is around.",
     "ask": "Rafael starts to go. What do you do?",
     "talk": "When do you want to take a shortcut? How can God help you wait?",
     "choices": {
      "through": {
       "label": "Run through the flowers with Rafael",
       "impact": "You get to the slide fast. But the flowers get stepped on. Someone worked hard on them.",
       "next": "Go the long way next time. Tell a grown-up if flowers broke.",
       "close": "Fast is not always kind."
      },
      "around": {
       "label": "Say, “Race you the long way!” and run",
       "impact": "Now the long way is a fun race. The flowers stay safe. Rafael might race you too.",
       "next": "Have fun racing. Meet Rafael at the slide.",
       "close": "The long way can be fun."
      },
      "alone": {
       "label": "Go the long way and say nothing",
       "impact": "You kept the flowers safe. That is good. But Rafael goes alone and doesn’t know why.",
       "next": "Next time, say, “Come with me the long way!”",
       "close": "Ask a friend to come along."
      }
     }
    },
    "high": {
     "title": "Over the new grass",
     "place": "School grounds · after practice",
     "text": "You and Rafael are late to meet your ride after practice. The fastest route crosses the newly seeded side field, roped off with a sign: “New grass, please keep off.” Rafael is already ducking under the rope. “Nobody’s around. Saves us five minutes,” he says. Your ride just texted, “Where are you?”",
     "ask": "Rafael is halfway under the rope. What do you do?",
     "talk": "Where are shortcuts most tempting for you right now? Jesus described a narrow road. When has the slower way turned out better?",
     "choices": {
      "through": {
       "label": "Duck under after him and stay on the edges where the seed is thinner",
       "impact": "You are late, and staying on the edges feels like a reasonable compromise. But the crew roped it off because new grass is fragile, and footprints in soft soil stay for weeks. It is a small thing, which is exactly why it is easy to stop noticing.",
       "next": "Next time, make the call before you reach the rope. If you left tracks, a quick word to the grounds office is a decent way to own it.",
       "close": "The quick way is not always the right way."
      },
      "around": {
       "label": "Say, “Not worth it. Race you around the fence?” and take off",
       "impact": "Making the long way a race keeps it light instead of preachy. You respect the crew’s work without making Rafael feel like a criminal. He might groan, but people tend to follow whoever is already moving.",
       "next": "Text your ride, “Two minutes, coming the long way.” If Rafael crosses anyway, let it go and meet him at the car.",
       "close": "The long way can still be the good way."
      },
      "alone": {
       "label": "Walk around the fence alone without saying anything",
       "impact": "You respected the sign, and that matters. But leaving silently gives Rafael nothing to weigh, and it quietly turns a shared walk into two separate choices. You did right without inviting anyone along.",
       "next": "Next time, offer a reason to come with you: “Race you around?” An invitation usually does more than silence.",
       "close": "Doing right alone is good. Inviting someone along is better."
      }
     }
    },
    "adult": {
     "title": "Across the new lawn",
     "place": "Neighborhood sidewalk · evening",
     "text": "You and your friend Rafael are running late for small group. You parked down the block, and the quickest way to the house cuts across Mr. Pak’s freshly seeded lawn, past a small sign asking people to use the sidewalk. Rafael steps onto the grass. “He’ll never know, and we’re already late,” he says. Walking in late makes you squirm.",
     "ask": "Rafael is two steps onto the lawn. What do you do?",
     "talk": "Where do small shortcuts tempt you in daily life? Jesus spoke of a narrow way. When has the slower, more considerate way mattered?",
     "choices": {
      "through": {
       "label": "Follow him across, stepping lightly near the edge",
       "impact": "Being late is uncomfortable, and stepping lightly feels like enough. But Mr. Pak asked people to stay off for a reason, and new grass shows every footprint. It is a small thing, and small disregard has a way of becoming a habit.",
       "next": "Next time, decide at the corner. If you left tracks, a quick note or word to Mr. Pak is a gracious way to own it.",
       "close": "The quick way is not always the considerate way."
      },
      "around": {
       "label": "Say with a laugh, “I’ll take the sidewalk. Bet I beat you anyway,” and walk briskly",
       "impact": "A light challenge keeps it from becoming a lecture. You honor Mr. Pak’s request without making Rafael feel judged. Adults are often just as quick as kids to follow someone who is already moving, and the extra minute rarely matters.",
       "next": "Keep it friendly. If Rafael crosses anyway, let it go and walk in together at the door.",
       "close": "The long way can still be the good way."
      },
      "alone": {
       "label": "Take the sidewalk alone and say nothing",
       "impact": "You respected the sign, and that matters. But silence gives Rafael nothing to consider, and a shared walk becomes two separate choices. You did the right thing without inviting anyone into it.",
       "next": "Next time, offer an easy invitation: “Walk with me the long way?” It usually works better than silence.",
       "close": "Doing right alone is good. Inviting someone along is better."
      }
     }
    }
   }
  },
  {
   "id": "firm-picnic",
   "title": "Leave it for the park crew",
   "place": "Park picnic table · Saturday afternoon",
   "verse": {
    "ref": "Colossians 3:17",
    "usfm": "COL.3.17"
   },
   "text": "You, Priya and Bao just finished a picnic at the park, and the table is covered in cups and plates. Priya grabs her ball. “Leave it. The park people clean up,” she says. Bao is already jogging toward the field. A breeze starts pushing napkins onto the grass.",
   "ask": "Your friends are calling you to come play. What do you do?",
   "alt": "At a park, a girl with long dark hair waves you toward the field while a boy with spiky hair holds a ball and laughs.",
   "talk": "Who cleans up after you without you noticing? What small job could you do this week as if you were doing it for Jesus?",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k10",
      "happy",
      "wave"
     ],
     [
      "k2",
      "laugh",
      "hold",
      "ball"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "together",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Hand Bao a bag and say, “Two minutes. If we all grab some, it’s fast”",
     "impact": "Asking for a little help turns cleanup into a quick team job, not a chore you get stuck with. You aren’t calling anyone messy, just making it easy to join. Most friends will help when someone hands them a bag and a time limit.",
     "next": "Start with the stuff blowing away, then race them to the trash can. Head to the field together when the table is clear.",
     "close": "Small jobs done well are a way of thanking God for the day."
    },
    {
     "id": "solo",
     "kind": "mixed",
     "act": "help",
     "to": "solo",
     "label": "Say, “Fine, go,” and clean the whole table yourself while they play",
     "impact": "Cleaning up is a kind choice, and the park stays nicer for the next family. But doing it all alone can leave you feeling grumpy and left out, and your friends never get the chance to help.",
     "next": "Next time, ask before they run off: “Help me for two minutes, then we’ll all play.”",
     "close": "Doing right is good. Inviting others to do it with you is even better."
    },
    {
     "id": "leave",
     "kind": "risky",
     "act": "walk",
     "label": "Leave the mess and jog after them to the field",
     "impact": "The game is waiting, and Priya might be right that someone cleans the park. But a breeze can scatter that mess across the grass before anyone comes, and a worker or the next family ends up picking up after you.",
     "next": "Head back before you leave the park and clear the table. You could say, “Hey, let’s grab our trash before we go.”",
     "close": "Someone always cleans up. It can be you."
    }
   ],
   "levels": {
    "upper": {
     "text": "You, Priya and Bao just had a picnic at the park. The table is covered in cups, plates and chips. Priya grabs her ball. “Leave it. The park people clean up,” she says. Bao runs to the field. Napkins start blowing onto the grass.",
     "ask": "Your friends are calling you to play. What do you do?",
     "talk": "Who cleans up after you without you noticing? What small job could you do this week for Jesus?",
     "choices": {
      "together": {
       "label": "Hand Bao a bag and say, “Two minutes. If we all help, it’s fast”",
       "impact": "Asking for help makes cleanup a quick team job. You aren’t calling anyone messy. Most friends will help when you hand them a bag.",
       "next": "Grab the blowing napkins first. Then race to the trash can and go play together.",
       "close": "Small jobs done well can be a thank-you to God."
      },
      "solo": {
       "label": "Say, “Fine, go,” and clean it all up yourself",
       "impact": "Cleaning up is kind, and the park stays nice. But doing it all alone can make you feel grumpy. Your friends never get a chance to help.",
       "next": "Next time, ask first: “Help me for two minutes, then we’ll all play.”",
       "close": "Doing right with friends is even better."
      },
      "leave": {
       "label": "Leave the mess and run after them",
       "impact": "The game is waiting, so this is tempting. But the wind can spread the mess everywhere. Then someone else has to pick up after you.",
       "next": "Go back before you leave and clean the table. Say, “Let’s grab our trash before we go.”",
       "close": "Someone always cleans up. It can be you."
      }
     }
    },
    "early": {
     "text": "You ate a picnic at the park with Priya and Bao. Cups and plates are all over the table. Priya says, “Leave it. Let’s play ball!” The wind blows a napkin away.",
     "ask": "What do you do?",
     "talk": "Who cleans up after you? How can you help clean up?",
     "choices": {
      "together": {
       "label": "Give Bao a bag. Say, “Help me fast!”",
       "impact": "You all clean up together. It goes fast. Then you all get to play.",
       "next": "Pick up the napkins first. Then go play ball.",
       "close": "God sees the small jobs you do."
      },
      "solo": {
       "label": "Clean it all up by yourself",
       "impact": "You are kind to the park. But you feel grumpy. Your friends did not help.",
       "next": "Next time, say, “Help me first, then we play.”",
       "close": "Friends can help each other."
      },
      "leave": {
       "label": "Leave the mess and go play",
       "impact": "Playing is fun. But the wind blows the trash away. Someone else has to pick it up.",
       "next": "Go back and pick up your trash.",
       "close": "You can be the one who helps."
      }
     }
    },
    "high": {
     "text": "The end-of-season team picnic at the park pavilion is winding down, and the tables are a wreck of plates, cups and melted ice. Priya is already heading to the field with a frisbee. “Leave it, the park staff handles this,” she says, and Bao follows her. The wind starts carrying napkins across the grass.",
     "ask": "The others are yelling for you to come. What do you do?",
     "talk": "Who quietly cleans up after your group without anyone noticing? What ordinary task could you do this week as if it were for Jesus?",
     "choices": {
      "together": {
       "label": "Toss Bao a trash bag and say, “Two minutes, all of us, then frisbee”",
       "impact": "A short, specific ask turns cleanup into a quick group job instead of a burden someone gets stuck with. You aren’t calling anyone careless, only making it easy to pitch in. People usually help when someone hands them a bag and a time limit.",
       "next": "Start with what is blowing away, then race to the bins. Head to the field together once the tables are clear.",
       "close": "Small work done well is a quiet way to honor God."
      },
      "solo": {
       "label": "Wave them off and clean all the tables yourself",
       "impact": "Cleaning up is generous, and the next group gets a decent pavilion. But taking it all on alone can leave you resentful and missing the game, and the others never get the chance to step up.",
       "next": "Next time, ask before people scatter: “Everyone grab five things, then we play.”",
       "close": "Doing right is good. Bringing others along is better."
      },
      "leave": {
       "label": "Drop your plate on the pile and jog to the field",
       "impact": "The game is calling, and Priya may be right that staff will come eventually. But wind spreads a mess fast, and a park worker or the next family ends up picking up after a team that left.",
       "next": "Swing back before you leave and clear the table. A quick “Let’s grab our trash before we go” often gets others moving too.",
       "close": "Someone always cleans up. It can be you."
      }
     }
    },
    "adult": {
     "title": "Leave it for the staff",
     "place": "Park pavilion · small group picnic",
     "text": "Your small group’s summer picnic at the park is wrapping up, and the tables are buried in paper plates, cups and leftover watermelon. Priya and Bao are heading off to join the kids’ frisbee game. “Leave it, the park staff takes care of all this,” Priya calls back. The wind starts pushing napkins onto the grass.",
     "ask": "They are waving you over to the game. What do you do?",
     "talk": "Who cleans up after your gatherings without being thanked? What ordinary task could you do this week as if it were done for Jesus?",
     "choices": {
      "together": {
       "label": "Hand Bao a trash bag and say, “Five minutes, all of us, then frisbee”",
       "impact": "A short, specific ask turns cleanup into a shared job instead of a burden someone silently carries. You aren’t accusing anyone of anything, only making it easy to pitch in. Most people gladly help once someone hands them a bag.",
       "next": "Start with what is blowing away, then let the kids race to the bins. Join the game together once the tables are clear.",
       "close": "Ordinary work, done well, is a quiet act of worship."
      },
      "solo": {
       "label": "Say, “Go ahead, I’ve got it,” and clean everything yourself",
       "impact": "Cleaning up is generous, and the park is better for it. But doing it all alone can leave you quietly resentful, and it trains the group to assume someone else will always handle it.",
       "next": "Next time, ask before people scatter: “Everyone grab a few things, then we’re done.”",
       "close": "Serving is good. Inviting others to serve with you is better."
      },
      "leave": {
       "label": "Leave the tables and head over to the frisbee game",
       "impact": "The day has been good, and Priya may be right that staff will come. But wind spreads a mess fast, and a park worker ends up picking up after a church group that walked away from it.",
       "next": "Before you leave, go back and clear the table. A quick “Let’s grab our trash before we go” usually gets others moving too.",
       "close": "Someone always cleans up. It can be you."
      }
     }
    }
   }
  },
  {
   "id": "firm-streetlights",
   "title": "The streetlights are on",
   "place": "Neighborhood park · early evening",
   "verse": {
    "ref": "1 Corinthians 16:13–14",
    "usfm": "1CO.16.13-14"
   },
   "text": "Mom’s rule is simple: home when the streetlights come on. They just flickered on above the park, right in the middle of the best game all week. “Five more minutes,” Esme begs. “Your mom won’t even notice. Everyone else is staying.” Your feet don’t want to move.",
   "ask": "The game is starting again. What do you do?",
   "alt": "Outdoors at evening, a girl with a bob pleads with her hands together while you look back over your shoulder.",
   "talk": "Which family rules are hardest to keep when friends are having fun? How can keeping them be a way to love your family and God?",
   "scene": {
    "bg": "dusk",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k3",
      "plead",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "excuse",
     "kind": "risky",
     "act": "lie",
     "label": "Keep playing and plan to tell Mom you didn’t see the lights come on",
     "impact": "The game is fun, and five minutes sounds tiny. But a plan to explain it away is a small lie waiting to happen. Mom may worry when you’re late, and next time she might give you less time out, not more.",
     "next": "Head home now and say, “Sorry I’m a little late. The game was close, but I should have left right away.”",
     "close": "Being trusted with more starts with keeping the small rules."
    },
    {
     "id": "text",
     "kind": "mixed",
     "act": "phone",
     "label": "Text Mom, “Can I stay 15 more min?” and keep playing before she answers",
     "impact": "Asking Mom is a good instinct, and it shows you respect her rule. But playing before she answers turns the question into an announcement. If she says no, you’re already late, and now it feels like you didn’t really mean to ask.",
     "next": "Wait for her reply on the bench. If she says no, wave and say, “Got to go. See you tomorrow.”",
     "close": "A real question waits for a real answer."
    },
    {
     "id": "go",
     "kind": "strong",
     "act": "kind",
     "label": "Wave and say, “That’s my lights. Same time tomorrow?” and head home",
     "impact": "Leaving on time while the fun is still going takes quiet courage. You don’t have to explain your family’s rules or say anyone else is wrong for staying. Mom sees she can trust you, and that is usually how more freedom starts.",
     "next": "When you get home, tell Mom about the game. If you want a later time, ask her calmly on a day you came home right on time.",
     "close": "Keeping your word at home is one way to love your family well."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom’s rule is simple: come home when the streetlights come on. They just turned on, right in the middle of a great game. “Five more minutes,” Esme begs. “Your mom won’t notice. Everyone else is staying.” Your feet don’t want to move.",
     "ask": "The game starts again. What do you do?",
     "talk": "Which family rules are hard to keep when friends are having fun? How can keeping them show love?",
     "choices": {
      "excuse": {
       "label": "Keep playing and plan to say you didn’t see the lights",
       "impact": "The game is fun, and five minutes sounds small. But that plan is a little lie. Mom may worry, and next time she might give you less time.",
       "next": "Go home now and say, “Sorry I’m late. I should have left right away.”",
       "close": "Keeping small rules helps people trust you."
      },
      "text": {
       "label": "Text Mom, “Can I stay 15 more min?” and keep playing",
       "impact": "Asking Mom is a good idea. But playing before she answers is not really asking. If she says no, you are already late.",
       "next": "Wait on the bench for her answer. If she says no, wave and head home.",
       "close": "A real question waits for an answer."
      },
      "go": {
       "label": "Wave and say, “That’s my lights. Same time tomorrow?” and go home",
       "impact": "Leaving while the game is still fun takes courage. You don’t have to say anyone else is wrong. Mom sees she can trust you.",
       "next": "Tell Mom about the game. If you want more time, ask her calmly another day.",
       "close": "Keeping your word is a way to love your family."
      }
     }
    },
    "early": {
     "title": "Time to come in",
     "place": "Front yard · early evening",
     "text": "Mom said, “Come in when the lights turn on.” The lights just turned on. Esme says, “Stay! Just a little more!” Mom is on the porch.",
     "ask": "What do you do?",
     "talk": "What rules are hard when you are having fun? How does Mom help you?",
     "choices": {
      "excuse": {
       "label": "Keep playing and say you didn’t see",
       "impact": "Playing is fun. But that is not true. Mom will feel sad and worried.",
       "next": "Go in now. Say, “Sorry I was late, Mom.”",
       "close": "Telling the truth helps Mom trust you."
      },
      "text": {
       "label": "Call, “Can I stay?” but keep playing",
       "impact": "Asking Mom is good. But you did not wait. Mom did not get to answer.",
       "next": "Stop and listen for Mom’s answer.",
       "close": "Wait for the answer."
      },
      "go": {
       "label": "Wave bye to Esme and go inside",
       "impact": "It is hard to stop playing. You did it anyway. Mom is happy she can trust you.",
       "next": "Tell Mom about your game. Play with Esme tomorrow.",
       "close": "God helps you be brave."
      }
     }
    },
    "high": {
     "title": "Home by eleven",
     "place": "Friend’s backyard · Friday night",
     "text": "Your curfew is eleven, and it is 10:40 at Esme’s backyard fire pit, where everyone is finally relaxed and laughing. “Stay till midnight,” Esme says. “Your parents won’t even be up. Everyone else is staying.” Mom trusted you with the car tonight, and the keys feel heavy in your pocket.",
     "ask": "You need to leave now to make it home on time. What do you do?",
     "talk": "Which family rules feel hardest to keep under pressure? How might keeping your word be part of following Jesus?",
     "choices": {
      "excuse": {
       "label": "Stay and plan to say you lost track of time",
       "impact": "The night is going well, and losing track of time genuinely happens. But planning the excuse ahead makes it a lie, and it puts the car privilege on the line. Mom may wait up worrying, and trust gets rebuilt much slower than it breaks.",
       "next": "Leave now, even if you are a little late, and tell her, “Sorry, I left later than I should have. That’s on me.”",
       "close": "More freedom is built on keeping the small agreements."
      },
      "text": {
       "label": "Text Mom, “Ok if I stay till 12?” and sit back down before she answers",
       "impact": "Asking is the right instinct, and it shows you respect the agreement. But settling in before she replies turns the question into notice. If she says no, you are already behind, and it looks like the asking was just a formality.",
       "next": "Wait for her reply with your keys in hand. If it is a no, say goodbye and go without arguing.",
       "close": "A real question waits for a real answer."
      },
      "go": {
       "label": "Say, “That’s my curfew. Breakfast tomorrow?” and head for the car",
       "impact": "Leaving on time while the night is still good takes quiet courage. You don’t have to explain your family or suggest anyone else should leave. Mom sees that the car and the curfew are safe with you, which is usually how later curfews are earned.",
       "next": "Text Mom, “On my way.” Later in the week, if you want a later curfew, ask for it calmly as someone who has kept this one.",
       "close": "Keeping your word at home is a way to love your family well."
      }
     }
    },
    "adult": {
     "title": "One more round",
     "place": "Friend’s house · game night",
     "text": "You promised your spouse you would be home by nine to help with the kids’ bedtime, since it has been a hard week. It is 8:40, and game night at Esme’s is just getting fun. “One more round,” Esme insists. “Everyone else is staying. Bedtime will happen without you.” You really would love one more round.",
     "ask": "You need to leave now to keep your word. What do you do?",
     "talk": "Which commitments at home are easiest to stretch when friends are having fun? How is keeping small promises part of loving God and your family?",
     "choices": {
      "excuse": {
       "label": "Stay and plan to blame the time on traffic",
       "impact": "A good evening with friends is a real gift, and one round feels harmless. But planning an excuse ahead of time is a small lie, and your spouse is managing bedtime alone on a hard week. Trust in a marriage is built and worn down in exactly these small moments.",
       "next": "Leave now and tell the truth at home: “I stayed later than I said. I’m sorry. Let me take the rest of tonight.”",
       "close": "Trust at home is built in small, kept promises."
      },
      "text": {
       "label": "Text home, “Ok if I stay a bit longer?” and deal the cards before a reply",
       "impact": "Checking in is a good instinct, and it shows you remember the promise. But dealing in before an answer turns the question into a notice. If the answer is “Please come,” you are already late, and your spouse may feel the asking was a formality.",
       "next": "Wait for the reply with your coat on. If the answer is no, thank Esme and head out graciously.",
       "close": "A real question waits for a real answer."
      },
      "go": {
       "label": "Say cheerfully, “That’s my curfew. Save me a seat next time,” and grab your coat",
       "impact": "Leaving while the fun is still going takes quiet strength. You don’t have to explain your marriage or imply anyone else should go home. Your spouse sees that your word holds, and your friends may admire it more than they say.",
       "next": "Text home, “On my way.” When you get there, take over bedtime and let your spouse rest.",
       "close": "Keeping your word at home is a way to love your family well."
      }
     }
    }
   }
  }
 ]
});
