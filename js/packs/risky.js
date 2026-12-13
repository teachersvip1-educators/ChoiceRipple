/* ChoiceLabs — Peer pressure and risky choices (Everyday Life): dares, sneaking off, groups that recruit kids,
   fights, stealing and scams. More scenarios on these live in friendship, conflict, honesty, digital and safety.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js risky */
CRData.pack({
 "topic": "risky",
 "scenarios": [
  {
   "id": "risky-dare",
   "title": "Jump for the video",
   "place": "Behind the school · after school",
   "text": "Your friends found a high wall behind the school. Marcus already jumped and landed hard. Now everyone’s chanting your name, and Dev is holding up his phone. “Do it for the video. Don’t be scared.” The ground below is concrete.",
   "ask": "Everyone is watching you. What do you do?",
   "alt": "Behind the school, a laughing boy holds up his phone while you stand back, nervous, with your hands up.",
   "talk": "Why is it so hard to say no when a whole group is cheering? What could you say that lets you keep your friends?",
   "scene": {
    "bg": "brick",
    "me": [
     "nervous",
     "stop"
    ],
    "them": [
     [
      "k4",
      "laugh",
      "phone",
      "phone"
     ]
    ]
   },
   "choices": [
    {
     "id": "jump",
     "kind": "risky",
     "act": "giveIn",
     "label": "Jump. You don’t want to be the one who backed out",
     "impact": "The cheering lasts a few seconds, but a bad landing on concrete can mean a broken bone. A dare doesn’t care what happens to you after the video ends.",
     "next": "Next time, notice the moment you feel pushed. That feeling is your cue to stop and choose for yourself.",
     "close": "A real friend won’t ask you to get hurt for a laugh."
    },
    {
     "id": "joke",
     "kind": "strong",
     "act": "joke",
     "to": 0,
     "label": "Laugh it off. “Nope, my bones like being in one piece. Who wants to shoot hoops?”",
     "impact": "A light no with a new plan takes the attention off you without a fight. Groups often follow whoever changes the subject, and you kept yourself safe.",
     "next": "If they keep pushing, walk away. Having one go-to line ready makes saying no easier every time.",
     "close": "You can say no and still be fun to be around."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "to": "solo",
     "label": "Say you have to get home, and leave before your turn",
     "impact": "Leaving kept you safe, and that matters most. But a made-up excuse means the dare is still waiting next time, and your friends might keep jumping.",
     "next": "Next time, try saying the real reason: “It’s not worth getting hurt.” You might give someone else the courage to stop too.",
     "close": "Your real reason is a good enough reason."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friends found a high wall behind the school. Marcus jumped and landed hard. Now everyone chants your name. Dev holds up his phone. “Do it for the video!” The ground is concrete.",
     "ask": "Everyone is watching you. What do you do?",
     "talk": "Why is it hard to say no when a group is cheering? What could you say instead?",
     "choices": {
      "jump": {
       "label": "Jump so nobody thinks you’re scared",
       "impact": "The cheering lasts a few seconds. A bad landing on concrete could mean a broken bone. A dare does not care if you get hurt.",
       "next": "Next time, notice when you feel pushed. That feeling means stop and choose for yourself.",
       "close": "A real friend won’t ask you to get hurt for a laugh."
      },
      "joke": {
       "label": "Laugh and say, “Nope. Who wants to shoot hoops instead?”",
       "impact": "A friendly no with a new plan takes the attention off you. Lots of kids will follow the new idea, and you stayed safe.",
       "next": "If they keep pushing, walk away. Keep one easy line ready for next time.",
       "close": "You can say no and still be fun."
      },
      "leave": {
       "label": "Say you have to go home, and leave",
       "impact": "Leaving kept you safe, and that matters most. But the dare is still waiting, and your friends may keep jumping.",
       "next": "Next time, try saying the real reason: “It’s not worth getting hurt.”",
       "close": "Your real reason is good enough."
      }
     }
    },
    "early": {
     "text": "Your friends dare you to jump off a high wall. The ground is hard. Everyone is cheering. One friend wants to make a video.",
     "ask": "Your friends are cheering. What do you do?",
     "talk": "What can you say when friends dare you to do something unsafe?",
     "choices": {
      "jump": {
       "label": "Jump off the wall",
       "impact": "You could get badly hurt on the hard ground. A dare is not worth getting hurt.",
       "next": "Next time, stop and think. Is it safe?",
       "close": "Stay safe, even when friends cheer."
      },
      "joke": {
       "label": "Say, “No way! Let’s play ball instead.”",
       "impact": "Great choice. You said no in a friendly way. Now everyone can play safely.",
       "next": "If they keep asking, walk away.",
       "close": "You can say no and still have fun."
      },
      "leave": {
       "label": "Say you have to go home",
       "impact": "You stayed safe. Good. But your friends may still jump and get hurt.",
       "next": "Next time, say the real reason. “It is not safe.”",
       "close": "The real reason is a good reason."
      }
     }
    }
   }
  },
  {
   "id": "risky-ditch",
   "title": "Out the side gate",
   "place": "School side gate · lunch",
   "text": "At lunch, Priya and two friends are heading for the side gate. “We’re going to the store and back. Nobody checks. Come on, don’t be boring.” Leaving school without permission is against the rules, and no adult would know where you are.",
   "ask": "They’re waving you over. What do you do?",
   "alt": "By the school gate, a girl grins and waves you over while you hold your lunch box, looking unsure.",
   "talk": "What makes a group plan feel safe when it isn’t? How can you stay friends without going along?",
   "scene": {
    "bg": "gate",
    "me": [
     "uneasy",
     "hold",
     "lunchbox"
    ],
    "them": [
     [
      "k6",
      "cheeky",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "stay",
     "kind": "strong",
     "act": "refuse",
     "to": 0,
     "label": "Say, “I’m staying. See you after lunch,” and go sit with other friends",
     "impact": "Saying no calmly is hard when friends call you boring. You stayed where adults know where you are, and you didn’t have to lecture anyone to do it.",
     "next": "If they keep sneaking out, you can tell a teacher you’re worried. That isn’t snitching. It’s caring about their safety.",
     "close": "A calm no is still a strong no."
    },
    {
     "id": "go",
     "kind": "risky",
     "act": "giveIn",
     "label": "Go along. It’s just a quick trip to the store",
     "impact": "Off school grounds, no adult knows where you are. If something goes wrong, like a busy road or a stranger, you’re on your own. Getting caught can mean real trouble at school too.",
     "next": "Head back right away, and be honest if someone asks. Next time, decide what you’ll say before the moment comes.",
     "close": "Quick trips can turn into big problems."
    },
    {
     "id": "silent",
     "kind": "mixed",
     "act": "silent",
     "to": "solo",
     "label": "Stay behind, but spend lunch worrying and say nothing",
     "impact": "You made the safe choice for yourself, and that counts. But your friends are off school grounds with no adult knowing, and you’re stuck worrying alone.",
     "next": "You can still tell a teacher you’re worried about them. Adults can help without making it a big scene.",
     "close": "Worry is lighter when you share it."
    }
   ],
   "levels": {
    "upper": {
     "text": "At lunch, Priya and two friends head for the side gate. “We’re going to the store and back. Nobody checks. Don’t be boring.” Leaving school without asking is against the rules.",
     "ask": "They’re waving you over. What do you do?",
     "talk": "Why might a plan feel safe when it isn’t? How can you stay friends and still say no?",
     "choices": {
      "stay": {
       "label": "Say, “I’m staying. See you after lunch.”",
       "impact": "Saying no is hard when friends call you boring. You stayed where grown-ups know where you are.",
       "next": "If they keep sneaking out, tell a teacher you’re worried. That’s caring, not snitching.",
       "close": "A calm no is still a strong no."
      },
      "go": {
       "label": "Go along for a quick trip to the store",
       "impact": "Off school grounds, no grown-up knows where you are. If something goes wrong, you are on your own. You could also get in trouble.",
       "next": "Go back right away. Be honest if someone asks.",
       "close": "Quick trips can turn into big problems."
      },
      "silent": {
       "label": "Stay behind, but worry and tell no one",
       "impact": "You made the safe choice for you. But your friends are out with no grown-up knowing, and you’re stuck worrying alone.",
       "next": "You can tell a teacher you’re worried. Grown-ups can help quietly.",
       "close": "Worry is lighter when you share it."
      }
     }
    },
    "early": {
     "text": "Some friends want to sneak out of the school gate. They want to go to the store. They ask you to come too.",
     "ask": "Your friends are leaving. What do you do?",
     "talk": "Why should you stay where grown-ups can see you?",
     "choices": {
      "stay": {
       "label": "Say no and stay at school",
       "impact": "Great choice. You stayed safe where grown-ups can see you.",
       "next": "Tell a teacher if your friends leave.",
       "close": "Stay where grown-ups can see you."
      },
      "go": {
       "label": "Sneak out with your friends",
       "impact": "No grown-up knows where you are. That is not safe. You could get lost or hurt.",
       "next": "Go back to school right away.",
       "close": "Never leave without asking."
      },
      "silent": {
       "label": "Stay, but tell no one",
       "impact": "You stayed safe. Good. But your friends are not safe, and you feel worried.",
       "next": "Tell a teacher. They can help your friends.",
       "close": "Telling helps your friends too."
      }
     }
    }
   }
  },
  {
   "id": "risky-protect",
   "title": "We’ll keep you safe",
   "place": "Walking home · after school",
   "text": "Some kids have been picking on you on the walk home. Today an older teen named Andre falls into step beside you. “Nobody messes with our people. Hang with us, do a few favors, and those kids leave you alone.” He grins like it’s a gift.",
   "ask": "Andre is waiting. What do you do?",
   "alt": "On a street at dusk, an older teen walks close and holds out a hand to you while you look down, worried.",
   "talk": "Why might protection from a group sound good to a kid who is being picked on? What does a group like that usually want back?",
   "adult": "counselor",
   "scene": {
    "bg": "dusk",
    "me": [
     "worried",
     "down"
    ],
    "them": [
     [
      "k5",
      "smirk",
      "offer"
     ]
    ]
   },
   "choices": [
    {
     "id": "ignore",
     "kind": "mixed",
     "act": "walk",
     "to": "solo",
     "label": "Shake your head and walk faster, but keep the bullying to yourself",
     "impact": "Saying no kept you out of the group, and that was smart. But the bullying hasn’t stopped, so the offer may start to sound better next week.",
     "next": "Tell a trusted adult about the kids picking on you. Fixing that problem makes the offer easy to ignore.",
     "close": "Fix the problem, and the trap loses its pull."
    },
    {
     "id": "accept",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say yes. Being protected sounds better than being picked on",
     "impact": "The teasing might stop, but now you owe them. “A few favors” can turn into risky jobs, and leaving a group like that is much harder than joining it.",
     "next": "It’s not too late. Stop meeting with them, and tell a parent or counselor exactly what Andre offered.",
     "close": "Protection that comes with favors isn’t free."
    },
    {
     "id": "tell",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Say, “I’m good,” keep walking, and tell a counselor about the bullying and the offer",
     "impact": "You turned down a trap and asked for real help. Adults can stop the bullying and watch for older teens who recruit kids. You don’t have to handle either one alone.",
     "next": "Ask a parent about a safer way home, like walking with a friend, while the school sorts things out.",
     "close": "Real protection comes from people who want nothing back."
    }
   ],
   "levels": {
    "upper": {
     "text": "Some kids have been picking on you on the walk home. Today an older teen named Andre walks beside you. “Hang with us and do a few favors. Then nobody will bother you.”",
     "ask": "Andre is waiting. What do you do?",
     "talk": "Why might a group’s protection sound good? What might the group want back?",
     "choices": {
      "ignore": {
       "label": "Walk faster, but keep the bullying a secret",
       "impact": "Saying no was smart. But the bullying hasn’t stopped. The offer might sound better next week.",
       "next": "Tell a grown-up about the kids picking on you. Then the offer is easy to ignore.",
       "close": "Fix the problem, and the trap loses its pull."
      },
      "accept": {
       "label": "Say yes, so the teasing will stop",
       "impact": "The teasing might stop, but now you owe them. Favors can turn into risky jobs. Leaving a group like that is hard.",
       "next": "Stop meeting with them. Tell a parent or counselor what Andre offered.",
       "close": "Protection with favors attached isn’t free."
      },
      "tell": {
       "label": "Say, “I’m good,” and tell a counselor about it all",
       "impact": "You turned down a trap and asked for real help. Grown-ups can stop the bullying and watch out for older kids like Andre.",
       "next": "Ask a parent about a safer way home, like walking with a friend.",
       "close": "Real protection comes from people who want nothing back."
      }
     }
    },
    "early": {
     "text": "Some kids are mean to you on the way home. A big kid says, “Be in our group. We will keep you safe. You just do jobs for us.”",
     "ask": "The big kid wants an answer. What do you do?",
     "talk": "Is it safe to do jobs for big kids? Who can really help?",
     "choices": {
      "ignore": {
       "label": "Say no, but keep the mean kids secret",
       "impact": "Saying no was smart. But the mean kids are still mean to you.",
       "next": "Tell a grown-up about the mean kids.",
       "close": "Grown-ups can help with mean kids."
      },
      "accept": {
       "label": "Join the big kids’ group",
       "impact": "Now you have to do jobs for them. Those jobs could be unsafe. That is a trap.",
       "next": "Stop going with them. Tell your grown-up.",
       "close": "Real help never comes with secret jobs."
      },
      "tell": {
       "label": "Say no, and tell a grown-up at school",
       "impact": "Great choice. Grown-ups at school can stop the mean kids and keep you safe.",
       "next": "Walk home with a friend or a grown-up.",
       "close": "Real help comes from safe grown-ups."
      }
     }
    }
   }
  },
  {
   "id": "risky-prove",
   "title": "Prove you belong",
   "place": "Behind the gym · before school",
   "text": "A group of eighth graders says you can hang with them, but first you have to prove it. Tia points at a sixth grader by the bike rack. “Go knock his books down. Make it look real. Then you’re in.” They’re all watching.",
   "ask": "Tia is waiting. What do you do?",
   "alt": "Behind the gym, a girl with a bossy look points across the yard while you stand tense and uneasy.",
   "talk": "What does it tell you about a group if you have to hurt someone to get in? What kind of group is worth joining?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k8",
      "bossy",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "refuse",
     "kind": "strong",
     "act": "refuse",
     "to": 0,
     "label": "Say, “Not happening. I don’t push people around,” and walk away",
     "impact": "Saying no to hurting someone is a strong choice, even if they laugh. A group that tests you by hurting others will keep asking for worse. You showed who you are.",
     "next": "If they start picking on you or the sixth grader, tell a teacher. Look for friends who don’t make you prove anything.",
     "close": "If you have to hurt someone to belong, it’s the wrong group."
    },
    {
     "id": "do",
     "kind": "risky",
     "act": "giveIn",
     "label": "Do it fast. It’s just books, and then you’re in",
     "impact": "Knocking his books down hurts him and gets you in trouble. And a group that starts with “just books” usually asks for something bigger next time.",
     "next": "Go back, help him pick them up, and say sorry. Then stay away from this group.",
     "close": "Each test you pass makes the next one harder to refuse."
    },
    {
     "id": "later",
     "kind": "mixed",
     "act": "hide",
     "to": "solo",
     "label": "Say, “Maybe tomorrow,” and avoid them for the rest of the week",
     "impact": "You didn’t hurt anyone, and that matters. But “maybe” keeps the door open, so they’ll likely ask again, and the sixth grader is still their target.",
     "next": "Next time, give a clear no. And let a teacher know they’re targeting a younger kid.",
     "close": "A clear no ends the test. A maybe keeps it going."
    }
   ],
   "levels": {
    "upper": {
     "text": "Some eighth graders say you can hang with them, but first you must prove it. Tia points at a sixth grader. “Go knock his books down. Then you’re in.” They all watch.",
     "ask": "Tia is waiting. What do you do?",
     "talk": "If you must hurt someone to join a group, what does that tell you about the group?",
     "choices": {
      "refuse": {
       "label": "Say, “No. I don’t push people around,” and walk away",
       "impact": "Saying no to hurting someone is strong, even if they laugh. A group that tests you like this will ask for worse later.",
       "next": "Tell a teacher if they pick on you or the sixth grader. Find friends who don’t test you.",
       "close": "If you must hurt someone to belong, it’s the wrong group."
      },
      "do": {
       "label": "Do it fast so you can be in the group",
       "impact": "Knocking his books down hurts him and gets you in trouble. Next time, the group may ask for something worse.",
       "next": "Help him pick up his books and say sorry. Then stay away from that group.",
       "close": "Each test makes the next one harder to refuse."
      },
      "later": {
       "label": "Say, “Maybe tomorrow,” then hide from them",
       "impact": "You didn’t hurt anyone, and that’s good. But a maybe means they will ask again. The sixth grader is still their target.",
       "next": "Next time, say a clear no. Tell a teacher about the younger kid.",
       "close": "A clear no ends the test."
      }
     }
    },
    "early": {
     "text": "Some big kids say you can play with them. But first, you must push a little kid’s books down. They are all watching you.",
     "ask": "The big kids are watching. What do you do?",
     "talk": "Should you ever be mean to be in a group?",
     "choices": {
      "refuse": {
       "label": "Say no and walk away",
       "impact": "Great choice. You did not hurt anyone. Good friends never ask you to be mean.",
       "next": "Find kids who are kind to everyone.",
       "close": "Never be mean to fit in."
      },
      "do": {
       "label": "Push the little kid’s books down",
       "impact": "That hurts the little kid. It could get you in trouble too. The big kids may ask for more.",
       "next": "Help pick up the books. Say sorry.",
       "close": "Being mean is never the way in."
      },
      "later": {
       "label": "Say, “Maybe later,” and hide from them",
       "impact": "You did not hurt anyone. Good. But the big kids will ask again.",
       "next": "Say a clear no next time. Tell a teacher.",
       "close": "A clear no works best."
      }
     }
    }
   }
  },
  {
   "id": "risky-slide",
   "title": "You can’t let that slide",
   "place": "Cafeteria · lunch line",
   "text": "In the lunch line, Brandon shoves past you so hard your tray tips and your milk spills. A few kids laugh. Your friend Leo leans in. “You can’t let that slide. Shove him back, or everyone will think you’re soft.” Your face is burning.",
   "ask": "Your heart is pounding. What do you do?",
   "alt": "In the cafeteria, a boy leans in and points while you stand with clenched fists, angry, as storm clouds rumble.",
   "talk": "Why do friends sometimes push you to fight back? What helps your body calm down when you feel embarrassed and angry?",
   "adult": "teacher",
   "scene": {
    "bg": "cafe",
    "me": [
     "angry",
     "fists"
    ],
    "them": [
     [
      "k4",
      "annoyed",
      "point"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "shove",
     "kind": "risky",
     "act": "grab",
     "label": "Go shove Brandon back so nobody thinks you’re soft",
     "impact": "Shoving back might feel good for a second, but it can turn a spill into a real fight. Then you’re the one in the office, and Brandon’s shove gets forgotten.",
     "next": "If it starts, step back and let an adult handle it. You can still tell your side of what happened.",
     "close": "Anger makes the choice fast. You get to make it slow."
    },
    {
     "id": "yell",
     "kind": "mixed",
     "act": "yell",
     "to": "solo",
     "label": "Yell at Brandon to watch it, but don’t touch him",
     "impact": "You didn’t shove, which kept things from getting physical. But yelling across the cafeteria can still start a fight, and now everyone is watching.",
     "next": "Next time, take three slow breaths before you say anything. Then tell an adult what happened.",
     "close": "Cool down first. Then decide what to say."
    },
    {
     "id": "tell",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Take a slow breath, tell Leo, “Not worth it,” and let the lunch teacher know",
     "impact": "Calming down first let you choose instead of react. The teacher can deal with Brandon, and you stayed out of trouble. Walking away takes more strength than a shove.",
     "next": "If Brandon keeps it up, keep telling adults. And it’s okay to tell Leo you don’t need him pushing you.",
     "close": "Staying calm is not being soft. It’s being in charge."
    }
   ],
   "levels": {
    "upper": {
     "text": "In the lunch line, Brandon shoves past you. Your tray tips and your milk spills. Kids laugh. Your friend Leo says, “Shove him back, or everyone will think you’re soft.”",
     "ask": "Your heart is pounding. What do you do?",
     "talk": "Why do friends sometimes push you to fight back? What helps you calm down?",
     "choices": {
      "shove": {
       "label": "Shove Brandon back so nobody thinks you’re soft",
       "impact": "Shoving back might feel good for a second. But it can turn into a real fight, and then you’re the one in trouble.",
       "next": "Step back and let a grown-up handle it. You can still tell your side.",
       "close": "Anger is fast. You can choose slow."
      },
      "yell": {
       "label": "Yell at Brandon to watch it, but don’t touch him",
       "impact": "You didn’t shove, and that helped. But yelling can still start a fight, and now everyone is watching.",
       "next": "Next time, take three slow breaths first. Then tell a grown-up.",
       "close": "Cool down first. Then decide what to say."
      },
      "tell": {
       "label": "Take a breath, say, “Not worth it,” and tell the lunch teacher",
       "impact": "Calming down let you choose instead of react. The teacher can deal with Brandon, and you stayed out of trouble.",
       "next": "If Brandon keeps it up, keep telling grown-ups. You don’t have to listen to Leo.",
       "close": "Staying calm is not being soft."
      }
     }
    },
    "early": {
     "text": "A kid bumps you in the lunch line. Your milk spills. Some kids laugh. Your friend says, “Push him back!”",
     "ask": "You feel mad. What do you do?",
     "talk": "What can you do with your body when you feel very mad?",
     "choices": {
      "shove": {
       "label": "Push the kid back",
       "impact": "Pushing can start a fight. Someone could get hurt, and you could get in trouble.",
       "next": "Step back. Let a grown-up help.",
       "close": "Pushing back makes it worse."
      },
      "yell": {
       "label": "Yell at the kid, but don’t push",
       "impact": "You did not push. Good. But yelling can still start a fight.",
       "next": "Breathe first. Then tell a grown-up.",
       "close": "Breathe first, then talk."
      },
      "tell": {
       "label": "Take a deep breath and tell a teacher",
       "impact": "Great choice. You calmed down and got help. The teacher can fix it.",
       "next": "Take deep breaths whenever you feel mad.",
       "close": "Calm is strong."
      }
     }
    }
   }
  },
  {
   "id": "risky-film",
   "title": "Get it on video",
   "place": "Hallway · between classes",
   "text": "Two kids start fighting by the lockers. A crowd forms fast, and almost everyone pulls out a phone. Your friend Maya nudges you. “Film it! This is going to get so many views.” One of the kids is already crying.",
   "ask": "The crowd is getting louder. What do you do?",
   "alt": "In a crowded hallway, a girl holds up her phone and talks fast while you look alarmed, phone in hand.",
   "talk": "How does filming and posting a fight affect the kids in it? Why might a crowd make a fight last longer?",
   "adult": "teacher",
   "scene": {
    "bg": "hall",
    "me": [
     "alarmed",
     "hold",
     "phone"
    ],
    "them": [
     [
      "k10",
      "talk",
      "phone",
      "phone"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "film",
     "kind": "risky",
     "act": "phone",
     "label": "Film it. Everyone else is, so one more video won’t matter",
     "impact": "Every phone in the air tells the kids fighting they have an audience, and that keeps it going. A posted video can follow those kids for years, and sharing it can get you in trouble too.",
     "next": "Delete the video and don’t send it to anyone. If it’s already out, tell an adult so they can help get it taken down.",
     "close": "A fight isn’t a show. Someone is getting hurt."
    },
    {
     "id": "get",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Put your phone away and hurry to get the nearest teacher",
     "impact": "Getting an adult fast is the best way to stop a fight before someone is badly hurt. You also took away one more person cheering it on.",
     "next": "Afterward, if a video gets posted, report it and tell an adult. Check on the kid who was crying if you know them.",
     "close": "The bravest move in a crowd is going for help."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "to": "solo",
     "label": "Don’t film it. Just walk away to your next class",
     "impact": "Not filming was a good choice, and leaving shrinks the crowd. But no one has gone for help yet, and the fight is still happening.",
     "next": "On your way, tell the first adult you see. It only takes a few seconds.",
     "close": "Walking away is good. Walking toward help is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Two kids start fighting by the lockers. A crowd forms, and almost everyone pulls out a phone. Your friend Maya says, “Film it! It will get so many views.” One kid is crying.",
     "ask": "The crowd is getting louder. What do you do?",
     "talk": "How could a posted fight video hurt the kids in it? Why does a crowd keep a fight going?",
     "choices": {
      "film": {
       "label": "Film it, since everyone else is",
       "impact": "Phones in the air tell the kids they have an audience, so the fight keeps going. A video can follow those kids for a long time.",
       "next": "Delete the video. If it is already posted, tell a grown-up.",
       "close": "A fight isn’t a show. Someone is getting hurt."
      },
      "get": {
       "label": "Put your phone away and get a teacher fast",
       "impact": "Getting a grown-up fast is the best way to stop a fight. You also took away one more person cheering.",
       "next": "If a video gets posted, report it and tell a grown-up.",
       "close": "The bravest move in a crowd is going for help."
      },
      "leave": {
       "label": "Don’t film. Just walk to your next class",
       "impact": "Not filming was good, and leaving makes the crowd smaller. But nobody has gone for help yet.",
       "next": "Tell the first grown-up you see. It only takes a few seconds.",
       "close": "Walking toward help is even better."
      }
     }
    },
    "early": {
     "text": "Two kids are fighting in the hall. Lots of kids are watching. Your friend says, “Make a video!”",
     "ask": "Kids are cheering. What do you do?",
     "talk": "Why is it unkind to make a video of a fight?",
     "choices": {
      "film": {
       "label": "Make a video of the fight",
       "impact": "A video makes the fight last longer. It can make the kids feel very bad later.",
       "next": "Delete it. Tell a grown-up.",
       "close": "A fight is not a show."
      },
      "get": {
       "label": "Hurry and get a teacher",
       "impact": "Great choice. A teacher can stop the fight so nobody gets hurt more.",
       "next": "Tell your grown-up at home too.",
       "close": "Getting help is brave."
      },
      "leave": {
       "label": "Walk away without making a video",
       "impact": "Not making a video was good. But no one went to get help yet.",
       "next": "Tell the first grown-up you see.",
       "close": "Walk to a grown-up."
      }
     }
    }
   }
  },
  {
   "id": "risky-grab",
   "title": "The grab challenge",
   "place": "Corner store · weekend",
   "text": "A video trend dares kids to sneak something out of a store without getting caught. At the corner store, Sofia slips a pack of gum into her sleeve and grins. “Your turn. It’s a challenge, not stealing. Stores don’t even notice.”",
   "ask": "Sofia is waiting by the door. What do you do?",
   "alt": "In a store, a girl grins with a hand over her mouth while you stand uneasy with your hands raised.",
   "talk": "Why might a trend make stealing seem like a game? Who really pays when things go missing from a small store?",
   "scene": {
    "bg": "plain",
    "me": [
     "uneasy",
     "stop"
    ],
    "them": [
     [
      "k9",
      "cheeky",
      "mouthCover"
     ]
    ]
   },
   "choices": [
    {
     "id": "take",
     "kind": "risky",
     "act": "grab",
     "label": "Grab something small. It’s just a challenge",
     "impact": "Calling it a challenge doesn’t change what it is. Taking something without paying is stealing. Store cameras do notice, and small shops lose real money every time.",
     "next": "Put it back or pay for it before you leave. If you already left, tell a parent and return it. Owning it takes courage.",
     "close": "A trend can’t make stealing okay."
    },
    {
     "id": "silent",
     "kind": "mixed",
     "act": "silent",
     "to": "solo",
     "label": "Don’t take anything, but stay quiet while Sofia keeps the gum",
     "impact": "You didn’t steal, and that matters. But staying quiet lets Sofia think it’s fine, and you were standing right there when it happened.",
     "next": "Talk to her later: “I don’t want to do that challenge.” If it keeps happening, tell a parent.",
     "close": "Your silence can sound like a yes."
    },
    {
     "id": "pay",
     "kind": "strong",
     "act": "refuse",
     "to": 0,
     "label": "Say, “Nope. Put it back and I’ll buy us gum,” and head to the counter",
     "impact": "You said no without being mean, and you gave Sofia an easy way out. Lots of kids go along with a trend only because nobody says no first.",
     "next": "If she keeps it anyway, you don’t have to stay. You can tell a parent if it keeps happening.",
     "close": "One clear no can stop a whole trend."
    }
   ],
   "levels": {
    "upper": {
     "text": "A video trend dares kids to sneak something out of a store. At the corner store, Sofia slips gum into her sleeve. “Your turn. It’s a challenge, not stealing.”",
     "ask": "Sofia is waiting by the door. What do you do?",
     "talk": "Why might a trend make stealing seem like a game? Who pays when things go missing?",
     "choices": {
      "take": {
       "label": "Grab something small for the challenge",
       "impact": "Calling it a challenge doesn’t change it. Taking without paying is stealing. Stores do notice, and they lose money.",
       "next": "Put it back or pay for it. If you left, tell a parent and return it.",
       "close": "A trend can’t make stealing okay."
      },
      "silent": {
       "label": "Take nothing, but say nothing about Sofia’s gum",
       "impact": "You didn’t steal, and that matters. But saying nothing lets Sofia think it’s fine.",
       "next": "Talk to her later. Say, “I don’t want to do that challenge.”",
       "close": "Silence can sound like a yes."
      },
      "pay": {
       "label": "Say, “Put it back. I’ll buy us gum,” and go pay",
       "impact": "You said no without being mean, and you gave Sofia an easy way out. Kids often follow whoever says no first.",
       "next": "If she keeps it anyway, you don’t have to stay. Tell a parent if it keeps happening.",
       "close": "One clear no can stop a whole trend."
      }
     }
    },
    "early": {
     "text": "Your friend takes gum from a store without paying. She says, “Your turn! It is a game.”",
     "ask": "Your friend wants you to take something. What do you do?",
     "talk": "Is taking something without paying ever a game?",
     "choices": {
      "take": {
       "label": "Take something too",
       "impact": "Taking without paying is stealing, even if it is called a game.",
       "next": "Put it back, or tell your grown-up.",
       "close": "Stealing is never a game."
      },
      "silent": {
       "label": "Take nothing, but say nothing",
       "impact": "You did not steal. Good. But your friend still has the gum.",
       "next": "Ask your friend to put it back.",
       "close": "Speak up for what is right."
      },
      "pay": {
       "label": "Say no, and ask her to put it back",
       "impact": "Great choice. You said no in a kind way. Now your friend can fix it.",
       "next": "Tell your grown-up if it happens again.",
       "close": "Saying no can help a friend too."
      }
     }
    }
   }
  },
  {
   "id": "risky-cashbox",
   "title": "Five from the cash box",
   "place": "School bake sale · Saturday",
   "text": "You and Nate are running the cash box at the school bake sale. While the teacher steps away, Nate slips a five into his pocket and holds out another one to you. “We did all the work. Nobody counts this stuff.”",
   "ask": "Nate is holding out the money. What do you do?",
   "alt": "At a bake sale table, a boy grins and holds up some cash while you stand uneasy with a hand raised.",
   "talk": "Why does taking a little feel less wrong than taking a lot? What could you say to a friend who takes money that isn’t theirs?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "stop"
    ],
    "them": [
     [
      "k4",
      "cheeky",
      "hold",
      "cash"
     ]
    ]
   },
   "choices": [
    {
     "id": "back",
     "kind": "strong",
     "act": "honest",
     "to": 0,
     "label": "Say, “That’s for the school. Put it back,” and keep the box closed",
     "impact": "You stayed honest and gave Nate a chance to fix it before anyone noticed. That takes courage with a friend. If he won’t, telling the teacher is the right next step.",
     "next": "If Nate keeps the money, tell the teacher what happened. You can say it calmly, without making a big scene.",
     "close": "Honesty is easiest before anyone has to find out."
    },
    {
     "id": "take",
     "kind": "risky",
     "act": "grab",
     "label": "Take it. You did work hard, and it’s only five dollars",
     "impact": "The money belongs to the school, not to the kids running the table. Five dollars is still stealing, and if the count comes up short, your teacher may stop trusting you both.",
     "next": "Put the money back before the teacher returns. If it’s already spent, tell the teacher and offer to pay it back.",
     "close": "Small amounts still count when it isn’t yours."
    },
    {
     "id": "pass",
     "kind": "mixed",
     "act": "refuse",
     "to": 0,
     "label": "Say, “No thanks,” but let Nate keep his five",
     "impact": "You didn’t take any money, which was the right call for you. But the bake sale is still five dollars short, and you know where it went.",
     "next": "Ask Nate to put it back. If he won’t, tell the teacher. The money was meant to help everyone.",
     "close": "Turning it down is good. Getting it back is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Nate run the cash box at the bake sale. When the teacher steps away, Nate puts five dollars in his pocket. He holds out five more. “Nobody counts this.”",
     "ask": "Nate is holding out the money. What do you do?",
     "talk": "Why does taking a little feel less wrong than taking a lot?",
     "choices": {
      "back": {
       "label": "Say, “That’s for the school. Put it back.”",
       "impact": "You stayed honest and gave Nate a chance to fix it. That takes courage with a friend.",
       "next": "If Nate keeps it, tell the teacher calmly what happened.",
       "close": "Honesty is easiest before anyone finds out."
      },
      "take": {
       "label": "Take it. You worked hard, and it’s just five dollars",
       "impact": "The money is for the school, not for the kids at the table. Five dollars is still stealing, and your teacher could stop trusting you.",
       "next": "Put it back before the teacher returns. If it’s spent, tell the teacher.",
       "close": "Small amounts count when it isn’t yours."
      },
      "pass": {
       "label": "Say, “No thanks,” but let Nate keep his money",
       "impact": "You didn’t take any, and that was right. But the bake sale is still five dollars short.",
       "next": "Ask Nate to put it back. If he won’t, tell the teacher.",
       "close": "Getting it back is even better."
      }
     }
    },
    "early": {
     "text": "You help sell cookies at school. Your friend takes a dollar from the money box. He gives you one too.",
     "ask": "Your friend holds out a dollar. What do you do?",
     "talk": "Is it okay to take a little money that isn’t yours?",
     "choices": {
      "back": {
       "label": "Say, “Put it back. It is for the school.”",
       "impact": "Great choice. You were honest and helped your friend do right.",
       "next": "Tell the teacher if he does not.",
       "close": "Be honest, even with friends."
      },
      "take": {
       "label": "Take the dollar",
       "impact": "That money is for the school. Taking it is stealing, even one dollar.",
       "next": "Put it back. Tell the teacher.",
       "close": "Even a little is too much."
      },
      "pass": {
       "label": "Say no, but let him keep his",
       "impact": "You did not take it. Good. But the school is still missing money.",
       "next": "Ask your friend to put it back.",
       "close": "Help make it right."
      }
     }
    }
   }
  },
  {
   "id": "risky-urgent",
   "title": "Please hurry, it’s me",
   "place": "Home · Sunday evening",
   "text": "A message comes from your cousin Jordan’s account. “I’m in trouble and can’t call. Can you buy a $50 gift card and send me the code? I’ll pay you back. Don’t tell your parents.” It doesn’t really sound like him.",
   "ask": "Another message pops up: “Please hurry.” What do you do?",
   "alt": "At home, you sit with your phone, looking confused, as a question mark floats beside you.",
   "talk": "What are signs that a message might not really be from the person it says? Why do scammers say “hurry” and “don’t tell”?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "confused",
     "phone",
     "phone"
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "buy",
     "kind": "risky",
     "act": "giveIn",
     "label": "Borrow money and buy the card. Jordan needs help",
     "impact": "Gift cards are a scammer’s favorite trick, because the money is gone once the code is sent. “Don’t tell your parents” is a big warning sign, not family talking.",
     "next": "Don’t send anything. If you already did, tell a parent right away. Sometimes a store can freeze a card if you’re quick.",
     "close": "Real family never asks you to keep money a secret."
    },
    {
     "id": "check",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Don’t reply. Show your dad, and call Jordan on a number you already know",
     "impact": "Checking another way is the smartest move with any strange money request. If Jordan’s account was hacked, now he can fix it, and nobody lost a cent.",
     "next": "Report the account in the app, and let Jordan know so he can warn others. You did exactly the right thing.",
     "close": "When a message says hurry, slow down and check."
    },
    {
     "id": "ask",
     "kind": "mixed",
     "act": "phone",
     "to": "solo",
     "label": "Reply, “Is this really you? Prove it,” and wait for an answer",
     "impact": "Asking shows you noticed something was off, which is good. But a scammer can make up answers, and replying tells them someone is reading.",
     "next": "Stop replying and show a parent. Check with Jordan in person or by calling him.",
     "close": "Don’t ask the scammer. Ask someone you trust."
    }
   ],
   "levels": {
    "upper": {
     "text": "A message comes from your cousin Jordan’s account. “I’m in trouble. Buy a $50 gift card and send me the code. Don’t tell your parents.” It doesn’t sound like him.",
     "ask": "Another message says, “Please hurry.” What do you do?",
     "talk": "How can you tell a message might not be from the real person?",
     "choices": {
      "buy": {
       "label": "Borrow money and buy the card to help Jordan",
       "impact": "Once a gift card code is sent, the money is gone. “Don’t tell your parents” is a big warning sign.",
       "next": "Don’t send anything. If you did, tell a parent right away.",
       "close": "Family never asks you to keep money secret."
      },
      "check": {
       "label": "Don’t reply. Show your dad and call Jordan",
       "impact": "Checking another way is the smartest move. If Jordan’s account was hacked, he can fix it, and nobody lost money.",
       "next": "Report the account in the app. Tell Jordan so he can warn others.",
       "close": "When a message says hurry, slow down."
      },
      "ask": {
       "label": "Reply, “Is this really you?” and wait",
       "impact": "You noticed something was off, and that’s good. But a scammer can make up answers.",
       "next": "Stop replying. Show a parent and call Jordan.",
       "close": "Ask someone you trust, not the message."
      }
     }
    },
    "early": {
     "text": "You get a message. It says it is from your cousin. It asks you to buy a gift card. It says, “Don’t tell your parents.”",
     "ask": "The message says hurry. What do you do?",
     "talk": "What should you do when a message asks for money?",
     "choices": {
      "buy": {
       "label": "Get a gift card for your cousin",
       "impact": "This could be a trick. The money would be gone for good.",
       "next": "Do not send anything. Tell your grown-up.",
       "close": "Never keep money secrets."
      },
      "check": {
       "label": "Show the message to your grown-up",
       "impact": "Great choice. Your grown-up can call your cousin and check if it is real.",
       "next": "Always show strange messages to a grown-up.",
       "close": "Check with a grown-up first."
      },
      "ask": {
       "label": "Write back, “Is this really you?”",
       "impact": "You noticed something felt wrong. Good. But a trickster can lie.",
       "next": "Stop writing back. Tell your grown-up.",
       "close": "Ask a grown-up, not the message."
      }
     }
    }
   }
  },
  {
   "id": "risky-flip",
   "title": "Turn $20 into $200",
   "place": "Online game · Friday night",
   "text": "In your favorite game, a player with a famous-sounding name says they’re doing a giveaway. “Send me $20 in game cards and I’ll send back $200. Three kids already did it today!” Your friend Ella says, “Let’s both try it.”",
   "ask": "Ella is already typing. What do you do?",
   "alt": "In your room, a smiling girl holds a game controller while you rest your chin on your hand, thinking it over.",
   "talk": "Why do offers that promise lots of money for a little sound so tempting? How can you check if something online is real?",
   "adult": "mom",
   "scene": {
    "bg": "room",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k3",
      "happy",
      "hold",
      "controller"
     ]
    ]
   },
   "choices": [
    {
     "id": "block",
     "kind": "mixed",
     "act": "block",
     "to": "solo",
     "label": "Block the player and keep your money, but let Ella decide for herself",
     "impact": "You kept yourself safe and blocked the scammer, which is smart. But Ella might still lose her money, and you saw the warning signs.",
     "next": "Message Ella now: “It’s a scam. Don’t send it.” She might be glad you spoke up.",
     "close": "Warn your friends. Scams spread when people stay quiet."
    },
    {
     "id": "send",
     "kind": "risky",
     "act": "giveIn",
     "label": "Send the $20. If three kids got paid, it must be real",
     "impact": "Nobody hands out ten times your money. The “three kids” are part of the trick, and money sent to a stranger almost never comes back. Then they may ask for more.",
     "next": "Stop and tell a parent. If you already sent money, a parent can help you report it to the game.",
     "close": "If it sounds too good to be true, it is."
    },
    {
     "id": "stop",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Tell Ella, “That’s a scam. Don’t send it,” and show your mom the message",
     "impact": "You protected your money and your friend’s. Scams like this hit kids in games every day, and reporting the player helps protect others too.",
     "next": "Use the game’s report button together with a parent. Then block the player.",
     "close": "Spotting a scam and speaking up protects everyone."
    }
   ],
   "levels": {
    "upper": {
     "text": "In your game, a player with a famous-sounding name posts a giveaway. “Send me $20 in game cards and I’ll send back $200!” Your friend Ella says, “Let’s both try it.”",
     "ask": "Ella is already typing. What do you do?",
     "talk": "Why do offers of lots of money sound so tempting? How can you check if they’re real?",
     "choices": {
      "block": {
       "label": "Block the player, but let Ella decide",
       "impact": "Blocking the scammer was smart. But Ella might still lose her money, and you saw the warning signs.",
       "next": "Message Ella now, and tell her it’s a scam.",
       "close": "Warn your friends about scams."
      },
      "send": {
       "label": "Send the $20 because it might really work",
       "impact": "Nobody gives away ten times your money. Money sent to a stranger almost never comes back. They might ask for more.",
       "next": "Tell a parent. If you sent money, a parent can help report it.",
       "close": "If it sounds too good to be true, it is."
      },
      "stop": {
       "label": "Tell Ella it’s a scam and show your mom",
       "impact": "You protected your money and Ella’s. Reporting the player helps protect other kids too.",
       "next": "Report the player with a parent. Then block them.",
       "close": "Speaking up about scams protects everyone."
      }
     }
    },
    "early": {
     "text": "A player in your game says, “Give me $20. I will give you $200!” Your friend wants to try it.",
     "ask": "Your friend wants to send money. What do you do?",
     "talk": "Can a stranger online really give you lots of money?",
     "choices": {
      "block": {
       "label": "Block the player, but let your friend try",
       "impact": "You stayed safe. Good. But your friend might lose money.",
       "next": "Tell your friend it is a trick.",
       "close": "Help your friends stay safe."
      },
      "send": {
       "label": "Send the money",
       "impact": "This is a trick. The money will be gone, and you get nothing back.",
       "next": "Tell your grown-up right away.",
       "close": "Too good to be true is a trick."
      },
      "stop": {
       "label": "Say it’s a trick and tell your grown-up",
       "impact": "Great choice. You kept your money safe and helped your friend too.",
       "next": "Ask your grown-up to help you block the player.",
       "close": "Spot the trick, then tell."
      }
     }
    }
   }
  }
 ]
});
