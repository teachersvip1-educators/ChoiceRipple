/* ChoiceLabs — Jealousy and comparison (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js envy */
CRData.pack({
 "topic": "envy",
 "scenarios": [
  {
   "id": "envy-solo",
   "title": "Imani gets the solo",
   "place": "Church choir room · Wednesday evening",
   "verse": {
    "ref": "1 Corinthians 12:26",
    "usfm": "1CO.12.26"
   },
   "text": "Ms. Ferreira just announced that Imani will sing the solo at the Christmas program. You practiced that song every night this week. Imani spins around, holding the sheet music, and squeals, “Can you believe it?” Your throat goes tight.",
   "ask": "Imani is waiting for you to say something. What do you do?",
   "alt": "In a church choir room, a girl happily holds up sheet music while you hug your arms.",
   "talk": "When has someone else gotten the thing you hoped for? What did you do with that feeling?",
   "scene": {
    "bg": "church",
    "me": [
     "stung",
     "hug"
    ],
    "them": [
     [
      "k7",
      "happy",
      "hold",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "shrug",
     "kind": "mixed",
     "act": "think",
     "label": "Shrug and tell yourself, “Who cares, it’s just one dumb song”",
     "impact": "Not saying anything unkind to Imani is a real win. But calling the song dumb is a way of pretending you never wanted it. The hurt doesn’t go away when you hide it. It usually just shows up later, sideways.",
     "next": "Be honest, at least with God: “I really wanted that solo, and I’m disappointed.” Then you can be glad for Imani without faking it.",
     "close": "You can be disappointed and still be glad for someone."
    },
    {
     "id": "glad",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “You’re going to sound great,” and tell God about your disappointment on the way home",
     "impact": "Your words give Imani a friend to celebrate with, even though part of you is sad. Telling God the hard part later means you don’t have to pretend. The Bible says that when one part of God’s family is honored, all of it can be glad.",
     "next": "At the program, sing your part in the choir with your whole heart. Afterward, tell Imani one thing you loved about her solo.",
     "close": "Being glad for a friend is a gift you can give anytime."
    },
    {
     "id": "fair",
     "kind": "risky",
     "act": "ignore",
     "label": "Say, “Ms. Ferreira always picks you,” and turn back to your folder",
     "impact": "It hurts to work hard and not get picked, so this comes out fast. But Imani hears that she didn’t earn it, and her happy moment turns awkward. She might feel she has to hide good news from you next time.",
     "next": "Turn back around and try again: “Sorry, that came out wrong. You’ll do great.” Then talk to God about the part that still stings.",
     "close": "Someone else winning doesn’t mean you lost everything."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Ferreira just said that Imani will sing the solo at the Christmas program. You practiced that song every night this week. Imani spins around with the music and squeals, “Can you believe it?” Your throat feels tight.",
     "ask": "Imani is waiting for you to answer. What do you do?",
     "talk": "When did someone else get something you really wanted? What did you do with that feeling?",
     "choices": {
      "shrug": {
       "label": "Shrug and think, “Who cares, it’s just a dumb song”",
       "impact": "You didn’t say anything mean, and that is good. But calling the song dumb is pretending you never wanted it. Hidden hurt often comes out later.",
       "next": "Be honest with God: “I really wanted that solo, and I’m sad.” Then you can be glad for Imani for real.",
       "close": "You can be sad and still be glad for a friend."
      },
      "glad": {
       "label": "Say, “You’ll sound great,” and tell God you’re sad on the way home",
       "impact": "Imani gets a friend to celebrate with. Telling God the sad part means you don’t have to pretend. The Bible says that when one person is honored, everyone can be glad.",
       "next": "At the program, sing your choir part with your whole heart. Then tell Imani one thing you loved about her solo.",
       "close": "Being glad for a friend is a gift you can give."
      },
      "fair": {
       "label": "Say, “Ms. Ferreira always picks you,” and turn away",
       "impact": "It hurts to practice hard and not get picked. But Imani hears that she didn’t earn it. Her happy moment turns awkward.",
       "next": "Turn back and say, “Sorry, that came out wrong. You’ll do great.” Then tell God what still hurts.",
       "close": "Someone else winning doesn’t make you less."
      }
     }
    },
    "early": {
     "title": "The Christmas song",
     "text": "Ms. Ferreira picks Imani to sing alone at the Christmas show. You wanted to sing it too. Imani jumps up and down. “I get to sing!” Your eyes feel hot.",
     "ask": "Imani looks at you. What do you do?",
     "talk": "When did a friend get something you wanted? How did you feel?",
     "choices": {
      "shrug": {
       "label": "Shrug and think, “I don’t care anyway”",
       "impact": "You were not mean. That is good. But you do care. The sad feeling is still there inside.",
       "next": "Tell God, “I wanted to sing. I feel sad.”",
       "close": "You can tell God how you really feel."
      },
      "glad": {
       "label": "Say, “You will sing so well,” then tell God",
       "impact": "Imani feels happy with you. You tell God you are sad. God helps you be glad for your friend.",
       "next": "At the show, sing loud with the choir. Clap for Imani.",
       "close": "Be happy with your happy friends."
      },
      "fair": {
       "label": "Say, “She always picks you,” and turn away",
       "impact": "You feel sad, so the words come out. But now Imani feels sad too. Her happy day gets spoiled.",
       "next": "Turn back and say, “Sorry. You will do great.”",
       "close": "Your friend winning is not you losing."
      }
     }
    },
    "high": {
     "title": "The lead vocal",
     "place": "Youth worship practice · Wednesday evening",
     "text": "Ms. Ferreira just told the youth worship team that Imani will sing lead on the new song this Sunday. You have been working on that song in your car for two weeks. Imani turns to you, chord chart in hand, and says, “I honestly thought you’d get it.” You feel your smile go stiff.",
     "ask": "Imani is still looking at you. What do you do?",
     "talk": "When has someone else been picked for the thing you hoped for? What did you do with the feeling afterward?",
     "choices": {
      "shrug": {
       "label": "Shrug it off and tell yourself, “It’s one song. I didn’t even want it that much”",
       "impact": "Keeping it kind toward Imani is a real win. But talking yourself out of wanting it is a quiet way of lying to yourself. Feelings you refuse to name rarely disappear. They tend to leak out later as distance or sarcasm.",
       "next": "Tell God the plain truth: “I wanted that, and I’m disappointed.” Once it is named, it is much easier to be glad for Imani without pretending.",
       "close": "Honest disappointment and real gladness can sit side by side."
      },
      "glad": {
       "label": "Tell Imani, “You’re going to crush it,” and bring the disappointment to God on the drive home",
       "impact": "You give Imani a teammate who is happy for her, even while part of you aches. Saving the honest version for God means you don’t have to fake anything. Paul pictures the church as one body, where one part’s honor is every part’s joy.",
       "next": "On Sunday, sing harmony like it matters, because it does. Afterward, tell Imani one specific moment in her lead that landed for you.",
       "close": "Celebrating someone else costs you nothing you actually need."
      },
      "fair": {
       "label": "Say, “Guess Ms. Ferreira has her favorites,” and go back to tuning",
       "impact": "Working hard and getting passed over hurts, so a sharp line feels justified. But Imani hears that she did not earn it, and a moment she wanted to share with you turns tense. She may start keeping her wins from you.",
       "next": "Go back over before practice starts: “That was the disappointment talking. You’ll sound great.” Then take the rest of it to God.",
       "close": "Someone else’s yes is not God’s no to you."
      }
     }
    },
    "adult": {
     "title": "The Christmas solo",
     "place": "Church choir room · Wednesday evening",
     "text": "Ms. Ferreira, the music director, just announced that Imani, who joined the adult choir in the spring, will sing the solo at the Christmas service. You have sung in this choir for nine years and quietly hoped this was your year. Imani turns to you, sheet music in hand, and says, “I’m so nervous. Will you help me?” Your face feels warm.",
     "ask": "Imani is waiting for an answer. What do you do?",
     "talk": "Where do you notice comparison creeping into your service or your work? Where have you seen God meet you in it?",
     "choices": {
      "shrug": {
       "label": "Tell yourself, “It doesn’t matter, I’m too busy for a solo anyway”",
       "impact": "You kept it gracious with Imani, and that matters. But telling yourself you never wanted it is a small self-deception. Feelings that go unnamed tend to resurface as coolness or quiet resentment, often toward someone who did nothing wrong.",
       "next": "Name it to God honestly: “I wanted this, and I feel overlooked after nine years.” Then decide how you will support Imani.",
       "close": "You can be disappointed and still be generous."
      },
      "glad": {
       "label": "Say, “You’ll be wonderful, and yes, I’ll help,” then bring the disappointment to God that evening",
       "impact": "Imani gets an experienced friend instead of a rival, which may be exactly what calms her nerves. Bringing the honest part to God means you do not have to perform contentment. In one body, one member’s honor is shared joy, though that is often a choice before it is a feeling.",
       "next": "Offer to run the solo with her once before Sunday rehearsal. At the service, sing your part fully and thank her afterward.",
       "close": "Helping someone else shine can be its own kind of worship."
      },
      "fair": {
       "label": "Say, “Well, newcomers always get the spotlight,” and busy yourself with your folder",
       "impact": "After nine years, feeling passed over is understandable. But Imani hears that she is not welcome to her gift, and she asked for help at a vulnerable moment. The choir may sense the chill before Christmas arrives.",
       "next": "Go back to her before rehearsal ends: “That was unkind. I’d be glad to help.” Then tell God what still stings.",
       "close": "Someone else’s gift does not erase yours."
      }
     }
    }
   }
  },
  {
   "id": "envy-seat",
   "title": "Somebody’s in my seat",
   "place": "School bus · Monday morning",
   "verse": {
    "ref": "1 Corinthians 13:4",
    "usfm": "1CO.13.4"
   },
   "text": "For two years, Mateo has saved you the window seat on the bus. Today he is sitting with Oskar, the new kid, and they are laughing over a comic book. Mateo waves you toward the seat across the aisle. Your chest feels heavy as you walk down the aisle.",
   "ask": "The bus starts to move. What do you do?",
   "alt": "On a school bus, two boys laugh together over a comic book while you stand nearby looking down.",
   "talk": "Has a friend ever made a new friend and left you feeling pushed out? What helped?",
   "scene": {
    "bg": "bus",
    "me": [
     "down",
     "hug"
    ],
    "them": [
     [
      "k5",
      "laugh",
      "wave"
     ],
     [
      "k4",
      "happy",
      "hold",
      "book"
     ]
    ]
   },
   "choices": [
    {
     "id": "join",
     "kind": "strong",
     "act": "ask",
     "label": "Sit across the aisle and lean over: “What are you two reading?”",
     "impact": "Asking a question turns two people into three. Mateo still likes you, and now Oskar gets a chance to know you too. Love that does not envy leaves room for more friends, and it often gets more back.",
     "next": "Tomorrow, ask Mateo if the three of you can sit near each other. If it still stings, tell God about it, and maybe Mom or Dad too.",
     "close": "A friend’s new friend can become your friend too."
    },
    {
     "id": "back",
     "kind": "risky",
     "act": "ignore",
     "label": "Walk past them to the back and later text Mateo, “Guess you have a new best friend”",
     "impact": "Feeling replaced hurts, so pulling away makes sense. But Mateo might not even know you were sad, and the text could make him feel guilty for being kind to a new kid. You could end up with less of Mateo, not more.",
     "next": "Send a different message: “I missed sitting with you today. Can we all sit together tomorrow?”",
     "close": "Pulling away usually makes the lonely feeling bigger."
    },
    {
     "id": "prayback",
     "kind": "mixed",
     "act": "pray",
     "label": "Sit across the aisle quietly and pray that Oskar finds some other friends",
     "impact": "Taking a hard feeling to God is a good first move. But the prayer asks God to take Oskar away so things can go back. Oskar is new and probably nervous, and Mateo may be the only person he knows.",
     "next": "Pray again, more honestly: “I’m jealous, and I miss Mateo. Help me be kind to Oskar.” Then say hi to him.",
     "close": "God can handle your honest jealousy."
    }
   ],
   "levels": {
    "upper": {
     "text": "For two years, Mateo has saved you the window seat on the bus. Today he is sitting with Oskar, the new kid. They are laughing at a comic book. Mateo points you to the seat across the aisle. Your chest feels heavy.",
     "ask": "The bus starts to move. What do you do?",
     "talk": "Has a friend ever made a new friend and you felt left out? What helped you?",
     "choices": {
      "join": {
       "label": "Sit across the aisle and ask, “What are you two reading?”",
       "impact": "A question turns two people into three. Mateo still likes you, and now Oskar can get to know you too. Love that is not jealous makes room for more friends.",
       "next": "Tomorrow, ask Mateo if all three of you can sit close. If it still hurts, tell God and a grown-up at home.",
       "close": "A friend’s new friend can be your friend too."
      },
      "back": {
       "label": "Walk to the back and later tell Mateo, “Guess you have a new best friend”",
       "impact": "Feeling left out hurts, so pulling away makes sense. But Mateo may not know you were sad. Your words could make him feel bad for being kind to a new kid.",
       "next": "Try saying, “I missed sitting with you. Can we all sit together tomorrow?”",
       "close": "Pulling away makes lonely feelings bigger."
      },
      "prayback": {
       "label": "Sit quietly and pray that Oskar finds some other friends",
       "impact": "Bringing your feelings to God is a good start. But this prayer asks God to take Oskar away. Oskar is new and maybe nervous, and Mateo may be his only friend.",
       "next": "Pray again: “I’m jealous, and I miss Mateo. Help me be kind to Oskar.” Then say hi to him.",
       "close": "You can tell God when you feel jealous."
      }
     }
    },
    "early": {
     "text": "Mateo always sits with you on the bus. Today he sits with Oskar. Oskar is new. They laugh at a funny book. You feel sad inside.",
     "ask": "The bus is going. What do you do?",
     "talk": "Did a friend ever play with someone new? How did you feel?",
     "choices": {
      "join": {
       "label": "Sit close and ask, “What are you reading?”",
       "impact": "Now you can all look at the book. Mateo still likes you. Oskar gets a new friend too.",
       "next": "Tomorrow, ask if all three of you can sit close.",
       "close": "There is room for more friends."
      },
      "back": {
       "label": "Sit far away and say, “You like him more”",
       "impact": "You feel left out. That is hard. But Mateo feels bad now, and you are still alone.",
       "next": "Say, “I missed you. Can we all sit together?”",
       "close": "Going away makes you more lonely."
      },
      "prayback": {
       "label": "Sit alone and ask God to make Oskar go",
       "impact": "Talking to God is good. But Oskar is new. He needs a friend too.",
       "next": "Pray, “I feel jealous. Help me be kind to Oskar.” Then say hi.",
       "close": "You can tell God you feel jealous."
      }
     }
    },
    "high": {
     "place": "Activity bus · away game",
     "text": "Mateo has been your seatmate on the activity bus since freshman year. Tonight, on the way to the away game, he is sitting with Oskar, a transfer student, and they are cracking up over a comic Oskar drew. Mateo nods at the empty seat across the aisle. Something in your chest drops, and you wish it didn’t.",
     "ask": "The bus pulls out of the lot. What do you do?",
     "talk": "How do you handle it when a close friend starts spending time with someone new? Where has God met you in that?",
     "choices": {
      "join": {
       "label": "Take the seat across the aisle and lean in: “Wait, you drew that? Let me see”",
       "impact": "A genuine question widens the circle instead of guarding it. Mateo has not stopped being your friend, and Oskar gets a welcome at a school where he knows almost nobody. Love that refuses envy usually ends up with more friendship, not less.",
       "next": "Over the next week, invite Oskar into something you and Mateo already do. If the jealousy keeps nagging, pray about it honestly and name it to someone you trust.",
       "close": "Friendship is not a fixed amount that someone can use up."
      },
      "back": {
       "label": "Put your earbuds in at the back and later text Mateo, “Have fun with your new best friend”",
       "impact": "Feeling replaced is a real ache, so pulling back feels protective. But Mateo may have had no idea it would land this way, and the text frames his kindness to a new kid as betrayal. The distance you create could become the very thing you were afraid of.",
       "next": "Replace it with the honest version: “Honestly, I missed riding with you tonight. Let’s all sit together on the way back.”",
       "close": "Withdrawing to protect a friendship usually starves it."
      },
      "prayback": {
       "label": "Sit across the aisle in silence and pray that Oskar finds his own group soon",
       "impact": "Bringing the feeling to God is a solid first instinct. But the prayer quietly asks God to remove Oskar so things can go back to how they were. Oskar is new, probably lonely, and Mateo may be his only real connection so far.",
       "next": "Pray it again with the honesty left in: “I’m jealous, and I miss how it was. Make me someone who welcomes people.” Then talk to Oskar.",
       "close": "God can take your honest jealousy and do something good with it."
      }
     }
    },
    "adult": {
     "title": "The seat on the commute",
     "place": "Commuter bus · Monday morning",
     "text": "For three years you and Mateo, a coworker and close friend, have ridden the same morning bus. Today he is sitting with Oskar, who just joined your department, and they are laughing over Oskar’s sketchbook. Mateo gestures at the seat across the aisle. You feel a pang you did not expect, and a little embarrassed by it.",
     "ask": "The bus pulls away from the stop. What do you do?",
     "talk": "When have you felt jealous of a friend’s other friendships? What does it look like to love someone without holding on too tightly?",
     "choices": {
      "join": {
       "label": "Sit across the aisle and lean over: “What are you two laughing at? Show me”",
       "impact": "A friendly question widens the circle rather than defending it. Mateo is still your friend, and Oskar gets a warm welcome in a new job where he knows almost no one. Love that does not envy tends to make more room for everyone, including you.",
       "next": "This week, invite Oskar to the lunch you and Mateo usually share. If the pang lingers, pray about it honestly rather than pretending it is not there.",
       "close": "Friendship is not a fixed supply that someone else can use up."
      },
      "back": {
       "label": "Sit in the back with your phone and later say, “Looks like you’ve found a new commute buddy”",
       "impact": "Feeling replaced is real, even among adults, and a little distance can feel safer. But the remark frames Mateo’s kindness to a new colleague as disloyalty. It may leave him uneasy around you, which is the opposite of what you want.",
       "next": "Say the honest version instead: “I missed our talk this morning. Let’s all sit together tomorrow.”",
       "close": "Pulling away to protect a friendship can quietly starve it."
      },
      "prayback": {
       "label": "Sit across the aisle quietly and pray that Oskar settles in with a different crowd",
       "impact": "Bringing the feeling to God is a good instinct. But the prayer asks for Oskar to be moved aside so things can return to normal. He is new, likely uncertain, and Mateo may be the one person making the job feel welcoming.",
       "next": "Pray it again more honestly: “I’m jealous, and I miss how it was. Make me generous.” Then introduce yourself properly to Oskar.",
       "close": "God can handle your honest jealousy."
      }
     }
    }
   }
  },
  {
   "id": "envy-fridge",
   "title": "On the fridge",
   "place": "Kitchen · Sunday afternoon",
   "verse": {
    "ref": "Psalm 139:14",
    "usfm": "PSA.139.14"
   },
   "text": "Grandma is visiting, and your little brother, Tavi, just showed her his crayon drawing of a dog. She claps and tapes it to the middle of the fridge. When you showed her your math award, she just said, “Nice, sweetheart.” Your face gets hot.",
   "ask": "Tavi is beaming at the fridge. What do you do?",
   "alt": "In a kitchen, your grandma smiles beside the fridge while your little brother happily points at his drawing.",
   "talk": "When have you felt like someone in your family got more attention than you? What did you do about it?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "stung",
     "crossed"
    ],
    "them": [
     [
      "grandma",
      "happy",
      "half"
     ],
     [
      "k2",
      "happy",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "tease",
     "kind": "risky",
     "act": "joke",
     "to": 1,
     "label": "Laugh and say, “That doesn’t even look like a dog”",
     "impact": "It makes sense to want a little of that attention back. But Tavi is younger, and the joke lands hard on him. Grandma might start paying attention to the teasing instead of to you, which is the opposite of what you wanted.",
     "next": "Tell Tavi, “Sorry. Your dog has a great tail.” Later, find a calm moment to tell Grandma about your award again.",
     "close": "Making someone smaller doesn’t make you bigger."
    },
    {
     "id": "again",
     "kind": "mixed",
     "act": "share",
     "to": 0,
     "label": "Grab your award and hold it up: “Grandma, did you see mine says first place?”",
     "impact": "Wanting Grandma to see what you worked hard on is completely fair. But jumping in right now turns Tavi’s moment into a contest. Grandma may feel she has to choose, and Tavi may feel his drawing suddenly doesn’t count.",
     "next": "Let Tavi have this moment. Then, at dinner, ask, “Grandma, can I tell you about my award?” She will probably be glad to listen.",
     "close": "There is enough love in this family for both of you."
    },
    {
     "id": "later",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Tell Tavi, “Nice dog,” and ask Grandma, “Can I tell you about my award at dinner?”",
     "impact": "You let your brother enjoy his moment, and you still ask for what you need. Grandma might not have known how much the award meant to you. God made both of you with care, and neither of you has to win for the other to matter.",
     "next": "At dinner, tell Grandma the story of how you earned the award. If you still feel left out, tell God about it at bedtime.",
     "close": "Asking to be seen is braver than competing to be seen."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma is visiting. Your little brother, Tavi, shows her his crayon drawing of a dog. She claps and tapes it on the fridge. When you showed her your math award, she just said, “Nice, sweetheart.” Your face gets hot.",
     "ask": "Tavi is smiling at the fridge. What do you do?",
     "talk": "When have you felt like someone in your family got more attention? What did you do?",
     "choices": {
      "tease": {
       "label": "Laugh and say, “That doesn’t even look like a dog”",
       "impact": "You want some of that attention, and that makes sense. But Tavi is little, and the joke hurts him. Grandma may notice the teasing more than your award.",
       "next": "Tell Tavi, “Sorry. Your dog has a great tail.” Later, tell Grandma about your award in a calm moment.",
       "close": "Making someone feel small doesn’t make you big."
      },
      "again": {
       "label": "Hold up your award: “Grandma, did you see mine says first place?”",
       "impact": "Wanting Grandma to see your hard work is fair. But doing it right now turns Tavi’s moment into a contest. Tavi may feel his drawing doesn’t count.",
       "next": "Let Tavi enjoy this. At dinner, ask, “Grandma, can I tell you about my award?”",
       "close": "There is enough love for both of you."
      },
      "later": {
       "label": "Tell Tavi, “Nice dog,” and ask Grandma to hear about your award at dinner",
       "impact": "Your brother gets his happy moment, and you still ask for what you need. Grandma may not know how much your award means. God made both of you with care.",
       "next": "At dinner, tell Grandma how you earned your award. If you still feel left out, tell God at bedtime.",
       "close": "Asking to be seen is better than a contest."
      }
     }
    },
    "early": {
     "text": "Grandma is here. Your little brother, Tavi, shows her his dog drawing. She claps and puts it on the fridge. She did not clap for your star sticker. You feel mad and sad.",
     "ask": "Tavi is so happy. What do you do?",
     "talk": "Do you ever feel like someone else gets more hugs? What can you do?",
     "choices": {
      "tease": {
       "label": "Laugh and say, “That’s not a dog”",
       "impact": "You want Grandma to look at you. But Tavi feels sad now. Grandma looks at the mean joke.",
       "next": "Say, “Sorry, Tavi. I like your dog.”",
       "close": "Being mean does not make you feel better."
      },
      "again": {
       "label": "Hold up your sticker and say, “Look at mine!”",
       "impact": "You want Grandma to see. That is okay. But now it feels like a race with Tavi.",
       "next": "Wait a bit. Then say, “Grandma, can I show you my sticker?”",
       "close": "Grandma has love for both of you."
      },
      "later": {
       "label": "Say, “Nice dog,” and ask Grandma to look later",
       "impact": "Tavi stays happy. You ask for what you need. Grandma is glad to look at your sticker.",
       "next": "At dinner, show Grandma your sticker. Tell her about it.",
       "close": "God made you and Tavi with love."
      }
     }
    },
    "high": {
     "place": "Kitchen · Sunday afternoon",
     "text": "Grandma is visiting, and your little brother, Tavi, just showed her his crayon drawing of a dog. She claps and tapes it to the center of the fridge. When you told her you made the regional honors list, she said, “Nice, sweetheart.” You know it is silly to compete with a seven-year-old. It still burns.",
     "ask": "Tavi is beaming at the fridge. What do you do?",
     "talk": "Where do you notice yourself keeping score for attention, in your family or elsewhere? Where have you sensed God’s attention instead?",
     "choices": {
      "tease": {
       "label": "Laugh and say, “Bold choice giving the dog five legs, buddy”",
       "impact": "Wanting some of that warmth for yourself is human. But a joke from an older sibling hits a seven-year-old much harder than you intend. Grandma may end up correcting you instead of noticing you, which leaves you further from what you wanted.",
       "next": "Undo it quickly: “Kidding, Tavi. That dog is awesome.” Later, find a calm moment to tell Grandma what the honors list took.",
       "close": "Shrinking someone else never actually grows you."
      },
      "again": {
       "label": "Pull up the honors email and hold out your phone: “Grandma, did you see this part?”",
       "impact": "Wanting Grandma to grasp what you worked for is completely fair. But doing it right now turns Tavi’s moment into a competition. Grandma may feel pushed to pick, and Tavi may suddenly feel his drawing doesn’t count.",
       "next": "Let Tavi have the spotlight. At dinner, say, “Grandma, can I tell you about the honors list? It meant a lot to me.”",
       "close": "Love in a family is not a contest with one winner."
      },
      "later": {
       "label": "Tell Tavi, “Great dog,” and ask Grandma, “Can I tell you more about the honors thing at dinner?”",
       "impact": "You let your brother enjoy his moment and still ask directly for what you need. Grandma may not have realized how much it mattered to you. You and Tavi were both made with care by God, and neither of you has to lose for the other to count.",
       "next": "At dinner, tell her the real story, including the hard parts. If the old ache is still there tonight, bring it to God honestly.",
       "close": "Asking to be seen takes more courage than competing to be seen."
      }
     }
    },
    "adult": {
     "title": "The birdhouse",
     "place": "Grandma’s kitchen · Sunday afternoon",
     "text": "You and your younger brother, Tavi, are both visiting Grandma. Tavi gave her a birdhouse he built, and she has shown it to every neighbor. Earlier you told her you finished your degree after four years of night classes, and she said, “Nice, sweetheart,” and changed the subject. It stings like it did when you were ten.",
     "ask": "Grandma is admiring the birdhouse again. What do you do?",
     "talk": "Where do old patterns of comparison with siblings still show up for you? How has God met you there?",
     "choices": {
      "tease": {
       "label": "Laugh and say, “Careful, Grandma, it might fall apart before spring”",
       "impact": "Wanting some of that warmth is understandable, especially after years of effort. But the jab lands on Tavi’s generosity, not on the real hurt. Grandma may feel the tension and grow defensive, and the afternoon becomes about sibling friction instead of what you need.",
       "next": "Walk it back: “Kidding, Tavi. It’s beautiful.” Later, find a quiet moment with Grandma to tell her what the degree meant.",
       "close": "Diminishing someone else never actually raises you."
      },
      "again": {
       "label": "Bring out your graduation photo and say, “Grandma, you didn’t really see this earlier”",
       "impact": "Wanting your grandmother to grasp what you accomplished is fair. But pressing it now places the degree in competition with Tavi’s gift. Grandma may feel cornered, and Tavi may feel his kindness has been made into a contest he never entered.",
       "next": "Let the birdhouse have its afternoon. After dinner, say, “Grandma, can I tell you about finishing my degree? It meant a lot to me.”",
       "close": "Love in a family is not a ranking."
      },
      "later": {
       "label": "Tell Tavi, “She loves it,” and ask Grandma, “Could I tell you about my degree after dinner?”",
       "impact": "You honor your brother’s gift and still ask plainly for what you need. Grandma may not have understood how much it took, and asking gives her the chance. You and Tavi were each made with care, and neither of you has to be diminished for the other to matter.",
       "next": "After dinner, tell her the real story, including the hard years. If the old ache returns tonight, bring it to God instead of rehearsing it.",
       "close": "Asking to be seen takes more courage than competing to be seen."
      }
     }
    }
   }
  },
  {
   "id": "envy-captain",
   "title": "Rania’s armband",
   "place": "Soccer field · after practice",
   "verse": {
    "ref": "Galatians 6:4",
    "usfm": "GAL.6.4"
   },
   "text": "Coach Haddad holds up the captain’s armband and calls Rania’s name. You have been first to every practice for three seasons. The team cheers, and Rania jogs up grinning. Your stomach twists as the circle breaks up for high-fives.",
   "ask": "Rania is coming down the line. What do you do?",
   "alt": "On a soccer field, your coach smiles while a girl in a jersey holds a ball and grins.",
   "talk": "When have you compared yourself to a teammate or classmate? What helped you stop?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "down",
     "crossed"
    ],
    "them": [
     [
      "k12",
      "happy",
      "hold",
      "ball"
     ],
     [
      "coach",
      "smile",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "prove",
     "kind": "mixed",
     "act": "silent",
     "label": "Skip the high-five and decide to play so hard Coach sees the mistake",
     "impact": "Wanting to work hard is a good thing. But playing to prove Coach wrong keeps your eyes on Rania instead of your own game, and skipping the high-five tells her you are against her. Teams notice that kind of thing.",
     "next": "Give Rania the high-five after all. Then pick one skill to improve this week for your own sake, not to beat anyone.",
     "close": "Your best game is the one you play, not the one you compare."
    },
    {
     "id": "cheer",
     "kind": "strong",
     "act": "kind",
     "label": "High-five Rania, “You’ll be good at this,” then ask Coach what you can work on to lead",
     "impact": "Rania gets real support from someone who wanted the same thing. Asking Coach turns disappointment into a plan. The Bible says to look at your own work instead of measuring yourself against others, and that is what you just did.",
     "next": "Try the thing Coach suggests for two weeks. You can lead from any spot on a team, like encouraging the younger players.",
     "close": "You can lead without the armband."
    },
    {
     "id": "water",
     "kind": "risky",
     "act": "walk",
     "label": "Jog off to the water cooler before Rania reaches you",
     "impact": "Leaving feels easier than smiling when you’re hurt. But Rania might notice the empty spot in the line, and teammates may wonder what is going on. A captain and a teammate who aren’t talking can make the whole season harder.",
     "next": "Find Rania before she leaves and say, “Congrats, captain. I’ve got your back.” Then tell God how disappointed you are.",
     "close": "Disappointment is real, but you still choose what you do with it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Coach Haddad holds up the captain’s armband and calls Rania’s name. You have been first to practice for three seasons. The team cheers, and Rania runs up grinning. Your stomach twists as everyone lines up for high-fives.",
     "ask": "Rania is coming down the line. What do you do?",
     "talk": "When have you compared yourself to a teammate or classmate? What helped?",
     "choices": {
      "prove": {
       "label": "Skip the high-five and plan to play so hard Coach sees the mistake",
       "impact": "Working hard is good. But playing to prove Coach wrong keeps your eyes on Rania, not your own game. Skipping the high-five tells her you are against her.",
       "next": "Give Rania the high-five after all. Then pick one skill to get better at this week, just for you.",
       "close": "Play your own best game, not someone else’s."
      },
      "cheer": {
       "label": "High-five Rania, “You’ll be good at this,” then ask Coach how to lead",
       "impact": "Rania gets real support from you. Asking Coach turns sad feelings into a plan. The Bible says to look at your own work instead of comparing.",
       "next": "Try what Coach suggests for two weeks. You can lead from any spot, like cheering on younger players.",
       "close": "You can lead without the armband."
      },
      "water": {
       "label": "Run to the water cooler before Rania gets to you",
       "impact": "Leaving feels easier than smiling when you’re sad. But Rania may notice you left. A team works better when teammates are kind.",
       "next": "Find Rania before she goes and say, “Congrats, captain.” Then tell God you’re disappointed.",
       "close": "Being sad is okay. You still choose what to do."
      }
     }
    },
    "early": {
     "title": "Leading the cheer",
     "text": "Coach Haddad picks Rania to lead the team cheer. You wanted to lead it. Everyone claps for Rania. Your tummy feels twisty.",
     "ask": "Rania is giving high-fives. What do you do?",
     "talk": "When did you wish you got picked? What did you do?",
     "choices": {
      "prove": {
       "label": "Skip the high-five and run super fast",
       "impact": "Running fast is fun. But you skipped Rania. She thinks you are mad at her.",
       "next": "Give Rania a high-five. Then just play your best.",
       "close": "Play your best for you."
      },
      "cheer": {
       "label": "High-five Rania and ask Coach for a turn",
       "impact": "Rania feels happy. Coach knows you want a turn. You did your part, and that is good.",
       "next": "Cheer loud with Rania today. Wait for your turn.",
       "close": "You can help the team in lots of ways."
      },
      "water": {
       "label": "Run away to get water",
       "impact": "You feel sad, so you run off. But Rania sees you go. She feels sad too.",
       "next": "Go back and say, “Good job, Rania.”",
       "close": "It is okay to feel sad. Be kind too."
      }
     }
    },
    "high": {
     "place": "Varsity field · after practice",
     "text": "Coach Haddad holds up the captain’s armband and names Rania, a junior who made varsity a year after you did. You have not missed a practice in three seasons and quietly assumed this was yours. The team erupts, and Rania jogs over, grinning. Your jaw tightens as the line forms for high-fives.",
     "ask": "Rania is working her way down the line. What do you do?",
     "talk": "Where do you find yourself measuring your worth against a teammate, classmate or friend? What would change if you stopped?",
     "choices": {
      "prove": {
       "label": "Skip the high-five and resolve to outplay her until Coach regrets it",
       "impact": "The drive to work harder is valuable. But aiming it at proving Coach wrong keeps your focus on Rania instead of your own game. Skipping the high-five also signals, to her and the team, that you are rooting against your own captain.",
       "next": "Give Rania the high-five after all. Then pick one area to sharpen this month, measured against your own last season, not hers.",
       "close": "Comparison steals the joy from work you would otherwise love."
      },
      "cheer": {
       "label": "High-five Rania, “You’re going to be great at this,” then ask Coach how to grow as a leader",
       "impact": "Rania gets real support from the person most likely to resent her. Asking Coach turns disappointment into direction. Paul writes about testing your own work rather than measuring it against someone else’s, and you just put that into practice.",
       "next": "Work on what Coach names for a few weeks. Meanwhile, lead from where you are, by encouraging the freshmen and backing your captain.",
       "close": "Leadership is something you do long before it is something you are given."
      },
      "water": {
       "label": "Head to the water cooler before Rania reaches you",
       "impact": "Stepping away feels easier than faking a smile. But the gap in the line is noticeable, and teammates will draw their own conclusions. A season with tension between the captain and a senior can quietly split a locker room.",
       "next": "Catch Rania before she leaves: “Congrats. You’ve got my support.” Then take the disappointment to God instead of rehearsing it.",
       "close": "You do not choose the feeling, but you choose what happens next."
      }
     }
    },
    "adult": {
     "title": "The head coach job",
     "place": "Youth soccer league · after practice",
     "text": "You have volunteered as an assistant coach in the children’s league for four years. Tonight Coach Haddad, who runs the league, announces that Rania, a parent who started helping this fall, will be head coach of the under-tens next season. The kids cheer. Your jaw tightens as Rania walks over, smiling.",
     "ask": "Rania is reaching out to shake your hand. What do you do?",
     "talk": "Where do you measure yourself against others at work, at church or in your family? Where has God met you in that?",
     "choices": {
      "prove": {
       "label": "Give a brief nod and resolve to run such a good practice that Coach regrets the choice",
       "impact": "Wanting to do excellent work is good. But aiming it at proving the director wrong keeps your eyes on Rania instead of the kids. The cool nod also tells her, and maybe the parents, that you are not on her side.",
       "next": "Shake her hand properly. Then choose one coaching skill to grow this season, measured against your own past, not hers.",
       "close": "Comparison steals joy from service you would otherwise love."
      },
      "cheer": {
       "label": "Shake Rania’s hand, “You’ll be great with them,” then ask Coach what would prepare you to lead",
       "impact": "Rania gets real support from the person most likely to resent her. Asking the director turns disappointment into direction. Paul encourages testing your own work rather than measuring it against someone else’s, and that is what you have done.",
       "next": "Work on what Coach names this season. Meanwhile, help Rania settle in, since she will need your four years of experience.",
       "close": "You can lead well without the title."
      },
      "water": {
       "label": "Busy yourself packing up cones before Rania reaches you",
       "impact": "Stepping away feels easier than performing gladness. But Rania notices, and so do the parents and children who are watching. Tension between two coaches can quietly color an entire season for the kids.",
       "next": "Catch Rania before she leaves: “Congratulations. I’m glad to help however I can.” Then bring the disappointment to God in prayer.",
       "close": "You do not choose the feeling, but you choose what follows."
      }
     }
    }
   }
  },
  {
   "id": "envy-toast",
   "title": "Amara’s big night",
   "place": "Family restaurant · Friday evening",
   "verse": {
    "ref": "Luke 15:31",
    "usfm": "LUK.15.31"
   },
   "text": "Your family is out to dinner because your sister Amara made the youth orchestra. Dad raises his lemonade and says, “To our star!” All night the questions have been about her audition. Nobody has asked about your week, and your smile is starting to feel stiff.",
   "ask": "Everyone lifts their glasses. What do you do?",
   "alt": "At a restaurant table, your dad happily raises a glass while your sister smiles and you hug your arms.",
   "talk": "When have you felt invisible next to a brother, sister or friend? Who could you tell?",
   "adult": "dad",
   "scene": {
    "bg": "cafe",
    "me": [
     "sad",
     "hug"
    ],
    "them": [
     [
      "dad",
      "happy",
      "raise"
     ],
     [
      "k10",
      "smile",
      "together"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "clink",
     "kind": "strong",
     "act": "tell",
     "label": "Clink glasses with Amara, then tell Dad on the drive home, “Sometimes I feel invisible next to her”",
     "impact": "You let Amara have her night, which is a real gift. Then you tell Dad the truth, so he can actually help. In Jesus’ story, the father reminds the older brother that he is always with him. Dad probably wants you to know the same thing.",
     "next": "Ask Dad if the two of you can do something together soon, just you. Tell God about the left-out feeling too.",
     "close": "Being loved is not a contest with your sister."
    },
    {
     "id": "swallow",
     "kind": "mixed",
     "act": "silent",
     "label": "Clap and smile all dinner, then keep the hurt to yourself",
     "impact": "You were kind to Amara on her big night, and that matters. But keeping the hurt inside means nobody knows it is there. Feelings that never get said usually grow, and they can make you pull away from your sister later.",
     "next": "Tonight or tomorrow, tell Mom or Dad, “I’m happy for Amara, but I felt a little left out at dinner.”",
     "close": "Your feelings are safe to say out loud."
    },
    {
     "id": "phone",
     "kind": "risky",
     "act": "phone",
     "label": "Take out your phone and play a game under the table until dinner is over",
     "impact": "Tuning out feels better than sitting there unseen. But Amara may notice you aren’t celebrating with her, and Dad may think you just don’t care. The real reason you’re upset never gets said.",
     "next": "Put the phone away and ask Amara one question about her audition. Later, tell Dad how you really felt.",
     "close": "Hiding from a feeling doesn’t make it smaller."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your family is out to dinner because your sister Amara made the youth orchestra. Dad lifts his lemonade and says, “To our star!” All night everyone has talked about her. Nobody has asked about your week. Your smile feels stiff.",
     "ask": "Everyone lifts their glasses. What do you do?",
     "talk": "When have you felt left out next to a brother, sister or friend? Who could you tell?",
     "choices": {
      "clink": {
       "label": "Clink glasses with Amara, then tell Dad later, “Sometimes I feel invisible”",
       "impact": "Amara gets her happy night. Then Dad hears the truth and can help. In Jesus’ story, a dad tells his older son that he is always close. Your dad wants you to know that too.",
       "next": "Ask Dad if you two can do something together soon. Tell God about the left-out feeling too.",
       "close": "Being loved is not a contest."
      },
      "swallow": {
       "label": "Clap and smile all dinner, then keep the hurt inside",
       "impact": "You were kind to Amara, and that matters. But nobody knows you are hurting. Feelings you never say often grow bigger.",
       "next": "Tomorrow, tell Mom or Dad, “I’m happy for Amara, but I felt left out at dinner.”",
       "close": "It is safe to say how you feel."
      },
      "phone": {
       "label": "Play a game on your phone under the table until dinner ends",
       "impact": "Tuning out feels better than feeling unseen. But Amara may think you don’t care about her big night. And nobody learns why you are upset.",
       "next": "Put the phone away and ask Amara about her audition. Later, tell Dad how you felt.",
       "close": "Hiding from a feeling doesn’t make it go away."
      }
     }
    },
    "early": {
     "title": "A party for Amara",
     "text": "Your family is out to eat. It is a party for your big sister Amara. She plays violin so well. Dad says, “To our star!” Nobody talks to you. You feel sad.",
     "ask": "Everyone lifts their cups. What do you do?",
     "talk": "When do you feel left out at home? Who can you tell?",
     "choices": {
      "clink": {
       "label": "Clink cups, then tell Dad you felt left out",
       "impact": "Amara has a happy night. Dad hears how you feel. Now he can help.",
       "next": "Ask Dad for a special time, just you two.",
       "close": "Dad loves you too, all the time."
      },
      "swallow": {
       "label": "Clap and smile, but keep the sad inside",
       "impact": "You were kind to Amara. That is good. But nobody knows you feel sad.",
       "next": "Tell Mom or Dad, “I felt left out.”",
       "close": "You can say how you feel."
      },
      "phone": {
       "label": "Play on Dad’s phone and frown",
       "impact": "You don’t want to feel sad. But Amara thinks you are not happy for her. Dad does not know why.",
       "next": "Give the phone back. Ask Amara about her violin.",
       "close": "Say the sad feeling out loud."
      }
     }
    },
    "high": {
     "text": "Your family is out to dinner because your sister Amara got a full scholarship to a music conservatory. Dad raises his glass and says, “To our star!” Every question has been about her.Nobody has asked about your week, or the shift you covered so Dad could go to her audition. Your smile is starting to hurt.",
     "ask": "Everyone raises a glass. What do you do?",
     "talk": "When have you felt unseen next to a sibling or friend who seemed to get all the attention? Who did you tell, if anyone?",
     "choices": {
      "clink": {
       "label": "Clink glasses with Amara, then tell Dad on the drive home, “Sometimes I feel invisible next to her”",
       "impact": "You let Amara have her moment without competition, which is a real gift. Then you give Dad the truth so he can respond to it. In Jesus’ parable, the father reminds the resentful older brother that he has always been with him. Dad likely wants you to hear the same.",
       "next": "Suggest something you and Dad could do together soon, just the two of you. Bring the left-out feeling to God as well.",
       "close": "Your parents’ love for your sister is not subtracted from you."
      },
      "swallow": {
       "label": "Smile and clap through dinner and keep the hurt entirely to yourself",
       "impact": "Being gracious on Amara’s night genuinely matters. But silence means nobody can respond to what you are carrying. Unspoken resentment tends to compound, and it can quietly put distance between you and your sister for years.",
       "next": "Sometime this week, tell Dad or Mom, “I’m proud of Amara. I also felt pretty overlooked at dinner.”",
       "close": "Your feelings are safe to say out loud."
      },
      "phone": {
       "label": "Pull out your phone and scroll under the table until the check comes",
       "impact": "Checking out feels better than sitting there unnoticed. But Amara may read it as indifference on a night that matters to her, and Dad may think you just don’t care. The real issue stays unsaid.",
       "next": "Put the phone face down and ask Amara one real question about the audition. Later, tell Dad what was going on.",
       "close": "Tuning out a feeling does not resolve it."
      }
     }
    },
    "adult": {
     "place": "Restaurant · Friday evening",
     "text": "Your family is out to dinner because your sister Amara has been named a partner at her firm. Dad raises his glass and says, “To our star!” All evening the talk has been about her. No one has mentioned the past year, when you drove Dad to every medical appointment while Amara was traveling. Your smile is starting to ache.",
     "ask": "Everyone raises a glass. What do you do?",
     "talk": "Where does comparison with a sibling still show up for you? How have you seen God’s faithfulness in the quieter parts of your life?",
     "choices": {
      "clink": {
       "label": "Toast Amara warmly, then tell Dad later, “Sometimes I feel invisible next to her”",
       "impact": "You give Amara her evening without competition, which is a real gift. Then you give Dad the truth so he can respond to it. In Jesus’ parable, the father reminds the older brother that he has been with him all along. Dad may want you to hear the same.",
       "next": "Suggest a meal with Dad soon, just the two of you. Bring the old ache to God too, rather than rehearsing it alone.",
       "close": "Love given to your sister is not taken from you."
      },
      "swallow": {
       "label": "Smile through dinner and keep the hurt entirely to yourself",
       "impact": "Being gracious on Amara’s night is a real kindness. But silence means no one can respond to what you carry. Unspoken resentment among adult siblings tends to compound, and it can shape holidays and decisions for years.",
       "next": "This week, tell Dad, “I’m proud of Amara. I also felt overlooked at dinner, especially after this year.”",
       "close": "Your feelings are safe to say out loud."
      },
      "phone": {
       "label": "Check your work email under the table until the bill arrives",
       "impact": "Retreating into work feels better than sitting there unseen. But Amara may read it as indifference on a night that matters to her, and Dad may think you resent her. The real issue still goes unsaid.",
       "next": "Put the phone away and ask Amara what this milestone means to her. Later, tell Dad what was really going on.",
       "close": "Tuning out a feeling does not resolve it."
      }
     }
    }
   }
  },
  {
   "id": "envy-story",
   "title": "Read out loud",
   "place": "Classroom · Thursday morning",
   "verse": {
    "ref": "Proverbs 14:30",
    "usfm": "PRO.14.30"
   },
   "text": "Mr. Lindqvist is reading Hana’s story to the class as an example of great writing. You worked on yours all weekend and thought it was your best ever. Everyone laughs at her funny ending and claps when he finishes. You stare at your own pages, and your cheeks burn.",
   "ask": "The bell is about to ring. What do you do?",
   "alt": "In a classroom, a teacher smiles while holding up a paper and a girl beside him looks pleased.",
   "talk": "When has someone else’s work made you doubt your own? What helped you keep going?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "down",
     "hold",
     "papers"
    ],
    "them": [
     [
      "teacher",
      "happy",
      "hold",
      "paper"
     ],
     [
      "k3",
      "smile",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "crumple",
     "kind": "risky",
     "act": "hide",
     "label": "Fold up your story and stuff it in the bottom of your backpack",
     "impact": "When someone else gets praised, your own work can suddenly look small. But hiding it means nobody, including you, gets to see what was good about it. Your weekend of work starts to feel wasted when it wasn’t.",
     "next": "Take it back out tonight and find two parts you’re proud of. Then ask Mr. Lindqvist what would make it even stronger.",
     "close": "Someone else’s good work doesn’t cancel yours."
    },
    {
     "id": "quit",
     "kind": "mixed",
     "act": "think",
     "label": "Clap for Hana, then quietly decide you’re just not a writer",
     "impact": "Clapping for Hana was kind, and she probably noticed. But deciding you’re not a writer turns one moment into a forever label. Comparing like this can eat away at your peace and keep you from trying again.",
     "next": "Swap the label for a question: “What did Hana do that I could try?” Then use one idea in your next story.",
     "close": "You are still learning, and learning is not losing."
    },
    {
     "id": "learn",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Tell Hana after class, “Your ending was so funny. How did you think of it?”",
     "impact": "Saying something kind to Hana turns jealousy into friendship, and asking how she did it turns it into learning. The Bible says a heart at peace brings life, and envy wears you down from the inside. You just chose peace.",
     "next": "Try one thing Hana told you in your next piece. Keep your own story too, because it still has parts worth being proud of.",
     "close": "Other people’s gifts can teach you instead of shrinking you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mr. Lindqvist reads Hana’s story to the class as an example of great writing. You worked on your story all weekend. You thought it was your best ever. Everyone laughs at Hana’s funny ending and claps. Your cheeks burn.",
     "ask": "The bell is about to ring. What do you do?",
     "talk": "When has someone else’s work made you feel your work wasn’t good? What helped?",
     "choices": {
      "crumple": {
       "label": "Fold up your story and stuff it deep in your backpack",
       "impact": "When someone else gets praised, your work can suddenly feel small. But hiding it means nobody sees what was good about it. Your hard work wasn’t wasted.",
       "next": "Tonight, take it out and find two parts you like. Ask Mr. Lindqvist how to make it even better.",
       "close": "Someone else’s good work doesn’t cancel yours."
      },
      "quit": {
       "label": "Clap for Hana, then decide you’re just not good at writing",
       "impact": "Clapping for Hana was kind. But deciding you are not a writer turns one moment into a forever label. Comparing like this steals your peace.",
       "next": "Ask yourself, “What did Hana do that I could try?” Use one idea in your next story.",
       "close": "You are still learning, and that is okay."
      },
      "learn": {
       "label": "Tell Hana, “Your ending was so funny. How did you think of it?”",
       "impact": "Being kind to Hana turns jealousy into friendship. Asking her turns it into learning. The Bible says a peaceful heart is good for you, and jealousy wears you down.",
       "next": "Try one idea from Hana in your next story. Keep your own story too, because it has good parts.",
       "close": "Other people’s gifts can help you grow."
      }
     }
    },
    "early": {
     "title": "Hana’s picture",
     "text": "Mr. Lindqvist holds up Hana’s picture for the class. It has a funny cat. Everyone claps. You made a picture too. Your cheeks feel hot.",
     "ask": "It is time to clean up. What do you do?",
     "talk": "When did you see something great a friend made? How did you feel?",
     "choices": {
      "crumple": {
       "label": "Hide your picture in your cubby",
       "impact": "You feel like your picture is not good. But your picture has good parts too. Now nobody can see them.",
       "next": "Take it out. Find one part you like.",
       "close": "Your picture still counts."
      },
      "quit": {
       "label": "Clap, then think, “I’m bad at drawing”",
       "impact": "Clapping for Hana was kind. But you are not bad at drawing. You are still learning.",
       "next": "Ask, “What can I try from Hana’s picture?”",
       "close": "Learning is not losing."
      },
      "learn": {
       "label": "Tell Hana, “I like your cat. Show me how!”",
       "impact": "Hana feels happy. She may show you her trick. You both get to learn.",
       "next": "Try Hana’s trick in your next picture.",
       "close": "Friends can help you grow."
      }
     }
    },
    "high": {
     "place": "English class · Thursday morning",
     "text": "Mr. Lindqvist is reading Hana’s personal essay aloud as a model of strong writing. You spent the whole weekend on yours and genuinely thought it was the best thing you had written. The class laughs at her closing line and applauds when he finishes. You look down at your own pages, and your face goes hot.",
     "ask": "The bell is about to ring. What do you do?",
     "talk": "When has someone else’s success made you question whether you are any good? What helped you get back to your own work?",
     "choices": {
      "crumple": {
       "label": "Fold your essay in half and shove it to the bottom of your bag",
       "impact": "When someone else is praised, your own work can suddenly look thin by comparison. But burying it means no one, including you, gets to see what was strong in it. A weekend of real effort starts to feel wasted when it was not.",
       "next": "Tonight, reread it and mark two passages you are proud of. Then ask Mr. Lindqvist for one specific way to push it further.",
       "close": "Someone else’s excellence does not cancel yours."
      },
      "quit": {
       "label": "Applaud for Hana, then quietly conclude that writing just isn’t your thing",
       "impact": "Applauding was gracious, and Hana probably noticed. But turning one comparison into a permanent verdict shuts a door you may want later. Proverbs says envy eats at a person from the inside, and this is often how it starts.",
       "next": "Replace the verdict with a question: “What is Hana doing that I could learn from?” Then try one technique in your next draft.",
       "close": "You are still becoming, and becoming is not losing."
      },
      "learn": {
       "label": "Catch Hana after class: “That last line was perfect. How did you land on it?”",
       "impact": "A sincere compliment turns jealousy into connection, and a real question turns it into growth. Proverbs describes a heart at peace as life to the whole person, and envy as something that wears it down. You just chose the first.",
       "next": "Use one thing you learn from Hana in your next draft. Keep your own essay too, because the parts that were good are still good.",
       "close": "Other people’s gifts can teach you instead of shrinking you."
      }
     }
    },
    "adult": {
     "title": "The model proposal",
     "place": "Evening class · community college",
     "text": "In your evening business writing course, Mr. Lindqvist is reading Hana’s grant proposal aloud as a model for the class. You worked on yours every night after putting the kids to bed and thought it was finally strong. The room chuckles at her opening and applauds when he finishes. Looking at your pages, you feel your face go warm.",
     "ask": "Class is about to end. What do you do?",
     "talk": "When has someone else’s success made you doubt your own abilities? Where has God reminded you of what he has given you?",
     "choices": {
      "crumple": {
       "label": "Slide your proposal into your bag and leave without looking at it again",
       "impact": "When someone else is held up as the example, your own work can suddenly look thin. But burying it means no one, including you, sees what was strong in it. Weeks of evening effort begin to feel wasted when they were not.",
       "next": "Tonight, reread it and mark two sections you are proud of. Then email Mr. Lindqvist to ask for one specific way to improve it.",
       "close": "Someone else’s excellence does not cancel yours."
      },
      "quit": {
       "label": "Applaud Hana, then quietly decide you were foolish to go back to school",
       "impact": "Applauding was gracious. But turning one comparison into a verdict on your whole return to school is a heavy conclusion from a single evening. Proverbs speaks of envy as something that eats at a person from within, and this is often how it begins.",
       "next": "Trade the verdict for a question: “What is Hana doing that I could learn?” Then try one of her techniques in your next assignment.",
       "close": "Learning late is still learning, and it is not losing."
      },
      "learn": {
       "label": "Catch Hana after class: “Your opening was excellent. How did you approach it?”",
       "impact": "A sincere compliment turns envy into connection, and a real question turns it into growth. Proverbs describes a heart at peace as giving life to the body, while envy wears it down. You have chosen peace, and possibly a study partner.",
       "next": "Apply one thing you learn from Hana to your next draft. Keep your own proposal too, because what was good in it is still good.",
       "close": "Other people’s gifts can teach you instead of shrinking you."
      }
     }
    }
   }
  },
  {
   "id": "envy-trickshot",
   "title": "The new kid’s trick shot",
   "place": "Neighborhood court · Saturday afternoon",
   "verse": {
    "ref": "Ephesians 2:10",
    "usfm": "EPH.2.10"
   },
   "text": "Everyone on your street used to come to you for trick shots. Today the new kid, Kaito, sinks one from behind the bench, and the whole group rushes over to him. Then you make your best spin shot, and nobody turns around. Your hands feel tight on the ball.",
   "ask": "Kaito is passing the ball back your way. What do you do?",
   "alt": "On a basketball court by a brick wall, a curly-haired boy laughs and holds out a ball while you stand stiff and annoyed.",
   "talk": "What is something you’re good at? How do you feel when someone else is good at it too?",
   "scene": {
    "bg": "brick",
    "me": [
     "annoyed",
     "tense"
    ],
    "them": [
     [
      "k9",
      "laugh",
      "offer",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "home",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “I have to go,” and head home early to practice by yourself",
     "impact": "Practicing is a good thing, and leaving kept you from saying something you’d regret. But going home turns Kaito into a rival before he is even a friend. You miss a fun afternoon because of one moment.",
     "next": "Next time, stay and say, “Nice shot. Want to see mine?” Practicing alone can wait until later.",
     "close": "There is room on the court for more than one good player."
    },
    {
     "id": "swap",
     "kind": "strong",
     "act": "share",
     "label": "Catch the ball and say, “How did you do that? I’ll show you my spin shot”",
     "impact": "Trading tricks turns a contest into a game you both win. Kaito is new and probably wants friends. The Bible says God made each person on purpose, with good things to do, so his skill doesn’t take away from yours.",
     "next": "Teach Kaito your spin shot and practice his until you get it. Maybe invite him to play again next Saturday.",
     "close": "Your gifts are still yours when someone else has gifts too."
    },
    {
     "id": "lucky",
     "kind": "risky",
     "act": "grab",
     "label": "Grab the ball and say, “Lucky shot. Let’s play a real game now”",
     "impact": "It stings when people forget what you can do, so wanting the spotlight back makes sense. But calling his shot lucky could make Kaito, the new kid, feel unwelcome. The group might notice too.",
     "next": "Toss the ball back and say, “Okay, that was actually amazing. Do it again.” It’s not too late to start over.",
     "close": "Letting someone else shine doesn’t dim you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Everyone on your street used to come to you for trick shots. Today the new kid, Kaito, makes one from behind the bench. The whole group runs over to him. A minute later you make your best spin shot, and nobody looks.",
     "ask": "Kaito passes the ball back to you. What do you do?",
     "talk": "What is something you are good at? How do you feel when someone else is good at it too?",
     "choices": {
      "home": {
       "label": "Say, “I have to go,” and go home to practice alone",
       "impact": "Practicing is good, and leaving kept you from saying something mean. But Kaito becomes a rival before he is a friend. You miss a fun afternoon.",
       "next": "Next time, stay and say, “Nice shot. Want to see mine?”",
       "close": "There is room on the court for more than one good player."
      },
      "swap": {
       "label": "Catch the ball and say, “How did you do that? I’ll show you my spin shot”",
       "impact": "Trading tricks turns a contest into a game you both win. Kaito is new and wants friends. The Bible says God made each of us on purpose, so his skill does not take away yours.",
       "next": "Teach Kaito your spin shot and practice his. Invite him to play next Saturday.",
       "close": "Your gifts are still yours when others have gifts too."
      },
      "lucky": {
       "label": "Grab the ball and say, “Lucky shot. Let’s play a real game”",
       "impact": "It hurts when people forget what you can do. But calling it lucky makes Kaito feel unwelcome. He is new, and that is hard.",
       "next": "Toss the ball back and say, “Okay, that was amazing. Do it again.”",
       "close": "Letting someone else shine doesn’t make you dim."
      }
     }
    },
    "early": {
     "title": "Kaito’s bounce trick",
     "place": "Playground · recess",
     "text": "Kaito is new. He can bounce the ball between his legs. All the kids run to watch him. You do your best trick, but nobody looks. You feel grumpy.",
     "ask": "Kaito holds out the ball. What do you do?",
     "talk": "What are you good at? How do you feel when a friend is good at it too?",
     "choices": {
      "home": {
       "label": "Walk away to play by yourself",
       "impact": "You did not say mean words. That is good. But you miss the fun. Kaito still needs a friend.",
       "next": "Next time, stay and say, “Cool trick!”",
       "close": "There is room for lots of good players."
      },
      "swap": {
       "label": "Say, “Show me your trick. I’ll show you mine”",
       "impact": "Now you both learn a new trick. Kaito feels welcome. God made you both good at things.",
       "next": "Play together again tomorrow.",
       "close": "God made you good at things too."
      },
      "lucky": {
       "label": "Grab the ball and say, “That was just luck”",
       "impact": "You want the kids to look at you. But Kaito feels sad. He is new here.",
       "next": "Give the ball back. Say, “That was cool.”",
       "close": "Let your friends shine too."
      }
     }
    },
    "high": {
     "place": "Park court · Saturday afternoon",
     "text": "For years you have been the one people on this court call for trick shots. Today Kaito, who moved in down the street last month, banks one in from behind the bench, and everyone mobs him. A minute later you hit your cleanest spin shot all summer, and nobody turns around. Your grip tightens on the ball.",
     "ask": "Kaito tosses the ball back your way. What do you do?",
     "talk": "What do you consider yours, a skill or a role people know you for? How do you respond when someone new is good at it too?",
     "choices": {
      "home": {
       "label": "Say, “I’ve got to head out,” and go shoot alone at home for the rest of the day",
       "impact": "Putting in extra reps is good, and leaving kept you from saying something petty. But walking off casts Kaito as a rival before he has had the chance to be a friend. One bruised moment costs you an afternoon with people you like.",
       "next": "Next time, stay and say, “Okay, that was nice. Want to trade shots?” The solo practice can still happen later.",
       "close": "A court has room for more than one good player."
      },
      "swap": {
       "label": "Catch it and say, “How did you do that? Trade you for my spin shot”",
       "impact": "Trading skills turns a contest into a collaboration you both gain from. Kaito is new and almost certainly wants in. Ephesians describes each person as God’s handiwork, made for good things, so his talent subtracts nothing from yours.",
       "next": "Teach him your spin shot and drill his until it clicks. Invite him to the Saturday run next week.",
       "close": "Your gifts remain yours when someone else has gifts too."
      },
      "lucky": {
       "label": "Snag the ball and say, “Lucky bounce. Let’s run an actual game”",
       "impact": "It stings to be overlooked for the thing people know you for, so taking the spotlight back is tempting. But dismissing his shot tells the new guy he is not welcome, and others on the court will probably pick up on it.",
       "next": "Toss it back and own it: “Fine, that was legit. Do it again.” A reset now costs almost nothing.",
       "close": "Letting someone else shine does not dim you."
      }
     }
    },
    "adult": {
     "place": "Park court · Saturday morning",
     "text": "For years you have been the one at the Saturday pickup game known for impossible shots. This morning Kaito, a new neighbor, banks one in from behind the bench, and the whole group crowds around him laughing. A minute later you sink a shot you are proud of, and no one notices. You are surprised by how much it bothers you.",
     "ask": "Kaito tosses the ball back to you. What do you do?",
     "talk": "Where has part of your identity been tied to being the best at something? How do you respond when someone else arrives with the same gift?",
     "choices": {
      "home": {
       "label": "Say, “I need to get going,” and leave the game early",
       "impact": "Leaving kept you from saying something petty, which is wise. But it casts a new neighbor as a rival before he has had a chance to become a friend. One bruised moment ends a morning you usually enjoy.",
       "next": "Next week, stay and say, “That was a great shot. Want to trade a few?” A new player can make the game better for everyone.",
       "close": "A court has room for more than one good player."
      },
      "swap": {
       "label": "Catch it and say, “How did you do that? Trade you for my spin shot”",
       "impact": "Trading skills turns a contest into friendship, and Kaito is new and likely hoping to fit in. Ephesians describes each person as God’s handiwork, made for good purposes, so his ability takes nothing from yours.",
       "next": "Trade a few shots and ask about his family and where he moved from. Invite him back next Saturday.",
       "close": "Your gifts remain yours when someone else has gifts too."
      },
      "lucky": {
       "label": "Take the ball and say, “Nice luck. Let’s get a real game going”",
       "impact": "Being overlooked for what you are known for stings, so reclaiming the spotlight is tempting. But dismissing his shot tells a new neighbor he is not quite welcome, and the regulars may notice the edge in your voice.",
       "next": "Toss it back and say, “Okay, that was legitimately great. Do it again.” A quick reset costs almost nothing.",
       "close": "Letting someone else shine does not dim you."
      }
     }
    }
   }
  },
  {
   "id": "envy-picked",
   "title": "Kofi again",
   "place": "Youth group · Sunday evening",
   "verse": {
    "ref": "John 21:21–22",
    "usfm": "JHN.21.21-22"
   },
   "text": "Mr. Akande asks Kofi to lead the closing prayer, the third week in a row. Kofi also got picked to play Peter in the skit. You raised your hand both times. As everyone bows their heads, the only prayer in your mind is, “Why him?”",
   "ask": "Kofi starts to pray. What do you do?",
   "alt": "In a church room, a youth leader smiles and gestures while a boy with glasses folds his hands to pray.",
   "talk": "When have you felt passed over at church, school or home? What did you do with that feeling?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "leader",
      "smile",
      "half"
     ],
     [
      "k11",
      "neutral",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "ask",
     "kind": "strong",
     "act": "tell",
     "label": "Pray along with Kofi, then ask Mr. Akande after, “Could I lead the prayer sometime?”",
     "impact": "Praying along puts your heart with the group instead of against Kofi. Asking Mr. Akande is honest and fair, and he may not know you want a turn. When Peter asked Jesus about another disciple, Jesus told him to focus on following him.",
     "next": "If Mr. Akande says yes, think about what you want to pray. If you still feel jealous of Kofi, tell God and ask for help being glad for him.",
     "close": "Following Jesus is your path, not a race against Kofi."
    },
    {
     "id": "stop",
     "kind": "mixed",
     "act": "silent",
     "label": "Bow your head politely and decide never to raise your hand again",
     "impact": "Staying respectful during the prayer was a good choice. But giving up on raising your hand means nobody knows you want to serve. Mr. Akande might think you are not interested, and you miss chances you would enjoy.",
     "next": "Keep raising your hand, and tell Mr. Akande, “I’d really like a turn sometime.” Ask God to help you be patient.",
     "close": "Your chance to serve is still coming."
    },
    {
     "id": "count",
     "kind": "risky",
     "act": "worry",
     "label": "Keep your eyes open and count every time Kofi has been picked this month",
     "impact": "Feeling passed over is real, so keeping track feels fair. But counting turns Kofi into a rival and turns youth group into a scoreboard. The jealousy grows bigger the more you feed it.",
     "next": "Close your eyes and pray, “God, I’m jealous of Kofi. Help me follow you, not compare.” Then ask Mr. Akande about a turn.",
     "close": "Keeping score usually makes the hurt bigger."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mr. Akande asks Kofi to lead the closing prayer, the third week in a row. Kofi also got to be Peter in the skit. You raised your hand both times. As everyone bows, all you can think is, “Why him?”",
     "ask": "Kofi starts to pray. What do you do?",
     "talk": "When have you felt passed over at church, school or home? What did you do?",
     "choices": {
      "ask": {
       "label": "Pray along, then ask Mr. Akande, “Could I lead the prayer sometime?”",
       "impact": "Praying along keeps your heart with the group. Asking is fair, and Mr. Akande may not know you want a turn. Jesus once told Peter to stop comparing and just follow him.",
       "next": "If he says yes, think about what to pray. If you still feel jealous, ask God to help you be glad for Kofi.",
       "close": "Follow Jesus, not the scoreboard."
      },
      "stop": {
       "label": "Bow your head and decide never to raise your hand again",
       "impact": "Staying respectful was a good choice. But if you stop raising your hand, nobody knows you want to help. You might miss turns you would enjoy.",
       "next": "Keep raising your hand. Tell Mr. Akande, “I’d like a turn sometime.”",
       "close": "Your turn to serve is still coming."
      },
      "count": {
       "label": "Keep your eyes open and count every time Kofi got picked",
       "impact": "Feeling passed over is hard, so counting feels fair. But it turns Kofi into a rival. The jealous feeling gets bigger the more you count.",
       "next": "Close your eyes and pray, “God, I’m jealous. Help me follow you.” Then ask Mr. Akande about a turn.",
       "close": "Keeping score makes the hurt bigger."
      }
     }
    },
    "early": {
     "place": "Sunday school · Sunday morning",
     "text": "Mr. Akande picks Kofi to say the prayer again. You wanted a turn. You had your hand up high. You think, “Why always Kofi?”",
     "ask": "Kofi starts to pray. What do you do?",
     "talk": "When did you wish it was your turn? What did you do?",
     "choices": {
      "ask": {
       "label": "Pray too, then ask for a turn next time",
       "impact": "You pray with your friends. Mr. Akande learns you want a turn. Jesus wants you to follow him.",
       "next": "Think of what you will say when it is your turn.",
       "close": "Your job is to follow Jesus."
      },
      "stop": {
       "label": "Bow your head and think, “I won’t try again”",
       "impact": "You were quiet and kind. But now nobody knows you want a turn. You might miss your chance.",
       "next": "Keep your hand up next time. Ask for a turn.",
       "close": "Your turn will come."
      },
      "count": {
       "label": "Peek and count Kofi’s turns",
       "impact": "It feels fair to count. But the jealous feeling gets bigger. You miss the prayer.",
       "next": "Close your eyes. Say, “God, help me not be jealous.”",
       "close": "Counting makes the sad feeling grow."
      }
     }
    },
    "high": {
     "text": "Mr. Akande asks Kofi to lead the closing prayer, the third week straight. Kofi was also just named a student leader for the spring mission trip, a role you applied for. As everyone bows their heads, the only thing running through your mind is, “Why him, again?”",
     "ask": "Kofi begins to pray. What do you do?",
     "talk": "Where are you most tempted to compare your spiritual life or your opportunities with someone else’s? What does following Jesus look like there?",
     "choices": {
      "ask": {
       "label": "Pray along, then ask Mr. Akande afterward, “Is there a way I can lead or serve more?”",
       "impact": "Joining the prayer puts your heart with the group rather than against Kofi. Asking directly is honest, and Mr. Akande may not know how much you want to serve. When Peter asked Jesus what would happen to another disciple, Jesus redirected him to his own call to follow.",
       "next": "Listen to whatever Mr. Akande suggests, even if it is a smaller role. Pray for Kofi as he leads the trip, which is surprisingly hard to do while resenting someone.",
       "close": "Your calling is not a contest with Kofi’s."
      },
      "stop": {
       "label": "Bow your head respectfully and decide you’re done volunteering for anything",
       "impact": "Staying respectful during the prayer was right. But withdrawing from every opportunity quietly punishes yourself and leaves Mr. Akande thinking you are not interested. The hurt is real, but this lets it make your decisions for you.",
       "next": "Keep showing up and stay willing. Tell Mr. Akande plainly, “I’d really like to grow in leadership. What would help?”",
       "close": "Being passed over once is not being passed over forever."
      },
      "count": {
       "label": "Keep your eyes open and mentally tally everything Kofi has been chosen for this year",
       "impact": "Feeling overlooked is real, so keeping track feels like justice. But a running tally turns a friend into a rival and youth group into a ranking. Envy tends to grow in exact proportion to the attention you feed it.",
       "next": "Close your eyes and pray honestly: “I’m jealous of Kofi. Help me follow you instead of watching him.” Then talk to Mr. Akande.",
       "close": "Keeping score rarely leads anywhere good."
      }
     }
    },
    "adult": {
     "place": "Church fellowship hall · Sunday evening",
     "text": "At the small group leaders’ meeting, Mr. Akande, the director, asks Kofi to open in prayer again, and then announces that Kofi will teach the new adult class this spring. You had mentioned your interest in teaching it twice. As everyone bows their heads, you notice the only prayer forming in you is, “Why him?”",
     "ask": "Kofi begins to pray. What do you do?",
     "talk": "Where do you compare your calling or opportunities with someone else’s? What has helped you return to your own path?",
     "choices": {
      "ask": {
       "label": "Pray along sincerely, then ask afterward, “Is there a place you could see me teaching or leading?”",
       "impact": "Praying along aligns your heart with the group instead of against a brother in Christ. Asking directly is honest, and the leader may not grasp how much this matters to you. When Peter asked about another disciple’s future, Jesus turned him back to his own call.",
       "next": "Receive whatever he suggests with an open hand, even if it is smaller. Pray for Kofi’s class by name this week.",
       "close": "Your calling is not a contest with anyone else’s."
      },
      "stop": {
       "label": "Bow your head politely and quietly resolve to stop offering to serve",
       "impact": "Staying gracious in the moment was right. But withdrawing your willingness lets the hurt make your decisions. Your leaders may simply conclude you are not interested, and the church loses gifts you were meant to share.",
       "next": "Stay available and say plainly, “Teaching is something I’d love to grow in. What would help?” Then ask God for patience.",
       "close": "Being passed over once is not being passed over forever."
      },
      "count": {
       "label": "Keep your eyes open and run through every role Kofi has been given this year",
       "impact": "Feeling overlooked is real, so keeping track feels like fairness. But a mental ledger turns a fellow believer into a rival and the church into a ranking. Envy tends to grow with the attention it is given.",
       "next": "Close your eyes and pray honestly: “I’m envious of Kofi. Help me follow you instead of watching him.” Then talk with your leader.",
       "close": "Keeping score rarely leads anywhere good."
      }
     }
    }
   }
  },
  {
   "id": "envy-ribbon",
   "title": "The blue ribbon",
   "place": "Science fair · Tuesday evening",
   "verse": {
    "ref": "1 Peter 2:1",
    "usfm": "1PE.2.1"
   },
   "text": "Leilani’s water filter project just won first place, and your solar oven got an honorable mention. Your friend Bruno leans over and whispers, “Bet her dad built it. He’s an engineer.” You don’t know, but part of you wants it to be true. Your stomach feels sour.",
   "ask": "Bruno is waiting for you to agree. What do you do?",
   "alt": "In a science room, a girl happily holds up a paper while a boy beside you smirks and talks.",
   "talk": "Have you ever wanted to believe something bad about someone who did better than you? What helped you stop?",
   "scene": {
    "bg": "lab",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k8",
      "happy",
      "hold",
      "paper"
     ],
     [
      "k1",
      "smirk",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "nod",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Nod and whisper back, “Yeah, probably”",
     "impact": "When you’re disappointed, a reason that makes someone else’s win smaller can feel good. But agreeing helps a rumor start, and you don’t know if it’s true. Leilani could end up hurt by something that isn’t real.",
     "next": "Tell Bruno, “Actually, I don’t know that. Let’s not say it.” Then go look at her project for real.",
     "close": "Envy makes it easy to believe the worst."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Say nothing and wander off to look at other projects",
     "impact": "You didn’t join in, and that matters. But Bruno might take your silence as a yes and say it to someone else. The jealous feeling also stays with you, unspoken.",
     "next": "Go back and say, “I don’t think we should guess about that.” Later, tell God you were jealous of Leilani.",
     "close": "Not joining in is good. Speaking up is better."
    },
    {
     "id": "earned",
     "kind": "strong",
     "act": "calm",
     "to": 1,
     "label": "Say, “I saw her working on it at lunch. I think she earned it,” and go congratulate her",
     "impact": "You stop a rumor before it starts, even while you feel a little jealous. Congratulating Leilani is a real gift to her. The Bible talks about putting away envy and unkind talk, and you just did both at once.",
     "next": "Ask Leilani how her filter works. You might learn something for next year’s project.",
     "close": "Being fair to someone is still right when you wish you had won."
    }
   ],
   "levels": {
    "upper": {
     "text": "Leilani’s water filter project won first place. Your solar oven got an honorable mention. Your friend Bruno whispers, “Bet her dad built it. He’s an engineer.” You don’t know if that’s true. Part of you wants it to be.",
     "ask": "Bruno waits for you to agree. What do you do?",
     "talk": "Have you ever wanted to think something bad about someone who did better than you? What helped?",
     "choices": {
      "nod": {
       "label": "Nod and whisper, “Yeah, probably”",
       "impact": "When you’re disappointed, a reason to make her win smaller feels good. But agreeing helps start a rumor. You don’t know if it’s true, and Leilani could get hurt.",
       "next": "Tell Bruno, “Actually, I don’t know that. Let’s not say it.” Then go see her project.",
       "close": "Jealousy makes it easy to believe the worst."
      },
      "quiet": {
       "label": "Say nothing and walk off to see other projects",
       "impact": "You didn’t join in, and that matters. But Bruno may think you agree and tell others. Your jealous feeling stays inside too.",
       "next": "Go back and say, “Let’s not guess about that.” Later, tell God you felt jealous.",
       "close": "Not joining in is good. Speaking up is better."
      },
      "earned": {
       "label": "Say, “I saw her working on it at lunch. She earned it,” and congratulate her",
       "impact": "You stop a rumor before it starts. Congratulating Leilani is kind, even when you feel jealous. The Bible says to put away jealousy and unkind talk.",
       "next": "Ask Leilani how her filter works. You might get ideas for next year.",
       "close": "Being fair is right, even when you wish you had won."
      }
     }
    },
    "early": {
     "text": "Leilani’s volcano wins the blue ribbon. You made a volcano too. Your friend Bruno says, “Her dad made it for her.” You don’t know if that is true.",
     "ask": "Bruno looks at you. What do you do?",
     "talk": "Did you ever want to say something mean about a winner? Why?",
     "choices": {
      "nod": {
       "label": "Nod and say, “Yeah, her dad made it”",
       "impact": "You feel sad you didn’t win. But now you said something that may not be true. That can hurt Leilani.",
       "next": "Say, “Wait, I don’t know that. Let’s not say it.”",
       "close": "Only say what you know is true."
      },
      "quiet": {
       "label": "Say nothing and walk away",
       "impact": "You did not say the mean thing. That is good. But Bruno may say it to other kids.",
       "next": "Go back and say, “Let’s not say that.”",
       "close": "Speaking up is even better."
      },
      "earned": {
       "label": "Say, “She worked hard,” and tell Leilani, “Good job!”",
       "impact": "Leilani feels happy. Bruno may stop saying it. You were fair, even when you felt jealous.",
       "next": "Ask Leilani how her volcano works.",
       "close": "Be fair, even when you feel jealous."
      }
     }
    },
    "high": {
     "place": "Regional science fair · Saturday afternoon",
     "text": "Leilani’s water filtration project just took first at regionals, and yours got an honorable mention. Bruno leans over and mutters, “Her dad’s an engineer. You really think she built that herself?” You have no idea, but part of you would like it to be true, because then your result would sting less.",
     "ask": "Bruno is waiting for you to back him up. What do you do?",
     "talk": "When have you been tempted to explain away someone else’s success? What was underneath that impulse?",
     "choices": {
      "nod": {
       "label": "Shrug and murmur, “Yeah, it does look kind of professional”",
       "impact": "When you are disappointed, a theory that shrinks someone else’s win can feel like relief. But agreeing gives a rumor its second voice, and you have no evidence. Leilani could carry a reputation she did nothing to earn, all because of envy.",
       "next": "Walk it back now: “Honestly, I don’t know that. We shouldn’t say it.” Then go look at her project with real curiosity.",
       "close": "Envy makes the worst explanation feel the most believable."
      },
      "quiet": {
       "label": "Say nothing and drift off to look at the other projects",
       "impact": "You did not join in, which counts. But silence often reads as agreement, and Bruno may repeat it to someone else. Meanwhile the envy you felt goes unexamined, which makes it easier to act on next time.",
       "next": "Circle back to Bruno: “I don’t think we should speculate about that.” Later, be honest with God about what you felt.",
       "close": "Not joining in is good. Speaking up is better."
      },
      "earned": {
       "label": "Say, “I watched her prototype it at lunch for weeks,” then go congratulate her",
       "impact": "You stop a rumor at its source while you are still stinging, which takes real integrity. Congratulating Leilani is a costly kindness. Peter tells believers to put away envy and slander together, and you have just done both.",
       "next": "Ask Leilani to walk you through her design. You may pick up something that strengthens your project next year.",
       "close": "Fairness counts most when you wish you had won."
      }
     }
    },
    "adult": {
     "title": "The innovation award",
     "place": "Company lab · Friday afternoon",
     "text": "Your colleague Leilani just received the company’s innovation award for a filtration design, and your project was mentioned in passing. Bruno, from your team, leans over and says quietly, “Her mentor is on the committee. Draw your own conclusions.” You know nothing about that, yet part of you would like it to be true.",
     "ask": "Bruno is waiting for you to agree. What do you do?",
     "talk": "When have you been tempted to explain away someone else’s success? What was underneath that impulse?",
     "choices": {
      "nod": {
       "label": "Raise an eyebrow and say, “That would explain a lot”",
       "impact": "After a disappointing result, a theory that shrinks a colleague’s win can feel like relief. But agreeing gives a rumor its second voice, and you have no evidence. In a workplace, that kind of talk can follow Leilani for years.",
       "next": "Walk it back now: “Honestly, I don’t know that. Let’s not go there.” Then take a real look at her design.",
       "close": "Envy makes the worst explanation feel the most believable."
      },
      "quiet": {
       "label": "Give a noncommittal smile and head back to your desk",
       "impact": "You did not add to it, which counts. But a silent smile can read as agreement, and Bruno may repeat it elsewhere. The envy you felt also goes unexamined, which makes it easier to act on later.",
       "next": "Find Bruno later: “I’d rather we not speculate about Leilani’s award.” Then be honest with God about what you felt.",
       "close": "Not joining in is good. Speaking up is better."
      },
      "earned": {
       "label": "Say, “I’ve seen how hard she worked on it,” then go congratulate Leilani",
       "impact": "You stop a rumor at its source while you are still disappointed, which takes integrity. Congratulating Leilani is a costly kindness. Peter urges believers to set aside envy and slander together, and you have done both.",
       "next": "Ask Leilani to walk you through her design. It may sharpen your own next project.",
       "close": "Fairness counts most when you wish you had won."
      }
     }
    }
   }
  },
  {
   "id": "envy-cousin",
   "title": "Clapping through the wall",
   "place": "Your bedroom · Saturday evening",
   "verse": {
    "ref": "1 Samuel 16:7",
    "usfm": "1SA.16.7"
   },
   "text": "Your cousin Valentina is visiting, and all afternoon the grown-ups have laughed at her stories and asked her to play piano. You slipped into your room and shut the door. Through the wall you hear everyone clapping again. Your eyes sting, and you aren’t sure why.",
   "ask": "Nobody has noticed you’re gone yet. What do you do?",
   "alt": "In a bedroom at night, you sit alone hugging your arms under a soft light.",
   "talk": "Is there someone who makes you feel invisible without meaning to? Where do you feel seen by God?",
   "adult": "mom",
   "scene": {
    "bg": "room",
    "me": [
     "sad",
     "hug"
    ],
    "them": [],
    "extra": "light"
   },
   "choices": [
    {
     "id": "stay",
     "kind": "risky",
     "act": "hide",
     "label": "Stay in your room all night and see how long it takes anyone to notice",
     "impact": "Feeling left out hurts, and wanting someone to come find you makes sense. But staying hidden usually makes you feel more alone, not less. When someone finally notices, you might be too upset to enjoy the rest of the visit.",
     "next": "Go find Mom and say, “I feel kind of invisible tonight.” She can help, but only if she knows.",
     "close": "People can’t comfort a hurt they can’t see."
    },
    {
     "id": "pray",
     "kind": "strong",
     "act": "pray",
     "label": "Tell God, “I feel left out and jealous,” then go back and sit next to Valentina",
     "impact": "Telling God the truth helps you breathe again. The Bible says people notice what’s on the outside, but God looks at the heart, and he sees yours right now. Going back out gives you a chance to enjoy your cousin instead of competing with her.",
     "next": "Ask Valentina to teach you a few notes on the piano, or show her something you like to do. Later, tell Mom how the day felt.",
     "close": "God sees you, even when the room is looking somewhere else."
    },
    {
     "id": "corner",
     "kind": "mixed",
     "act": "read",
     "label": "Go back out, but sit in the corner with a book and keep to yourself",
     "impact": "Coming back out is a good step, and nobody has to worry about where you went. But sitting apart keeps the left-out feeling going. Valentina might even think you don’t like her.",
     "next": "Put the book down for a few minutes and ask Valentina a question, like what song she likes playing most.",
     "close": "Coming back is good. Joining in is even better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your cousin Valentina is visiting. All afternoon the grown-ups have laughed at her stories and asked her to play piano. You went to your room and shut the door. Through the wall, you hear everyone clapping again. Your eyes sting.",
     "ask": "Nobody has noticed you are gone. What do you do?",
     "talk": "Has someone ever made you feel invisible without meaning to? When do you feel seen by God?",
     "choices": {
      "stay": {
       "label": "Stay in your room all night to see who notices",
       "impact": "Feeling left out hurts, and wanting someone to find you makes sense. But hiding usually makes you feel more alone. You might miss the rest of the visit.",
       "next": "Find Mom and say, “I feel kind of invisible tonight.” She can help if she knows.",
       "close": "People can’t help a hurt they can’t see."
      },
      "pray": {
       "label": "Tell God, “I feel left out and jealous,” then go sit by Valentina",
       "impact": "Telling God the truth helps you calm down. The Bible says people look at the outside, but God looks at the heart. He sees you right now.",
       "next": "Ask Valentina to show you some piano notes. Later, tell Mom how the day felt.",
       "close": "God sees you, even when others are looking away."
      },
      "corner": {
       "label": "Go back out, but read a book in the corner by yourself",
       "impact": "Coming back out is a good step. But sitting apart keeps the left-out feeling going. Valentina might think you don’t like her.",
       "next": "Put the book down and ask Valentina what song she likes to play best.",
       "close": "Coming back is good. Joining in is better."
      }
     }
    },
    "early": {
     "text": "Your cousin Valentina is visiting. Everyone claps when she plays piano. Nobody looks at you. You go to your room. You hear clapping again. You feel sad.",
     "ask": "You are alone in your room. What do you do?",
     "talk": "When do you feel left out? What helps you feel better?",
     "choices": {
      "stay": {
       "label": "Stay in your room so they miss you",
       "impact": "You want someone to find you. That makes sense. But hiding makes you feel more alone.",
       "next": "Go find Mom. Say, “I feel left out.”",
       "close": "Tell someone when you feel sad."
      },
      "pray": {
       "label": "Tell God you feel sad, then go sit by Valentina",
       "impact": "God hears you. God sees your heart. Now you can have fun with your cousin.",
       "next": "Ask Valentina to show you a song.",
       "close": "God always sees you."
      },
      "corner": {
       "label": "Go back out, but sit alone with a book",
       "impact": "Coming back is good. But you still feel left out. Valentina thinks you don’t like her.",
       "next": "Ask Valentina, “What song do you like?”",
       "close": "Joining in helps the sad go away."
      }
     }
    },
    "high": {
     "place": "Your bedroom · Saturday night",
     "text": "Your cousin Valentina is in town, and all day the family has hung on her every story and asked her to play piano. She is funny and easy to love, which somehow makes it worse. You slipped off to your room a while ago. Through the wall comes more applause. Your eyes sting, and you feel a little silly about it.",
     "ask": "No one seems to have noticed you left. What do you do?",
     "talk": "Who makes you feel overlooked without meaning to? What does it mean to you that God looks at the heart?",
     "choices": {
      "stay": {
       "label": "Stay in your room for the rest of the night and see who eventually comes looking",
       "impact": "Feeling eclipsed is real, and wanting someone to come find you is understandable. But disappearing as a test usually deepens the loneliness. If no one comes quickly, you may read it as proof of something that is not true.",
       "next": "Find Mom and say it directly: “I’m happy she’s here, but I feel kind of invisible tonight.” She can help only if she knows.",
       "close": "People cannot comfort a hurt they cannot see."
      },
      "pray": {
       "label": "Tell God honestly, “I’m jealous and I feel invisible,” then go back and sit beside Valentina",
       "impact": "Naming it to God lets the pressure out. In Samuel, God reminds his prophet that people see the outside while he looks at the heart, and he sees yours right now. Going back out lets you enjoy your cousin rather than measuring yourself against her.",
       "next": "Ask Valentina to show you a few chords, or share something you love doing. Later, talk to Mom about how the day felt.",
       "close": "God sees you, even when every eye in the room is somewhere else."
      },
      "corner": {
       "label": "Rejoin the family, but stay on your phone in the corner chair",
       "impact": "Coming back out is a real step, and it spares everyone wondering where you went. But sitting on the edge keeps the left-out feeling running. Valentina may also take your distance personally.",
       "next": "Put the phone away for ten minutes and ask Valentina something real, like what she is working on right now.",
       "close": "Coming back is good. Joining in is better."
      }
     }
    },
    "adult": {
     "place": "Guest bedroom · Thanksgiving evening",
     "text": "At your mother’s house for Thanksgiving, your cousin Valentina has been the center of attention all day: the new job, the funny stories, the piano after dinner. She is warm and generous, which somehow makes it harder. You stepped into the guest room to answer an email and have not gone back. Through the wall you hear more applause.",
     "ask": "No one has come looking for you yet. What do you do?",
     "talk": "Who in your family or circle makes you feel overlooked without meaning to? What difference does it make that God looks at the heart?",
     "choices": {
      "stay": {
       "label": "Stay in the guest room and keep working until people start leaving",
       "impact": "Feeling eclipsed at a family gathering is real, and retreating feels safer than sitting in it. But withdrawing usually deepens the isolation. You also miss time with relatives you may not see again until next year.",
       "next": "Find Mom and say, “I’m glad Valentina is here. I also feel a little invisible today.” Then go back in.",
       "close": "People cannot comfort a hurt they cannot see."
      },
      "pray": {
       "label": "Pray honestly, “I’m envious and I feel overlooked,” then go sit beside Valentina",
       "impact": "Naming it to God releases the pressure. In Samuel, God reminds his prophet that people look at appearances while he looks at the heart, and he sees yours now. Going back lets you enjoy your cousin instead of ranking yourself against her.",
       "next": "Ask Valentina about her new job with real curiosity. Later, tell Mom or a close friend how the day felt.",
       "close": "God sees you, even when every eye in the room is elsewhere."
      },
      "corner": {
       "label": "Return to the living room, but stay on your phone in the corner chair",
       "impact": "Coming back is a real step, and it spares your family wondering where you went. But staying on the edge keeps the left-out feeling going, and Valentina may take your distance personally.",
       "next": "Put the phone away for a while and ask Valentina something real, like what she is enjoying most about her new job.",
       "close": "Coming back is good. Joining in is better."
      }
     }
    }
   }
  }
 ]
});
