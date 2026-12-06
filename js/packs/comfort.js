/* ChoiceLabs — Grief and comfort (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js comfort */
CRData.pack({
 "topic": "comfort",
 "scenarios": [
  {
   "id": "comfort-hymn",
   "title": "Grandma’s favorite song",
   "place": "Church · Sunday morning",
   "verse": {
    "ref": "Matthew 5:4",
    "usfm": "MAT.5.4"
   },
   "text": "It’s your first Sunday back at church since Grandma’s funeral. The band starts the song she always sang the loudest. Your throat gets tight and your eyes sting. Dad, standing right next to you, has stopped singing too.",
   "ask": "The song keeps going. What do you do?",
   "alt": "In a church under soft light, your dad stands close with a hand on your shoulder while you hug your arms.",
   "talk": "When have sad feelings shown up at a surprising time for you? Who has let you be sad with them?",
   "adult": "dad",
   "scene": {
    "bg": "church",
    "me": [
     "sad",
     "hug"
    ],
    "them": [
     [
      "dad",
      "sad",
      "comfort"
     ]
    ],
    "extra": "light"
   },
   "choices": [
    {
     "id": "slip",
     "kind": "risky",
     "act": "hide",
     "label": "Slip out to the bathroom and wait there until the song is over",
     "impact": "Needing a minute alone makes sense, especially when tears come in front of people. But hiding until it passes can teach you that sadness has to be kept secret. And Dad, who misses his mom too, is left standing there by himself.",
     "next": "If you need to step out, whisper to Dad first: “I miss her. I need a minute.” Then come back and sit close to him.",
     "close": "Tears for someone you love are nothing to hide."
    },
    {
     "id": "louder",
     "kind": "mixed",
     "act": "silent",
     "label": "Blink hard, sing louder, and act like everything is fine",
     "impact": "You stayed, and that takes effort. But pushing tears down uses a lot of energy, and the sadness usually comes back later, often at a harder time. Dad also can’t tell that you are hurting too.",
     "next": "After church, tell Dad, “That was Grandma’s song. It was hard to sing.” You might find out he felt the same way.",
     "close": "You don’t have to be strong all the time."
    },
    {
     "id": "lean",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Lean against Dad, whisper, “This was Grandma’s song,” and let the tears come",
     "impact": "Crying right where you are is honest about how much you loved her. Dad can put his arm around you, and the two of you get to miss her together. Church is a place where sad people belong, and God is close to them.",
     "next": "After church, ask Dad to tell you one story about Grandma singing. Maybe you can sing her song together at home this week.",
     "close": "God stays close to people who are sad."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s your first Sunday at church since Grandma’s funeral. The band starts the song she always sang the loudest. Your throat gets tight and your eyes sting. Dad, right next to you, has stopped singing too.",
     "ask": "The song keeps going. What do you do?",
     "talk": "When have sad feelings surprised you? Who lets you be sad with them?",
     "choices": {
      "slip": {
       "label": "Go to the bathroom and wait there until the song ends",
       "impact": "Wanting a minute alone makes sense. But hiding can make you think sad feelings must be a secret. Dad misses his mom too, and now he stands there alone.",
       "next": "If you need a break, whisper to Dad first: “I miss her.” Then come back and sit close to him.",
       "close": "Tears for someone you love are nothing to hide."
      },
      "louder": {
       "label": "Blink hard, sing louder, and act like you are fine",
       "impact": "You stayed, and that takes effort. But pushing tears down is tiring, and the sad feeling often comes back later. Dad can’t tell that you are hurting too.",
       "next": "After church, tell Dad, “That was Grandma’s song. It was hard to sing.” He might feel the same way.",
       "close": "You don’t have to act strong all the time."
      },
      "lean": {
       "label": "Lean on Dad, whisper, “This was Grandma’s song,” and let yourself cry",
       "impact": "Crying shows how much you loved her. Dad can hug you, and you get to miss her together. Sad people belong at church, and God is close to them.",
       "next": "After church, ask Dad for a story about Grandma singing. Sing her song together at home this week.",
       "close": "God stays close to people who are sad."
      }
     }
    },
    "early": {
     "text": "You are at church with Dad. They sing Grandma’s favorite song. Grandma died last month. Your eyes fill with tears. Dad stops singing too.",
     "ask": "The song keeps going. What do you do?",
     "talk": "When do you miss someone? Who can you be sad with?",
     "choices": {
      "slip": {
       "label": "Run to the bathroom and hide there",
       "impact": "You want to be alone. That makes sense. But Dad is sad too, and now he is by himself.",
       "next": "Tell Dad, “I miss Grandma.” Then sit close to him.",
       "close": "It is okay to cry for Grandma."
      },
      "louder": {
       "label": "Sing extra loud and act happy",
       "impact": "You stay, and that is good. But the sad feeling is still inside. Dad does not know you are sad too.",
       "next": "After church, tell Dad, “That song made me sad.”",
       "close": "You don’t have to act happy."
      },
      "lean": {
       "label": "Lean on Dad and let yourself cry",
       "impact": "Dad hugs you. You miss Grandma together. God is close to you when you are sad.",
       "next": "Ask Dad to tell you a story about Grandma.",
       "close": "God is close when you are sad."
      }
     }
    },
    "high": {
     "text": "It’s your first Sunday back since Grandma’s funeral. Halfway through worship, the band starts the song she always sang off-key and louder than anyone in the room. Your throat closes up and your eyes start to burn. Beside you, Dad has stopped singing and is staring at the floor.",
     "ask": "The song keeps going. What do you do?",
     "talk": "When has grief caught you off guard? Who in your life has made it safe to be sad in front of them?",
     "choices": {
      "slip": {
       "label": "Duck out to the restroom and stay there until the song is safely over",
       "impact": "Needing a minute is completely understandable, especially when tears show up in public. But hiding every time teaches you that grief has to stay private. And Dad, who just lost his mother, ends up standing through her song alone.",
       "next": "If you do need air, whisper to Dad first: “I miss her. I’ll be right back.” Then come back and sit close to him.",
       "close": "Grief isn’t something to be embarrassed about."
      },
      "louder": {
       "label": "Clench your jaw, sing louder, and hold it together until the set ends",
       "impact": "You stayed in the room, and that takes effort. But holding back tears takes real energy, and grief that gets pushed down usually resurfaces later at a worse moment. Dad also has no idea you are hurting right alongside him.",
       "next": "On the drive home, tell Dad, “That was Grandma’s song. I almost lost it.” He may have been fighting the same thing.",
       "close": "Holding it together is not the same as being okay."
      },
      "lean": {
       "label": "Lean into Dad, whisper, “This was her song,” and stop fighting the tears",
       "impact": "Letting yourself cry is honest about how much she meant to you. Dad gets to put his arm around you, and the two of you grieve her together instead of side by side. A worship service is exactly where sad people belong, and God draws near to them.",
       "next": "After church, ask Dad for one story about Grandma you have never heard. Consider asking the band if you can sing her song again sometime.",
       "close": "God is near to those who mourn."
      }
     }
    },
    "adult": {
     "text": "Your grandmother died last month at ninety-one, and this is your first Sunday back. You drove Dad to church, since he hasn’t wanted to go alone. Halfway through worship, the band starts her favorite song, the one she sang louder than anyone. Your throat tightens. Beside you, Dad, who just lost his mother, has stopped singing.",
     "ask": "The song keeps going. What do you do?",
     "talk": "Where has grief caught you off guard lately? Who has made it safe for you to be sad in front of them?",
     "choices": {
      "slip": {
       "label": "Step out to the restroom and wait there until the song is over",
       "impact": "Needing a minute is understandable, especially in a room full of people you know. But slipping away every time trains you to grieve only in private. And Dad, who came partly because you were with him, is left standing through his mother’s song alone.",
       "next": "If you need air, squeeze Dad’s arm first and say, “I miss her. I’ll be right back.” Then return and sit close to him.",
       "close": "Tears for someone you love are nothing to hide."
      },
      "louder": {
       "label": "Steady your voice, sing a little louder, and hold it together for Dad",
       "impact": "Wanting to stay steady for your father comes from love. But grief that is pushed down usually comes back later, often at a less convenient time. And Dad may be holding it together for your sake, so neither of you gets to grieve.",
       "next": "Over lunch, tell Dad, “Her song undid me a little.” Give him room to say what it was like for him.",
       "close": "You don’t have to be the strong one all the time."
      },
      "lean": {
       "label": "Put your arm through Dad’s, whisper, “This was her song,” and let the tears come",
       "impact": "Letting yourself cry is honest about what she meant to you both. It also gives Dad permission to stop holding it in, and the two of you grieve her together rather than side by side. Church is a place where mourning people belong, and God draws near to them.",
       "next": "After church, ask Dad for one story about his mother that you have never heard. Consider writing it down for the rest of the family.",
       "close": "God is near to those who mourn."
      }
     }
    }
   }
  },
  {
   "id": "comfort-lunch",
   "title": "Back after the funeral",
   "place": "Cafeteria · Monday lunch",
   "verse": {
    "ref": "Romans 12:15",
    "usfm": "ROM.12.15"
   },
   "text": "Yasmin is back at school after a week away for her grandmother’s funeral. At lunch she sits at the end of the table, picking at her sandwich. Everyone else is talking about a funny video. You catch her eye, and your stomach knots because you don’t know what to say.",
   "ask": "There’s an empty seat next to her. What do you do?",
   "alt": "In a cafeteria, a girl sits at the end of a table looking down while you stand nearby rubbing your neck.",
   "talk": "When you have been sad, what did someone say or do that helped? What makes it hard to talk to someone who is grieving?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k6",
      "sad",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "sit",
     "kind": "strong",
     "act": "kind",
     "label": "Sit by her and say, “I’m really sorry about your grandma. We can talk about her, or not. Either is okay”",
     "impact": "You don’t need perfect words. Mentioning her grandma shows Yasmin that you remember, and giving her a choice lets her decide what she can handle today. Sitting close tells her she doesn’t have to be sad alone.",
     "next": "Keep checking in over the next few weeks, not just today. If she wants to talk, ask, “What was your grandma like?” and listen.",
     "close": "Being there matters more than finding the right words."
    },
    {
     "id": "cheer",
     "kind": "mixed",
     "act": "joke",
     "label": "Slide in next to her and try to get her laughing about something else",
     "impact": "Wanting her to feel better is kind, and sitting with her helps. But if all she hears is jokes, she may think her sadness is too much for you. She might laugh for a minute and still feel alone inside.",
     "next": "Before the jokes, say one honest sentence: “I’m sorry about your grandma.” Then let her lead. Some days she might want a laugh, and some days not.",
     "close": "Sadness doesn’t need to be fixed to be shared."
    },
    {
     "id": "space",
     "kind": "risky",
     "act": "ignore",
     "label": "Stay with the group and give her space, since you don’t know what to say",
     "impact": "Not knowing what to say is a real feeling, and you might worry about making it worse. But to Yasmin, space can feel like nobody noticed. People who are grieving often say silence from friends hurts more than awkward words.",
     "next": "It isn’t too late. Later today, find her and say, “I didn’t know what to say at lunch. I’m really sorry about your grandma.”",
     "close": "An awkward “I’m sorry” is better than nothing."
    }
   ],
   "levels": {
    "upper": {
     "text": "Yasmin was gone for a week because her grandma died. Now she is back. At lunch she sits at the end of the table, picking at her food. Everyone else is laughing about a video. You don’t know what to say, and your stomach feels tight.",
     "ask": "There’s an empty seat by her. What do you do?",
     "talk": "When you were sad, what helped? Why is it hard to talk to someone who is grieving?",
     "choices": {
      "sit": {
       "label": "Sit by her and say, “I’m sorry about your grandma. I’m glad you’re back”",
       "impact": "You don’t need perfect words. Saying her grandma’s name shows Yasmin you remember. Sitting close tells her she is not sad alone.",
       "next": "Check on her again this week. If she wants to talk, ask, “What was your grandma like?” and listen.",
       "close": "Being there matters more than perfect words."
      },
      "cheer": {
       "label": "Sit by her and try to make her laugh about something else",
       "impact": "Wanting to cheer her up is kind, and sitting with her helps. But if all she hears is jokes, she may think her sadness is too much for you.",
       "next": "First say, “I’m sorry about your grandma.” Then let her choose if she wants to laugh or talk.",
       "close": "You don’t have to fix sadness to share it."
      },
      "space": {
       "label": "Stay with your friends, since you don’t know what to say",
       "impact": "Not knowing what to say is a real feeling. But Yasmin might think nobody noticed she was gone. Silence from friends can hurt more than clumsy words.",
       "next": "It’s not too late. Find her later and say, “I didn’t know what to say. I’m sorry about your grandma.”",
       "close": "A clumsy “I’m sorry” is better than nothing."
      }
     }
    },
    "early": {
     "text": "Yasmin’s grandma died. Yasmin was gone for a week. Now she is back at lunch. She sits by herself. She looks sad.",
     "ask": "What do you do?",
     "talk": "When you are sad, what helps you feel better?",
     "choices": {
      "sit": {
       "label": "Sit by her and say, “I’m sorry about your grandma”",
       "impact": "Yasmin knows you care. She does not have to sit alone. You don’t need big words.",
       "next": "Ask her tomorrow, “How are you today?”",
       "close": "Sitting with a sad friend helps."
      },
      "cheer": {
       "label": "Sit by her and tell silly jokes",
       "impact": "You want her to feel better. That is kind. But she might still feel sad inside.",
       "next": "First say, “I’m sorry about your grandma.” Then just sit together.",
       "close": "Sad friends need you, not jokes."
      },
      "space": {
       "label": "Stay with your other friends",
       "impact": "You don’t know what to say. That is okay. But Yasmin may think no one cares.",
       "next": "Go to her later. Say, “I’m sorry you are sad.”",
       "close": "A small “I’m sorry” helps a lot."
      }
     }
    },
    "high": {
     "text": "Yasmin is back after a week away for her grandmother’s funeral. At lunch she sits at the far end of the table, turning her water bottle around. Everyone else is replaying a clip from last night’s game. You catch her eye, and you feel that familiar knot of not knowing what to say to someone who is grieving.",
     "ask": "There’s an open seat next to her. What do you do?",
     "talk": "What has actually helped you when you were grieving? What makes you hesitate to approach someone who has lost someone?",
     "choices": {
      "sit": {
       "label": "Sit beside her and say, “I’m so sorry about your grandma. We can talk about her, or not”",
       "impact": "You don’t need polished words. Naming her loss shows Yasmin that you haven’t forgotten, and offering a choice lets her decide what she can carry today. Sitting next to her says plainly that she doesn’t have to be sad in a corner by herself.",
       "next": "Put a reminder in your phone to check in next week and next month, when most people have moved on. If she opens up, ask, “What was she like?”",
       "close": "Showing up beats saying it perfectly."
      },
      "cheer": {
       "label": "Sit down next to her and steer the conversation toward something funny",
       "impact": "Wanting to lighten her day comes from a good place, and sitting with her already helps. But constant distraction can signal that her grief makes you uncomfortable. She might laugh along and still feel completely alone underneath it.",
       "next": "Lead with one honest sentence: “I’m really sorry about your grandma.” Then follow her lead. Some days she will want the distraction, and some days she won’t.",
       "close": "Grief doesn’t need to be fixed to be shared."
      },
      "space": {
       "label": "Stay where you are and give her space, since anything you say might come out wrong",
       "impact": "Worrying about saying the wrong thing shows you care. But from Yasmin’s end of the table, giving her space can look exactly like nobody noticed. People who are grieving often say the silence of friends hurt more than any clumsy attempt.",
       "next": "It isn’t too late. Send a message or catch her after class: “I didn’t know what to say at lunch. I’m really sorry about your grandma.”",
       "close": "An awkward “I’m sorry” is better than silence."
      }
     }
    },
    "adult": {
     "title": "Back after the funeral",
     "place": "Office break room · Monday lunch",
     "text": "Your coworker Yasmin is back after a week away for her grandmother’s funeral. In the break room she sits alone at the end of the table, barely touching her lunch. The rest of the team is busy debating weekend plans. You catch her eye and feel the familiar knot of not knowing what to say to someone who is grieving.",
     "ask": "There’s an empty chair beside her. What do you do?",
     "talk": "What has actually helped you in a season of grief? What makes you hesitate to approach someone who has just lost someone?",
     "choices": {
      "sit": {
       "label": "Sit beside her and say, “I’m so sorry about your grandmother. We can talk about her, or not”",
       "impact": "You don’t need polished words. Naming her loss tells Yasmin that it registered with someone at work, and offering a choice lets her decide what she can carry today. Sitting beside her says she doesn’t have to grieve in a corner of the break room.",
       "next": "Make a note to check in again in a few weeks, when the cards have stopped. If she opens up, ask, “What was she like?” and simply listen.",
       "close": "Showing up matters more than saying it perfectly."
      },
      "cheer": {
       "label": "Join her and steer the conversation toward something light and funny",
       "impact": "Wanting to ease her first day back is thoughtful, and sitting with her already helps. But constant distraction can signal that her grief makes you uncomfortable. She may laugh politely and still feel alone underneath it.",
       "next": "Start with one honest sentence: “I’m really sorry about your grandmother.” Then follow her lead. Some days distraction is a gift, and some days it isn’t.",
       "close": "Grief doesn’t need to be fixed to be shared."
      },
      "space": {
       "label": "Stay with the group and give her space, since it’s not really your place",
       "impact": "Not wanting to intrude is a respectful instinct. But to Yasmin, a room full of colleagues who say nothing can feel like nobody noticed she was gone. Many people who are grieving say the silence was harder than any clumsy condolence.",
       "next": "It isn’t too late. Stop by her desk this afternoon and say, “I didn’t know what to say at lunch. I’m so sorry about your grandmother.”",
       "close": "An awkward “I’m sorry” is better than silence."
      }
     }
    }
   }
  },
  {
   "id": "comfort-tears",
   "title": "His bed by the door",
   "place": "Your bedroom · late at night",
   "verse": {
    "ref": "Psalm 56:8",
    "usfm": "PSA.56.8"
   },
   "text": "Your old dog Toby died two days ago. Now it’s late, the house is quiet, and you can see his empty bed by your door. You keep listening for the jingle of his collar. Your chest feels heavy, and sleep won’t come.",
   "ask": "You’re wide awake in the dark. What do you do?",
   "alt": "In a dark bedroom, you sit up in bed hugging your arms, with soft light coming in from above.",
   "talk": "What do you do when you miss someone at night? How do you talk to God when you are sad?",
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
     "id": "blanket",
     "kind": "risky",
     "act": "hide",
     "label": "Pull the blanket over your head and tell yourself, “Don’t cry. It won’t bring him back”",
     "impact": "Wanting the hurt to stop makes sense, and you are trying to be tough. But telling yourself not to cry doesn’t make the sadness leave. It usually stays stuck inside, and you feel alone with it in the dark.",
     "next": "Let yourself cry if the tears come. Then tell God, or tell Mom or Dad in the morning, “I couldn’t sleep. I miss Toby.”",
     "close": "Missing Toby is a sign of how much you loved him."
    },
    {
     "id": "tellgod",
     "kind": "strong",
     "act": "pray",
     "label": "Tell God the whole truth: “I miss Toby so much. I miss his snoring. It really hurts”",
     "impact": "God already knows how sad you are, and he wants to hear it from you. Telling him everything, tears and all, means you aren’t carrying it alone in the dark. Crying is not weak. It is what love does when it misses someone.",
     "next": "In the morning, tell Mom or Dad you had a hard night. Ask if your family can share favorite Toby stories at breakfast.",
     "close": "God keeps track of every tear you cry."
    },
    {
     "id": "photos",
     "kind": "mixed",
     "act": "read",
     "label": "Turn on the lamp and look through the photo album of Toby until way past midnight",
     "impact": "Looking at photos is a real way to remember him, and some of them might even make you smile. But staying up alone for hours leaves you worn out tomorrow. Nobody knows how hard tonight is.",
     "next": "Pick your three favorite photos and put the album away. Tomorrow, show them to someone in your family and tell the story behind each one.",
     "close": "Remembering is better when someone remembers with you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your old dog Toby died two days ago. Now it’s late and the house is quiet. His empty bed is by your door. You keep listening for his collar to jingle. Your chest feels heavy, and you can’t sleep.",
     "ask": "You’re wide awake. What do you do?",
     "talk": "What do you do when you miss someone at night? How do you talk to God when you are sad?",
     "choices": {
      "blanket": {
       "label": "Hide under the blanket and tell yourself, “Don’t cry”",
       "impact": "Wanting the hurt to stop makes sense. But telling yourself not to cry doesn’t make the sad go away. It stays stuck inside, and you feel alone.",
       "next": "Let the tears come if they need to. In the morning, tell Mom or Dad, “I miss Toby. I couldn’t sleep.”",
       "close": "Missing Toby shows how much you loved him."
      },
      "tellgod": {
       "label": "Tell God, “I miss Toby so much. It really hurts”",
       "impact": "God already knows you are sad, and he wants to hear it from you. Telling him everything means you are not alone in the dark. Crying is not weak.",
       "next": "In the morning, tell your family you had a hard night. Ask if everyone can share a Toby story at breakfast.",
       "close": "God sees every tear you cry."
      },
      "photos": {
       "label": "Turn on the lamp and look at Toby photos until really late",
       "impact": "Looking at photos is a good way to remember him. But staying up alone makes you very tired tomorrow. And nobody knows how sad you are.",
       "next": "Pick three favorite photos and go to sleep. Tomorrow, show them to your family and tell the stories.",
       "close": "Remembering is better with someone else."
      }
     }
    },
    "early": {
     "text": "Your dog Toby died. It is bedtime. You see his empty bed. You miss him so much. You can’t sleep.",
     "ask": "What do you do?",
     "talk": "Who do you miss? What can you tell God about it?",
     "choices": {
      "blanket": {
       "label": "Hide under the blanket and say, “Don’t cry”",
       "impact": "You want the sad to stop. But it stays inside. You feel all alone.",
       "next": "It is okay to cry. Tell Mom or Dad, “I miss Toby.”",
       "close": "Crying shows you loved Toby."
      },
      "tellgod": {
       "label": "Tell God, “I miss Toby. I feel sad”",
       "impact": "God hears you. God cares when you are sad. Now you are not alone.",
       "next": "In the morning, tell your family a happy Toby story.",
       "close": "God sees every tear."
      },
      "photos": {
       "label": "Look at Toby pictures for a long time",
       "impact": "The pictures help you remember. That is nice. But you stay up late, all alone.",
       "next": "Pick one picture. Show it to Mom or Dad tomorrow.",
       "close": "Remembering is nice with someone."
      }
     }
    },
    "high": {
     "text": "Your dog Toby died two days ago. He was eleven, and you can’t remember life before him. It’s past midnight, the house is silent, and his empty bed is still by your door because nobody can bring themselves to move it. You keep half listening for his collar. Sleep isn’t coming.",
     "ask": "You’re wide awake in the dark. What do you do?",
     "talk": "Where do you go with grief that shows up late at night? What does honest prayer look like for you when you are sad?",
     "choices": {
      "blanket": {
       "label": "Bury your face in the pillow and tell yourself, “Stop. Crying won’t bring him back”",
       "impact": "Wanting the ache to stop is completely human, and toughing it out can feel like the mature thing to do. But grief that is shut down tends to wait for you rather than leave. And lying there gritting your teeth, you are carrying the whole thing alone.",
       "next": "Let the tears happen if they come. Tomorrow, tell someone at home, “Last night was rough. I really miss him.”",
       "close": "Missing him this much is a measure of how much you loved him."
      },
      "tellgod": {
       "label": "Tell God exactly how it feels: “I miss him so much. This really hurts”",
       "impact": "God isn’t waiting for a polished prayer. He already knows the weight on your chest and wants you to bring it to him anyway. Saying it honestly, tears included, means you aren’t lying alone in the dark with it. The Psalms are full of people doing exactly this.",
       "next": "In the morning, tell your family you had a hard night. Suggest that everyone share a favorite Toby story at dinner.",
       "close": "God keeps track of every tear you cry."
      },
      "photos": {
       "label": "Switch on the lamp and page through years of Toby photo albums until almost dawn",
       "impact": "Going back through the photos is a real way of grieving, and some of them might make you laugh. But hours alone at night usually make the ache sharper, not softer, and tomorrow you will be running on empty. Nobody else knows how hard tonight was.",
       "next": "Choose a handful of favorites and put the rest away for tonight. Tomorrow, share them with your family and tell the stories behind them.",
       "close": "Memories are easier to hold when someone holds them with you."
      }
     }
    },
    "adult": {
     "text": "Your dog Toby died two days ago, after fourteen years. He saw you through two moves and a hard season you don’t talk about much. It’s past midnight, the house is silent, and his bed is still by the bedroom door because you can’t bring yourself to move it. You keep listening for his collar. Sleep isn’t coming.",
     "ask": "You’re wide awake in the dark. What do you do?",
     "talk": "Where does your grief tend to surface? What does honest prayer look like for you when you are sad?",
     "choices": {
      "blanket": {
       "label": "Roll over and tell yourself, “It was a dog. Pull yourself together and sleep”",
       "impact": "Wanting to be sensible about it is understandable, and some people may even tell you the same thing. But grief for a companion of fourteen years is real grief. Talking yourself out of it doesn’t make it leave. It just leaves you lying awake alone with it.",
       "next": "Let yourself feel it. Tomorrow, tell someone who knew Toby, “I’m having a harder time than I expected.” Most people will understand.",
       "close": "Missing him this much is a measure of how much you loved him."
      },
      "tellgod": {
       "label": "Tell God exactly how it feels: “I miss him so much. This hurts more than I expected”",
       "impact": "God doesn’t need a polished prayer. He already knows the weight on your chest and invites you to bring it to him anyway. Saying it honestly, tears included, means you aren’t alone in the dark with it. The Psalms are full of people doing exactly this.",
       "next": "Tomorrow, tell a friend or family member that you had a hard night. Consider writing down a few favorite Toby stories while they are fresh.",
       "close": "God keeps track of every tear you cry."
      },
      "photos": {
       "label": "Switch on the lamp and go through fourteen years of Toby photos until almost dawn",
       "impact": "Going back through the photos is a real way of grieving, and some of them will make you laugh. But hours alone at night usually sharpen the ache rather than soften it, and tomorrow you will be running on empty. No one else knows how hard tonight is.",
       "next": "Choose a few favorites and close the album for tonight. Tomorrow, send one to someone who loved Toby too, with the story behind it.",
       "close": "Memories are easier to hold when someone holds them with you."
      }
     }
    }
   }
  },
  {
   "id": "comfort-truck",
   "title": "One last game of hoops",
   "place": "Your street · moving day",
   "verse": {
    "ref": "1 Samuel 20:41–42",
    "usfm": "1SA.20.41-42"
   },
   "text": "The moving truck is parked outside Mateo’s house. He’s been your best friend since second grade, and tomorrow he’ll live six hours away. He walks over with his hands in his pockets and asks, “Want to shoot hoops one last time?” A lump rises in your throat.",
   "ask": "He’s waiting for an answer. What do you do?",
   "alt": "On a street by a brick wall, your friend stands with his hands down looking hopeful while you rub your neck.",
   "talk": "Who is someone you miss? What is one way you could stay close to them, even from far away?",
   "scene": {
    "bg": "brick",
    "me": [
     "sad",
     "neck"
    ],
    "them": [
     [
      "k9",
      "hopeful",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "busy",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “Nah, I’m busy,” and go inside, because saying goodbye hurts too much",
     "impact": "Wanting to skip the hard part makes sense. A goodbye can make the loss feel real. But Mateo may think you don’t care, and you lose the last afternoon you could have had together. Later, you might wish you had stayed.",
     "next": "Go back out before the truck leaves and say, “Sorry. I didn’t want to say goodbye. I’m really going to miss you.”",
     "close": "Goodbyes hurt because the friendship was good."
    },
    {
     "id": "usual",
     "kind": "mixed",
     "act": "share",
     "label": "Play hoops like it’s any other day and never bring up the move",
     "impact": "Spending the afternoon together is a gift, and it will be a good memory. But if neither of you says how you feel, the goodbye might be a quick wave from the truck window. Something important stays unsaid.",
     "next": "Before he goes in, tell him one true thing: “You’re my best friend. I really wish you weren’t moving.” Then trade numbers or set a time to call.",
     "close": "Saying “I’ll miss you” out loud is part of the gift."
    },
    {
     "id": "miss",
     "kind": "strong",
     "act": "kind",
     "label": "Play, then tell him, “I’m really going to miss you,” and plan a call for Saturday",
     "impact": "You get the last game and a real goodbye. Telling Mateo how much he matters gives him something to carry to his new town. Planning the first call shows that moving changes your friendship but doesn’t have to end it.",
     "next": "Ask a parent to help you keep the Saturday call. Tonight, pray for Mateo’s first week at his new school, and for your own week without him.",
     "close": "Friends can stay close even when they live far apart."
    }
   ],
   "levels": {
    "upper": {
     "text": "A moving truck is parked outside Mateo’s house. He has been your best friend since second grade. Tomorrow he will live six hours away. He walks over and asks, “Want to shoot hoops one last time?” Your throat feels tight.",
     "ask": "He’s waiting. What do you do?",
     "talk": "Who is someone you miss? How could you stay close to them from far away?",
     "choices": {
      "busy": {
       "label": "Say, “Nah, I’m busy,” and go inside so you don’t have to say goodbye",
       "impact": "Wanting to skip a sad goodbye makes sense. But Mateo may think you don’t care. You also miss your last afternoon together.",
       "next": "Go back out before he leaves. Say, “Sorry. Goodbyes are hard. I’m going to miss you.”",
       "close": "Goodbyes hurt because the friendship was good."
      },
      "usual": {
       "label": "Play hoops like normal and never talk about the move",
       "impact": "Playing together is a good last memory. But if nobody says how they feel, the goodbye might be a quick wave. Something important stays unsaid.",
       "next": "Before he goes, say, “You’re my best friend. I wish you weren’t moving.” Then plan a time to call.",
       "close": "Saying “I’ll miss you” is part of the gift."
      },
      "miss": {
       "label": "Play, then say, “I’m going to miss you,” and plan a call for Saturday",
       "impact": "You get the last game and a real goodbye. Mateo knows he matters to you. Planning a call shows your friendship can keep going.",
       "next": "Ask a parent to help with the Saturday call. Pray for Mateo’s first week at his new school.",
       "close": "Friends can stay close from far away."
      }
     }
    },
    "early": {
     "title": "One last game of ball",
     "text": "Your friend Mateo is moving far away. The big truck is here. He asks, “Want to play ball one more time?” Your throat feels tight.",
     "ask": "What do you do?",
     "talk": "Who do you miss? How can you still be friends?",
     "choices": {
      "busy": {
       "label": "Say, “No,” and go inside",
       "impact": "Goodbyes are sad. You want to skip it. But Mateo may think you don’t care.",
       "next": "Go back out. Say, “I will miss you, Mateo.”",
       "close": "Goodbyes are sad because friends matter."
      },
      "usual": {
       "label": "Play ball but don’t talk about the move",
       "impact": "You have fun together. That is good. But you never say goodbye.",
       "next": "Before he goes, say, “You are my best friend.”",
       "close": "Tell friends how you feel."
      },
      "miss": {
       "label": "Play, then say, “I will miss you”",
       "impact": "You play one last time. You both say goodbye. Mateo knows you care.",
       "next": "Ask Mom or Dad to help you call Mateo soon.",
       "close": "Friends can stay friends from far away."
      }
     }
    },
    "high": {
     "text": "The moving truck is backed into Mateo’s driveway. You have been best friends since second grade, and tomorrow he will be six hours away, starting junior year at a school where he knows nobody. He wanders over with his hands in his pockets and says, “One last game of hoops?” Something catches in your throat.",
     "ask": "He’s waiting for an answer. What do you do?",
     "talk": "Who are you missing right now? What has helped you stay close to someone across distance?",
     "choices": {
      "busy": {
       "label": "Say, “Can’t, I’ve got stuff,” and head inside before it gets emotional",
       "impact": "Avoiding the goodbye is understandable, because a goodbye makes the loss official. But Mateo may read it as you not caring, and you give up the last afternoon you could have had. Regret about a skipped goodbye tends to last longer than the goodbye would have.",
       "next": "Go back out before the truck pulls away. Say, “Sorry. I didn’t want this to be real. I’m going to miss you a lot.”",
       "close": "Goodbyes hurt because the friendship was worth it."
      },
      "usual": {
       "label": "Play like it’s any other afternoon and keep the conversation off the move",
       "impact": "One more ordinary afternoon together is a real gift, and it will be a good memory. But if neither of you names what is happening, the goodbye may shrink to a wave through a truck window. The most important thing stays unsaid.",
       "next": "Before he heads in, say one true thing: “You’re my best friend, and this stinks.” Then put a first call on the calendar.",
       "close": "Saying “I’ll miss you” out loud is part of the gift."
      },
      "miss": {
       "label": "Play, then tell him, “I’m really going to miss you,” and set a time for the first call",
       "impact": "You get both the game and a real goodbye. Telling Mateo plainly that he matters gives him something solid to take into a lonely first week. Setting a call time shows that distance changes the friendship without having to end it.",
       "next": "Actually keep the call. Pray for Mateo by name this week, especially his first days at the new school, and be honest with God about missing him.",
       "close": "Distance changes a friendship. It doesn’t have to end it."
      }
     }
    },
    "adult": {
     "title": "One last walk",
     "text": "A moving truck is parked outside Mateo’s house. For ten years he has lived three doors down, and he has become your closest friend. Tomorrow he leaves for a job across the country. He sets down a box, walks over and asks, “Got time for one last walk around the block?” Your throat tightens.",
     "ask": "He’s waiting for an answer. What do you do?",
     "talk": "Which friendships have you lost to distance? What has helped you keep a friendship alive across the miles?",
     "choices": {
      "busy": {
       "label": "Say you are slammed this afternoon and promise to stop by later, knowing you won’t",
       "impact": "Avoiding the goodbye is understandable, because a goodbye makes the loss official. But Mateo may read it as the friendship meaning less to you than it does to him. A skipped goodbye often leaves a regret that lasts longer than the goodbye itself would have.",
       "next": "Go back out before the truck leaves and say, “I dodged that. Honestly, I didn’t want this to be real. I’m going to miss you.”",
       "close": "Goodbyes hurt because the friendship was worth it."
      },
      "usual": {
       "label": "Take the walk but keep the talk on moving logistics and his new job",
       "impact": "The walk itself is a gift, and you will both remember it. But if the conversation stays on boxes and start dates, the goodbye may shrink to a handshake by the truck. The most important thing between you stays unsaid.",
       "next": "Before you reach his driveway, say one true thing: “You’ve been a real friend to me. I’ll miss you.” Then set a date for the first call.",
       "close": "Saying “I’ll miss you” out loud is part of the gift."
      },
      "miss": {
       "label": "Take the walk, tell him what his friendship has meant, and set a date for the first call",
       "impact": "You get the walk and a real goodbye. Telling Mateo plainly what he has meant gives him something to carry into a lonely first month. Setting a date shows that distance will change the friendship without ending it.",
       "next": "Keep the call. Pray for Mateo by name this month, and be honest with God about the gap he leaves on your street.",
       "close": "Distance changes a friendship. It doesn’t have to end it."
      }
     }
    }
   }
  },
  {
   "id": "comfort-fence",
   "title": "When is he coming back?",
   "place": "Backyard · after dinner",
   "verse": {
    "ref": "John 11:35",
    "usfm": "JHN.11.35"
   },
   "text": "Mr. Ruiz next door used to pass cherry tomatoes over the fence to you and your little sister. He died last week. Tonight Zuri stands at the fence again and asks, “When is Mr. Ruiz coming back?” Your heart sinks. Mom is inside washing dishes.",
   "ask": "Zuri is looking up at you. What do you say?",
   "alt": "In a backyard at dusk, your little sister looks up at you, confused, while you stand with your hands together.",
   "talk": "How do you explain sad news to someone younger? Who helped you understand something hard when you were little?",
   "scene": {
    "bg": "dusk",
    "me": [
     "sad",
     "together"
    ],
    "them": [
     [
      "k7",
      "confused",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "trip",
     "kind": "risky",
     "act": "lie",
     "label": "Tell her, “He went on a long trip,” so she won’t be sad",
     "impact": "Wanting to protect your sister is loving. But a trip means someone comes back, so Zuri might keep waiting at the fence. When she learns the truth later, it could be more confusing and hurt more.",
     "next": "Go back to her and say, “I didn’t tell you right. Mr. Ruiz died, so he can’t come back. Let’s ask Mom to help us talk about it.”",
     "close": "Little kids can handle the truth when it is told gently."
    },
    {
     "id": "truth",
     "kind": "strong",
     "act": "help",
     "label": "Kneel down and say, “Mr. Ruiz died, so he can’t come back. I’m sad too. Want to draw him a picture?”",
     "impact": "Simple, honest words help a little kid understand. Telling Zuri you are sad too shows her that sad feelings are allowed. Jesus cried when his friend died, so tears are in good company. Drawing gives her a way to show what she feels.",
     "next": "Ask Mom to help you bring the drawing to Mrs. Ruiz. Zuri can tell her which tomatoes were her favorite.",
     "close": "Even Jesus cried when he missed a friend."
    },
    {
     "id": "tag",
     "kind": "mixed",
     "act": "kind",
     "label": "Say, “Hey, want to play tag?” and race her across the yard",
     "impact": "Playing with Zuri is sweet, and a good distraction can help for a while. But her question doesn’t go away. She might ask again at bedtime, or decide that sad things are not allowed to be talked about.",
     "next": "After the game, sit down with her and answer her question simply. You can add, “I miss him too.”",
     "close": "A sad question deserves a gentle answer."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mr. Ruiz next door used to hand cherry tomatoes over the fence to you and your little sister. He died last week. Tonight Zuri goes to the fence and asks, “When is Mr. Ruiz coming back?” Your heart sinks. Mom is inside.",
     "ask": "Zuri is looking up at you. What do you say?",
     "talk": "How can you share sad news with someone younger? Who helped you with something hard?",
     "choices": {
      "trip": {
       "label": "Tell her, “He went on a long trip,” so she won’t be sad",
       "impact": "Wanting to protect your sister is loving. But a trip means he will come back, so Zuri might keep waiting. Finding out later could hurt more.",
       "next": "Go back and say, “I said it wrong. Mr. Ruiz died. He can’t come back. Let’s ask Mom to help us.”",
       "close": "Little kids can handle the truth when you say it gently."
      },
      "truth": {
       "label": "Kneel and say, “He died. He can’t come back. I’m sad too. Want to draw?”",
       "impact": "Simple, true words help a little kid understand. Saying you are sad too shows Zuri that sad feelings are okay. Jesus cried when his friend died.",
       "next": "Ask Mom to help you bring the drawing to Mrs. Ruiz. Zuri can tell her about the tomatoes.",
       "close": "Even Jesus cried when he missed a friend."
      },
      "tag": {
       "label": "Say, “Want to play tag?” and race her across the yard",
       "impact": "Playing with Zuri is sweet, and it helps for a while. But her question is still there. She might think sad things are not okay to talk about.",
       "next": "After the game, sit with her and answer her question simply. Say, “I miss him too.”",
       "close": "A sad question needs a gentle answer."
      }
     }
    },
    "early": {
     "text": "Mr. Ruiz lived next door. He gave you tomatoes. Last week he died. Now your little sister Zuri asks, “When is Mr. Ruiz coming back?”",
     "ask": "Zuri looks at you. What do you say?",
     "talk": "Who do you miss? Who helps you when you are sad?",
     "choices": {
      "trip": {
       "label": "Say, “He went on a long trip”",
       "impact": "You don’t want Zuri to be sad. But now she will wait for him. That is not true.",
       "next": "Tell her the truth. Ask Mom to help you.",
       "close": "Gentle true words are best."
      },
      "truth": {
       "label": "Say, “He died. I’m sad too”",
       "impact": "Zuri hears the truth. She knows she can be sad with you. Jesus cried when his friend died too.",
       "next": "Draw a picture of Mr. Ruiz together.",
       "close": "Jesus cried too. It is okay to cry."
      },
      "tag": {
       "label": "Say, “Want to play tag?” and run",
       "impact": "Playing is fun. Zuri smiles. But she still does not know the answer.",
       "next": "After the game, sit with her. Tell her the truth gently.",
       "close": "Sad questions need kind answers."
      }
     }
    },
    "high": {
     "text": "For years, Mr. Ruiz next door passed cherry tomatoes over the fence to you and your little sister, Zuri, who is six. He died last week after a short illness. Tonight, Zuri drags you out to the fence and asks, “When is Mr. Ruiz coming back? I saved him a drawing.” Your heart sinks. Your parents are inside.",
     "ask": "Zuri is waiting for an answer. What do you say?",
     "talk": "How do you talk about loss with someone younger than you? Who helped you make sense of something hard when you were small?",
     "choices": {
      "trip": {
       "label": "Tell her, “He went away on a long trip,” and change the subject",
       "impact": "Wanting to shield a six-year-old from sadness is a loving instinct. But a trip implies a return, so Zuri may keep watching the fence for weeks. When she finds out, she may feel confused, and she may wonder what else she wasn’t told.",
       "next": "Go back to her tonight and say, “I didn’t explain that right. Mr. Ruiz died, so he can’t come back.” Then bring your parents in to help.",
       "close": "Young kids can handle the truth when it is told gently."
      },
      "truth": {
       "label": "Crouch and say, “He died, so he can’t come back. I’m sad too. Let’s bring Mrs. Ruiz your drawing”",
       "impact": "Short, honest words are exactly what a young child needs. Telling Zuri you are sad too shows her that grief is normal and shared. Jesus himself wept at his friend’s grave. Giving the drawing to Mrs. Ruiz turns Zuri’s love into something she can do.",
       "next": "Walk over with Zuri and your mom or dad to deliver the drawing. Expect Zuri to ask again in a few days. That is normal, so answer the same way.",
       "close": "Even Jesus cried when he lost a friend."
      },
      "tag": {
       "label": "Say, “Race you to the swings!” and keep her laughing until bedtime",
       "impact": "Playing with her is kind, and a little distraction can be a mercy. But her question is still sitting there. She may ask it again at bedtime, or quietly decide that sad things are something nobody talks about in this family.",
       "next": "After the game, sit on the steps with her and answer simply. It is fine to add, “I miss him too,” and let her see that you mean it.",
       "close": "A hard question deserves a gentle, honest answer."
      }
     }
    },
    "adult": {
     "text": "For years, Mr. Ruiz next door passed cherry tomatoes over the fence to your daughter, Zuri, who is five. He died last week after a short illness. Tonight, Zuri runs out to the fence after dinner and asks, “When is Mr. Ruiz coming back? I saved him a drawing.” Your heart sinks. You haven’t found the words yet.",
     "ask": "Zuri is waiting for an answer. What do you say?",
     "talk": "How were hard things explained to you as a child? What do you want the children in your life to learn about grief?",
     "choices": {
      "trip": {
       "label": "Tell her, “He went away on a long trip,” and steer her back inside",
       "impact": "Wanting to shield a five-year-old from sadness is a deeply loving instinct. But a trip implies a return, so Zuri may keep watching the fence for weeks. When she learns the truth, it may confuse her more, and it may teach her that sad things are hidden.",
       "next": "Go back to her tonight and say, “I didn’t explain that right. Mr. Ruiz died, and that means he can’t come back.” Then stay close while she takes it in.",
       "close": "Young children can handle the truth when it is told gently."
      },
      "truth": {
       "label": "Kneel and say, “He died, so he can’t come back. I’m sad too. Let’s bring Mrs. Ruiz your drawing”",
       "impact": "Short, concrete words are what young children need. Letting Zuri see your own sadness shows her that grief is normal and shared, not something to hide. Jesus himself wept at his friend’s grave. Delivering the drawing gives her love somewhere to go.",
       "next": "Walk over together tomorrow with the drawing. Expect Zuri to ask again in a few days, because young children often do, and answer the same way each time.",
       "close": "Even Jesus cried when he lost a friend."
      },
      "tag": {
       "label": "Scoop her up, suggest a bubble bath and a bedtime story, and leave the question for later",
       "impact": "After a long day, a warm distraction is understandable, and the bath and story are good things. But her question doesn’t go away. She may ask it again in the dark, or quietly learn that sad questions are not welcome.",
       "next": "At bedtime, before the story, answer her simply: “Mr. Ruiz died. That means he can’t come back. I miss him too.”",
       "close": "A hard question deserves a gentle, honest answer."
      }
     }
    }
   }
  },
  {
   "id": "comfort-drift",
   "title": "Priya walks past your seat",
   "place": "School bus · Wednesday morning",
   "verse": {
    "ref": "Psalm 147:3",
    "usfm": "PSA.147.3"
   },
   "text": "Priya was your closest friend for three years. There was no big fight, but lately she sits with her new friends from drama club. This morning she walks past your bus seat, laughing with them. Your face gets hot. It feels like losing something you can’t quite name.",
   "ask": "The bus pulls away. What do you do?",
   "alt": "On a school bus, a girl with long dark hair laughs as she walks by while you sit hugging your arms.",
   "talk": "Have you ever lost a friend without a fight? What helped, or what might have helped?",
   "adult": "mom",
   "scene": {
    "bg": "bus",
    "me": [
     "hurt",
     "hug"
    ],
    "them": [
     [
      "k10",
      "laugh",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "mom",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Tell Mom after school, “I think Priya and I aren’t close anymore, and it really hurts”",
     "impact": "Losing a friendship is a real loss, even when nobody did anything wrong. Saying it out loud means you don’t carry it alone, and Mom may remember a friend she drifted from too. Naming a hurt is often the first step toward healing.",
     "next": "Tell God about it too, honestly. Then pick one person to sit with this week, and keep a friendly hello ready for Priya.",
     "close": "God heals broken hearts, even the quietly broken ones."
    },
    {
     "id": "why",
     "kind": "mixed",
     "act": "ask",
     "label": "Ask Priya, “Are you mad at me?” and when she says no, keep wondering what you did wrong",
     "impact": "Asking takes courage, and it is fair to want to know. But when a friendship drifts, there may be no clear reason. If you keep searching for your mistake, you might blame yourself for something that is nobody’s fault.",
     "next": "If she says nothing is wrong, believe her. Then tell someone you trust how sad the change makes you.",
     "close": "Some changes aren’t anyone’s fault, and they still hurt."
    },
    {
     "id": "walls",
     "kind": "risky",
     "act": "silent",
     "label": "Put your earbuds in and decide you don’t need friends anyway",
     "impact": "Pulling back protects you from getting hurt again, so it makes sense. But it also shuts out people who could become new friends. The loneliness can end up bigger than the loss.",
     "next": "Let yourself be sad about Priya and tell someone. Then take one small step, like sitting with someone new at lunch.",
     "close": "A sad heart needs people, not walls."
    }
   ],
   "levels": {
    "upper": {
     "text": "Priya was your best friend for three years. You never had a fight. But now she sits with her new friends from drama club. Today she walks right past your bus seat, laughing with them. Your face gets hot, and you feel a sad ache.",
     "ask": "The bus pulls away. What do you do?",
     "talk": "Have you ever lost a friend without a fight? What helped?",
     "choices": {
      "mom": {
       "label": "Tell Mom after school, “Priya and I aren’t close anymore, and it hurts”",
       "impact": "Losing a friend is a real loss, even with no fight. Telling Mom means you don’t carry it alone. She might remember a time this happened to her too.",
       "next": "Tell God about it too. Then pick one person to sit with this week, and say a friendly hi to Priya.",
       "close": "God heals hearts that are hurting."
      },
      "why": {
       "label": "Ask Priya, “Are you mad at me?” and keep wondering what you did",
       "impact": "Asking is brave. But sometimes friends drift apart for no clear reason. If you keep looking for your mistake, you might blame yourself for nothing.",
       "next": "If she says nothing is wrong, believe her. Then tell someone how sad you feel.",
       "close": "Some changes are nobody’s fault, and they still hurt."
      },
      "walls": {
       "label": "Look out the window and decide you don’t need friends anyway",
       "impact": "Pulling back keeps you from getting hurt again. But it also keeps new friends away. Being lonely can hurt even more.",
       "next": "Let yourself be sad and tell someone. Then try sitting with someone new at lunch.",
       "close": "A sad heart needs people, not walls."
      }
     }
    },
    "early": {
     "title": "Priya walks past you",
     "text": "Priya was your best friend. Now she plays with new friends. Today she walks right past you on the bus. You feel sad and left out.",
     "ask": "What do you do?",
     "talk": "Did a friend ever stop playing with you? What helped?",
     "choices": {
      "mom": {
       "label": "Tell Mom, “I miss Priya. I feel sad”",
       "impact": "Mom gives you a hug. She listens. Now you are not sad alone.",
       "next": "Tell God too. Then play with someone new tomorrow.",
       "close": "God cares when your heart hurts."
      },
      "why": {
       "label": "Ask Priya, “Are you mad at me?” again and again",
       "impact": "It is okay to ask once. But she is not mad. Asking again and again makes you feel worse.",
       "next": "Believe her the first time. Then tell Mom you feel sad.",
       "close": "Sometimes friends change. It is not your fault."
      },
      "walls": {
       "label": "Say, “I don’t need friends,” and sit alone",
       "impact": "You don’t want to be hurt again. That makes sense. But now you feel more alone.",
       "next": "Tell Mom you are sad. Then say hi to a new kid.",
       "close": "Friends help sad hearts."
      }
     }
    },
    "high": {
     "title": "Drifting from Priya",
     "text": "Priya was your closest friend all through middle school. There was never a blowup, but since she joined the theater crew, her texts have nearly stopped. This morning she walks past your bus seat, laughing with her new friends. Your face goes hot. It feels like grieving something nobody else would call a loss.",
     "ask": "The bus pulls away. What do you do?",
     "talk": "Have you lost a friendship without a fight? What helped you grieve it, and what didn’t?",
     "choices": {
      "mom": {
       "label": "Tell Mom tonight, “I think Priya and I aren’t close anymore, and it hurts more than I expected”",
       "impact": "A friendship fading out is a real loss, even when nobody did anything wrong. Saying it out loud means you are not processing it alone, and Mom likely has her own story of a friend who drifted. Naming the hurt is usually the first step toward healing.",
       "next": "Bring it to God honestly, too. Then reach toward one person this week you would like to know better, and keep a warm hello ready for Priya.",
       "close": "God heals broken hearts, even the quietly broken ones."
      },
      "why": {
       "label": "Text Priya, “Did I do something?” and when she says no, keep replaying every conversation",
       "impact": "Asking directly takes courage, and wanting clarity is fair. But friendships sometimes drift for no reason anyone could point to. If you keep hunting for your mistake, you may end up blaming yourself for something that isn’t anyone’s fault.",
       "next": "If she says nothing is wrong, take her at her word. Then let someone you trust know how much the change is hurting.",
       "close": "Some changes aren’t anyone’s fault, and they still hurt."
      },
      "walls": {
       "label": "Put your earbuds in and decide friendships aren’t worth the trouble anyway",
       "impact": "Pulling back is a way of protecting yourself from the next loss, so it makes sense. But it also shuts out the people who could become your next good friends. Over time, the loneliness can grow bigger than the original loss.",
       "next": "Give yourself permission to be sad about Priya and say so to someone. Then take one small step toward someone new this week.",
       "close": "A sad heart needs people, not walls."
      }
     }
    },
    "adult": {
     "title": "Drifting from Priya",
     "place": "Commuter bus · Wednesday morning",
     "text": "Priya was your closest friend for fifteen years. There was never a falling out, but since her promotion, your calls have become birthday texts. This morning she boards your bus with two coworkers, laughing, and walks past your seat without seeing you. Your face goes hot. It feels like grieving something most people wouldn’t even call a loss.",
     "ask": "The bus pulls away. What do you do?",
     "talk": "Which friendships have faded out of your life without a fight? How have you grieved them, or not?",
     "choices": {
      "mom": {
       "label": "Call Mom tonight and admit, “I think I’ve lost Priya as a friend, and it hurts more than I expected”",
       "impact": "A friendship fading is a real loss, even when nobody is to blame. Saying it out loud means you are not processing it alone, and your mom has likely watched friendships drift in her own life. Naming the hurt is often the first step toward healing.",
       "next": "Bring it to God honestly, too. Then invest in one friendship that is within reach this month, and keep the door open to Priya with a warm message.",
       "close": "God heals broken hearts, even the quietly broken ones."
      },
      "why": {
       "label": "Message Priya, “Did I do something?” and when she says no, keep replaying the last year",
       "impact": "Asking directly is brave, and wanting clarity is fair. But adult friendships often drift with busy seasons and new circles, for no reason anyone could name. If you keep searching for your mistake, you may carry blame that belongs to no one.",
       "next": "If she says nothing is wrong, believe her. Then tell someone you trust how much the change has cost you.",
       "close": "Some changes aren’t anyone’s fault, and they still hurt."
      },
      "walls": {
       "label": "Put your earbuds in and decide you’re done investing in friendships at this stage of life",
       "impact": "Pulling back protects you from the next loss, so the impulse makes sense. But it also closes the door on friendships that could still grow. Isolation tends to creep up quietly, and it can become heavier than the loss itself.",
       "next": "Let yourself grieve Priya and tell someone. Then take one small step toward connection, like inviting a neighbor or someone from church for coffee.",
       "close": "A sad heart needs people, not walls."
      }
     }
    }
   }
  },
  {
   "id": "comfort-sweater",
   "title": "Grandpa’s blue sweater",
   "place": "Grandma’s kitchen · Saturday afternoon",
   "verse": {
    "ref": "2 Corinthians 1:3–4",
    "usfm": "2CO.1.3-4"
   },
   "text": "You came with Dad to help Grandma sort Grandpa’s clothes. Grandma holds up his blue sweater, the scratchy one he wore every winter, and starts to cry. Dad just carried a box out to the car. You feel stuck, because you have never seen Grandma cry before.",
   "ask": "It’s just you and Grandma. What do you do?",
   "alt": "In a kitchen, your grandma hugs her arms and cries while you stand nearby rubbing your neck.",
   "talk": "How does it feel when a grown-up you love is sad? What helps you when you don’t know what to say?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "grandma",
      "sad",
      "hug"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "car",
     "kind": "risky",
     "act": "walk",
     "label": "Mumble that you’ll go help Dad and hurry out to the car",
     "impact": "Seeing a grown-up cry can feel scary, and wanting to get away is normal. But Grandma might feel she has to hide her tears from you next time. She is missing Grandpa, and a quick exit leaves her alone in it.",
     "next": "Come back in and sit near her. You can say, “I miss him too, Grandma.” You don’t have to say more than that.",
     "close": "You don’t have to fix it to stay."
    },
    {
     "id": "funny",
     "kind": "mixed",
     "act": "joke",
     "label": "Pull the sweater on and do Grandpa’s funny shuffle to make her laugh",
     "impact": "This comes from love, and Grandpa might have laughed too. Sometimes laughter really does help. But if Grandma needs to cry, she might feel rushed to stop. Comfort often starts by letting someone be sad.",
     "next": "If she laughs, good. Then sit down and ask quietly, “Will you tell me about when he wore this?” and listen.",
     "close": "Sometimes comfort sounds like listening."
    },
    {
     "id": "story",
     "kind": "strong",
     "act": "help",
     "label": "Sit beside her, put a hand on her arm, and ask, “Will you tell me about Grandpa’s sweater?”",
     "impact": "Sitting close tells Grandma she doesn’t have to hide her sadness from you. Asking for a story lets her remember Grandpa out loud, which is often what people who are grieving need most. You might hear something about him you never knew.",
     "next": "Before you leave, hug her and tell her you will pray for her this week. Ask if you can come help again next Saturday.",
     "close": "God comforts us, and then we get to comfort others."
    }
   ],
   "levels": {
    "upper": {
     "text": "You came with Dad to help Grandma sort Grandpa’s clothes. Grandma holds up his blue sweater, the scratchy one he wore every winter. Then she starts to cry. Dad is out at the car. You have never seen Grandma cry before.",
     "ask": "It’s just you and Grandma. What do you do?",
     "talk": "How does it feel when a grown-up you love is sad? What can you do when you don’t know what to say?",
     "choices": {
      "car": {
       "label": "Say you’ll go help Dad and hurry out to the car",
       "impact": "Seeing a grown-up cry can feel scary, so leaving makes sense. But Grandma might think she has to hide her tears. She misses Grandpa, and now she is alone.",
       "next": "Go back in and sit near her. Say, “I miss him too, Grandma.” That is enough.",
       "close": "You don’t have to fix it to stay."
      },
      "funny": {
       "label": "Put on the sweater and do Grandpa’s funny walk to make her laugh",
       "impact": "This comes from love, and laughing can help. But if Grandma needs to cry, she might feel rushed to stop. Comfort often starts with letting someone be sad.",
       "next": "If she laughs, good. Then sit down and ask, “Will you tell me about when he wore this?”",
       "close": "Sometimes comfort looks like listening."
      },
      "story": {
       "label": "Sit by her and ask, “Will you tell me about Grandpa’s sweater?”",
       "impact": "Sitting close tells Grandma she doesn’t have to hide her tears. Asking for a story lets her remember Grandpa out loud. You might learn something new about him.",
       "next": "Before you leave, hug her and say you will pray for her. Ask if you can help again next week.",
       "close": "God comforts us so we can comfort others."
      }
     }
    },
    "early": {
     "text": "You are at Grandma’s house. Grandpa died. Grandma holds his blue sweater. She starts to cry. You have never seen Grandma cry.",
     "ask": "What do you do?",
     "talk": "What can you do when someone you love is sad?",
     "choices": {
      "car": {
       "label": "Run outside to find Dad",
       "impact": "Seeing Grandma cry feels scary. But now she is all alone. She is sad.",
       "next": "Go back in. Sit by Grandma. Say, “I miss Grandpa too.”",
       "close": "You can stay, even when it is sad."
      },
      "funny": {
       "label": "Put on the sweater and act silly",
       "impact": "You want Grandma to smile. That is kind. But she may still need to cry.",
       "next": "Sit with her. Ask, “Can you tell me about Grandpa?”",
       "close": "Listening is a kind of hug."
      },
      "story": {
       "label": "Sit by Grandma and hold her hand",
       "impact": "Grandma is not alone now. She tells you about Grandpa. You both feel a little better.",
       "next": "Give Grandma a hug before you go. Pray for her.",
       "close": "God helps us help others."
      }
     }
    },
    "high": {
     "text": "You came with Dad to help Grandma sort through Grandpa’s closet. Halfway through, she holds up his blue cardigan, the scratchy one he wore to all your winter games, and her face crumples. Dad has just carried a box out to the car. You have never seen Grandma cry, and you don’t know what to do.",
     "ask": "It’s just you and Grandma. What do you do?",
     "talk": "What is it like to watch an adult you love grieve? What has helped you know how to comfort someone older than you?",
     "choices": {
      "car": {
       "label": "Mumble something about helping Dad with the boxes and get out of the room",
       "impact": "Watching a grandparent break down is unsettling, and the urge to escape is completely normal. But Grandma may decide she has to keep her grief hidden from you from now on. She is missing the person she spent her life with, and a quick exit leaves her alone with it.",
       "next": "Come back in and sit near her. Something as simple as “I miss him too, Grandma” is enough. You don’t need a speech.",
       "close": "You don’t have to fix it to stay."
      },
      "funny": {
       "label": "Pull the cardigan on and do Grandpa’s signature shuffle to get a laugh out of her",
       "impact": "This comes from love, and Grandpa probably would have laughed too. Laughter really can be part of grief. But if Grandma needs to cry right now, the joke might pressure her to pull herself together for your sake. Comfort usually starts by letting someone be sad.",
       "next": "If she laughs, good. Then sit down beside her and ask, “Will you tell me about when he wore this?” and give her room to answer.",
       "close": "Sometimes comfort sounds like listening."
      },
      "story": {
       "label": "Sit beside her, put a hand on her arm, and ask, “Will you tell me about this sweater?”",
       "impact": "Sitting close tells Grandma she doesn’t need to hide her grief from you. Asking for a story lets her remember Grandpa out loud, which is often what grieving people need most and get least. You may hear something about him you never knew.",
       "next": "Before you leave, hug her and tell her you will be praying for her. Offer to come back next Saturday to help with the rest.",
       "close": "God comforts us so we can comfort others."
      }
     }
    },
    "adult": {
     "text": "You drove over with Dad to help your grandmother sort through Grandpa’s closet. Halfway through, she holds up his blue cardigan, the one he wore every winter for as long as you can remember, and begins to cry. Dad has just carried a box to the car. In all your years, you have never seen her cry, and you are not sure what she needs from you.",
     "ask": "It’s just you and your grandmother. What do you do?",
     "talk": "What is it like to watch an older relative grieve? Who comforted you well in a loss, and what did they do?",
     "choices": {
      "car": {
       "label": "Murmur that you will help Dad with the boxes and step out of the room",
       "impact": "Witnessing an elder’s grief can be unsettling, and the urge to give her privacy is understandable. But she may conclude she has to keep her tears hidden from the family. She has lost the person she shared sixty years with, and a quick exit leaves her alone with it.",
       "next": "Go back in and sit near her. “I miss him too, Grandma” is enough. Your presence will say more than any speech.",
       "close": "You don’t have to fix it to stay."
      },
      "funny": {
       "label": "Pull on the cardigan and do Grandpa’s old shuffle to get her laughing",
       "impact": "This comes from love, and Grandpa might well have laughed. Humor can be part of grief. But if she needs to cry right now, the joke might push her to pull herself together for your sake. Comfort usually begins by letting someone be sad.",
       "next": "If she laughs, good. Then sit beside her and ask, “Will you tell me about when he wore this?” and give her all the time she needs.",
       "close": "Sometimes comfort sounds like listening."
      },
      "story": {
       "label": "Sit beside her, take her hand, and ask, “Will you tell me about this sweater?”",
       "impact": "Sitting close tells her she does not have to hide her grief from you. Asking for a story invites her to remember him out loud, which grieving people often need most and are offered least. You may hear something about your grandfather you never knew.",
       "next": "Before you leave, tell her you are praying for her and set a date to come back. Weeks from now, when the visits slow down, keep coming.",
       "close": "God comforts us so we can comfort others."
      }
     }
    }
   }
  },
  {
   "id": "comfort-hamster",
   "title": "Just a hamster?",
   "place": "Classroom · before the bell",
   "verse": {
    "ref": "Luke 12:6–7",
    "usfm": "LUK.12.6-7"
   },
   "text": "Before the bell, your friend Tomás quietly tells you his hamster, Peanut, died last night. His eyes are red. Brody overhears and says, “Dude, it was just a hamster. Get a new one.” A couple of kids snicker, and Tomás stares hard at his desk.",
   "ask": "Tomás won’t look up. What do you do?",
   "alt": "In a classroom, one boy smirks and points while another sits looking down and hurt, and you hold up a hand.",
   "talk": "Has anyone ever made your sadness seem small? What helps you take someone else’s sadness seriously?",
   "scene": {
    "bg": "classroom",
    "me": [
     "firm",
     "stop"
    ],
    "them": [
     [
      "k5",
      "hurt",
      "down"
     ],
     [
      "k2",
      "smirk",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "speak",
     "kind": "strong",
     "act": "calm",
     "to": 1,
     "label": "Say calmly, “He loved Peanut. It’s not just a hamster to him,” then pull your chair next to Tomás",
     "impact": "A few calm words can change how a room feels. Brody may not have meant to be cruel, but now he hears that Tomás’s sadness is real. Sitting close shows Tomás he isn’t the only one who takes his loss seriously.",
     "next": "At recess, ask Tomás, “What was the funniest thing Peanut ever did?” Let him tell you as much as he wants.",
     "close": "God doesn’t forget even the smallest creature, and good friends don’t either."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "to": 1,
     "label": "Laugh a little with Brody so things don’t get awkward",
     "impact": "When others laugh, it is easy to join in without thinking. But Tomás might decide his sadness is silly and start hiding it. Losing a pet means losing a friend, no matter how small the pet was.",
     "next": "Find Tomás later and say, “Sorry I laughed. I know you loved Peanut. That’s really sad.”",
     "close": "Small pets can leave a big empty space."
    },
    {
     "id": "later",
     "kind": "mixed",
     "act": "kind",
     "to": 0,
     "label": "Stay quiet for now, then whisper to Tomás at lunch, “I’m sorry about Peanut”",
     "impact": "Telling him you’re sorry is kind, and he will probably remember it. But in the moment, Tomás sat through the laughing alone. Brody may think his words were fine, since nobody said anything.",
     "next": "Next time, try one short sentence right away, like “Hey, he’s really sad. Go easy.”",
     "close": "A quiet sorry helps, and a brave word helps more."
    }
   ],
   "levels": {
    "upper": {
     "text": "Before the bell, your friend Tomás tells you his hamster, Peanut, died last night. His eyes are red. Brody hears and says, “It was just a hamster. Get a new one.” Some kids giggle. Tomás stares at his desk.",
     "ask": "Tomás won’t look up. What do you do?",
     "talk": "Has anyone ever made your sadness seem small? How can you show you take a friend’s sadness seriously?",
     "choices": {
      "speak": {
       "label": "Say calmly, “He loved Peanut. It’s not just a hamster,” then sit by Tomás",
       "impact": "A few calm words can change the whole room. Brody hears that Tomás is really sad. Sitting close shows Tomás that his loss matters.",
       "next": "At recess, ask Tomás, “What was the funniest thing Peanut did?” Let him tell you.",
       "close": "God cares about small creatures, and so do good friends."
      },
      "laugh": {
       "label": "Giggle a little with the others so it’s not awkward",
       "impact": "When others laugh, it’s easy to join in. But Tomás might think his sadness is silly. Losing a pet means losing a friend.",
       "next": "Find Tomás later and say, “Sorry I laughed. I know you loved Peanut.”",
       "close": "Small pets can leave a big empty space."
      },
      "later": {
       "label": "Stay quiet, then tell Tomás at lunch, “I’m sorry about Peanut”",
       "impact": "Saying sorry later is kind, and Tomás will remember it. But in the moment, he sat through the giggles alone. Brody may think his words were okay.",
       "next": "Next time, say one short thing right away, like “Hey, he’s sad. Be nice.”",
       "close": "A quiet sorry helps, and a brave word helps more."
      }
     }
    },
    "early": {
     "text": "Your friend Tomás is sad. His hamster, Peanut, died. Brody says, “It was just a hamster.” Some kids laugh. Tomás looks down.",
     "ask": "What do you do?",
     "talk": "How can you help a friend who is sad?",
     "choices": {
      "speak": {
       "label": "Say, “He loved Peanut. Please stop”",
       "impact": "Brody stops laughing. Tomás knows you care. Now he is not alone.",
       "next": "Sit with Tomás. Ask him about Peanut.",
       "close": "God cares about every little animal."
      },
      "laugh": {
       "label": "Laugh with Brody",
       "impact": "Laughing is easy when others do it. But Tomás feels more sad. His pet was his friend.",
       "next": "Tell Tomás, “Sorry I laughed. I’m sad for you.”",
       "close": "Little pets can be big friends."
      },
      "later": {
       "label": "Stay quiet, then say sorry at lunch",
       "impact": "Saying sorry is kind. But Tomás felt alone when kids laughed.",
       "next": "Next time, say, “Stop. He is sad,” right away.",
       "close": "Brave words help sad friends."
      }
     }
    },
    "high": {
     "title": "Just a dog?",
     "text": "Before first period, your friend Tomás quietly tells you his dog, Peanut, died last night. Peanut was older than his little brother, and Tomás’s eyes are still red. Brody overhears and laughs, “Bro, it’s a dog. You’re going to cry over a dog?” A couple of people snicker, and Tomás turns back to his notebook.",
     "ask": "Tomás won’t look up. What do you do?",
     "talk": "When has someone made your grief seem small? What helps you take someone else’s loss seriously, even when it’s not one you share?",
     "choices": {
      "speak": {
       "label": "Say evenly, “He’s had Peanut his whole life. Give him a break,” then move your seat next to Tomás",
       "impact": "One calm sentence can shift the mood of a room. Brody may have just been trying to be funny, but now he hears that this loss is real. Sitting beside Tomás tells him someone is taking his grief seriously in a room where it is easy to feel foolish for it.",
       "next": "At lunch, ask Tomás for his favorite Peanut story. Check in again in a week, when everyone else has forgotten.",
       "close": "God doesn’t forget even the smallest creature, and good friends don’t either."
      },
      "laugh": {
       "label": "Let out a small laugh with everyone else so the moment passes",
       "impact": "Laughing along when a room laughs is almost automatic. But Tomás may take it as proof that his grief is embarrassing and start hiding it. Losing a pet you grew up with means losing a companion who was there through everything.",
       "next": "Find Tomás later and own it: “Sorry I laughed. I know how much Peanut meant to you.”",
       "close": "A pet can leave a big empty space."
      },
      "later": {
       "label": "Stay out of it in class, then message Tomás later, “Really sorry about Peanut”",
       "impact": "Reaching out privately is kind, and he will likely remember it. But in the moment, Tomás sat through the laughing on his own, and Brody walked away thinking it was fine to say. Private kindness is good, but sometimes a friend also needs public backup.",
       "next": "Next time, try one short line right away, like “Come on, he’s actually upset.” It doesn’t have to be a big stand.",
       "close": "A quiet sorry helps, and a brave word helps more."
      }
     }
    },
    "adult": {
     "title": "Just a dog?",
     "place": "Office · Monday morning",
     "text": "Your coworker Tomás quietly mentions that his dog, Peanut, died over the weekend. Peanut was fifteen and had been with him through three moves and two jobs. Brody, at the next desk, laughs, “It’s a dog, man. Get a puppy.” A couple of people chuckle, and Tomás turns back to his screen without a word.",
     "ask": "Tomás has gone quiet. What do you do?",
     "talk": "When has someone made your grief seem small? How do you take seriously a loss that you haven’t personally felt?",
     "choices": {
      "speak": {
       "label": "Say evenly, “Peanut was with him fifteen years. Go easy,” then pull a chair over to Tomás’s desk",
       "impact": "One calm sentence can shift the mood of an office. Brody may simply have been trying to be light, but now he hears that this loss is real. Sitting with Tomás tells him someone takes his grief seriously in a place where it is easy to feel foolish for it.",
       "next": "Ask Tomás to tell you about Peanut over lunch. Check in again in a week or two, when everyone else has moved on.",
       "close": "God doesn’t forget even the smallest creature, and good friends don’t either."
      },
      "laugh": {
       "label": "Give a small laugh along with the others so the moment passes",
       "impact": "Laughing along is almost automatic when a room laughs. But Tomás may take it as proof that his grief is embarrassing and keep it to himself from now on. A companion of fifteen years leaves a real hole, whatever species.",
       "next": "Stop by his desk later and own it: “Sorry I laughed. I know Peanut meant a lot to you.”",
       "close": "A pet can leave a big empty space."
      },
      "later": {
       "label": "Stay out of it, then send Tomás a private message: “So sorry about Peanut”",
       "impact": "Reaching out privately is kind, and he will likely remember it. But in the moment, Tomás sat through the laughter alone, and Brody concluded the comment was fine. Private kindness matters, and sometimes a colleague also needs someone to speak up out loud.",
       "next": "Next time, try one short line in the moment, such as “He’s actually hurting. Let’s ease up.” It doesn’t need to be a confrontation.",
       "close": "A quiet sorry helps, and a brave word helps more."
      }
     }
    }
   }
  },
  {
   "id": "comfort-doorframe",
   "title": "Pencil marks on the doorframe",
   "place": "Your old house · moving day",
   "verse": {
    "ref": "Psalm 90:1",
    "usfm": "PSA.90.1"
   },
   "text": "The rooms are empty now, and your footsteps echo. Mom calls, “Five more minutes, then we go.” On the kitchen doorframe are the pencil marks showing how tall you were on every birthday since you were three. Your eyes sting. This is the only home you remember.",
   "ask": "Five minutes left. What do you do?",
   "alt": "In an empty kitchen, your mom stands nearby with a caring face while you hug your arms.",
   "talk": "What place has felt like home to you? What helps you say goodbye to something you love?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "sad",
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
     "id": "stomp",
     "kind": "risky",
     "act": "refuse",
     "label": "Stomp out to the car and say, “I’m not saying goodbye to anything”",
     "impact": "Feeling angry about leaving is normal, and sadness often shows up as mad. But skipping the goodbye might leave you wishing for one more look later. Mom is sad to leave too, and now she says goodbye by herself.",
     "next": "If there is time, go back in for one minute. If not, tell Mom in the car, “I’m really sad about the house,” and ask what she will miss.",
     "close": "It’s okay to be mad and sad about leaving."
    },
    {
     "id": "rooms",
     "kind": "strong",
     "act": "ask",
     "label": "Ask Mom to walk through each room with you, sharing one thing you’ll each remember",
     "impact": "Saying goodbye room by room gives your sadness somewhere to go. Mom gets to remember with you, and you both carry the memories out the door. The house stays behind, but the people who made it home come with you.",
     "next": "Take a photo of the pencil marks. At the new house, ask to start new marks on a doorframe there, and thank God for both homes.",
     "close": "Home is more than a house, and God goes with you."
    },
    {
     "id": "alone",
     "kind": "mixed",
     "act": "silent",
     "label": "Touch the pencil marks one last time, then go sit alone on the porch without a word",
     "impact": "Touching the marks is a real way to say goodbye. But sitting alone keeps all the sadness inside you. Mom might be feeling the very same thing, and neither of you gets to share it.",
     "next": "Before the car pulls away, tell Mom one memory, like “Remember the birthday the cake slid off the plate?” Then ask what she will miss most.",
     "close": "Sad things feel lighter when you share them."
    }
   ],
   "levels": {
    "upper": {
     "text": "The rooms are empty, and your footsteps echo. Mom calls, “Five more minutes, then we go.” On the kitchen doorframe are pencil marks of how tall you were every birthday. Your eyes sting. This is the only home you remember.",
     "ask": "Five minutes left. What do you do?",
     "talk": "What place feels like home to you? What helps you say goodbye to something you love?",
     "choices": {
      "stomp": {
       "label": "Stomp out to the car and say, “I’m not saying goodbye”",
       "impact": "Feeling mad about leaving is normal. But skipping the goodbye might leave you wishing for one more look. Mom is sad too, and now she says goodbye alone.",
       "next": "If there’s time, go back in for one minute. If not, tell Mom in the car, “I’m really sad about the house.”",
       "close": "It’s okay to feel mad and sad about leaving."
      },
      "rooms": {
       "label": "Ask Mom to walk through each room with you and share one memory",
       "impact": "Saying goodbye room by room helps your sad feelings come out. Mom remembers with you. The house stays, but the people who made it home come along.",
       "next": "Take a photo of the pencil marks. At the new house, start new marks and thank God for both homes.",
       "close": "Home is more than a house, and God goes with you."
      },
      "alone": {
       "label": "Touch the pencil marks, then sit alone on the porch and say nothing",
       "impact": "Touching the marks is a good way to say goodbye. But sitting alone keeps the sad feelings inside. Mom might feel the same way.",
       "next": "Before you drive away, tell Mom one memory from the house. Ask what she will miss most.",
       "close": "Sad things feel lighter when you share them."
      }
     }
    },
    "early": {
     "text": "Your family is moving today. The house is empty. Pencil marks on the wall show how tall you grew. You feel sad. Mom says, “Time to go soon.”",
     "ask": "What do you do?",
     "talk": "What do you love about your home?",
     "choices": {
      "stomp": {
       "label": "Stomp to the car and say, “No goodbyes!”",
       "impact": "You feel mad and sad. That is okay. But later you may wish you said goodbye.",
       "next": "Tell Mom, “I’m sad we are leaving.”",
       "close": "It is okay to be sad about moving."
      },
      "rooms": {
       "label": "Ask Mom to say goodbye to each room with you",
       "impact": "You and Mom remember fun things. You feel sad together. That helps.",
       "next": "Take a picture of the pencil marks. Thank God for your home.",
       "close": "God comes with you to your new home."
      },
      "alone": {
       "label": "Touch the marks, then sit alone",
       "impact": "You say goodbye to the marks. That is good. But you keep the sad all inside.",
       "next": "Tell Mom one happy thing about the house.",
       "close": "Sharing sad feelings helps."
      }
     }
    },
    "high": {
     "text": "The house is empty now, and every step echoes. Mom calls from the driveway, “Five more minutes, then we need to hit the road.” On the kitchen doorframe are pencil marks of your height on every birthday since you were three. Your eyes sting. You have never lived anywhere else.",
     "ask": "Five minutes left. What do you do?",
     "talk": "Which place has felt most like home to you, and why? What helps you let go of something you love?",
     "choices": {
      "stomp": {
       "label": "Walk straight out to the car and say, “I’m not doing the sentimental goodbye thing”",
       "impact": "Feeling angry about the move is normal, and grief often shows up as irritation. But skipping the goodbye can leave you wishing later that you had taken one more look. Mom is leaving this house too, and now she does it without you.",
       "next": "If there is still time, go back in for a minute. If not, say in the car, “Honestly, I’m really sad about leaving,” and ask what she will miss.",
       "close": "You can be angry and sad about leaving at the same time."
      },
      "rooms": {
       "label": "Ask Mom to walk through each room with you, each of you naming one thing you’ll remember there",
       "impact": "A slow goodbye gives the grief somewhere to go instead of leaving it to ambush you later. Mom gets to remember alongside you, and you carry those memories out together. The house stays behind, but the people who made it home do not.",
       "next": "Take a photo of the pencil marks before you leave. Thank God honestly for this house, and ask him to make the next one home too.",
       "close": "Home is more than a house, and God goes with you."
      },
      "alone": {
       "label": "Run your hand over the pencil marks, then go sit on the porch steps alone until it’s time",
       "impact": "Touching the marks is a real goodbye, and needing a minute alone is fair. But keeping it all to yourself means the sadness stays sealed up. Mom is very likely feeling the same thing, and neither of you gets to share it.",
       "next": "Before the car pulls away, tell Mom one memory from the house and ask which room she will miss most.",
       "close": "Grief gets lighter when it’s shared."
      }
     }
    },
    "adult": {
     "title": "Pencil marks on the doorframe",
     "place": "Your childhood home · closing day",
     "text": "Mom is moving to a smaller apartment, and the house you grew up in sold last month. You came to help with the last walk-through, and your footsteps echo. On the kitchen doorframe are the pencil marks of your height on every birthday from three to eighteen. Mom calls, “Five more minutes. The new owners are coming.” Your eyes sting.",
     "ask": "Five minutes left. What do you do?",
     "talk": "Which place has felt most like home to you? How do you let go of a place that holds so much of your story?",
     "choices": {
      "stomp": {
       "label": "Go wait in the car and say, “Let’s just go. There’s no point dragging this out”",
       "impact": "Wanting to get it over with is understandable, and grief often shows up as impatience. But skipping the goodbye can leave a regret that surfaces years later. Mom is leaving the house she raised you in, and now she says goodbye alone.",
       "next": "If there is still time, go back in for a minute. If not, tell her in the car, “That was harder than I expected,” and ask what she will miss.",
       "close": "You can be impatient and heartbroken at the same time."
      },
      "rooms": {
       "label": "Ask Mom to walk through each room with you, each of you naming one memory there",
       "impact": "A slow goodbye gives the grief somewhere to go. It also gives your mother, who is letting go of far more than you are, someone to remember with. The house stays behind, but the people who made it home leave together.",
       "next": "Photograph the pencil marks. Help Mom choose a spot in her new apartment for something from the old house, and thank God together for both homes.",
       "close": "Home is more than a house, and God goes with you."
      },
      "alone": {
       "label": "Run your hand over the pencil marks, then go sit on the porch alone until it’s time",
       "impact": "Touching the marks is a real goodbye, and needing a moment alone is fair. But keeping it to yourself means the sadness stays sealed up. Your mother is almost certainly feeling the same thing, and neither of you gets to share it.",
       "next": "Before you drive away, tell Mom one memory from the house and ask which room she will miss most. Then stay with her on the porch a minute longer.",
       "close": "Grief gets lighter when it’s shared."
      }
     }
    }
   }
  },
  {
   "id": "comfort-flag",
   "title": "The orange flag is missing",
   "place": "Soccer field · Saturday game",
   "verse": {
    "ref": "Job 2:11–13",
    "usfm": "JOB.2.11-13"
   },
   "text": "Malia’s grandpa came to every one of your team’s games, waving a little orange flag. He died last month, and today is her first game back. During warm-ups, she keeps looking at the spot in the stands where he always sat. She hasn’t said a word.",
   "ask": "Warm-ups are almost over. What do you do?",
   "alt": "On a soccer field, a teammate in a jersey stands looking down and sad while you stand beside her with a caring look.",
   "talk": "Who has stayed with you when you were sad? How can you tell if someone wants to talk or just wants company?",
   "scene": {
    "bg": "field",
    "me": [
     "caring",
     "down"
    ],
    "them": [
     [
      "k12",
      "sad",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "focus",
     "kind": "risky",
     "act": "ignore",
     "label": "Leave her alone and focus on the game, since bringing it up might make her cry",
     "impact": "Not wanting to upset her before a game is thoughtful. But Malia may feel like everyone has already forgotten her grandpa. Acting like nothing happened can feel lonelier than a few tears would.",
     "next": "At halftime, stand by her and say, “I miss seeing your grandpa’s flag.” Then just stay near her.",
     "close": "Remembering with someone is a gift."
    },
    {
     "id": "forhim",
     "kind": "mixed",
     "act": "kind",
     "label": "Give her a high five and say, “Play great today for your grandpa”",
     "impact": "You remembered him, and that matters. But a sad heart might hear pressure in those words, as if she has to play well to honor him. If she has a rough game, she could feel like she let him down.",
     "next": "Try, “I miss your grandpa too. Play however you play. We’ve got you.” That remembers him without adding weight.",
     "close": "Comfort lifts weight. It doesn’t add it."
    },
    {
     "id": "stand",
     "kind": "strong",
     "act": "help",
     "label": "Stand next to her, look at the stands too, and say, “I miss his orange flag.” Then stay quiet with her",
     "impact": "Saying something about him lets Malia know her grandpa isn’t forgotten. Staying quiet beside her is comfort too, because she doesn’t have to explain anything. Sometimes the best friends just sit with you in it.",
     "next": "After the game, ask if she wants to talk about her grandpa or just get a snack together. Either answer is okay.",
     "close": "Sometimes the best comfort is just being there."
    }
   ],
   "levels": {
    "upper": {
     "text": "Malia’s grandpa came to every one of your team’s games. He always waved a little orange flag. He died last month, and today is Malia’s first game back. She keeps looking at his spot in the stands. She hasn’t said a word.",
     "ask": "Warm-ups are almost over. What do you do?",
     "talk": "Who has stayed with you when you were sad? How can you tell if someone wants to talk?",
     "choices": {
      "focus": {
       "label": "Leave her alone and focus on the game so she won’t cry",
       "impact": "Not wanting to upset her is thoughtful. But Malia may feel like everyone forgot her grandpa. Acting like nothing happened can feel lonely.",
       "next": "At halftime, stand by her and say, “I miss your grandpa’s flag.” Then stay near her.",
       "close": "Remembering together is a gift."
      },
      "forhim": {
       "label": "Give her a high five and say, “Play great for your grandpa”",
       "impact": "You remembered him, and that matters. But she might feel like she has to play well for him. A bad game could make her feel worse.",
       "next": "Try, “I miss your grandpa too. We’ve got you, no matter what.”",
       "close": "Comfort should feel light, not heavy."
      },
      "stand": {
       "label": "Stand by her and say, “I miss his orange flag.” Then stay quiet with her",
       "impact": "Malia knows her grandpa is not forgotten. Being quiet together is comfort too. She doesn’t have to explain anything.",
       "next": "After the game, ask if she wants to talk or just get a snack. Either answer is fine.",
       "close": "Sometimes the best comfort is just being there."
      }
     }
    },
    "early": {
     "text": "Malia’s grandpa came to all your games. He waved an orange flag. Now he has died. Today Malia looks at his empty seat. She looks sad.",
     "ask": "What do you do?",
     "talk": "Who stays with you when you are sad?",
     "choices": {
      "focus": {
       "label": "Leave her alone and just play",
       "impact": "You don’t want her to cry. But she may think everyone forgot her grandpa.",
       "next": "Stand by her. Say, “I miss your grandpa.”",
       "close": "Remembering together helps."
      },
      "forhim": {
       "label": "Say, “Play great for your grandpa!”",
       "impact": "You remember her grandpa. That is kind. But now she may worry about playing well.",
       "next": "Say, “I miss him too. We love you.”",
       "close": "Kind words should feel soft."
      },
      "stand": {
       "label": "Stand by her and say, “I miss his flag”",
       "impact": "Malia knows you remember. You stand close together. She does not feel alone.",
       "next": "After the game, ask, “Want to sit with me?”",
       "close": "Being close is a kind of help."
      }
     }
    },
    "high": {
     "text": "Malia’s grandpa came to every game since you were both in rec league, waving the same faded orange flag from the third row. He died last month, and today is her first game back. During warm-ups she keeps glancing at his spot in the bleachers. She hasn’t said anything to anyone.",
     "ask": "Warm-ups are almost over. What do you do?",
     "talk": "Who has simply stayed with you in a hard moment? How do you tell whether someone wants to talk or just wants company?",
     "choices": {
      "focus": {
       "label": "Give her space and keep it about the game, so you don’t set her off before kickoff",
       "impact": "Not wanting to upset her right before a game is a considerate instinct. But to Malia, the whole team acting normal can feel like everyone has already forgotten him. Pretending nothing happened is often lonelier than a few tears on the sideline.",
       "next": "At halftime, stand near her and say, “I keep looking for his flag too.” Then just stay there.",
       "close": "Remembering with someone is a gift."
      },
      "forhim": {
       "label": "Bump her fist and say, “Go win this one for your grandpa”",
       "impact": "You remembered him, and that genuinely matters. But grief can hear pressure in those words, as if this game is now a test of how well she honors him. If it doesn’t go well, she may feel she let him down on top of missing him.",
       "next": "Try instead, “I miss seeing your grandpa out there. However today goes, we’ve got you.” That honors him without adding weight.",
       "close": "Comfort lifts weight. It doesn’t add it."
      },
      "stand": {
       "label": "Stand beside her facing the bleachers and say, “I miss his flag,” then let the silence be okay",
       "impact": "Naming her grandpa tells Malia he isn’t forgotten. Staying quiet beside her is its own comfort, because she doesn’t have to explain or perform anything. Job’s friends did their best comforting before they said a word.",
       "next": "After the game, ask whether she wants to talk about him or just grab food. Either answer is fine, and check in again next week.",
       "close": "Sometimes the best comfort is simply being there."
      }
     }
    },
    "adult": {
     "place": "Rec league field · Saturday game",
     "text": "Malia’s grandfather came to nearly every game your adult rec league team played, waving a faded orange flag from the third row and heckling the referees cheerfully. He died last month at ninety. Today is Malia’s first game back. During warm-ups she keeps glancing at his empty spot in the bleachers. She hasn’t said much to anyone.",
     "ask": "Warm-ups are almost over. What do you do?",
     "talk": "Who has simply stayed with you in a hard season? How do you discern whether someone wants to talk or just wants company?",
     "choices": {
      "focus": {
       "label": "Keep things light and focused on the game so you don’t upset her before kickoff",
       "impact": "Not wanting to stir up grief right before a game is considerate. But to Malia, a whole team acting normal can feel like everyone has already moved on from him. Pretending nothing happened is often lonelier than a few tears on the sideline.",
       "next": "At halftime, stand near her and say, “I keep looking for his flag too.” Then simply stay there.",
       "close": "Remembering with someone is a gift."
      },
      "forhim": {
       "label": "Clap her on the shoulder and say, “Let’s win this one for your grandfather”",
       "impact": "You remembered him, and that genuinely matters. But grief can hear pressure in those words, as if this game is a test of how well she honors him. If it goes badly, she may feel she let him down on top of missing him.",
       "next": "Try instead, “I miss seeing your grandfather out there. However today goes, we’ve got you.” That honors him without adding weight.",
       "close": "Comfort lifts weight. It doesn’t add it."
      },
      "stand": {
       "label": "Stand beside her facing the bleachers and say, “I miss his flag,” then let the silence be okay",
       "impact": "Naming her grandfather tells Malia he isn’t forgotten. Staying quietly beside her is its own comfort, because she doesn’t have to explain or perform. Job’s friends did their best comforting in the days before they said a word.",
       "next": "After the game, ask whether she would like to talk about him or just grab a meal. Either answer is fine. Check in again next month, too.",
       "close": "Sometimes the best comfort is simply being there."
      }
     }
    }
   }
  }
 ]
});
