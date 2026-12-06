/* ChoiceLabs — Doubt and big questions (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js doubt */
CRData.pack({
 "topic": "doubt",
 "scenarios": [
  {
   "id": "doubt-whomade",
   "title": "Who made God?",
   "place": "Church classroom · question time",
   "verse": {
    "ref": "Luke 2:46–47",
    "usfm": "LUK.2.46-47"
   },
   "text": "Mrs. Lindqvist finishes the lesson on creation and asks, “Any questions?” You have one that has bugged you all week: if God made everything, who made God? Your hand is halfway up. Next to you, Mateo is already zipping his bag, and your heart thumps.",
   "ask": "Mrs. Lindqvist looks around the room. What do you do?",
   "alt": "In a church classroom, your leader smiles with one hand out while a boy beside you looks curious and you hold your hand half raised.",
   "talk": "What is a question about God you have never said out loud? Who is a safe person you could ask?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "nervous",
     "raise"
    ],
    "them": [
     [
      "leader",
      "smile",
      "half"
     ],
     [
      "k2",
      "curious",
      "down"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "swallow",
     "kind": "risky",
     "act": "silent",
     "label": "Put your hand down and decide the question was probably silly",
     "impact": "Nobody wants to be the kid who asks the strange thing, so pulling your hand down makes sense. But the question doesn’t leave. It stays with you, and now it has a second worry attached: that wondering is not allowed here.",
     "next": "Catch Mrs. Lindqvist after class and say, “I had a question I was too nervous to ask.” Or write it down so it doesn’t get lost.",
     "close": "A question you hide stays put. A question you ask can go somewhere."
    },
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "label": "Raise your hand and ask, “If God made everything, who made God?”",
     "impact": "Asking out loud takes nerve. People have wondered about this for thousands of years, so you are in good company. Mrs. Lindqvist may not have a neat answer, but now the question is in the open, where others can wonder with you.",
     "next": "If the answer leaves you with more questions, say so: “Can I keep thinking about this and ask again?” Keep a list of your big questions.",
     "close": "At twelve, Jesus sat among the teachers asking questions."
    },
    {
     "id": "later",
     "kind": "mixed",
     "act": "ask",
     "to": 1,
     "label": "Whisper the question to Mateo on the way out",
     "impact": "You got the question out, which is better than burying it, and Mateo may wonder the same thing. But he is guessing just like you. Two people shrugging in a hallway can leave the question feeling bigger and lonelier than it is.",
     "next": "Take it one step further together: “Let’s both ask Mrs. Lindqvist next week.” A question is easier to raise with a friend beside you.",
     "close": "Sharing a question is a good start. Bringing it to someone who can help is next."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mrs. Lindqvist finishes the lesson about how God made the world. She asks, “Any questions?” You have one. If God made everything, who made God? Your hand is halfway up. Mateo is already packing his bag, and your heart thumps.",
     "ask": "Mrs. Lindqvist looks around the room. What do you do?",
     "talk": "What is a question about God you have never asked out loud? Who could you ask?",
     "choices": {
      "swallow": {
       "label": "Put your hand down and decide the question was silly",
       "impact": "Nobody wants to ask the strange question, so this makes sense. But the question does not go away. Now you may also worry that wondering is not allowed.",
       "next": "After class, tell Mrs. Lindqvist, “I had a question I was too nervous to ask.” Or write it down so you keep it.",
       "close": "A hidden question stays put. An asked question can go somewhere."
      },
      "ask": {
       "label": "Raise your hand and ask, “If God made everything, who made God?”",
       "impact": "Asking out loud takes courage. People have wondered about this for a very long time. Mrs. Lindqvist may not have a neat answer, but now others can wonder with you.",
       "next": "If you still have questions after, say, “Can I think about it and ask again?” Keep a list of your big questions.",
       "close": "When Jesus was twelve, he asked the teachers questions too."
      },
      "later": {
       "label": "Whisper the question to Mateo on the way out",
       "impact": "You got the question out, and that is good. Mateo may wonder the same thing. But he is guessing just like you, so the question may feel even bigger.",
       "next": "Say to Mateo, “Let’s both ask Mrs. Lindqvist next week.” Asking is easier with a friend beside you.",
       "close": "Telling a friend is a good start. Asking someone who can help is next."
      }
     }
    },
    "early": {
     "text": "Mrs. Lindqvist tells how God made the world. She asks, “Any questions?” You have one. Who made God? Your hand is half up. Your heart goes thump.",
     "ask": "Your teacher looks around. What do you do?",
     "talk": "What do you wonder about God? Who can you ask?",
     "choices": {
      "swallow": {
       "label": "Put your hand down and say nothing",
       "impact": "Asking can feel scary. But your question does not go away. It stays stuck inside you.",
       "next": "After class, tell your teacher, “I have a question.”",
       "close": "Your questions are good to ask."
      },
      "ask": {
       "label": "Raise your hand and ask, “Who made God?”",
       "impact": "That is a brave thing to ask. Lots of people wonder this. Now your teacher can wonder with you.",
       "next": "If you still wonder, ask again. You can ask a grown-up at home too.",
       "close": "You can ask God anything."
      },
      "later": {
       "label": "Whisper your question to Mateo",
       "impact": "You said it out loud. That is good. But Mateo does not know either.",
       "next": "Tell Mateo, “Let’s ask the teacher together.”",
       "close": "Asking is easier with a friend."
      }
     }
    },
    "high": {
     "place": "Youth room · open questions",
     "text": "Mrs. Lindqvist wraps up the youth group series on creation and says, “Okay, questions. Anything at all.” One has nagged at you all week: if everything needs a cause, what about God? Your hand is halfway up. Beside you, Mateo is already checking the time, and your pulse picks up.",
     "ask": "Mrs. Lindqvist scans the room. What do you do?",
     "talk": "What question about God have you never said out loud, and what has kept you from asking? Who feels safe enough to hear it?",
     "choices": {
      "swallow": {
       "label": "Lower your hand and tell yourself the question was probably naive",
       "impact": "Nobody wants to be the one who derails the room with something odd, so lowering your hand makes sense. But the question doesn’t go anywhere. It just picks up a second worry: that real questions aren’t welcome here, and that everyone else has this figured out.",
       "next": "Catch Mrs. Lindqvist afterward and say, “I had a question I didn’t have the nerve to ask.” Or write it down tonight so it doesn’t fade into a vague unease.",
       "close": "A buried question keeps working on you. An asked one can go somewhere."
      },
      "ask": {
       "label": "Raise your hand and ask, “If everything has a cause, where did God come from?”",
       "impact": "Asking in front of people takes nerve, and this is a question serious thinkers have turned over for centuries. Mrs. Lindqvist may not have a tidy answer. But the question is now in the open, and you may find that half the room was wondering too.",
       "next": "If the answer only opens more questions, say so: “Can I keep thinking and come back to this?” Keep a running list of the big ones.",
       "close": "At twelve, Jesus sat among the teachers asking questions."
      },
      "later": {
       "label": "Mutter the question to Mateo on the way out to the parking lot",
       "impact": "You got it out of your head, which beats burying it, and Mateo may have wondered the same thing. But he is guessing as much as you are. Two people shrugging in a parking lot can leave a question feeling bigger and lonelier than it really is.",
       "next": "Take it one step further together: “Let’s both ask her next week.” A hard question is easier to raise with someone beside you.",
       "close": "Sharing a question is a start. Bringing it to someone who can help is next."
      }
     }
    },
    "adult": {
     "place": "Adult Bible class · question time",
     "text": "Mrs. Lindqvist closes the adult class on Genesis and says, “Any questions before coffee?” You have one you have carried since you were ten: if God made everything, where did God come from? It feels childish to ask at your age. Your hand is halfway up. Beside you, Mateo is already reaching for his coat, and your heart thumps.",
     "ask": "Mrs. Lindqvist looks around the room. What do you do?",
     "talk": "What question about God have you carried for years without asking? What would it take for you to say it to someone?",
     "choices": {
      "swallow": {
       "label": "Lower your hand and tell yourself you should know this by now",
       "impact": "Nobody wants to ask a child’s question in a room of adults, so lowering your hand makes sense. But a question you have carried for decades does not leave because you were embarrassed. It also teaches you, one more time, that church is only for people with answers.",
       "next": "Catch Mrs. Lindqvist over coffee and say, “I had a question I was too embarrassed to ask.” Or write it down tonight and decide who should hear it.",
       "close": "A question does not expire because you have grown up."
      },
      "ask": {
       "label": "Raise your hand and ask, “If God made everything, where did God come from?”",
       "impact": "Asking a plain question in front of other adults takes humility. People have wrestled with this one for centuries, so you are in good company. Mrs. Lindqvist may not have a tidy answer, but the question is in the open, and others in the room may be relieved you asked.",
       "next": "If the answer opens more questions, say so: “Can I keep thinking about this and bring it back?” Keep a list of the questions you still carry.",
       "close": "At twelve, Jesus sat among the teachers asking questions."
      },
      "later": {
       "label": "Mention the question to Mateo quietly while you both get your coats",
       "impact": "You said it out loud at last, and Mateo may have wondered the same thing. But he is guessing as much as you are. Two friends shrugging by the coat rack can leave an old question feeling just as stuck as it was before.",
       "next": "Take it one step further together: “Let’s both ask her next week.” Or invite Mateo to read up on it with you and compare notes.",
       "close": "Sharing a question is a start. Bringing it to someone who can help is next."
      }
     }
    }
   }
  },
  {
   "id": "doubt-fish",
   "title": "Three days in a fish",
   "place": "Kitchen table · Bible reading night",
   "verse": {
    "ref": "Acts 8:30–31",
    "usfm": "ACT.8.30-31"
   },
   "text": "Tonight’s chapter in your church’s Bible reading challenge is Jonah. A man lives three days inside a huge fish. You read it twice. “Did that really happen?” Your stomach tightens, as if you broke a rule. Mom looks up from the sink. “How’s the reading going?”",
   "ask": "Mom is waiting with a dish towel. What do you do?",
   "alt": "In a kitchen, your mom looks over with a caring face and one hand out while you sit at a table holding a book and looking confused.",
   "talk": "Is there a part of the Bible that confuses you or is hard to believe? What is it like to say that out loud?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "confused",
     "hold",
     "book"
    ],
    "them": [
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
     "id": "weird",
     "kind": "mixed",
     "act": "joke",
     "label": "Say, “It was a weird one,” and laugh it off before Mom can ask more",
     "impact": "You let a little of the truth out, and that counts. But the joke closes the door right after you opened it. Mom hears “funny story,” not “I’m not sure what to do with this,” so you are still alone with the real question.",
     "next": "Add the serious part: “I’m joking, but I really do wonder if it happened like that. What do you think?”",
     "close": "Half a question usually gets half a conversation."
    },
    {
     "id": "good",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Good,” check off the chapter and push the question down",
     "impact": "It feels safer to look like the kid who just believes. But the question is still there, and hiding it can make reading the Bible feel like a test you might fail. Mom also never gets the chance to tell you what she has wondered about.",
     "next": "Go back and say, “Actually, I got stuck on something in Jonah. Can I ask you about it?” A late question is still welcome.",
     "close": "Wondering about the Bible is one way of taking it seriously."
    },
    {
     "id": "stuck",
     "kind": "strong",
     "act": "honest",
     "label": "Tell Mom, “I got stuck. Did Jonah really live inside a fish? How do we know?”",
     "impact": "Saying it out loud turns a secret worry into a conversation. Mom may not have a full answer, and Christians have talked about stories like this for a long time. But now you get to read the hard parts with someone, not around them.",
     "next": "Write your question in a notebook. Ask Mom who else you could ask, like your pastor, and keep reading.",
     "close": "You can love the Bible and still have questions about it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your church is doing a Bible reading challenge. Tonight you read about Jonah, who lived three days inside a huge fish. You think, “Did that really happen?” Your stomach feels tight, like you broke a rule. Mom asks, “How is the reading going?”",
     "ask": "Mom is waiting. What do you do?",
     "talk": "Is there a part of the Bible that confuses you? What is it like to say so out loud?",
     "choices": {
      "weird": {
       "label": "Say, “It was a weird one,” and laugh before Mom asks more",
       "impact": "You let a little of the truth out, and that counts. But the joke closes the door again. Mom hears a funny story, not a real question.",
       "next": "Add the serious part: “I really do wonder if it happened like that. What do you think?”",
       "close": "Half a question gets half a talk."
      },
      "good": {
       "label": "Say, “Good,” check off the chapter and hide the question",
       "impact": "It feels safer to look like you just believe. But the question is still there. Hiding it can make Bible reading feel like a test.",
       "next": "Go back and say, “I got stuck on something in Jonah. Can I ask you about it?”",
       "close": "Wondering about the Bible means you are really reading it."
      },
      "stuck": {
       "label": "Tell Mom, “I got stuck. Did Jonah really live inside a fish?”",
       "impact": "Saying it out loud turns a secret worry into a talk. Mom may not know everything about it. But now you can read the hard parts with someone.",
       "next": "Write your question in a notebook. Ask Mom who else you could ask, like your pastor. Then keep reading.",
       "close": "You can love the Bible and still have questions."
      }
     }
    },
    "early": {
     "place": "Kitchen table · story time",
     "text": "You look at your Bible storybook. Jonah is inside a big fish for three days. You think, “Is that real?” Your tummy feels funny. Mom asks, “Do you like the story?”",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What Bible story makes you wonder? Who can you ask about it?",
     "choices": {
      "weird": {
       "label": "Say, “That fish is silly,” and laugh",
       "impact": "You said a little bit. That is a start. But Mom thinks you are just joking.",
       "next": "Tell Mom the real part: “Is the fish story real?”",
       "close": "You can say your whole question."
      },
      "good": {
       "label": "Say, “Yes,” and hide your question",
       "impact": "You want to look sure. But your question is still inside. Mom cannot help with it.",
       "next": "Go back and say, “Mom, I have a question about Jonah.”",
       "close": "It is okay to wonder."
      },
      "stuck": {
       "label": "Ask Mom, “Did Jonah really live in a fish?”",
       "impact": "Now your question is out. Mom can think about it with you. You are not alone with it.",
       "next": "Ask Mom more questions. You can ask your pastor too.",
       "close": "You can ask about any Bible story."
      }
     }
    },
    "high": {
     "title": "The chapter that bothered you",
     "place": "Kitchen · reading plan, week six",
     "text": "Your youth group is reading through the Old Testament, and tonight’s chapters include a story so harsh that it doesn’t sound like the God you hear about on Sundays. You read it twice. Your stomach tightens, as if even noticing is disloyal. Mom looks up from the sink and asks, “How’s the reading plan going?”",
     "ask": "Mom is waiting with a dish towel. What do you do?",
     "talk": "Which part of the Bible troubles or confuses you most? What happens in you when you think about saying that out loud?",
     "choices": {
      "weird": {
       "label": "Say, “The Old Testament is wild,” and laugh it off before she asks more",
       "impact": "You let a little of the truth out, and that counts for something. But the joke shuts the door right after opening it. Mom hears “entertaining,” not “I don’t know what to do with this,” so you are still alone with the real question.",
       "next": "Add the serious half: “I’m joking, but that story honestly bothered me. How do you read parts like that?”",
       "close": "Half a question usually gets half a conversation."
      },
      "good": {
       "label": "Say, “Good,” mark the day complete and push the question down",
       "impact": "It feels safer to be the one who simply believes, especially at home. But the question stays, and hiding it can turn the reading plan into a test you are quietly failing. Mom also never gets the chance to tell you which passages have troubled her.",
       "next": "Go back and say, “Actually, tonight’s chapters bothered me. Can I show you?” A question that arrives late is still welcome.",
       "close": "Being troubled by a passage is one way of taking it seriously."
      },
      "stuck": {
       "label": "Tell Mom, “Tonight’s reading bothered me. It doesn’t sound like God. Can we talk?”",
       "impact": "Saying it out loud turns a private worry into a conversation. Mom may not have a full answer, and believers have wrestled with passages like this for a very long time. But now you get to read the hard parts with someone, not around them.",
       "next": "Write the question in the margin. Ask Mom who else might help, like your pastor or a youth leader, and keep reading in the meantime.",
       "close": "Even in the Bible, a reader needed someone to explain a hard page."
      }
     }
    },
    "adult": {
     "title": "The chapter that troubled you",
     "place": "Mom’s kitchen · Sunday afternoon",
     "text": "Your small group is reading through the Old Testament, and this week’s chapters include a story so harsh that it does not sound like the God you have trusted for years. You read it again at Mom’s table after Sunday lunch. Your stomach tightens, as if noticing is disloyal. Mom looks up from the sink and asks, “How is that reading plan going?”",
     "ask": "Mom is waiting with a dish towel. What do you do?",
     "talk": "Which part of the Bible troubles you most? Who have you told, and what happened when you did?",
     "choices": {
      "weird": {
       "label": "Say, “The Old Testament is something else,” and laugh before she asks more",
       "impact": "You let a little of the truth out, and that counts for something. But the joke shuts the door right after opening it. Mom hears “interesting week,” not “I don’t know what to do with this,” so you are still alone with the real question.",
       "next": "Add the serious half: “I’m joking, but that story honestly troubled me. How have you read parts like that?”",
       "close": "Half a question usually gets half a conversation."
      },
      "good": {
       "label": "Say, “Good,” close the Bible and push the question down again",
       "impact": "After years in church, it can feel as though you should be past questions like this. But the question stays, and hiding it can turn reading into a duty you get through. Mom also never gets the chance to tell you which passages have troubled her over the years.",
       "next": "Go back and say, “Actually, this week’s chapters bothered me. Can I show you?” A question that arrives late is still welcome.",
       "close": "Being troubled by a passage is one way of taking it seriously."
      },
      "stuck": {
       "label": "Tell Mom, “This week’s reading troubled me. It doesn’t sound like God. Can we talk?”",
       "impact": "Saying it out loud turns a private worry into a conversation. Mom may not have a full answer, and believers have wrestled with passages like this for centuries. But you get to read the hard parts with someone who has walked with God longer than you have.",
       "next": "Write the question in the margin and bring it to your small group or your pastor. Keep reading in the meantime.",
       "close": "Even in the Bible, a reader needed someone to explain a hard page."
      }
     }
    }
   }
  },
  {
   "id": "doubt-flood",
   "title": "The flood on the news",
   "place": "Grandma’s kitchen · evening news",
   "verse": {
    "ref": "Psalm 10:1",
    "usfm": "PSA.10.1"
   },
   "text": "You are helping Grandma make dinner when the news shows a town where a flood has filled the streets. Families stand outside with what they could carry. Grandma says softly, “Lord, have mercy.” A hot, hard question rises in your chest: why would God let that happen?",
   "ask": "Grandma turns back to the stove. What do you do?",
   "alt": "In a kitchen, your grandma stands with her hands together and a sad face while you hug your arms, with a table in front.",
   "talk": "When have you wondered why God lets hard things happen? Who could hear that question without getting upset?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "worried",
     "hug"
    ],
    "them": [
     [
      "grandma",
      "sad",
      "together"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "why",
     "kind": "strong",
     "act": "tell",
     "label": "Ask Grandma, “Why does God let things like that happen? I don’t get it”",
     "impact": "This may be the hardest question there is, and people who love God have asked it for thousands of years. Grandma probably can’t explain the flood. But asking lets her share how she lives with that question, and neither of you carries it alone.",
     "next": "Ask Grandma if you can pray for those families together, and if there is one small way to help. Keep asking the question whenever it comes back.",
     "close": "Some questions don’t get answered. They get shared."
    },
    {
     "id": "pray",
     "kind": "mixed",
     "act": "pray",
     "label": "Pray silently for the families and keep the question to yourself",
     "impact": "Praying for people who are hurting is a real and good thing to do. But the question is still burning, and now it is hidden behind the prayer. Praying for them and asking God “Why?” can both happen. You don’t have to pick the polite one.",
     "next": "Tell God the rest too: “I don’t understand why you let this happen.” Then say the same thing to Grandma.",
     "close": "God can take your honest “Why?” along with your prayer."
    },
    {
     "id": "off",
     "kind": "risky",
     "act": "ignore",
     "label": "Change the channel and try not to think about it",
     "impact": "Looking away from something that sad is a normal way to protect yourself. But the question doesn’t switch off with the screen. Left alone, it can quietly turn into an answer you never chose, like “God must not care,” with nobody to talk it over.",
     "next": "Later tonight, tell Grandma, “That flood is still on my mind. Can I ask you something hard?” It isn’t too late to bring it up.",
     "close": "Hard questions get a little lighter when someone hears them."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are helping Grandma make dinner. The news shows a town where a flood has filled the streets. Families stand outside with what they could carry. Grandma says, “Lord, have mercy.” A hard question rises in you. Why would God let that happen?",
     "ask": "Grandma turns back to the stove. What do you do?",
     "talk": "When have you wondered why God lets sad things happen? Who could you ask about it?",
     "choices": {
      "why": {
       "label": "Ask Grandma, “Why does God let things like that happen?”",
       "impact": "This is one of the hardest questions there is. People who love God have asked it for a very long time. Grandma may not know why, but now you do not carry it alone.",
       "next": "Ask Grandma if you can pray for those families together. Ask if there is one small way to help.",
       "close": "Some questions do not get answered. They get shared."
      },
      "pray": {
       "label": "Pray quietly for the families and keep your question inside",
       "impact": "Praying for hurting people is a good thing to do. But your question is still there, hidden behind the prayer. You can pray for them and ask God “Why?” too.",
       "next": "Tell God the rest: “I don’t understand why this happened.” Then tell Grandma the same thing.",
       "close": "God can hear your “Why?” and your prayer."
      },
      "off": {
       "label": "Change the channel and try not to think about it",
       "impact": "Looking away from something so sad is normal. But the question does not turn off with the TV. Left alone, it can turn into a sad guess, like “God must not care.”",
       "next": "Later, tell Grandma, “That flood is still on my mind. Can I ask you something hard?”",
       "close": "Hard questions get lighter when someone hears them."
      }
     }
    },
    "early": {
     "text": "You help Grandma cook. The TV shows a town with water in the streets. People had to leave their homes. Grandma says, “Lord, help them.” You wonder why God let it happen.",
     "ask": "Grandma stirs the soup. What do you do?",
     "talk": "What sad thing makes you wonder about God? Who can you ask?",
     "choices": {
      "why": {
       "label": "Ask Grandma, “Why did God let that happen?”",
       "impact": "That is a big, hard question. Grandma may not know why. But now you wonder together.",
       "next": "Ask Grandma to pray with you for those families.",
       "close": "You can ask God hard things."
      },
      "pray": {
       "label": "Pray for the people and hide your question",
       "impact": "Praying for them is kind. But your question is still inside. You can pray and ask too.",
       "next": "Tell God, “I don’t know why this happened.” Tell Grandma too.",
       "close": "God hears prayers and questions."
      },
      "off": {
       "label": "Ask for a new show and try to forget",
       "impact": "Sad news is hard to see. But your question stays with you. It feels big when you are alone.",
       "next": "Tell Grandma, “I am still thinking about the flood.”",
       "close": "Tell someone when a question feels big."
      }
     }
    },
    "high": {
     "text": "You are at Grandma’s, chopping onions for dinner, when the news cuts to a town two states away. Floodwater fills the streets, and families stand on an overpass holding what they could carry. Grandma murmurs, “Lord, have mercy.” Something hot and hard rises in your chest: if God is good and powerful, why that?",
     "ask": "Grandma turns back to the stove. What do you do?",
     "talk": "When has suffering, yours or someone else’s, made you question God? Who could hear that question without flinching?",
     "choices": {
      "why": {
       "label": "Ask Grandma, “If God is good, why does he let things like that happen?”",
       "impact": "This may be the hardest question there is, and people who love God have asked it for as long as anyone can remember. Grandma almost certainly can’t explain the flood. But asking lets her tell you how she has lived alongside that question, and neither of you carries it alone.",
       "next": "Ask if you can pray for those families together, and look up one concrete way to help. Bring the question back whenever it returns.",
       "close": "Some questions don’t get answered. They get shared."
      },
      "pray": {
       "label": "Pray silently for the families and keep the question to yourself",
       "impact": "Praying for people who are hurting is real and good. But the question is still burning, now tucked behind the prayer where it looks more respectable. Praying for them and asking God “Why?” can both happen. The Psalms do both in the same breath.",
       "next": "Give God the rest of it: “I don’t understand why you allow this.” Then say the same sentence to Grandma.",
       "close": "God can take your honest “Why?” along with your prayer."
      },
      "off": {
       "label": "Look down at your phone and decide not to think about it",
       "impact": "Looking away from that much loss is a normal way to protect yourself. But the question doesn’t switch off with the screen. Left alone, it can harden into a conclusion you never actually chose, like “God must not care,” with nobody to test it against.",
       "next": "Later tonight, tell Grandma, “That flood is still on my mind. Can I ask you something hard?” It isn’t too late to bring it up.",
       "close": "Hard questions get lighter when someone else hears them."
      }
     }
    },
    "adult": {
     "text": "You stopped by to cook dinner for Grandma, and the news cuts to a town two states away. Floodwater fills the streets, and families stand on an overpass holding what they could carry. Grandma murmurs, “Lord, have mercy.” Something hot and hard rises in your chest. You have prayed for decades, and still you think: why that?",
     "ask": "Grandma turns back to the stove. What do you do?",
     "talk": "When has suffering, yours or someone else’s, made you question God? Who has been able to hear that question from you?",
     "choices": {
      "why": {
       "label": "Ask Grandma, “After all these years, how do you make sense of God allowing that?”",
       "impact": "This may be the hardest question there is, and faithful people have asked it in every generation. Grandma almost certainly cannot explain the flood. But asking lets her tell you how she has lived alongside that question for eighty years, and neither of you carries it alone.",
       "next": "Ask if you can pray for those families together, and find one concrete way to give or help this week. Bring the question back whenever it returns.",
       "close": "Some questions don’t get answered. They get shared."
      },
      "pray": {
       "label": "Pray silently for the families and keep the question to yourself",
       "impact": "Praying for people who are hurting is real and good. But the question is still burning, tucked behind the prayer where it looks more respectable. Praying for them and asking God “Why?” can both happen. The Psalms do both in the same breath.",
       "next": "Give God the rest of it: “I don’t understand why you allow this.” Then say the same sentence to Grandma.",
       "close": "God can take your honest “Why?” along with your prayer."
      },
      "off": {
       "label": "Reach for the remote and decide not to think about it tonight",
       "impact": "Looking away from that much loss is a normal way to protect yourself, and nobody can carry every headline. But this question doesn’t switch off with the screen. Left alone, it can harden into a quiet conclusion, like “God must not care,” that you never actually chose.",
       "next": "Later tonight, tell Grandma, “That flood is still on my mind. Can I ask you something hard?” It isn’t too late to bring it up.",
       "close": "Hard questions get lighter when someone else hears them."
      }
     }
    }
   }
  },
  {
   "id": "doubt-howknow",
   "title": "How do you know?",
   "place": "School bus · ride home",
   "verse": {
    "ref": "Colossians 4:6",
    "usfm": "COL.4.6"
   },
   "text": "On the bus home, Aiko notices the cross on your keychain. “Can I ask you something? How do you know God is even real? I don’t think he is.” She isn’t being mean. She really wants to know. Your face gets warm, because some days you wonder too.",
   "ask": "Aiko waits for your answer. What do you say?",
   "alt": "On a school bus, a girl with long dark hair looks at you curiously with one hand out while you rub the back of your neck.",
   "talk": "Has a friend ever asked you a question about God that you couldn’t answer? What do you wish you had said?",
   "scene": {
    "bg": "bus",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "k10",
      "curious",
      "half"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "real",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I believe, but I still have questions too. What made you start wondering?”",
     "impact": "Being honest keeps this a real conversation instead of a debate. Aiko learns that believing and asking can go together, and you get to hear her story. You don’t have to win. You just have to be a good friend and tell the truth.",
     "next": "Tell her one reason you believe, like a time God felt near. Later, bring her question to a parent or youth leader so you can keep thinking about it too.",
     "close": "You can share your faith and your questions in the same breath."
    },
    {
     "id": "argue",
     "kind": "mixed",
     "act": "refuse",
     "label": "Tell her, “Of course he’s real,” and list every reason you have ever heard at church",
     "impact": "Caring about your faith is good, and wanting to stand up for it makes sense. But a rush of reasons can feel like an argument, and Aiko may stop asking. It also hides the part of you that has questions too.",
     "next": "Slow down and ask, “What made you think about this?” Listening first makes room for a real talk, not a contest.",
     "close": "Faith is not a debate you have to win."
    },
    {
     "id": "shrug",
     "kind": "risky",
     "act": "giveIn",
     "label": "Shrug and say, “I just go because my parents make me,” so it doesn’t get awkward",
     "impact": "Wanting to skip an awkward moment is normal. But that answer isn’t the whole truth, and it tells Aiko your faith doesn’t matter much to you. It also leaves your own questions with nowhere to go.",
     "next": "Tomorrow, say, “I gave you a lazy answer. I actually do believe, and I have questions too. Want to talk about it?”",
     "close": "Your friends can handle the real you, questions and all."
    }
   ],
   "levels": {
    "upper": {
     "text": "On the bus home, Aiko sees the cross on your keychain. She asks, “How do you know God is real? I don’t think he is.” She is not being mean. She really wants to know. Your face gets warm, because sometimes you wonder too.",
     "ask": "Aiko is waiting. What do you say?",
     "talk": "Has a friend asked you something about God you couldn’t answer? What do you wish you had said?",
     "choices": {
      "real": {
       "label": "Say, “I believe, but I have questions too. What made you wonder?”",
       "impact": "Being honest keeps this a real talk, not a fight. Aiko learns that believing and asking can go together. You don’t have to win. You just have to be a good friend.",
       "next": "Tell her one reason you believe, like a time God felt near. Later, ask a parent or leader about her question.",
       "close": "You can share your faith and your questions."
      },
      "argue": {
       "label": "Say, “Of course he’s real,” and list every reason you know",
       "impact": "Caring about your faith is good. But a rush of reasons can feel like a fight, and Aiko may stop asking. It also hides your own questions.",
       "next": "Slow down and ask, “What made you think about this?” Listening first helps you really talk.",
       "close": "Faith is not a contest you have to win."
      },
      "shrug": {
       "label": "Shrug and say, “My parents just make me go,” to skip the awkward part",
       "impact": "Wanting to skip an awkward moment is normal. But that answer is not the whole truth. Your own questions also have nowhere to go.",
       "next": "Tomorrow, say, “I gave you a lazy answer. I do believe, and I have questions too.”",
       "close": "Your friends can handle the real you."
      }
     }
    },
    "early": {
     "text": "You sit with your friend Aiko on the bus. She asks, “Is God real? I don’t think so.” She really wants to know. Your face gets warm. Sometimes you wonder too.",
     "ask": "Aiko waits. What do you say?",
     "talk": "What would you tell a friend about God?",
     "choices": {
      "real": {
       "label": "Say, “I believe. I wonder sometimes too”",
       "impact": "Now you can talk like friends. Aiko hears the truth. You don’t have to know everything.",
       "next": "Ask Aiko what she thinks. Ask a grown-up about it later.",
       "close": "You can believe and still wonder."
      },
      "argue": {
       "label": "Say, “Yes, he is real,” in a loud voice",
       "impact": "You care about God. That is good. But loud words can feel like a fight. Aiko may stop asking.",
       "next": "Say it softly. Then ask, “Why do you think that?”",
       "close": "Soft words help friends listen."
      },
      "shrug": {
       "label": "Say, “I just go to church because I have to”",
       "impact": "That feels easier. But it is not the whole truth. Your wondering stays hidden too.",
       "next": "Tell Aiko, “I do love God. I have questions too.”",
       "close": "Your friends can know the real you."
      }
     }
    },
    "high": {
     "place": "Team bus · away game",
     "text": "On the team bus to an away game, Aiko notices the verse on your water bottle. “Can I ask something real? How do you actually know God exists? I don’t think he does.” She isn’t mocking you. She genuinely wants to know. Your face warms, because lately you have been asking the same thing.",
     "ask": "Aiko is waiting. What do you say?",
     "talk": "When has someone asked you a question about faith that you could not answer? What did that stir up in you?",
     "choices": {
      "real": {
       "label": "Say, “I believe, but I don’t have it all figured out. What got you thinking about it?”",
       "impact": "Honesty keeps this a conversation between two people instead of a debate between positions. Aiko learns that faith and questions can live together, and you get to hear her story. You don’t have to win. You only have to be truthful and kind.",
       "next": "Share one real reason you believe, like a moment God felt close. Later, take her question to a youth leader or mentor so you can keep working through it yourself.",
       "close": "Faith can be honest about what it doesn’t know yet."
      },
      "argue": {
       "label": "Say, “Of course he exists,” and run through every argument you have heard at youth group",
       "impact": "Wanting to defend what matters to you makes sense. But a stack of arguments can turn a friend into an opponent, and Aiko may decide it isn’t safe to ask you anything. It also covers up the questions you are carrying yourself.",
       "next": "Slow down and ask, “What made you start thinking about this?” Listening first makes room for a real exchange, not a contest.",
       "close": "Faith is not a debate you have to win."
      },
      "shrug": {
       "label": "Shrug and say, “Church is more of a family thing for me,” to keep it from getting awkward",
       "impact": "Wanting to skip an awkward moment with a teammate is understandable. But the answer isn’t true to you, and it quietly tells Aiko your faith doesn’t matter much. Your own questions also lose a chance to be spoken.",
       "next": "At the next practice, say, “I gave you a lazy answer. I do believe, and I have real questions too. Want to keep talking?”",
       "close": "People can handle the real you, doubts included."
      }
     }
    },
    "adult": {
     "place": "Commuter bus · ride home",
     "text": "On the bus home from work, your coworker Aiko notices the small cross on your keychain. “Can I ask you something? How do you actually know God is real? I don’t think he is.” She isn’t mocking you. She sincerely wants to know. Your face warms, because this has been a season of hard questions for you too.",
     "ask": "Aiko is waiting. What do you say?",
     "talk": "When has a friend or coworker asked you about faith in a way that touched your own questions? How did you respond?",
     "choices": {
      "real": {
       "label": "Say, “I believe, but I don’t have it all figured out. What got you thinking about this?”",
       "impact": "Honesty keeps this a conversation between two people rather than a debate between positions. Aiko learns that faith and questions can live together, and you get to hear her story. You are not responsible for convincing her, only for being truthful and kind.",
       "next": "Share one real reason you believe, like a time God carried you through. Later, bring the question to a friend or pastor you trust, for your own sake as much as hers.",
       "close": "Faith can be honest about what it doesn’t know yet."
      },
      "argue": {
       "label": "Say, “Of course he’s real,” and lay out every argument you have ever read",
       "impact": "Wanting to defend what matters to you makes sense. But a stack of arguments can turn a coworker into an opponent, and Aiko may decide it isn’t safe to ask you anything again. It also covers up the questions you are carrying yourself.",
       "next": "Slow down and ask, “What made you start thinking about this?” Listening first makes room for a real exchange, not a contest.",
       "close": "Faith is not a debate you have to win."
      },
      "shrug": {
       "label": "Smile and say, “It’s more of a habit from how I was raised,” to keep things light",
       "impact": "Wanting to keep things easy with a coworker is understandable. But that answer isn’t true to you, and it quietly tells Aiko your faith doesn’t matter much. It also leaves your own questions with nowhere to go.",
       "next": "Tomorrow, say, “I gave you a brush-off answer. I do believe, and I have real questions too. Want to grab coffee sometime?”",
       "close": "People can handle the real you, doubts included."
      }
     }
    }
   }
  },
  {
   "id": "doubt-retreat",
   "title": "Feeling nothing at all",
   "place": "Church retreat · worship night",
   "verse": {
    "ref": "Psalm 13:1–2",
    "usfm": "PSA.13.1-2"
   },
   "text": "It’s the last night of the church retreat. The band plays softly, and people all around you sing with their eyes closed. Lucía is wiping tears. You feel nothing, just tired and far away. A small voice inside asks, “What’s wrong with me?”",
   "ask": "The song keeps going. What do you do?",
   "alt": "In a church under a soft light, a girl with braids smiles with her hands together while you stand hugging your arms.",
   "talk": "Have you ever felt far from God when everyone else seemed close? What helped, or what might help next time?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "down",
     "hug"
    ],
    "them": [
     [
      "k1",
      "happy",
      "together"
     ]
    ],
    "extra": "light"
   },
   "choices": [
    {
     "id": "fake",
     "kind": "risky",
     "act": "giveIn",
     "label": "Raise your hands and sing louder so nobody can tell",
     "impact": "Nobody wants to stand out on a night like this, so joining in makes sense. But acting out a feeling you don’t have can leave you lonelier. It can also make you think faith is a feeling you have to produce.",
     "next": "Tonight or tomorrow, tell someone you trust, “I didn’t feel anything, and it bothered me.” That is a real thing to bring.",
     "close": "God is not waiting for you to feel the right way."
    },
    {
     "id": "sit",
     "kind": "mixed",
     "act": "silent",
     "label": "Sit down, stop singing and decide worship nights just aren’t for you",
     "impact": "Being honest about how you feel instead of pretending is a good thing. But deciding alone that you don’t belong turns one flat night into a big conclusion. Feelings come and go, even for people who love God deeply.",
     "next": "Stay, and say a quiet, honest prayer: “God, I can’t feel you right now.” Then tell a leader how the night went.",
     "close": "One flat night doesn’t decide where you belong."
    },
    {
     "id": "share",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Afterward, tell Ms. Ferreira, “Everyone felt something and I felt nothing. Is that okay?”",
     "impact": "Saying it out loud lets someone who has walked with God for years tell you the truth: almost everyone has nights like this. Ms. Ferreira may share times she felt far away too. The worry gets smaller once it isn’t a secret.",
     "next": "Ask her what helps when God feels far. Try one thing she suggests, like reading Psalm 13, where the writer tells God he feels forgotten.",
     "close": "Feeling far from God is not the same as being far from God."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s the last night of the church retreat. Soft music is playing, and everyone around you sings with eyes closed. Lucía is crying happy tears. You feel nothing, just tired. A small voice inside asks, “What’s wrong with me?”",
     "ask": "The song keeps going. What do you do?",
     "talk": "Have you ever felt far from God when others felt close? What could help next time?",
     "choices": {
      "fake": {
       "label": "Raise your hands and sing louder so nobody can tell",
       "impact": "Nobody wants to stand out, so joining in makes sense. But faking a feeling can make you lonelier. You might start thinking faith means making feelings happen.",
       "next": "Tomorrow, tell someone you trust, “I didn’t feel anything, and it bothered me.”",
       "close": "God is not waiting for you to feel the right way."
      },
      "sit": {
       "label": "Sit down, stop singing and decide this isn’t for you",
       "impact": "Not pretending is honest, and that is good. But deciding alone that you don’t belong turns one flat night into a big deal. Feelings come and go for everyone.",
       "next": "Pray quietly, “God, I can’t feel you right now.” Then tell a leader how it went.",
       "close": "One flat night doesn’t decide where you belong."
      },
      "share": {
       "label": "Afterward, tell Ms. Ferreira, “Everyone felt something but me. Is that okay?”",
       "impact": "Saying it lets Ms. Ferreira tell you something true. Almost everyone has nights like this. The worry gets smaller once it is not a secret.",
       "next": "Ask her what helps when God feels far away. Try one idea she gives you.",
       "close": "Feeling far from God isn’t the same as being far from God."
      }
     }
    },
    "early": {
     "place": "Kids’ church · singing time",
     "text": "Everyone at kids’ church is singing. Lucía is smiling big. You don’t feel happy. You just feel tired and far away. You wonder if something is wrong.",
     "ask": "The song keeps going. What do you do?",
     "talk": "Do you ever feel far from God? Who can you tell?",
     "choices": {
      "fake": {
       "label": "Sing really loud so no one can tell",
       "impact": "You want to fit in. That makes sense. But pretending can make you feel more alone.",
       "next": "Tell a grown-up, “I felt sad and far away today.”",
       "close": "God loves you on happy and tired days."
      },
      "sit": {
       "label": "Sit down and stop singing",
       "impact": "You are being honest. That is good. But now you feel alone with it.",
       "next": "Say a quiet prayer: “God, I don’t feel you today.” Then tell a grown-up.",
       "close": "You can tell God how you feel."
      },
      "share": {
       "label": "Tell Ms. Ferreira, “I didn’t feel happy today”",
       "impact": "Ms. Ferreira listens. She says everyone feels that way sometimes. Now you are not alone with it.",
       "next": "Ask her, “What helps when God feels far away?”",
       "close": "God is close, even when you can’t feel it."
      }
     }
    },
    "high": {
     "place": "Youth retreat · last night",
     "text": "It’s the last night of the youth retreat. The band plays something slow, and people around you have hands raised and eyes closed. Lucía, beside you, is wiping tears. You feel nothing, just tired and strangely far away. A quiet voice asks whether something is wrong with you, or with all of this.",
     "ask": "The song keeps building. What do you do?",
     "talk": "When have you felt flat or far from God while others seemed close? What do you usually do with that feeling?",
     "choices": {
      "fake": {
       "label": "Raise your hands and sing louder so nobody can tell you’re checked out",
       "impact": "Nobody wants to be the one standing still on the big night, so joining in makes sense. But performing a feeling you don’t have can leave you lonelier, and it quietly teaches you that faith is an emotion you have to manufacture on cue.",
       "next": "Before the retreat ends, tell someone you trust, “Everyone else felt something and I didn’t. It’s bothering me.”",
       "close": "God isn’t waiting for you to feel the right thing."
      },
      "sit": {
       "label": "Sit down, stop singing and quietly decide this whole scene isn’t for you",
       "impact": "Refusing to fake it is honest, and that matters. But drawing a big conclusion alone, in the middle of one flat night, gives a passing feeling a lot of power. Emotions rise and fall, even for people whose faith runs deep.",
       "next": "Stay put and pray something honest: “God, I can’t feel you right now.” Then talk to a leader before you go home.",
       "close": "One flat night doesn’t settle where you belong."
      },
      "share": {
       "label": "After worship, tell Ms. Ferreira, “Everyone felt something tonight but me. Is that normal?”",
       "impact": "Saying it out loud lets someone who has followed God for years tell you what is true: nearly everyone goes through dry stretches. Ms. Ferreira may describe her own. The worry shrinks once it isn’t a secret, and a dry spell is easier to walk through with company.",
       "next": "Ask her what has helped her when God felt distant. Try one practice she suggests, like praying through Psalm 13, where the writer asks God how long he will stay hidden.",
       "close": "Feeling far from God is not the same as being far from God."
      }
     }
    },
    "adult": {
     "place": "Church conference · closing night",
     "text": "It’s the closing night of a church conference you looked forward to for months. The band plays something slow, and people around you have hands raised and eyes closed. Lucía, a friend from your small group, is wiping tears. You feel nothing, as you have for most of this year, and you start to wonder what is wrong with you.",
     "ask": "The song keeps building. What do you do?",
     "talk": "When have you gone through a season of feeling far from God? Who knew about it, and who could you tell now?",
     "choices": {
      "fake": {
       "label": "Raise your hands and sing louder so no one notices how flat you feel",
       "impact": "After months of feeling dry, nobody wants to stand still in a room like this, so joining in makes sense. But performing a feeling can leave you lonelier, and it reinforces the idea that faith is an emotion you have to produce on demand.",
       "next": "Before you go home, tell someone you trust, “I’ve felt far from God for months, and tonight made it obvious.”",
       "close": "God isn’t waiting for you to feel the right thing."
      },
      "sit": {
       "label": "Sit down, stop singing and quietly decide this kind of faith isn’t for you anymore",
       "impact": "Refusing to fake it is honest, and that matters. But reaching a big conclusion alone, in the middle of a dry season, gives a passing state a lot of power. Many faithful people have gone months or years without feeling God and kept walking anyway.",
       "next": "Stay, and pray one honest sentence: “God, I can’t feel you, and I’m tired.” Then tell your pastor or a friend about this season.",
       "close": "A dry season doesn’t settle where you belong."
      },
      "share": {
       "label": "Afterward, tell Ms. Ferreira, “Everyone felt something tonight but me. It’s been months.”",
       "impact": "Saying it out loud lets someone who has followed God for decades tell you what is true: long dry stretches are common, even among the faithful. Ms. Ferreira may describe her own. The weight lifts a little once it isn’t a secret you carry alone.",
       "next": "Ask her what helped her through her own dry seasons, and try one practice, like praying Psalm 13, written by someone who felt just as far away.",
       "close": "Feeling far from God is not the same as being far from God."
      }
     }
    }
   }
  },
  {
   "id": "doubt-awake",
   "title": "Awake at midnight",
   "place": "Your bedroom · late at night",
   "verse": {
    "ref": "Mark 9:24",
    "usfm": "MRK.9.24"
   },
   "text": "The house is dark and quiet, but you are wide awake. A thought arrived at bedtime and won’t leave: what if God isn’t really there? What if you have been talking to no one? Your chest feels tight, and the question feels too scary to say out loud.",
   "ask": "The clock says 11:40. What do you do?",
   "alt": "In a dark bedroom, you sit up alone in the quiet, looking worried and hugging your arms.",
   "talk": "Have you ever wondered if God is really there? What helps when a scary question keeps you awake?",
   "scene": {
    "bg": "room",
    "me": [
     "worried",
     "hug"
    ],
    "them": [],
    "extra": "?"
   },
   "choices": [
    {
     "id": "blanket",
     "kind": "risky",
     "act": "hide",
     "label": "Pull the blanket over your head and tell yourself that was a bad thought",
     "impact": "Scary thoughts at night make anyone want to hide, so this makes sense. But calling a question bad doesn’t make it leave. It can make you feel guilty for wondering, and the question may come back louder tomorrow night.",
     "next": "Tomorrow, tell a parent or someone safe, “I had a scary question last night. Can I tell you?” Questions are not bad thoughts.",
     "close": "Wondering if God is there is a question, not a wrong."
    },
    {
     "id": "honest",
     "kind": "strong",
     "act": "pray",
     "label": "Whisper the question to God: “I’m not sure you’re there. If you are, help me believe”",
     "impact": "Praying your doubt might sound strange, but it is one of the oldest prayers there is. A dad once said almost those words to Jesus, and Jesus did not turn him away. Telling God the truth keeps you talking with him while you wonder.",
     "next": "In the morning, tell Mom or Dad what you prayed. Ask them if they have ever wondered the same thing.",
     "close": "You can bring God your doubts, not just your answers."
    },
    {
     "id": "notebook",
     "kind": "mixed",
     "act": "write",
     "label": "Write the question in your notebook and promise yourself nobody will ever see it",
     "impact": "Getting the question out of your head and onto paper is a good idea, and it may help you sleep. But a question locked in a notebook has no one to talk back to it. It can start to feel like a secret you have to guard.",
     "next": "Keep the notebook, but pick one safe person to show this page to, like a parent or your pastor.",
     "close": "Some pages are meant to be shared."
    }
   ],
   "levels": {
    "upper": {
     "text": "The house is dark and quiet, but you are wide awake. A thought came at bedtime and won’t leave. What if God isn’t really there? What if you are praying to no one? Your chest feels tight.",
     "ask": "It is almost midnight. What do you do?",
     "talk": "Have you ever wondered if God is really there? What helps when a question keeps you awake?",
     "choices": {
      "blanket": {
       "label": "Pull the blanket over your head and tell yourself it was a bad thought",
       "impact": "Scary thoughts at night make anyone want to hide. But calling a question bad doesn’t make it go away. You might feel guilty, and it may come back tomorrow.",
       "next": "Tomorrow, tell a parent, “I had a scary question last night. Can I tell you?”",
       "close": "Wondering about God is a question, not a wrong."
      },
      "honest": {
       "label": "Whisper to God, “I’m not sure you’re there. If you are, help me believe”",
       "impact": "Praying your doubt might sound strange. But a dad in the Bible said almost those words to Jesus, and Jesus did not send him away. Telling God the truth keeps you talking with him.",
       "next": "In the morning, tell Mom or Dad what you prayed. Ask if they have ever wondered too.",
       "close": "You can bring God your doubts, not just your answers."
      },
      "notebook": {
       "label": "Write the question down and promise nobody will ever see it",
       "impact": "Getting the question onto paper is a good idea. It may help you sleep. But a hidden question has nobody to talk back to it.",
       "next": "Keep the notebook. But show this page to one safe person, like a parent.",
       "close": "Some pages are meant to be shared."
      }
     }
    },
    "early": {
     "place": "Your bed · night time",
     "text": "It is dark. You can’t sleep. You think, “Is God really there?” Your tummy feels tight. The question feels too big.",
     "ask": "It is late. What do you do?",
     "talk": "Have you ever wondered if God is there? Who can you tell?",
     "choices": {
      "blanket": {
       "label": "Hide under the blanket and try to stop thinking",
       "impact": "Hiding feels safe. But the question is still there. You may feel bad for wondering.",
       "next": "In the morning, tell a grown-up, “I had a big question.”",
       "close": "Wondering is okay."
      },
      "honest": {
       "label": "Whisper, “God, are you there? Help me believe”",
       "impact": "You told God the truth. That is a real prayer. God is glad to hear from you.",
       "next": "In the morning, tell Mom or Dad what you prayed.",
       "close": "You can tell God anything."
      },
      "notebook": {
       "label": "Draw your question and hide the paper",
       "impact": "Drawing it gets it out of your head. But no one can help if it stays hidden.",
       "next": "Show your drawing to Mom or Dad tomorrow.",
       "close": "Big questions are good to share."
      }
     }
    },
    "high": {
     "place": "Your room · after midnight",
     "text": "Everyone else is asleep, but you are staring into the dark. A thought slipped in around bedtime and won’t leave: what if God isn’t there at all? What if every prayer you have prayed went nowhere? Your chest tightens. It feels too heavy to say out loud, and somehow too disloyal to even think.",
     "ask": "It’s past midnight. What do you do?",
     "talk": "Have you ever lain awake wondering if God is real? What do you usually do with a question like that at night?",
     "choices": {
      "blanket": {
       "label": "Roll over, shove the thought away and tell yourself a real Christian wouldn’t think that",
       "impact": "Late-night doubts can feel dangerous, so shutting them down makes sense. But labeling a question as disloyal doesn’t dissolve it. It adds guilt on top, and the question tends to come back stronger the next time the house is quiet.",
       "next": "Tomorrow, tell someone safe, “I had a question last night that scared me. Can I say it out loud?” Questions are not betrayals.",
       "close": "Asking whether God is there is a question, not a betrayal."
      },
      "honest": {
       "label": "Pray the doubt itself: “I’m not sure you’re there. If you are, help my unbelief”",
       "impact": "Praying your doubt can feel backward, but it is one of the oldest prayers there is. A desperate father once said nearly those words to Jesus, and Jesus did not send him away. Honesty with God keeps the relationship open even while you wonder.",
       "next": "In the morning, tell a parent or youth leader what you prayed, and ask whether they have ever asked the same question.",
       "close": "You can bring God your doubts, not just your certainties."
      },
      "notebook": {
       "label": "Write the question in your journal and decide that page stays private forever",
       "impact": "Getting the thought out of your head is wise, and it may let you sleep. But a question that no one else ever reads has nobody to push back on it. Over time it can start to feel like a secret you have to protect.",
       "next": "Keep the journal, but choose one trusted person, like a parent or a mentor, and show them that page this week.",
       "close": "Some pages are meant to be read by someone else."
      }
     }
    },
    "adult": {
     "place": "Your bedroom · two in the morning",
     "text": "The house is asleep, but you are lying awake again. A thought that has followed you for weeks is back: what if God isn’t there at all? What if every prayer, every Sunday, every choice built on faith rests on nothing? Your chest tightens. You have never said this out loud, not even to the people closest to you.",
     "ask": "It’s two in the morning. What do you do?",
     "talk": "Have you carried a question about whether God is there that you haven’t spoken aloud? Who might be safe to tell?",
     "choices": {
      "blanket": {
       "label": "Turn over, push the thought away and tell yourself you’re too old for this",
       "impact": "After years of faith, a doubt like this can feel like a threat, so pushing it away makes sense. But dismissing a question doesn’t dissolve it. It adds shame on top, and the question tends to return in the quiet hours, a little heavier each time.",
       "next": "This week, tell someone safe, “I’ve been carrying a question I’m afraid to say out loud.” Questions are not betrayals.",
       "close": "Asking whether God is there is a question, not a betrayal."
      },
      "honest": {
       "label": "Pray the doubt itself: “I’m not sure you’re there. If you are, help my unbelief”",
       "impact": "Praying your doubt can feel backward, but it is one of the oldest prayers there is. A worn-out father once said nearly those words to Jesus, and Jesus did not send him away. Honesty with God keeps the conversation open while you wonder.",
       "next": "Tomorrow, tell a close friend or your pastor what you prayed, and ask whether they have ever prayed something similar.",
       "close": "You can bring God your doubts, not just your certainties."
      },
      "notebook": {
       "label": "Write the question in your journal and decide no one will ever read that page",
       "impact": "Putting the thought on paper is wise, and it may let you sleep. But a question no one else ever reads has nobody to answer it, challenge it or carry it with you. Over time it can harden into a secret you feel you must protect.",
       "next": "Keep the journal, but choose one trusted person, like a friend or your pastor, and share that page with them this week.",
       "close": "Some pages are meant to be read by someone else."
      }
     }
    }
   }
  },
  {
   "id": "doubt-stars",
   "title": "Up past the stars",
   "place": "Backyard · after dinner",
   "verse": {
    "ref": "John 1:18",
    "usfm": "JHN.1.18"
   },
   "text": "You and your little sister Amara are lying on the grass looking at the stars. She points up and asks, “Is God up there? Why can’t we see him?” Then she waits, sure that you know. You don’t, not really, and your cheeks feel warm.",
   "ask": "Amara is still pointing at the sky. What do you say?",
   "alt": "Outside at dusk, a little girl with hair puffs points up at the sky with a curious face while you rub the back of your neck.",
   "talk": "What is a question a younger child has asked you about God? What did you say, and what do you wish you had said?",
   "scene": {
    "bg": "dusk",
    "me": [
     "thinking",
     "neck"
    ],
    "them": [
     [
      "k7",
      "curious",
      "point"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "cloud",
     "kind": "risky",
     "act": "lie",
     "label": "Tell her, “He lives on a big cloud just past the stars,” so she stops asking",
     "impact": "Wanting to give your sister an answer is kind, and it ends the moment fast. But making one up teaches her something you don’t actually believe. Later, she may stop trusting your answers, or stop asking you at all.",
     "next": "Go back and say, “I made that up. The truth is, I don’t know exactly. Let’s ask Mom together.”",
     "close": "“I don’t know” is an honest answer, and a good one."
    },
    {
     "id": "inside",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “Nobody can see God, that’s just how it is,” and head inside",
     "impact": "What you said is true, and you didn’t make anything up. But a quick answer and a walk away can tell Amara that her question was a bother. She might decide big questions about God aren’t welcome.",
     "next": "Come back out and say, “That was a good question. I wonder about it too. Want to keep looking at the stars?”",
     "close": "A little kid’s question deserves a little time."
    },
    {
     "id": "wonder",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “I wonder that too. We can’t see God, but Jesus showed us what he’s like. Let’s ask Mom”",
     "impact": "Being honest that you wonder too makes Amara feel normal for asking. Sharing the one thing you are sure of gives her something to hold. Asking Mom together shows her that questions are something your family talks about.",
     "next": "Tell Mom what Amara asked and listen with her. Tonight, you might pray together: “God, we can’t see you, but we’re glad you see us.”",
     "close": "You don’t need every answer to help someone wonder well."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and your little sister Amara lie on the grass looking at the stars. She points up and asks, “Is God up there? Why can’t we see him?” She waits, sure that you know. You don’t, not really. Your cheeks feel warm.",
     "ask": "Amara is still pointing. What do you say?",
     "talk": "Has a younger kid asked you a question about God? What did you say?",
     "choices": {
      "cloud": {
       "label": "Say, “He lives on a cloud past the stars,” so she stops asking",
       "impact": "Giving her an answer feels kind, and it ends the question fast. But it is made up. Later she may stop trusting your answers.",
       "next": "Go back and say, “I made that up. I don’t really know. Let’s ask Mom together.”",
       "close": "“I don’t know” is an honest answer."
      },
      "inside": {
       "label": "Say, “Nobody can see God, that’s just how it is,” and go inside",
       "impact": "What you said is true. But walking away can make Amara feel her question was a bother. She may stop asking big questions.",
       "next": "Come back and say, “That was a good question. I wonder about it too.”",
       "close": "A little kid’s question deserves a little time."
      },
      "wonder": {
       "label": "Say, “I wonder too. Jesus showed us what God is like. Let’s ask Mom”",
       "impact": "Saying you wonder too makes Amara feel okay for asking. Sharing what you do know gives her something to hold. Asking Mom shows that your family talks about big questions.",
       "next": "Tell Mom what Amara asked. Tonight, pray together: “God, we can’t see you, but you see us.”",
       "close": "You don’t need every answer to help someone wonder."
      }
     }
    },
    "early": {
     "place": "Backyard · night",
     "text": "You and your little sister Amara look at the stars. She asks, “Is God up there? Why can’t I see him?” You don’t know. Your cheeks feel warm.",
     "ask": "Amara waits. What do you say?",
     "talk": "What do you wonder about God? Who helps you with big questions?",
     "choices": {
      "cloud": {
       "label": "Make up an answer: “He lives on a cloud”",
       "impact": "You wanted to help. But you made it up. Now Amara thinks it is true.",
       "next": "Say, “I made that up. Let’s ask Mom.”",
       "close": "It is okay to say “I don’t know.”"
      },
      "inside": {
       "label": "Say, “Nobody can see God,” and go inside",
       "impact": "That is true. But Amara is left alone. She may think her question was bad.",
       "next": "Go back and say, “That was a good question.”",
       "close": "Little kids’ questions matter."
      },
      "wonder": {
       "label": "Say, “I wonder too. Let’s ask Mom”",
       "impact": "Amara feels okay for asking. You both get to learn. Mom is glad to help.",
       "next": "Pray with Amara: “God, we can’t see you. Thank you for seeing us.”",
       "close": "You can wonder about God together."
      }
     }
    },
    "high": {
     "place": "Backyard · summer evening",
     "text": "You’re lying on the grass with your little sister Amara, who is six, waiting for the first stars. She points up and asks, “Is God up there? Why can’t we see him?” Then she looks at you, completely sure you know. You don’t, not in the way she means, and the question tugs at something you wonder too.",
     "ask": "Amara is waiting for an answer. What do you say?",
     "talk": "When has a younger person asked you a question about God that you couldn’t answer? What did it stir up in you?",
     "choices": {
      "cloud": {
       "label": "Tell her, “He lives on a cloud just past the stars,” so the questions stop",
       "impact": "Wanting to give a little kid a simple answer is kind, and it ends the moment quickly. But a made-up answer teaches her something you don’t believe, and she may build on it for years. If she finds out, she may stop bringing you her questions.",
       "next": "Go back and say, “I gave you a silly answer. The truth is, I wonder about that too. Let’s ask Mom together.”",
       "close": "“I don’t know” can be an honest and generous answer."
      },
      "inside": {
       "label": "Say, “Nobody can see God, that’s just how it works,” and head back inside",
       "impact": "What you said is accurate, and you didn’t invent anything. But a quick answer followed by an exit can tell Amara her question was a bother. Kids learn early which questions are welcome, and she may file this one under “don’t ask.”",
       "next": "Go back out and say, “That was a really good question. I wonder about it too. Want to watch the stars a bit longer?”",
       "close": "A little kid’s question deserves a little of your time."
      },
      "wonder": {
       "label": "Say, “I wonder that too. We can’t see God, but Jesus showed us what he’s like. Let’s ask Mom”",
       "impact": "Admitting you wonder too tells Amara her question is a good one, and naming the one thing you are confident about gives her something solid. Bringing Mom in shows that in your family, questions about God get talked about, not shut down.",
       "next": "Let Amara ask Mom herself, and listen to the answer. Notice whether it helps your own version of the question, and ask a follow-up later if it doesn’t.",
       "close": "You don’t need every answer to help someone wonder well."
      }
     }
    },
    "adult": {
     "place": "Backyard · summer evening",
     "text": "You’re lying on a blanket in the backyard with your daughter Amara, who is six, waiting for the first stars. She points up and asks, “Is God up there? Why can’t we see him?” Then she looks at you, completely sure you know. You don’t, not in the way she means, and her question touches one you have quietly carried yourself.",
     "ask": "Amara is waiting for an answer. What do you say?",
     "talk": "What questions about God have children in your life asked you? Which ones touched your own uncertainty?",
     "choices": {
      "cloud": {
       "label": "Tell her, “He lives on a cloud just past the stars,” and tuck her in",
       "impact": "Wanting to give a child a simple, comforting answer is loving, and it ends a hard moment quickly. But a made-up answer teaches her something you don’t believe, and she may build on it for years. One day she may wonder what else you simplified.",
       "next": "Tomorrow, say, “I gave you a silly answer last night. The truth is, I wonder about that too. Let’s find out more together.”",
       "close": "“I don’t know” can be an honest and generous answer."
      },
      "inside": {
       "label": "Say, “Nobody can see God, that’s just how it works,” and head back inside",
       "impact": "What you said is accurate, and you didn’t invent anything. But a quick answer followed by an exit can tell Amara her question was a bother. Children learn early which questions are welcome at home, and she may file this one under “don’t ask.”",
       "next": "Go back out and say, “That was a really good question. I wonder about it too. Want to watch the stars a little longer?”",
       "close": "A child’s question deserves a little of your time."
      },
      "wonder": {
       "label": "Say, “I wonder that too. We can’t see God, but Jesus showed us what he’s like”",
       "impact": "Admitting you wonder too tells Amara her question is a good one, and naming what you are sure of gives her something solid to stand on. It also shows her early that in your family, questions about God are welcome, including the ones her parents still carry.",
       "next": "Read a children’s Bible story about Jesus with her at bedtime. Later, bring your own version of the question to a friend or pastor you trust.",
       "close": "You don’t need every answer to help someone wonder well."
      }
     }
    }
   }
  },
  {
   "id": "doubt-confide",
   "title": "Do you ever wonder?",
   "place": "Church parking lot · after youth group",
   "verse": {
    "ref": "Jude 1:22",
    "usfm": "JUD.1.22"
   },
   "text": "You and Kwame are waiting for your rides after youth group. He kicks at a pebble and says quietly, “Can I tell you something? Sometimes I think none of this is real.” He won’t look at you. Your heart jumps, partly because you have had the same thought.",
   "ask": "Kwame is waiting to see what you think. What do you say?",
   "alt": "Outside by a brick wall, a boy with a short fade looks down nervously and tense while you stand beside him looking uneasy.",
   "talk": "Has a friend ever told you something they were afraid to say? What helps a person feel safe telling the truth?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k5",
      "nervous",
      "tense"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "metoo",
     "kind": "strong",
     "act": "help",
     "label": "Say, “Thanks for telling me. I wonder sometimes too. Want to ask Mr. Osei about it together?”",
     "impact": "Kwame took a risk, and your honesty shows him he is not strange or alone. Neither of you has to pretend. Bringing it to Mr. Osei together means two friends with a question get help from someone safe.",
     "next": "Text Kwame later: “Glad you told me.” Next week, find Mr. Osei together and say, “We’ve both been wondering about something.”",
     "close": "Doubt shared with a friend is lighter than doubt kept alone."
    },
    {
     "id": "fix",
     "kind": "mixed",
     "act": "calm",
     "label": "Tell him, “You just need to pray more and have more faith”",
     "impact": "You want to help, and prayer really does matter. But a quick fix can make Kwame feel he failed some test. He may decide not to bring up his doubts again, and you skip past your own.",
     "next": "Add, “Actually, I’ve wondered too. What made you start thinking that?” Then listen before giving any advice.",
     "close": "Listening helps more than a quick fix."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Whoa, don’t let the pastor hear you say that”",
     "impact": "A joke is a natural way out of a heavy moment. But it tells Kwame his secret is dangerous here. He may keep it to himself from now on, and you lose a chance to be honest about your own questions.",
     "next": "Find him before he leaves and say, “Sorry I joked. I’m really glad you told me. I wonder sometimes too.”",
     "close": "When a friend trusts you with something real, slow down."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Kwame are waiting for rides after youth group. He kicks a pebble and says quietly, “Sometimes I think none of this is real.” He won’t look at you. Your heart jumps, because you have wondered that too.",
     "ask": "Kwame waits. What do you say?",
     "talk": "Has a friend told you something they were scared to say? What helps people feel safe to be honest?",
     "choices": {
      "metoo": {
       "label": "Say, “Thanks for telling me. I wonder too. Let’s ask Mr. Osei together”",
       "impact": "Kwame took a risk. Your honest answer shows him he is not strange or alone. Asking Mr. Osei together means you both get help.",
       "next": "Next week, find Mr. Osei together. Say, “We’ve both been wondering about something.”",
       "close": "A shared doubt is lighter than a hidden one."
      },
      "fix": {
       "label": "Tell him, “You just need to pray more and have more faith”",
       "impact": "You want to help, and prayer matters. But a quick fix can make Kwame feel he failed. He may not bring up his doubts again.",
       "next": "Add, “Actually, I’ve wondered too. What made you think that?” Then listen.",
       "close": "Listening helps more than a quick fix."
      },
      "laugh": {
       "label": "Laugh and say, “Whoa, don’t let the pastor hear that”",
       "impact": "Joking is an easy way out of a heavy moment. But it tells Kwame his secret is not safe with you. He may keep it to himself now.",
       "next": "Before he leaves, say, “Sorry I joked. I’m glad you told me. I wonder too.”",
       "close": "When a friend shares something real, slow down."
      }
     }
    },
    "early": {
     "place": "Church steps · after church",
     "text": "You and Kwame wait for your rides after church. He says quietly, “Sometimes I think God is pretend.” He looks down. You have wondered that too.",
     "ask": "Kwame looks sad. What do you say?",
     "talk": "Has a friend told you a secret worry? What did you do?",
     "choices": {
      "metoo": {
       "label": "Say, “I wonder too. Let’s ask Mr. Osei”",
       "impact": "Kwame feels less alone. You both get to ask. Mr. Osei can help you think.",
       "next": "Find Mr. Osei together next week. Ask your question.",
       "close": "Friends can wonder together."
      },
      "fix": {
       "label": "Say, “You just need to pray more”",
       "impact": "You want to help. But Kwame thinks he did something wrong. He may not tell you again.",
       "next": "Say, “I wonder too. Why do you think that?”",
       "close": "Listening is a big help."
      },
      "laugh": {
       "label": "Laugh and say, “You can’t say that”",
       "impact": "You felt surprised. But laughing makes Kwame feel silly. He may keep his worries inside.",
       "next": "Say, “Sorry I laughed. I’m glad you told me.”",
       "close": "Be gentle when a friend shares."
      }
     }
    },
    "high": {
     "place": "Church parking lot · Wednesday night",
     "text": "You and Kwame are sitting on the curb after youth group, waiting for rides. He picks at a thread on his sleeve and says, “Can I tell you something? Some days I’m not sure any of this is real.” He won’t look at you. Your heart jumps, partly from surprise and partly because you’ve had the same thought.",
     "ask": "Kwame is waiting to see how you react. What do you say?",
     "talk": "When has a friend trusted you with something hard to admit? What made it safe, or unsafe, for them to say it?",
     "choices": {
      "metoo": {
       "label": "Say, “Thanks for telling me. Honestly, I’ve wondered too. Want to bring it to Mr. Osei together?”",
       "impact": "Kwame took a real risk, and your honesty tells him he isn’t broken or alone. Neither of you has to perform certainty. Going to Mr. Osei together turns two private doubts into an honest conversation with someone who has likely wrestled with the same thing.",
       "next": "Text him later: “Really glad you told me.” This week, find Mr. Osei together and open with, “We’ve both been wondering about something big.”",
       "close": "Doubt shared with a friend is lighter than doubt kept alone."
      },
      "fix": {
       "label": "Tell him, “You just need to pray more and have more faith”",
       "impact": "You want to help, and prayer really does matter. But a quick fix can land like a verdict, as if Kwame failed a test. He may decide doubts aren’t welcome even with you, and your own questions stay hidden behind the advice.",
       "next": "Add, “Actually, I’ve wondered too. What got you thinking this way?” Then listen for a while before offering any advice.",
       "close": "Listening helps more than a quick fix."
      },
      "laugh": {
       "label": "Laugh it off and say, “Better not let the pastor hear you say that”",
       "impact": "Humor is a natural exit from a heavy moment. But it signals that what Kwame said is dangerous to say here. He may lock it away for good, and you lose a chance to be honest about your own questions.",
       "next": "Before his ride comes, say, “Sorry, I joked because I didn’t know what to say. I’m glad you told me. I wonder too.”",
       "close": "When a friend trusts you with something real, slow down."
      }
     }
    },
    "adult": {
     "place": "Church parking lot · after small group",
     "text": "You and Kwame are walking to your cars after small group. He stops by his door and says, “Can I tell you something? Lately I’m not sure I believe any of it.” He has led worship for years, and he won’t meet your eyes. Your heart jumps, partly from surprise and partly because you have quietly had the same thought.",
     "ask": "Kwame is waiting to see how you react. What do you say?",
     "talk": "When has a friend trusted you with a doubt they were afraid to admit? How did you respond, and how would you like to?",
     "choices": {
      "metoo": {
       "label": "Say, “Thank you for telling me. I’ve wondered too. Want to talk to Pastor Osei together?”",
       "impact": "Kwame took a real risk, especially as someone others look to, and your honesty tells him he isn’t broken or alone. Neither of you has to perform certainty. Going to Pastor Osei together turns two private doubts into an honest conversation with someone safe.",
       "next": "Text him tonight: “Really glad you told me.” This week, set up coffee with Pastor Osei together and open with, “We’ve both been wrestling with something.”",
       "close": "Doubt shared with a friend is lighter than doubt kept alone."
      },
      "fix": {
       "label": "Tell him, “You just need to pray more and get back into the Word”",
       "impact": "You want to help, and prayer and Scripture really do matter. But a quick fix can land like a verdict, as if Kwame failed a test. He may decide doubts aren’t welcome even with you, and your own questions stay hidden behind the advice.",
       "next": "Add, “Actually, I’ve wondered too. What brought this on?” Then listen for a good while before offering any advice.",
       "close": "Listening helps more than a quick fix."
      },
      "laugh": {
       "label": "Laugh it off and say, “Better not let the worship team hear you say that”",
       "impact": "Humor is a natural exit from a heavy moment. But it signals that what Kwame said is dangerous to say at church. He may lock it away and drift quietly, and you lose a chance to be honest about your own questions.",
       "next": "Call him tomorrow and say, “I joked because I didn’t know what to say. I’m glad you told me. I wonder sometimes too.”",
       "close": "When a friend trusts you with something real, slow down."
      }
     }
    }
   }
  },
  {
   "id": "doubt-whypray",
   "title": "Why tell God?",
   "place": "Dinner table · Tuesday night",
   "verse": {
    "ref": "Matthew 6:8–9",
    "usfm": "MAT.6.8-9"
   },
   "text": "Dinner is on the table, and Dad says, “Your turn to pray.” Your little brother Oskar already has his hands folded. All week you have been wondering: if God already knows everything, why do we have to tell him? You feel a little guilty even thinking it.",
   "ask": "Everyone is waiting. What do you do?",
   "alt": "In a kitchen, your dad smiles with his hands together and your little brother folds his hands while you sit at a table thinking.",
   "talk": "What is something about prayer you have wondered about? Who in your family could you ask?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "dad",
      "smile",
      "together"
     ],
     [
      "k4",
      "happy",
      "together"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "pass",
     "kind": "risky",
     "act": "share",
     "to": 1,
     "label": "Say, “Oskar can do it,” and decide praying is just something families say",
     "impact": "Passing the turn is an easy way out when your heart isn’t in it. But deciding alone that prayer is empty answers the question without ever asking it. Dad never finds out you have been wondering.",
     "next": "After dinner, say, “I skipped because I had a question about praying. Can I ask you?”",
     "close": "A question about prayer is worth asking, not skipping."
    },
    {
     "id": "why",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Say a short thank-you prayer, then ask, “Dad, if God already knows everything, why do we pray?”",
     "impact": "You kept the family moment and still told the truth. Jesus said God knows what we need before we ask, and then he taught his friends to pray anyway. Now Dad gets to share what prayer means to him.",
     "next": "Ask Dad what he thinks prayer is for. Then try talking to God about your day tonight, just to see what it’s like.",
     "close": "Prayer is less like a report and more like a conversation."
    },
    {
     "id": "rush",
     "kind": "mixed",
     "act": "pray",
     "label": "Say the usual prayer as fast as you can and keep your question to yourself",
     "impact": "You did your part, and saying thanks is still a good thing. But the words feel empty while the question sits unspoken. Over time, praying can start to feel like a chore you get through.",
     "next": "Tell Dad later, “I’ve been wondering why we pray if God already knows. What do you think?”",
     "close": "God would rather hear your real words than your fast ones."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dinner is ready, and Dad says, “Your turn to pray.” Your little brother Oskar folds his hands. All week you have wondered something. If God already knows everything, why do we tell him things?",
     "ask": "Everyone is waiting. What do you do?",
     "talk": "What have you wondered about prayer? Who in your family could you ask?",
     "choices": {
      "pass": {
       "label": "Say, “Oskar can do it,” and decide prayer is just words",
       "impact": "Passing your turn is an easy way out. But deciding alone that prayer is empty skips the real question. Dad never learns what you are wondering.",
       "next": "After dinner, say, “I had a question about praying. Can I ask you?”",
       "close": "A question about prayer is worth asking."
      },
      "why": {
       "label": "Pray a short thank-you, then ask, “Why do we pray if God knows everything?”",
       "impact": "You joined the family prayer and told the truth. Jesus said God knows what we need before we ask, and he still taught people to pray. Now Dad can share what prayer means to him.",
       "next": "Ask Dad what prayer is for. Tonight, try telling God about your day.",
       "close": "Prayer is more like a talk than a report."
      },
      "rush": {
       "label": "Say the usual prayer fast and keep your question inside",
       "impact": "You did your part, and saying thanks is good. But the words feel empty with the question inside. Praying may start to feel like a chore.",
       "next": "Later, tell Dad, “I wonder why we pray if God already knows.”",
       "close": "God likes your real words best."
      }
     }
    },
    "early": {
     "text": "It is dinner time. Dad says, “Your turn to pray.” Oskar folds his hands. You wonder, “God knows everything. Why do we tell him?”",
     "ask": "Everyone waits. What do you do?",
     "talk": "What do you wonder about praying?",
     "choices": {
      "pass": {
       "label": "Say, “Oskar can do it”",
       "impact": "That feels easy. But your question stays inside. Dad does not know you wonder.",
       "next": "After dinner, ask Dad, “Why do we pray?”",
       "close": "Your question is a good one."
      },
      "why": {
       "label": "Pray thank you, then ask Dad your question",
       "impact": "You say thank you to God. Then Dad hears your question. He can tell you why he prays.",
       "next": "Tonight, tell God about your day.",
       "close": "Praying is talking with God."
      },
      "rush": {
       "label": "Say the prayer fast and stay quiet",
       "impact": "You said thank you. That is good. But your question is still inside.",
       "next": "Later, ask Dad, “Why do we tell God things?”",
       "close": "God likes your real words."
      }
     }
    },
    "high": {
     "place": "Kitchen table · family dinner",
     "text": "Dinner is on the table, and Dad says, “Your turn to pray.” Your little brother Oskar already has his hands folded. For weeks a question has stuck with you: if God already knows everything, what is prayer actually for? Lately it feels like reciting lines, and you aren’t sure whether to say so.",
     "ask": "Everyone is waiting. What do you do?",
     "talk": "What has puzzled you about prayer? Who in your life could hear that question without making it awkward?",
     "choices": {
      "pass": {
       "label": "Say, “Oskar can take this one,” and quietly decide prayer is mostly ritual",
       "impact": "Passing when your heart isn’t in it feels more honest than faking it. But concluding on your own that prayer is empty answers the question without ever actually asking it. Dad also loses the chance to share how he has wrestled with this.",
       "next": "After dinner, say, “I passed because I’ve been stuck on a question about prayer. Can I ask you?”",
       "close": "A question about prayer is worth asking, not skipping."
      },
      "why": {
       "label": "Pray a short thanks, then ask, “Dad, if God knows everything, what is prayer actually for?”",
       "impact": "You honored the family moment and still told the truth. Jesus himself said the Father knows what we need before we ask, and then taught his friends to pray anyway. That tension is worth exploring out loud, and Dad gets to tell you what prayer has meant to him.",
       "next": "Ask Dad what prayer has looked like in his hardest seasons. Then try a week of telling God plainly about your day, and notice what changes.",
       "close": "Prayer is less like a report and more like a conversation."
      },
      "rush": {
       "label": "Recite the usual prayer quickly and keep the question to yourself",
       "impact": "You did your part, and gratitude still matters even when it’s rushed. But reciting words while a real question sits unspoken can make prayer feel hollow. Over time it can become a habit you perform rather than a conversation you have.",
       "next": "Later, tell Dad, “I’ve been wondering what prayer is for if God already knows. What do you think?”",
       "close": "God would rather hear your real words than your fast ones."
      }
     }
    },
    "adult": {
     "place": "Parents’ house · Sunday dinner",
     "text": "It’s Sunday dinner at your parents’ house, and Dad says, “Will you pray for us tonight?” Your son Oskar already has his hands folded. For months a question has followed you: if God already knows everything, what is prayer actually for? Lately your prayers feel like lines you recite, and you aren’t sure whether to admit it.",
     "ask": "Everyone is waiting. What do you do?",
     "talk": "What has puzzled you about prayer as an adult? Who could you talk to about it honestly?",
     "choices": {
      "pass": {
       "label": "Say, “Let Oskar pray tonight,” and quietly decide prayer is mostly habit",
       "impact": "Passing when your heart isn’t in it can feel more honest than faking it. But concluding alone that prayer is empty answers the question without ever asking it. Your dad also loses the chance to tell you how he has wrestled with this over the years.",
       "next": "After dinner, tell Dad, “I passed because I’ve been stuck on a question about prayer. Can I ask you about it?”",
       "close": "A question about prayer is worth asking, not skipping."
      },
      "why": {
       "label": "Pray a short thanks, then ask, “Dad, if God knows everything, what is prayer really for?”",
       "impact": "You honored the family table and still told the truth. Jesus himself said the Father knows what we need before we ask, and then taught his friends to pray anyway. Your son hears that questions belong at the table, and Dad can share what prayer has meant to him.",
       "next": "Ask Dad how prayer has changed for him over the years. Then try a week of telling God plainly about your days, and notice what shifts.",
       "close": "Prayer is less like a report and more like a conversation."
      },
      "rush": {
       "label": "Recite the familiar prayer quickly and keep the question to yourself",
       "impact": "You did your part, and gratitude still matters even when it’s rushed. But reciting words while a real question sits unspoken can leave prayer feeling hollow. Over time it can become a habit you perform instead of a conversation you have.",
       "next": "Later, tell Dad, “I’ve been wondering what prayer is for if God already knows. What do you think?”",
       "close": "God would rather hear your real words than your fast ones."
      }
     }
    }
   }
  },
  {
   "id": "doubt-never",
   "title": "Never any doubts?",
   "place": "Library · Bible club at lunch",
   "verse": {
    "ref": "John 20:27",
    "usfm": "JHN.20.27"
   },
   "text": "At Bible club, Mr. Haddad asks what makes faith strong. Brielle answers right away: “If you really believe, you never have doubts.” A few kids nod. Your face burns. You have had doubts all month, and you still come every week.",
   "ask": "Mr. Haddad looks around the circle. What do you do?",
   "alt": "In a library, a girl with a ponytail and jersey talks confidently while your leader listens and you hug your arms.",
   "talk": "Have you ever thought doubting meant your faith wasn’t real? Where do you think that idea came from?",
   "adult": "leader",
   "scene": {
    "bg": "library",
    "me": [
     "stung",
     "hug"
    ],
    "them": [
     [
      "k12",
      "bossy",
      "half"
     ],
     [
      "leader",
      "neutral",
      "down"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "nod",
     "kind": "risky",
     "act": "giveIn",
     "label": "Nod along with everyone and decide to keep your doubts hidden for good",
     "impact": "Going along feels safer than admitting something personal in front of the group. But now you are carrying your doubts plus a new fear: that they make you a fake. Others in the circle might be carrying the same fear.",
     "next": "After club, tell Mr. Haddad, “I’ve had doubts lately. Does that mean my faith is weak?”",
     "close": "Doubting doesn’t make you a fake."
    },
    {
     "id": "snap",
     "kind": "mixed",
     "act": "yell",
     "label": "Snap, “That’s not true,” and cross your arms",
     "impact": "You are right that doubt and faith can go together, and speaking up took guts. But snapping can make Brielle defensive and turn the talk into a fight. People may remember the tone more than the point.",
     "next": "Try again calmly: “I think people can have doubts and still really believe. Can I share why?”",
     "close": "A true thing lands better when it’s said gently."
    },
    {
     "id": "share",
     "kind": "strong",
     "act": "calm",
     "label": "Say calmly, “I have doubts sometimes, and I still love God. Is that okay?”",
     "impact": "Saying it in front of the group takes courage, and it is honest. Mr. Haddad might mention Thomas, who wanted to see for himself, and Jesus came to him instead of sending him away. Others who doubt may feel less alone.",
     "next": "After club, tell Mr. Haddad about one doubt you’ve had and ask how he handles his. Be kind to Brielle. She may never have heard that doubt is normal.",
     "close": "Doubt and faith often sit in the same heart."
    }
   ],
   "levels": {
    "upper": {
     "text": "At Bible club, Mr. Haddad asks what makes faith strong. Brielle says, “If you really believe, you never have doubts.” A few kids nod. Your face burns. You have had doubts all month, and you still love God.",
     "ask": "Mr. Haddad looks around. What do you do?",
     "talk": "Have you ever thought having doubts meant your faith wasn’t real? Who could you ask about it?",
     "choices": {
      "nod": {
       "label": "Nod along and decide to hide your doubts for good",
       "impact": "Going along feels safer. But now you carry your doubts plus a new fear, that they make you fake. Other kids may feel the same way.",
       "next": "After club, ask Mr. Haddad, “I’ve had doubts. Does that mean my faith is weak?”",
       "close": "Doubting doesn’t make you a fake."
      },
      "snap": {
       "label": "Snap, “That’s not true,” and cross your arms",
       "impact": "You are right that doubt and faith can go together. But snapping can turn the talk into a fight. People may remember your tone more than your point.",
       "next": "Try again calmly: “I think people can doubt and still believe.”",
       "close": "True words land better when said gently."
      },
      "share": {
       "label": "Say calmly, “I have doubts sometimes, and I still love God. Is that okay?”",
       "impact": "Saying it takes courage. Mr. Haddad might talk about Thomas, who had doubts too. Jesus came to Thomas instead of sending him away.",
       "next": "After club, tell Mr. Haddad about one doubt you have had. Be kind to Brielle too.",
       "close": "Doubt and faith can live in the same heart."
      }
     }
    },
    "early": {
     "place": "Kids’ club · story circle",
     "text": "At kids’ club, Mr. Haddad asks about believing in God. Brielle says, “If you love God, you never wonder.” You wonder a lot. Your face feels hot.",
     "ask": "Mr. Haddad looks at you. What do you do?",
     "talk": "Is it okay to wonder about God? Who can you ask?",
     "choices": {
      "nod": {
       "label": "Nod and keep your wondering a secret",
       "impact": "Nodding feels safe. But now you feel worried inside. You think something is wrong with you.",
       "next": "Later, ask Mr. Haddad, “Is it okay to wonder?”",
       "close": "You can love God and still wonder."
      },
      "snap": {
       "label": "Say, “You’re wrong,” in a mad voice",
       "impact": "You told the truth. But your mad voice starts a fight. Brielle feels upset.",
       "next": "Say it kindly: “I love God, and I wonder too.”",
       "close": "Kind words help others listen."
      },
      "share": {
       "label": "Say, “I love God, and I wonder too”",
       "impact": "That was brave. Mr. Haddad says people in the Bible wondered too. Jesus loved them.",
       "next": "Ask Mr. Haddad to tell you about Thomas.",
       "close": "God loves you when you wonder."
      }
     }
    },
    "high": {
     "text": "At lunchtime Bible club, Mr. Haddad asks what a strong faith looks like. Brielle answers right away: “If you really believe, you don’t have doubts. Doubting means something’s off.” A few people nod. Your face burns. You’ve been wrestling with doubts for months, and you’re still here every week.",
     "ask": "Mr. Haddad looks around the circle. What do you do?",
     "talk": "Where did you first pick up an idea about whether doubt and faith can go together? How has it shaped what you say out loud?",
     "choices": {
      "nod": {
       "label": "Nod with the group and decide your doubts are something to keep hidden",
       "impact": "Agreeing feels safer than exposing something personal in front of everyone. But now you carry your doubts plus a new fear, that they make you a fraud. Others in that circle may be carrying the very same fear in silence.",
       "next": "After club, ask Mr. Haddad privately, “I’ve had real doubts lately. Does that mean my faith isn’t real?”",
       "close": "Doubting doesn’t make you a fraud."
      },
      "snap": {
       "label": "Snap back, “That’s just not true,” and fold your arms",
       "impact": "You’re right that doubt and faith often coexist, and speaking up took nerve. But a sharp tone can make Brielle defensive and turn a real question into a debate about who is right. People may remember your edge more than your point.",
       "next": "Try again calmly: “I think a lot of people doubt and still really believe. Can I say why I think that?”",
       "close": "A true thing lands better when it’s said gently."
      },
      "share": {
       "label": "Say evenly, “I’ve had doubts, and I still follow Jesus. Can both be true?”",
       "impact": "Saying that in front of peers takes courage, and it opens the door for others. Mr. Haddad might point to Thomas, who wanted to see for himself, and Jesus met him rather than rejecting him. Doubt named out loud often turns out to be shared.",
       "next": "Talk with Mr. Haddad afterward about one specific doubt, and ask how he has handled his own. Be gracious toward Brielle. She may never have heard that doubt is normal.",
       "close": "Doubt and faith often share the same heart."
      }
     }
    },
    "adult": {
     "place": "Church library · midweek Bible study",
     "text": "At the midweek Bible study in the church library, Mr. Haddad asks what mature faith looks like. Brielle, one of the newer members, answers right away: “If you really believe, you don’t doubt. Doubt means something’s wrong.” A few people nod. Your face burns. You have wrestled with doubt for years and never stopped showing up.",
     "ask": "Mr. Haddad looks around the table. What do you do?",
     "talk": "What were you taught, growing up or in church, about doubt? How has that shaped what you admit out loud?",
     "choices": {
      "nod": {
       "label": "Nod with the group and decide your doubts will stay private",
       "impact": "Agreeing feels safer than exposing something personal in a room of people you respect. But now you carry your doubts plus a new fear, that they make you a fraud. Others around that table may be carrying the very same fear in silence.",
       "next": "After study, tell Mr. Haddad privately, “I’ve wrestled with real doubt for years. I’d like to talk about it sometime.”",
       "close": "Doubting doesn’t make you a fraud."
      },
      "snap": {
       "label": "Say sharply, “That’s just not true,” and fold your arms",
       "impact": "You’re right that doubt and faith often coexist, and speaking up took nerve. But a sharp tone can make a newer believer defensive and turn a tender topic into a debate about who is right. People may remember your edge more than your point.",
       "next": "Try again calmly: “Many people who love God have doubted. I’m one of them. Can I share what that’s been like?”",
       "close": "A true thing lands better when it’s said gently."
      },
      "share": {
       "label": "Say evenly, “I’ve had doubts for years, and I still follow Jesus. I think both can be true”",
       "impact": "Saying that in front of peers takes humility, and it opens the door for others. Mr. Haddad might point to Thomas, who wanted to see for himself, and Jesus met him rather than rejecting him. Doubt named out loud often turns out to be shared.",
       "next": "Talk with Mr. Haddad afterward about how he has handled his own doubts. Be gracious toward Brielle. She may simply never have heard that doubt is normal.",
       "close": "Doubt and faith often share the same heart."
      }
     }
    }
   }
  }
 ]
});
