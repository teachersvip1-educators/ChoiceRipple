/* ChoiceLabs — Truth and integrity (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js truthful */
CRData.pack({
 "topic": "truthful",
 "scenarios": [
  {
   "id": "truthful-handsup",
   "title": "Hands up if you read it",
   "place": "Youth room · Sunday morning",
   "verse": {
    "ref": "Proverbs 12:22",
    "usfm": "PRO.12.22"
   },
   "text": "Mr. Mwangi opens his Bible and smiles around the circle. “Hands up if you read the chapter this week.” Hands go up all around you, even Soren’s. You never opened it. Your arm feels heavy, and your ears go warm.",
   "ask": "Mr. Mwangi is looking your way. What do you do?",
   "alt": "At church, your group leader asks a question with a smile and a boy happily raises his hand while you rub the back of your neck.",
   "talk": "When have you wanted to look like you had it all together? What is it like to be honest about where you really are with God?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "leader",
      "smile",
      "half"
     ],
     [
      "k4",
      "happy",
      "raise"
     ]
    ]
   },
   "choices": [
    {
     "id": "raise",
     "kind": "risky",
     "act": "giveIn",
     "label": "Raise your hand like everyone else and hope he doesn’t ask what it was about",
     "impact": "Nobody wants to be the only one with a hand down, so this is easy to understand. But now you have to keep up the act for the whole lesson. And Mr. Mwangi can’t help with a problem he can’t see.",
     "next": "It’s not too late. Catch Mr. Mwangi after group and say, “I put my hand up, but I didn’t read it. I didn’t want to be the only one.”",
     "close": "God already knows your real week, and loves you in it."
    },
    {
     "id": "slide",
     "kind": "mixed",
     "act": "hide",
     "label": "Keep your hand down, slide low in your seat and hope nobody notices",
     "impact": "Keeping your hand down was honest, and that took some nerve. But hiding turns one missed chapter into a secret that feels like shame. You spend the lesson afraid of being noticed and miss the story.",
     "next": "Sit up and say it plainly: “I didn’t get to it this week.” Then ask if you can read along today.",
     "close": "A missed chapter is not something you have to hide."
    },
    {
     "id": "plain",
     "kind": "strong",
     "act": "honest",
     "label": "Keep your hand down and say, “I didn’t read it this week. Can someone catch me up?”",
     "impact": "Saying it out loud is embarrassing for about three seconds. Then it’s over, and you can listen without pretending. It may even help someone whose hand went up a bit too fast. Proverbs says God delights in people who tell the truth.",
     "next": "Ask Mr. Mwangi for one small way to start, like reading ten verses on the bus tomorrow. Small and real is better than big and pretend.",
     "close": "You don’t have to look ready to belong here."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mr. Mwangi opens his Bible and smiles at the group. “Hands up if you read the chapter this week.” Hands go up all around you, even Soren’s. You did not read it. Your ears feel warm.",
     "ask": "Mr. Mwangi looks your way. What do you do?",
     "talk": "When have you wanted to look like you did everything right? What is it like to tell the truth then?",
     "choices": {
      "raise": {
       "label": "Raise your hand like everyone else and hope he doesn’t ask about it",
       "impact": "Nobody wants to be the only one with a hand down. But now you have to pretend for the whole lesson. Mr. Mwangi also can’t help with a problem he can’t see.",
       "next": "After group, tell Mr. Mwangi, “I put my hand up, but I didn’t read it. I didn’t want to be the only one.”",
       "close": "God knows your real week and loves you in it."
      },
      "slide": {
       "label": "Keep your hand down and slide low in your seat",
       "impact": "Keeping your hand down was honest. But hiding makes one missed chapter feel like a big secret. You worry about being noticed and miss the story.",
       "next": "Sit up and say, “I didn’t get to it this week.” Then ask if you can read along today.",
       "close": "A missed chapter is not something to hide."
      },
      "plain": {
       "label": "Keep your hand down and say, “I didn’t read it. Can someone catch me up?”",
       "impact": "Saying it is embarrassing for a few seconds. Then it is over, and you can listen without pretending. Proverbs says God is glad when people tell the truth.",
       "next": "Ask Mr. Mwangi for one small way to start, like reading ten verses tomorrow.",
       "close": "You don’t have to look ready to belong here."
      }
     }
    },
    "early": {
     "title": "Hands up if you learned it",
     "place": "Sunday school · circle time",
     "text": "Mr. Mwangi smiles at the circle. “Hands up if you learned the verse!” Lots of hands go up. You did not learn it. Your face feels hot.",
     "ask": "Mr. Mwangi looks at you. What do you do?",
     "talk": "When is it hard to say, “I didn’t do it”? Who helps you?",
     "choices": {
      "raise": {
       "label": "Put your hand up like the other kids",
       "impact": "You do not want to be the only one. But now you have to pretend. Pretending feels heavy.",
       "next": "Tell Mr. Mwangi, “I didn’t learn it yet.” He can help you.",
       "close": "God knows, and God loves you."
      },
      "slide": {
       "label": "Keep your hand down and hide your face",
       "impact": "Your hand is down. That is honest. But hiding makes you feel alone.",
       "next": "Sit up tall. Say, “I didn’t learn it yet.”",
       "close": "You don’t have to hide."
      },
      "plain": {
       "label": "Say, “I didn’t learn it yet. Can you help me?”",
       "impact": "It feels funny to say it. Then it is over. Now Mr. Mwangi can help you learn it.",
       "next": "Ask a grown-up to say the verse with you at bedtime.",
       "close": "God loves you just the same."
      }
     }
    },
    "high": {
     "place": "Youth group · Wednesday night",
     "text": "You help lead the middle school small group, so people assume you have the Bible part handled. Tonight Mr. Mwangi asks the student leaders, “Hands up if you kept up with the reading plan.” Every hand rises, including Soren’s. Your week was practice, a shift and no reading at all. Your ears go warm.",
     "ask": "Mr. Mwangi glances your way. What do you do?",
     "talk": "Where do you feel pressure to look further along in your faith than you are? What would honesty about that cost you, and what might it give?",
     "choices": {
      "raise": {
       "label": "Raise your hand with the rest and plan to catch up before anyone asks",
       "impact": "When younger kids look up to you, admitting a blank week feels like losing your place. But the raised hand opens a gap between the person people see and the person you are, and that gap takes work to keep up. It also keeps Mr. Mwangi from offering help you could use.",
       "next": "Find Mr. Mwangi afterward and say, “My hand went up, but I didn’t read this week. I didn’t want to look like the weak link.”",
       "close": "God knows your actual week, and you are loved in it."
      },
      "slide": {
       "label": "Keep your hand down, study the carpet and hope he moves on quickly",
       "impact": "Not raising your hand was honest, and with every other hand up, that took something. But hiding turns a busy week into a private verdict on yourself. You spend the meeting bracing to be found out, which is its own way of not being there.",
       "next": "Say the plain version out loud: “I didn’t get to it this week.” Then ask what one realistic step looks like for a week like yours.",
       "close": "A missed week says something about your schedule, not your worth."
      },
      "plain": {
       "label": "Keep your hand down and say, “Honestly, I didn’t read this week. It got away from me”",
       "impact": "It stings for a few seconds, especially as a leader. Then it’s done, and you have nothing left to keep up. It also tells the room that real answers are welcome, which matters more to younger kids than a perfect record. Proverbs says God delights in the trustworthy.",
       "next": "Ask Mr. Mwangi to help you find a plan that fits a full week, even five minutes before school. Tell the group how it goes next time.",
       "close": "People can follow a leader who tells the truth about a bad week."
      }
     }
    },
    "adult": {
     "place": "Small group · Thursday evening",
     "text": "Your small group is eight weeks into reading one book of the Bible together, and you have fallen three chapters behind. Tonight Mr. Mwangi, the group leader, asks with a smile, “Who managed to finish the reading?” Hands go up around the living room, including Soren’s. Between overtime and a sick toddler, you never opened it. Your ears go warm.",
     "ask": "Mr. Mwangi glances your way. What do you do?",
     "talk": "Where are you tempted to look further along spiritually than you are? Who in your life knows the unedited version?",
     "choices": {
      "raise": {
       "label": "Half raise your hand and nod along as if you had read it",
       "impact": "After the week you’ve had, nobody would blame you for wanting to skip one more awkward moment. But the raised hand means performing through the whole discussion, and it teaches you that this group is a place for looking fine. People can only pray for the week you actually had.",
       "next": "Tell Mr. Mwangi at the coffee pot, “I put my hand up, but I’m three chapters behind. It’s been a hard week at home.”",
       "close": "God knows your actual week, and you are loved in it."
      },
      "slide": {
       "label": "Keep your hand down, look at your lap and hope the question passes",
       "impact": "Keeping your hand down was honest, and in a room of raised hands that is not nothing. But silence lets shame tell the story: everyone else is faithful and you are the one failing. More likely, half the room has had a week like yours.",
       "next": "Say one true sentence: “I didn’t get to it. This week flattened me.” Then let the group respond before you decide what they think.",
       "close": "Being behind is not the same as being far from God."
      },
      "plain": {
       "label": "Keep your hand down and say, “Not me. It was a rough week and I never opened it”",
       "impact": "It costs a few seconds of exposure. In return you get to be in the room as yourself, and the group gets to do what it exists for. Your honesty may be what frees someone else to share theirs. Proverbs says God delights in people who deal truthfully, more than in any show of hands.",
       "next": "Ask the group to pray for your week. Then pick one small, real step, like listening to a chapter on your commute.",
       "close": "A group gets safer every time someone tells the truth in it."
      }
     }
    }
   }
  },
  {
   "id": "truthful-prayed",
   "title": "I said I’d pray",
   "place": "School gate · Thursday morning",
   "verse": {
    "ref": "Matthew 5:37",
    "usfm": "MAT.5.37"
   },
   "text": "On Sunday, Marisol told you her grandpa was having knee surgery. “I’ll pray for him,” you said, and you meant it. Then the week got busy. Now she runs up at the gate. “He’s home! Thanks for praying.” Your stomach drops. You never did.",
   "ask": "Marisol is smiling at you. What do you do?",
   "alt": "At a school gate, a girl talks to you with a hopeful look on her face while you rub the back of your neck.",
   "talk": "Have you ever said “I’ll pray for you” and then forgotten? What helps you keep a small promise that nobody would ever check?",
   "scene": {
    "bg": "gate",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k10",
      "hopeful",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "quick",
     "kind": "mixed",
     "act": "pray",
     "label": "Whisper a two-second prayer in your head, then say, “Of course! I’m so glad”",
     "impact": "Praying right then is a real prayer, and God hears short ones. But “of course” lets Marisol believe you prayed all week. It’s a small cover-up tucked inside something true, and you’re the one who has to carry it.",
     "next": "Add the honest part: “Actually, I forgot until just now. I’m sorry. I’m really glad he’s home.”",
     "close": "A true answer doesn’t need a quick fix first."
    },
    {
     "id": "forgot",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I’m so glad he’s home. I have to be honest, I forgot to pray. Can we thank God now?”",
     "impact": "It’s awkward to admit, and Marisol might look surprised for a second. But she learns that when you say something, it’s true, even when it doesn’t make you look good. Thanking God together starts keeping your promise today.",
     "next": "Next time you say “I’ll pray,” do it right then, out loud or in your head, before you walk away.",
     "close": "Let your yes mean yes, even the small ones."
    },
    {
     "id": "sure",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Of course! I prayed every single night”",
     "impact": "You care about Marisol, and you don’t want her to think you didn’t. But forgetting was a small thing. Covering it adds a second, heavier one, and it makes “I’ll pray for you” mean a little less the next time you say it.",
     "next": "Find Marisol at lunch: “I said I prayed every night, and that wasn’t true. I forgot. I’m sorry. Can we pray for him now?”",
     "close": "Forgetting is human. You can be honest about it."
    }
   ],
   "levels": {
    "upper": {
     "text": "On Sunday, Marisol said her grandpa was having knee surgery. “I’ll pray for him,” you said. Then your week got busy. Now she runs up at the gate. “He’s home! Thanks for praying.” Your stomach drops. You forgot.",
     "ask": "Marisol is smiling at you. What do you do?",
     "talk": "Have you ever said “I’ll pray for you” and then forgotten? What helps you keep a small promise?",
     "choices": {
      "quick": {
       "label": "Say a fast prayer in your head, then say, “Of course! I’m so glad”",
       "impact": "A fast prayer is still a real prayer. But “of course” lets Marisol think you prayed all week. That part is not true.",
       "next": "Add the honest part: “I forgot until just now. I’m sorry. I’m really glad he’s home.”",
       "close": "A true answer doesn’t need a quick fix first."
      },
      "forgot": {
       "label": "Say, “I’m glad he’s home. I forgot to pray. Can we thank God now?”",
       "impact": "It feels awkward to say. But Marisol learns that your words are true, even when they don’t make you look good. Thanking God together starts keeping your promise today.",
       "next": "Next time you say “I’ll pray,” do it right then, before you walk away.",
       "close": "Let your yes mean yes, even the small ones."
      },
      "sure": {
       "label": "Say, “Of course! I prayed every night”",
       "impact": "You care about Marisol and don’t want to let her down. But forgetting was a small thing. Covering it up adds a bigger one.",
       "next": "Find Marisol later and say, “That wasn’t true. I forgot. I’m sorry. Can we pray for him now?”",
       "close": "Everyone forgets. You can be honest about it."
      }
     }
    },
    "early": {
     "text": "Marisol’s grandpa hurt his knee. You said, “I will pray for him.” But you forgot. Now Marisol runs up. “He is better! Thanks for praying!” Your tummy drops.",
     "ask": "Marisol is smiling. What do you do?",
     "talk": "What can help you remember to pray for a friend?",
     "choices": {
      "quick": {
       "label": "Pray fast in your head, then say, “Sure I did!”",
       "impact": "A fast prayer is a real prayer. But Marisol thinks you prayed all week. That is not true.",
       "next": "Say, “I forgot until now. I’m sorry. I’m glad he’s better.”",
       "close": "You can just say what is true."
      },
      "forgot": {
       "label": "Say, “I forgot to pray. Can we thank God now?”",
       "impact": "It is hard to say. But it is true. Now you and Marisol can thank God together.",
       "next": "Next time, pray right when you say you will.",
       "close": "Do what you say you will do."
      },
      "sure": {
       "label": "Say, “Yes! I prayed every night”",
       "impact": "You do not want Marisol to feel sad. But it is not true. Now you feel worse inside.",
       "next": "Tell Marisol, “I did not pray. I forgot. I’m sorry.”",
       "close": "Everyone forgets. You can say so."
      }
     }
    },
    "high": {
     "place": "School parking lot · Thursday morning",
     "text": "On Sunday, Marisol told the youth group her grandpa was having heart tests, and you said, “I’ll be praying for him.” You meant it. Then came two exams, a shift and a late practice. Now she catches you in the parking lot. “The results came back clear. Thank you for praying.” Your stomach drops. You never did.",
     "ask": "Marisol is smiling at you. What do you do?",
     "talk": "When has “I’ll pray for you” been more of a kind phrase than a promise for you? What would help your small words hold weight?",
     "choices": {
      "quick": {
       "label": "Send up a two-second prayer, then say, “Of course. That’s such good news”",
       "impact": "A prayer in the moment is still a prayer, and the relief you feel for her is real. But “of course” is doing quiet work, letting her believe you carried this all week. It’s the kind of half-truth nobody would catch, which is exactly why it shapes who you become.",
       "next": "Add the honest sentence: “Truthfully, I forgot until right now, and I’m sorry. I’m really glad he’s okay.”",
       "close": "A true answer doesn’t need a quick fix first."
      },
      "forgot": {
       "label": "Say, “That’s great news. I need to be honest, I forgot to pray. Can we thank God now?”",
       "impact": "It’s uncomfortable, and she may be surprised. But she learns something worth more than a polite answer: when you say a thing, it’s true, even when it costs you. Thanking God together on the spot starts keeping the promise you dropped.",
       "next": "From now on, pray the moment you say you will, or put it in your phone before you walk away. Make the promise small enough to keep.",
       "close": "Let your yes mean yes, especially where nobody can check."
      },
      "sure": {
       "label": "Say, “Of course. I prayed for him every night this week”",
       "impact": "You care about her, and you don’t want her good news dented by your bad memory. But forgetting was an ordinary slip. Inventing a week of prayers is a different thing, and it makes “I’ll pray for you” mean a little less each time you say it afterward.",
       "next": "Text her today: “I said I prayed every night, and that wasn’t true. I forgot, and I’m sorry. I’m praying for him right now.”",
       "close": "Forgetting is human. Covering it is a choice you can undo."
      }
     }
    },
    "adult": {
     "place": "Church lobby · Sunday morning",
     "text": "Last Sunday Marisol, a friend from church, told you her father was having heart tests, and you squeezed her hand and said, “I’ll be praying.” You meant it. Then the week swallowed you whole. Today she finds you in the lobby. “The results came back clear. Thank you for praying.” Your stomach drops. You never did.",
     "ask": "Marisol is smiling at you. What do you do?",
     "talk": "How easily does “I’ll be praying” slip out of you? What practice would turn it from a kind phrase into a promise you keep?",
     "choices": {
      "quick": {
       "label": "Pray for two silent seconds, then say, “Of course. What wonderful news”",
       "impact": "A prayer in the moment is still a prayer, and your gladness for her is real. But “of course” lets her believe you carried her family all week. It is a half-truth no one would ever catch, and those are the ones that quietly train us.",
       "next": "Add the honest sentence: “Truthfully, it slipped my mind until just now, and I’m sorry. I’m so glad he’s well.”",
       "close": "A true answer doesn’t need a quick fix first."
      },
      "forgot": {
       "label": "Say, “That’s wonderful. I have to be honest, I forgot to pray. Can we thank God now?”",
       "impact": "It is humbling, and she may be surprised. But she learns that your words can bear weight, even when the truth is unflattering. Stopping to thank God with her right there starts keeping the promise you dropped, and it may mean more to her than a smooth reply.",
       "next": "When you next say “I’ll pray,” pray on the spot, or write the name down before you move on. Promise only what you will do.",
       "close": "Let your yes mean yes, especially where no one can check."
      },
      "sure": {
       "label": "Say, “Of course. I prayed for him every morning this week”",
       "impact": "You love her, and you don’t want your forgetfulness to cloud her good news. But forgetting was an ordinary failure. Inventing a week of prayer is a different one, and each time it works it gets easier to say spiritual things you have not done.",
       "next": "Call her this afternoon: “I told you I prayed every morning, and that wasn’t true. I forgot, and I’m sorry. I’m praying for him now.”",
       "close": "Forgetting is human. Covering it is a choice you can undo."
      }
     }
    }
   }
  },
  {
   "id": "truthful-saturday",
   "title": "The better invitation",
   "place": "Your room · Friday night",
   "verse": {
    "ref": "Psalm 15:1–4",
    "usfm": "PSA.15.1-4"
   },
   "text": "Last week you promised Grandma you’d help run her yard sale on Saturday. She even made you a name tag. Tonight Anneke texts: her family has one extra ticket to the water park tomorrow. Your heart jumps, then sinks.",
   "ask": "Anneke needs an answer tonight. What do you do?",
   "alt": "In a bedroom at night, you hold your phone and think while message bubbles pop up beside you.",
   "talk": "When has keeping your word cost you something fun? Why can a promise to family feel easier to break than other promises?",
   "adult": "grandma",
   "scene": {
    "bg": "room",
    "me": [
     "thinking",
     "phone",
     "phone"
    ],
    "them": [],
    "extra": "chat"
   },
   "choices": [
    {
     "id": "keep",
     "kind": "strong",
     "act": "post",
     "label": "Text Anneke, “I wish I could! I promised my grandma tomorrow. Ask me next time?”",
     "impact": "This one stings, and it’s okay to feel sad about the water park. But Grandma is counting on Saturday, and showing up tells her your word is something she can lean on. Psalm 15 describes a person who keeps a promise even when it costs.",
     "next": "Let yourself be disappointed tonight. Tomorrow, give Grandma the whole morning, and ask Anneke about another day at the pool.",
     "close": "A kept promise is a gift the other person can feel."
    },
    {
     "id": "cold",
     "kind": "risky",
     "act": "lie",
     "to": "adult",
     "label": "Call Grandma and say you think you’re getting sick",
     "impact": "A water park beats a yard sale, so of course this is tempting. But the promise gets broken twice: once by not coming, and once by the story about why. Grandma would likely worry about you and run the sale alone.",
     "next": "Before tomorrow, call back: “Grandma, I’m not sick. I got invited somewhere fun. I’m sorry. I’m coming like I promised.”",
     "close": "A lie to get out of a promise breaks two things."
    },
    {
     "id": "sulk",
     "kind": "mixed",
     "act": "silent",
     "to": "adult",
     "label": "Go to the yard sale, but sigh a lot so Grandma knows what you gave up",
     "impact": "You showed up, and that counts for a lot. But a promise kept with a long face makes Grandma feel like a chore. She might wish she had never asked, and neither of you enjoys the morning you gave so much for.",
     "next": "Tell her the truth kindly: “I got invited to the water park and I’m a little sad. But I wanted to keep my promise to you.”",
     "close": "Keeping your word works best with your heart in it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Last week you promised Grandma you would help at her yard sale on Saturday. She even made you a name tag. Tonight Anneke texts you. Her family has one extra ticket to the water park tomorrow. Your heart jumps, then sinks.",
     "ask": "Anneke needs an answer tonight. What do you do?",
     "talk": "When has keeping a promise meant missing something fun? How did it turn out?",
     "choices": {
      "keep": {
       "label": "Text Anneke, “I wish I could! I promised my grandma. Ask me next time?”",
       "impact": "It is okay to feel sad about the water park. But Grandma is counting on you. Showing up tells her that your word is something she can lean on.",
       "next": "Let yourself feel sad tonight. Tomorrow, give Grandma your whole morning.",
       "close": "A kept promise is a gift the other person can feel."
      },
      "cold": {
       "label": "Call Grandma and say you think you’re getting sick",
       "impact": "A water park sounds better than a yard sale, so this is tempting. But the promise gets broken twice. Once by not coming, and once by the made-up reason.",
       "next": "Call back and say, “Grandma, I’m not sick. I got invited somewhere fun. I’m sorry. I’m coming.”",
       "close": "A lie to get out of a promise breaks two things."
      },
      "sulk": {
       "label": "Go to the yard sale, but sigh a lot so Grandma knows what you gave up",
       "impact": "You showed up, and that counts for a lot. But all the sighing makes Grandma feel like a chore. Then neither of you enjoys the morning.",
       "next": "Tell her kindly, “I got invited to the water park and I’m a little sad. But I wanted to keep my promise.”",
       "close": "Keeping your word works best with your heart in it."
      }
     }
    },
    "early": {
     "title": "Grandma’s yard sale",
     "place": "Your room · bedtime",
     "text": "You told Grandma, “I will help at your yard sale tomorrow.” Now Anneke calls on Mom’s phone. “Come to the water park tomorrow!” You want to go so much.",
     "ask": "Anneke is waiting. What do you do?",
     "talk": "When did you keep a promise? How did it feel?",
     "choices": {
      "keep": {
       "label": "Say, “I can’t. I told Grandma I would help”",
       "impact": "You feel sad about the water park. That is okay. But Grandma is counting on you.",
       "next": "Tomorrow, help Grandma all morning. Ask Anneke to play soon.",
       "close": "You did what you said."
      },
      "cold": {
       "label": "Tell Grandma you feel sick, then go swim",
       "impact": "The water park sounds so fun. But you are not sick. Now Grandma is worried and alone.",
       "next": "Tell Grandma, “I am not sick. I’m sorry. I will come.”",
       "close": "Tell Grandma the true thing."
      },
      "sulk": {
       "label": "Go help Grandma, but stay grumpy all morning",
       "impact": "You came. That is good. But your grumpy face makes Grandma feel sad.",
       "next": "Tell Grandma, “I feel a little sad. But I want to help you.”",
       "close": "A promise goes best with a glad heart."
      }
     }
    },
    "high": {
     "text": "Two weeks ago you told Grandma you’d drive over Saturday and run the cash box at her yard sale. She has been pricing things all week. Tonight Anneke texts: her cousin’s lake house, tomorrow, everyone is going, and there’s a seat in her car for you. Your heart jumps, then sinks.",
     "ask": "Anneke needs a headcount tonight. What do you do?",
     "talk": "When has keeping your word cost you something you really wanted? Why are promises to family often the first ones we try to move?",
     "choices": {
      "keep": {
       "label": "Text Anneke, “Wish I could. I promised my grandma tomorrow. Count me in next time?”",
       "impact": "It stings, and you’re allowed to mind missing the lake. But Grandma built her Saturday around your yes. Showing up tells her your word holds when something shinier comes along. Psalm 15 describes that kind of person, one who keeps a promise even when it costs.",
       "next": "Be disappointed tonight, then give Grandma your full attention tomorrow, phone in your pocket. Ask Anneke when the next trip is.",
       "close": "A kept promise is a gift the other person can feel."
      },
      "cold": {
       "label": "Call Grandma and tell her you’re coming down with something",
       "impact": "A lake day beats a folding table of old dishes, so the pull is real, and the excuse would probably work. But the promise breaks twice: once by not showing, once by the story covering it. Grandma would worry about you and handle the whole sale alone.",
       "next": "Call her back tonight: “I’m not sick, Grandma. I got a better offer and tried to wiggle out. I’m sorry. I’ll be there at eight.”",
       "close": "An excuse to escape a promise breaks two things at once."
      },
      "sulk": {
       "label": "Show up at the yard sale, but scroll the lake photos and answer in one word",
       "impact": "You came, and that counts. But a promise kept resentfully tells Grandma she is the thing standing between you and a good time. She may wish she had never asked, and you end up paying full price for a morning neither of you enjoys.",
       "next": "Be straight with her, kindly: “I got invited to the lake and I’m a bit bummed. But I said I’d be here, and I want to be.” Then put the phone away.",
       "close": "Keeping your word works best with your heart in it."
      }
     }
    },
    "adult": {
     "place": "Home · Friday night",
     "text": "Weeks ago you promised Grandma you’d spend Saturday helping with her yard sale before she moves to the smaller apartment. She has been pricing things all week. Tonight Anneke texts: a friend has a spare ticket to tomorrow’s game, great seats, and you were the first person she thought of. Your heart jumps, then sinks.",
     "ask": "Anneke needs an answer tonight. What do you do?",
     "talk": "Which of your commitments are easiest to move when something better comes up? What does that say to the people on the other end?",
     "choices": {
      "keep": {
       "label": "Text Anneke, “I’d love to, but I promised my grandmother tomorrow. Next time?”",
       "impact": "It stings, and it’s fine to mind. But Grandma has built her Saturday, and some of her courage about this move, around your yes. Showing up says your word holds when something shinier appears. Psalm 15 describes that person, the one who keeps a promise even when it costs.",
       "next": "Let yourself be disappointed tonight. Tomorrow, give her the whole day without checking the score, and ask Anneke about the next game.",
       "close": "A kept promise is a gift the other person can feel."
      },
      "cold": {
       "label": "Call Grandma and tell her something has come up at work",
       "impact": "Good seats beat a folding table of old dishes, and “something came up” is so common it hardly feels like a lie. But the promise breaks twice: once by not coming, once by the cover story. She would face a hard day alone, and you would know what you traded it for.",
       "next": "Call her back tonight: “Nothing came up at work, Grandma. I got a better offer and tried to slip out. I’m sorry. I’ll be there at eight.”",
       "close": "An excuse to escape a promise breaks two things at once."
      },
      "sulk": {
       "label": "Show up, but check the score all day and mention the seats you turned down",
       "impact": "You came, and that counts. But a promise kept resentfully tells Grandma she is a burden, on a day when she is already letting go of a lot. She may stop asking for help, which is the opposite of what you want for her.",
       "next": "Say it once, kindly, and let it go: “I had another invitation and I chose this. I’m glad to be here.” Then leave the phone in the car.",
       "close": "Keeping your word works best with your heart in it."
      }
     }
    }
   }
  },
  {
   "id": "truthful-practice",
   "title": "Got your practice in?",
   "place": "Kitchen · just before dinner",
   "verse": {
    "ref": "Matthew 21:28–31",
    "usfm": "MAT.21.28-31"
   },
   "text": "This morning you told Dad, “Yep, I’ll practice clarinet before dinner.” Then you started a drawing and the afternoon disappeared. Now Dad sets down the plates. “Got your practice in?” Your mouth goes dry. The case is still zipped.",
   "ask": "Dad is waiting for your answer. What do you do?",
   "alt": "In a kitchen, your dad smiles and asks you something across the table while you stand stiff and nervous.",
   "talk": "When is it hardest to say, “No, I didn’t do it”? What makes it easier to tell the truth at home?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "dad",
      "smile",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "yep",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Yep, all done,” and start filling the water glasses",
     "impact": "One small word would make the question go away, so it’s tempting. But now there are two problems where there was one: the practice you skipped and the yes that wasn’t true. Dad’s trust in your quick answers is worth more than one easy dinner.",
     "next": "Fix it before dinner ends: “Dad, I said I practiced, and I didn’t. I’m sorry. I’ll do it right after we eat.”",
     "close": "A skipped practice is small. Keep it small."
    },
    {
     "id": "dash",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “One sec!” and run to play for two minutes so you can say yes",
     "impact": "At least the clarinet comes out of its case, and you don’t say anything false. But the dash is really a way around Dad’s question. Two rushed minutes aren’t what you said you’d do, and he still doesn’t know what happened.",
     "next": "Come back and answer straight: “I forgot until now. I only did two minutes. Can I finish after dinner?”",
     "close": "A straight answer beats a clever one."
    },
    {
     "id": "no",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “No. I said I would, and I got busy drawing. Can I do it right after dinner?”",
     "impact": "“No” is the harder word here, and Dad may be a little disappointed. But he hears the truth from you first, with a plan attached. Jesus told a story about two sons, and the one who pleased his father was the son who actually went and worked.",
     "next": "After dinner, set a timer and do the full practice before anything else. Then tell Dad, “Done, for real this time.”",
     "close": "Your yes means the most when you finish it."
    }
   ],
   "levels": {
    "upper": {
     "text": "This morning you told Dad, “Yes, I’ll practice my recorder before dinner.” Then you started drawing and forgot. Now Dad sets down the plates. “Did you get your practice in?” Your mouth goes dry. The recorder is still in your backpack.",
     "ask": "Dad is waiting. What do you do?",
     "talk": "When is it hard to say, “No, I didn’t do it”? What makes telling the truth at home easier?",
     "choices": {
      "yep": {
       "label": "Say, “Yep, all done,” and start filling the water glasses",
       "impact": "One small word would make the question go away. But now there are two problems. One is the practice you skipped, and one is the yes that wasn’t true.",
       "next": "Fix it at dinner: “Dad, I said I practiced, and I didn’t. I’m sorry. I’ll do it after we eat.”",
       "close": "A skipped practice is small. Keep it small."
      },
      "dash": {
       "label": "Say, “One sec!” and run to play for two minutes so you can say yes",
       "impact": "At least you play a little, and you don’t say anything false. But the dash is a way around Dad’s question. He still doesn’t know what happened.",
       "next": "Come back and say, “I forgot until now. I only did two minutes. Can I finish after dinner?”",
       "close": "A straight answer beats a clever one."
      },
      "no": {
       "label": "Say, “No. I said I would, and I forgot. Can I do it after dinner?”",
       "impact": "“No” is the harder word, and Dad may feel let down. But he hears the truth from you, with a plan. Jesus told a story about two sons. The one who pleased his father did the work.",
       "next": "After dinner, set a timer and do the whole practice. Then tell Dad, “Done, for real.”",
       "close": "Your yes means the most when you finish it."
      }
     }
    },
    "early": {
     "title": "Did you feed the fish?",
     "place": "Kitchen · before dinner",
     "text": "Dad asked you to feed the fish. You said, “Okay, I will!” Then you played and forgot. Now Dad asks, “Did you feed the fish?” Your mouth feels dry.",
     "ask": "Dad is waiting. What do you do?",
     "talk": "When is it hard to say, “No, I forgot”?",
     "choices": {
      "yep": {
       "label": "Say, “Yes, I did,” and sit down to eat",
       "impact": "Saying yes is quick. But it is not true. And the fish is still hungry.",
       "next": "Tell Dad, “I did not feed the fish. I’m sorry. I will now.”",
       "close": "It is okay to say, “I forgot.”"
      },
      "dash": {
       "label": "Say, “Wait!” and run to feed the fish fast",
       "impact": "You feed the fish. That is good. But you did not answer Dad’s question.",
       "next": "Tell Dad, “I forgot. I just fed the fish now.”",
       "close": "Just say what really happened."
      },
      "no": {
       "label": "Say, “No, I forgot. I will do it now”",
       "impact": "It is hard to say no. But it is true. Dad knows he can believe you.",
       "next": "Feed the fish right now. Then tell Dad, “All done!”",
       "close": "Do what you say you will do."
      }
     }
    },
    "high": {
     "title": "Did you send it?",
     "text": "The scholarship form is due at midnight, and this morning you told Dad, “I’ll have it sent before dinner.” Then a nap turned into two hours of videos. Now Dad sets down the plates and asks, easy and trusting, “Did that application go out?” Your mouth goes dry. The essay box is still empty.",
     "ask": "Dad is waiting for your answer. What do you do?",
     "talk": "When do you find yourself rounding “not yet” up to “yes”? What makes it harder or easier to be straight with a parent?",
     "choices": {
      "yep": {
       "label": "Say, “Yep, sent,” and plan to do it quietly after dinner",
       "impact": "You fully intend to send it tonight, so “yes” feels only a few hours early. But Dad asked what is true now, and the answer leaves you alone with a midnight deadline and no way to ask for help. If anything goes wrong, the lie becomes the bigger problem.",
       "next": "Correct it before the plates are cleared: “I said I sent it, and I haven’t. I’m sorry. I need tonight to finish it.”",
       "close": "“Not yet” is an answer a parent can work with."
      },
      "dash": {
       "label": "Say, “One sec,” and go paste in a rushed essay so that yes will be true",
       "impact": "It gets the form moving, and you avoid saying anything false. But it steps around the question Dad asked, and it trades your best shot at the scholarship for a yes in five minutes. He still doesn’t know the afternoon got away from you.",
       "next": "Come back and answer straight: “It’s not sent. I lost the afternoon. Can I eat fast and use the evening to do it properly?”",
       "close": "A straight answer beats a clever one."
      },
      "no": {
       "label": "Say, “No. I said I would, and I wasted the afternoon. I’ll finish it tonight”",
       "impact": "It’s the harder sentence, and Dad may be frustrated for a minute. But he gets the truth from you directly, with a plan attached. Jesus told a story about two sons, and the one who did what his father wanted was the son who actually went and worked.",
       "next": "After dinner, leave your phone in another room, finish the essay and submit it. Then tell Dad, “It’s in. For real.”",
       "close": "Your yes means the most when you finish it."
      }
     }
    },
    "adult": {
     "title": "Did you get through?",
     "place": "Dad’s kitchen · early evening",
     "text": "On Monday you told Dad you’d call the clinic and move his eye appointment, since the phone menus defeat him. “I’ll do it today,” you said. Then the week ran you over. Now it’s Thursday, you’re dropping off groceries, and he asks, easy and trusting, “Did you get through to them?” Your mouth goes dry.",
     "ask": "Dad is waiting for your answer. What do you do?",
     "talk": "Where do you tend to round “not yet” up to “yes”? Who relies on your small promises, and how are those promises holding up?",
     "choices": {
      "yep": {
       "label": "Say, “Yes, all sorted,” and plan to call first thing tomorrow",
       "impact": "You mean to fix it by morning, so “yes” feels like a small advance on the truth. But Dad will stop thinking about it, and if the clinic has no openings, the gap lands on him. He is trusting you with more of these things each year, and that trust runs on plain answers.",
       "next": "Correct it before you leave: “Dad, I said it was sorted, and I haven’t called. I’m sorry. Let’s ring them together right now.”",
       "close": "“Not yet” is an answer he can work with."
      },
      "dash": {
       "label": "Say, “Hang on,” step into the hall and try to reach the clinic right then",
       "impact": "Making the call at last is good, and you avoid saying anything false. But it steps around the question he asked, and if the office is closed you are back where you began. He still doesn’t know it slipped, so he can’t tell when a reminder would help.",
       "next": "Come back and answer straight: “I hadn’t done it. I forgot, and I’m sorry. I’ve got them on hold now.”",
       "close": "A straight answer beats a clever one."
      },
      "no": {
       "label": "Say, “No, Dad. I said Monday and I let it slide. I’ll call them right now”",
       "impact": "It is a small humbling, and he may be disappointed. But he hears the truth from you with a plan attached, and he learns he can ask and get a real answer. Jesus told a story about two sons, and the one who did what his father wanted was the son who actually went and worked.",
       "next": "Make the call from his kitchen table, write the new date on his calendar, and set a reminder for the next thing you promise him.",
       "close": "Your yes means the most when you finish it."
      }
     }
    }
   }
  },
  {
   "id": "truthful-cover",
   "title": "Say I was there",
   "place": "Soccer field · start of practice",
   "verse": {
    "ref": "Ephesians 4:25",
    "usfm": "EPH.4.25"
   },
   "text": "Zainab slipped into practice twenty minutes late, and late players sit out part of Saturday’s game. She grabs your sleeve. “Say I was here the whole time. Please.” Then Coach Tanaka walks up. “Was Zainab here for warm-ups?” Your throat goes tight.",
   "ask": "Coach and Zainab are both looking at you. What do you do?",
   "alt": "On a sports field, your coach asks you a question while a teammate presses her hands together, pleading, and you stand tense.",
   "talk": "Has a friend ever asked you to bend the truth for them? How can you be loyal to a friend and still be honest?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "coach",
      "curious",
      "half"
     ],
     [
      "k6",
      "plead",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "yes",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Yeah, she was here,” and look down at your cleats",
     "impact": "Zainab is your friend, and you don’t want to be the reason she sits out. But now the lie belongs to you too, and Coach is trusting your word to make a fair call. If the truth comes out later, two players are in a hard spot, not one.",
     "next": "Catch Coach before you leave: “I said Zainab was here, and she wasn’t. I didn’t want to get her in trouble. I’m sorry.”",
     "close": "Being a loyal friend never has to mean telling a lie."
    },
    {
     "id": "straight",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “She got here after warm-ups, Coach. Could you talk with her about it?”",
     "impact": "This is hard with Zainab standing right there, and she may be upset with you at first. But you answered only what was asked, without piling on, and you left room for her to explain. Coach learns your word can be trusted, and so does Zainab.",
     "next": "Afterward tell Zainab, “I couldn’t lie for you. But I’ll walk over with you if you want to tell Coach why you were late.”",
     "close": "You can stand by a friend and still tell the truth."
    },
    {
     "id": "pile",
     "kind": "mixed",
     "act": "tell",
     "label": "Say, “No. She was getting fries. She’s late all the time, honestly”",
     "impact": "Every word of that is true, and telling the truth to Coach took courage. But you answered more than she asked, and the extra part stings. Zainab feels told on, not just told the truth about, and that makes it harder for her to own it herself.",
     "next": "Next time, answer just the question. Today, tell Zainab, “I couldn’t lie. But I’m sorry I added the extra stuff. That part wasn’t kind.”",
     "close": "The truth doesn’t need extra weight added to it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Zainab got to practice twenty minutes late. Late players sit out part of Saturday’s game. She grabs your sleeve. “Say I was here the whole time. Please.” Then Coach Tanaka walks up. “Was Zainab here for warm-ups?” Your throat feels tight.",
     "ask": "Coach and Zainab both look at you. What do you do?",
     "talk": "Has a friend ever asked you to fib for them? How can you be a good friend and still be honest?",
     "choices": {
      "yes": {
       "label": "Say, “Yeah, she was here,” and look down at your cleats",
       "impact": "Zainab is your friend, and you don’t want her to sit out. But now the lie is yours too. Coach is trusting your word to make a fair call.",
       "next": "Catch Coach before you leave: “I said Zainab was here, and she wasn’t. I’m sorry.”",
       "close": "Being a loyal friend never means you have to lie."
      },
      "straight": {
       "label": "Say, “She got here after warm-ups, Coach. Could you talk with her?”",
       "impact": "This is hard with Zainab right there, and she may be upset at first. But you answered only what Coach asked. You also left room for Zainab to explain.",
       "next": "Later tell Zainab, “I couldn’t lie for you. But I’ll go with you to talk to Coach.”",
       "close": "You can stand by a friend and still tell the truth."
      },
      "pile": {
       "label": "Say, “No. She was getting fries. She’s late all the time”",
       "impact": "All of that is true, and telling Coach took courage. But you said more than Coach asked, and the extra part stings. Zainab feels told on.",
       "next": "Tell Zainab, “I couldn’t lie. But I’m sorry I added the extra part. That wasn’t kind.”",
       "close": "The truth doesn’t need extra weight added to it."
      }
     }
    },
    "early": {
     "title": "Say I helped",
     "place": "Soccer field · clean-up time",
     "text": "Practice is over. Everyone picks up cones. Zainab just plays. She whispers, “Say I helped. Please!” Coach Tanaka asks you, “Did Zainab help?” Your tummy feels tight.",
     "ask": "Coach is waiting. What do you do?",
     "talk": "What can you do when a friend asks you to fib?",
     "choices": {
      "yes": {
       "label": "Say, “Yes, Zainab helped”",
       "impact": "You want to help your friend. But it is not true. Now Coach believes a fib.",
       "next": "Tell Coach, “That was not true. Zainab did not help.”",
       "close": "Good friends do not need fibs."
      },
      "straight": {
       "label": "Say, “No, Coach. Can you talk to her?”",
       "impact": "It is hard to say. Zainab may feel mad at first. But Coach can trust your words.",
       "next": "Tell Zainab, “I can’t fib. I am still your friend.”",
       "close": "You can be kind and tell the truth."
      },
      "pile": {
       "label": "Say, “No! She never helps. She just plays!”",
       "impact": "You told the truth. That is brave. But the extra words hurt Zainab.",
       "next": "Just answer the question. Say sorry for the extra words.",
       "close": "Tell the truth in a kind way."
      }
     }
    },
    "high": {
     "place": "Bleachers · before practice",
     "text": "Zainab catches you by the bleachers. She skipped three summer conditioning sessions, and the team rule is that you sit out the season opener. “You were at all of them. Just say I was too.” Then Coach Tanaka walks up with the attendance sheet. “You’re a captain. Was Zainab at these?” Your throat goes tight.",
     "ask": "Coach and Zainab are both looking at you. What do you do?",
     "talk": "When has loyalty to a friend pulled against telling the truth? What does real loyalty look like when a friend asks you to cover for them?",
     "choices": {
      "yes": {
       "label": "Say, “Yeah, she was there,” and keep your eyes on the attendance sheet",
       "impact": "She’s your friend, the rule feels harsh, and one word would spare her the opener. But the lie becomes yours, and Coach is leaning on a captain’s word to be fair to every player who showed up. If it surfaces later, it costs both of you far more than one game.",
       "next": "Find Coach before practice ends: “I told you Zainab was at those sessions, and she wasn’t. I didn’t want to cost her the opener. I’m sorry.”",
       "close": "Loyalty to a friend never requires lying for one."
      },
      "straight": {
       "label": "Say, “She missed some, Coach. I think you should hear the reasons from her”",
       "impact": "With Zainab standing right there, this is about as uncomfortable as it gets, and she may be angry for a while. But you answered what was asked without piling on, and you left her room to speak for herself. Coach learns your word is solid, and in time so does Zainab.",
       "next": "Afterward tell her, “I couldn’t lie for you. But I’ll stand next to you while you talk to Coach, and I’ll run the makeup sessions with you.”",
       "close": "You can stand by a friend and still tell the truth."
      },
      "pile": {
       "label": "Say, “No. She skipped three, and honestly she’s been coasting all summer”",
       "impact": "It’s true, and saying it to Coach’s face took nerve. But you answered more than the question, and the extra verdict lands on her in front of the person deciding her season. She walks away feeling exposed, and that makes owning it herself harder.",
       "next": "Answer only what’s asked next time. Today, tell her, “I couldn’t lie, but the coasting comment was out of line. I’m sorry for that part.”",
       "close": "The truth doesn’t need extra weight added to it."
      }
     }
    },
    "adult": {
     "place": "Youth soccer field · Thursday practice",
     "text": "You and Zainab are volunteer assistant coaches for the under-tens. She missed Tuesday’s required meeting, and anyone who misses can’t be on the sideline Saturday, her son’s first game. “Say I sat in the back,” she whispers. Then Coach Tanaka, who runs the league, walks up. “Was Zainab there Tuesday?” Your throat goes tight.",
     "ask": "Coach and Zainab are both looking at you. What do you do?",
     "talk": "When has a friend or coworker asked you to vouch for something untrue? What does loyalty look like when it can’t include the lie?",
     "choices": {
      "yes": {
       "label": "Say, “Yes, I think she was in the back,” and busy yourself with the cones",
       "impact": "She’s a friend, the rule feels rigid, and it’s her son’s first game. But the lie becomes yours, and Coach Tanaka is relying on your word to treat every volunteer the same. If it comes out, the league loses confidence in two coaches, not one.",
       "next": "Catch Coach Tanaka before you leave: “I told you Zainab was at the meeting, and she wasn’t. I wanted to spare her Saturday. I’m sorry.”",
       "close": "Loyalty to a friend never requires lying for one."
      },
      "straight": {
       "label": "Say, “She wasn’t there, Coach. Could the two of you talk about a way to make it up?”",
       "impact": "With Zainab beside you, this is uncomfortable, and she may be hurt at first. But you answered what was asked without commentary, and you pointed toward a solution instead of a verdict. Coach Tanaka learns your word is reliable, and in time Zainab may be glad it is.",
       "next": "Afterward tell her, “I couldn’t say you were there. But I’ll help you ask about a makeup session, and I’ll cover your drills while you do it.”",
       "close": "You can stand by a friend and still tell the truth."
      },
      "pile": {
       "label": "Say, “No, and she left early the week before, too. I’m tired of covering”",
       "impact": "Every word is true, and refusing to lie took backbone. But you answered more than the question, and the extra grievance lands on her in front of the person deciding her Saturday. A frustration that belonged in a private conversation became part of the case against her.",
       "next": "Tell her, “I couldn’t lie, but bringing up last week was unfair. I’m sorry.” If you’re tired of covering, say so to her directly, in private.",
       "close": "The truth doesn’t need extra weight added to it."
      }
     }
    }
   }
  },
  {
   "id": "truthful-episode",
   "title": "One episode, then the book",
   "place": "Living room · Saturday afternoon",
   "verse": {
    "ref": "Psalm 101:2",
    "usfm": "PSA.101.2"
   },
   "text": "Mom ran next door to help a neighbor. “One episode, then the tablet goes off and you start your book report,” she said. The episode just ended. The next one is counting down on the screen, and Mom won’t be back for an hour. Your thumb hovers.",
   "ask": "The countdown is at five seconds. What do you do?",
   "alt": "In a living room, you sit alone holding a tablet, with a question mark floating nearby.",
   "talk": "What is something you do the same way whether or not anyone is watching? Where do you notice God with you when you are alone?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "hold",
     "phone"
    ],
    "them": [],
    "extra": "?"
   },
   "choices": [
    {
     "id": "off",
     "kind": "strong",
     "act": "read",
     "label": "Turn the tablet off, put it back on the counter and open your book",
     "impact": "Stopping right when the next one starts is honestly hard. But you keep the deal the same way whether Mom is in the room or not, and that’s what makes your word solid. In one psalm, the writer promises to live honestly even inside his own home.",
     "next": "Get the first page of notes done before Mom is back. Next time you want more screen time, ask her for it straight out.",
     "close": "Your word works the same when nobody is checking."
    },
    {
     "id": "more",
     "kind": "risky",
     "act": "phone",
     "label": "Let the next one play and turn it off right before Mom gets home",
     "impact": "Mom will probably never find out, so it barely feels like a choice. But the deal only worked because she trusted you alone with it. Now there is a quiet secret between you, and the book report is an hour behind.",
     "next": "Turn it off now, even halfway through. When Mom gets back, tell her, “I started a second one. I stopped, and I’m on my report now.”",
     "close": "Trust grows in the moments nobody checks."
    },
    {
     "id": "couch",
     "kind": "mixed",
     "act": "think",
     "label": "Turn the tablet off, then flop on the couch and wait for Mom instead of starting",
     "impact": "Stopping the show was the hard part, and you did it. But Mom asked for two things, and only one got done. Keeping just the part of a promise that is easy to check is not quite the same as keeping your word.",
     "next": "Open the book now and write just the first few notes. A small start still keeps the whole deal.",
     "close": "A promise counts all the way to the end."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom ran next door to help a neighbor. “One show, then the tablet goes off and you do your reading,” she said. The show just ended. The next one is counting down on the screen. Mom won’t be back for an hour. Your thumb hovers.",
     "ask": "The countdown is almost done. What do you do?",
     "talk": "What do you do the same way when nobody is watching? When have you felt God with you when you were alone?",
     "choices": {
      "off": {
       "label": "Turn the tablet off, put it on the counter and open your book",
       "impact": "Stopping right then is really hard. But you keep the deal even with Mom gone. That makes your word something she can count on.",
       "next": "Read your first chapter before Mom gets back. Next time you want more screen time, just ask her.",
       "close": "Your word works the same when nobody is checking."
      },
      "more": {
       "label": "Let the next one play and turn it off before Mom gets home",
       "impact": "Mom probably won’t find out, so it hardly feels like a choice. But she trusted you alone with the deal. Now there is a secret between you, and your reading is not done.",
       "next": "Turn it off now. When Mom gets back, say, “I started another show. I stopped, and I’m reading now.”",
       "close": "Trust grows in the moments nobody checks."
      },
      "couch": {
       "label": "Turn the tablet off, then lie on the couch and wait for Mom",
       "impact": "Stopping the show was the hard part, and you did it. But Mom asked for two things. Only one got done.",
       "next": "Get your book now and read just a few pages. A small start still keeps the whole deal.",
       "close": "A promise counts all the way to the end."
      }
     }
    },
    "early": {
     "title": "One show, then a book",
     "text": "Mom is next door. She said, “One show, then read your book.” The show ends. Another show starts all by itself. Mom will be gone a while.",
     "ask": "What do you do?",
     "talk": "What do you do right, even when no one sees?",
     "choices": {
      "off": {
       "label": "Turn it off and get your book",
       "impact": "It is hard to stop. But you do what Mom said. Now Mom knows she can trust you.",
       "next": "Read your book on the couch. Show Mom when she comes back.",
       "close": "Do what you said, even alone."
      },
      "more": {
       "label": "Watch one more show before Mom gets back",
       "impact": "Mom may not find out. But she trusted you. Now you have a secret.",
       "next": "Turn it off now. Tell Mom, “I watched more. I’m sorry.”",
       "close": "Mom trusts you when she is not there."
      },
      "couch": {
       "label": "Turn it off, but do not read",
       "impact": "You stopped the show. That is good. But Mom said to read too.",
       "next": "Get your book now. Read just one page.",
       "close": "Do all of what you said."
      }
     }
    },
    "high": {
     "title": "One episode, then the chapter",
     "place": "Living room · Friday night",
     "text": "Mom and Dad are out at a church dinner. The deal was one episode, then the tablet goes on the charger and you get through the chapter for tomorrow’s English discussion. The episode just ended, the next one is counting down, and they won’t be home until ten. Clearing the watch history would take two taps.",
     "ask": "The countdown is at five seconds. What do you do?",
     "talk": "Where is the gap biggest between the way you act watched and unwatched? What would closing that gap look like for you?",
     "choices": {
      "off": {
       "label": "Put the tablet on the charger in the kitchen and open the chapter",
       "impact": "The pull of the next episode is real, and nobody would know. But a deal you keep only under supervision is not really yours. One psalm’s writer resolves to walk with integrity inside his own house, where nobody else is watching.",
       "next": "Read the chapter before they get home. If one episode feels too tight, bring it up with them openly this weekend.",
       "close": "Your word works the same when nobody is checking."
      },
      "more": {
       "label": "Watch two more, clear the history and skim the chapter summary instead",
       "impact": "It would almost certainly work, and the deal can feel a little young for you. But you would be managing a story instead of living one, and your parents would keep extending trust you know is not quite earned. The chapter would also go unread.",
       "next": "Stop now, wherever the episode is. When they get home, say, “I went past the deal tonight. I’m on the chapter now.”",
       "close": "Trust grows in the moments nobody checks."
      },
      "couch": {
       "label": "Shut the tablet off, then scroll your phone until they get home",
       "impact": "You kept the letter of the deal, and that was the hard part. But they asked for the screen to go off so the reading would happen, and the reading still is not happening. Keeping only the checkable part of a promise is a quiet kind of loophole.",
       "next": "Put the phone in the other room and give the chapter forty minutes. Keep the whole deal, not just the visible half.",
       "close": "A promise counts all the way to the end."
      }
     }
    },
    "adult": {
     "title": "One episode at lunch",
     "place": "Home office · Wednesday lunch",
     "text": "You’re working from home, and you told your team lead the client summary would be in her inbox by two. You took lunch with one episode of a show on your tablet. It just ended, the next one is counting down, and your status still reads “Available.” Nobody would ever know.",
     "ask": "The countdown is at five seconds. What do you do?",
     "talk": "Where does working unsupervised test you most? What helps you be the same person at home that you are at the office?",
     "choices": {
      "off": {
       "label": "Set the tablet face down across the room and open the client file",
       "impact": "The next episode is right there, and an hour would hardly be noticed. But you gave your word on two o’clock, and keeping it unwatched is what makes your word worth having. In one psalm, the writer resolves to live with integrity inside his own house, where nobody else is watching.",
       "next": "Read through the client notes and send the summary on time. If the deadline is truly too tight, tell your team lead early.",
       "close": "Your word works the same when nobody is checking."
      },
      "more": {
       "label": "Let the next episode play and plan to rush the summary later",
       "impact": "Remote work runs on trust, so it barely feels like taking anything. But your team lead is counting on two o’clock and on your status meaning what it says. A rushed summary or a late one would quietly cost both.",
       "next": "Turn it off now and get to work. If the summary will be late, message her: “Running behind. You’ll have it by three.”",
       "close": "Trust grows in the moments nobody checks."
      },
      "couch": {
       "label": "Turn it off, then spend the next hour on easy emails instead of the summary",
       "impact": "Stopping the show took some discipline, and the emails are real work. But the thing you promised is still sitting untouched, and two o’clock is coming either way. Being busy is not the same as keeping your word.",
       "next": "Close your inbox and give the summary one focused hour. The emails will still be there after it’s sent.",
       "close": "A promise counts all the way to the end."
      }
     }
    }
   }
  },
  {
   "id": "truthful-hours",
   "title": "Fill in your own hours",
   "place": "Church food pantry · Saturday noon",
   "verse": {
    "ref": "Colossians 3:23–24",
    "usfm": "COL.3.23-24"
   },
   "text": "You need ten service hours for school, so you help at the church food pantry. Today you worked two hours and left early. Pastor Ruiz hands you the sign-off sheet. “Fill in your hours. I trust you.” Kofi leans over and whispers, “Put three. Everybody rounds up.”",
   "ask": "The pen is in your hand. What do you do?",
   "alt": "At a food pantry, your pastor smiles and holds out a paper while a boy leans in with a cheeky look and you hold a pencil.",
   "talk": "When is it tempting to round your effort up a little? Where have you seen someone do honest work when nobody was checking?",
   "adult": "pastor",
   "scene": {
    "bg": "plain",
    "me": [
     "uneasy",
     "hold",
     "pencil"
    ],
    "them": [
     [
      "pastor",
      "smile",
      "offer",
      "paper"
     ],
     [
      "k5",
      "cheeky",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "round",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Write three hours like Kofi says, since you’ll make it up next week anyway",
     "impact": "Rounding up is common, and one hour feels tiny next to all the work you’ve done. But the sheet is a promise in writing, and Pastor Ruiz signs it because he trusts you. Once a number bends a little, it gets easier to bend the next one.",
     "next": "Before you hand it in, cross out the three and write two. Then ask Pastor Ruiz, “When can I come make up an hour?”",
     "close": "Small numbers still tell the truth, or they don’t."
    },
    {
     "id": "two",
     "kind": "strong",
     "act": "write",
     "label": "Write two hours and tell Kofi, “I left early today. I’ll make it up next week”",
     "impact": "Two looks smaller than three, and Kofi might roll his eyes. But your sheet now says exactly what happened, so every hour on it means something. The Bible says to work with your whole heart, as if for the Lord, and that includes the counting.",
     "next": "Ask Pastor Ruiz when you can come back for the extra hour, and put it on your calendar before you leave.",
     "close": "Honest hours are worth more than extra ones."
    },
    {
     "id": "loud",
     "kind": "mixed",
     "act": "refuse",
     "to": 1,
     "label": "Write two hours, then say loudly, “Kofi, that’s called cheating”",
     "impact": "Your sheet is honest, and that matters most. But calling Kofi out in front of Pastor Ruiz embarrasses him and turns your good choice into a scene. He might dig in instead of thinking it over.",
     "next": "Find Kofi later and say it quietly: “I just put what I did. Want to come back with me next week and finish our hours?”",
     "close": "You can be honest without making someone else look bad."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are earning helper hours at the church food pantry for a badge. Today you worked two hours, then left early for a party. Pastor Ruiz hands you the sheet. “Fill in your hours. I trust you.” Kofi whispers, “Put three. Everybody rounds up.”",
     "ask": "The pencil is in your hand. What do you do?",
     "talk": "When is it tempting to say you did a little more than you did? Who do you know that does honest work?",
     "choices": {
      "round": {
       "label": "Write three hours like Kofi says, since you’ll make it up later",
       "impact": "One hour seems tiny, and lots of people round up. But Pastor Ruiz trusts you with the sheet. Once a number bends a little, the next one bends more easily.",
       "next": "Cross out the three and write two. Ask Pastor Ruiz, “When can I come make up an hour?”",
       "close": "Small numbers still tell the truth, or they don’t."
      },
      "two": {
       "label": "Write two hours and tell Kofi, “I left early. I’ll make it up next week”",
       "impact": "Kofi might roll his eyes. But your sheet says what really happened. The Bible says to work with your whole heart, as if you are working for God.",
       "next": "Ask Pastor Ruiz when you can come back for the extra hour.",
       "close": "Honest hours are worth more than extra ones."
      },
      "loud": {
       "label": "Write two hours, then say loudly, “Kofi, that’s cheating”",
       "impact": "Your sheet is honest, and that is good. But saying it loudly in front of Pastor Ruiz embarrasses Kofi. He might just get mad.",
       "next": "Later, tell Kofi quietly, “I just wrote what I did. Want to come back with me next week?”",
       "close": "You can be honest and kind at the same time."
      }
     }
    },
    "early": {
     "title": "The helper chart",
     "place": "Church kitchen · after church",
     "text": "You helped Pastor Ruiz stack two boxes of cans. He says, “Take one sticker for each box.” Kofi whispers, “Take three. He won’t know.”",
     "ask": "The stickers are right there. What do you do?",
     "talk": "When is it hard to tell the real number?",
     "choices": {
      "round": {
       "label": "Take three stickers like Kofi says",
       "impact": "Stickers are fun, and three is more. But you only stacked two boxes. Your chart would not be true.",
       "next": "Put one sticker back. Say, “I did two boxes.”",
       "close": "Take only what is true."
      },
      "two": {
       "label": "Take two stickers and say, “I did two”",
       "impact": "Kofi may make a face. But your chart tells what really happened. God is glad when you work with a true heart.",
       "next": "Ask Pastor Ruiz, “Can I help with one more box?”",
       "close": "Two true stickers are the best kind."
      },
      "loud": {
       "label": "Take two and shout, “Kofi wants to cheat!”",
       "impact": "You took the right number. That is good. But shouting makes Kofi feel bad.",
       "next": "Next time, whisper, “I am taking two.”",
       "close": "Be honest and be kind too."
      }
     }
    },
    "high": {
     "text": "You need forty service hours to graduate, and the food pantry at church is where you earn most of them. Today you worked two hours, then cut out early for a friend’s party. Pastor Ruiz hands you the log. “Fill in your hours. I trust you.” Kofi leans over. “Put three. Nobody counts minutes.”",
     "ask": "The pen is in your hand. What do you do?",
     "talk": "Where do you feel pressure to make your effort look a little bigger on paper? What does honest work mean to you right now?",
     "choices": {
      "round": {
       "label": "Write three hours, figuring you’ve stayed late enough before to cover it",
       "impact": "You probably have given unlogged time, and an hour feels like a rounding error. But the log is your signature on a fact, and Pastor Ruiz signs under it because he trusts you. Bending one number makes the next bend feel normal.",
       "next": "Correct it before you hand it in: two, not three. Then ask Pastor Ruiz, “When could I come make up an hour?”",
       "close": "Small numbers still tell the truth, or they don’t."
      },
      "two": {
       "label": "Write two hours and tell Kofi, “I left early. I’ll pick up an hour next week”",
       "impact": "It costs you an hour and maybe a look from Kofi. But your log now matches what happened, and every hour on it can be trusted. Scripture says to work at everything with your whole heart, as for the Lord, and that reaches all the way to the paperwork.",
       "next": "Ask Pastor Ruiz which shift needs help most, and put it in your calendar before you walk out.",
       "close": "Honest hours are worth more than extra ones."
      },
      "loud": {
       "label": "Write two hours, then say, loud enough for Pastor Ruiz, “Kofi pads his hours”",
       "impact": "Your log is honest, and that is the part that matters most. But exposing Kofi in front of the person who signs his sheet makes your integrity his public problem. People tend to get defensive when they are called out, not thoughtful.",
       "next": "Talk to Kofi on the walk out: “I just log what I did. Want to grab the Thursday shift with me and finish our hours?”",
       "close": "You can be honest without making someone else look bad."
      }
     }
    },
    "adult": {
     "title": "Filling in your own timesheet",
     "place": "Church office · Friday afternoon",
     "text": "You work part-time in the church office and fill out your own timesheet. On Thursday you left two hours early for your daughter’s game. Pastor Ruiz drops off the form. “Just fill in your week. I trust you.” Kofi, who runs the food pantry, glances over. “Put the full twenty. You’ve stayed late plenty for free.”",
     "ask": "The pen is in your hand. What do you do?",
     "talk": "Where does your work rely on your own reporting? What helps you keep it honest when nobody would ever check?",
     "choices": {
      "round": {
       "label": "Write the full twenty, since the unpaid evenings surely balance it out",
       "impact": "The unpaid evenings are real, and the reasoning makes some sense. But the timesheet asks what you worked this week, and Pastor Ruiz signs it on trust. If the extra time matters, it deserves an honest conversation, not a quiet adjustment.",
       "next": "Write eighteen. Then tell Pastor Ruiz, “I’ve been staying late a lot. Can we talk about how to handle that?”",
       "close": "Small numbers still tell the truth, or they don’t."
      },
      "two": {
       "label": "Write eighteen hours and tell Kofi, “I left early Thursday. It should say that”",
       "impact": "It is two hours of pay, and money may be tight. But your timesheet now matches the truth, and the trust behind “I trust you” stays intact. Scripture says to work at everything with your whole heart, as for the Lord, which includes how you report it.",
       "next": "If the unpaid evenings keep happening, raise it with Pastor Ruiz openly so the church can decide how to handle it fairly.",
       "close": "Honest hours are worth more than extra ones."
      },
      "loud": {
       "label": "Write eighteen, then tell Kofi in front of Pastor Ruiz, “That’s how padding starts”",
       "impact": "Your timesheet is honest, and that is what matters most. But a sharp remark in front of the pastor makes Kofi sound like he pads his own hours, which you do not actually know. It puts a coworker on the defensive over friendly advice.",
       "next": "Later, say to Kofi, “Thanks for looking out for me. I just want my sheet to say exactly what happened.”",
       "close": "You can be honest without making someone else look bad."
      }
     }
    }
   }
  },
  {
   "id": "truthful-solo",
   "title": "Is it ready?",
   "place": "Ama’s living room · Friday afternoon",
   "verse": {
    "ref": "Ephesians 4:15",
    "usfm": "EPH.4.15"
   },
   "text": "Ama sings the solo at church on Sunday, and she just ran through it for you. She cracked on the high part twice and rushed the ending. Now she grips her music and asks, “Be honest. Is it ready?” She looks so hopeful that your chest tightens.",
   "ask": "Ama is waiting for your answer. What do you do?",
   "alt": "In a living room, a girl holds a sheet of music and looks at you hopefully while you stand tense.",
   "talk": "When has someone told you a hard truth in a kind way? How do you know when a friend really wants your honest answer?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k7",
      "hopeful",
      "hold",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "perfect",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “It’s perfect! Don’t change a thing”",
     "impact": "You want her to feel good, and she looks so hopeful. But she asked for the truth so she could get ready. If the high part cracks on Sunday, she might wish someone had told her while there was still time to practice.",
     "next": "Call her tonight: “I said it was perfect because I didn’t want to upset you. The high part needs a little work. Want to practice it together?”",
     "close": "Kind words help most when they are true."
    },
    {
     "id": "list",
     "kind": "mixed",
     "act": "honest",
     "label": "Say, “Honestly? You cracked twice on the high part and rushed the whole ending”",
     "impact": "Every word is true, and she did ask. But laid out like a list of mistakes, it can feel more like a grade than like help. She might lose heart right when she needs courage most.",
     "next": "Add what was good, then pick one thing to work on: “Your voice is lovely. The high part is the one to practice.”",
     "close": "Truth lands better when it comes with care."
    },
    {
     "id": "kind",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “The start is beautiful. The high part slipped a little. Want to run it again together?”",
     "impact": "It’s harder than saying “perfect,” and she might feel a small pinch. But you told her the truth and stayed on her side, which is what she asked for. The Bible talks about speaking the truth in love, and this is what that can sound like.",
     "next": "Help her practice the hard part a few times. Then tell her one more true thing she does well.",
     "close": "Honest friends help you get ready."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ama sings a solo at church on Sunday, and she just sang it for you. Her voice cracked on the high part twice, and she rushed the end. She holds her music and asks, “Be honest. Is it ready?” She looks so hopeful.",
     "ask": "Ama is waiting. What do you do?",
     "talk": "When has someone told you a hard truth in a kind way? How did it help?",
     "choices": {
      "perfect": {
       "label": "Say, “It’s perfect! Don’t change a thing”",
       "impact": "You want Ama to feel good. But she asked for the truth so she could get ready. If the high part cracks on Sunday, she may wish you had told her.",
       "next": "Call her tonight: “I said it was perfect, but the high part needs work. Want to practice together?”",
       "close": "Kind words help most when they are true."
      },
      "list": {
       "label": "Say, “You cracked on the high part twice and rushed the end”",
       "impact": "It is true, and she did ask. But a list of mistakes can feel like a bad grade. She might stop feeling brave about Sunday.",
       "next": "Say something good first: “Your voice is lovely. Let’s practice the high part.”",
       "close": "Truth lands better when it comes with care."
      },
      "kind": {
       "label": "Say, “The start is beautiful. The high part slipped. Want to practice it?”",
       "impact": "This is harder than saying “perfect.” But you told the truth and stayed on her side. The Bible talks about speaking the truth in love.",
       "next": "Practice the hard part with her a few times. Then tell her one more thing she does well.",
       "close": "Honest friends help you get ready."
      }
     }
    },
    "early": {
     "title": "Is my song good?",
     "text": "Ama will sing at church on Sunday. She sings her song for you. Some parts are wobbly. She asks, “Is it good? Tell me true.”",
     "ask": "Ama is looking at you. What do you say?",
     "talk": "How can you tell the truth in a kind way?",
     "choices": {
      "perfect": {
       "label": "Say, “It’s perfect!”",
       "impact": "You want Ama to be happy. But she wanted the truth. Now she will not practice the wobbly part.",
       "next": "Tell Ama, “One part is wobbly. Let’s practice it.”",
       "close": "Kind words should be true words."
      },
      "list": {
       "label": "Say, “Some parts were bad”",
       "impact": "That is true. But it sounds mean. Ama feels sad and scared now.",
       "next": "Say a good thing first. “I like your voice!”",
       "close": "Tell the truth in a kind way."
      },
      "kind": {
       "label": "Say, “I like it! One part is wobbly. Let’s practice”",
       "impact": "You tell the truth. You are kind too. Now Ama can get ready.",
       "next": "Sing the wobbly part with Ama two more times.",
       "close": "Good friends tell the truth kindly."
      }
     }
    },
    "high": {
     "title": "Ready for the audition?",
     "text": "Ama auditions for the worship team on Wednesday, and she just played and sang her piece for you in her living room. She went flat on the bridge twice and rushed the last chorus. She sets down the guitar and asks, “Be honest. Is it ready?” She looks so hopeful that your chest tightens.",
     "ask": "Ama is waiting for your answer. What do you do?",
     "talk": "When has someone’s honesty actually helped you, even if it stung? What makes the difference between honest and harsh?",
     "choices": {
      "perfect": {
       "label": "Say, “It’s really good. You’re going to crush it”",
       "impact": "You want to protect her confidence, and four days of nerves seem cruel to add to. But she asked a real question so she could prepare. If the bridge slips in the audition, your reassurance will have cost her the days she needed.",
       "next": "Text her tonight: “I said it was ready because I didn’t want to rattle you. The bridge needs work. Can I help you run it?”",
       "close": "Kind words help most when they are true."
      },
      "list": {
       "label": "Say, “Honestly? Flat on the bridge twice, and you rushed the last chorus”",
       "impact": "It’s accurate, and she did ask. But a clean list of faults can read as a verdict rather than help. She might walk into Wednesday doubting the parts that were actually strong.",
       "next": "Add what works, then narrow it to one fix: “Your tone is great. If we get the bridge solid, you’re there.”",
       "close": "Truth lands better when it comes with care."
      },
      "kind": {
       "label": "Say, “The verses are lovely. The bridge slipped a bit. Want to run it a few times?”",
       "impact": "It costs you the easy answer, and she may deflate for a second. But she gets the truth from someone clearly on her side, with time to use it. Scripture talks about speaking the truth in love, and this is what that looks like between friends.",
       "next": "Run the bridge with her until it settles, then name one specific strength she can lean on in the room.",
       "close": "Honest friends help you get ready."
      }
     }
    },
    "adult": {
     "title": "Read it to me",
     "place": "Ama’s kitchen · Friday afternoon",
     "text": "Ama is sharing her story of coming to faith at church on Sunday, and she just read you her draft over coffee. It runs nearly twice the time she was given and wanders through three side stories before reaching the heart of it. She looks up from the page. “Be honest. Is it ready?” Your chest tightens.",
     "ask": "Ama is waiting for your answer. What do you do?",
     "talk": "Who in your life tells you the truth kindly? Where is it hardest for you to give honest feedback to a friend?",
     "choices": {
      "perfect": {
       "label": "Say, “It’s wonderful. I wouldn’t change a word”",
       "impact": "This story matters deeply to her, and critiquing it feels almost rude. But she asked so she could prepare. If she runs long on Sunday and gets cut off before the best part, she might wish a friend had said something.",
       "next": "Call her tonight: “I said it was perfect because I didn’t want to hurt you. It runs long. Can we find the heart of it together?”",
       "close": "Kind words help most when they are true."
      },
      "list": {
       "label": "Say, “Honestly, it’s far too long, and the side stories lose me”",
       "impact": "It’s true, and she asked. But a story of faith is personal, and a blunt critique can feel like a judgment of the experience itself. She might cut it down to something safe and lose what makes it hers.",
       "next": "Name what moved you first, then make one clear suggestion: “The part about your mom is the center. Could the rest point to that?”",
       "close": "Truth lands better when it comes with care."
      },
      "kind": {
       "label": "Say, “The part about your mom moved me. It runs long, though. Want to trim it together?”",
       "impact": "It is harder than praise, and she may feel a pang. But she hears the truth from someone obviously for her, with time left to use it. Scripture speaks of telling the truth in love, and this is what that can look like over a kitchen table.",
       "next": "Sit with her and mark the lines that serve the center. Then read the shorter version aloud together.",
       "close": "Honest friends help you get ready."
      }
     }
    }
   }
  },
  {
   "id": "truthful-summer",
   "title": "The best summer story",
   "place": "School bus · first week back",
   "verse": {
    "ref": "Galatians 1:10",
    "usfm": "GAL.1.10"
   },
   "text": "On the bus, Diego and Hana are trading summer stories. He went on a cruise, and she hiked in the mountains. Then Hana turns to you. “What did you do?” You mostly stayed home and helped with your baby cousin. A made-up beach trip is already forming in your head.",
   "ask": "Hana is waiting for your story. What do you do?",
   "alt": "On a school bus, a girl turns to you with a curious look while a boy beside her laughs, mid-story.",
   "talk": "When have you felt like your real life wasn’t exciting enough to share? What is one ordinary thing from this year you are thankful for?",
   "scene": {
    "bg": "bus",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "k8",
      "curious",
      "half"
     ],
     [
      "k9",
      "laugh",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "real",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Pretty quiet. I helped with my baby cousin, and she learned to walk. What was your best part?”",
     "impact": "Next to a cruise, a quiet summer can feel like nothing. But your true story has its own good part, and you never have to keep any details straight. The Bible asks whether we live to win people’s approval or God’s, and you don’t have to perform.",
     "next": "Notice one real thing you liked about your summer, so it’s ready the next time someone asks.",
     "close": "Your real life is enough to talk about."
    },
    {
     "id": "beach",
     "kind": "risky",
     "act": "lie",
     "label": "Describe a week at the beach, with big waves and a boat ride",
     "impact": "Everyone else has a big story, so wanting one too makes sense. But now you have to remember the details every time it comes up. And new friends would be getting to know a summer that never happened.",
     "next": "Fix it soon, before it grows: “Actually, I made that up. I mostly stayed home, and honestly it was kind of nice.”",
     "close": "A small true story beats a big pretend one."
    },
    {
     "id": "shrug",
     "kind": "mixed",
     "act": "silent",
     "label": "Shrug, say, “Nothing much,” and look out the window",
     "impact": "Nothing you said was false, and that counts. But you shut the door on your real story, as if it weren’t good enough to share. Hana was trying to include you, and the moment passes.",
     "next": "Turn back and add one true thing: “Actually, my baby cousin learned to walk this summer. I was there for her first steps.”",
     "close": "You don’t have to hide a quiet summer."
    }
   ],
   "levels": {
    "upper": {
     "text": "On the bus, Diego and Hana are telling summer stories. Diego went on a big boat trip. Hana hiked in the mountains. Then Hana asks you, “What did you do?” You mostly stayed home with your baby cousin. A made-up beach trip pops into your head.",
     "ask": "Hana is waiting. What do you do?",
     "talk": "When have you felt like your real life was not exciting enough? What is one good, ordinary thing from this year?",
     "choices": {
      "real": {
       "label": "Say, “Pretty quiet. My baby cousin learned to walk! What was your best part?”",
       "impact": "A quiet summer can feel like nothing next to a boat trip. But your true story has a good part. And you never have to remember made-up details.",
       "next": "Think of one real thing you liked about your summer. Then it’s ready next time.",
       "close": "Your real life is enough to talk about."
      },
      "beach": {
       "label": "Tell them about a week at the beach, with big waves and a boat ride",
       "impact": "Everyone else has a big story, so you want one too. But now you have to remember the made-up parts. Your new friends would know a summer that never happened.",
       "next": "Fix it soon: “Actually, I made that up. I mostly stayed home, and it was kind of nice.”",
       "close": "A small true story beats a big pretend one."
      },
      "shrug": {
       "label": "Shrug, say, “Nothing much,” and look out the window",
       "impact": "Nothing you said was false, and that counts. But you hid your real story. Hana was trying to include you.",
       "next": "Turn back and say, “Actually, my baby cousin learned to walk. I saw her first steps.”",
       "close": "You don’t have to hide a quiet summer."
      }
     }
    },
    "early": {
     "title": "What did you do?",
     "text": "On the bus, Diego says, “I went on a big boat!” Hana says, “I saw a mountain!” Then Hana asks you. You stayed home with your baby cousin.",
     "ask": "Hana is looking at you. What do you say?",
     "talk": "What is something fun you did at home?",
     "choices": {
      "real": {
       "label": "Say, “I stayed home. My baby cousin learned to walk!”",
       "impact": "Your story is true. It has a happy part too. Hana smiles and asks more.",
       "next": "Ask Hana, “What did you see on the mountain?”",
       "close": "Your true story is a good story."
      },
      "beach": {
       "label": "Say, “I went to the beach and saw a whale!”",
       "impact": "You want a big story too. But it is not true. Now you have to keep pretending.",
       "next": "Say, “I made that up. I stayed home.”",
       "close": "A true story is better."
      },
      "shrug": {
       "label": "Say, “Nothing,” and look out the window",
       "impact": "That is not a fib. But Hana wanted to hear about you. Now she stops asking.",
       "next": "Turn back. Tell Hana about your baby cousin.",
       "close": "You can share your real day."
      }
     }
    },
    "high": {
     "place": "Team bus · first away game",
     "text": "On the bus to the first away game, Diego and Hana are trading summer stories: an internship in the city, two weeks backpacking out west. Then Hana turns to you. “What about you?” You worked the car wash and watched your baby cousin. A beach house version is already taking shape.",
     "ask": "Hana is waiting for your story. What do you do?",
     "talk": "Where do you feel the pull to curate your life for other people? What does it feel like when someone knows the real version and likes you anyway?",
     "choices": {
      "real": {
       "label": "Say, “I worked the car wash and watched my baby cousin. She started walking. How was yours?”",
       "impact": "It sounds modest next to an internship, and you can feel the comparison. But it is yours, it has a real good moment in it, and it needs no maintenance. Scripture asks whether we are living to win people’s approval or God’s, and that question frees you from the performance.",
       "next": "Ask a real follow-up about their summers. Then notice how much of the conversation was about connection, not ranking.",
       "close": "Your real life is enough to talk about."
      },
      "beach": {
       "label": "Describe a week at a friend’s beach house and a drive up the coast",
       "impact": "Everyone else seems to have a highlight reel, so wanting one makes sense. But stories get retold, details get asked about, and the version of you these people get to know would be partly fictional. Keeping it up quietly costs more each time.",
       "next": "Walk it back early, lightly: “Okay, honestly? I made that up. I worked the car wash. It was a very soapy summer.”",
       "close": "A small true story beats a big pretend one."
      },
      "shrug": {
       "label": "Say, “Just worked, nothing interesting,” and put your earbuds in",
       "impact": "You didn’t say anything false, and that matters. But you decided for everyone that your real summer wasn’t worth hearing. Hana was offering a way in, and the earbuds close it.",
       "next": "Take one earbud out and add something true: “Actually, my baby cousin took her first steps while I was watching her. That was the best part.”",
       "close": "You don’t have to hide a quiet summer."
      }
     }
    },
    "adult": {
     "title": "Vacation stories",
     "place": "Shuttle bus · company retreat",
     "text": "On the shuttle to the company retreat, Diego and Hana from your team are trading vacation stories: a cruise, a week in the mountains. Then Hana turns to you. “Where did you go?” Money was tight, so you stayed home and helped with your sister’s new baby. A trip you almost took is already turning into one you did.",
     "ask": "Hana is waiting for your story. What do you do?",
     "talk": "Where do you feel the pressure to make your life sound bigger than it is? Who knows your ordinary life and likes you in it?",
     "choices": {
      "real": {
       "label": "Say, “We stayed home this year and spent time with my sister’s new baby. How were the mountains?”",
       "impact": "Next to a cruise it can feel thin, and money is not something you want to explain. You don’t have to. A simple true answer needs no upkeep, and Scripture asks whether we live for people’s approval or God’s. That question can take a lot of weight off.",
       "next": "Stay curious about their trips, and notice how little anyone needed you to have a bigger story.",
       "close": "Your real life is enough to talk about."
      },
      "beach": {
       "label": "Talk about the coast trip you priced out as if you had actually gone",
       "impact": "You know the details, so it would be easy, and nobody would check. But coworkers remember, follow-up questions come, and the version of you they know would be partly invented. A small cover tends to need more covering later.",
       "next": "Correct it soon and lightly: “Actually, I only priced that trip. We stayed home. The new baby was the real highlight.”",
       "close": "A small true story beats a big pretend one."
      },
      "shrug": {
       "label": "Say, “Nowhere, really,” and steer the talk back to work",
       "impact": "It is true, and you are allowed to keep money private. But you closed off the one good part of your summer too, and Hana was trying to connect. Coworkers tend to stay coworkers when every door stays shut.",
       "next": "Circle back with one real detail: “I did get a lot of time with my sister’s baby. That was the best part of the summer.”",
       "close": "You don’t have to hide a quiet summer."
      }
     }
    }
   }
  },
  {
   "id": "truthful-linecall",
   "title": "On the line",
   "place": "Park tennis courts · Saturday afternoon",
   "verse": {
    "ref": "Proverbs 11:1",
    "usfm": "PRO.11.1"
   },
   "text": "You and Malik are one point from the end of a close game. His shot lands right on your back line. You saw it clearly. There is no referee, and Malik is squinting from the far side of the net. “In or out?” he calls. Your heart is pounding.",
   "ask": "It’s your call. What do you do?",
   "alt": "Outside by a wall at the park, a boy with glasses points across the court with a curious look while you hold a ball.",
   "talk": "When is it hardest to be fair if nobody else saw what happened? Where have you seen someone choose fair over winning?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "hold",
     "ball"
    ],
    "them": [
     [
      "k11",
      "curious",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "out",
     "kind": "risky",
     "act": "grab",
     "label": "Call, “Out!” and grab the ball for your serve",
     "impact": "You really want this win, and Malik couldn’t see it anyway. But a game without a referee only works when each player calls their own side honestly. A win you called yourself into might feel strange to hold, and Malik trusts your calls.",
     "next": "Call it back before the next serve: “Wait. That was in. Your point.” It is still easy to fix right now.",
     "close": "A fair game is worth more than a win."
    },
    {
     "id": "in",
     "kind": "strong",
     "act": "calm",
     "label": "Call, “It was in. Good shot,” even though it ends the game",
     "impact": "Losing on your own call really stings. But Malik knows now that your calls are honest, so every game you play together will be fairer. The Bible says God loves honest measuring, and that reaches all the way to a line on a court.",
     "next": "Shake hands, then ask, “Rematch next Saturday?” Let yourself be a little disappointed on the walk home.",
     "close": "Honest calls make every win real."
    },
    {
     "id": "stomp",
     "kind": "mixed",
     "act": "walk",
     "label": "Mutter, “In,” then stomp off to get your water without a word",
     "impact": "You made the honest call, and that took a lot. But stomping off makes Malik’s win feel like something he did to you. He might not want to play next week, and your good call gets lost.",
     "next": "Walk back over and say, “Sorry. That was a great shot. I was just mad I lost.”",
     "close": "Honest and a good sport can go together."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Malik are one point from the end of a close tennis game. His shot lands right on your back line. You saw it clearly. There is no referee. Malik squints from across the net. “In or out?” he calls. Your heart pounds.",
     "ask": "It’s your call. What do you do?",
     "talk": "When is it hard to be fair if nobody else saw? When have you seen someone pick fair over winning?",
     "choices": {
      "out": {
       "label": "Call, “Out!” and grab the ball to serve",
       "impact": "You really want to win, and Malik couldn’t see it. But the game only works when each player calls their side honestly. Malik trusts your calls.",
       "next": "Call it back before you serve: “Wait. That was in. Your point.”",
       "close": "A fair game is worth more than a win."
      },
      "in": {
       "label": "Call, “It was in. Good shot,” even though you lose",
       "impact": "Losing on your own call stings. But now Malik knows your calls are honest. The Bible says God loves honest measuring, even on a tennis court.",
       "next": "Shake hands and ask, “Rematch next Saturday?”",
       "close": "Honest calls make every win real."
      },
      "stomp": {
       "label": "Mutter, “In,” then stomp off without a word",
       "impact": "You made the honest call, and that was hard. But stomping off makes Malik feel bad about winning. He might not want to play again.",
       "next": "Go back and say, “Sorry. That was a great shot. I was just mad.”",
       "close": "Honest and a good sport can go together."
      }
     }
    },
    "early": {
     "title": "In or out?",
     "text": "You and Malik play ball at the park. His ball lands on the line. Only you saw it. If it is in, Malik wins. He calls, “In or out?”",
     "ask": "What do you say?",
     "talk": "When is it hard to be fair?",
     "choices": {
      "out": {
       "label": "Yell, “Out!” and grab the ball",
       "impact": "You want to win. But the ball was in. Now the game is not fair.",
       "next": "Say, “Wait. It was in. You win.”",
       "close": "Fair is better than winning."
      },
      "in": {
       "label": "Say, “It was in. Good one!”",
       "impact": "It is hard to lose. But you told the truth. Malik knows you play fair.",
       "next": "Say, “Want to play again?”",
       "close": "Telling the truth is fair play."
      },
      "stomp": {
       "label": "Say, “In,” then stomp away",
       "impact": "You told the truth. That is good. But stomping makes Malik sad.",
       "next": "Go back. Say, “Good shot. Sorry I stomped.”",
       "close": "Be honest and be a good sport."
      }
     }
    },
    "high": {
     "title": "Your call on the baseline",
     "place": "School courts · challenge match",
     "text": "It’s a challenge match for the last varsity spot, you against Malik, and he has match point. His shot lands on your baseline. You saw it clearly. There is no line judge, players call their own side, and Malik is squinting from the far end. “In or out?” he calls. Your heart is pounding.",
     "ask": "It’s your call. What do you do?",
     "talk": "When have you been tempted to bend a call no one else could check? What does fairness cost you, and what does it build?",
     "choices": {
      "out": {
       "label": "Call it out and move quickly to the next serve",
       "impact": "A varsity spot is a lot to lose on one bounce, and Malik couldn’t see it. But self-called matches rest entirely on each player’s honesty. A spot won on a call you know was wrong would follow you onto the team, and Malik would be the one sitting out.",
       "next": "Correct it before the serve: “Hold on. That was in. Your match.” It is still simple to fix in this moment.",
       "close": "A fair game is worth more than a win."
      },
      "in": {
       "label": "Call, “It was in. Good shot,” even though it costs you the spot",
       "impact": "This one hurts, and it might cost you the season you wanted. But your word on the court is now something players and coaches trust completely. Proverbs says God delights in honest measures, and a line call is one of the purest tests of that.",
       "next": "Shake hands, congratulate him properly, and ask the coach what to work on so you are ready for the next challenge.",
       "close": "Honest calls make every win real."
      },
      "stomp": {
       "label": "Say, “In,” flatly, and walk off the court without shaking hands",
       "impact": "You made the honest call under real pressure, and that matters. But leaving without a handshake turns his win into something he did to you. Teammates notice how people lose, and it colors the good call you just made.",
       "next": "Go back before he leaves: “Sorry. That was a great shot, and you earned it. I was just crushed.”",
       "close": "Honest and a good sport can go together."
      }
     }
    },
    "adult": {
     "title": "Your call at the line",
     "place": "Park courts · Saturday league",
     "text": "It’s the last game of the rec league final, you against your coworker Malik, and he has match point. His shot lands right on your baseline. You saw it clearly. There are no line judges, players call their own side, and Malik is squinting from the far end. “In or out?” he calls. Your heart is pounding.",
     "ask": "It’s your call. What do you do?",
     "talk": "Where in your life do you call your own lines, with no one checking? What has playing fair cost you, and what has it built?",
     "choices": {
      "out": {
       "label": "Call it out and reach for the ball before you can think about it",
       "impact": "You have worked hard all season, and Malik couldn’t see it. But a self-called game only holds together if each player is honest about their own side. You would carry a trophy you know is not quite yours, and see Malik at work on Monday.",
       "next": "Call it back before the serve: “Wait. That was in. It’s yours.” It is still simple to fix in this moment.",
       "close": "A fair game is worth more than a win."
      },
      "in": {
       "label": "Call, “It was in. Good shot,” even though it hands him the title",
       "impact": "It stings to lose a final on your own call. But your word on the court, and at work on Monday, is now something Malik knows he can rely on. Proverbs says God delights in honest measures, and calling your own lines is a very plain test of that.",
       "next": "Shake hands, congratulate him warmly, and suggest a rematch next season.",
       "close": "Honest calls make every win real."
      },
      "stomp": {
       "label": "Say, “In,” then walk off to pack your bag without shaking hands",
       "impact": "You made the honest call under pressure, and that matters. But skipping the handshake makes his win feel like a slight against you, and it may linger at work on Monday. The good call gets buried under the bad exit.",
       "next": "Walk back over: “Sorry. That was a great shot, and you earned it. I just took the loss hard.”",
       "close": "Honest and a good sport can go together."
      }
     }
    }
   }
  }
 ]
});
