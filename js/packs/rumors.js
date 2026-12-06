/* ChoiceLabs — Rumors and secrets (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js rumors */
CRData.pack({
 "topic": "rumors",
 "scenarios": [
  {
   "id": "rumors-heard",
   "title": "Did you hear about Marisol?",
   "place": "Hallway · before first period",
   "text": "Kofi leans against the locker next to yours and lowers his voice. “Did you hear? Marisol got moved out of advanced math for copying a test.” He doesn’t say who told him. Your friend Benji will be here any second, and the story is already on the tip of your tongue.",
   "ask": "Benji is walking up. What do you do with the story?",
   "alt": "In a school hallway by the lockers, a classmate leans in and talks with one hand out while you cross your arms.",
   "talk": "Have you ever heard a story about someone that turned out not to be true? How did it spread?",
   "scene": {
    "bg": "hall",
    "me": [
     "uneasy",
     "crossed"
    ],
    "them": [
     [
      "k5",
      "talk",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "passon",
     "kind": "risky",
     "act": "ask",
     "label": "Ask Kofi, “Wait, really? What happened?” and tell Benji the second he gets there",
     "impact": "News like this is hard to sit on, and knowing something first feels exciting. But nobody has checked if it’s true. Each person who repeats it usually adds a little, and by lunch it could be a story Marisol has to answer for.",
     "next": "Catch it before it goes further. Tell Benji, “Actually, I don’t know if that’s true. Let’s not pass it around.”",
     "close": "A story you can’t check is a story you don’t have to carry."
    },
    {
     "id": "stopit",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “I don’t know if that’s true, so I’m not going to pass it on”",
     "impact": "This stops the story at your locker without making a scene. Kofi might shrug, but he hears that someone isn’t interested. If it’s false, you never helped spread it. If it’s true, it’s still Marisol’s business, not yours.",
     "next": "When Benji walks up, just talk about something else. If someone asks later, you can say, “I heard something, but I don’t know if it’s true.”",
     "close": "Stories slow down when people stop handing them along."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Say nothing to Kofi and keep it to yourself, but keep listening",
     "impact": "Not repeating it is a real good thing, and plenty of people can’t manage that much. But listening quietly can feel like agreeing, so Kofi may keep going and try the next person. And the story still sits in your head when you see Marisol.",
     "next": "Next time, add one small sentence before you go: “I’d rather not know stuff like that unless it’s true.”",
     "close": "Not spreading it is good. Saying so out loud is even better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Kofi leans close at the lockers. “Guess what? Marisol had to switch math classes because she copied a test.” He doesn’t say who told him. Your friend Benji is walking over right now. You really want to tell him.",
     "ask": "Benji is almost here. What do you do?",
     "talk": "Have you ever heard a story about someone that wasn’t true? How did it get around?",
     "choices": {
      "passon": {
       "label": "Ask, “Really? What happened?” and tell Benji right away",
       "impact": "Knowing news first feels exciting. But no one knows if it’s true. Each person adds a little, and soon Marisol has a big story to fix.",
       "next": "Stop it now. Tell Benji, “Actually, I don’t know if that’s true. Let’s not pass it on.”",
       "close": "You don’t have to carry a story you can’t check."
      },
      "stopit": {
       "label": "Say, “I don’t know if that’s true. I’m not passing it on”",
       "impact": "The story stops with you, and you didn’t make a fuss. If it’s false, you didn’t help spread it. If it’s true, it’s still Marisol’s business.",
       "next": "When Benji comes, talk about something else. That’s all it takes.",
       "close": "Stories slow down when people stop passing them."
      },
      "quiet": {
       "label": "Say nothing to Kofi, but keep listening to the story",
       "impact": "Not repeating it is a good thing. But quiet listening can feel like agreeing, so Kofi may tell the next person too.",
       "next": "Next time, add one line: “I’d rather not hear stuff unless it’s true.”",
       "close": "Not spreading it is good. Saying so is better."
      }
     }
    },
    "early": {
     "title": "A story at the cubbies",
     "place": "Cubbies · morning",
     "text": "Kofi whispers at the cubbies. “Marisol broke the class fish tank. She hid it!” You did not see that. Your friend Benji is coming over.",
     "ask": "What do you do with the story?",
     "talk": "Did you ever hear a story that was not true?",
     "choices": {
      "passon": {
       "label": "Run to Benji and tell him the story",
       "impact": "It is fun to tell news. But you don’t know if it is true. Marisol might get sad.",
       "next": "Tell Benji, “Wait. I don’t know if that is true.”",
       "close": "Only pass on what you know is true."
      },
      "stopit": {
       "label": "Say, “I didn’t see that. I won’t tell it.”",
       "impact": "The story stops with you. It can’t hurt Marisol now. Kofi sees you are fair.",
       "next": "Play with Benji. Talk about something fun.",
       "close": "A story stops when you stop it."
      },
      "quiet": {
       "label": "Say nothing, but keep listening to Kofi",
       "impact": "You did not pass it on. That is good. But Kofi might tell more kids.",
       "next": "Next time say, “I don’t want to hear that.”",
       "close": "You can use your words to stop a story."
      }
     }
    }
   }
  },
  {
   "id": "rumors-surprise",
   "title": "Don’t ruin the party",
   "place": "School bus · Thursday morning",
   "text": "Yuki’s sister is throwing her a surprise party at the park on Saturday, and you helped make the banner. On the bus, Yuki grabs your sleeve. “Everyone’s acting so weird. Are you guys planning something? Please just tell me.” Your cheeks get warm.",
   "ask": "Yuki is waiting for an answer. What do you say?",
   "alt": "On a school bus, a friend pleads with her hands pressed together while you smile and hold up one hand.",
   "talk": "Is it hard for you to keep a happy surprise? What helps you hold it in?",
   "scene": {
    "bg": "bus",
    "me": [
     "nervous",
     "stop"
    ],
    "them": [
     [
      "k8",
      "plead",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "spill",
     "kind": "risky",
     "act": "giveIn",
     "label": "Give in and whisper, “Okay, okay. There’s a party at the park on Saturday”",
     "impact": "Saying no to a friend who is begging is really hard, and it ends the awkward moment. But her sister and the others worked on this, and now the surprise is gone. Yuki may also wish she hadn’t asked once the moment arrives.",
     "next": "Be honest with her sister: “Yuki got it out of me. I’m sorry.” Then help think of a smaller surprise to keep for the day.",
     "close": "Some secrets are gifts you hold for someone else."
    },
    {
     "id": "bigfib",
     "kind": "mixed",
     "act": "lie",
     "label": "Say, “Nobody’s planning anything. Everyone’s busy this weekend”",
     "impact": "You kept the surprise safe, which is what you promised to do. But a hard “nobody” can make Yuki feel forgotten for two whole days. It also turns a happy secret into a lie she might remember later.",
     "next": "Keep the secret without the fib. Something like “I’m not saying a word” protects the surprise and doesn’t make her feel left out.",
     "close": "You can keep a surprise without telling a story."
    },
    {
     "id": "waitsee",
     "kind": "strong",
     "act": "kind",
     "label": "Smile and say, “My lips are sealed. You’ll just have to wait and see”",
     "impact": "You keep the promise you made, and you don’t have to lie to do it. Yuki may groan, but she can tell she isn’t forgotten. A little suspense is part of what makes a surprise fun.",
     "next": "Change the subject to something fun. Later, let her sister know Yuki is on to something, so she can decide what to do.",
     "close": "Keeping a promise and being honest can fit in one sentence."
    }
   ],
   "levels": {
    "upper": {
     "text": "Yuki’s big sister is planning a surprise party for her on Saturday. You helped paint the banner. On the bus, Yuki tugs your sleeve. “Everyone is acting weird. Are you planning something? Please tell me!” Your cheeks get warm.",
     "ask": "Yuki is waiting. What do you say?",
     "talk": "Is it hard for you to keep a happy surprise? What helps you keep it in?",
     "choices": {
      "spill": {
       "label": "Give in and whisper, “Okay. There’s a party at the park on Saturday”",
       "impact": "Saying no to a begging friend is hard. But her sister worked hard on this, and now the surprise is gone.",
       "next": "Tell her sister, “Yuki got it out of me. I’m sorry.” Then help plan a small new surprise.",
       "close": "Some secrets are gifts you hold for someone."
      },
      "bigfib": {
       "label": "Say, “Nobody’s planning anything. Everyone is busy”",
       "impact": "You kept the surprise safe. But “nobody” can make Yuki feel forgotten until Saturday. The fun secret turned into a fib.",
       "next": "Try “I’m not saying a word.” It keeps the secret and doesn’t make her sad.",
       "close": "You can keep a surprise without a fib."
      },
      "waitsee": {
       "label": "Smile and say, “My lips are sealed. You’ll have to wait and see”",
       "impact": "You keep your promise without a lie. Yuki may groan, but she can tell she isn’t forgotten. Waiting is part of the fun.",
       "next": "Talk about something fun. Later, tell her sister that Yuki is curious.",
       "close": "Keeping a promise can be honest too."
      }
     }
    },
    "early": {
     "text": "There is a surprise party for Yuki on Saturday. You know about it! On the bus, Yuki asks, “Is something fun happening? Tell me!”",
     "ask": "What do you say to Yuki?",
     "talk": "Was it ever hard to keep a happy surprise?",
     "choices": {
      "spill": {
       "label": "Say, “Okay! You have a party Saturday!”",
       "impact": "Yuki asked so nicely. But now the surprise is gone. Her sister feels sad.",
       "next": "Tell her sister, “I told Yuki. I’m sorry.”",
       "close": "Some secrets are like a gift you hold."
      },
      "bigfib": {
       "label": "Say, “No. Nobody is doing anything.”",
       "impact": "The surprise is safe. But Yuki feels left out. That is not true, so it is a fib.",
       "next": "Say, “Wait and see!” That is true and kind.",
       "close": "Keep the surprise. Skip the fib."
      },
      "waitsee": {
       "label": "Smile and say, “Wait and see!”",
       "impact": "The surprise stays safe. You did not tell a fib. Yuki knows something fun is coming.",
       "next": "Now talk about something fun with Yuki.",
       "close": "Wait and see is true and kind."
      }
     }
    }
   }
  },
  {
   "id": "rumors-goalie",
   "title": "I never said that",
   "place": "Soccer field · Tuesday practice",
   "text": "While you’re tying your cleats, Amara jogs over. “Is it true you said Bella’s the reason we lost? She heard you called her the worst goalie in the league.” You never said anything like that. Across the field, Bella won’t look at you, and your stomach drops.",
   "ask": "Amara is waiting, and Bella is right over there. What do you do?",
   "alt": "On a soccer field, a teammate in a jersey asks a question with one hand out while you stand with your mouth open in shock.",
   "talk": "Has anyone ever said something about you that wasn’t true? What helped you set it straight?",
   "scene": {
    "bg": "field",
    "me": [
     "shock",
     "down"
    ],
    "them": [
     [
      "k12",
      "curious",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "settle",
     "kind": "strong",
     "act": "calm",
     "label": "Tell Amara, “I didn’t say that,” then go to Bella and tell her yourself",
     "impact": "Going straight to the person who got hurt is the fastest way to stop a false story. Bella hears it from you, not from someone else. She might still feel unsure for a bit, but most people can tell when you are being straight with them.",
     "next": "Keep it simple with Bella: “Someone said I called you the worst goalie. I didn’t, and I don’t think that. You stopped a lot of shots Saturday.”",
     "close": "The person a story hurts should hear the truth first."
    },
    {
     "id": "blame",
     "kind": "risky",
     "act": "yell",
     "label": "Say loudly, “That’s a lie! I bet Jonah made it up,” so the whole team hears",
     "impact": "Being blamed for something you didn’t say feels awful, and wanting to fight back makes sense. But guessing who started it can start a second story, this time about Jonah. Bella also still hasn’t heard the truth from you.",
     "next": "Take a breath and start again: “Sorry, I don’t know who said it. I just know I didn’t.” Then go talk to Bella.",
     "close": "You can clear your name without pointing at someone else."
    },
    {
     "id": "shrug",
     "kind": "mixed",
     "act": "walk",
     "label": "Mumble, “Whatever, I didn’t say that,” and go warm up",
     "impact": "You told the truth, and walking off kept things from getting bigger. But a quick “whatever” can sound like you don’t care. Bella still only has the story, and it may keep going around the team.",
     "next": "Before practice ends, find Bella and say, “I want you to know I never said that about you.”",
     "close": "A truth you mumble might not reach the person who needs it."
    }
   ],
   "levels": {
    "upper": {
     "text": "At soccer practice, Amara runs over. “Did you say Bella is the reason we lost? Bella heard you called her the worst goalie.” You never said that! Bella won’t look at you. Your stomach drops.",
     "ask": "Amara is waiting. What do you do?",
     "talk": "Has anyone said something about you that wasn’t true? What helped fix it?",
     "choices": {
      "settle": {
       "label": "Tell Amara, “I didn’t say that,” then go tell Bella yourself",
       "impact": "Going right to Bella stops the story fastest. She hears the truth from you, not from someone else. She might feel unsure for a bit, but she can tell you mean it.",
       "next": "Say to Bella, “I didn’t call you the worst goalie. I don’t think that. You made some great saves.”",
       "close": "The person a story hurts should hear the truth first."
      },
      "blame": {
       "label": "Shout, “That’s a lie! I bet Jonah made it up!”",
       "impact": "Being blamed for something you didn’t say feels awful. But guessing starts a new story about Jonah. And Bella still hasn’t heard the truth from you.",
       "next": "Try again: “Sorry, I don’t know who said it. I just know I didn’t.” Then go talk to Bella.",
       "close": "You can clear your name without blaming someone."
      },
      "shrug": {
       "label": "Mumble, “Whatever, I didn’t say that,” and go warm up",
       "impact": "You told the truth and stayed calm. But “whatever” can sound like you don’t care. Bella still believes the story.",
       "next": "Find Bella before practice ends. Say, “I never said that about you.”",
       "close": "Make sure the truth reaches the right person."
      }
     }
    },
    "early": {
     "title": "That’s not what I said",
     "text": "At soccer, Amara runs over. “Bella says you called her a bad goalie.” You did not say that! Bella looks sad.",
     "ask": "What do you do?",
     "talk": "Did someone ever say something about you that was not true?",
     "choices": {
      "settle": {
       "label": "Go to Bella and say, “I didn’t say that.”",
       "impact": "Bella hears the truth from you. She can feel better. The story stops.",
       "next": "Tell Bella, “You are a good goalie.”",
       "close": "Tell the truth to the person who is sad."
      },
      "blame": {
       "label": "Yell, “That’s a lie! Jonah said it!”",
       "impact": "It is hard when a story is not true. But you don’t know who said it. Now Jonah feels sad too.",
       "next": "Say, “Sorry. I don’t know who said it. I didn’t.”",
       "close": "Fix it without blaming someone."
      },
      "shrug": {
       "label": "Say, “Whatever,” and run off to play",
       "impact": "You stayed calm. That is good. But Bella still thinks you said it.",
       "next": "Go find Bella. Say, “I never said that.”",
       "close": "Make sure Bella hears the truth."
      }
     }
    }
   }
  },
  {
   "id": "rumors-pool",
   "title": "Why won’t Noor swim?",
   "place": "Cafeteria · lunch",
   "text": "Noor told only you that she never learned to swim and is dreading the class pool day. Today Noor is out, and Gemma leans across the lunch table. “Why does Noor keep saying she’ll be sick that day? You know, right?” Malik laughs, and everyone turns to you.",
   "ask": "The whole table is looking at you. What do you say?",
   "alt": "In a cafeteria at a lunch table, one classmate leans in curiously while another laughs, and you rub the back of your neck.",
   "talk": "What makes someone a person you can trust with something private? How do you show you are that kind of friend?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k3",
      "curious",
      "half"
     ],
     [
      "k11",
      "laugh",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "notmine",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “That’s Noor’s to tell, not mine,” and ask who’s bringing snacks to the pool",
     "impact": "You kept Noor’s trust and gave the table nothing to chew on. Changing the subject right away lets the moment pass without making it a big deal. If Noor finds out what you said, she’ll know her private things are safe with you.",
     "next": "Later, you could tell Noor, “People were asking about pool day. I didn’t say anything. Want help figuring out what to do?”",
     "close": "A friend’s private story is still theirs, even when they’re not in the room."
    },
    {
     "id": "tease",
     "kind": "mixed",
     "act": "joke",
     "label": "Grin and say, “Oh, I know. But my lips are sealed”",
     "impact": "You didn’t give away Noor’s secret, and that matters. But saying “I know” tells everyone there is a secret. Now Gemma and Malik may keep guessing, and their guesses could be worse than the truth.",
     "next": "Take the mystery out of it: “Honestly, it’s nothing to guess about. Ask Noor if you want to know.”",
     "close": "Hinting at a secret can spread it almost as fast as telling."
    },
    {
     "id": "explain",
     "kind": "risky",
     "act": "giveIn",
     "label": "Lean in and say, “Okay, but don’t tell anyone. She can’t swim”",
     "impact": "Everyone is waiting, and it feels good to be the one who knows. But Noor trusted you with something embarrassing. Once it’s out at the table, it can reach the whole grade before pool day, and Noor may not trust you with the next thing.",
     "next": "Be honest with Noor before she hears it from someone else: “I told the lunch table about swimming. I’m really sorry. That was yours to share.”",
     "close": "“Don’t tell anyone” rarely stops a secret once you’ve told it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Noor told only you that she can’t swim and is worried about pool day. Today Noor is out sick. At lunch, Gemma asks, “Why does Noor keep saying she’ll miss pool day? You know, right?” Malik laughs. Everyone looks at you.",
     "ask": "The whole table is waiting. What do you say?",
     "talk": "Who do you trust with private things? How do you show you can be trusted too?",
     "choices": {
      "notmine": {
       "label": "Say, “That’s Noor’s to tell, not mine,” and talk about pool snacks",
       "impact": "You kept Noor’s trust. Changing the subject lets the moment pass fast. Noor’s private things are safe with you.",
       "next": "Later, tell Noor, “People asked about pool day. I didn’t say anything. Want help with it?”",
       "close": "A friend’s story is still theirs when they’re not there."
      },
      "tease": {
       "label": "Grin and say, “Oh, I know. But I can’t tell”",
       "impact": "You didn’t tell Noor’s secret. That’s good. But now everyone knows there is a secret, and they may start guessing.",
       "next": "Try, “There’s nothing to guess about. Ask Noor if you want to know.”",
       "close": "Hinting at a secret can spread it too."
      },
      "explain": {
       "label": "Whisper, “Don’t tell anyone, but she can’t swim”",
       "impact": "It feels good to be the one who knows. But Noor trusted you. Soon the whole class may know, and she may stop telling you things.",
       "next": "Tell Noor yourself: “I told about the swimming. I’m really sorry.”",
       "close": "“Don’t tell anyone” rarely keeps a secret."
      }
     }
    },
    "early": {
     "title": "Noor’s pool worry",
     "place": "Snack table · morning",
     "text": "Noor told you she can’t swim yet. She is scared of pool day. Noor is not here today. Gemma asks, “Why is Noor scared of the pool?”",
     "ask": "What do you tell Gemma?",
     "talk": "Who do you tell your private things to?",
     "choices": {
      "notmine": {
       "label": "Say, “Ask Noor. That is her story.”",
       "impact": "You keep Noor’s secret. She can trust you. Gemma can ask Noor herself.",
       "next": "Then say, “Want to play a game?”",
       "close": "Noor’s story is Noor’s to tell."
      },
      "tease": {
       "label": "Say, “I know, but I can’t tell!”",
       "impact": "You kept the secret. Good! But now Gemma wants to guess. She may ask more kids.",
       "next": "Say, “It is nothing. Let’s play.”",
       "close": "Hints can spread a secret too."
      },
      "explain": {
       "label": "Whisper, “Noor can’t swim yet.”",
       "impact": "You wanted to help Gemma know. But Noor told only you. She may feel sad.",
       "next": "Tell Noor, “I told your secret. I’m sorry.”",
       "close": "Keep a friend’s secret safe."
      }
     }
    }
   }
  },
  {
   "id": "rumors-piano",
   "title": "Rosa’s news to tell",
   "place": "Kitchen · after dinner",
   "text": "Your big sister Rosa told you she wants to quit piano, but she asked you to keep quiet until she’s ready. Now you’re drying dishes, and Dad hands you a plate. “Rosa seems quiet lately. Has she said anything to you about piano?” Your hands slow down on the towel.",
   "ask": "Dad is looking at you, waiting. What do you say?",
   "alt": "In a kitchen, Dad asks a question with one hand out while you stand thinking with a hand on your chin.",
   "talk": "Has someone in your family ever told you something they weren’t ready to share yet? How did you handle it?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "chin"
    ],
    "them": [
     [
      "dad",
      "curious",
      "half"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "nothing",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Nope, she hasn’t said anything,” and keep drying",
     "impact": "You want to protect Rosa, and that is a loyal thing to want. But Dad is likely to find out soon, and then he’ll know you told him something untrue. Keeping a sister’s secret doesn’t have to mean lying to a parent.",
     "next": "Go back to Dad before bed: “I wasn’t straight with you. Rosa did tell me something, but it’s hers to say. Can you ask her?”",
     "close": "You can protect a secret without saying something false."
    },
    {
     "id": "blurt",
     "kind": "mixed",
     "act": "honest",
     "label": "Say, “She wants to quit. Please don’t tell her I told you”",
     "impact": "You didn’t lie to Dad, and that matters. But Rosa wanted to tell him in her own way, and now she won’t get that chance. She might feel hurt, and it puts you in the middle of their talk.",
     "next": "Tell Rosa tonight, before Dad brings it up: “Dad asked me, and I told him. I’m sorry. I should have sent him to you.”",
     "close": "Being honest and being trusted both matter. You can keep both."
    },
    {
     "id": "askher",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “She told me something, but it’s hers to tell. Can you ask her?”",
     "impact": "This is honest with Dad and keeps Rosa’s trust at the same time. Dad learns there is something to talk about, and Rosa still gets to say it in her own words. You don’t have to pick between them.",
     "next": "Give Rosa a heads-up: “Dad asked about piano. I didn’t tell him, but he’s going to ask you. It might be a good time.”",
     "close": "“It’s theirs to tell” is honest and kind at the same time."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your big sister Rosa told you she wants to quit piano. She asked you to wait until she tells Dad herself. Now you are drying dishes. Dad asks, “Rosa seems quiet. Has she said anything to you about piano?”",
     "ask": "Dad is waiting. What do you say?",
     "talk": "Has someone in your family told you something they weren’t ready to share? What did you do?",
     "choices": {
      "nothing": {
       "label": "Say, “Nope, she hasn’t said anything,” and keep drying",
       "impact": "You want to protect Rosa, and that is loyal. But Dad will probably find out soon. Then he’ll know you told him something untrue.",
       "next": "Go back to Dad: “Rosa did tell me something, but it’s hers to say. Can you ask her?”",
       "close": "You can keep a secret without saying something false."
      },
      "blurt": {
       "label": "Say, “She wants to quit. Don’t tell her I told you”",
       "impact": "You were honest with Dad. But Rosa wanted to tell him herself. Now she may feel hurt, and you are stuck in the middle.",
       "next": "Tell Rosa tonight: “Dad asked, and I told him. I’m sorry.”",
       "close": "Being honest and being trusted both matter."
      },
      "askher": {
       "label": "Say, “She told me something, but it’s hers to tell. Can you ask her?”",
       "impact": "You are honest with Dad and you keep Rosa’s trust. Dad knows to talk to her. Rosa still gets to say it her own way.",
       "next": "Tell Rosa, “Dad asked about piano. I didn’t tell, but he will ask you.”",
       "close": "“It’s theirs to tell” is honest and kind."
      }
     }
    },
    "early": {
     "text": "Your big sister Rosa wants to stop piano. She told only you. She will tell Dad soon. Now Dad asks you, “Did Rosa say something about piano?”",
     "ask": "What do you tell Dad?",
     "talk": "Did your brother or sister ever tell you a secret?",
     "choices": {
      "nothing": {
       "label": "Say, “No. She didn’t say anything.”",
       "impact": "You want to help Rosa. But that is not true. Dad will find out later.",
       "next": "Tell Dad, “I said no, but that was not true. Ask Rosa.”",
       "close": "Keep the secret, but don’t fib."
      },
      "blurt": {
       "label": "Say, “She wants to stop piano!”",
       "impact": "That is true. But Rosa wanted to tell Dad. Now she can’t.",
       "next": "Tell Rosa, “I told Dad. I’m sorry.”",
       "close": "Let people tell their own news."
      },
      "askher": {
       "label": "Say, “Ask Rosa. It’s her news.”",
       "impact": "That is true. Rosa still gets to tell it. Dad knows to talk to her.",
       "next": "Tell Rosa, “Dad wants to talk to you.”",
       "close": "Her news is hers to tell."
      }
     }
    }
   }
  },
  {
   "id": "rumors-newkid",
   "title": "What they say about Oskar",
   "place": "Art room · third period",
   "text": "Oskar started at your school on Monday, and today he’s at your art table. Zara leans over and whispers, “I heard he had to leave his old school for always being in trouble.” Oskar is quietly mixing paint. Suddenly you feel uneasy sitting next to him.",
   "ask": "Oskar is right beside you. What do you do?",
   "alt": "In a classroom, a classmate whispers with one hand out while a quiet new student stands nearby, and you look unsure.",
   "talk": "What would you want people to do if a story about you got to a new place before you did?",
   "scene": {
    "bg": "classroom",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k9",
      "talk",
      "half"
     ],
     [
      "k4",
      "neutral",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "sayhi",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Tell Zara, “We don’t really know that,” then ask Oskar if he wants to share your paint",
     "impact": "You don’t argue with Zara or make a speech, but you don’t take the story either. Talking to Oskar lets you find out who he is for yourself. New kids often have stories follow them that aren’t true, and a friendly start can mean a lot.",
     "next": "Ask Oskar something easy, like “What did you like doing at your old school?” Then make up your own mind about him.",
     "close": "Get to know a person before you decide you know them."
    },
    {
     "id": "askhim",
     "kind": "risky",
     "act": "ask",
     "to": 1,
     "label": "Turn and ask, “Hey Oskar, is it true you got kicked out of your old school?”",
     "impact": "Wanting to know the truth makes sense, and asking him seems more fair than guessing. But asking in front of the table puts Oskar on the spot during his first week. Whatever he says, more people now know the story.",
     "next": "If you want to know him, start fresh with a friendlier question: “Sorry, that was a weird thing to ask. How do you like it here so far?”",
     "close": "A question can spread a rumor too."
    },
    {
     "id": "steerclear",
     "kind": "mixed",
     "act": "ignore",
     "to": 1,
     "label": "Say nothing, but scoot your stuff away and keep to your side of the table",
     "impact": "You didn’t repeat the story, and being careful around someone new can feel safer. But Oskar can probably tell you’re keeping your distance, and he may not know why. A story you never checked is now deciding how you treat him.",
     "next": "Give him one real chance. Next art class, try a simple “Hey, nice colors” and see who he actually is.",
     "close": "Don’t let a story you heard do your thinking for you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Oskar is new this week, and today he sits at your art table. Zara whispers, “I heard he had to leave his old school for being in trouble all the time.” Oskar is quietly mixing paint. Now you feel unsure about him.",
     "ask": "Oskar is right next to you. What do you do?",
     "talk": "What if a story about you got to a new school before you did? What would you want people to do?",
     "choices": {
      "sayhi": {
       "label": "Tell Zara, “We don’t know that,” then offer Oskar some of your paint",
       "impact": "You don’t take the story, and you don’t make a big deal of it. Talking to Oskar helps you learn who he really is. A friendly start means a lot to a new kid.",
       "next": "Ask him something easy, like “What did you like at your old school?”",
       "close": "Get to know a person before you decide about them."
      },
      "askhim": {
       "label": "Ask, “Oskar, is it true you got kicked out of your old school?”",
       "impact": "Wanting the truth makes sense. But asking in front of everyone puts Oskar on the spot. Now even more kids know the story.",
       "next": "Start over: “Sorry, that was a weird question. Do you like it here so far?”",
       "close": "A question can spread a rumor too."
      },
      "steerclear": {
       "label": "Say nothing, but move your things away from Oskar",
       "impact": "You didn’t repeat the story. But Oskar can tell you are pulling away, and he doesn’t know why. The story is deciding for you.",
       "next": "Give him a real chance next time. Say, “Hey, nice colors.”",
       "close": "Don’t let a story do your thinking."
      }
     }
    },
    "early": {
     "text": "Oskar is new in your class. He sits by you at art. Zara whispers, “I heard Oskar is a mean kid.” Oskar is quietly painting a boat.",
     "ask": "What do you do?",
     "talk": "How can you help a new kid feel welcome?",
     "choices": {
      "sayhi": {
       "label": "Say, “Hi Oskar! Want some of my paint?”",
       "impact": "Oskar feels welcome. You did not pass on the story. Now you can see what he is like.",
       "next": "Ask him, “What do you like to paint?”",
       "close": "Get to know a kid yourself."
      },
      "askhim": {
       "label": "Ask, “Oskar, are you a mean kid?”",
       "impact": "You want to know the truth. But that question can hurt. Oskar feels sad on his new day.",
       "next": "Say, “Sorry. Do you want to paint with me?”",
       "close": "Some questions can hurt."
      },
      "steerclear": {
       "label": "Move your paint away from Oskar",
       "impact": "You did not say the story. But Oskar sees you move away. He feels left out.",
       "next": "Next time, say hi to Oskar.",
       "close": "Find out for yourself."
      }
     }
    }
   }
  },
  {
   "id": "rumors-sleepover",
   "title": "Stories about Hana",
   "place": "Lucia’s bedroom · Saturday night",
   "text": "It’s late at Lucia’s sleepover. Lucia tells how Hana cried at the fourth grade play when her costume ripped, and Ines laughs so hard she snorts. Hana couldn’t come tonight. “You’ve known her forever,” Lucia says. “Your turn. Tell us a good one.”",
   "ask": "Lucia and Ines are waiting for your story. What do you do?",
   "alt": "In a bedroom at night, two friends laugh together while you smile and rub the back of your neck.",
   "talk": "Why is it so easy to laugh about someone who isn’t there? What is a fun way to change the subject?",
   "scene": {
    "bg": "room",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "k1",
      "laugh",
      "down"
     ],
     [
      "k7",
      "laugh",
      "down"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "addone",
     "kind": "risky",
     "act": "giveIn",
     "label": "Tell them about the time Hana got lost at the mall and cried for her mom",
     "impact": "The laughing feels warm, and you don’t want to be the one who spoils it. But Hana told you about that day as a friend. Stories from sleepovers often get back to the person, and she might wonder what else you’ve said.",
     "next": "Pull it back before it travels: “Actually, that wasn’t mine to tell. Can we keep it between us? Let’s play something.”",
     "close": "A laugh at a friend’s expense usually costs more later."
    },
    {
     "id": "ownstory",
     "kind": "strong",
     "act": "joke",
     "label": "Say, “I’ve got a better one, about me,” and tell them your most embarrassing moment",
     "impact": "You keep the fun going without spending Hana’s stories. Laughing at yourself is a generous move, and it tends to shift the game for everyone. Lucia and Ines may start sharing their own stories too.",
     "next": "If it drifts back to Hana, try, “Let’s save Hana stories for when she’s here to laugh too.”",
     "close": "The best stories to tell are your own."
    },
    {
     "id": "laughalong",
     "kind": "mixed",
     "act": "silent",
     "label": "Laugh a little, say “I can’t think of one,” and let them keep going",
     "impact": "You didn’t add a story about Hana, and that protects her. But the laughing at her goes on, and it can feel like you’re part of it. It may be hard to look Hana in the eye on Monday.",
     "next": "Give the night a new direction: “Okay, my turn to pick. Let’s do the hardest would-you-rather questions we can think of.”",
     "close": "Changing the game can be kinder than staying quiet."
    }
   ],
   "levels": {
    "upper": {
     "text": "At Lucia’s sleepover, everyone is giggling in sleeping bags. Lucia tells how Hana cried at the school play when her costume ripped. Ines laughs and laughs. Hana isn’t here tonight. Lucia says, “You know her best. Your turn!”",
     "ask": "Lucia and Ines are waiting. What do you do?",
     "talk": "Why is it easy to laugh about someone who isn’t there? How could you change the game?",
     "choices": {
      "addone": {
       "label": "Tell them about when Hana got lost at the store and cried",
       "impact": "The laughing feels fun, and you don’t want to spoil it. But Hana told you that as a friend. Stories like this often get back to the person.",
       "next": "Stop it now: “Actually, that wasn’t mine to tell. Let’s play something.”",
       "close": "Laughing at a friend can cost more later."
      },
      "ownstory": {
       "label": "Say, “I have a better one, about me!” and tell something silly you did",
       "impact": "The fun keeps going, and Hana is left out of it. Laughing at yourself is a kind move. Lucia and Ines may tell their own stories too.",
       "next": "If they go back to Hana, say, “Let’s save Hana stories for when she’s here.”",
       "close": "The best stories to tell are your own."
      },
      "laughalong": {
       "label": "Laugh a little, say “I can’t think of one,” and let them go on",
       "impact": "You didn’t add a story, and that helps Hana. But the laughing at her keeps going. It can feel like you’re part of it.",
       "next": "Change the game: “My turn to pick. Let’s play would-you-rather!”",
       "close": "Changing the game can be kinder than staying quiet."
      }
     }
    },
    "early": {
     "title": "Funny stories about Hana",
     "place": "Lucia’s room · playdate",
     "text": "You are at Lucia’s house. Lucia laughs, “Hana cried at the school play!” Ines laughs too. Hana is not here. Lucia says, “Tell a funny one about Hana!”",
     "ask": "What do you do?",
     "talk": "What is a fun story you can tell about yourself?",
     "choices": {
      "addone": {
       "label": "Tell how Hana got lost at the store",
       "impact": "You want to join the fun. But Hana is not here. She would feel sad if she knew.",
       "next": "Say, “Oops. That is Hana’s story. Let’s play.”",
       "close": "Don’t laugh at a friend who is not there."
      },
      "ownstory": {
       "label": "Tell a silly story about yourself instead",
       "impact": "Everyone laughs. Nobody gets hurt. Hana’s stories stay safe.",
       "next": "Then say, “Now you tell a silly one about you!”",
       "close": "Your own silly stories are the best."
      },
      "laughalong": {
       "label": "Laugh a little and say nothing",
       "impact": "You did not tell a story. That is good. But they keep laughing at Hana.",
       "next": "Say, “Let’s play a new game!”",
       "close": "You can change the game."
      }
     }
    }
   }
  },
  {
   "id": "rumors-gate",
   "title": "Tall tales at the gate",
   "place": "School gate · first week",
   "text": "You’re dropping your little brother Leo at his school before your own bus. An older kid, Dante, grins at him. “You got Mr. Price? He makes you stay in from recess if you get one answer wrong.” Dante’s friends crack up. Leo grips your sleeve, his chin wobbling.",
   "ask": "Leo is looking up at you. What do you do?",
   "alt": "At a school gate, an older kid smirks with his arms crossed while your little brother hugs himself, looking worried.",
   "talk": "Did anyone ever tell you a made-up story to scare or tease you? What did you wish someone had said?",
   "scene": {
    "bg": "gate",
    "me": [
     "firm",
     "comfort"
    ],
    "them": [
     [
      "k2",
      "smirk",
      "crossed"
     ],
     [
      "k5",
      "worried",
      "hug"
     ]
    ]
   },
   "choices": [
    {
     "id": "addon",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh with them and add, “And he has eyes in the back of his head, Leo”",
     "impact": "Teasing a little brother is an old habit, and joining the joke feels easy with big kids watching. But Leo doesn’t know it’s made up. He might spend the whole day worried, and next time he may not trust you to tell him the truth.",
     "next": "Fix it before he walks in: “Leo, I was kidding. So was Dante. None of that is true.”",
     "close": "To a little kid, a big kid’s joke can sound like a fact."
    },
    {
     "id": "snap",
     "kind": "mixed",
     "act": "yell",
     "to": 0,
     "label": "Snap, “Cut it out, Dante, that’s so mean!” and pull Leo away",
     "impact": "Standing up for your brother is a good instinct, and Dante now knows Leo has backup. But you never told Leo the story was made up. He may walk in still believing it, and a sharp answer could make Dante push back harder tomorrow.",
     "next": "Crouch down before Leo goes in: “What Dante said isn’t true. Mr. Price waved at us at open house, remember? You can ask him about recess.”",
     "close": "Sticking up for someone works best with the truth attached."
    },
    {
     "id": "settrue",
     "kind": "strong",
     "act": "help",
     "to": 1,
     "label": "Kneel down and tell Leo, “That’s just a story big kids tell. It’s not true”",
     "impact": "Leo needs the truth from someone he trusts, and you are that person. A calm voice helps him settle more than an argument with Dante would. Big kids often stop a joke when it stops getting a reaction.",
     "next": "Give him something real to hold on to: “Mr. Price smiled at us at open house. If you’re worried, ask him how recess works.”",
     "close": "The truth sounds best from someone who loves you."
    }
   ],
   "levels": {
    "upper": {
     "text": "You walk your little brother Leo to his school gate. An older kid named Dante grins at him. “Mr. Price makes you miss recess if you get one answer wrong.” Dante’s friends laugh. Leo grabs your sleeve and looks like he might cry.",
     "ask": "Leo is looking up at you. What do you do?",
     "talk": "Did someone ever tell you a made-up story to tease you? What did you wish someone said?",
     "choices": {
      "addon": {
       "label": "Laugh and add, “And he has eyes in the back of his head!”",
       "impact": "Joining the joke feels easy with big kids watching. But Leo doesn’t know it’s made up. He might worry all day and stop trusting what you tell him.",
       "next": "Fix it now: “Leo, I was kidding. So was Dante. None of that is true.”",
       "close": "To a little kid, a joke can sound like a fact."
      },
      "snap": {
       "label": "Snap, “Stop it, Dante, that’s mean!” and pull Leo away",
       "impact": "Sticking up for Leo is a good thing. But you never told him the story was false. He may go in still scared, and Dante might tease more tomorrow.",
       "next": "Tell Leo, “That isn’t true. Mr. Price waved at us at open house, remember?”",
       "close": "Sticking up for someone works best with the truth."
      },
      "settrue": {
       "label": "Kneel down and tell Leo, “That’s just a story. It isn’t true”",
       "impact": "Leo needs the truth from someone he trusts. Your calm voice helps him feel better. Big kids often stop when the joke gets no reaction.",
       "next": "Add, “Mr. Price smiled at us at open house. You can ask him about recess.”",
       "close": "The truth sounds best from someone who cares."
      }
     }
    },
    "early": {
     "text": "You walk your little brother Leo to school. A big kid named Dante says, “Your teacher is super mean!” Dante laughs. Leo holds your hand tight. He looks scared.",
     "ask": "What do you do?",
     "talk": "What can you say when someone tells a story to tease you?",
     "choices": {
      "addon": {
       "label": "Laugh and say, “Yeah, super mean!”",
       "impact": "You were just being silly. But Leo thinks it is true. Now he is more scared.",
       "next": "Tell Leo, “I was joking. It is not true.”",
       "close": "Little kids believe what big kids say."
      },
      "snap": {
       "label": "Yell, “Stop it, Dante!” and pull Leo away",
       "impact": "You stood up for Leo. That is good. But Leo still thinks his teacher is mean.",
       "next": "Tell Leo, “That was not true. Your teacher is nice.”",
       "close": "Tell the truth when you stand up for someone."
      },
      "settrue": {
       "label": "Hug Leo and say, “That is not true.”",
       "impact": "Leo hears the truth from you. He can feel safe again. Now he can go in calm.",
       "next": "Say, “Your teacher waved at us. She is nice.”",
       "close": "Your kind words help Leo feel brave."
      }
     }
    }
   }
  },
  {
   "id": "rumors-moving",
   "title": "Overheard through the door",
   "place": "Living room · Sunday evening",
   "text": "Walking past the kitchen, you hear Mom on the phone with Bilal’s mom. “So you might really be moving this summer? Does Bilal know yet?” Bilal is your best friend next door, and he hasn’t said a word. Your chest goes tight. Then Mom walks in and sees your face.",
   "ask": "Mom is right here, and Bilal is next door. What do you do?",
   "alt": "In a living room, Mom looks at you with a caring face while you hug your own arms, looking worried.",
   "talk": "Have you ever overheard grown-up news that wasn’t meant for you? What did you do with it?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "worried",
     "hug"
    ],
    "them": [
     [
      "mom",
      "caring",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "runover",
     "kind": "risky",
     "act": "ask",
     "to": "solo",
     "label": "Run next door and ask Bilal, “Are you guys moving? I heard my mom say so”",
     "impact": "Big news about your best friend is hard to hold for even a minute, and you want answers. But Bilal’s parents may not have told him yet. Hearing it from you first could upset him, and it’s news his family gets to share in their own way.",
     "next": "If it’s already out, be honest with both moms: “I heard on the phone and asked Bilal. I’m sorry. I didn’t think first.”",
     "close": "News about a family belongs to that family first."
    },
    {
     "id": "askmom",
     "kind": "strong",
     "act": "tell",
     "label": "Say, “Mom, I heard you on the phone. Is Bilal moving? Am I allowed to know?”",
     "impact": "Mom can tell you what is really happening, which may be less certain than it sounded. She can also tell you whether Bilal knows yet. And you don’t have to carry such big news alone.",
     "next": "Ask Mom, “What should I do if Bilal brings it up?” Then let Bilal’s family share it when they’re ready.",
     "close": "When news isn’t yours, the right person to ask is the one who shared it."
    },
    {
     "id": "stew",
     "kind": "mixed",
     "act": "worry",
     "label": "Say, “Nothing’s wrong,” go to your room, and keep it all to yourself",
     "impact": "You kept Bilal’s family news private, and that is respectful. But now you’re carrying a big worry by yourself, maybe for something that isn’t even settled. You might start avoiding Bilal without meaning to.",
     "next": "Tomorrow, tell Mom, “I heard part of your call. Can we talk about it?” She can help you sort out what’s true.",
     "close": "Keeping news private doesn’t mean you have to worry alone."
    }
   ],
   "levels": {
    "upper": {
     "text": "You hear Mom on the phone with Bilal’s mom. “So you might be moving this summer? Does Bilal know yet?” Bilal lives next door. He is your best friend, and he hasn’t said anything. Your chest feels tight. Then Mom walks in.",
     "ask": "Mom sees your face. What do you do?",
     "talk": "Have you ever heard grown-up news that wasn’t meant for you? What did you do?",
     "choices": {
      "runover": {
       "label": "Run next door and ask Bilal, “Are you moving? My mom said so”",
       "impact": "Big news about a best friend is hard to hold. But Bilal’s parents may not have told him yet. Hearing it from you first could upset him.",
       "next": "Tell both moms, “I heard the phone call and asked Bilal. I’m sorry.”",
       "close": "A family gets to share its own news first."
      },
      "askmom": {
       "label": "Say, “Mom, I heard you on the phone. Is Bilal moving?”",
       "impact": "Mom can tell you what is really going on. It may be less sure than it sounded. And you don’t have to hold a big worry alone.",
       "next": "Ask, “What should I do if Bilal talks about it?” Let his family tell him first.",
       "close": "Ask the person who shared the news."
      },
      "stew": {
       "label": "Say, “Nothing’s wrong,” and go to your room to worry",
       "impact": "You kept the news private, and that is respectful. But you are carrying a big worry alone. You might start avoiding Bilal.",
       "next": "Tomorrow, tell Mom, “I heard part of your call. Can we talk?”",
       "close": "You don’t have to worry alone."
      }
     }
    },
    "early": {
     "text": "You hear Mom on the phone. She says Bilal might move away. Bilal is your friend next door. He did not tell you. You feel sad and worried.",
     "ask": "Mom comes in. What do you do?",
     "talk": "What do you do when you feel worried?",
     "choices": {
      "runover": {
       "label": "Run to Bilal and ask, “Are you moving?”",
       "impact": "You want to know. But Bilal may not know yet. He might get upset.",
       "next": "Tell Mom, “I asked Bilal. I’m sorry.”",
       "close": "Let a family tell its own news."
      },
      "askmom": {
       "label": "Ask Mom, “Is Bilal moving away?”",
       "impact": "Mom can tell you what is true. She can help you feel better. You are not alone.",
       "next": "Ask Mom, “What can I say to Bilal?”",
       "close": "Ask a grown-up about big news."
      },
      "stew": {
       "label": "Go to your room and say nothing",
       "impact": "You did not tell Bilal. That is good. But you feel worried all alone.",
       "next": "Tell Mom, “I heard your call. I feel sad.”",
       "close": "You don’t have to worry alone."
      }
     }
    }
   }
  },
  {
   "id": "rumors-audition",
   "title": "It got out because of me",
   "place": "Library · lunch period",
   "text": "Safiya asked you to keep it quiet that she’s trying out for the lead in the play. On Friday you mentioned it to Maya. Now Safiya finds you in the library, her face tight. “Three people asked me about my audition today. Did you tell anyone?” Your ears start to burn.",
   "ask": "Safiya is waiting for an answer. What do you say?",
   "alt": "In a library, a friend in a hijab stands with her hands on her hips, looking hurt, while you hold your head.",
   "talk": "Have you ever let something slip that you meant to keep? What helped you make it right?",
   "scene": {
    "bg": "library",
    "me": [
     "regret",
     "headHold"
    ],
    "them": [
     [
      "k6",
      "hurt",
      "hip"
     ]
    ]
   },
   "choices": [
    {
     "id": "ownit",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “Yes. I told Maya. I’m really sorry, and I shouldn’t have”",
     "impact": "It’s hard to admit, and Safiya may still be upset for a while. But a straight answer with no excuses shows you take her trust seriously. Friendships often get through a mistake like this when the apology is real.",
     "next": "Ask what would help: “Do you want me to tell Maya to stop passing it on?” Then keep the next thing she tells you completely to yourself.",
     "close": "Owning a slip is the first step to being trusted again."
    },
    {
     "id": "deny",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “No way! Maybe someone saw your name on the sign-up sheet”",
     "impact": "Admitting it is embarrassing, and the excuse is right there. But if Maya mentions where she heard it, Safiya learns two things at once. That you told, and that you lied about it, and the second one hurts more.",
     "next": "Go back to her today: “I wasn’t honest before. I did tell Maya. I’m sorry, for both things.”",
     "close": "A cover story usually makes the first mistake bigger."
    },
    {
     "id": "shift",
     "kind": "mixed",
     "act": "calm",
     "label": "Say, “I only told Maya. She’s the one who must have spread it”",
     "impact": "You told the truth, and that is a real start. But pointing at Maya makes it sound like it isn’t really on you. Safiya trusted you, not Maya, so the apology she’s waiting for is yours.",
     "next": "Drop the “only” and the blame: “I told Maya, and that’s on me. I’m sorry. I’ll be more careful.”",
     "close": "An apology works best without a “but” attached."
    }
   ],
   "levels": {
    "upper": {
     "text": "Safiya told you she’s trying out for the lead in the school play. She asked you to keep it quiet. But you told Maya. Now Safiya finds you in the library. “Three kids asked me about it today. Did you tell anyone?” Your ears burn.",
     "ask": "Safiya is waiting. What do you say?",
     "talk": "Have you ever let a secret slip by mistake? What helped you make it right?",
     "choices": {
      "ownit": {
       "label": "Say, “Yes, I told Maya. I’m really sorry. I shouldn’t have”",
       "impact": "It’s hard to admit. Safiya may stay upset for a while. But a real apology with no excuses shows you care about her trust.",
       "next": "Ask, “Do you want me to ask Maya to stop telling people?” Then keep her next secret safe.",
       "close": "Owning a mistake is how trust starts to grow back."
      },
      "deny": {
       "label": "Say, “No way! Maybe someone saw the sign-up sheet”",
       "impact": "Admitting it feels embarrassing. But if Maya says where she heard it, Safiya learns you told and that you lied. The lie may hurt more.",
       "next": "Go back today: “I wasn’t honest. I did tell Maya. I’m sorry for both.”",
       "close": "A cover story makes the mistake bigger."
      },
      "shift": {
       "label": "Say, “I only told Maya. She must have told everyone”",
       "impact": "You told the truth, and that is a start. But blaming Maya makes it sound like it isn’t your fault. Safiya trusted you.",
       "next": "Try again: “I told Maya, and that’s on me. I’m sorry.”",
       "close": "A sorry works best without a “but.”"
      }
     }
    },
    "early": {
     "title": "Oops, I told",
     "text": "Safiya wants to sing in the class show. She said, “Shh, it’s a secret.” But you told Maya. Now Safiya asks, “Did you tell?” She looks upset.",
     "ask": "What do you say?",
     "talk": "What do you say when you make a mistake?",
     "choices": {
      "ownit": {
       "label": "Say, “Yes. I told Maya. I’m sorry.”",
       "impact": "It is hard to say. But it is true. Safiya can see your sorry is real.",
       "next": "Say, “I will keep your next secret.”",
       "close": "Saying sorry helps fix a mistake."
      },
      "deny": {
       "label": "Say, “No, I didn’t tell!”",
       "impact": "You don’t want Safiya mad. But that is a fib. If she finds out, she feels worse.",
       "next": "Say, “I did tell. I’m sorry I fibbed.”",
       "close": "The truth is better than a fib."
      },
      "shift": {
       "label": "Say, “Maya told. Not me!”",
       "impact": "Maya did tell more kids. But you told Maya first. Safiya is still sad.",
       "next": "Say, “I told Maya first. I’m sorry.”",
       "close": "Say sorry for your part."
      }
     }
    }
   }
  }
 ]
});
