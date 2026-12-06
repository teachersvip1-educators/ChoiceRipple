/* ChoiceLabs — Changes and new beginnings (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js change */
CRData.pack({
 "topic": "change",
 "scenarios": [
  {
   "id": "change-newbaby",
   "title": "Not now, buddy",
   "place": "Living room · Sunday afternoon",
   "text": "Your baby brother Nico has finally fallen asleep on Dad’s shoulder. You hold up the model rocket you and Dad started before Nico was born. Dad whispers, “Not now, buddy.” It’s the third “not now” today, and your throat gets tight.",
   "ask": "Dad keeps rocking Nico. What do you do?",
   "alt": "In a living room, Dad holds his arms close and looks at you gently while you clutch a stack of rocket instructions.",
   "talk": "When has a grown-up you love been busy with someone else? What helped you find time together?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "stung",
     "hold",
     "papers"
    ],
    "them": [
     [
      "dad",
      "caring",
      "hug"
     ]
    ]
   },
   "choices": [
    {
     "id": "loud",
     "kind": "risky",
     "act": "yell",
     "label": "Say, louder than you mean to, “You always say not now!”",
     "impact": "Waiting all weekend is hard, so feeling pushed aside makes sense. But a loud voice could wake Nico, and then Dad has a crying baby and an upset kid at the same time. He might hear the noise more than the hurt underneath it.",
     "next": "Try again once things are calm: “Sorry I was loud. I miss doing stuff with you. Can we pick a time for the rocket?”",
     "close": "Missing someone is easier to hear in a quiet voice."
    },
    {
     "id": "plan",
     "kind": "strong",
     "act": "ask",
     "label": "Whisper, “Can we pick a time today for the rocket, just us?”",
     "impact": "A real time is easier for Dad to say yes to than “now.” It tells him you miss him without making him choose between you and the baby. Even a short stretch during Nico’s next nap can feel like your old weekends.",
     "next": "When he names a time, set out the pieces ahead so you can jump right in. Then thank him, even if it’s shorter than you hoped.",
     "close": "A new baby changes the schedule, not how much you matter."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "silent",
     "label": "Say, “It’s fine,” and carry the rocket back to your room",
     "impact": "Staying quiet so Nico can sleep is thoughtful. But “it’s fine” hides how much you miss this time with Dad. He may think you really don’t mind, so the rocket could sit in its box for weeks.",
     "next": "Later, tell him the true part: “It’s not really fine. I miss our project time. Can we plan some?”",
     "close": "Being patient is kind. Saying what you need is kind too."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your baby brother Nico just fell asleep on Dad’s shoulder. You hold up the model rocket you and Dad started before Nico was born. Dad whispers, “Not now, buddy.” That’s the third “not now” today. Your throat feels tight.",
     "ask": "Dad keeps rocking Nico. What do you do?",
     "talk": "When has a grown-up you love been busy with someone else? What helped?",
     "choices": {
      "loud": {
       "label": "Say loudly, “You always say not now!”",
       "impact": "Waiting all weekend is hard, so feeling upset makes sense. But a loud voice could wake Nico. Then Dad has a crying baby and an upset kid at once.",
       "next": "When it’s calm, try again: “Sorry I was loud. I miss doing stuff with you. Can we pick a time?”",
       "close": "Missing someone is easier to hear in a quiet voice."
      },
      "plan": {
       "label": "Whisper, “Can we pick a time today for the rocket?”",
       "impact": "A real time is easier to say yes to than “now.” Dad learns that you miss him. A short time during Nico’s next nap can still feel special.",
       "next": "Set out the rocket pieces before your time starts. Then say thank you, even if it’s short.",
       "close": "A new baby changes the plan, not how much you matter."
      },
      "fine": {
       "label": "Say, “It’s fine,” and take the rocket to your room",
       "impact": "Being quiet so Nico can sleep is thoughtful. But “it’s fine” hides how much you miss Dad. He may think you don’t mind at all.",
       "next": "Later, say the true part: “I miss our rocket time. Can we plan some?”",
       "close": "Being patient is kind. Saying what you need is kind too."
      }
     }
    },
    "early": {
     "text": "Your new baby brother, Nico, is asleep on Dad. You hold up your rocket kit. Dad whispers, “Not now.” He said that before too. You feel sad.",
     "ask": "Dad is rocking Nico. What do you do?",
     "talk": "When did you have to wait for a grown-up? What helped?",
     "choices": {
      "loud": {
       "label": "Say loudly, “You always say not now!”",
       "impact": "You are sad, and that makes sense. But Nico wakes up and cries. Now Dad is upset too.",
       "next": "Say, “Sorry I was loud. Can we play later?”",
       "close": "A soft voice helps Dad hear you."
      },
      "plan": {
       "label": "Whisper, “Can we build it at nap time?”",
       "impact": "Dad smiles and nods. He knows you miss him. You get time just for you two.",
       "next": "Get the rocket ready. Say thank you after.",
       "close": "A baby changes things. You still matter."
      },
      "fine": {
       "label": "Say, “Okay,” and go to your room",
       "impact": "Being quiet is kind to Nico. But Dad does not know you are sad. The rocket stays in the box.",
       "next": "Later, tell Dad, “I miss playing with you.”",
       "close": "Tell Dad what you need."
      }
     }
    }
   }
  },
  {
   "id": "change-shift",
   "title": "Mom’s new hours",
   "place": "Front hall · after school",
   "text": "Mom started a new evening shift this week. You get home just as she’s heading out with her bag. “Quick, tell me about your day!” she says, checking the time. You saved up a whole story about the science fair, and now there are two minutes.",
   "ask": "Mom is at the door. What do you say?",
   "alt": "In a living room, Mom stands ready to leave and talks with one hand out, while you stand with your arms crossed.",
   "talk": "Has someone’s schedule at your home changed? What helps you stay close when you have less time together?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "down",
     "crossed"
    ],
    "them": [
     [
      "mom",
      "hopeful",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "never",
     "kind": "risky",
     "act": "ignore",
     "label": "Shrug and say, “Forget it. You’re never here anymore”",
     "impact": "Losing your after-school talks is a real loss, and feeling hurt makes sense. But Mom probably took these hours for a good reason and already misses you. Hearing “never” as she leaves could make her whole shift feel heavy.",
     "next": "Leave a note for her to find tonight: “Sorry I was grumpy. I just miss you. Here’s my science fair story.”",
     "close": "Hurt that sounds like blame is hard to hear."
    },
    {
     "id": "someday",
     "kind": "mixed",
     "act": "kind",
     "label": "Say, “It was good. Have a nice shift!” and save the story for someday",
     "impact": "Sending her off with a smile is a gift on a busy day. But “someday” can slip away, and the stories start to pile up. Mom may not realize you need a new way to share your days with her.",
     "next": "This weekend, ask for a plan: “Now that you work evenings, can we find a new time to catch up?”",
     "close": "A kind goodbye helps. A new plan helps more."
    },
    {
     "id": "newtime",
     "kind": "strong",
     "act": "ask",
     "label": "Give her the one-line version, then ask, “Can we have breakfast together and I’ll tell you the rest?”",
     "impact": "Mom gets the big news and leaves smiling. Asking for a new time shows you want to stay close, not just that you’re upset about the change. Breakfast or a note on the counter might become your new routine.",
     "next": "Write the best part on a sticky note for her to find when she gets home. Then tell her the rest over breakfast.",
     "close": "When an old routine ends, you can build a new one together."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom started working evenings this week. You get home just as she’s leaving with her bag. “Quick, tell me about your day!” she says. You have a whole story about the science fair, and there are only two minutes.",
     "ask": "Mom is at the door. What do you say?",
     "talk": "Has someone’s schedule at your home changed? What helps you stay close?",
     "choices": {
      "never": {
       "label": "Shrug and say, “Forget it. You’re never here anymore”",
       "impact": "Missing your talks with Mom is real, and feeling hurt makes sense. But Mom probably misses you too. Hearing “never” could make her whole shift feel sad.",
       "next": "Leave her a note for tonight: “Sorry I was grumpy. I miss you. Here’s my science fair story.”",
       "close": "Hurt that sounds like blame is hard to hear."
      },
      "someday": {
       "label": "Say, “It was good. Have a nice shift!” and keep the story",
       "impact": "Sending her off with a smile is kind. But the stories can pile up with no time to tell them. Mom may not know you need a new way to share.",
       "next": "This weekend, ask, “Can we find a new time to catch up?”",
       "close": "A kind goodbye helps. A new plan helps more."
      },
      "newtime": {
       "label": "Tell her the short version, then ask, “Can we talk more at breakfast?”",
       "impact": "Mom hears the big news and leaves smiling. Asking for a new time shows you want to stay close. Breakfast could become your new talking time.",
       "next": "Write the best part on a sticky note for her to find later. Tell her the rest at breakfast.",
       "close": "When an old routine ends, you can start a new one."
      }
     }
    },
    "early": {
     "text": "Mom has a new work time. She leaves when you get home. “Tell me about your day, fast!” she says. You have a big story. There is no time.",
     "ask": "Mom is at the door. What do you say?",
     "talk": "Who do you like to tell about your day? When do you tell them?",
     "choices": {
      "never": {
       "label": "Say, “Forget it. You are never here!”",
       "impact": "You miss Mom, so you feel sad. But Mom misses you too. Now she leaves feeling sad.",
       "next": "Draw Mom a picture of your story. Leave it by her bed.",
       "close": "Say “I miss you” instead."
      },
      "someday": {
       "label": "Say, “It was good. Bye, Mom!”",
       "impact": "That is a kind goodbye. But your big story stays inside. Mom does not get to hear it.",
       "next": "Tomorrow, ask Mom, “When can I tell you my stories now?”",
       "close": "Your stories still matter."
      },
      "newtime": {
       "label": "Tell one fast part. Ask, “More at breakfast?”",
       "impact": "Mom smiles and says yes. She hears the best part now. Breakfast is your new story time.",
       "next": "Tomorrow at breakfast, tell Mom the whole story.",
       "close": "You can make a new time to talk."
      }
     }
    }
   }
  },
  {
   "id": "change-newteacher",
   "title": "Mr. Abara’s first week",
   "place": "Classroom · Monday morning",
   "text": "Ms. Kowalski moved to another school over winter break, and Mr. Abara is your new teacher. Today he says the reading corner beanbags are going, and everyone will read at desks. Joaquín groans, and a few kids join in. You loved that corner, and your stomach drops.",
   "ask": "Mr. Abara looks around the room. What do you do?",
   "alt": "In a classroom, your new teacher speaks with one hand out while a classmate pouts with crossed arms, and an awkward quiet fills the room.",
   "talk": "Has a new teacher, coach or leader ever changed something you liked? What helped you get used to it?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "worried",
     "hug"
    ],
    "them": [
     [
      "teacher",
      "neutral",
      "half"
     ],
     [
      "k5",
      "pout",
      "crossed"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "askhim",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Raise your hand and ask, “Could we still use the beanbags sometimes, like for Friday reading?”",
     "impact": "Asking calmly gives Mr. Abara a chance to explain his reasons and maybe meet the class halfway. It also shows him what you loved about Ms. Kowalski’s room. He might say no, but he’ll see that you’re willing to work with him.",
     "next": "Whatever he answers, give his way a fair try for a week. Then tell him one thing that’s working for you.",
     "close": "New teachers need a fair chance, just like new students."
    },
    {
     "id": "groan",
     "kind": "risky",
     "act": "joke",
     "to": 1,
     "label": "Groan with Joaquín and mutter, “Ms. Kowalski would never”",
     "impact": "Missing a teacher you liked is real, and groaning together can feel like the class agreeing. But on his first week, Mr. Abara could hear it as the whole room against him. That can make the next months tenser for everyone, you included.",
     "next": "Start fresh after class: “Sorry about the groaning. I really liked the reading corner. Could we talk about it?”",
     "close": "Missing the old way doesn’t have to mean fighting the new one."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Say nothing and read at your desk, missing the corner the whole time",
     "impact": "Going along without a fuss is respectful, and it gives the change a chance. But Mr. Abara can’t know what mattered to you if nobody tells him. The sad feeling might hang on all week.",
     "next": "Leave him a short note: “I loved reading in the beanbags. Could we try them on Fridays?”",
     "close": "You can go along and still say what you miss."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Kowalski moved to a new school over break. Now Mr. Abara is your teacher. Today he says the reading corner beanbags are going away. Joaquín groans loudly, and other kids join in. You loved that corner.",
     "ask": "Mr. Abara looks around the room. What do you do?",
     "talk": "Has a new teacher or coach ever changed something you liked? What helped you get used to it?",
     "choices": {
      "askhim": {
       "label": "Raise your hand and ask, “Could we still use the beanbags on Fridays?”",
       "impact": "Asking calmly gives Mr. Abara a chance to explain. He also learns what you loved about your old room. He might say no, but he sees you want to work with him.",
       "next": "Give his way a fair try for a week. Then tell him one thing you like about it.",
       "close": "New teachers need a fair chance too."
      },
      "groan": {
       "label": "Groan with Joaquín and mutter, “Ms. Kowalski would never”",
       "impact": "Missing your old teacher is real. But Mr. Abara is new too, and groaning could feel like the class is against him. That makes the next weeks harder for everyone.",
       "next": "After class, say, “Sorry about the groaning. I just really liked the reading corner.”",
       "close": "Missing the old way doesn’t mean fighting the new one."
      },
      "quiet": {
       "label": "Say nothing and read at your desk, feeling sad",
       "impact": "Going along without a fuss is respectful. But Mr. Abara can’t know what mattered to you. The sad feeling might stay all week.",
       "next": "Leave him a note: “I loved the beanbags. Could we use them on Fridays?”",
       "close": "You can go along and still say what you miss."
      }
     }
    },
    "early": {
     "text": "Your teacher moved away. Mr. Abara is your new teacher. He says the beanbags in the book nook are going. Joaquín groans. You loved the book nook.",
     "ask": "What do you do?",
     "talk": "What is something new at school this year? How does it feel?",
     "choices": {
      "askhim": {
       "label": "Raise your hand. Ask, “Can we use them sometimes?”",
       "impact": "Mr. Abara listens. He tells you why. Now he knows you love the book nook.",
       "next": "Try his new way. See what you like about it.",
       "close": "New teachers need a chance too."
      },
      "groan": {
       "label": "Groan with Joaquín, “Our old teacher was better!”",
       "impact": "You miss your old teacher. That makes sense. But Mr. Abara feels sad when the class groans.",
       "next": "Later, say, “Sorry I groaned. I just miss the book nook.”",
       "close": "Be kind to new people too."
      },
      "quiet": {
       "label": "Say nothing and feel sad",
       "impact": "You are calm, and that is good. But Mr. Abara does not know you are sad. He cannot help.",
       "next": "Tell him, “I miss the beanbags.”",
       "close": "It is okay to say what you miss."
      }
     }
    }
   }
  },
  {
   "id": "change-dinosaurs",
   "title": "The dinosaur bin",
   "place": "Playroom · Saturday morning",
   "text": "Dad is clearing out the playroom while your four-year-old cousin Bao visits. Dad holds up your old bin of dinosaurs. “You haven’t played with these in a year. Want to give them to Bao?” Bao is bouncing. It’s true, but something squeezes in your chest.",
   "ask": "Bao is reaching for the bin. What do you say?",
   "alt": "In a living room, Dad smiles and holds something out while a little cousin happily reaches for it, and you stop to think.",
   "talk": "What is something you loved when you were younger? How do you decide what to keep and what to pass on?",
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
      "smile",
      "offer"
     ],
     [
      "k2",
      "happy",
      "reach"
     ]
    ]
   },
   "choices": [
    {
     "id": "mine",
     "kind": "risky",
     "act": "grab",
     "to": 1,
     "label": "Grab the bin and say, “No, those are mine!”",
     "impact": "Those dinosaurs hold a lot of happy memories, so wanting to hold on makes sense. But grabbing could startle Bao and surprise Dad. The bin might just go back on a shelf where nobody plays with it.",
     "next": "Take a breath and try again: “Sorry, Bao. I just need a minute to pick my favorite first.”",
     "close": "Memories stay with you even when the toys move on."
    },
    {
     "id": "allgo",
     "kind": "mixed",
     "act": "giveIn",
     "to": 0,
     "label": "Hand over the whole bin, even your favorite T. rex, and go quiet",
     "impact": "Giving to Bao is generous, and his face will light up. But letting go of the one you really loved without saying so could leave a pang later. Dad would probably have let you keep it if he knew.",
     "next": "Ask Dad quietly: “Can I keep just the T. rex? It was my very first one.”",
     "close": "Generous and honest can go together."
    },
    {
     "id": "keepone",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Keep your favorite T. rex, then give Bao the rest and show him how they roar",
     "impact": "You hold on to the piece that matters most and pass the rest to someone who will love them. Showing Bao how you used to play turns a goodbye into something fun. Growing out of a toy can feel sad and proud at the same time.",
     "next": "Put the T. rex somewhere you’ll see it, like a shelf. Next visit, ask Bao what the dinosaurs have been up to.",
     "close": "Passing something on can be a way of keeping it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dad is cleaning out the playroom. Your cousin Bao, who is four, is visiting. Dad holds up your old bin of dinosaurs. “You haven’t played with these in a year. Can Bao have them?” Your chest feels squeezed.",
     "ask": "Bao is reaching for the bin. What do you say?",
     "talk": "What did you love when you were younger? How do you decide what to keep?",
     "choices": {
      "mine": {
       "label": "Grab the bin and say, “No, those are mine!”",
       "impact": "Those dinosaurs hold happy memories, so wanting to keep them makes sense. But grabbing could scare Bao. The bin might just sit on a shelf again.",
       "next": "Try again: “Sorry, Bao. I just need to pick my favorite one first.”",
       "close": "Memories stay with you even when toys move on."
      },
      "allgo": {
       "label": "Give him the whole bin, even your favorite T. rex, and go quiet",
       "impact": "Giving to Bao is generous, and he will be thrilled. But giving up your favorite without saying so could hurt later. Dad would likely let you keep one.",
       "next": "Ask Dad quietly, “Can I keep just the T. rex? It was my first one.”",
       "close": "You can be generous and honest at once."
      },
      "keepone": {
       "label": "Keep your T. rex, give Bao the rest, and show him how they roar",
       "impact": "You keep the one that matters most. Bao gets toys he will love. Showing him how you played makes the goodbye fun instead of sad.",
       "next": "Put the T. rex on a shelf where you can see it. Next visit, ask Bao about the dinosaurs.",
       "close": "Passing something on can be a way of keeping it."
      }
     }
    },
    "early": {
     "text": "Dad holds up your old dinosaur bin. “You don’t play with these now. Can Bao have them?” Bao is four. He jumps up and down. You feel funny inside.",
     "ask": "Bao reaches for the bin. What do you say?",
     "talk": "What toy did you love when you were little?",
     "choices": {
      "mine": {
       "label": "Grab the bin. Say, “No! Those are mine!”",
       "impact": "You love those toys. That makes sense. But Bao gets scared and cries.",
       "next": "Say, “Sorry, Bao. Let me pick one first.”",
       "close": "You keep the fun times inside you."
      },
      "allgo": {
       "label": "Give him all of them, even your T. rex",
       "impact": "That is kind to Bao. But you miss your T. rex. You feel sad later.",
       "next": "Ask Dad, “Can I keep just the T. rex?”",
       "close": "You can share and still keep one."
      },
      "keepone": {
       "label": "Keep the T. rex and give Bao the rest",
       "impact": "Bao is so happy. You keep your best one. You show him how they roar.",
       "next": "Put your T. rex on your shelf.",
       "close": "Sharing old toys can feel good."
      }
     }
    }
   }
  },
  {
   "id": "change-pullaway",
   "title": "Kalani’s moving in June",
   "place": "Park court · after school",
   "text": "Ever since Kalani told you his family is moving to another state in June, he’s been different. Today at the court he passes to everyone but you, then leaves with barely a wave. Yesterday you heard him mutter, “What’s the point?” You feel confused and a little hurt.",
   "ask": "Kalani is heading for the gate. What do you do?",
   "alt": "At a park, a friend holds a ball and looks sad while you shrug, unsure what to say.",
   "talk": "Have you ever had a friend move or switch schools? What would you want a friend to say to you before you moved?",
   "scene": {
    "bg": "field",
    "me": [
     "confused",
     "shrug"
    ],
    "them": [
     [
      "k9",
      "sad",
      "hold",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "space",
     "kind": "mixed",
     "act": "walk",
     "to": "solo",
     "label": "Let him go and figure you’ll talk when he’s ready",
     "impact": "Giving him space can be kind, because moving is a lot to carry. But if he’s pulling away so goodbye hurts less, waiting could use up the weeks you still have. You might both end up missing each other early.",
     "next": "Send a short message tonight: “Hey, I’m going to miss you. Want to shoot hoops Saturday?”",
     "close": "Space is kind. Too much space can turn into goodbye early."
    },
    {
     "id": "sayit",
     "kind": "strong",
     "act": "kind",
     "label": "Catch up and say, “I’m going to miss you. Can we make the next few weeks count?”",
     "impact": "Saying it plainly could let Kalani stop acting like he doesn’t care. He may be pulling away because goodbyes are hard, not because of you. A plan gives you both something good to hold on to before June.",
     "next": "Make a short list together of things to do before he leaves, and ask for his new address so you can write.",
     "close": "A good goodbye starts long before the last day."
    },
    {
     "id": "pullback",
     "kind": "risky",
     "act": "refuse",
     "label": "Call out, “If you don’t care, I don’t either,” and stop saving him a spot",
     "impact": "Being shut out by a close friend stings, and pulling back can feel like protecting yourself. But if Kalani is just sad about leaving, this could end the friendship before he even moves. Later, you both might wish you’d had those weeks.",
     "next": "Try again tomorrow: “Sorry about yesterday. I think I’m just sad you’re leaving. Can we hang out this week?”",
     "close": "Sometimes “I don’t care” really means “I’ll miss you.”"
    }
   ],
   "levels": {
    "upper": {
     "text": "Kalani told you his family is moving far away in June. Since then he’s been different. Today at the park, he passes to everyone but you. Then he leaves with barely a wave. You feel confused and a little hurt.",
     "ask": "Kalani is heading for the gate. What do you do?",
     "talk": "Have you ever had a friend move away? What would you want a friend to say before you moved?",
     "choices": {
      "space": {
       "label": "Let him go and wait until he wants to talk",
       "impact": "Giving him space can be kind, because moving is hard. But if you both wait, the weeks before June could slip away. You might miss each other early.",
       "next": "Tonight, call him: “I’m going to miss you. Want to play Saturday?”",
       "close": "Space is kind, but too much can feel like goodbye."
      },
      "sayit": {
       "label": "Catch up and say, “I’m going to miss you. Let’s make these weeks count.”",
       "impact": "Saying it plainly lets Kalani know you care. He may be pulling away because goodbyes are hard, not because of you. Now you can plan fun things before June.",
       "next": "Make a list together of things to do before he moves. Ask for his new address so you can write.",
       "close": "A good goodbye starts before the last day."
      },
      "pullback": {
       "label": "Call out, “Fine, I don’t care either,” and stop saving him a spot",
       "impact": "Being left out by a good friend stings. But if Kalani is just sad about moving, this could end your friendship early. You might both wish you had those weeks.",
       "next": "Tomorrow, say, “Sorry about yesterday. I’m sad you’re leaving. Want to hang out?”",
       "close": "Sometimes “I don’t care” means “I’ll miss you.”"
      }
     }
    },
    "early": {
     "text": "Your friend Kalani is moving far away soon. Now he does not play with you much. Today he walks away from you at the park. You feel sad and mixed up.",
     "ask": "Kalani is walking away. What do you do?",
     "talk": "Did a friend ever move away? How did you feel?",
     "choices": {
      "space": {
       "label": "Let him go and wait",
       "impact": "Waiting can be kind. But you both wait a long time. You miss playing together.",
       "next": "Tomorrow, ask Kalani, “Want to play with me?”",
       "close": "Friends can play until moving day."
      },
      "sayit": {
       "label": "Say, “I will miss you. Let’s play lots!”",
       "impact": "Kalani smiles. He is sad about moving too. Now you both have fun before he goes.",
       "next": "Make a list of games to play before he moves.",
       "close": "Saying “I’ll miss you” is brave."
      },
      "pullback": {
       "label": "Say, “Fine! I don’t like you anyway!”",
       "impact": "You feel hurt, so you say mean words. But that is not true. Now you both feel worse.",
       "next": "Say, “Sorry. I’m just sad you are moving.”",
       "close": "Say the sad words, not the mean ones."
      }
     }
    }
   }
  },
  {
   "id": "change-newroom",
   "title": "Boxes by the bed",
   "place": "New apartment · first night",
   "text": "It’s your first night in the new apartment. The streetlight makes strange shapes on the ceiling, and the fridge hums in a way your old one never did. Boxes sit by your bed, still taped shut. You keep picturing your old room, and your eyes sting.",
   "ask": "You can’t fall asleep. What do you do?",
   "alt": "In a dark bedroom, you sit up hugging your arms under a soft glow from above.",
   "talk": "What makes a new place start to feel like home for you? What would you unpack first?",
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
     "id": "corner",
     "kind": "strong",
     "act": "think",
     "label": "Open the box with your blanket and night-light, set them up, and think of three things you liked today",
     "impact": "Familiar things can make a strange room feel a little more like yours. Thinking of three good moments, like pizza on the floor or the big window, gives your mind somewhere new to go. It won’t feel like home tonight, but it’s a real start.",
     "next": "In the morning, tell Mom or Dad it was a hard night, and ask if you can choose where your things go in your room.",
     "close": "Home is something you build, one corner at a time."
    },
    {
     "id": "tablet",
     "kind": "risky",
     "act": "phone",
     "label": "Sneak the tablet into bed and watch show after show until you’re too tired to think",
     "impact": "Wanting to escape the sad feeling makes sense, and shows can feel comforting. But screens late at night usually make it harder to sleep. Tomorrow, your first full day of unpacking, could feel even longer and grumpier.",
     "next": "Put the tablet back and try something calmer, like your own blanket and a few slow breaths. Tomorrow, tell a grown-up that nights here feel hard.",
     "close": "A tired morning makes everything new feel harder."
    },
    {
     "id": "list",
     "kind": "mixed",
     "act": "write",
     "label": "Turn on the light and write a long list of everything you miss about the old place",
     "impact": "Writing feelings down is a healthy way to let them out, and missing your old home is natural. But a list of only what’s gone can keep your mind stuck there. You might fall asleep sadder than when you started.",
     "next": "Draw a line under your list and start a second one: three things you’re curious to find in the new neighborhood.",
     "close": "You can miss the old place and still give the new one a chance."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s your first night in the new apartment. The streetlight makes strange shapes on the ceiling. The fridge hums in a new way. Boxes sit by your bed, still taped. You miss your old room, and your eyes sting.",
     "ask": "You can’t fall asleep. What do you do?",
     "talk": "What makes a new place start to feel like home? What would you unpack first?",
     "choices": {
      "corner": {
       "label": "Unpack your blanket and night-light, then think of three good things from today",
       "impact": "Your own things make a strange room feel more like yours. Thinking of good moments gives your mind a happier place to go. It won’t feel like home yet, but it’s a start.",
       "next": "In the morning, tell Mom or Dad it was a hard night. Ask if you can choose where your things go.",
       "close": "Home is something you build, one corner at a time."
      },
      "tablet": {
       "label": "Sneak the tablet into bed and watch shows until you’re really tired",
       "impact": "Wanting to stop feeling sad makes sense. But screens at night usually make sleep harder. Tomorrow’s unpacking could feel long and grumpy.",
       "next": "Put the tablet back. Wrap up in your own blanket and take slow breaths. Tomorrow, tell a grown-up nights feel hard.",
       "close": "A tired morning makes new things feel harder."
      },
      "list": {
       "label": "Turn on the light and write down everything you miss about your old home",
       "impact": "Writing feelings down helps let them out. But a list of only sad things can keep your mind stuck. You might feel even sadder.",
       "next": "Start a second list: three things you want to explore in the new neighborhood.",
       "close": "You can miss the old place and try the new one."
      }
     }
    },
    "early": {
     "title": "First night in a new room",
     "text": "You just moved. It is your first night in your new room. It is dark, and the sounds are new. Boxes are by your bed. You miss your old room.",
     "ask": "You can’t sleep. What do you do?",
     "talk": "What helps you feel cozy in a new place?",
     "choices": {
      "corner": {
       "label": "Find your blanket and think of three happy things",
       "impact": "Your blanket feels like home. Happy thoughts help you feel calm. Soon you fall asleep.",
       "next": "In the morning, tell Mom or Dad you felt sad last night.",
       "close": "Your own things help a new room feel cozy."
      },
      "tablet": {
       "label": "Get the tablet and watch shows in bed",
       "impact": "Shows feel nice for a bit. But then you stay up very late. You feel tired and grumpy in the morning.",
       "next": "Put the tablet away. Hug your blanket and take slow breaths.",
       "close": "Sleep helps new things feel easier."
      },
      "list": {
       "label": "Draw pictures of your old house",
       "impact": "Drawing helps your sad feelings come out. But you only draw the old house. You still feel sad.",
       "next": "Now draw one thing you like about your new room.",
       "close": "You can miss the old house and like the new one."
      }
     }
    }
   }
  },
  {
   "id": "change-college",
   "title": "Esme’s first call home",
   "place": "Kitchen · Sunday evening",
   "text": "Your big sister Esme left for college two weeks ago, and her bedroom door has stayed closed since. Now Mom holds up the phone for the first family video call. “Come say hi!” Part of you misses Esme a lot, and part of you is mad she left. Your feet don’t move.",
   "ask": "Mom is holding out the phone. What do you do?",
   "alt": "In a kitchen, Mom holds out a phone with a hopeful look while you stand back with your arms crossed.",
   "talk": "Who in your life lives far away now? How do you keep in touch with people you miss?",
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
      "hopeful",
      "offer",
      "phone"
     ]
    ]
   },
   "choices": [
    {
     "id": "tellher",
     "kind": "strong",
     "act": "honest",
     "label": "Take the phone and say, “It’s weird here without you. Show me your room.”",
     "impact": "Admitting you miss her could mean a lot to Esme, who might be homesick too. Seeing her new room helps you picture where she is. Your feelings can be mixed and you can still choose to stay close.",
     "next": "Ask Mom if you and Esme can have your own short call once a week, just the two of you.",
     "close": "Distance changes how you stay close, not whether you can."
    },
    {
     "id": "busy",
     "kind": "risky",
     "act": "hide",
     "to": "solo",
     "label": "Call out, “I’m busy,” and stay in your room until the call ends",
     "impact": "Being mad that someone left is a normal part of missing them. But Esme might only hear that you didn’t want to talk. You also miss a chance to feel closer to her, which is the thing you really want.",
     "next": "Send her a message tonight: “Sorry I didn’t come say hi. I miss you. Can we talk tomorrow?”",
     "close": "Hiding from missing someone doesn’t make it smaller."
    },
    {
     "id": "wave",
     "kind": "mixed",
     "act": "kind",
     "label": "Wave over Mom’s shoulder, say “Hi,” and leave before Esme can ask you anything",
     "impact": "Showing up at all counts, and Esme gets to see your face. But a quick wave keeps her at arm’s length, and the mixed-up feelings stay stuck inside. The next call might feel just as hard.",
     "next": "Next time, stay for one question: “What’s the best part of college so far?”",
     "close": "Staying a little longer can make the distance feel shorter."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your big sister Esme left for college two weeks ago. Her bedroom door has stayed shut. Now Mom holds up the phone for a video call. “Come say hi!” You miss Esme, but you’re also mad she left.",
     "ask": "Mom is holding out the phone. What do you do?",
     "talk": "Who do you miss who lives far away? How do you stay in touch?",
     "choices": {
      "tellher": {
       "label": "Take the phone and say, “It’s weird without you. Show me your room!”",
       "impact": "Telling Esme you miss her could mean a lot. She might be homesick too. Seeing her room helps you picture where she is.",
       "next": "Ask Mom if you and Esme can have your own call each week.",
       "close": "You can stay close even when someone is far."
      },
      "busy": {
       "label": "Call out, “I’m busy,” and stay in your room",
       "impact": "Feeling mad when someone leaves is a normal part of missing them. But Esme might think you don’t want to talk. You miss a chance to feel close.",
       "next": "Ask Mom to help you send Esme a message: “Sorry I didn’t say hi. I miss you.”",
       "close": "Hiding doesn’t make missing someone smaller."
      },
      "wave": {
       "label": "Wave over Mom’s shoulder, say “Hi,” and walk away fast",
       "impact": "Showing up counts, and Esme sees your face. But a quick wave keeps your feelings stuck inside. The next call might feel just as hard.",
       "next": "Next time, stay and ask one question: “What’s the best part of college?”",
       "close": "Staying a little longer helps you feel closer."
      }
     }
    },
    "early": {
     "text": "Your big sister Esme moved away to college. Now she is on Mom’s phone. Mom says, “Come say hi!” You miss Esme. You are also mad she left.",
     "ask": "Mom holds out the phone. What do you do?",
     "talk": "Who do you miss? How can you talk to them?",
     "choices": {
      "tellher": {
       "label": "Say, “I miss you! Show me your room.”",
       "impact": "Esme smiles big. She misses you too. Now you can see where she lives.",
       "next": "Ask Mom, “Can I call Esme every week?”",
       "close": "You can love people who are far away."
      },
      "busy": {
       "label": "Say, “I’m busy,” and hide in your room",
       "impact": "You feel mad, and that is okay. But Esme thinks you do not want to talk. She feels sad.",
       "next": "Ask Mom to call Esme back so you can say hi.",
       "close": "Hiding does not help missing go away."
      },
      "wave": {
       "label": "Wave fast and run away",
       "impact": "Esme sees you. That is nice. But you do not talk. You still feel mixed up.",
       "next": "Next time, ask Esme one question.",
       "close": "Stay and talk a little."
      }
     }
    }
   }
  },
  {
   "id": "change-moveup",
   "title": "Moved up a group",
   "place": "Soccer field · first practice",
   "text": "This season you moved up to the older soccer group without your old teammates. The new players are taller and faster, and they all know each other. Coach Lindgren pairs you with Tova for passing drills. Your first pass rolls right past her, and your face gets hot.",
   "ask": "Tova jogs back with the ball. What do you do?",
   "alt": "On a soccer field, a teammate in a jersey holds the ball and the coach talks nearby while you rub your neck.",
   "talk": "When have you been the newest or youngest in a group? What helped you feel part of it?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k12",
      "neutral",
      "hold",
      "ball"
     ],
     [
      "coach",
      "neutral",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "goback",
     "kind": "risky",
     "act": "tell",
     "label": "Ask Coach Lindgren at the water break if you can go back to your old group",
     "impact": "Wanting to be where things felt easy makes total sense after a rough start. But one drill is too soon to know how this group will feel. Going back now could mean missing the chance to grow into it.",
     "next": "Give it three practices first. If it still feels wrong then, talk with Coach about how it’s going and what might help.",
     "close": "The first practice is usually the hardest one."
    },
    {
     "id": "tips",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Laugh a little and say, “Sorry, still warming up! I’m new. Any tips for this drill?”",
     "impact": "A light, honest line takes the sting out of a missed pass. Asking Tova for tips turns her from a stranger into someone helping you. Older players often like being asked, and it could be the start of a teammate you’re glad to know.",
     "next": "At the water break, stand near Tova or another player and ask one more question, like how long they’ve played.",
     "close": "Being new is a stage, not a label."
    },
    {
     "id": "headdown",
     "kind": "mixed",
     "act": "silent",
     "label": "Mumble “sorry,” keep your head down, and stay quiet for the rest of practice",
     "impact": "Focusing on the drills shows you’re serious about getting better. But keeping your head down can make you look uninterested, so the others may not reach out. The new group stays strangers a little longer.",
     "next": "Before you leave, say one friendly thing: “See you Thursday, Tova.”",
     "close": "One hello can make a new team feel less new."
    }
   ],
   "levels": {
    "upper": {
     "text": "This season you moved up to the older soccer group. Your old teammates stayed behind. The new players are bigger and faster. Coach Lindgren pairs you with Tova for passing. Your first pass rolls right past her. Your face gets hot.",
     "ask": "Tova jogs back with the ball. What do you do?",
     "talk": "When have you been the newest one in a group? What helped you fit in?",
     "choices": {
      "goback": {
       "label": "Ask Coach Lindgren if you can go back to your old group",
       "impact": "Wanting things to feel easy again makes sense. But one drill is too soon to know. Going back now could mean missing the chance to grow.",
       "next": "Try three practices first. If it still feels wrong, talk to Coach about it.",
       "close": "The first practice is usually the hardest."
      },
      "tips": {
       "label": "Smile and say, “Sorry, I’m new! Any tips for this drill?”",
       "impact": "A friendly, honest line takes the sting away. Asking for tips turns Tova from a stranger into a helper. She might become a teammate you really like.",
       "next": "At the water break, ask Tova or another player how long they’ve played.",
       "close": "Being new doesn’t last forever."
      },
      "headdown": {
       "label": "Mumble “sorry,” look down, and stay quiet all practice",
       "impact": "Working hard on the drills is good. But staying quiet can look like you don’t want friends. The new players stay strangers longer.",
       "next": "Before you leave, say, “See you Thursday, Tova.”",
       "close": "One hello can make a new team feel less new."
      }
     }
    },
    "early": {
     "text": "You are on a new soccer team. The kids are bigger. You don’t know them yet. You kick the ball to Tova, but it rolls past her. Your face feels hot.",
     "ask": "Tova gets the ball. What do you do?",
     "talk": "When were you new? What helped you?",
     "choices": {
      "goback": {
       "label": "Ask Coach, “Can I go back to my old team?”",
       "impact": "The old team felt easy. That makes sense. But you only just started here.",
       "next": "Try three more times. Then talk to Coach again.",
       "close": "The first day is the hardest."
      },
      "tips": {
       "label": "Smile and say, “Oops! Can you help me?”",
       "impact": "Tova smiles back. She shows you how to kick. Now you know one new friend.",
       "next": "Ask Tova, “Do you want to be partners again?”",
       "close": "Being new gets easier."
      },
      "headdown": {
       "label": "Say “sorry” and stay quiet",
       "impact": "You keep trying, and that is good. But you do not talk to anyone. You still feel alone.",
       "next": "At the end, say, “Bye, Tova!”",
       "close": "A small hello helps a lot."
      }
     }
    }
   }
  },
  {
   "id": "change-busseats",
   "title": "New seats on the bus",
   "place": "School bus · Monday morning",
   "text": "The bus driver has a new seating chart, and you’re no longer in the back with your friend Hamid. Your new seat is up front beside Wren, a second grader who hums and swings her feet. Hamid waves and mouths, “Swap with someone!” Wren looks up at you shyly.",
   "ask": "Wren scoots over to make room. What do you do?",
   "alt": "On a bus, a younger kid looks up hopefully while a friend farther back waves, and you stand still, unsure.",
   "talk": "When has a change you didn’t choose turned out better or worse than you expected? What made the difference?",
   "scene": {
    "bg": "bus",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k4",
      "hopeful",
      "down"
     ],
     [
      "k11",
      "cheeky",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "swap",
     "kind": "risky",
     "act": "walk",
     "to": 1,
     "label": "Slip to the back and trade seats with someone while the driver isn’t looking",
     "impact": "Wanting to sit with your friend makes sense, since the ride is your time together. But the driver made the chart for a reason, and sneaking around it could cost you any say in where you sit. Wren might also think you didn’t want to sit with her.",
     "next": "Go back to your new seat. After the ride, ask the driver, “Could Hamid and I ever sit together, if we stay calm?”",
     "close": "Asking openly gets further than sneaking."
    },
    {
     "id": "hood",
     "kind": "mixed",
     "act": "ignore",
     "to": 0,
     "label": "Sit by Wren, pull your hood up, and stare out the window the whole ride",
     "impact": "You followed the new chart, which is respectful. But Wren is small and maybe nervous, and the silence could feel like you don’t like her. The ride will probably feel longer for both of you.",
     "next": "Tomorrow, try one easy question: “What’s your favorite thing at school?”",
     "close": "Following the rules is a start. Friendly is the next step."
    },
    {
     "id": "hello",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Wave back to Hamid, sit down, and ask Wren, “What song are you humming?”",
     "impact": "You accept the change and still keep your friend with a wave. Wren gets a friendly older kid to sit with, which might make her whole ride less scary. There’s still lunch and after school for time with Hamid.",
     "next": "Make a plan with Hamid, like walking in together from the bus or saving seats at lunch.",
     "close": "A change you didn’t pick can still hold something good."
    }
   ],
   "levels": {
    "upper": {
     "text": "The bus driver made a new seating chart. You can’t sit in the back with your friend Hamid anymore. Your new seat is up front next to Wren, a first grader who hums. Hamid waves and mouths, “Swap with someone!”",
     "ask": "Wren scoots over to make room. What do you do?",
     "talk": "When has a change you didn’t choose turned out better than you expected?",
     "choices": {
      "swap": {
       "label": "Sneak to the back and trade seats when the driver isn’t looking",
       "impact": "Wanting to sit with your friend makes sense. But the driver made the chart for a reason. Sneaking could mean you lose any say in where you sit.",
       "next": "Go back to your seat. After the ride, ask the driver, “Could Hamid and I sit together sometimes?”",
       "close": "Asking openly works better than sneaking."
      },
      "hood": {
       "label": "Sit by Wren, pull your hood up, and look out the window",
       "impact": "You followed the new chart, and that is respectful. But Wren is little and maybe nervous. The silence could feel like you don’t like her.",
       "next": "Tomorrow, ask Wren one easy question, like “What’s your favorite thing at school?”",
       "close": "Following rules is a start. Being friendly is next."
      },
      "hello": {
       "label": "Wave to Hamid, sit down, and ask Wren, “What song is that?”",
       "impact": "You go along with the change and still wave to your friend. Wren gets a kind big kid to sit with. You can still see Hamid at lunch.",
       "next": "Make a plan with Hamid to sit together at lunch.",
       "close": "A change you didn’t pick can still have good parts."
      }
     }
    },
    "early": {
     "text": "The bus has new seats. You can’t sit with your friend Hamid now. You sit by Wren. She is new in kindergarten. She hums a song. Hamid waves at you.",
     "ask": "Wren looks at you. What do you do?",
     "talk": "Who do you sit with on the bus or in the car?",
     "choices": {
      "swap": {
       "label": "Sneak back to sit with Hamid",
       "impact": "You want to sit with your friend. That makes sense. But the driver made the seats for a reason. Wren feels sad.",
       "next": "Go back to your seat. Ask the driver nicely later.",
       "close": "Ask, don’t sneak."
      },
      "hood": {
       "label": "Sit by Wren but look out the window",
       "impact": "You sit in your seat. That is good. But Wren is little. She thinks you don’t like her.",
       "next": "Tomorrow, say, “Hi, Wren! What’s your favorite color?”",
       "close": "A smile is a good start."
      },
      "hello": {
       "label": "Wave to Hamid and ask Wren about her song",
       "impact": "Wren smiles. She sings it for you. You still get to see Hamid at lunch.",
       "next": "Ask Hamid to play with you at recess.",
       "close": "New can be good too."
      }
     }
    }
   }
  },
  {
   "id": "change-movienight",
   "title": "No more movie Fridays",
   "place": "School gate · Friday afternoon",
   "text": "For two years, you and Nadia have had movie night every Friday. Then she got a part in the community play, and now she rehearses on Fridays. At the gate she says, “Sorry, I can’t again. The cast is getting snacks after.” Your stomach sinks.",
   "ask": "Nadia is waiting for your answer. What do you say?",
   "alt": "At the school gate, a friend talks nervously with one hand out while you stand with your arms at your sides, looking hurt.",
   "talk": "Has a friend gotten into something new that you’re not part of? How did you stay friends?",
   "scene": {
    "bg": "gate",
    "me": [
     "hurt",
     "down"
    ],
    "them": [
     [
      "k7",
      "nervous",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "nobig",
     "kind": "mixed",
     "act": "calm",
     "label": "Say, “No big deal,” even though it feels like a very big deal",
     "impact": "Not making Nadia feel guilty is kind, and she’s probably excited about the play. But pretending it’s fine leaves you alone with the sadness. Over time, you might start pulling away without her knowing why.",
     "next": "Tell her the true part soon: “I miss our Fridays. Could we find a new night?”",
     "close": "Kind and honest can fit in the same sentence."
    },
    {
     "id": "newnight",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “I’ll miss our Fridays. Want to switch movie night to Sundays until the play’s over?”",
     "impact": "You’re honest about missing her, and you’re not asking her to choose between you and the play. Offering a new night keeps your tradition going while she does something she loves. Friends can be into different things and still stay close.",
     "next": "Ask when the show is and plan to go. Seeing her on stage shows you’re glad for her, not only sad for you.",
     "close": "Friendships can change shape and still stay strong."
    },
    {
     "id": "jab",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Guess the play people are more fun than me,” and walk off",
     "impact": "Feeling replaced is a real hurt, and it can come out sharp. But a jab like that might make Nadia feel guilty about something she’s excited about. She may stop telling you about her new world at all.",
     "next": "Call her tonight: “Sorry for what I said. I just miss you. Can we find a new movie night?”",
     "close": "Hurt feelings deserve words, not jabs."
    }
   ],
   "levels": {
    "upper": {
     "text": "For two years, you and Nadia have watched a movie together every Friday. Now she’s in a play, and she has practice on Fridays. At the gate she says, “Sorry, I can’t again. The play kids are getting snacks.” Your stomach sinks.",
     "ask": "Nadia is waiting for your answer. What do you say?",
     "talk": "Has a friend started something new without you? How did you stay friends?",
     "choices": {
      "nobig": {
       "label": "Say, “No big deal,” even though it feels like a big deal",
       "impact": "Not making Nadia feel bad is kind. But pretending it’s fine leaves you sad and alone. You might start pulling away without her knowing why.",
       "next": "Tell her soon: “I miss our Fridays. Could we pick a new night?”",
       "close": "Kind and honest can go together."
      },
      "newnight": {
       "label": "Say, “I’ll miss Fridays. Want to do movie night on Sundays until the play ends?”",
       "impact": "You’re honest that you miss her, and you don’t make her choose. A new night keeps your fun going. Friends can like different things and stay close.",
       "next": "Ask when the play is and plan to go watch. It shows you’re happy for her.",
       "close": "Friendships can change and still stay strong."
      },
      "jab": {
       "label": "Say, “I guess the play kids are more fun than me,” and walk away",
       "impact": "Feeling left behind really hurts. But those words could make Nadia feel bad about something she loves. She might stop telling you about the play.",
       "next": "Call her later: “Sorry for what I said. I miss you. Can we pick a new movie night?”",
       "close": "Hurt feelings need words, not mean jokes."
      }
     }
    },
    "early": {
     "text": "You and Nadia always watch a movie on Friday. But Nadia is in a play now. She says, “Sorry, I have play practice again.” You feel sad.",
     "ask": "What do you say to Nadia?",
     "talk": "What do you like to do with your best friend?",
     "choices": {
      "nobig": {
       "label": "Say, “That’s okay,” but feel sad inside",
       "impact": "You are kind to Nadia. That is good. But she does not know you are sad.",
       "next": "Say, “I miss our movies. Can we pick a new day?”",
       "close": "You can be kind and tell the truth."
      },
      "newnight": {
       "label": "Say, “I’ll miss you. Can we do Sunday?”",
       "impact": "Nadia says yes. She missed movie night too. Now you have a new day together.",
       "next": "Ask to go see Nadia in her play.",
       "close": "Friends can find new ways to play."
      },
      "jab": {
       "label": "Say, “You like the play kids more!” and walk away",
       "impact": "You feel left out. That is hard. But your words make Nadia sad too.",
       "next": "Say, “Sorry. I just miss you.”",
       "close": "Say how you feel, not mean things."
      }
     }
    }
   }
  }
 ]
});
