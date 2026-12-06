/* ChoiceLabs — Humility and pride (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js humility */
CRData.pack({
 "topic": "humility",
 "scenarios": [
  {
   "id": "humility-recliner",
   "title": "The comfy chair",
   "place": "Living room · family movie night",
   "verse": {
    "ref": "Luke 14:10–11",
    "usfm": "LUK.14.10-11"
   },
   "text": "Family movie night has started, and you got to the big soft recliner first. Then Grandma comes in slowly, holding her tea. The only seat left is the hard chair by the door. You just got the blanket tucked around your feet the way you like it.",
   "ask": "Grandma is looking for a seat. What do you do?",
   "alt": "In a living room, Grandma stands with a gentle smile while you sit with your hand on your chin, thinking.",
   "talk": "When is it hard for you to give up the best spot? Who has given up something good so that you could have it?",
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
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "called",
     "kind": "risky",
     "act": "ignore",
     "label": "Say, “I called it first,” and keep your eyes on the screen",
     "impact": "You did get there first, and wanting to keep a cozy spot is normal. But Grandma might sit stiffly on the hard chair for two hours without a word of complaint. “First come” is fair, but fair isn’t the only thing that makes a family warm.",
     "next": "It isn’t too late. Pause the movie and say, “Grandma, take the recliner. I’ll grab a pillow for the floor.”",
     "close": "Getting there first doesn’t mean you have to keep it."
    },
    {
     "id": "offer",
     "kind": "strong",
     "act": "kind",
     "label": "Hop up and say, “Grandma, you take this one,” then settle on the floor with your blanket",
     "impact": "Grandma gets a seat that is easy on her back, and you still get a cozy spot. Jesus once told a story about choosing the lower seat, and this is what it can look like at home. Doing it without a fuss is part of what makes it kind.",
     "next": "If Grandma says, “Oh, I’m fine,” smile and say, “I like the floor anyway.” Then hand her the blanket too.",
     "close": "The lower seat can still be a happy one."
    },
    {
     "id": "sigh",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Get up with a loud sigh and say, “Fine, Grandma, you can have it, I guess”",
     "impact": "Giving her the seat was the right move, and Grandma is comfortable now. But the sigh tells her she cost you something, and she might feel like a bother for the whole movie. The kind thing got done, but some of the kindness got lost.",
     "next": "Try again with a smile: “Sorry, Grandma. I really do want you to have it.” Then bring her a pillow for her back.",
     "close": "How you give something away matters too."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s family movie night, and you got the big soft recliner first. Then Grandma walks in slowly with her tea. The only seat left is the hard chair by the door. You just got your blanket tucked in.",
     "ask": "Grandma needs a seat. What do you do?",
     "talk": "When is it hard to give up the best spot? Who has given up something so you could have it?",
     "choices": {
      "called": {
       "label": "Say, “I called it first,” and keep watching the movie",
       "impact": "You did get there first, and a cozy seat feels great. But Grandma might sit on the hard chair for the whole movie. She probably won’t complain, but her back might hurt.",
       "next": "Pause the movie and say, “Grandma, take the recliner. I’ll sit on the floor.”",
       "close": "Being first doesn’t mean you have to keep it."
      },
      "offer": {
       "label": "Hop up and say, “Grandma, you take this one,” then sit on the floor",
       "impact": "Grandma gets a soft seat, and you still get a cozy spot with your blanket. Jesus told a story about picking the lower seat. This is what that can look like at home.",
       "next": "If Grandma says, “Oh, I’m fine,” smile and say, “I like the floor.” Then hand her the blanket too.",
       "close": "The lower seat can still be a happy one."
      },
      "sigh": {
       "label": "Get up with a big sigh and say, “Fine, I guess you can have it”",
       "impact": "Giving her the seat was kind, and now Grandma is comfortable. But the sigh tells her she took something from you. She might feel like a bother all night.",
       "next": "Try again with a smile: “Sorry, Grandma. I really want you to have it.”",
       "close": "How you give something matters too."
      }
     }
    },
    "early": {
     "place": "Living room · movie night",
     "text": "It is movie night. You got the big soft chair first. Then Grandma comes in with her tea. The only seat left is a hard chair.",
     "ask": "Grandma needs a seat. What do you do?",
     "talk": "Is it hard to give up the best seat? Who shares good things with you?",
     "choices": {
      "called": {
       "label": "Say, “I got here first,” and keep watching",
       "impact": "You did get there first. But Grandma has to sit on the hard chair. Her back might hurt.",
       "next": "Stop the movie. Say, “Grandma, you can sit here.”",
       "close": "You can give the best seat away."
      },
      "offer": {
       "label": "Say, “Grandma, sit here,” and sit on the floor",
       "impact": "Grandma gets the soft chair. You get a cozy spot with your blanket. Jesus told a story about giving the best seat away.",
       "next": "If Grandma says no, smile and say, “I like the floor.”",
       "close": "The floor can be a happy seat too."
      },
      "sigh": {
       "label": "Get up with a big, loud sigh",
       "impact": "You gave Grandma the chair. That is kind. But the sigh makes Grandma feel bad.",
       "next": "Say, “Sorry, Grandma. I want you to have it.”",
       "close": "Give with a smile, not a sigh."
      }
     }
    },
    "high": {
     "place": "Living room · Friday night",
     "text": "You’re worn out after a long week of school and practice, and you claimed the recliner for family movie night before anyone else got there. Then Grandma comes in with her tea, moving a little slower than she used to. The only open seat is the hard chair by the door.",
     "ask": "Grandma is looking around for a seat. What do you do?",
     "talk": "When do you feel like you’ve earned the best spot? Who in your life has quietly given up their comfort for you?",
     "choices": {
      "called": {
       "label": "Say, “I got here first,” and keep your eyes on the screen",
       "impact": "You did get there first, and after this week you honestly need the rest. But Grandma might spend two hours on a hard chair without saying a word about it. Being first is fair, yet fair is not the only thing that shapes a family.",
       "next": "Pause it and say, “Grandma, take the recliner. I’m good on the floor.” Then pass her the blanket.",
       "close": "You can be first and still choose to step aside."
      },
      "offer": {
       "label": "Get up and say, “Grandma, this one’s yours,” then stretch out on the floor with a pillow",
       "impact": "Grandma gets a seat that is easy on her back, and you still get to rest, just lower down. Jesus told a story about choosing the lower seat, and it rarely looks more ordinary than this. Doing it without fuss is part of what makes it real.",
       "next": "If she protests, keep it light: “I like the floor, honestly.” Then refill her tea when you pause for snacks.",
       "close": "The lower seat is often where kindness sits."
      },
      "sigh": {
       "label": "Get up with a heavy sigh and say, “Fine, go ahead, I guess”",
       "impact": "You gave up the seat, which was the right call, and Grandma is comfortable now. But the sigh makes the gift feel like a debt, and she might spend the movie feeling like a bother. The action was kind, but the tone took some of it back.",
       "next": "Fix it quickly: “Sorry, Grandma, that came out wrong. I really want you to have it.” Then bring her a pillow.",
       "close": "The way you give something away is part of the gift."
      }
     }
    },
    "adult": {
     "place": "Your sister’s living room · holiday evening",
     "text": "The whole family is at your sister’s house for the holiday, and after a long drive you sank into the one good armchair before the movie started. Then your grandmother comes in from the kitchen with her tea, moving slowly. The only empty seat left is a folding chair by the door.",
     "ask": "Your grandmother is looking for a seat. What do you do?",
     "talk": "Where do you feel you have a right to comfort after working hard? Who has quietly given up their comfort for you?",
     "choices": {
      "called": {
       "label": "Stay put and say with a grin, “Early bird gets the chair,” then reach for the remote",
       "impact": "After that drive you really do need the rest, and she may well say she is fine. But many older people won’t ask, and she could sit stiffly on a folding chair all evening. Getting there first is fair, but a family is shaped by more than fair.",
       "next": "Stand up now and say, “Grandma, take this chair. I’ll grab a cushion.” Help her settle in before the movie starts.",
       "close": "Being first doesn’t mean you have to stay first."
      },
      "offer": {
       "label": "Stand up and say, “Grandma, this one’s yours,” then pull a cushion onto the floor",
       "impact": "Your grandmother gets a seat that is kind to her back, and you still get to rest. Jesus told a story about taking the lower place at a gathering, and it rarely looks more ordinary than this. Doing it without fuss keeps it from becoming a performance.",
       "next": "If she protests, keep it light: “I’m happy down here.” Later, check whether she would like more tea or a blanket.",
       "close": "Taking the lower seat is one quiet way to honor someone."
      },
      "sigh": {
       "label": "Get up with a tired sigh and say, “Fine, go ahead, take it”",
       "impact": "Giving up the chair was the right thing, and she is comfortable now. But a tired sigh turns the gift into a debt, and she may spend the evening apologizing for being in the way. The action was kind, but the tone took some of it back.",
       "next": "Repair it quickly: “Sorry, that came out wrong. I really want you to have it.” Then bring her a pillow for her back.",
       "close": "How you give something away is part of the gift."
      }
     }
    }
   }
  },
  {
   "id": "humility-checkmate",
   "title": "After the final round",
   "place": "Bus home · after the chess tournament",
   "verse": {
    "ref": "Jeremiah 9:23–24",
    "usfm": "JER.9.23-24"
   },
   "text": "You just won the chess club tournament, and you beat your friend Tomás in the final. The trophy sits in your lap, and your phone keeps buzzing with “congrats.” Tomás sits next to you on the bus home, staring out the window. You can’t stop grinning.",
   "ask": "The ride home is long. What do you do?",
   "alt": "On a bus, your friend sits looking down with his arms wrapped around himself while you sit beside him smiling.",
   "talk": "How do you like people to act when they beat you? Where do you think your talents come from?",
   "scene": {
    "bg": "bus",
    "me": [
     "happy",
     "down"
    ],
    "them": [
     [
      "k5",
      "down",
      "hug"
     ]
    ]
   },
   "choices": [
    {
     "id": "replay",
     "kind": "risky",
     "act": "joke",
     "label": "Read every “congrats” message out loud and show Tomás your winning move again",
     "impact": "Winning feels amazing, and of course you want to enjoy it. But replaying the final for the person who lost it can feel to him like losing twice. Tomás might start to dread playing you, and the trophy could cost a little of the friendship.",
     "next": "Put the phone away and say, “Sorry, I got carried away. You played a really tough game.”",
     "close": "A win is sweeter when your friend still wants a rematch."
    },
    {
     "id": "luck",
     "kind": "mixed",
     "act": "kind",
     "label": "Tell Tomás, “It was just luck. You’re way better than me anyway”",
     "impact": "You’re trying to make Tomás feel better, and that is caring. But it isn’t true, and he probably knows it. Brushing off your win can also make his loss feel strange, as if he lost to luck instead of to a good player.",
     "next": "Say what is true instead: “Thanks. You made me work hard for it. Want to go over the game together sometime?”",
     "close": "You don’t have to shrink a win to be humble about it."
    },
    {
     "id": "review",
     "kind": "strong",
     "act": "ask",
     "label": "Ask Tomás, “Want to look at the game together? Your knight move almost got me”",
     "impact": "You let yourself be glad without making Tomás watch you celebrate, and naming his good move shows you respect him. The Bible says not to brag about being smart or strong, but to be glad that you know God. That keeps a win in the right place.",
     "next": "Tonight, thank God for the mind he gave you and for a friend who pushed you to play your best. Next week, offer Tomás a rematch.",
     "close": "Enjoy the win, and remember who gave you the mind to play."
    }
   ],
   "levels": {
    "upper": {
     "text": "You just won the chess club tournament. Your friend Tomás lost to you in the final game. The trophy is in your lap, and friends keep sending “congrats.” Tomás sits next to you on the bus, looking out the window.",
     "ask": "The ride home is long. What do you do?",
     "talk": "How do you like people to act when they beat you? Who gave you the things you are good at?",
     "choices": {
      "replay": {
       "label": "Read every “congrats” out loud and show Tomás your winning move again",
       "impact": "Winning feels great, and you want to enjoy it. But hearing about the game again can feel like losing twice. Tomás might not want to play you next time.",
       "next": "Put the phone away and say, “Sorry, I got carried away. You played a tough game.”",
       "close": "A good winner still has a friend at the end."
      },
      "luck": {
       "label": "Tell Tomás, “It was just luck. You’re better than me anyway”",
       "impact": "You want Tomás to feel better, and that is caring. But it isn’t true, and he probably knows it. It can feel strange to lose to “just luck.”",
       "next": "Say what is true: “Thanks. You made me work hard. Want to play again next week?”",
       "close": "You don’t have to shrink a win to be humble."
      },
      "review": {
       "label": "Ask Tomás, “Want to look at our game? Your knight move almost got me”",
       "impact": "You are glad, but you don’t make Tomás watch you celebrate. Telling him about his good move shows you respect him. The Bible says not to brag about being smart, but to be glad you know God.",
       "next": "Tonight, thank God for your mind and for a friend who made you play your best.",
       "close": "Enjoy the win, and thank the one who gave you the mind to play."
      }
     }
    },
    "early": {
     "title": "After the big game",
     "place": "Bus · after game club",
     "text": "You won the checkers game at club. Your friend Tomás lost. Now you ride the bus home together. You feel so happy. Tomás looks sad.",
     "ask": "What do you do on the bus?",
     "talk": "How do you want kids to act when they win? What are you good at?",
     "choices": {
      "replay": {
       "label": "Tell Tomás again and again that you won",
       "impact": "Winning feels great. But Tomás already feels sad. Hearing it again makes him feel worse.",
       "next": "Say, “Sorry. You played a good game.”",
       "close": "A good winner thinks about friends."
      },
      "luck": {
       "label": "Say, “I just got lucky. You are better”",
       "impact": "You want Tomás to feel better. That is kind. But it is not really true.",
       "next": "Say the true thing: “Thanks. You played well too.”",
       "close": "You can win and still be kind."
      },
      "review": {
       "label": "Say, “You played so well. Want to play again?”",
       "impact": "You are happy, but you think about Tomás too. He hears that he did well. Now he wants to play again.",
       "next": "Tonight, thank God for your mind and for your friend.",
       "close": "God gave you the mind to play."
      }
     }
    },
    "high": {
     "place": "Team bus · after regionals",
     "text": "You just won the regional chess final, and the player you beat was your own teammate, Tomás. The trophy is in your lap and your phone won’t stop lighting up with congratulations. Tomás is in the seat beside you on the bus back, staring out the window, his jaw set. You can’t quite stop grinning.",
     "ask": "It’s a two-hour ride home. What do you do?",
     "talk": "How do you want people to act when they beat you? What gifts of yours do you tend to treat as your own achievement?",
     "choices": {
      "replay": {
       "label": "Read the congratulations out loud and walk Tomás through your winning combination",
       "impact": "This is a big win, and wanting to savor it is completely human. But replaying the final for the person who lost it turns your joy into his second defeat. He may start keeping his distance, and the team could feel more like a ranking than a team.",
       "next": "Put the phone face down and say, “Sorry, I got carried away. That was the hardest game I’ve played all year.”",
       "close": "A win you can share is worth more than a win you rub in."
      },
      "luck": {
       "label": "Tell Tomás, “Honestly, I just got lucky. You’re the better player”",
       "impact": "You’re trying to soften the blow, and that comes from a good place. But he knows it wasn’t luck, and false modesty can sound almost like pity. It also takes away the dignity of losing to a strong opponent who earned it.",
       "next": "Say what is true: “Thanks. You pushed me harder than anyone today. Want to go over the game this week?”",
       "close": "Humility tells the truth about a win, not a smaller version of it."
      },
      "review": {
       "label": "Ask Tomás, “Want to go over the game? Your knight move in the middle almost had me”",
       "impact": "You let yourself be glad without making him watch you celebrate, and naming his best move tells him you respect his play. Jeremiah says not to boast in being clever or strong, but in knowing God, which keeps a trophy in its proper place.",
       "next": "Tonight, thank God for the mind he gave you and for a teammate who sharpened it. Then suggest the two of you train together before state.",
       "close": "The gift of a sharp mind still came from someone."
      }
     }
    },
    "adult": {
     "title": "After the decision",
     "place": "Commuter bus · end of the workday",
     "text": "You and your coworker Tomás both applied for the team lead position, and today you found out you got it. Your phone keeps buzzing with congratulations. By chance, Tomás is on the same bus home, sitting right beside you and staring out the window. You can feel a grin you can’t quite hide.",
     "ask": "It’s a long ride home. What do you do?",
     "talk": "How do you want people to act when they get the thing you wanted? Which of your strengths do you tend to treat as your own achievement?",
     "choices": {
      "replay": {
       "label": "Read your congratulations aloud and talk through what you think won you the job",
       "impact": "This is a real milestone, and you deserve to enjoy it. But walking Tomás through your success on the day he missed out may feel to him like being passed over twice. You will be leading him soon, and this ride could color how he sees you.",
       "next": "Put the phone away and say, “Sorry, I’m getting carried away. It was close, and you’d have been great at it.”",
       "close": "How you win today shapes how you lead tomorrow."
      },
      "luck": {
       "label": "Tell Tomás, “Honestly, I just got lucky. You’re the one who should have gotten it”",
       "impact": "You want to ease his disappointment, and that is generous. But he knows it wasn’t luck, and saying he should have it can sound like pity, or even like doubt about the decision. False modesty also makes it harder to step into the role with integrity.",
       "next": "Say what is true: “Thanks. It was close. I’d really value your input once I start.”",
       "close": "Humility tells the truth about a win, not a smaller version of it."
      },
      "review": {
       "label": "Ask Tomás, “Would you help me plan the first project? You know those clients better than I do”",
       "impact": "You let yourself be glad without asking Tomás to celebrate with you, and you honor what he actually brings. Jeremiah says not to boast in being clever or strong, but in knowing God, which keeps a promotion in its proper place.",
       "next": "Tonight, thank God for the opportunity and for the people who helped you get there. Then follow through and set up that meeting with Tomás.",
       "close": "Every strength you bring to work was given to you first."
      }
     }
    }
   }
  },
  {
   "id": "humility-thankyou",
   "title": "Just say thank you",
   "place": "Church lobby · after the service",
   "verse": {
    "ref": "Romans 12:3",
    "usfm": "ROM.12.3"
   },
   "text": "Today you read the Bible passage out loud in church for the first time. Now, in the lobby, Pastor Han shakes your hand and says, “You read that so clearly. You have a real gift.” Your face gets hot. All you can think about is the one word you tripped over.",
   "ask": "Pastor Han is waiting for your answer. What do you do?",
   "alt": "In a church lobby, the pastor smiles and talks with one hand out while you rub the back of your neck.",
   "talk": "What do you usually say when someone praises you? What is one gift God has given you?",
   "adult": "pastor",
   "scene": {
    "bg": "church",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "pastor",
      "happy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "thanks",
     "kind": "strong",
     "act": "kind",
     "label": "Smile and say, “Thank you. I was nervous, so that means a lot”",
     "impact": "You let the kind words land instead of pushing them away. Humility doesn’t mean thinking you are bad at things. The Bible talks about seeing yourself as you really are, not bigger or smaller, and a simple thank you does exactly that.",
     "next": "Later, thank God for the chance to read. If you want to grow, ask Pastor Han, “Is there anything I could do better next time?”",
     "close": "“Thank you” is a humble answer."
    },
    {
     "id": "compare",
     "kind": "mixed",
     "act": "joke",
     "label": "Say, “Thanks. At least I didn’t mumble like the last kid who read”",
     "impact": "You did say thank you, and being glad is good. But the joke lifts you up by putting someone else down. Even if nobody repeats it, it shows you’re measuring yourself against others instead of just enjoying the gift.",
     "next": "Keep the thanks and drop the comparison: “Thanks. I practiced a lot this week.”",
     "close": "A gift doesn’t need someone else to look worse."
    },
    {
     "id": "putdown",
     "kind": "risky",
     "act": "hide",
     "label": "Shake your head and say, “No, I was terrible. I messed up a word”",
     "impact": "Feeling awkward about praise is really common, and waving it away can seem humble. But arguing with a compliment leaves Pastor Han trying to convince you. It also trains you to notice only your mistakes, which isn’t the same thing as humility.",
     "next": "Next time, try just two words: “Thank you.” If the mistake still bugs you, talk it over with someone you trust later.",
     "close": "You don’t have to put yourself down to stay humble."
    }
   ],
   "levels": {
    "upper": {
     "text": "Today you read a Bible passage out loud in church for the first time. In the lobby, Pastor Han shakes your hand. “You read that so clearly. You have a real gift.” Your face gets hot. You keep thinking about the word you tripped on.",
     "ask": "Pastor Han is waiting. What do you say?",
     "talk": "What do you usually say when someone praises you? What is one gift God has given you?",
     "choices": {
      "thanks": {
       "label": "Smile and say, “Thank you. I was nervous, so that means a lot”",
       "impact": "You let the kind words in instead of pushing them away. Being humble doesn’t mean thinking you are bad at things. It means seeing yourself the way God sees you.",
       "next": "Later, thank God for the chance to read. You can also ask Pastor Han for one tip for next time.",
       "close": "“Thank you” is a humble answer."
      },
      "compare": {
       "label": "Say, “Thanks. At least I didn’t mumble like the last kid”",
       "impact": "You did say thank you, and that is good. But the joke makes you look better by making someone else look worse. That kid might hear about it.",
       "next": "Keep the thanks and skip the comparison: “Thanks. I practiced a lot this week.”",
       "close": "A gift doesn’t need someone else to look worse."
      },
      "putdown": {
       "label": "Shake your head and say, “No, I was terrible. I messed up a word”",
       "impact": "Praise can feel awkward, and waving it away can seem humble. But now Pastor Han has to argue with you. You also end up only noticing your mistakes.",
       "next": "Next time, try just two words: “Thank you.” Talk about the mistake later with someone you trust.",
       "close": "You don’t have to put yourself down to be humble."
      }
     }
    },
    "early": {
     "text": "You read a Bible verse out loud at church today. After, Pastor Han says, “You read so well.” Your face feels hot. You think about the word you got wrong.",
     "ask": "What do you say to Pastor Han?",
     "talk": "What do you say when someone says you did well? What is God good at giving you?",
     "choices": {
      "thanks": {
       "label": "Smile and say, “Thank you”",
       "impact": "You let the kind words in. That is a humble thing to do. God made you able to read.",
       "next": "Tonight, thank God that you got to read at church.",
       "close": "“Thank you” is a good answer."
      },
      "compare": {
       "label": "Say, “Thanks. I read better than the last kid”",
       "impact": "You said thanks. That is good. But your words were not kind to the other kid.",
       "next": "Just say, “Thanks. I practiced a lot.”",
       "close": "You can be glad without beating anyone."
      },
      "putdown": {
       "label": "Say, “No, I was bad. I got a word wrong”",
       "impact": "Kind words can feel funny. But Pastor Han meant them. Saying “I was bad” is not true.",
       "next": "Next time, just say, “Thank you.”",
       "close": "You don’t have to put yourself down."
      }
     }
    },
    "high": {
     "place": "Church lobby · after Youth Sunday",
     "text": "On Youth Sunday you read the Scripture passage to the whole congregation, your first time at the microphone. Afterward, in the lobby, Pastor Han shakes your hand. “You read that with real clarity. You have a gift for this.” Your face goes hot. All you can think about is the one word you stumbled over.",
     "ask": "Pastor Han is waiting for a response. What do you do?",
     "talk": "Which is harder for you, receiving praise or receiving criticism? What gifts have others noticed in you that you tend to dismiss?",
     "choices": {
      "thanks": {
       "label": "Smile and say, “Thank you. I was really nervous, so that means a lot”",
       "impact": "You receive the encouragement instead of deflecting it. Paul tells believers to see themselves honestly, not bigger than they are, and that works in both directions. An honest thank you sees the gift for what it is, without inflating or shrinking it.",
       "next": "Thank God for the chance to serve this way. If you want to grow, ask Pastor Han later, “What’s one thing I could work on?”",
       "close": "Receiving a compliment well is a quiet kind of humility."
      },
      "compare": {
       "label": "Say, “Thanks. At least I didn’t mumble through it like last month’s reader”",
       "impact": "You accepted the compliment, and being glad is fine. But the comparison props you up at someone else’s expense, and it reveals that you are ranking yourself against others. Comments like that also tend to travel further than you expect.",
       "next": "Keep the thanks and drop the comparison: “Thanks, I practiced it a lot this week.” Then let the moment be what it is.",
       "close": "A gift is not improved by making someone else look worse."
      },
      "putdown": {
       "label": "Shake your head and say, “No, it was bad. I completely botched one word”",
       "impact": "Praise can feel uncomfortable, and brushing it off can look humble. But it puts Pastor Han in the position of having to argue with you. Over time it can also train you to see only your flaws, which is its own kind of self-focus.",
       "next": "Practice the shortest humble answer there is: “Thank you.” If the stumble bothers you, ask a trusted adult for honest feedback later.",
       "close": "Humility means seeing yourself truly, not poorly."
      }
     }
    },
    "adult": {
     "place": "Church lobby · after the class",
     "text": "This morning you taught the adult Sunday school class for the first time, after weeks of preparation. Afterward, in the lobby, Pastor Han shakes your hand and says, “That was thoughtful and clear. You have a real gift for teaching.” You feel your face flush. All you can think about is the question you fumbled near the end.",
     "ask": "Pastor Han is waiting for your response. What do you do?",
     "talk": "Which is harder for you, receiving praise or receiving criticism? What gifts have others named in you that you tend to brush aside?",
     "choices": {
      "thanks": {
       "label": "Smile and say, “Thank you. I was nervous, so that really means a lot”",
       "impact": "You receive the encouragement rather than deflecting it. Paul urges believers to see themselves honestly, not bigger than they are, and that works in both directions. An honest thank you sees the gift as it is, without inflating it or shrinking it.",
       "next": "Thank God for the chance to serve this way. If you want to grow, ask Pastor Han later, “What’s one thing I could do better?”",
       "close": "Receiving a compliment well is a quiet form of humility."
      },
      "compare": {
       "label": "Say, “Thanks. At least nobody fell asleep this time, like they did last month”",
       "impact": "You accepted the compliment, and being glad is fine. But the joke props you up at the expense of whoever taught last month. Comments like that tend to travel, and they reveal that you are measuring yourself against others.",
       "next": "Keep the thanks and drop the comparison: “Thanks, I put a lot of work into it.” Then let the moment be what it is.",
       "close": "A gift is not improved by making someone else look worse."
      },
      "putdown": {
       "label": "Shake your head and say, “Oh, no, it was a mess. I completely botched that last question”",
       "impact": "Praise can feel uncomfortable, and brushing it off can look humble. But it leaves Pastor Han having to argue with you. Over time it can also train you to see only your failures, which keeps your attention on yourself just as much as pride does.",
       "next": "Practice the shortest humble answer there is: “Thank you.” If the fumble bothers you, ask for honest feedback later, when you can actually hear it.",
       "close": "Humility means seeing yourself truly, not poorly."
      }
     }
    }
   }
  },
  {
   "id": "humility-tempo",
   "title": "Rushing the chorus",
   "place": "Church sanctuary · band rehearsal",
   "verse": {
    "ref": "Proverbs 19:20",
    "usfm": "PRO.19.20"
   },
   "text": "You play keyboard in the youth worship band, and Sunday is coming. Halfway through the chorus, Mr. Delgado stops everyone. “You’re rushing,” he says kindly. “Stay with Rafi’s drum.” Your face burns. You were sure Rafi was the one dragging.",
   "ask": "The band is waiting to start again. What do you do?",
   "alt": "In a church sanctuary, the band leader explains kindly with one hand out while a drummer stands nearby and you stand tense.",
   "talk": "How do you feel when someone corrects you in front of others? Who helps you get better at something you love?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "embarrassed",
     "tense"
    ],
    "them": [
     [
      "leader",
      "caring",
      "half"
     ],
     [
      "k2",
      "neutral",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "argue",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “I wasn’t rushing. Rafi was slowing down”",
     "impact": "Being corrected in front of everyone stings, and defending yourself is a natural first move. But arguing mid-rehearsal puts Rafi on the spot and stalls the band. If you really were rushing, you also miss the one tip that would fix it.",
     "next": "Try, “Sorry, let’s run it again.” If you still think the tempo is off, ask Mr. Delgado about it quietly after rehearsal.",
     "close": "Listening first gives you something to learn from."
    },
    {
     "id": "listen",
     "kind": "strong",
     "act": "ask",
     "label": "Nod and say, “Okay. Can we try the chorus again so I can listen for the drum?”",
     "impact": "You take the note without making it a big deal, and the band gets back to playing. Listening closely might show you he was right, or help you hear exactly where things slip. Proverbs says people who listen to advice grow wise.",
     "next": "Afterward, ask Mr. Delgado, “Any tips for not rushing?” Then practice with a metronome at home this week.",
     "close": "Being teachable is part of being good."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Mumble “fine,” then play so softly nobody can hear your mistakes",
     "impact": "You didn’t argue, and that kept rehearsal moving. But playing quietly to hide is a way of stepping back from the band. Mr. Delgado can’t help with something he can’t hear, and the embarrassment stays stuck inside you.",
     "next": "Play out at your normal volume and watch Rafi’s sticks. After rehearsal, say, “That was hard to hear, but I want to get it right.”",
     "close": "Mistakes are easier to fix out loud."
    }
   ],
   "levels": {
    "upper": {
     "text": "You play keyboard in the kids’ worship band at church. In the middle of a song, Mr. Delgado stops everyone. “You’re going too fast,” he says kindly. “Stay with Rafi’s drum.” Your face burns. You thought Rafi was the slow one.",
     "ask": "Everyone is waiting to start again. What do you do?",
     "talk": "How do you feel when someone corrects you in front of others? Who helps you get better at things?",
     "choices": {
      "argue": {
       "label": "Say, “I wasn’t going fast. Rafi was going slow”",
       "impact": "Being corrected in front of everyone stings. But arguing puts Rafi on the spot and stops the whole band. If you really were rushing, you miss the tip that would help.",
       "next": "Say, “Sorry, let’s try again.” If you still think something is off, ask Mr. Delgado after practice.",
       "close": "Listening first helps you learn."
      },
      "listen": {
       "label": "Nod and say, “Okay. Can we try again so I can listen for the drum?”",
       "impact": "You take the advice without a fuss, and the band keeps going. Listening to the drum helps you hear what Mr. Delgado means. Proverbs says people who listen to advice grow wise.",
       "next": "After practice, ask, “Any tips for not rushing?” Then practice slowly at home.",
       "close": "Being teachable is part of being good."
      },
      "quiet": {
       "label": "Mumble “fine,” then play very softly so nobody hears you",
       "impact": "You didn’t argue, so practice kept going. But hiding your playing means Mr. Delgado can’t help you. The embarrassed feeling stays stuck inside.",
       "next": "Play at your normal volume and watch Rafi’s sticks. After practice, say, “I want to get it right.”",
       "close": "Mistakes are easier to fix out loud."
      }
     }
    },
    "early": {
     "title": "Too fast",
     "place": "Church · music time",
     "text": "You play the bells in kids’ music at church. Mr. Delgado stops the song. “You are going too fast,” he says. “Listen to Rafi’s drum.” Your face feels hot.",
     "ask": "What do you do?",
     "talk": "How do you feel when a grown-up helps you fix something? Who helps you learn?",
     "choices": {
      "argue": {
       "label": "Say, “No, I wasn’t. Rafi was too slow”",
       "impact": "It feels bad to be fixed in front of friends. But now Rafi feels bad too. And the song stops for a long time.",
       "next": "Say, “Sorry. Can we try again?”",
       "close": "Listen first, then talk."
      },
      "listen": {
       "label": "Nod and say, “Okay. I will listen to the drum”",
       "impact": "You listen and try again. Now the song sounds better. The Bible says people who listen get wise.",
       "next": "Ask Mr. Delgado, “Can you help me go slow?”",
       "close": "Good helpers can help you grow."
      },
      "quiet": {
       "label": "Say “fine” and play very, very softly",
       "impact": "You did not argue. That is good. But now no one can hear you to help you.",
       "next": "Play like normal and watch Rafi’s drum.",
       "close": "It is okay to make mistakes out loud."
      }
     }
    },
    "high": {
     "place": "Church sanctuary · Thursday rehearsal",
     "text": "You play keys for the youth worship band, and Sunday’s set is still rough. Halfway through the bridge, Mr. Delgado cuts the band off. “Keys, you’re rushing,” he says, not unkindly. “Lock in with Rafi.” Your face burns. You were sure Rafi was the one dragging, and now everyone is looking at you.",
     "ask": "The band is waiting on you. What do you do?",
     "talk": "How do you usually react when you’re corrected in front of others? Who in your life has been willing to tell you hard truths that helped you grow?",
     "choices": {
      "argue": {
       "label": "Say, “I don’t think it was me. Rafi’s been dragging all night”",
       "impact": "Being called out in front of the band stings, and pushing back feels like protecting yourself. But it throws Rafi under the bus and stalls rehearsal. Even if you’re partly right, you lose the chance to hear what Mr. Delgado is actually noticing.",
       "next": "Reset with, “Sorry, let’s run it again.” If you still think the tempo is off, raise it with Mr. Delgado privately after rehearsal.",
       "close": "You learn more from a correction you hear out than one you win."
      },
      "listen": {
       "label": "Nod and say, “Got it. Can we run the bridge again so I can lock in with the drums?”",
       "impact": "You take the note without drama, and the band gets moving again. Listening closely will either confirm what he heard or show you exactly where things slip. Proverbs ties wisdom to accepting instruction, and that is how musicians grow.",
       "next": "Afterward, ask Mr. Delgado, “Any tips for not rushing under pressure?” Then practice the set with a click track this week.",
       "close": "Teachable people keep getting better."
      },
      "quiet": {
       "label": "Mutter “fine,” then play so softly your mistakes disappear into the mix",
       "impact": "You didn’t argue, which kept things moving. But playing small to hide is its own way of stepping back from the team. Mr. Delgado can’t coach what he can’t hear, and the sting stays with you.",
       "next": "Play out at full volume and watch Rafi. After rehearsal, say, “That was hard to hear, but I want to get it right.”",
       "close": "Hiding a mistake keeps it. Playing it out lets it be fixed."
      }
     }
    },
    "adult": {
     "place": "Church sanctuary · midweek rehearsal",
     "text": "You play keys on the church worship team, and you have been doing it for years. Halfway through a new song, Mr. Delgado, the worship leader, stops the band. “Keys, you’re rushing,” he says kindly. “Lock in with Rafi.” Rafi is a college student who joined the team last month. Your face goes hot.",
     "ask": "Everyone is waiting to start again. What do you do?",
     "talk": "How do you react when you’re corrected by someone younger or newer than you? Who has told you a hard truth that helped you grow?",
     "choices": {
      "argue": {
       "label": "Say, “I’ve played this a long time. I think the drums are dragging”",
       "impact": "Being corrected in front of the team stings, especially after years of faithful service. But leaning on experience puts a newcomer on the spot and stalls rehearsal. Even if you are partly right, you miss what Mr. Delgado is actually hearing.",
       "next": "Reset with, “Sorry, let’s take it again.” If you still think the tempo is off, talk with Mr. Delgado privately afterward.",
       "close": "Experience is a gift, and so is being correctable."
      },
      "listen": {
       "label": "Nod and say, “Got it. Can we run that section again so I can lock in with Rafi?”",
       "impact": "You take the note without drama, and the team gets moving again. Following a newer player’s tempo is humbling, but it may show you a habit you couldn’t hear. Proverbs ties wisdom to accepting instruction, and that is true at every stage of life.",
       "next": "Afterward, ask Mr. Delgado, “Have you noticed me rushing on other songs too?” Then practice the set with a click track this week.",
       "close": "Teachable people keep growing, at any age."
      },
      "quiet": {
       "label": "Say “fine,” then play so softly your part disappears into the mix",
       "impact": "You didn’t argue, which kept rehearsal moving. But withdrawing to protect your pride is its own way of stepping back from the team. Mr. Delgado can’t help with what he can’t hear, and the resentment can quietly build.",
       "next": "Play at your usual volume and watch Rafi. Afterward, say, “That stung a little, but I want to get it right.”",
       "close": "Hiding a mistake keeps it. Playing it out lets it be fixed."
      }
     }
    }
   }
  },
  {
   "id": "humility-recipe",
   "title": "The recipe card",
   "place": "Kitchen · Saturday afternoon",
   "verse": {
    "ref": "Proverbs 12:15",
    "usfm": "PRO.12.15"
   },
   "text": "Dad is letting you make the cookies all by yourself today. Your seven-year-old cousin Nia is helping stir. She tugs your sleeve. “The card says baking soda. You put in baking powder.” Dad looks over from the sink. Your cheeks go warm.",
   "ask": "Nia is still pointing at the card. What do you do?",
   "alt": "In a kitchen with a table, a young cousin points curiously at a card you are holding while Dad smiles from nearby.",
   "talk": "Is it harder to be corrected by someone younger? When has a younger kid taught you something?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "embarrassed",
     "hold",
     "paper"
    ],
    "them": [
     [
      "k7",
      "curious",
      "point"
     ],
     [
      "dad",
      "smile",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "brush",
     "kind": "risky",
     "act": "ignore",
     "label": "Say, “I know what I’m doing,” and keep mixing",
     "impact": "It’s embarrassing to be corrected by a seven-year-old, especially with Dad watching. But if Nia is right, the cookies might come out flat. She may also learn that speaking up to you isn’t worth it. Being older doesn’t make you right every time.",
     "next": "Stop and check the card. If she’s right, say, “You’re right, Nia. Let’s fix it together.”",
     "close": "Good advice can come from someone half your size."
    },
    {
     "id": "about",
     "kind": "mixed",
     "act": "lie",
     "label": "Say, “I was just about to fix that,” and quietly start the bowl over",
     "impact": "The cookies will turn out fine now, and that matters. But pretending you already knew takes the credit away from Nia, and it isn’t quite true. She might not feel as proud of her sharp eyes as she could.",
     "next": "Add one honest line: “Actually, I missed it. Thanks for reading so carefully, Nia.”",
     "close": "“You caught it” costs less to say than it feels."
    },
    {
     "id": "catch",
     "kind": "strong",
     "act": "honest",
     "label": "Check the card, then say, “Good catch, Nia. You just saved our cookies”",
     "impact": "You check instead of guessing, and you give Nia real credit. She learns that her careful reading matters, and Dad sees someone who can be corrected without a fuss. Proverbs says wise people listen to advice, even from a small helper.",
     "next": "Ask Nia to read each next step out loud to you. Let her measure the vanilla too.",
     "close": "Wise people listen, no matter who is talking."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dad is letting you make cookies by yourself today. Your cousin Nia, who is seven, is helping stir. She tugs your sleeve. “The card says baking soda. You used baking powder.” Dad looks over. Your cheeks get warm.",
     "ask": "Nia is pointing at the card. What do you do?",
     "talk": "Is it hard when someone younger corrects you? When has a younger kid taught you something?",
     "choices": {
      "brush": {
       "label": "Say, “I know what I’m doing,” and keep mixing",
       "impact": "It’s embarrassing when a little kid corrects you. But if Nia is right, the cookies could come out flat. She might also stop trying to help you.",
       "next": "Check the card. If she’s right, say, “You’re right, Nia. Let’s fix it.”",
       "close": "Good advice can come from someone small."
      },
      "about": {
       "label": "Say, “I was just about to fix that,” and start the bowl over",
       "impact": "The cookies will be fine now, and that is good. But pretending you knew takes the credit away from Nia. It also isn’t quite true.",
       "next": "Add one honest line: “Actually, I missed it. Thanks for reading so carefully.”",
       "close": "Saying “you caught it” is easier than it feels."
      },
      "catch": {
       "label": "Check the card, then say, “Good catch, Nia. You saved our cookies”",
       "impact": "You check instead of guessing, and you give Nia the credit. She feels proud of her careful reading. Proverbs says wise people listen to advice, even from small helpers.",
       "next": "Ask Nia to read the next steps out loud. Let her measure the vanilla too.",
       "close": "Wise people listen, no matter who is talking."
      }
     }
    },
    "early": {
     "text": "You are making cookies with Dad. Your little cousin Nia helps stir. She says, “You put in the wrong white powder.” Dad looks over. Your face feels warm.",
     "ask": "What do you say to Nia?",
     "talk": "How does it feel when a little kid fixes your mistake? Who helps you?",
     "choices": {
      "brush": {
       "label": "Say, “I know what I’m doing,” and keep stirring",
       "impact": "It feels funny when a little kid is right. But the cookies might come out flat. Nia might stop helping.",
       "next": "Look at the card. Say, “You’re right, Nia.”",
       "close": "Little kids can be right too."
      },
      "about": {
       "label": "Say, “I was going to fix that,” and start over",
       "impact": "The cookies will be okay now. But you did not really know. Nia does not get to feel proud.",
       "next": "Say, “I missed it. Thank you, Nia.”",
       "close": "It is okay to say, “You caught it.”"
      },
      "catch": {
       "label": "Look at the card and say, “Good job, Nia”",
       "impact": "You check the card. Nia feels proud. The Bible says it is wise to listen to help.",
       "next": "Ask Nia to read the next step with you.",
       "close": "Wise kids listen."
      }
     }
    },
    "high": {
     "place": "Kitchen · Saturday afternoon",
     "text": "You’re watching your seven-year-old cousin Nia today, so you’re baking cookies while Dad does the dishes. You’ve made this recipe a dozen times. Nia tugs your sleeve and points at the card. “It says baking soda. You put in baking powder.” Dad glances over from the sink, and your cheeks go warm.",
     "ask": "Nia is still pointing at the card. What do you do?",
     "talk": "Whose correction is hardest for you to take, and why? When has someone younger or less experienced taught you something real?",
     "choices": {
      "brush": {
       "label": "Say, “Trust me, I know what I’m doing,” and keep mixing",
       "impact": "Being corrected by a seven-year-old in front of your dad is awkward, and brushing it off protects your pride. But if she’s right, the batch is ruined, and she learns that speaking up to you is pointless. Age and experience don’t make anyone right every time.",
       "next": "Stop and check the card. If she’s right, say, “You’re right, Nia. Good thing you were watching. Let’s fix it.”",
       "close": "Good advice can come from someone half your size."
      },
      "about": {
       "label": "Say, “Yeah, I was just about to fix that,” and quietly start a new bowl",
       "impact": "The cookies will turn out now, which matters. But pretending you already knew quietly takes the credit she earned, and it isn’t quite honest. Small moments like this teach kids whether their observations count.",
       "next": "Add one honest line: “Actually, I totally missed it. Thanks for reading so carefully.” Then let her read the next step aloud.",
       "close": "Giving credit you could have kept is a small act of humility."
      },
      "catch": {
       "label": "Check the card, then say, “Good catch, Nia. You just saved the whole batch”",
       "impact": "You check rather than defend, and you give Nia real credit. She learns that careful reading matters, and Dad sees that you can be corrected without a fuss. Proverbs contrasts the person who is always right in their own eyes with the wise one who listens.",
       "next": "Make Nia the official recipe reader for the rest of the batch. Let her measure the vanilla too.",
       "close": "Wisdom listens, whoever is talking."
      }
     }
    },
    "adult": {
     "place": "Your kitchen · Saturday afternoon",
     "text": "Your dad is visiting for the weekend, and you’re baking cookies with your seven-year-old, Nia, while he washes up. You have made this recipe for years. Nia tugs your sleeve and points at the card. “It says baking soda. You put in baking powder.” Your dad glances over from the sink, and you feel your cheeks warm.",
     "ask": "Nia is still pointing at the card. What do you do?",
     "talk": "Whose correction is hardest for you to take, and why? What have your children, or younger people, taught you?",
     "choices": {
      "brush": {
       "label": "Say, “Trust me, sweetheart, I know what I’m doing,” and keep mixing",
       "impact": "Being corrected by your child in front of your own father is awkward, and brushing it off protects your pride. But if she’s right, the batch is ruined, and she learns that speaking up to you is pointless. Being the parent doesn’t make you right every time.",
       "next": "Stop and check the card. If she’s right, say, “You’re right, Nia. Good thing you were watching.” Then fix it together.",
       "close": "Good advice can come from someone half your size."
      },
      "about": {
       "label": "Say, “I was just about to fix that,” and quietly start a new bowl",
       "impact": "The cookies will turn out now, which matters. But pretending you already knew takes the credit she earned, and it isn’t quite honest. Children learn from small moments like this whether their observations count with the adults they love.",
       "next": "Add one honest line: “Actually, I missed it. Thank you for reading so carefully.” Then let her read the next step aloud.",
       "close": "Giving credit you could have kept is a small act of humility."
      },
      "catch": {
       "label": "Check the card, then say, “Good catch, Nia. You just saved the whole batch”",
       "impact": "You check rather than defend, and you give your child real credit. She learns that careful reading matters and that her parent can be wrong gracefully. Proverbs contrasts the one who is always right in their own eyes with the wise one who listens.",
       "next": "Make Nia the official recipe reader for the rest of the batch. Later, tell her one more time how much her careful eyes helped.",
       "close": "Wisdom listens, whoever is talking."
      }
     }
    }
   }
  },
  {
   "id": "humility-trail",
   "title": "The left fork",
   "place": "Hiking trail · late afternoon",
   "verse": {
    "ref": "Proverbs 11:2",
    "usfm": "PRO.11.2"
   },
   "text": "Your family is hiking with Anjali’s, and you two are out in front. At the fork, Anjali said to go right, but you insisted on left and marched ahead. Now the trail ends at a fence, and the grown-ups are catching up. Anjali puts her hands on her hips.",
   "ask": "The parents are almost here. What do you do?",
   "alt": "On a trail at dusk, your friend stands with her hands on her hips while you rub the back of your neck.",
   "talk": "What makes “I was wrong” hard to say? How do people usually react when you say it?",
   "scene": {
    "bg": "dusk",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k10",
      "annoyed",
      "hip"
     ]
    ]
   },
   "choices": [
    {
     "id": "wrong",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “You were right, Anjali. I was wrong. Let’s go back your way”",
     "impact": "Saying it plainly ends the argument before it grows. Anjali feels heard, and the grown-ups can just turn around. Proverbs says pride leads to embarrassment, but humility leads to wisdom, and this is a small version of that.",
     "next": "Let Anjali lead on the way back. At the next fork, ask her, “What do you think?” before you decide.",
     "close": "“I was wrong” is three short words that fix a lot."
    },
    {
     "id": "sign",
     "kind": "risky",
     "act": "lie",
     "label": "Tell the parents, “The sign was confusing,” before Anjali can say anything",
     "impact": "Nobody likes being the one who got everyone lost, so blaming the sign is tempting. But Anjali knows what happened, and she might feel like her good idea got erased. Next time she may not bother speaking up, even if she’s right again.",
     "next": "Fix it now: “Actually, the sign was fine. Anjali said right, and I didn’t listen.”",
     "close": "Owning a mistake gets easier the sooner you do it."
    },
    {
     "id": "march",
     "kind": "mixed",
     "act": "walk",
     "label": "Turn around and march back without saying anything about it",
     "impact": "Heading back fixes the problem, and you didn’t blame anyone. But acting like nothing happened leaves Anjali waiting for words that never come. She may stay annoyed, and you miss an easy chance to make things right.",
     "next": "Slow down until she catches up, and say, “Sorry I didn’t listen. You were right about the fork.”",
     "close": "Fixing the problem is good. Saying it out loud finishes the job."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your family is hiking with Anjali’s family, and you two are in front. At the fork, Anjali said to go right. You said left and walked off fast. Now the trail ends at a fence. Anjali puts her hands on her hips.",
     "ask": "The grown-ups are almost here. What do you do?",
     "talk": "Why is “I was wrong” hard to say? What happens when you say it?",
     "choices": {
      "wrong": {
       "label": "Say, “You were right, Anjali. I was wrong. Let’s go your way”",
       "impact": "Saying it plainly stops the argument. Anjali feels heard, and everyone can just turn around. Proverbs says pride leads to shame, but being humble makes you wise.",
       "next": "Let Anjali lead on the way back. At the next fork, ask, “What do you think?”",
       "close": "“I was wrong” fixes a lot."
      },
      "sign": {
       "label": "Tell the grown-ups, “The sign was confusing,” before Anjali talks",
       "impact": "Nobody likes being the one who got everyone lost. But Anjali knows what really happened. She might feel like her good idea didn’t count.",
       "next": "Fix it now: “Actually, Anjali said right, and I didn’t listen.”",
       "close": "Owning a mistake is easier the sooner you do it."
      },
      "march": {
       "label": "Turn around and walk back without saying anything",
       "impact": "Going back fixes the problem, and you didn’t blame anyone. But Anjali is still waiting to hear that she was right. She may stay annoyed.",
       "next": "Wait for her and say, “Sorry I didn’t listen. You were right.”",
       "close": "Saying it out loud finishes the job."
      }
     }
    },
    "early": {
     "title": "The wrong path",
     "place": "Park path · before dinner",
     "text": "You and Anjali walk in front of your families. Anjali said, “Go this way.” You said, “No, that way.” Now the path stops at a fence. Anjali looks mad.",
     "ask": "The grown-ups are coming. What do you do?",
     "talk": "Is it hard to say, “I was wrong”? What happens when you say it?",
     "choices": {
      "wrong": {
       "label": "Say, “You were right. I was wrong”",
       "impact": "Anjali feels better. Now everyone can turn around. The Bible says being humble is wise.",
       "next": "Let Anjali lead the way back.",
       "close": "“I was wrong” fixes a lot."
      },
      "sign": {
       "label": "Say, “The sign was wrong,” very fast",
       "impact": "You don’t want to be the one who got lost. But that is not true. Anjali feels sad that nobody heard her.",
       "next": "Say, “Anjali was right. I did not listen.”",
       "close": "Tell the truth, even when it is hard."
      },
      "march": {
       "label": "Turn around and walk back without a word",
       "impact": "Now you are going the right way. But Anjali is still mad. She wants to hear you say it.",
       "next": "Say, “Sorry I didn’t listen. You were right.”",
       "close": "Say it out loud."
      }
     }
    },
    "high": {
     "place": "Hiking trail · late afternoon",
     "text": "Your family is hiking with Anjali’s, and the two of you are well ahead of the parents. At the fork, Anjali was sure the loop went right. You were just as sure it went left and set off without waiting. Twenty minutes later the trail ends at a fence. Anjali puts her hands on her hips.",
     "ask": "The parents are about to catch up. What do you do?",
     "talk": "When is admitting you were wrong hardest for you? What has happened in your relationships when you’ve said it plainly?",
     "choices": {
      "wrong": {
       "label": "Say, “You were right and I was wrong. I should’ve listened. Let’s go your way”",
       "impact": "A plain admission ends the argument before it hardens, and it costs less than it feels like it will. Anjali feels respected, and the parents can just turn around. Proverbs links pride with disgrace and humility with wisdom, and this is that in miniature.",
       "next": "Let Anjali lead on the way back. Next time you disagree, try, “Let’s check the map,” before charging ahead.",
       "close": "“I was wrong” costs a moment and saves a lot."
      },
      "sign": {
       "label": "Tell the parents, “That trail sign was really confusing,” before Anjali can say anything",
       "impact": "Nobody wants to be the one who got everyone lost, and the sign really could have been clearer. But Anjali knows exactly what happened. Rewriting the story erases her good judgment, and she may stop bothering to push back next time.",
       "next": "Correct it right away: “Actually, Anjali called it. I didn’t listen.” Saying it in front of the parents makes it count more.",
       "close": "A mistake owned quickly stays small."
      },
      "march": {
       "label": "Turn around and head back without bringing it up",
       "impact": "You fixed the route without blaming anyone, which is something. But acting like nothing happened leaves Anjali waiting for an acknowledgment that never comes. Unspoken, it tends to linger longer than the hike itself.",
       "next": "Fall back beside her and say, “Hey, sorry. You were right about the fork, and I steamrolled you.”",
       "close": "Fixing the route is half of it. Saying it is the other half."
      }
     }
    },
    "adult": {
     "place": "Hiking trail · late afternoon",
     "text": "You and your friend Anjali are leading both families on a hike, with everyone else trailing behind. At the fork, Anjali suggested right. You were certain it was left, said so with total confidence, and pushed ahead. Twenty minutes later the trail ends at a fence, and everyone is catching up. Anjali stands with her hands on her hips.",
     "ask": "Both families are about to arrive. What do you do?",
     "talk": "When is admitting you were wrong hardest for you, at home or at work? What happened the last time you said it plainly?",
     "choices": {
      "wrong": {
       "label": "Say, “You were right and I was wrong. I should have listened. Let’s go your way”",
       "impact": "A plain admission ends the disagreement before it hardens, and it costs less than it feels like it will. Anjali feels respected, and your kids watch an adult own a mistake without drama. Proverbs links pride with disgrace and humility with wisdom.",
       "next": "Let Anjali lead the way back. Next time you disagree, suggest checking the map together before anyone charges ahead.",
       "close": "“I was wrong” costs a moment and saves a lot."
      },
      "sign": {
       "label": "Tell the group, “That trail marker was really unclear,” before Anjali can say anything",
       "impact": "Nobody wants to be the one who got everyone lost, and the marker really could have been clearer. But Anjali knows what happened. Rewriting the story dismisses her judgment, and your children notice how adults handle being wrong.",
       "next": "Correct it right away: “Actually, Anjali called it. I didn’t listen.” Saying it in front of everyone makes it count.",
       "close": "A mistake owned quickly stays small."
      },
      "march": {
       "label": "Turn everyone around and head back without bringing it up",
       "impact": "You fixed the route without blaming anyone, which is something. But acting as if nothing happened leaves Anjali waiting for an acknowledgment that never comes. Small unspoken things between friends tend to linger longer than they should.",
       "next": "Fall into step beside her and say, “Sorry. You were right about the fork, and I steamrolled you.”",
       "close": "Fixing the route is half of it. Saying it is the other half."
      }
     }
    }
   }
  },
  {
   "id": "humility-award",
   "title": "Mei’s big night",
   "place": "Pizza place · Thursday evening",
   "verse": {
    "ref": "1 Peter 5:6",
    "usfm": "1PE.5.6"
   },
   "text": "Your little sister Mei just won her first reading award, and the family is out for pizza to celebrate. She’s showing her certificate to everyone for the third time. You have news too: today you made the honor choir. It’s practically bursting out of you.",
   "ask": "Mei is still talking. What do you do?",
   "alt": "At a pizza place table, your little sister proudly holds up a paper while Mom smiles and you sit with your hands together.",
   "talk": "When is it hard for you to let someone else have the spotlight? How does it feel when someone lets you have yours?",
   "adult": "mom",
   "scene": {
    "bg": "cafe",
    "me": [
     "hopeful",
     "together"
    ],
    "them": [
     [
      "k8",
      "happy",
      "hold",
      "paper"
     ],
     [
      "mom",
      "happy",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "favorite",
     "kind": "strong",
     "act": "kind",
     "label": "Ask Mei which book was her favorite, and save your news for the ride home",
     "impact": "Mei gets a whole evening that is just about her, and she’ll remember that you cared. Your news won’t shrink by waiting an hour. The Bible says God lifts up humble people at the right time, so the spotlight can stay on Mei tonight.",
     "next": "In the car, share your news with the family. You might even say, “I didn’t want to take Mei’s moment.”",
     "close": "Your turn will come. Tonight can be hers."
    },
    {
     "id": "guess",
     "kind": "risky",
     "act": "ask",
     "label": "Cut in with, “Guess what? I made the honor choir”",
     "impact": "Good news is hard to hold in, and you have every reason to be proud. But jumping in turns Mei’s night into a contest. She might feel like her award suddenly looks small next to yours, even though nobody means it that way.",
     "next": "Hand the moment back: “Sorry, Mei, I interrupted. Tell me about your favorite book.” Share your news later.",
     "close": "There’s room for two kinds of good news, just not at the same time."
    },
    {
     "id": "scroll",
     "kind": "mixed",
     "act": "phone",
     "label": "Keep your news to yourself, but scroll on your phone until dinner is over",
     "impact": "Holding your news back was a generous choice, and Mei keeps her moment. But checking out on your phone tells her your mind is somewhere else. Letting someone shine works best when you’re actually there cheering.",
     "next": "Put the phone down and ask Mei to tell you about the book she liked most. Save your news for the car.",
     "close": "Being glad for someone means showing up for it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your little sister Mei just won her first reading award. Your family is out for pizza to celebrate. She keeps showing everyone her certificate. You have news too. Today you made the honor choir, and you can hardly wait to tell.",
     "ask": "Mei is still talking. What do you do?",
     "talk": "When is it hard to let someone else have the spotlight? How does it feel when someone lets you have yours?",
     "choices": {
      "favorite": {
       "label": "Ask Mei which book was her favorite, and save your news for later",
       "impact": "Mei gets a whole night just about her, and she sees that you care. Your news is still great an hour from now. The Bible says God lifts up humble people at the right time.",
       "next": "In the car, tell your family your news. You can say, “I wanted Mei to have her night.”",
       "close": "Your turn will come. Tonight can be hers."
      },
      "guess": {
       "label": "Cut in with, “Guess what? I made the honor choir”",
       "impact": "Good news is hard to hold in, and you should be proud. But now Mei’s night feels like a contest. Her award might suddenly feel small to her.",
       "next": "Hand it back: “Sorry, Mei. Tell me about your favorite book.” Share your news later.",
       "close": "Two kinds of good news can take turns."
      },
      "scroll": {
       "label": "Keep your news to yourself, but play on your phone until dinner ends",
       "impact": "Waiting to share was a kind choice, and Mei keeps her moment. But staring at your phone shows her your mind is somewhere else.",
       "next": "Put the phone down and ask Mei to tell you about her favorite book.",
       "close": "Being glad for someone means being there."
      }
     }
    },
    "early": {
     "text": "Your little sister Mei got a prize for reading. Your family eats pizza to cheer for her. You have good news too. You got picked for a special singing group today.",
     "ask": "Mei is still talking. What do you do?",
     "talk": "Is it hard to let someone else be the star? Who cheers for you?",
     "choices": {
      "favorite": {
       "label": "Ask Mei about her favorite book",
       "impact": "Mei feels so happy. This is her special night. Your news can wait a little.",
       "next": "Tell your family your news in the car.",
       "close": "Your turn will come."
      },
      "guess": {
       "label": "Say, “Guess what? I got picked too”",
       "impact": "Good news is hard to keep in. But Mei was talking. Now her prize feels small to her.",
       "next": "Say, “Sorry, Mei. Tell me about your book.”",
       "close": "Good news can take turns."
      },
      "scroll": {
       "label": "Wait, but play on Mom’s phone the whole time",
       "impact": "You let Mei have her night. That is kind. But you are not cheering for her.",
       "next": "Give back the phone. Ask Mei about her book.",
       "close": "Cheer for your sister with your eyes too."
      }
     }
    },
    "high": {
     "place": "Pizza place · Thursday evening",
     "text": "Your little sister Mei just won her first reading award, and the family is out for pizza to celebrate. She’s passed her certificate around three times now, glowing. You got news this afternoon too: you were accepted into a summer leadership program. You’ve been waiting all day to tell everyone.",
     "ask": "Mei is still telling the story. What do you do?",
     "talk": "When is it hardest for you to let someone else have the spotlight? Who has made room for you to shine?",
     "choices": {
      "favorite": {
       "label": "Ask Mei which book was her favorite, and hold your news for the drive home",
       "impact": "Mei gets an evening that is entirely hers, and she’ll remember her older sibling paying attention. Your news won’t lose anything by waiting an hour. Peter says God lifts up the humble in his own time, so you don’t have to grab the spotlight for yourself.",
       "next": "Share your news on the drive home. If it fits, say, “I didn’t want to step on Mei’s night.”",
       "close": "Your turn will come. Tonight can be hers."
      },
      "guess": {
       "label": "Jump in with, “Okay, but guess who got into the summer program?”",
       "impact": "Big news is hard to sit on, and you have real reason to be proud. But dropping it in the middle of her moment turns the table into a competition. A reading award can feel small fast next to a big-kid achievement, even if nobody means it that way.",
       "next": "Hand it back right away: “Sorry, Mei, that was your moment. Which book was your favorite?” Save yours for later.",
       "close": "Two pieces of good news can share a night, just not a moment."
      },
      "scroll": {
       "label": "Keep your news to yourself, but stay on your phone for the rest of dinner",
       "impact": "Holding back your news was generous, and Mei keeps her moment. But tuning out sends its own message, that her celebration is something to wait through. Letting someone shine means actually being there to see it.",
       "next": "Put the phone away and ask Mei to read you her favorite page. Save your news for the drive home.",
       "close": "Being glad for someone means showing up for it."
      }
     }
    },
    "adult": {
     "place": "Pizza place · Thursday evening",
     "text": "Your daughter Mei just won her first reading award, and you and your mom have taken her out for pizza to celebrate. Mei is showing her certificate around the table for the third time. You have news too: this afternoon you were offered a promotion you have worked toward for years. It is all you can think about.",
     "ask": "Mei is still telling her story. What do you do?",
     "talk": "When is it hardest for you to let someone else have the spotlight? Who has made room for you to shine?",
     "choices": {
      "favorite": {
       "label": "Ask Mei which book was her favorite, and save your news for another evening",
       "impact": "Mei gets an evening that is entirely hers, and she learns that her parent delights in her. Your news loses nothing by waiting a day. Peter says God lifts up the humble in his own time, which frees you to keep the spotlight on your child tonight.",
       "next": "Call your mom tomorrow with your news, or tell her after Mei is in bed. Tonight, keep asking Mei questions.",
       "close": "Your news can wait. Tonight can be hers."
      },
      "guess": {
       "label": "Lean over to your mom and say, “Oh, and guess what happened at work today?”",
       "impact": "Big news is hard to sit on, and you have every reason to be proud. But the conversation will likely shift to the adults and your career, and Mei may notice her award fading into the background. Children are quick to read where the attention goes.",
       "next": "Turn it back right away: “Sorry, Mei, that was your moment. Which book was your favorite?” Share your news later.",
       "close": "Two pieces of good news can share a week, just not a moment."
      },
      "scroll": {
       "label": "Keep your news to yourself, but answer work messages on your phone for the rest of dinner",
       "impact": "Holding back the news was generous, and Mei keeps her moment. But being half present sends its own message, that her celebration is something to wait through. Letting someone shine means actually being there to see it.",
       "next": "Put the phone away and ask Mei to read you her favorite page. The messages can wait until she is asleep.",
       "close": "Being glad for someone means showing up for it."
      }
     }
    }
   }
  },
  {
   "id": "humility-hands",
   "title": "First hand up, again",
   "place": "Science class · Tuesday morning",
   "verse": {
    "ref": "Mark 9:35",
    "usfm": "MRK.9.35"
   },
   "text": "You know almost every answer in science, and your hand is always first in the air. Today Mrs. Kowalski asks about the water cycle, and your arm shoots up again. Across the room, Yasmin raises her hand halfway, then lowers it. Mrs. Kowalski looks from you to her.",
   "ask": "Your hand is still up. What do you do?",
   "alt": "In a classroom, the teacher looks around with one hand out while a classmate in a hijab sits nervously and your hand is raised.",
   "talk": "Who in your class has good ideas but rarely gets to share them? How could you make a little room for them?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "hopeful",
     "raise"
    ],
    "them": [
     [
      "teacher",
      "caring",
      "half"
     ],
     [
      "k6",
      "nervous",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "wave",
     "kind": "risky",
     "act": "yell",
     "label": "Wave your hand higher and call out, “Ooh, I know this one”",
     "impact": "Knowing the answer feels great, and you’re not wrong to be excited. But when the same person always goes first, quieter kids like Yasmin usually stop trying. The class then misses ideas it never gets to hear.",
     "next": "On the next question, count to five before you raise your hand. If Yasmin’s hand goes up, let it be her turn.",
     "close": "Sometimes the best answer is the one you let someone else give."
    },
    {
     "id": "vanish",
     "kind": "mixed",
     "act": "silent",
     "label": "Put your hand down and stop raising it for the rest of class",
     "impact": "Lowering your hand gives others room, and that’s a kind move. But disappearing for the whole class isn’t the goal either. Your ideas matter too, and Mrs. Kowalski might wonder whether something is wrong.",
     "next": "Wait a beat before each question, then join in once a few others have had a chance.",
     "close": "Making room isn’t the same as making yourself vanish."
    },
    {
     "id": "nod",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Lower your hand and give Yasmin a small nod that says, “Go for it”",
     "impact": "Now Mrs. Kowalski can call on Yasmin, and your nod tells her you think her idea is worth hearing. You still know the answer. Jesus said whoever wants to be first should be willing to be last, and sometimes that just means waiting.",
     "next": "If she answers, tell her after class, “Good answer.” Keep raising your hand on other questions, just not first every time.",
     "close": "You can know the answer and still let someone else say it."
    }
   ],
   "levels": {
    "upper": {
     "text": "You know almost every answer in science, and your hand always goes up first. Today Mrs. Kowalski asks about the water cycle. Your arm shoots up again. Across the room, Yasmin raises her hand halfway, then puts it down.",
     "ask": "Your hand is still up. What do you do?",
     "talk": "Who in your class has good ideas but doesn’t get to share them much? How could you make room?",
     "choices": {
      "wave": {
       "label": "Wave your hand higher and call out, “Ooh, I know this one”",
       "impact": "Knowing the answer feels great. But when one kid always goes first, quieter kids like Yasmin often stop trying. Then nobody gets to hear their ideas.",
       "next": "Next time, count to five before you raise your hand. If Yasmin’s hand goes up, let her go.",
       "close": "Sometimes the best answer is the one you let someone else give."
      },
      "vanish": {
       "label": "Put your hand down and don’t raise it again all class",
       "impact": "Lowering your hand gives others room, and that is kind. But hiding for the whole class isn’t the goal. Your ideas matter too.",
       "next": "Wait a moment before each question. Then join in after others have had a turn.",
       "close": "Making room doesn’t mean disappearing."
      },
      "nod": {
       "label": "Lower your hand and give Yasmin a small nod, like “Go for it”",
       "impact": "Now Mrs. Kowalski can call on Yasmin, and your nod tells her she has good ideas. You still know the answer. Jesus said the one who wants to be first should be willing to go last.",
       "next": "If she answers, tell her later, “Good answer.” Keep raising your hand, just not first every time.",
       "close": "You can know the answer and let someone else say it."
      }
     }
    },
    "early": {
     "title": "Hand up first",
     "place": "Classroom · carpet time",
     "text": "Your teacher asks a question. You know it. Your hand goes up first, like always. Yasmin puts her hand up a little. Then she puts it down.",
     "ask": "Your hand is up. What do you do?",
     "talk": "Who in your class is quiet? How can you give them a turn?",
     "choices": {
      "wave": {
       "label": "Wave your hand and say, “Me, me, I know”",
       "impact": "Knowing things is fun. But Yasmin stops trying. Quiet kids need turns too.",
       "next": "Next time, count to five. Let Yasmin go first.",
       "close": "Letting others go first is kind."
      },
      "vanish": {
       "label": "Put your hand down and stay quiet all day",
       "impact": "You let others have a turn. That is kind. But your ideas are good too.",
       "next": "Wait a little. Then put your hand up again.",
       "close": "You can wait and still talk."
      },
      "nod": {
       "label": "Put your hand down and smile at Yasmin",
       "impact": "Now Yasmin gets a turn. She feels brave. Jesus said it is good to let others go first.",
       "next": "Tell Yasmin, “Good answer,” after.",
       "close": "You can know it and let a friend say it."
      }
     }
    },
    "high": {
     "place": "Biology class · Tuesday morning",
     "text": "In biology you usually know the answer before Mrs. Kowalski finishes asking, and your hand is almost always first. Today she asks about cellular respiration, and up it goes. Across the room, Yasmin, who rarely speaks, half-raises her hand, then lets it drop. Mrs. Kowalski glances between you.",
     "ask": "Your hand is still up. What do you do?",
     "talk": "Where do you take up more space than you realize? Who around you has insight that rarely gets heard?",
     "choices": {
      "wave": {
       "label": "Keep your hand high and start answering before she calls on anyone",
       "impact": "Knowing the material is a real strength, and enthusiasm isn’t a flaw. But when one voice always fills the silence, quieter students learn it isn’t worth trying. The whole class loses ideas it never gets to hear, including ones that might surprise you.",
       "next": "Try a personal rule for a week: count to five before you raise your hand, and let anyone who hesitates go first.",
       "close": "Sometimes leadership looks like leaving a space open."
      },
      "vanish": {
       "label": "Drop your hand and decide to stay quiet for the rest of the period",
       "impact": "Stepping back makes room, and that instinct is good. But going silent for the whole class swings too far. Your contributions matter too, and humility isn’t the same as hiding what you know.",
       "next": "Hold back on the first few questions, then join in once others have spoken. Aim to build on their answers.",
       "close": "Making room isn’t the same as making yourself vanish."
      },
      "nod": {
       "label": "Lower your hand and give Yasmin a small nod that says, “Go for it”",
       "impact": "Mrs. Kowalski now has room to call on Yasmin, and your nod signals that you think her answer is worth hearing. Jesus told his followers that whoever wants to be first must be willing to be last, and sometimes that looks like simply waiting.",
       "next": "If she answers, tell her after class, “That was a good point.” Keep contributing on other questions, just not first every time.",
       "close": "You can know the answer and still let someone else give it."
      }
     }
    },
    "adult": {
     "title": "First voice in the room",
     "place": "Conference room · Tuesday meeting",
     "text": "In team meetings you usually have an answer before your manager, Mrs. Kowalski, finishes asking the question. Today she asks for ideas on a client problem, and you lean forward to speak, as usual. Across the table, Yasmin, a newer and quieter colleague, starts to say something and then stops. Mrs. Kowalski glances between the two of you.",
     "ask": "You’re about to speak. What do you do?",
     "talk": "Where do you take up more space than you realize? Whose insight around you rarely gets heard?",
     "choices": {
      "wave": {
       "label": "Jump in with your idea before anyone else can start",
       "impact": "Your experience is valuable, and quick thinking is a real strength. But when one voice always fills the silence, quieter colleagues learn it isn’t worth trying. The team loses ideas it never gets to hear, including ones that might be better than yours.",
       "next": "Try a personal rule for a month: let at least two people speak before you do, and build on what they say.",
       "close": "Sometimes leadership looks like leaving a space open."
      },
      "vanish": {
       "label": "Sit back and decide not to say anything for the rest of the meeting",
       "impact": "Stepping back makes room, and that instinct is good. But withdrawing completely swings too far. Your team needs your experience too, and humility isn’t the same as holding back what you know.",
       "next": "Hold your thoughts for the first round, then add yours by building on what others have said.",
       "close": "Making room isn’t the same as making yourself vanish."
      },
      "nod": {
       "label": "Pause, turn to Yasmin and say, “Go ahead, I’d like to hear your idea”",
       "impact": "You hand Yasmin the floor and signal to everyone that her thinking is worth hearing. Jesus told his followers that whoever wants to be first must be willing to be last, and in meetings that often looks like simply waiting.",
       "next": "Afterward, tell Yasmin specifically what was useful in her idea. In future meetings, keep making room before you speak.",
       "close": "You can have the answer and still let someone else give it."
      }
     }
    }
   }
  },
  {
   "id": "humility-gameball",
   "title": "The game ball",
   "place": "Soccer field · after the game",
   "verse": {
    "ref": "Proverbs 27:2",
    "usfm": "PRO.27.2"
   },
   "text": "Your team just won, and in the huddle Coach Mahoney hands you the game ball. “For the winning goal,” he says, and everyone cheers. But that goal happened because Imani dribbled past two defenders and passed it right to you. She’s clapping along with everyone else.",
   "ask": "Everyone is looking at you. What do you do?",
   "alt": "On a soccer field, the coach beams with one hand out while a teammate in a jersey smiles and you hold the ball.",
   "talk": "Who helps you do well but doesn’t always get noticed? How could you thank them this week?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "embarrassed",
     "hold",
     "ball"
    ],
    "them": [
     [
      "coach",
      "happy",
      "half"
     ],
     [
      "k12",
      "smile",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "lucky",
     "kind": "mixed",
     "act": "ignore",
     "label": "Shrug and say, “It was nothing. I just got lucky”",
     "impact": "You’re trying not to show off, and that comes from a good place. But “just lucky” isn’t true, and it still leaves Imani’s pass unseen. You can be humble without pretending you did nothing.",
     "next": "Try, “Thanks, Coach. Honestly, Imani made that goal happen.” Then toss her the ball.",
     "close": "Humble isn’t pretending. It’s telling the whole story."
    },
    {
     "id": "credit",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Say, “Thanks, Coach, but Imani set it up,” and hand her the ball",
     "impact": "You accept the thanks and add the part people missed. Imani’s great play finally gets seen, and the team hears that passes matter too. Proverbs says to let praise come from someone else’s mouth, not your own, and you just passed some along.",
     "next": "At the next practice, look for another teammate doing quiet, important work, and say so out loud.",
     "close": "Shared credit makes the whole team stronger."
    },
    {
     "id": "brag",
     "kind": "risky",
     "act": "joke",
     "label": "Hold the ball up high and say, “That’s what I do”",
     "impact": "Scoring the winning goal is a real thrill, and enjoying it is natural. But bragging in the huddle can make the people who helped feel invisible, especially Imani. Teammates usually notice who shares the credit and who keeps it.",
     "next": "It isn’t too late. Add, “Wait, Imani’s pass did most of the work,” before the huddle breaks up.",
     "close": "Let other people do the praising."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your team just won. In the huddle, Coach Mahoney hands you the game ball. “For the winning goal,” he says, and everyone cheers. But Imani got past two players and passed it right to you. She is clapping with everyone else.",
     "ask": "Everyone is looking at you. What do you do?",
     "talk": "Who helps you do well but doesn’t always get noticed? How could you thank them?",
     "choices": {
      "lucky": {
       "label": "Shrug and say, “It was nothing. I just got lucky”",
       "impact": "You don’t want to show off, and that is good. But it wasn’t just luck. And nobody notices Imani’s great pass.",
       "next": "Try, “Thanks, Coach. Imani really made that goal happen.” Then toss her the ball.",
       "close": "Humble means telling the whole story."
      },
      "credit": {
       "label": "Say, “Thanks, Coach, but Imani set it up,” and hand her the ball",
       "impact": "You say thanks and add the part people missed. Now everyone sees Imani’s great pass. Proverbs says to let praise come from others, not from your own mouth.",
       "next": "At the next practice, notice another teammate’s good work and say it out loud.",
       "close": "Sharing the credit makes the team stronger."
      },
      "brag": {
       "label": "Hold the ball up high and say, “That’s what I do”",
       "impact": "Scoring the winning goal is exciting. But bragging can make teammates feel like their help didn’t count. Imani might feel left out.",
       "next": "Add, “Wait, Imani’s pass did most of the work,” before the huddle ends.",
       "close": "Let other people do the praising."
      }
     }
    },
    "early": {
     "text": "Your team won the game. Coach Mahoney gives you the ball. “For the big goal,” he says. But Imani kicked the ball to you first. She claps with everyone.",
     "ask": "Everyone looks at you. What do you do?",
     "talk": "Who helps you a lot? How can you say thank you to them?",
     "choices": {
      "lucky": {
       "label": "Shrug and say, “I just got lucky”",
       "impact": "You don’t want to show off. That is good. But no one hears about Imani’s kick.",
       "next": "Say, “Imani helped me score.”",
       "close": "Tell the whole story."
      },
      "credit": {
       "label": "Say, “Imani helped,” and give her the ball",
       "impact": "Now everyone knows about Imani’s kick. She feels happy. The Bible says to let others say nice things about you.",
       "next": "At the next game, cheer for a friend’s good kick.",
       "close": "Good teams share."
      },
      "brag": {
       "label": "Hold up the ball and say, “I’m the best”",
       "impact": "Scoring feels great. But Imani helped too. Now she feels left out.",
       "next": "Say, “Imani helped me. Thanks, Imani.”",
       "close": "Let others say the nice things."
      }
     }
    },
    "high": {
     "place": "Varsity field · after the game",
     "text": "Your team just won a tight varsity game, and in the huddle Coach Mahoney tosses you the game ball. “For the winner,” he says, and the team erupts. But you know that goal was mostly Imani’s work. She beat two defenders and slid the perfect pass across. She’s clapping along, and nobody has said her name.",
     "ask": "The whole team is looking at you. What do you do?",
     "talk": "Whose quiet work tends to make you look good? How easy or hard is it for you to give public credit?",
     "choices": {
      "lucky": {
       "label": "Shrug it off with, “Honestly, it was nothing. Right place, right time”",
       "impact": "You’re trying not to make it about you, which is a good instinct. But the shrug is not the whole truth, and it still leaves Imani’s play unseen. Downplaying yourself isn’t the same as honoring the person who made it possible.",
       "next": "Add the missing piece: “Thanks, Coach, but that was Imani’s goal as much as mine.” Then hand her the ball.",
       "close": "Humility tells the whole story, not a smaller one."
      },
      "credit": {
       "label": "Say, “Thanks, Coach, but Imani set that up,” and hand her the ball",
       "impact": "You receive the thanks and redirect it to where it belongs. Imani’s play finally gets seen, and the team hears that the assist matters as much as the finish. Proverbs says to let praise come from someone else, not your own mouth, and you just gave some away.",
       "next": "Make it a habit: in each game recap, name one teammate whose quiet work made a difference.",
       "close": "Credit shared tends to come back as trust."
      },
      "brag": {
       "label": "Raise the ball over your head and say, “That’s what I do”",
       "impact": "Scoring the winner is a rush, and enjoying it is natural. But claiming it in front of the team can make the people who set it up feel invisible. Teammates notice who shares credit and who collects it, and that shapes how a locker room feels.",
       "next": "Before the huddle breaks, add, “For real, though, Imani’s pass did most of the work.” It still counts if it comes second.",
       "close": "Let other people do the praising."
      }
     }
    },
    "adult": {
     "place": "Rec league field · Saturday morning",
     "text": "Your church’s adult soccer team just won the league semifinal, and in the huddle Coach Mahoney, who organizes the team, hands you the game ball. “For the winner,” he says, and everyone cheers. But you know Imani did most of the work, beating two defenders and setting you up. She’s clapping along with everyone else.",
     "ask": "The whole team is looking at you. What do you do?",
     "talk": "Whose quiet work tends to make you look good, at work or at home? How easy is it for you to give public credit?",
     "choices": {
      "lucky": {
       "label": "Wave it off with, “Honestly, it was nothing. Right place, right time”",
       "impact": "You’re trying not to make it about yourself, which is a good instinct. But the shrug isn’t the whole truth, and it still leaves Imani’s play unseen. Downplaying yourself is not the same as honoring the person who made it possible.",
       "next": "Add the missing piece: “Thanks, but that was Imani’s goal as much as mine.” Then hand her the ball.",
       "close": "Humility tells the whole story, not a smaller one."
      },
      "credit": {
       "label": "Say, “Thanks, Coach, but Imani set that up,” and hand her the ball",
       "impact": "You receive the thanks and redirect it to where it belongs. Imani’s play gets seen, and everyone hears that the assist matters as much as the finish. Proverbs says to let praise come from someone else’s mouth, not your own, and you just passed some along.",
       "next": "Carry the habit beyond the field: this week, publicly credit one coworker or family member whose quiet work helped you.",
       "close": "Credit shared tends to come back as trust."
      },
      "brag": {
       "label": "Raise the ball over your head and say, “Still got it”",
       "impact": "Scoring the winner is a rush at any age, and enjoying it is natural. But claiming it in front of the team can make the person who set it up feel invisible. People notice who shares credit and who collects it, even in a friendly league.",
       "next": "Before the huddle breaks, add, “Seriously, Imani’s pass did most of the work.” It still counts if it comes second.",
       "close": "Let other people do the praising."
      }
     }
    }
   }
  },
  {
   "id": "humility-castlist",
   "title": "Top of the cast list",
   "place": "School hallway · after lunch",
   "verse": {
    "ref": "1 Corinthians 4:7",
    "usfm": "1CO.4.7"
   },
   "text": "The cast list for the spring musical is up, and your name is at the top. You got the lead. Diego is already calling down the hall, “Way to go, star.” Then you spot your friend Ingrid’s name in the chorus. You both practiced for weeks, and now she won’t look at you.",
   "ask": "Diego wants to celebrate. What do you do?",
   "alt": "In a school hallway, one friend waves happily while another stands looking down with her arms wrapped around herself.",
   "talk": "How do you act when you get something a friend wanted? What gifts do you have that you didn’t earn on your own?",
   "scene": {
    "bg": "hall",
    "me": [
     "happy",
     "together"
    ],
    "them": [
     [
      "k9",
      "happy",
      "wave"
     ],
     [
      "k3",
      "down",
      "hug"
     ]
    ]
   },
   "choices": [
    {
     "id": "ingrid",
     "kind": "strong",
     "act": "help",
     "to": 1,
     "label": "Thank Diego quickly, then go to Ingrid and say, “You sang so well at tryouts. Want to practice together?”",
     "impact": "You enjoy the news without pushing your friend aside. Ingrid might still feel sad, and that’s okay, but she knows you see her. Paul reminds believers that every gift they have was given to them, so nobody has a reason to brag.",
     "next": "Tonight, thank God for the part and for the voice he gave you. At the first rehearsal, save Ingrid a seat.",
     "close": "Every gift you have was a gift first."
    },
    {
     "id": "party",
     "kind": "risky",
     "act": "giveIn",
     "to": 0,
     "label": "Celebrate loudly with Diego right there, singing a line from your big song",
     "impact": "Getting the lead is huge, and wanting to celebrate makes total sense. But a loud party in front of Ingrid can make her disappointment sting even more. She might start keeping her distance for the whole show.",
     "next": "Pause and go find Ingrid. Say, “I wish we were both up front. You were great at tryouts.”",
     "close": "Celebrate, but keep an eye out for who’s hurting."
    },
    {
     "id": "pray",
     "kind": "mixed",
     "act": "pray",
     "label": "Say a quick prayer for Ingrid, then hurry off to class so you don’t have to face her",
     "impact": "Praying for Ingrid shows you really care about her. But rushing past might look to her like you’re too proud to talk now. A prayer can be the start of kindness, and then it usually needs your feet too.",
     "next": "At lunch tomorrow, sit with her and say, “I’m sorry it didn’t go the way you hoped. I’m glad we’re in it together.”",
     "close": "Pray for your friend, then go be one."
    }
   ],
   "levels": {
    "upper": {
     "text": "The list for the spring musical is up, and your name is at the top. You got the lead. Diego shouts, “Way to go, star.” Then you see your friend Ingrid’s name in the chorus. You both practiced for weeks. She won’t look at you.",
     "ask": "Diego wants to celebrate. What do you do?",
     "talk": "How do you act when you get something a friend wanted? What gifts has God given you?",
     "choices": {
      "ingrid": {
       "label": "Thank Diego, then tell Ingrid, “You sang so well. Want to practice together?”",
       "impact": "You enjoy the news but don’t forget your friend. Ingrid might still feel sad, but she knows you care. The Bible reminds us that every gift we have was given to us.",
       "next": "Tonight, thank God for the part and your voice. At the first practice, save Ingrid a seat.",
       "close": "Every gift you have was a gift first."
      },
      "party": {
       "label": "Celebrate loudly with Diego right there, singing your big song",
       "impact": "Getting the lead is exciting, and celebrating makes sense. But a loud party in front of Ingrid can make her feel worse. She might stay away from you.",
       "next": "Go find Ingrid and say, “I wish we were both up front. You were great.”",
       "close": "Celebrate, but notice who is sad."
      },
      "pray": {
       "label": "Say a quick prayer for Ingrid, then hurry to class so you don’t have to talk",
       "impact": "Praying for Ingrid shows you care. But rushing past might make her think you are too proud to talk. A prayer is a good start, and then kindness needs your feet.",
       "next": "At lunch, sit with Ingrid and say, “I’m sorry. I’m glad we’re in the show together.”",
       "close": "Pray for your friend, then go be one."
      }
     }
    },
    "early": {
     "title": "The lion part",
     "place": "School hall · after lunch",
     "text": "Your class is doing a play. You get to be the lion. Diego cheers for you. Your friend Ingrid wanted to be the lion. She is a tree. She looks sad.",
     "ask": "What do you do?",
     "talk": "How do you feel when you get something a friend wanted? What did God give you?",
     "choices": {
      "ingrid": {
       "label": "Go to Ingrid and say, “Want to practice with me?”",
       "impact": "You are happy, but you think of Ingrid. She feels a little better. Everything good you have came from God.",
       "next": "Thank God for your part tonight. Sit by Ingrid at practice.",
       "close": "Good things are gifts from God."
      },
      "party": {
       "label": "Roar and jump with Diego right by Ingrid",
       "impact": "Being the lion is fun. But Ingrid is sad. Your loud party makes her feel worse.",
       "next": "Go to Ingrid. Say, “You will be a great tree.”",
       "close": "Be happy, and see who is sad."
      },
      "pray": {
       "label": "Pray for Ingrid, then walk away fast",
       "impact": "Praying for Ingrid is kind. But she sees you walk away. She feels alone.",
       "next": "Sit with Ingrid at lunch. Say, “I’m glad we are in the play.”",
       "close": "Pray, then go be a friend."
      }
     }
    },
    "high": {
     "place": "School hallway · after lunch",
     "text": "The cast list for the spring musical just went up, and your name is at the top: you got the lead. Diego is already shouting down the hall, “Way to go, star.” Then you see your close friend Ingrid’s name in the ensemble. You both wanted this part. She’s staring at the floor.",
     "ask": "Diego wants to celebrate. What do you do?",
     "talk": "How do you carry it when you get something a friend wanted? Which of your gifts do you tend to treat as purely your own achievement?",
     "choices": {
      "ingrid": {
       "label": "Thank Diego quickly, then go to Ingrid and say, “You were amazing at callbacks. Run lines with me?”",
       "impact": "You let yourself be glad without letting the news run over your friend. Ingrid may still be disappointed, and that’s fair, but she knows you see her. Paul asks what any of us has that we didn’t receive, which takes the swagger out of even a well-earned win.",
       "next": "Tonight, thank God for the part and for the voice you were given. At the first rehearsal, make a point of sitting with Ingrid.",
       "close": "Every gift you have was a gift first."
      },
      "party": {
       "label": "Celebrate loudly with Diego right there, belting a line from your big number",
       "impact": "Landing the lead is a big deal, and wanting to celebrate is completely fair. But a victory lap right in front of Ingrid will likely make her disappointment sharper. It could cool the friendship for the whole run of the show.",
       "next": "Find Ingrid before the day ends and say, “I wish we were both up front. You were great in auditions.”",
       "close": "Celebrate, but keep an eye out for who’s hurting."
      },
      "pray": {
       "label": "Pray silently for Ingrid, then slip off to class so you don’t have to face her",
       "impact": "Praying for her shows real care. But avoiding her right now can read as pride, as if you’re above talking to her. Prayer is a good beginning, and it usually wants to turn into an actual conversation.",
       "next": "At lunch tomorrow, sit with her and say, “I’m sorry it didn’t go the way you hoped. I’m really glad we’re in this together.”",
       "close": "Pray for your friend, then go be one."
      }
     }
    },
    "adult": {
     "place": "Community theater hallway · Monday evening",
     "text": "The community theater’s cast list is posted, and your name is at the top. You got the lead. Diego, a fellow cast member, is already calling, “Way to go, star.” Then you see your longtime friend Ingrid’s name in the ensemble. You prepared your auditions together, and she wanted this role badly. She is staring at the floor.",
     "ask": "Diego wants to celebrate. What do you do?",
     "talk": "How do you carry it when you get something a friend wanted? Which of your gifts do you tend to treat as purely your own achievement?",
     "choices": {
      "ingrid": {
       "label": "Thank Diego, then go to Ingrid and say, “Your audition was wonderful. Would you run lines with me?”",
       "impact": "You let yourself be glad without letting the news run over your friend. Ingrid may still be disappointed, and that is fair, but she knows you see her. Paul asks what any of us has that we didn’t receive, which takes the swagger out of even a well-earned win.",
       "next": "Tonight, thank God for the role and for the voice you were given. At the first rehearsal, make a point of sitting with Ingrid.",
       "close": "Every gift you have was a gift first."
      },
      "party": {
       "label": "Celebrate loudly with Diego right there, belting a line from your big number",
       "impact": "Landing the lead is a big deal, and wanting to celebrate is completely fair. But a victory lap right in front of Ingrid will likely sharpen her disappointment. It could strain the friendship through months of rehearsals.",
       "next": "Find Ingrid before you leave tonight and say, “I wish we were both up front. Your audition was beautiful.”",
       "close": "Celebrate, but keep an eye out for who’s hurting."
      },
      "pray": {
       "label": "Say a silent prayer for Ingrid, then head straight for your car so you don’t have to face her",
       "impact": "Praying for her shows real care. But avoiding her right now can read as pride, as if you’re above talking to her. Prayer is a good beginning, and it usually wants to turn into an actual conversation.",
       "next": "Call or text her tomorrow: “I’m sorry it didn’t go the way you hoped. I’m really glad we’re doing this show together.”",
       "close": "Pray for your friend, then go be one."
      }
     }
    }
   }
  }
 ]
});
