/* ChoiceLabs — Sharing your faith (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js witness */
CRData.pack({
 "topic": "witness",
 "scenarios": [
  {
   "id": "witness-dinner",
   "title": "Eyes closed at dinner",
   "place": "Leilani’s kitchen · Friday night",
   "verse": {
    "ref": "Daniel 6:10",
    "usfm": "DAN.6.10"
   },
   "text": "You’re having dinner at Leilani’s house for the first time. Before you eat, you close your eyes and quietly thank God, like your family always does. When you look up, Leilani is staring. “Wait, were you praying? Why?” Your cheeks get warm.",
   "ask": "Leilani is waiting for an answer. What do you say?",
   "alt": "In a kitchen at a dinner table, your friend Leilani looks across at you with a curious face.",
   "talk": "Has anyone ever asked you about something you do because of your faith? What did you say?",
   "scene": {
    "bg": "home",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k7",
      "curious",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "simple",
     "kind": "strong",
     "act": "honest",
     "label": "Smile and say, “I was thanking God for the food. My family does it before every meal”",
     "impact": "A short, true answer tells Leilani what you were doing without making dinner feel strange. Saying it calmly shows that praying is a normal, happy part of your life. She might ask more, or she might just pass the rice, and both are fine.",
     "next": "If she asks more, answer in a sentence or two, then ask her something about her own family. Then enjoy dinner.",
     "close": "A small, true answer is often all a question needs."
    },
    {
     "id": "nothing",
     "kind": "mixed",
     "act": "hide",
     "label": "Say, “Oh, it’s nothing,” and start eating fast",
     "impact": "Wanting the awkward moment to end makes sense. But “nothing” isn’t quite true, and it makes praying look like something to hide. Leilani might also feel she asked something wrong.",
     "next": "You can still circle back: “Actually, I was saying thanks to God. My family does that.” One sentence is enough.",
     "close": "Thanking God is nothing to be embarrassed about."
    },
    {
     "id": "speech",
     "kind": "risky",
     "act": "calm",
     "label": "Explain all about prayer and tell Leilani her family should start praying before meals too",
     "impact": "You love God, so wanting Leilani to know him makes sense. But turning a simple question into a lesson at her own table can make her family feel judged. She might decide not to ask you anything about faith again.",
     "next": "Next time, answer just what she asked, kindly and briefly. If she wants to know more, she can ask, and you can share then.",
     "close": "People listen best when they don’t feel pushed."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are having dinner at Leilani’s house. Before you eat, you close your eyes and quietly thank God, like your family always does. When you look up, Leilani is staring. “Were you praying? Why?” Your cheeks get warm.",
     "ask": "Leilani is waiting. What do you say?",
     "talk": "Has someone asked you about something you do because of your faith? What did you say?",
     "choices": {
      "simple": {
       "label": "Smile and say, “I was thanking God for the food. My family always does”",
       "impact": "A short, true answer tells Leilani what you were doing. Saying it calmly shows that praying is a normal part of your life. She might ask more, or just pass the rice.",
       "next": "If she asks more, answer in a sentence or two. Then ask her something about her family.",
       "close": "A short, true answer is often all a question needs."
      },
      "nothing": {
       "label": "Say, “Oh, it’s nothing,” and start eating fast",
       "impact": "Wanting the awkward feeling to stop makes sense. But “nothing” is not quite true. It can make praying seem like something to hide.",
       "next": "You can still say, “Actually, I was thanking God. My family does that.” One sentence is enough.",
       "close": "Thanking God is nothing to hide."
      },
      "speech": {
       "label": "Explain all about prayer and tell her family they should pray before meals too",
       "impact": "Wanting Leilani to know God makes sense. But a long talk at her own table can make her family feel judged. She might not want to ask you questions again.",
       "next": "Next time, answer just what she asked, kindly and briefly. If she wants to know more, she will ask.",
       "close": "People listen best when they do not feel pushed."
      }
     }
    },
    "early": {
     "text": "You eat dinner at Leilani’s house. First, you close your eyes. You thank God for the food. Leilani asks, “Why did you do that?” Your face feels warm.",
     "ask": "Leilani wants to know. What do you say?",
     "talk": "Has a friend asked you about God? What did you say?",
     "choices": {
      "simple": {
       "label": "Say, “I was thanking God for my food”",
       "impact": "You tell the truth in a short way. Leilani learns something new about you. Then you both eat.",
       "next": "If she asks more, tell her a little. Then ask about her family too.",
       "close": "A short, true answer is enough."
      },
      "nothing": {
       "label": "Say, “Nothing,” and eat fast",
       "impact": "You did not want to feel funny. But that is not quite true. Leilani may think praying is a secret.",
       "next": "Say, “I was saying thank you to God.” That is all you need.",
       "close": "Saying thanks to God is not a secret."
      },
      "speech": {
       "label": "Tell her family they all have to pray too",
       "impact": "You love God, and that is good. But this is their table. They might feel bossed. Leilani may stop asking you things.",
       "next": "Just answer what she asked. Be kind and keep it short.",
       "close": "Kind words help people listen."
      }
     }
    },
    "high": {
     "place": "A teammate’s kitchen · after the game",
     "text": "After the game, your teammate Leilani invites you to stay for dinner with her family. Before you eat, you bow your head for a few seconds, the way you always do. When you look up, Leilani is watching with a half smile. “Wait, were you praying? Is that a thing you do?”",
     "ask": "Everyone at the table heard. What do you say?",
     "talk": "When has your faith shown up somewhere people didn’t expect? How did it feel to be asked about it?",
     "choices": {
      "simple": {
       "label": "Smile and say, “Yeah, I was thanking God for the food. It’s a habit from home”",
       "impact": "A short, honest answer names what you were doing without turning dinner into a debate. Saying it easily shows that faith is a normal, glad part of your life, not a performance. Leilani might ask more, or the food might just keep moving, and both are fine.",
       "next": "If she follows up, answer in a sentence or two and ask her family about their own traditions. Then just enjoy the meal.",
       "close": "A small, true answer is often all a question needs."
      },
      "nothing": {
       "label": "Shrug, say, “Oh, it’s nothing,” and dig in quickly",
       "impact": "Wanting the attention to pass is understandable, especially at someone else’s table. But “nothing” isn’t quite true, and it quietly signals that your faith is something to be embarrassed about. Leilani may also feel she asked something she shouldn’t have.",
       "next": "You can still circle back later: “Hey, I was thanking God earlier. My family does that.” One relaxed sentence clears it up.",
       "close": "Thanking God doesn’t need an apology."
      },
      "speech": {
       "label": "Explain why prayer matters and suggest her family try praying before meals too",
       "impact": "Wanting people you like to know God makes sense. But turning a simple question into a lesson at their own table can feel like a judgment on how they live. Her family could leave the meal feeling lectured, and Leilani might stop asking you about faith.",
       "next": "Next time, answer the question that was asked, briefly and warmly. Real curiosity comes back on its own, and you can say more then.",
       "close": "People listen best when they don’t feel pushed."
      }
     }
    },
    "adult": {
     "title": "Grace at a team dinner",
     "place": "A coworker’s kitchen · Friday evening",
     "text": "Your coworker Leilani invited the new team over for dinner, and you are the last to sit down. Out of habit, you bow your head for a few seconds and silently give thanks. When you look up, Leilani is watching with a curious smile. “Were you just praying? I didn’t know you did that.” Two other guests glance your way.",
     "ask": "The table has gone quiet. What do you say?",
     "talk": "Where does your faith show up in ordinary routines? How do you usually respond when someone notices?",
     "choices": {
      "simple": {
       "label": "Smile and say, “I was. I like to thank God before I eat. It’s a habit I grew up with”",
       "impact": "A short, unembarrassed answer tells the truth without making the evening about you. It shows that faith is an ordinary, glad part of your life rather than a statement. Leilani may ask more over dessert or may simply pass the salad, and either is fine.",
       "next": "If she follows up, answer briefly and ask about the traditions she grew up with. Then let the dinner be a dinner.",
       "close": "A small, true answer is often all a question needs."
      },
      "nothing": {
       "label": "Laugh it off with “Oh, just a moment to myself” and reach for the bread",
       "impact": "Not wanting to stand out among new colleagues is understandable. But the answer quietly sidesteps the truth, and it suggests your faith is something to keep out of view. Leilani may also wonder whether she asked something too personal.",
       "next": "You can circle back later, privately: “You asked earlier. I was giving thanks. It’s just part of how I live.” One relaxed sentence is enough.",
       "close": "Gratitude to God doesn’t need an apology."
      },
      "speech": {
       "label": "Explain why prayer matters and suggest everyone at the table try it before meals",
       "impact": "Wanting the people around you to know God is a good desire. But turning a host’s curious question into a lesson at her own table can feel like a verdict on how she lives. Guests may leave feeling lectured, and the door to a real conversation could quietly close.",
       "next": "Next time, answer the question that was asked, warmly and briefly. If the curiosity is real, it will come back, and you can say more then.",
       "close": "People listen best when they don’t feel pushed."
      }
     }
    }
   }
  },
  {
   "id": "witness-flyer",
   "title": "The game night flyer",
   "place": "School bus · Thursday afternoon",
   "verse": {
    "ref": "John 1:46",
    "usfm": "JHN.1.46"
   },
   "text": "Your church is having a game night on Friday, and you have a flyer in your hand. Tomas, who sits next to you on the bus every day, loves board games. Your heart thumps a little. What if he thinks it’s weird? The bus is two stops from his house.",
   "ask": "Two stops to go. What do you do?",
   "alt": "On a school bus, you hold a paper flyer while your friend Tomas sits beside you, smiling.",
   "talk": "Who is someone you could invite to something at church? What makes an invitation easy to say yes or no to?",
   "scene": {
    "bg": "bus",
    "me": [
     "nervous",
     "hold",
     "paper"
    ],
    "them": [
     [
      "k5",
      "smile",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "stuff",
     "kind": "risky",
     "act": "grab",
     "label": "Stuff the flyer in his backpack and laugh, “Now you have to come”",
     "impact": "You’re excited and want Tomas there, which is a kind thing to want. But a joke that says “you have to” can make him feel trapped. If he doesn’t want to go, it is now harder for him to say so, and he might start avoiding the subject.",
     "next": "Make it a real question instead: “Want to come? No pressure at all.” Then let his answer be his.",
     "close": "An invitation is a gift, not a trap."
    },
    {
     "id": "invite",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Hold out the flyer and ask, “Want to come to game night at my church? Totally fine if not”",
     "impact": "A simple invitation with an easy way out lets Tomas decide for himself. When Philip told his friend Nathanael about Jesus, he didn’t argue. He invited him to come and see for himself. Yes or no, Tomas knows you wanted him there.",
     "next": "If he says yes, sit with him and introduce him to a few people. If he says no, keep being his bus buddy just the same.",
     "close": "Your job is to invite. The choice is his."
    },
    {
     "id": "pocket",
     "kind": "mixed",
     "act": "hide",
     "label": "Mention game night, but keep the flyer in your pocket and don’t actually ask him",
     "impact": "Bringing it up at all took some courage. But a hint is easy to miss, and Tomas may not realize he was invited. You might spend Friday wondering what he would have said.",
     "next": "Tomorrow, try the real question: “Hey, want to come Friday? It’s okay if not.” Then hand him the flyer.",
     "close": "A hint is not the same as an invitation."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your church is having a game night on Friday. You have a flyer in your hand. Tomas sits next to you on the bus every day, and he loves board games. Your heart thumps. What if he thinks it’s weird? His stop is coming up soon.",
     "ask": "His stop is almost here. What do you do?",
     "talk": "Who could you invite to something at church? How could you ask in a way that is easy to answer?",
     "choices": {
      "stuff": {
       "label": "Stuff the flyer in his backpack and laugh, “Now you have to come”",
       "impact": "You want Tomas there, and that is kind. But “you have to” can make him feel stuck. If he does not want to go, it is now hard for him to say so.",
       "next": "Make it a real question: “Want to come? No pressure.” Then let his answer be his.",
       "close": "An invitation is a gift, not a trap."
      },
      "invite": {
       "label": "Hold out the flyer and ask, “Want to come to game night? It’s fine if not”",
       "impact": "A simple ask lets Tomas choose for himself. In the Bible, Philip did not argue with his friend. He just invited him to come and meet Jesus.",
       "next": "If he says yes, sit with him and help him meet people. If he says no, stay his bus buddy.",
       "close": "Your job is to invite. The choice is his."
      },
      "pocket": {
       "label": "Talk about game night, but keep the flyer and don’t really ask",
       "impact": "Bringing it up took some courage. But a hint is easy to miss. Tomas may not even know he was invited.",
       "next": "Tomorrow, ask for real: “Want to come Friday? It’s okay if not.” Then hand him the flyer.",
       "close": "A hint is not the same as an invitation."
      }
     }
    },
    "early": {
     "title": "The game night paper",
     "text": "Your church has a game night. You have a paper about it. Your friend Tomas sits by you on the bus. He loves games. You feel shy.",
     "ask": "His stop is soon. What do you do?",
     "talk": "Who could you invite to church fun? How would you ask?",
     "choices": {
      "stuff": {
       "label": "Put it in his bag and say, “You must come”",
       "impact": "You want Tomas to come. That is kind. But he might feel stuck. Now it is hard for him to say no.",
       "next": "Ask him for real: “Do you want to come? It’s okay if not.”",
       "close": "Asking is kind. Pushing is not."
      },
      "invite": {
       "label": "Show him the paper and ask, “Want to come?”",
       "impact": "Tomas gets to pick yes or no. Philip in the Bible asked a friend to come meet Jesus. You are doing the same.",
       "next": "If he says no, that is okay. Stay his bus buddy.",
       "close": "You ask. Tomas gets to choose."
      },
      "pocket": {
       "label": "Talk about game night but don’t ask him",
       "impact": "You were brave to bring it up. But Tomas does not know he can come. He might miss out.",
       "next": "Tomorrow, show him the paper and ask, “Want to come?”",
       "close": "A real ask is clear and kind."
      }
     }
    },
    "high": {
     "title": "The open mic flyer",
     "place": "Late bus · after practice",
     "text": "Your youth group is hosting an open mic night Friday, and a flyer is folded in your pocket. Tomas, who rides the late bus with you after practice, has been teaching himself guitar all year. You’d like him there, but you can already hear how awkward the ask might sound. His stop is two away.",
     "ask": "Two stops to go. What do you do?",
     "talk": "Who in your life might actually enjoy something your church is doing? What makes an invitation easy to say yes or no to?",
     "choices": {
      "stuff": {
       "label": "Stuff the flyer in his backpack and say, “You’re coming. I already told people you would”",
       "impact": "Your excitement is real, and wanting a friend to share something you love is good. But announcing that he’s coming takes the choice out of his hands. If he’d rather not, he now has to disappoint you to say so, and he may start dodging the subject.",
       "next": "Turn it back into a real question: “Honestly, no pressure. Want to come play something Friday?” Then accept whatever he says.",
       "close": "An invitation is a gift, not a trap."
      },
      "invite": {
       "label": "Hand him the flyer and say, “You should play at this. Want to come? Zero pressure”",
       "impact": "A clear invitation with an easy exit respects him enough to let him decide. When Philip told a friend about Jesus, he didn’t win an argument first. He invited him to come and see for himself. Yes or no, Tomas knows you wanted him there.",
       "next": "If he comes, stay near him and introduce him around. If he doesn’t, keep riding home together like nothing changed.",
       "close": "Your part is the invitation. The choice is his."
      },
      "pocket": {
       "label": "Mention the open mic in passing but never actually ask him to come",
       "impact": "Bringing it up at all took some nerve. But a passing mention is easy to miss, and Tomas may never realize he was invited. You protect yourself from a possible no, and you also lose the chance at a yes.",
       "next": "Tomorrow, ask plainly: “Hey, I’d like you to come Friday. Interested?” Hand him the flyer so the details are clear.",
       "close": "A hint is not the same as an invitation."
      }
     }
    },
    "adult": {
     "title": "A seat on Christmas Eve",
     "place": "Commuter bus · Thursday morning",
     "text": "Your church is holding a candlelight service on Christmas Eve, and you have an invitation card in your coat pocket. Tomas, a neighbor you ride the bus with every morning, mentioned last week that the holidays feel quiet since his kids moved away. You would like to invite him, but you worry it will sound like a sales pitch.",
     "ask": "His stop is next. What do you do?",
     "talk": "Who in your everyday life might welcome an invitation? What makes an invitation easy to say yes or no to?",
     "choices": {
      "stuff": {
       "label": "Tuck the card into his coat pocket and say, “I’ll save you a seat. No excuses”",
       "impact": "Your warmth is real, and you clearly care about his quiet holidays. But a cheerful “no excuses” leaves him no graceful way to decline. If he would rather not come, he may feel cornered and quietly start choosing a different seat on the bus.",
       "next": "Turn it into a real question: “No pressure at all, but would you like to come? I’d be glad to sit with you.”",
       "close": "An invitation is a gift, not a trap."
      },
      "invite": {
       "label": "Hand him the card and say, “We’d love to have you Christmas Eve. No pressure either way”",
       "impact": "A clear invitation with an easy exit honors him enough to let him decide. When Philip told a friend about Jesus, he didn’t start with an argument. He invited him to come and see for himself. Whatever Tomas decides, he knows someone thought of him.",
       "next": "If he comes, meet him at the door and sit together. If he declines, keep the morning conversations going just as before.",
       "close": "Your part is the invitation. The choice is his."
      },
      "pocket": {
       "label": "Mention the service in passing but keep the card in your pocket and never ask",
       "impact": "Raising it at all took some courage. But a passing mention is easy to miss, and Tomas may never realize he was welcome. You spare yourself a possible no, and you also spare him the chance to say yes.",
       "next": "Tomorrow morning, ask plainly: “I’d really like you to join us Christmas Eve. Interested?” Give him the card so he has the details.",
       "close": "A hint is not the same as an invitation."
      }
     }
    }
   }
  },
  {
   "id": "witness-nothanks",
   "title": "She said no thanks",
   "place": "Your bedroom · that evening",
   "verse": {
    "ref": "Mark 10:21–22",
    "usfm": "MRK.10.21-22"
   },
   "text": "After school you asked Imani to come to youth group with you. She smiled and said, “No thanks. It’s not really my thing.” Now you’re lying on your bed, replaying it. You really thought she’d say yes, and a heavy feeling sits in your chest.",
   "ask": "Tomorrow you’ll see her again. What do you do?",
   "alt": "In a bedroom at night, you sit alone on the bed, hugging your arms and looking down.",
   "talk": "Has a friend ever said no to something that mattered to you? How did you stay friends?",
   "scene": {
    "bg": "room",
    "me": [
     "down",
     "hug"
    ],
    "them": [],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "note",
     "kind": "risky",
     "act": "write",
     "label": "Write Imani a note with five reasons she should change her mind and come",
     "impact": "You care about Imani, and you really want her to see what you love about youth group. But a list of reasons right after she said no tells her that her answer didn’t count. She might feel pressured and start keeping her distance.",
     "next": "Tear up the list. Tomorrow, just be her friend, and let her know the invitation stays open if she ever wants it.",
     "close": "Respecting a no keeps the door open."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "pray",
     "label": "Pray that she’ll change her mind, but plan to keep your distance for a while",
     "impact": "Praying for Imani is a caring thing to do. But pulling away can make her think your friendship depended on her saying yes. The hurt feeling is real, and it can quietly turn into a distance neither of you wanted.",
     "next": "Keep praying for her, and tell God about the disappointment. Then say hi tomorrow like always.",
     "close": "A friend is a friend, not a project."
    },
    {
     "id": "friend",
     "kind": "strong",
     "act": "think",
     "label": "Decide to say hi tomorrow like normal and ask her to hang out on Saturday instead",
     "impact": "This shows Imani you like her for who she is, not for whether she comes to church. When a man once walked away from Jesus, the Bible says Jesus looked at him with love and let him go. Your friendship can stay close after a no.",
     "next": "Tomorrow, ask, “Want to come over Saturday?” Keep praying for her quietly, and keep being the same friend.",
     "close": "Your friendship never depended on her yes."
    }
   ],
   "levels": {
    "upper": {
     "text": "After school you asked Imani to come to youth group. She smiled and said, “No thanks. It’s not really my thing.” Now you are lying on your bed, thinking about it. You were sure she would say yes. Your chest feels heavy.",
     "ask": "You will see her tomorrow. What do you do?",
     "talk": "Has a friend said no to something that mattered to you? How did you stay friends?",
     "choices": {
      "note": {
       "label": "Write Imani a note with five reasons she should come after all",
       "impact": "You care about Imani, and you want her to see what you love. But a list right after her no says her answer did not count. She might feel pushed.",
       "next": "Skip the list. Tomorrow, just be her friend. Tell her she is always welcome if she changes her mind.",
       "close": "Respecting a no keeps the door open."
      },
      "quiet": {
       "label": "Pray she changes her mind, but stay away from her for a while",
       "impact": "Praying for Imani is caring. But staying away can make her think you only liked her if she said yes. The sad feeling can turn into distance.",
       "next": "Keep praying, and tell God you feel let down. Then say hi tomorrow like always.",
       "close": "A friend is a friend, not a project."
      },
      "friend": {
       "label": "Plan to say hi like normal and ask her to hang out on Saturday",
       "impact": "This shows Imani you like her for who she is. In the Bible, a man once walked away from Jesus. Jesus loved him and let him go.",
       "next": "Tomorrow, ask, “Want to come over Saturday?” Keep praying for her quietly.",
       "close": "Your friendship does not depend on her yes."
      }
     }
    },
    "early": {
     "title": "When Imani said no",
     "place": "Your bedroom · bedtime",
     "text": "You asked Imani to come to church with you. She said, “No thanks.” Now you are in bed. You feel sad. You really wanted her to come.",
     "ask": "You will see her tomorrow. What do you do?",
     "talk": "Has a friend said no to you? Are you still friends?",
     "choices": {
      "note": {
       "label": "Make Imani a note that begs her to come",
       "impact": "You want her to come. That is kind. But she already said no. A note can make her feel pushed.",
       "next": "Let her no be okay. Just play with her tomorrow.",
       "close": "It is kind to listen to a no."
      },
      "quiet": {
       "label": "Pray, but stay away from Imani",
       "impact": "Praying for Imani is good. But staying away can hurt her. She may think you are mad.",
       "next": "Pray for her. Then say hi tomorrow like always.",
       "close": "Friends stay friends after a no."
      },
      "friend": {
       "label": "Plan to play with Imani tomorrow like always",
       "impact": "Imani sees that you still like her. Jesus loved people even when they said no. You can too.",
       "next": "Ask her, “Want to play at recess?” Keep praying for her.",
       "close": "You still like her. That is kind."
      }
     }
    },
    "high": {
     "title": "Not really my thing",
     "place": "Your room · Sunday night",
     "text": "This afternoon you asked Imani, a friend from your lab group, if she wanted to come to youth group Wednesday. She smiled and said, “That’s nice of you, but it’s not really my thing.” Now you’re lying on your bed replaying it. You had pictured her saying yes, and the letdown is heavier than you expected.",
     "ask": "You’ll see her in class tomorrow. What do you do?",
     "talk": "How do you handle it when something that matters to you doesn’t matter to a friend? What has kept friendships steady through that?",
     "choices": {
      "note": {
       "label": "Draft a long message to Imani laying out every reason she should reconsider",
       "impact": "You care about her, and wanting to share something that matters to you is good. But a case for reconsidering, sent right after a polite no, tells her the answer didn’t count. She may feel managed rather than invited and start keeping you at arm’s length.",
       "next": "Delete the draft. Tomorrow, treat her exactly as before, and if it fits, say once, “The offer stands anytime, no pressure.”",
       "close": "Respecting a no keeps the door open."
      },
      "quiet": {
       "label": "Pray she’ll change her mind, but pull back from the friendship for a while",
       "impact": "Praying for Imani is a genuinely caring response. But pulling back can teach her that your friendship came with a condition. The disappointment is real, and left alone it can harden into a distance neither of you chose.",
       "next": "Keep praying for her, and tell God honestly that you’re disappointed. Then show up tomorrow as the same friend.",
       "close": "A friend is a friend, not a project."
      },
      "friend": {
       "label": "Decide to treat her the same tomorrow and invite her to something with no church attached",
       "impact": "This tells Imani she matters to you as a person, not as a yes. When a young man walked away from Jesus, the Gospel says Jesus looked at him with love and let him go. You can hold her no lightly and keep the friendship strong.",
       "next": "Tomorrow, ask about something she cares about, or plan a study session together. Keep praying for her, quietly and without an agenda.",
       "close": "Your friendship never depended on her answer."
      }
     }
    },
    "adult": {
     "title": "A polite no",
     "place": "Your bedroom · late evening",
     "text": "At lunch you invited Imani, a coworker you have grown close to, to the small group that meets at your house. She smiled and said, “That’s kind, but church isn’t really for me.” Now it is late, and you are sitting on the edge of the bed replaying the moment. You had hoped for a yes more than you realized.",
     "ask": "You will see her at work tomorrow. What do you do?",
     "talk": "How do you respond when someone you care about isn’t interested in your faith? What keeps those friendships steady?",
     "choices": {
      "note": {
       "label": "Draft a long email to Imani laying out the reasons she might reconsider",
       "impact": "Your care for her is real, and wanting to share what matters most to you is good. But a case for reconsidering, sent after a gracious no, tells her the answer didn’t count. She may start to feel like a project and quietly keep you at arm’s length.",
       "next": "Delete the draft. Tomorrow, treat her exactly as before. If it fits naturally, say once, “The door’s always open, no pressure.”",
       "close": "Respecting a no keeps the door open."
      },
      "quiet": {
       "label": "Pray she’ll change her mind, but keep a polite distance at work for a while",
       "impact": "Praying for Imani is a loving response. But a cooler distance can suggest your friendship came with a condition. Disappointment is honest, and left unspoken it can harden into a gap neither of you intended.",
       "next": "Bring the disappointment to God in plain words. Then go to work tomorrow and be the same colleague and friend she knows.",
       "close": "A friend is a friend, not a project."
      },
      "friend": {
       "label": "Decide to treat her the same and invite her to something with no church attached",
       "impact": "This tells Imani she matters to you as a person, not as a yes. When a man walked away from Jesus, the Gospel says Jesus looked at him with love and let him go. You can hold her answer lightly and let the friendship keep growing.",
       "next": "Tomorrow, ask how her week is going or suggest lunch somewhere new. Keep praying for her, quietly and without an agenda.",
       "close": "Your friendship never depended on her answer."
      }
     }
    }
   }
  },
  {
   "id": "witness-question",
   "title": "Kenji’s big question",
   "place": "Science lab · after class",
   "verse": {
    "ref": "John 9:25",
    "usfm": "JHN.9.25"
   },
   "text": "You and Kenji are cleaning up beakers after science. He knows you go to church. Out of nowhere he asks, “Do you really think God hears you? How would you even know?” He sounds curious, not mean. Your mind goes completely blank.",
   "ask": "Kenji is waiting. What do you say?",
   "alt": "In a science lab, your classmate Kenji asks a question with his hand on his chin while you rub your neck.",
   "talk": "What is a question about God you still wonder about? Who could you ask about it?",
   "scene": {
    "bg": "lab",
    "me": [
     "confused",
     "neck"
    ],
    "them": [
     [
      "k4",
      "curious",
      "chin"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "madeup",
     "kind": "risky",
     "act": "lie",
     "label": "Make up an answer that sounds really sure, so you don’t look like you don’t know",
     "impact": "Not wanting to look unsure is very normal. But an answer you invent might not be true, and one more question from Kenji could make it fall apart. He might decide faith only works if nobody asks hard questions.",
     "next": "It’s okay to go back and say, “Honestly, I made that up. I don’t fully know, but I’d like to find out.”",
     "close": "You don’t have to know everything to be honest."
    },
    {
     "id": "honest",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “Honestly, I don’t fully know. But I can tell you what it’s like for me,” and share one true thing",
     "impact": "Admitting you don’t know is honest, and it treats Kenji’s question as a real one. In the Bible, a man Jesus healed couldn’t answer every question. He just told what he knew had happened to him. Your small, true story is enough.",
     "next": "Say, “Good question. Want me to ask my youth leader and tell you what she says?” Then really follow up.",
     "close": "“I don’t know” can be the start of a good talk."
    },
    {
     "id": "laugh",
     "kind": "mixed",
     "act": "joke",
     "label": "Laugh, say, “Whoa, that’s deep,” and change the subject",
     "impact": "Laughing gets you out of an uncomfortable moment, and you didn’t say anything untrue. But Kenji asked something real. He might think you didn’t take him seriously, or that faith can’t handle questions.",
     "next": "Later, go back to it: “Hey, about your question. I don’t fully know, but I’ve been thinking about it.”",
     "close": "Real questions deserve real answers, even small ones."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Kenji are cleaning up after science. He knows you go to church. Suddenly he asks, “Do you really think God hears you? How would you know?” He sounds curious, not mean. Your mind goes blank.",
     "ask": "Kenji is waiting. What do you say?",
     "talk": "What is a question about God you still wonder about? Who could you ask about it?",
     "choices": {
      "madeup": {
       "label": "Make up an answer that sounds very sure, so you don’t look confused",
       "impact": "Not wanting to look unsure is normal. But a made-up answer might not be true. If Kenji asks one more question, it could fall apart.",
       "next": "You can go back and say, “I made that up. I don’t really know, but I want to find out.”",
       "close": "You don’t have to know everything to be honest."
      },
      "honest": {
       "label": "Say, “I don’t fully know. But I can tell you what it’s like for me”",
       "impact": "Saying you don’t know is honest, and it shows Kenji his question matters. In the Bible, a man Jesus healed couldn’t answer every question. He just told what had happened to him.",
       "next": "Say, “Good question. I’ll ask my youth leader and tell you what she says.” Then do it.",
       "close": "“I don’t know” can start a good talk."
      },
      "laugh": {
       "label": "Laugh, say, “Whoa, that’s deep,” and change the subject",
       "impact": "Laughing gets you out of a hard moment. But Kenji asked something real. He might think you did not take him seriously.",
       "next": "Later, go back: “About your question. I don’t fully know, but I’ve been thinking about it.”",
       "close": "Real questions deserve real answers."
      }
     }
    },
    "early": {
     "place": "Science table · after class",
     "text": "You and Kenji clean up the science table. Kenji asks, “Does God really hear you? How do you know?” You don’t know what to say.",
     "ask": "What do you say to Kenji?",
     "talk": "What do you wonder about God? Who can you ask?",
     "choices": {
      "madeup": {
       "label": "Make up an answer so you look smart",
       "impact": "You want to have the answer. That makes sense. But a made-up answer may not be true.",
       "next": "Say, “I made that up. I don’t know. Let’s find out.”",
       "close": "It is okay to not know."
      },
      "honest": {
       "label": "Say you don’t know, and tell what you do know",
       "impact": "That is honest. A man in the Bible did that too. He told what Jesus did for him.",
       "next": "Say, “Let’s ask my teacher at church.” Then ask her together.",
       "close": "It is okay to say you don’t know."
      },
      "laugh": {
       "label": "Laugh and talk about something else",
       "impact": "Laughing makes the moment easier. But Kenji really wanted to know. He may feel silly for asking.",
       "next": "Later, tell him, “I thought about your question.”",
       "close": "Kind friends answer real questions."
      }
     }
    },
    "high": {
     "place": "Chem lab · after class",
     "text": "You and Kenji are rinsing glassware after chem. He knows you’re involved at church, and out of nowhere he asks, “Do you honestly think God hears you? Like, how would you even know that?” He isn’t mocking. He actually wants to know. Your mind, so full of answers on Sunday, goes blank.",
     "ask": "Kenji is waiting. What do you say?",
     "talk": "What questions about God do you still carry? Who do you trust enough to think them through with?",
     "choices": {
      "madeup": {
       "label": "Give a confident answer you’re only half sure of, so you don’t look shaky",
       "impact": "Wanting to sound solid is understandable, especially when someone is genuinely curious. But an answer you don’t really believe tends to crack under one follow-up. Kenji may walk away thinking faith depends on never admitting uncertainty.",
       "next": "You can revise it: “Honestly, I overstated that. I don’t fully know, but I want to think it through with you.”",
       "close": "Honesty about what you don’t know makes what you do know believable."
      },
      "honest": {
       "label": "Admit you don’t fully know, then share one real moment when you sensed God hearing you",
       "impact": "Admitting the limits of what you know treats his question as serious. In John’s Gospel, a man Jesus healed is pressed with questions he can’t answer, so he simply says what he knows happened to him. Honest experience carries weight an argument can’t.",
       "next": "Keep the door open: “Good question. Want to talk about it more sometime?” If you want help thinking it through, ask a youth leader you trust.",
       "close": "“I don’t know” can be the start of a good talk."
      },
      "laugh": {
       "label": "Laugh, say, “That’s deep for a Tuesday,” and steer back to the glassware",
       "impact": "Humor gets you out of an uncomfortable spot, and you didn’t say anything false. But Kenji asked something real, and deflecting can suggest either that you didn’t take him seriously or that faith can’t hold up to questions.",
       "next": "Circle back later: “Hey, about what you asked. I don’t have it all figured out, but I’d like to talk about it.”",
       "close": "Real questions deserve real answers, even partial ones."
      }
     }
    },
    "adult": {
     "title": "A question at closing time",
     "place": "Research lab · end of the day",
     "text": "You and your colleague Kenji are shutting down equipment at the end of a long day in the lab. He knows you go to church, and without warning he asks, “Do you honestly believe God hears you? How would you even know?” There is no edge in his voice. He seems to genuinely want to know, and your mind goes blank.",
     "ask": "Kenji is waiting. What do you say?",
     "talk": "Which questions about God do you still carry? Who do you trust enough to think them through with?",
     "choices": {
      "madeup": {
       "label": "Give a confident answer you’re only half sure of, so you don’t seem uncertain",
       "impact": "Wanting to sound grounded is understandable, especially with a thoughtful colleague. But an answer you don’t fully believe tends to crack under one follow-up question. Kenji may leave thinking faith depends on never admitting uncertainty.",
       "next": "You can revise it: “Honestly, I overstated that. I don’t fully know, but I’d like to think it through with you.”",
       "close": "Honesty about what you don’t know makes what you do know believable."
      },
      "honest": {
       "label": "Admit you don’t fully know, then share one real moment when you sensed God listening",
       "impact": "Admitting the limits of your understanding treats his question as serious. In John’s Gospel, a healed man is pressed with questions he can’t answer, so he simply tells what he knows happened to him. Honest experience carries weight an argument can’t.",
       "next": "Leave the door open: “That’s a good question. I’d be glad to keep talking about it sometime.” Then let him choose whether to pick it back up.",
       "close": "“I don’t know” can be the start of a good conversation."
      },
      "laugh": {
       "label": "Laugh, say, “That’s a big one for a Tuesday,” and turn back to the equipment",
       "impact": "Humor eases an awkward moment, and you said nothing false. But Kenji asked something sincere, and deflecting can suggest either that you didn’t take him seriously or that your faith can’t hold up to honest questions.",
       "next": "Circle back later: “About what you asked. I don’t have it all worked out, but I’d like to talk about it.”",
       "close": "Sincere questions deserve sincere answers, even partial ones."
      }
     }
    }
   }
  },
  {
   "id": "witness-teammate",
   "title": "Passes that keep missing",
   "place": "Soccer field · Tuesday practice",
   "verse": {
    "ref": "John 13:35",
    "usfm": "JHN.13.35"
   },
   "text": "Bao joined the team last week, and today almost every pass he tries goes wide. Luis groans loudly, and a few others roll their eyes. Bao stares at his cleats. Everyone on the team knows you go to church, and you can feel your own frustration rising.",
   "ask": "Coach calls a water break. What do you do?",
   "alt": "On a sports field, your teammate Luis stands with crossed arms while new player Bao looks down, holding a ball.",
   "talk": "When has someone shown you God’s love without saying a word about it? How could you do that this week?",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k12",
      "sad",
      "hold",
      "ball"
     ],
     [
      "k2",
      "annoyed",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "groan",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Roll your eyes with Luis and the others so you fit in",
     "impact": "Losing drills is frustrating, and going along is the easy way to fit in. But Bao is already embarrassed, and one more groan can make him feel like quitting. Kind words about God later might not mean much if this is what he remembers.",
     "next": "It’s not too late. Jog over during the break and say, “First week is rough. Want to pass with me for a bit?”",
     "close": "People remember how you treated them."
    },
    {
     "id": "prayfor",
     "kind": "mixed",
     "act": "pray",
     "label": "Quietly pray for Bao during the water break, then go back to your friends",
     "impact": "Praying for Bao is a real and caring thing to do. But he is still standing alone, and he doesn’t know that anyone is on his side. Sometimes part of caring is something you can do with your own feet.",
     "next": "Keep the prayer, and add one action: sit by Bao during the break, or ask him to pass with you after practice.",
     "close": "Love shows up in what you do, not only in what you say."
    },
    {
     "id": "pass",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Sit by Bao at the water break and say, “Want to stay after and pass with me for ten minutes?”",
     "impact": "A small action tells Bao he belongs here. Jesus said people would know his followers by the way they love. Bao may never hear a sermon from you, but he might remember who passed the ball with him when he was new.",
     "next": "Stay after and keep it light. Cheer when a pass lands. Next practice, pick him for your drill group.",
     "close": "Kindness is often the first way people see Jesus."
    }
   ],
   "levels": {
    "upper": {
     "text": "Bao is new on your soccer team. Today almost every pass he tries goes the wrong way. Luis groans loudly, and other kids roll their eyes. Bao stares at the ground. Your team knows you go to church, and you feel frustrated too.",
     "ask": "Coach calls a water break. What do you do?",
     "talk": "When has someone shown you God’s love without words? How could you do that this week?",
     "choices": {
      "groan": {
       "label": "Roll your eyes with Luis and the others so you fit in",
       "impact": "Losing drills is frustrating, and joining in feels easy. But Bao is already embarrassed. One more groan can make him want to quit.",
       "next": "Go over at the break and say, “First week is hard. Want to pass with me?”",
       "close": "People remember how you treated them."
      },
      "prayfor": {
       "label": "Quietly pray for Bao at the break, then go back to your friends",
       "impact": "Praying for Bao is caring. But he is still standing alone. He does not know that anyone is on his side.",
       "next": "Keep praying, and add one action. Sit by Bao, or ask him to pass with you after practice.",
       "close": "Love shows in what you do, not only in what you say."
      },
      "pass": {
       "label": "Sit by Bao and say, “Want to stay after and pass with me?”",
       "impact": "A small action tells Bao he belongs. Jesus said his friends would be known by their love. Bao may remember who helped him when he was new.",
       "next": "Stay after and keep it fun. Cheer when a pass works. Next time, pick him for your group.",
       "close": "Kindness is often how people first see Jesus."
      }
     }
    },
    "early": {
     "text": "Bao is new on your soccer team. He keeps missing the ball. Luis groans, “Ugh, Bao.” Bao looks sad. You feel grumpy too.",
     "ask": "It is time for a water break. What do you do?",
     "talk": "How can you show God’s love without words?",
     "choices": {
      "groan": {
       "label": "Groan with Luis so you fit in",
       "impact": "Missing is no fun. Groaning feels easy. But Bao feels even worse now.",
       "next": "Go to Bao and say, “Want to kick with me?”",
       "close": "People remember who was kind."
      },
      "prayfor": {
       "label": "Pray for Bao, then play with your friends",
       "impact": "Praying for Bao is good. But Bao still feels alone. No one is helping him.",
       "next": "Pray, and then go kick the ball with Bao.",
       "close": "Show love with what you do."
      },
      "pass": {
       "label": "Ask Bao, “Want to kick the ball with me?”",
       "impact": "Bao feels welcome. God wants us to love with what we do. Now Bao has a friend on the team.",
       "next": "Cheer when Bao kicks well. Play with him again next time.",
       "close": "Kind actions show God’s love."
      }
     }
    },
    "high": {
     "place": "Soccer field · preseason practice",
     "text": "Bao transferred in last week, and today nearly every pass he attempts sails wide. Luis groans loud enough for everyone to hear, and a couple of seniors trade looks. Bao keeps his eyes on his cleats. Your teammates know you help lead youth group, and honestly, you’re annoyed too.",
     "ask": "Coach calls a water break. What do you do?",
     "talk": "Who has shown you God’s love mostly through what they did? Where could your actions say more than your words this week?",
     "choices": {
      "groan": {
       "label": "Trade a look with Luis and let out a groan of your own",
       "impact": "Frustration after a sloppy drill is real, and joining in is the easiest way to stay on the inside. But Bao is already embarrassed, and one more groan can make him regret transferring. Whatever you say about faith later will be weighed against this.",
       "next": "Undo it at the break: walk over and say, “New system, new teammates. It takes a few weeks. Want to stay after and run passes?”",
       "close": "People remember how you treated them when it counted."
      },
      "prayfor": {
       "label": "Pray for Bao during the break, then rejoin your usual group",
       "impact": "Praying for him is real and caring. But Bao is still standing alone, unaware that anyone is on his side. Prayer that never moves your feet can leave someone feeling exactly as alone as before.",
       "next": "Keep the prayer and add one action: sit with him at the break, or offer ten minutes of passing after practice.",
       "close": "Love shows up in what you do, not only in what you say."
      },
      "pass": {
       "label": "Sit with Bao at the break and offer to stay after practice to run passes together",
       "impact": "A small, visible action tells Bao he belongs before he has earned it. Jesus said his followers would be recognized by their love. Bao may never hear you say much about faith, but he may remember who stayed after for him.",
       "next": "Keep it low-key after practice and celebrate the passes that connect. In the next drill, call his name first.",
       "close": "Kindness is often the first way people see Jesus."
      }
     }
    },
    "adult": {
     "title": "The new player",
     "place": "Rec league field · Tuesday evening",
     "text": "Your company’s softball team picked up a new player, Bao, who just joined your department. Tonight he has missed nearly every throw, and Luis mutters loudly enough for the whole bench to hear. Bao stares at his glove. Most of the team knows you are a person of faith, and you are tired and a little irritated yourself.",
     "ask": "There is a break between innings. What do you do?",
     "talk": "Who has shown you God’s love mostly through what they did? Where could your actions say more than your words this week?",
     "choices": {
      "groan": {
       "label": "Exchange a look with Luis and add a sarcastic comment of your own",
       "impact": "A long day and a sloppy game make frustration natural, and joining in keeps you on the inside. But Bao is new at work as well as on the field, and one more jab can make him feel unwelcome in both places. Whatever you say about faith later will be weighed against this.",
       "next": "Repair it between innings: sit down beside him and say, “First games are rough. Want to play catch before next week?”",
       "close": "People remember how you treated them when it counted."
      },
      "prayfor": {
       "label": "Say a quiet prayer for Bao between innings, then rejoin your usual group",
       "impact": "Praying for him is real and caring. But Bao is still sitting alone, unaware that anyone is on his side. Prayer that never moves your feet can leave someone feeling exactly as alone as before.",
       "next": "Keep the prayer and add one action: sit with him, or stop by his desk tomorrow to ask how his first weeks are going.",
       "close": "Love shows up in what you do, not only in what you say."
      },
      "pass": {
       "label": "Sit beside Bao between innings and offer to play catch with him before next week’s game",
       "impact": "A small, visible action tells Bao he belongs before he has proven anything. Jesus said his followers would be recognized by their love. Bao may never hear you say much about faith, but he will likely remember who made room for him.",
       "next": "Follow through at work too: invite him to lunch with the team this week, and keep the catch session easy and fun.",
       "close": "Kindness is often the first way people see Jesus."
      }
     }
    }
   }
  },
  {
   "id": "witness-camp",
   "title": "What’s so great about camp?",
   "place": "Front steps · summer evening",
   "verse": {
    "ref": "Mark 5:19",
    "usfm": "MRK.5.19"
   },
   "text": "You just got home from church camp, and your neighbor Gabi sits with you on the front steps. She points at your camp bracelet. “You talk about that camp all year. What’s so great about it?” She really wants to know, and a hundred things rush into your head.",
   "ask": "Gabi is listening. What do you tell her?",
   "alt": "Outside on the front steps at evening, your neighbor Gabi sits beside you and listens with a curious face.",
   "talk": "What is one thing God has done in your life that you could tell a friend about? What makes it easy or hard to share?",
   "scene": {
    "bg": "dusk",
    "me": [
     "happy",
     "half"
    ],
    "them": [
     [
      "k10",
      "curious",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "story",
     "kind": "strong",
     "act": "share",
     "label": "Tell her about one real moment, like feeling close to God at the campfire, then ask about her summer",
     "impact": "One true story from your own life is easier to hear than a lesson. Jesus once told a man he had helped to go home and tell his own people what God had done for him. Asking about Gabi’s summer keeps it a two-way talk.",
     "next": "Keep it short and real. If she asks more, tell her more. If she changes the subject, that’s fine too.",
     "close": "Your own story is one of the best things you can share."
    },
    {
     "id": "sermon",
     "kind": "risky",
     "act": "calm",
     "label": "Tell her everything from the camp talks and say she really needs to go next year to know God",
     "impact": "You’re full of excitement, and wanting Gabi to have what you found is kind. But a flood of lessons can feel like pressure, and “you need this” can sound like you think you’re ahead of her. She might just nod and wait for it to end.",
     "next": "Start smaller: share one moment that mattered to you, then ask, “What was the best part of your summer?”",
     "close": "Sharing works better than selling."
    },
    {
     "id": "food",
     "kind": "mixed",
     "act": "hide",
     "label": "Say, “The lake and the food are awesome,” and leave out the part about God",
     "impact": "That is true, and it’s an easy, friendly answer. But the biggest reason camp matters to you stays hidden. Gabi asked a real question and only gets part of the answer.",
     "next": "Add one more sentence: “And honestly, it’s where I feel really close to God.” Then see if she wants to hear more.",
     "close": "The best part of your story is worth saying out loud."
    }
   ],
   "levels": {
    "upper": {
     "text": "You just got home from church camp. Your neighbor Gabi sits with you on the front steps. She points at your camp bracelet. “You talk about camp all year. What’s so great about it?” She really wants to know.",
     "ask": "Gabi is listening. What do you tell her?",
     "talk": "What is one thing God has done in your life that you could tell a friend about?",
     "choices": {
      "story": {
       "label": "Tell one true camp moment with God, then ask about her summer",
       "impact": "One true story is easy to listen to. Jesus once told a man to go home and tell people what God did for him. Asking about her summer keeps it a two-way talk.",
       "next": "Keep it short and real. If she asks more, tell her more. If she changes the subject, that is fine.",
       "close": "Your own story is a great thing to share."
      },
      "sermon": {
       "label": "Tell her everything from the camp talks and say she needs to go to know God",
       "impact": "You are excited, and wanting Gabi to have what you have is kind. But lots of lessons can feel like pressure. She might just wait for you to stop.",
       "next": "Start small. Share one moment, then ask, “What was the best part of your summer?”",
       "close": "Sharing works better than selling."
      },
      "food": {
       "label": "Say, “The lake and the food are awesome,” and skip the part about God",
       "impact": "That is true, and it is friendly. But the biggest reason you love camp stays hidden. Gabi only gets part of the answer.",
       "next": "Add one more sentence: “And it’s where I feel really close to God.”",
       "close": "The best part of your story is worth saying."
      }
     }
    },
    "early": {
     "title": "Why I love camp",
     "text": "You went to church camp. Now you sit on the steps with Gabi. She asks, “Why do you love camp so much?”",
     "ask": "What do you tell Gabi?",
     "talk": "What has God done for you? Who could you tell?",
     "choices": {
      "story": {
       "label": "Tell her one time you felt God close",
       "impact": "You tell a true story. Jesus told a man to tell what God did for him. Gabi gets to hear your story.",
       "next": "Then ask her, “What was fun this summer?”",
       "close": "Your story is good to share."
      },
      "sermon": {
       "label": "Tell her she has to go to camp too",
       "impact": "You are happy and want to share. But lots of talking can feel bossy. Gabi may stop listening.",
       "next": "Tell one short story. Then ask about her summer.",
       "close": "Share, and do not push."
      },
      "food": {
       "label": "Just say, “The food is yummy”",
       "impact": "That is true. But you love camp because of God too. Gabi does not hear that part.",
       "next": "Add, “And I feel close to God there.”",
       "close": "Tell the best part too."
      }
     }
    },
    "high": {
     "place": "Front porch · late summer evening",
     "text": "You got back from a week as a junior counselor at church camp, and Gabi, who lives across the street, drops onto the porch steps beside you. She tugs at your faded camp bracelet. “Okay, you’ve gone every summer since we were eight. What is it about that place?” She isn’t teasing. She really wants to know.",
     "ask": "Gabi is waiting. What do you tell her?",
     "talk": "What has God actually done in your life that you could put into a few honest sentences? What makes that easy or hard to share?",
     "choices": {
      "story": {
       "label": "Tell her about one real moment at camp when God felt close, then ask about her summer",
       "impact": "A single true story from your own life is easier to hear than a set of lessons. Jesus once told a man he had healed to go home and tell his own people what God had done for him. Asking about her summer keeps it a conversation, not a presentation.",
       "next": "Keep it brief and honest. Follow her lead: if she asks more, say more, and if she moves on, let it go easily.",
       "close": "Your own story is one of the best things you can share."
      },
      "sermon": {
       "label": "Walk her through the week’s talks and tell her she really needs to come next summer",
       "impact": "You are full of it right now, and wanting Gabi to have what you found is generous. But a flood of content can feel like a pitch, and “you need this” can sound like you see her as behind you. She may nod politely and wait for it to be over.",
       "next": "Start smaller: share one moment that mattered, then ask, “What was the best part of your summer?”",
       "close": "Sharing works better than selling."
      },
      "food": {
       "label": "Say, “Honestly, the lake and the late nights,” and leave out the part about God",
       "impact": "That is true and easy to say. But the main reason camp matters to you stays out of view, and Gabi, who asked a real question, gets only the surface of the answer.",
       "next": "Add one honest sentence: “And it’s the place where my faith feels most real.” Then see whether she wants to hear more.",
       "close": "The best part of your story is worth saying out loud."
      }
     }
    },
    "adult": {
     "title": "What do you get out of it?",
     "place": "Front porch · summer evening",
     "text": "You just got back from volunteering for a week at your church’s family camp, and your neighbor Gabi wanders over and sits on the porch steps. She nods at your camp lanyard. “You take a week off every summer for that. What do you get out of it?” There is no edge in the question. She seems genuinely curious.",
     "ask": "Gabi is waiting. What do you tell her?",
     "talk": "What has God actually done in your life that you could put into a few honest sentences? What makes that easy or hard to share?",
     "choices": {
      "story": {
       "label": "Tell her about one real moment that week when God felt close, then ask about her summer",
       "impact": "A single true story from your life is easier to hear than an explanation of beliefs. Jesus once told a man he had healed to go home and tell his own people what God had done for him. Asking about her summer keeps it a conversation between neighbors.",
       "next": "Keep it brief and honest. Follow her lead: if she asks more, say more, and if she moves on, let it go easily.",
       "close": "Your own story is one of the best things you can share."
      },
      "sermon": {
       "label": "Explain everything you learned that week and tell her she should really come next year",
       "impact": "You are still full of the week, and wanting Gabi to have what you found is generous. But a flood of explanation can feel like a pitch, and “you should come” can sound like a verdict on how she spends her life. She may nod politely and wait for it to end.",
       "next": "Start smaller: share one moment that mattered, then ask, “How was your summer, really?”",
       "close": "Sharing works better than selling."
      },
      "food": {
       "label": "Say, “It’s a nice break, and the lake is beautiful,” and leave out the part about God",
       "impact": "That is true and easy to say. But the real reason you give up a week every summer stays hidden, and Gabi, who asked sincerely, gets only the surface of the answer.",
       "next": "Add one honest sentence: “And it’s where my faith feels most alive.” Then see whether she wants to hear more.",
       "close": "The best part of your story is worth saying out loud."
      }
     }
    }
   }
  },
  {
   "id": "witness-holiday",
   "title": "Holidays at lunch",
   "place": "Cafeteria · Monday lunch",
   "verse": {
    "ref": "Philippians 4:5",
    "usfm": "PHP.4.5"
   },
   "text": "At lunch, Noor tells you about the holiday her family just celebrated, with new clothes, special food and prayers at their place of worship. Then she asks, “Do you have holidays like that?” Her family’s faith is different from yours, and you feel a little unsure.",
   "ask": "Noor is waiting. What do you say?",
   "alt": "In a cafeteria at a lunch table, your friend Noor talks happily while you listen with your hand on your chin.",
   "talk": "Do you have friends whose families believe differently than yours? How can you show them respect and still be yourself?",
   "scene": {
    "bg": "cafe",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k6",
      "happy",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "right",
     "kind": "risky",
     "act": "calm",
     "label": "Tell her that your faith is the true one and she should come to your church instead",
     "impact": "Your faith matters to you, so wanting Noor to know Jesus makes sense. But answering her happy story by saying her family is wrong can really hurt. She shared something special, and she might stop sharing with you.",
     "next": "Go back and say, “Sorry, that came out wrong. I liked hearing about your holiday. Can I tell you about Easter?”",
     "close": "Gentle words keep friends talking."
    },
    {
     "id": "cool",
     "kind": "mixed",
     "act": "silent",
     "label": "Say, “Cool,” and go back to your sandwich without answering her question",
     "impact": "You didn’t say anything unkind, and that matters. But Noor asked a real question and opened a door. Staying quiet can make it seem like you didn’t care about her story, or don’t want to share yours.",
     "next": "Try again later: “I liked hearing about your holiday. Ours is Easter. Want to hear what we do?”",
     "close": "Friends share what matters to them, both ways."
    },
    {
     "id": "trade",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Ask her one more question about her holiday, then tell her about Easter and why it matters to you",
     "impact": "Showing real interest tells Noor you respect her and her family. Then you get to share what you love, too, without putting her down. The Bible says to let everyone see your gentleness, and a two-way talk does that.",
     "next": "Keep it simple: what you do at Easter and why Jesus matters to you. Then let her ask questions if she wants.",
     "close": "You can be kind and be yourself at the same time."
    }
   ],
   "levels": {
    "upper": {
     "text": "At lunch, Noor tells you about a holiday her family just had. They wore new clothes, ate special food and prayed together. Then she asks, “Do you have holidays like that?” Her family’s faith is different from yours. You feel unsure.",
     "ask": "Noor is waiting. What do you say?",
     "talk": "Do you have friends whose families believe differently than yours? How can you show them respect?",
     "choices": {
      "right": {
       "label": "Tell her your faith is the true one and she should come to your church",
       "impact": "Wanting Noor to know Jesus makes sense. But answering her happy story by saying her family is wrong can really hurt. She might stop sharing with you.",
       "next": "Say, “Sorry, that came out wrong. I liked your story. Can I tell you about Easter?”",
       "close": "Gentle words keep friends talking."
      },
      "cool": {
       "label": "Say, “Cool,” and go back to eating without answering her",
       "impact": "You did not say anything unkind, and that matters. But Noor asked you a real question. She may think you did not care about her story.",
       "next": "Try later: “I liked hearing about your holiday. Ours is Easter. Want to hear about it?”",
       "close": "Friends share what matters to them, both ways."
      },
      "trade": {
       "label": "Ask her more about her holiday, then tell her about Easter",
       "impact": "Asking shows Noor you respect her family. Then you get to share what you love too. The Bible says to let everyone see that you are gentle.",
       "next": "Tell what you do at Easter and why Jesus matters to you. Then let her ask questions.",
       "close": "You can be kind and be yourself at the same time."
      }
     }
    },
    "early": {
     "text": "At lunch, Noor tells you about her family’s holiday. They ate special food and prayed. Then she asks, “Do you have holidays too?”",
     "ask": "What do you say to Noor?",
     "talk": "How can you be kind to friends who believe differently?",
     "choices": {
      "right": {
       "label": "Say her family is wrong and yours is right",
       "impact": "You love Jesus. That is good. But this could hurt Noor. She was sharing something happy.",
       "next": "Say sorry. Then tell her about Christmas.",
       "close": "Gentle words help friends talk."
      },
      "cool": {
       "label": "Say, “Cool,” and just keep eating",
       "impact": "That was not mean. But Noor asked you something. She may think you did not care.",
       "next": "Say, “Our holiday is Christmas. Want to hear about it?”",
       "close": "Friends take turns sharing."
      },
      "trade": {
       "label": "Ask about her holiday, then tell about Christmas",
       "impact": "Noor feels heard. Then you share too. God wants us to be gentle with everyone.",
       "next": "Tell her what you love about Christmas.",
       "close": "You can be kind and still share."
      }
     }
    },
    "high": {
     "text": "At lunch, Noor is telling you about the holiday her family just celebrated: relatives flying in, new clothes, a huge meal, and prayers together at their place of worship. Then she asks, “What about your family? Anything like that?” You know her faith is different from yours, and you want to get this right.",
     "ask": "Noor is waiting. What do you say?",
     "talk": "Which of your friendships cross lines of belief? How do you honor those friends while staying honest about your own faith?",
     "choices": {
      "right": {
       "label": "Tell her you believe your faith is the true one and invite her to church instead",
       "impact": "Your convictions are real, and wanting a friend to know Jesus is understandable. But responding to her joyful story by implying her family is wrong can land as a dismissal of people she loves. She may stop sharing with you, and the conversation you want gets harder.",
       "next": "Repair it: “That came out wrong. I loved hearing about your holiday. Can I tell you what Easter means to me?”",
       "close": "Gentleness keeps the conversation open."
      },
      "cool": {
       "label": "Say, “That sounds nice,” and steer the conversation somewhere else",
       "impact": "Nothing you said was unkind, and that counts. But Noor asked a direct question, and dodging it can suggest you weren’t really listening, or that your faith is something you’d rather not discuss.",
       "next": "Pick it back up: “You asked about my family. Easter’s our big one. Want to hear what it’s like?”",
       "close": "Friendship works best when sharing goes both ways."
      },
      "trade": {
       "label": "Ask a follow-up about her holiday, then share what Easter means to you and why",
       "impact": "Real curiosity tells Noor you respect her and the people she loves. Then you can be honest about your own faith without putting hers down. Paul tells believers to let their gentleness be evident to everyone, and a two-way conversation is exactly that.",
       "next": "Keep it personal: what your family does at Easter and why Jesus matters to you. Let her questions set the pace.",
       "close": "You can be kind and be yourself at the same time."
      }
     }
    },
    "adult": {
     "title": "Holidays over lunch",
     "place": "Office cafeteria · Monday lunch",
     "text": "Over lunch, your coworker Noor is telling you about the holiday her family just celebrated: relatives from overseas, her mother’s cooking, prayers together at their place of worship. Then she asks, “What about you? Does your family have anything like that?” You know her faith differs from yours, and you want to honor it without hiding yours.",
     "ask": "Noor is waiting. What do you say?",
     "talk": "Which of your friendships cross lines of belief? How do you honor those friends while staying honest about your own faith?",
     "choices": {
      "right": {
       "label": "Tell her you believe your faith is the true one and invite her to church instead",
       "impact": "Your convictions are sincere, and wanting a friend to know Jesus is understandable. But meeting her joyful story with an implied verdict on her family can feel dismissive of people she loves. She may become more guarded with you, and the conversation you want gets harder.",
       "next": "Repair it: “That came out wrong. I loved hearing about your holiday. Could I tell you what Easter means to me?”",
       "close": "Gentleness keeps the conversation open."
      },
      "cool": {
       "label": "Say, “That sounds lovely,” and turn the conversation back to work",
       "impact": "Nothing you said was unkind, and that counts. But Noor asked a direct question, and sidestepping it can suggest you weren’t really interested, or that your faith is something you prefer to keep out of view.",
       "next": "Pick it back up: “You asked about my family earlier. Easter is our big one. Would you like to hear about it?”",
       "close": "Friendship works best when sharing goes both ways."
      },
      "trade": {
       "label": "Ask a follow-up about her holiday, then share what Easter means to you and why",
       "impact": "Real curiosity tells Noor you respect her and the people she loves. Then you can be honest about your own faith without putting hers down. Paul tells believers to let their gentleness be evident to everyone, and a two-way conversation is exactly that.",
       "next": "Keep it personal: what your family does at Easter and why Jesus matters to you. Let her questions set the pace.",
       "close": "You can be kind and be yourself at the same time."
      }
     }
    }
   }
  },
  {
   "id": "witness-moving",
   "title": "Wren is moving away",
   "place": "Classroom · before the bell",
   "verse": {
    "ref": "Ecclesiastes 4:9–10",
    "usfm": "ECC.4.9-10"
   },
   "text": "Wren slides into the seat next to you, eyes red. “My dad got a new job. We’re moving across the country in a month.” She wipes her face with her sleeve. She knows your family prays about everything, and your throat feels tight, because you’ll miss her too.",
   "ask": "The bell rings in five minutes. What do you do?",
   "alt": "In a classroom before the bell, your friend Wren sits beside you looking sad while you rest a hand on her shoulder.",
   "talk": "When has someone helped you just by staying close when you were sad? Where was God in that?",
   "scene": {
    "bg": "classroom",
    "me": [
     "sad",
     "comfort"
    ],
    "them": [
     [
      "k1",
      "sad",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "plan",
     "kind": "risky",
     "act": "kind",
     "label": "Tell her, “Don’t be sad. God has a plan, and everything happens for a reason”",
     "impact": "You want to cheer her up, and you believe God cares about her, which is good. But quick answers can make Wren feel like her sadness is wrong. She might feel more alone, even sitting right next to you.",
     "next": "Try just being sad with her: “That’s really hard. I’m going to miss you so much.” Comfort can come later.",
     "close": "Sometimes the kindest thing is to be sad together."
    },
    {
     "id": "stay",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Say, “That’s so hard. I’ll miss you too,” listen, and later ask if you could pray for her",
     "impact": "Listening first shows Wren that her feelings matter to you. Asking before you pray lets her choose. The Bible says two are better than one, because when one falls, the other can help them up. Today, you get to be that friend.",
     "next": "If she says yes, keep the prayer short and simple. Either way, make a plan together, like trading addresses or a goodbye sleepover.",
     "close": "Staying close is a way of showing God’s love."
    },
    {
     "id": "brush",
     "kind": "mixed",
     "act": "ignore",
     "label": "Say, “I’ll pray for you,” then quickly start talking about the math quiz",
     "impact": "Offering to pray is caring, and you probably mean it. But changing the subject so fast can make Wren feel brushed off. She told you something big and may need a little more time.",
     "next": "Come back to it at lunch: “I keep thinking about your move. How are you really doing?” Then just listen.",
     "close": "A prayer means more when it comes with a listening ear."
    }
   ],
   "levels": {
    "upper": {
     "text": "Wren sits down next to you with red eyes. “My dad got a new job. We’re moving far away next month.” She wipes her face. She knows your family prays a lot. Your throat feels tight, because you will miss her too.",
     "ask": "The bell rings soon. What do you do?",
     "talk": "When has someone helped you just by staying close when you were sad? Where was God in that?",
     "choices": {
      "plan": {
       "label": "Tell her, “Don’t be sad. God has a plan for everything”",
       "impact": "You want to cheer her up, and that is kind. But quick answers can make Wren feel her sadness is wrong. She might feel more alone.",
       "next": "Try being sad with her: “That’s really hard. I’m going to miss you.”",
       "close": "Sometimes kind means being sad together."
      },
      "stay": {
       "label": "Say, “I’ll miss you too,” listen, then ask if you can pray for her",
       "impact": "Listening shows Wren her feelings matter. Asking first lets her choose. The Bible says two are better than one, because a friend can help you up.",
       "next": "If she says yes, keep the prayer short. Then plan something fun together before she moves.",
       "close": "Staying close shows God’s love."
      },
      "brush": {
       "label": "Say, “I’ll pray for you,” then start talking about the quiz",
       "impact": "Saying you will pray is caring. But changing the subject so fast can feel like a brush-off. Wren told you something big.",
       "next": "At lunch, ask, “How are you feeling about the move?” Then just listen.",
       "close": "A prayer means more with a listening ear."
      }
     }
    },
    "early": {
     "title": "Wren is moving",
     "place": "Classroom · morning",
     "text": "Wren sits by you. She is crying. “We are moving far away,” she says. You feel sad too. You will miss her.",
     "ask": "What do you do for Wren?",
     "talk": "Who stays with you when you are sad?",
     "choices": {
      "plan": {
       "label": "Say, “Don’t be sad. God has a plan”",
       "impact": "You want her to feel better. That is kind. But Wren still feels sad. She may feel alone.",
       "next": "Say, “I will miss you too.” Then sit with her.",
       "close": "It is okay to be sad together."
      },
      "stay": {
       "label": "Say, “I will miss you,” and ask to pray",
       "impact": "Wren feels heard. She gets to say yes or no. Good friends help each other.",
       "next": "Pray a short prayer if she wants. Then draw her a picture.",
       "close": "Friends stay close when it is hard."
      },
      "brush": {
       "label": "Say, “I will pray,” then talk about recess",
       "impact": "Praying is good. But you talked about recess so fast. Wren still feels sad.",
       "next": "Later, ask, “Are you okay?” Then listen.",
       "close": "Listening is a way to care."
      }
     }
    },
    "high": {
     "place": "Homeroom · before first period",
     "text": "Wren drops into the seat next to you, eyes red. “My mom took a job across the country. We leave in a month, right before senior year.” She laughs once, the kind of laugh that is almost crying. She knows faith is a big part of your life, and your own throat tightens. You’ve been friends since sixth grade.",
     "ask": "First period starts in five minutes. What do you do?",
     "talk": "Who has helped you most by simply staying close when life shifted? Where was God in that?",
     "choices": {
      "plan": {
       "label": "Tell her, “It’ll be okay. God has a plan, and everything happens for a reason”",
       "impact": "You want to comfort her, and you do trust that God cares about her future. But quick answers in the first raw minutes can make her grief sound like a mistake. She may feel more alone sitting next to you, and less likely to bring hard things to you later.",
       "next": "Be sad with her first: “That’s brutal. I’m going to miss you so much.” Hope can be offered later, when she has room for it.",
       "close": "Sometimes the kindest thing is to be sad together."
      },
      "stay": {
       "label": "Say, “That’s brutal. I’ll miss you too,” listen, and later ask if you could pray for her",
       "impact": "Listening first tells Wren her grief is welcome with you. Asking before you pray leaves the choice with her. Ecclesiastes says two are better than one, because when one falls, the other can help them up. This month, you get to be that friend.",
       "next": "If she says yes, keep the prayer short and honest. Either way, make a plan for this last month together, and for staying in touch after.",
       "close": "Staying close is a way of showing God’s love."
      },
      "brush": {
       "label": "Say, “I’ll be praying for you,” then shift to the chem test you both have later",
       "impact": "Offering to pray is sincere and kind. But moving on so quickly can make Wren feel her news was handled rather than heard. She may need more than a sentence before anyone changes the subject.",
       "next": "At lunch, circle back: “I keep thinking about your move. How are you actually doing?” Then mostly listen.",
       "close": "A prayer means more when it comes with a listening ear."
      }
     }
    },
    "adult": {
     "title": "Wren’s news",
     "place": "Meeting room · before the staff meeting",
     "text": "Your coworker and close friend Wren sits down beside you before the staff meeting, eyes red. “My husband’s job is moving us across the country. We leave in a month.” She tries to smile and can’t quite. She knows your faith matters to you, and your own throat tightens, because she has been your closest friend at work for years.",
     "ask": "The meeting starts in five minutes. What do you do?",
     "talk": "Who has helped you most by simply staying close when life shifted? Where was God in that?",
     "choices": {
      "plan": {
       "label": "Tell her, “It’ll work out. God has a plan, and everything happens for a reason”",
       "impact": "You want to comfort her, and you trust that God cares about her future. But quick answers in the first raw minutes can make her grief sound like a mistake. She may feel more alone sitting next to you, and less likely to bring hard things to you later.",
       "next": "Be sad with her first: “That’s a lot. I’m going to miss you so much.” Hope can be offered later, when she has room for it.",
       "close": "Sometimes the kindest thing is to be sad together."
      },
      "stay": {
       "label": "Say, “That’s a lot. I’ll miss you too,” listen, and later ask if you could pray for her",
       "impact": "Listening first tells Wren her grief is welcome with you. Asking before you pray leaves the choice with her. Ecclesiastes says two are better than one, because when one falls, the other can help them up. This month, you get to be that friend.",
       "next": "If she says yes, keep the prayer short and honest. Either way, offer practical help, like packing boxes or bringing a meal on moving week.",
       "close": "Staying close is a way of showing God’s love."
      },
      "brush": {
       "label": "Say, “I’ll be praying for you,” then turn to the meeting agenda",
       "impact": "Offering to pray is sincere and kind. But moving on so quickly can make Wren feel her news was handled rather than heard. She may need more than a sentence before anyone changes the subject.",
       "next": "Afterward, circle back: “I keep thinking about your move. How are you actually doing?” Then mostly listen.",
       "close": "A prayer means more when it comes with a listening ear."
      }
     }
    }
   }
  },
  {
   "id": "witness-driveway",
   "title": "Kwame’s fair point",
   "place": "Neighbor’s driveway · Saturday afternoon",
   "verse": {
    "ref": "James 3:2",
    "usfm": "JAS.3.2"
   },
   "text": "You and Kwame are playing basketball in his driveway. He calls a foul, and you snap, “That’s so fake. You always cheat,” and kick the ball into the bushes. Kwame raises his eyebrows. “Whoa. I thought you were supposed to be all into church.” Your face burns.",
   "ask": "Kwame is looking at you. What do you do?",
   "alt": "Outside by a garage wall, your neighbor Kwame stands with his hands on his hips while you stand tense.",
   "talk": "Have you ever messed up in front of someone who knows you love God? What helped you make it right?",
   "scene": {
    "bg": "brick",
    "me": [
     "embarrassed",
     "tense"
    ],
    "them": [
     [
      "k11",
      "annoyed",
      "hip"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "own",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “You’re right, that wasn’t fair. Sorry. Following Jesus doesn’t mean I never mess up”",
     "impact": "Owning it right away shows Kwame what faith can look like: not being perfect, but making things right. The Bible says everyone stumbles in lots of ways. An honest sorry might mean more to Kwame than winning the game.",
     "next": "Go get the ball out of the bushes together, and give him the foul. Then keep playing like friends.",
     "close": "Saying sorry is part of following Jesus too."
    },
    {
     "id": "snap",
     "kind": "risky",
     "act": "yell",
     "label": "Snap back, “Christians aren’t perfect, okay? Just give me the ball”",
     "impact": "Feeling embarrassed and getting defensive is very human. But using your faith as a shield makes it sound like an excuse. Kwame might decide church doesn’t change how people act, and the game will probably stay tense.",
     "next": "Cool off for a minute, then try, “Sorry I snapped. You were right about the foul, and about me.”",
     "close": "Owning a mistake says more than defending it."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Mumble, “Sorry,” and head home before he can say anything else",
     "impact": "You did apologize, and that counts. But leaving so fast makes it hard to really fix things. Kwame might still wonder if you meant it, and the next game could feel awkward.",
     "next": "Go back tomorrow and say, “Sorry about yesterday. I was a sore loser. Want to play again?”",
     "close": "A real sorry has room to stay and talk."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Kwame are playing basketball in his driveway. He calls a foul. You snap, “You always cheat,” and kick the ball into the bushes. Kwame says, “Whoa. I thought you were into church.” Your face burns.",
     "ask": "Kwame is looking at you. What do you do?",
     "talk": "Have you ever messed up in front of someone who knows you love God? How did you make it right?",
     "choices": {
      "own": {
       "label": "Say, “You’re right. That wasn’t fair. I’m sorry. I still mess up sometimes”",
       "impact": "Owning it shows Kwame that faith is not about being perfect. It is about making things right. The Bible says everyone stumbles sometimes.",
       "next": "Get the ball out of the bushes together. Give him the foul and keep playing.",
       "close": "Saying sorry is part of following Jesus too."
      },
      "snap": {
       "label": "Snap back, “Christians aren’t perfect, okay? Give me the ball”",
       "impact": "Getting embarrassed and defensive is normal. But it makes your faith sound like an excuse. The game will probably stay tense.",
       "next": "Cool off for a minute. Then try, “Sorry I snapped. You were right.”",
       "close": "Owning a mistake says more than defending it."
      },
      "leave": {
       "label": "Mumble, “Sorry,” and walk home fast",
       "impact": "You did say sorry, and that counts. But leaving fast makes it hard to fix things. Kwame may wonder if you meant it.",
       "next": "Tomorrow, say, “Sorry about yesterday. I was a sore loser. Want to play again?”",
       "close": "A real sorry stays to talk."
      }
     }
    },
    "early": {
     "title": "Mad at the ball game",
     "text": "You play ball with Kwame. He says you broke a rule. You get mad and kick the ball away. Kwame says, “I thought you loved God.”",
     "ask": "Your face feels hot. What do you do?",
     "talk": "When did you say sorry to a friend? How did it go?",
     "choices": {
      "own": {
       "label": "Say, “You’re right. I’m sorry I got mad”",
       "impact": "You tell the truth. People who love God still make mistakes. Saying sorry helps fix things.",
       "next": "Go get the ball together. Keep playing nicely.",
       "close": "Saying sorry is part of loving God."
      },
      "snap": {
       "label": "Yell, “Nobody is perfect,” and grab the ball",
       "impact": "You feel bad, so you yell. That makes sense. But now Kwame is upset too.",
       "next": "Take a big breath. Then say, “Sorry I yelled.”",
       "close": "Saying sorry is better than yelling."
      },
      "leave": {
       "label": "Say sorry very quietly and run home",
       "impact": "You did say sorry. That is good. But you ran off. Kwame does not know if you meant it.",
       "next": "Tomorrow, say, “Sorry I got mad. Want to play?”",
       "close": "Stay and make it right."
      }
     }
    },
    "high": {
     "text": "You and Kwame are playing one-on-one in his driveway, and it’s close. He calls a foul, and you snap, “That’s garbage. You call that every time,” then boot the ball into the hedge. Kwame folds his arms. “Wow. Aren’t you, like, a youth group leader?” Your face burns, partly because he isn’t wrong.",
     "ask": "Kwame is waiting. What do you do?",
     "talk": "When have you blown it in front of someone who knows about your faith? What did you learn from how you handled it?",
     "choices": {
      "own": {
       "label": "Say, “Fair. That was out of line, and I’m sorry. Following Jesus doesn’t make me perfect”",
       "impact": "Owning it quickly shows Kwame what faith looks like when it is real: not flawless, but honest and willing to make things right. James admits that all of us stumble in many ways. A straight apology may stick with Kwame longer than any game you could have won.",
       "next": "Get the ball out of the hedge together and give him the call. Finish the game, and let the way you play the rest of it back up the apology.",
       "close": "Making things right is part of following Jesus too."
      },
      "snap": {
       "label": "Fire back, “Christians aren’t perfect, just forgiven. Can I have the ball?”",
       "impact": "Embarrassment makes defensiveness feel natural. But reaching for a slogan as a shield turns your faith into an excuse, and Kwame may conclude that church changes the words people use, not how they act. The game is likely to stay tense.",
       "next": "Cool off, then try again: “Sorry I snapped. You were right about the foul, and about me.”",
       "close": "Owning a mistake says more than defending it."
      },
      "leave": {
       "label": "Mutter, “My bad,” and head home before the conversation goes any further",
       "impact": "You did acknowledge it, and that counts. But leaving fast cuts off any chance to really repair things. Kwame might wonder whether you meant it, and the next game could carry the awkwardness forward.",
       "next": "Go back the next day: “Sorry about yesterday. I was a sore loser. Run it back?”",
       "close": "A real apology has room to stay and talk."
      }
     }
    },
    "adult": {
     "title": "A neighbor’s fair point",
     "text": "You and your neighbor Kwame are playing a friendly game of basketball in his driveway. He calls a foul, and after a long week you snap, “Come on, that’s ridiculous,” and punt the ball into the hedge. Kwame raises an eyebrow. “Huh. I figured the church crowd was more patient than that.” Your face burns, because he has a point.",
     "ask": "Kwame is waiting. What do you do?",
     "talk": "When have you blown it in front of someone who knows about your faith? What did you learn from how you handled it?",
     "choices": {
      "own": {
       "label": "Say, “Fair. That was out of line, and I’m sorry. Faith doesn’t make me perfect”",
       "impact": "Owning it quickly shows Kwame what faith looks like when it is real: not flawless, but honest and willing to make things right. James admits that all of us stumble in many ways. A straight apology may stay with Kwame longer than any point you could have won.",
       "next": "Get the ball out of the hedge together and give him the call. Finish the game in a way that backs up the apology.",
       "close": "Making things right is part of following Jesus too."
      },
      "snap": {
       "label": "Fire back, “Christians aren’t perfect, just forgiven,” and hold out your hands for the ball",
       "impact": "Embarrassment makes defensiveness feel natural. But reaching for a slogan as a shield turns your faith into an excuse, and Kwame may conclude that church changes the words people use, not how they act. The rest of the game is likely to stay tense.",
       "next": "Cool off, then try again: “Sorry I snapped. You were right about the foul, and about me.”",
       "close": "Owning a mistake says more than defending it."
      },
      "leave": {
       "label": "Mutter, “My bad,” and say you need to get home",
       "impact": "You did acknowledge it, and that counts. But leaving fast cuts off any chance to really repair things. Kwame might wonder whether you meant it, and the next chat over the fence could carry the awkwardness forward.",
       "next": "Stop by the next day: “Sorry about yesterday. Long week, but that’s no excuse. Rematch?”",
       "close": "A real apology has room to stay and talk."
      }
     }
    }
   }
  },
  {
   "id": "witness-sister",
   "title": "What Arlo told June",
   "place": "Kitchen table · after school",
   "verse": {
    "ref": "Psalm 78:4",
    "usfm": "PSA.78.4"
   },
   "text": "Your little sister June is coloring at the kitchen table when she looks up, worried. “Arlo at school says God isn’t real. Is he right?” Her crayon stops moving. Mom is in the other room, and June is looking right at you, waiting.",
   "ask": "June wants an answer from you. What do you say?",
   "alt": "In a kitchen at the table, your little sister June looks up at you with a worried face.",
   "talk": "Who first told you about God? What would you want a younger kid to know about him?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k8",
      "worried",
      "down"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "wrong",
     "kind": "risky",
     "act": "refuse",
     "label": "Tell her, “Arlo’s wrong, and you shouldn’t play with kids who don’t believe in God”",
     "impact": "You want to protect June’s faith, and that comes from love. But teaching her to avoid Arlo can make her afraid of people who think differently. It also leaves out the best part: what you actually believe and why.",
     "next": "Try again: “Lots of people believe different things. I believe God is real, and here’s why.” Then tell her Arlo can still be her friend.",
     "close": "You can believe something deeply and still be kind."
    },
    {
     "id": "askmom",
     "kind": "mixed",
     "act": "ignore",
     "label": "Say, “Go ask Mom, she knows that stuff,” and go back to your snack",
     "impact": "Mom is a great person to ask, and sending June to her makes sense. But June came to you first, and a quick brush-off can make her feel her question was too much. You might have more to share than you think.",
     "next": "Sit down for a minute first: “That’s a big question. I believe God is real. Want to ask Mom together?”",
     "close": "Younger kids learn a lot from the older kids they love."
    },
    {
     "id": "share",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Sit by her and say, “I believe God is real. Want to know why?” and say Arlo can still be her friend",
     "impact": "Sharing what you believe in simple words helps June feel safe to wonder. The Bible talks about telling the next generation about the good things God has done. You can do that and still teach her to be kind to Arlo.",
     "next": "Tell her one simple reason, like a time you felt God close. Later, tell Mom what June asked so she can talk with her too.",
     "close": "You can share your faith and still be kind to everyone."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your little sister June is coloring at the kitchen table. She looks up, worried. “Arlo at school says God isn’t real. Is he right?” Mom is in the other room. June is looking right at you.",
     "ask": "June is waiting. What do you say?",
     "talk": "Who first told you about God? What would you want a younger kid to know about him?",
     "choices": {
      "wrong": {
       "label": "Say, “Arlo’s wrong. Don’t play with kids who don’t believe in God”",
       "impact": "You want to protect June, and that comes from love. But this can make her afraid of kids who think differently. It also skips what you really believe.",
       "next": "Try, “People believe different things. I believe God is real.” Then tell her Arlo can still be her friend.",
       "close": "You can believe deeply and still be kind."
      },
      "askmom": {
       "label": "Say, “Go ask Mom,” and go back to your snack",
       "impact": "Mom is a good person to ask. But June came to you first. A quick brush-off can make her feel her question was too big.",
       "next": "Sit down first: “That’s a big question. I believe God is real. Let’s ask Mom together.”",
       "close": "Younger kids learn a lot from older kids they love."
      },
      "share": {
       "label": "Sit by her and say, “I believe God is real. Want to know why?”",
       "impact": "Sharing what you believe helps June feel safe to wonder. The Bible says to tell younger kids about the good things God has done. You can also teach her to be kind to Arlo.",
       "next": "Tell her one simple reason, like a time you felt God near. Later, tell Mom what June asked.",
       "close": "You can share your faith and be kind to everyone."
      }
     }
    },
    "early": {
     "title": "June’s big question",
     "text": "Your little sister June is coloring. She asks, “Arlo says God is not real. Is that true?” She looks worried.",
     "ask": "What do you tell June?",
     "talk": "Who told you about God? What would you tell a little kid?",
     "choices": {
      "wrong": {
       "label": "Say, “Arlo is wrong. Don’t play with him”",
       "impact": "You want to help June. That is kind. But Arlo is still her friend. Now she may be scared of him.",
       "next": "Say, “I believe God is real. Arlo can still be your friend.”",
       "close": "Be kind to everyone."
      },
      "askmom": {
       "label": "Say, “Ask Mom,” and go play",
       "impact": "Mom can help. But June asked you. She may feel you did not care.",
       "next": "Say, “I think God is real. Let’s ask Mom together.”",
       "close": "Little kids listen to big kids."
      },
      "share": {
       "label": "Say, “I believe God is real,” and hug her",
       "impact": "June feels safe. You tell her what you believe. You can tell her about the good things God does.",
       "next": "Tell her one time you felt God near. Say Arlo can still be her friend.",
       "close": "You can share and be kind."
      }
     }
    },
    "high": {
     "text": "Your little sister June, who just turned eight, is doing homework at the kitchen table while you make a snack. Out of nowhere she looks up, worried. “Arlo in my class says God isn’t real, and his parents said so too. Is he right?” Mom is on a call in the other room, and June is looking straight at you.",
     "ask": "June is waiting on you. What do you say?",
     "talk": "Who first made faith real to you? What do you want the younger kids in your life to know about God?",
     "choices": {
      "wrong": {
       "label": "Tell her, “Arlo’s family is wrong, and you shouldn’t hang out with kids who don’t believe”",
       "impact": "Wanting to protect your sister’s faith comes from love. But teaching her to avoid Arlo can make her afraid of people who think differently, and it frames faith as a wall instead of good news. It also skips what she needs: what you believe and why.",
       "next": "Reframe it: “People believe different things, and Arlo’s family is allowed to. I believe God is real, and here’s why.” Then tell her Arlo can stay her friend.",
       "close": "You can believe something deeply and still be kind."
      },
      "askmom": {
       "label": "Say, “That’s a Mom question,” and head back to your snack",
       "impact": "Mom is a great person to ask, and pointing June toward her isn’t wrong. But June came to you first, and a quick handoff can make her feel her question was too much. You might have more to offer than you think.",
       "next": "Sit down for two minutes first: “Big question. I believe God is real. Want to ask Mom together when she’s off the call?”",
       "close": "Younger kids learn a lot from the older ones they look up to."
      },
      "share": {
       "label": "Sit next to her, tell her simply why you believe God is real, and say Arlo can stay her friend",
       "impact": "Putting your faith into simple words helps June feel safe to wonder out loud. A psalm talks about telling the next generation about the good things God has done. You can do that while teaching her that people who disagree are still worth being kind to.",
       "next": "Give one honest reason, maybe a time God felt close to you. Later, tell Mom what June asked so she can keep the conversation going.",
       "close": "You can share your faith and still be kind to everyone."
      }
     }
    },
    "adult": {
     "title": "Your daughter’s question",
     "text": "Your daughter June, who just turned eight, is doing homework at the kitchen table while you start dinner. She looks up, worried. “Arlo in my class says God isn’t real, and his parents say so too. Is he right?” She has set her pencil down and is watching your face, waiting.",
     "ask": "June is waiting. What do you say?",
     "talk": "Who first made faith real to you? What do you most want the children in your life to know about God?",
     "choices": {
      "wrong": {
       "label": "Tell her, “Arlo’s family is wrong, and it might be best not to play with him so much”",
       "impact": "Wanting to protect your child’s faith comes from love. But teaching her to keep her distance from Arlo can make her afraid of people who believe differently, and it presents faith as a wall instead of good news. It also skips what she needs: what you believe and why.",
       "next": "Reframe it: “People believe different things, and Arlo’s family is allowed to. Here is why I believe God is real.” Then reassure her that Arlo can stay her friend.",
       "close": "You can believe something deeply and still be kind."
      },
      "askmom": {
       "label": "Say, “That’s a big one. Let’s talk about it later,” and go back to dinner",
       "impact": "Wanting a better moment for a big question is reasonable. But children often ask exactly when it is on their mind, and “later” can quietly become never. June may decide this is a topic that makes grown-ups uncomfortable.",
       "next": "Turn off the stove for two minutes: “That’s a great question. I believe God is real. Can I tell you why?” Then pick it up again at bedtime.",
       "close": "Children remember who made room for their questions."
      },
      "share": {
       "label": "Sit down beside her, tell her simply why you believe God is real, and say Arlo can stay her friend",
       "impact": "Putting your faith into simple words helps June feel safe to wonder out loud. A psalm talks about telling the next generation about the good things God has done. You can do that while teaching her that people who disagree are still worth her kindness and respect.",
       "next": "Share one honest reason, maybe a time God felt near to you. At bedtime, ask whether she has more questions, and pray together if she wants to.",
       "close": "You can share your faith and still be kind to everyone."
      }
     }
    }
   }
  }
 ]
});
