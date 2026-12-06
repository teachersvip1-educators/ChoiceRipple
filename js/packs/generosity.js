/* ChoiceLabs — Generosity and giving (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js generosity */
CRData.pack({
 "topic": "generosity",
 "scenarios": [
  {
   "id": "generosity-plate",
   "title": "The plate is coming",
   "place": "Church · Sunday morning",
   "verse": {
    "ref": "2 Corinthians 9:7",
    "usfm": "2CO.9.7"
   },
   "text": "One dollar of your ten-dollar allowance always goes in the offering plate. That’s Mom’s rule. Today the plate is two rows away, and the folded dollar in your fist feels huge. You wanted it for a new sketchbook.",
   "ask": "The plate is almost here. What do you do?",
   "alt": "In church, your mom smiles beside you while you grip a folded dollar.",
   "talk": "When does giving feel glad to you, and when does it feel hard? Where have you seen a small gift do real good?",
   "adult": "mom",
   "scene": {
    "bg": "church",
    "me": [
     "annoyed",
     "hold",
     "cash"
    ],
    "them": [
     [
      "mom",
      "smile",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "keep",
     "kind": "risky",
     "act": "hide",
     "label": "Let the plate go by and keep the dollar folded in your fist",
     "impact": "Wanting to save for something you love makes sense. But slipping past the plate turns giving into something you dodge. Mom may notice, and now there is a quiet secret sitting between you.",
     "next": "After church, tell Mom, “I didn’t put it in today. I really wanted my sketchbook.” Then talk it through together.",
     "close": "Being honest about money beats hiding it."
    },
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "label": "Put the dollar in, then ask Mom after church where the money goes and why your family gives",
     "impact": "Putting it in keeps the family plan. Asking why turns a rule into something you can understand. When you learn the offering helps run kids’ church or the food closet, the dollar can start to feel like your own gift.",
     "next": "Ask Mom, “Could I pick one thing my dollar helps with?” Then pray for that thing each time the plate comes.",
     "close": "Glad giving can grow, one dollar at a time."
    },
    {
     "id": "sigh",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Drop the dollar in with a big sigh so Mom knows you think it’s unfair",
     "impact": "You did give, and that counts for something. But the sigh says the gift was forced, and it may sting Mom without telling her what you really think. The real question, why your family gives, never gets asked.",
     "next": "Use words instead of a sigh: “Mom, can we talk about the offering? Sometimes it feels hard to give.”",
     "close": "God would rather hear your real feelings than a sigh."
    }
   ],
   "levels": {
    "upper": {
     "text": "One dollar of your allowance always goes in the offering plate. That is Mom’s rule. Today the plate is two rows away. The folded dollar in your fist feels huge. You wanted it for a new sketchbook.",
     "ask": "The plate is almost here. What do you do?",
     "talk": "When is giving easy for you, and when is it hard? Where have you seen a small gift help someone?",
     "choices": {
      "keep": {
       "label": "Let the plate go by and keep the dollar in your fist",
       "impact": "Wanting to save for something you love makes sense. But now giving is something you hide from. Mom might notice, and you have a secret to carry.",
       "next": "After church, tell Mom, “I didn’t put it in. I wanted it for my sketchbook.” Then talk it over.",
       "close": "Being honest about money is better than hiding it."
      },
      "ask": {
       "label": "Put the dollar in, then ask Mom after church why your family gives",
       "impact": "Putting it in keeps the family plan. Asking why helps you understand the rule. When you learn your dollar helps run kids’ church, it starts to feel like your gift.",
       "next": "Ask Mom, “Can I pick one thing my dollar helps with?” Pray for that thing when the plate comes.",
       "close": "Glad giving can grow, one dollar at a time."
      },
      "sigh": {
       "label": "Drop the dollar in with a big sigh so Mom knows it feels unfair",
       "impact": "You did give, and that counts. But the sigh says the gift was forced. It might hurt Mom’s feelings without telling her what you really think.",
       "next": "Use words instead of a sigh: “Mom, giving feels hard sometimes. Can we talk about it?”",
       "close": "God would rather hear your real feelings than a sigh."
      }
     }
    },
    "early": {
     "text": "At church, the money plate is coming. Mom says one dollar goes in. But you want that dollar for a sketchbook. You hold it tight.",
     "ask": "The plate is coming. What do you do?",
     "talk": "Is it hard for you to give? What could your gift help?",
     "choices": {
      "keep": {
       "label": "Keep the dollar and pass the plate",
       "impact": "You really want that sketchbook. That makes sense. But now you have a secret from Mom.",
       "next": "Tell Mom, “I kept my dollar. I wanted my sketchbook.”",
       "close": "It is good to be honest with Mom."
      },
      "ask": {
       "label": "Put it in, then ask Mom why we give",
       "impact": "You keep the family plan. Mom tells you the money helps kids’ church. Now it feels like your gift.",
       "next": "Ask Mom what your dollar helps. Pray for it next time.",
       "close": "Happy giving can grow."
      },
      "sigh": {
       "label": "Put it in with a big, grumpy sigh",
       "impact": "You gave, and that is good. But the sigh says, “I did not want to.” Mom might feel sad.",
       "next": "Say, “Mom, giving is hard for me. Can we talk?”",
       "close": "God wants to hear how you really feel."
      }
     }
    },
    "high": {
     "title": "First paycheck, first tithe",
     "text": "You got your first paycheck from the grocery store this week, and you told Mom you’d give a tenth, the way the family always has. Now the plate is two rows away. Thirty-two dollars is folded in your hand, and all you can think about is the car fund. Mom glances over and smiles.",
     "ask": "The plate is almost here. What do you do?",
     "talk": "What makes giving feel generous to you, and what makes it feel like a tax? Where have you seen a gift, even a small one, do real good?",
     "choices": {
      "keep": {
       "label": "Let the plate pass and keep the cash, telling yourself you’ll give next time",
       "impact": "Your car fund is real, and you worked hard for that money, so the pull makes sense. But “next time” tends to keep moving, and quietly skipping it opens a gap between what you told Mom and what you did. That gap can weigh more than thirty-two dollars.",
       "next": "Be straight with Mom later: “I froze when the plate came. Can you help me think through giving and saving together?”",
       "close": "Being honest about money beats quietly avoiding it."
      },
      "ask": {
       "label": "Put the money in, then ask Mom later how she decides what to give",
       "impact": "Following through on what you said builds something steady in you. Asking how Mom decides opens a real conversation about giving and saving, including how she handled lean seasons. Then the tithe becomes a choice you understand, not a rule you resent.",
       "next": "Ask Mom, “How did you learn to give when money was tight?” Then pick one ministry your gift supports and pray for it by name.",
       "close": "Glad giving can grow, one paycheck at a time."
      },
      "sigh": {
       "label": "Drop it in with a heavy sigh so Mom knows it feels like a lot",
       "impact": "You followed through, and that matters. But a sigh says the gift was squeezed out of you, and it can leave Mom feeling like the bad guy without knowing what you actually think. The real conversation never starts.",
       "next": "Put it into words: “Giving a tenth felt bigger than I expected. Can we talk about how you do it?”",
       "close": "God would rather have your honest struggle than a resentful show."
      }
     }
    },
    "adult": {
     "place": "Mom’s church · Sunday morning",
     "text": "You’re visiting Mom’s church for the weekend. Money has been tight since the car repair, but you decided to keep giving, just less for now. The plate is two rows away, the envelope in your hand suddenly feels heavy, and an old resentment creeps in. Mom catches your eye and smiles.",
     "ask": "The plate is almost here. What do you do?",
     "talk": "What makes giving feel glad to you, and what makes it feel like an obligation? Where have you seen a small gift do real good?",
     "choices": {
      "keep": {
       "label": "Let the plate pass, keep the envelope in your bag, and plan to give when things improve",
       "impact": "Money really is tight, and wanting breathing room is understandable. But “when things improve” has a way of never quite arriving, and skipping quietly can leave you uneasy about a decision you already made with a clear head.",
       "next": "Talk it over honestly, with God and maybe with Mom: “I panicked about money today. Help me give what I can, gladly.”",
       "close": "Being honest about money beats quietly avoiding it."
      },
      "ask": {
       "label": "Put in the amount you decided, then ask Mom later how she gave in lean years",
       "impact": "Giving what you planned, even a smaller amount, keeps a decision you made in a calmer moment. Asking Mom about lean years opens a real conversation and may show you how giving and trust grew together for her. The gift becomes a choice, not a weight.",
       "next": "Ask Mom, “How did you keep giving when money was short?” Then name one ministry your gift supports and pray for it this week.",
       "close": "Glad giving can grow, even in a lean season."
      },
      "sigh": {
       "label": "Drop the envelope in with a sigh loud enough for Mom to hear",
       "impact": "You followed through, and that matters. But the sigh turns the gift into a complaint, and it can leave Mom wondering what she did. The honest conversation about how hard this month has been never actually happens.",
       "next": "Say it plainly over lunch: “Giving felt hard today. Money’s been tight. Can I tell you about it?”",
       "close": "God would rather have your honest struggle than a resentful show."
      }
     }
    }
   }
  },
  {
   "id": "generosity-coins",
   "title": "Three quarters",
   "place": "Classroom · Friday mission jar",
   "verse": {
    "ref": "Mark 12:41–44",
    "usfm": "MRK.12.41-44"
   },
   "text": "Every Friday, Mr. Haddad’s class fills a jar for the city food pantry. Brody just dropped in a twenty-dollar bill, and a few kids clapped. Money is tight at your house this month, so all you have is three quarters. Your cheeks burn as the jar comes your way.",
   "ask": "The jar is on your desk now. What do you do?",
   "alt": "In a classroom, your teacher holds out a jar while a classmate grins and you rub the back of your neck.",
   "talk": "When have you felt like your gift was too small to matter? What do you think Jesus notices when people give?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "teacher",
      "smile",
      "offer"
     ],
     [
      "k2",
      "happy",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "drop",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Drop in your three quarters without a word and pass the jar on",
     "impact": "Your quarters buy real food, just like anyone’s money. Jesus once noticed a woman who gave two tiny coins and said her gift was bigger than the rich people’s, because she gave from the little she had.",
     "next": "If it still stings later, tell someone you trust: “I only had a little, and I felt small.” Let them remind you that it mattered.",
     "close": "A small gift from a whole heart is not small to God."
    },
    {
     "id": "forgot",
     "kind": "risky",
     "act": "lie",
     "to": 0,
     "label": "Say, “I forgot my money today,” and pass the jar along",
     "impact": "Not wanting anyone to compare your gift to Brody’s makes sense. But the excuse isn’t true, and it keeps your quarters out of a jar where they would have helped. It also teaches you that a small gift isn’t worth giving.",
     "next": "Next Friday, give what you have, even if it’s a little. If it helps, slip it in before class: “Mr. Haddad, can I add this now?”",
     "close": "What you have is enough to give."
    },
    {
     "id": "later",
     "kind": "mixed",
     "act": "hide",
     "label": "Keep the quarters for now and sneak them into the jar after everyone leaves",
     "impact": "You still give, and that is good. But hiding it says a small gift is something to be ashamed of. That feeling can quietly grow, and it isn’t true.",
     "next": "Next time, try giving in the open just once. Notice that nobody is grading the amount, and God isn’t either.",
     "close": "There is no shame in giving a little."
    }
   ],
   "levels": {
    "upper": {
     "text": "Every Friday, Mr. Haddad’s class fills a jar for the food pantry. Brody just put in twenty dollars, and some kids clapped. Money is tight at home, so you only have three quarters. Your cheeks get hot as the jar comes to you.",
     "ask": "The jar is on your desk. What do you do?",
     "talk": "When have you felt like your gift was too small? What do you think Jesus notices when people give?",
     "choices": {
      "drop": {
       "label": "Drop in your three quarters and pass the jar on",
       "impact": "Your quarters buy real food, just like Brody’s money. Jesus once saw a woman give two tiny coins. He said she gave more than the rich, because she gave from the little she had.",
       "next": "If you still feel small later, tell a grown-up you trust. Let them remind you that your gift mattered.",
       "close": "A small gift from a whole heart is not small to God."
      },
      "forgot": {
       "label": "Say, “I forgot my money today,” and pass the jar along",
       "impact": "Not wanting your gift compared to Brody’s makes sense. But the excuse isn’t true. And your quarters could have helped buy food.",
       "next": "Next Friday, give what you have. You can even put it in before class starts.",
       "close": "What you have is enough to give."
      },
      "later": {
       "label": "Keep the quarters and sneak them in after everyone leaves",
       "impact": "You still give, and that is good. But hiding it says small gifts are something to be ashamed of. That is not true.",
       "next": "Next time, give in the open just once. Notice that nobody is grading the amount.",
       "close": "There is no shame in giving a little."
      }
     }
    },
    "early": {
     "text": "Your class fills a jar to buy food for families. Brody puts in a lot of money. Kids clap. You only have three coins. Your face feels hot.",
     "ask": "The jar is in front of you. What do you do?",
     "talk": "Did you ever feel your gift was too small? Why does God like small gifts?",
     "choices": {
      "drop": {
       "label": "Drop in your three coins and pass the jar",
       "impact": "Your coins help buy food too. Jesus saw a lady give two tiny coins. Small gifts matter to God.",
       "next": "If you still feel sad, tell a grown-up. They can help.",
       "close": "God loves your small gift."
      },
      "forgot": {
       "label": "Say, “I forgot my money”",
       "impact": "You don’t want kids to see your small gift. That makes sense. But it is not true, and your coins don’t help.",
       "next": "Next time, put in what you have. Any coins are good.",
       "close": "What you have is enough."
      },
      "later": {
       "label": "Wait and sneak your coins in later",
       "impact": "You still give. That is good. But you feel shy about it. Small gifts are nothing to hide.",
       "next": "Next time, put your coins in with everyone else.",
       "close": "A small gift is a real gift."
      }
     }
    },
    "high": {
     "title": "Four dollars left",
     "place": "Homeroom · Friday collection",
     "text": "Mr. Haddad’s homeroom is collecting for the city food pantry this week. Brody just tossed in a fifty, and a couple of people whistled. Your hours got cut at work, and after gas you have four dollars to your name. Your face heats up as the jar moves down the row toward you.",
     "ask": "The jar is on your desk. What do you do?",
     "talk": "When have you felt like what you had to give was too small to matter? What do you think Jesus pays attention to when people give?",
     "choices": {
      "drop": {
       "label": "Put in what you can spare without comment and pass the jar on",
       "impact": "Your dollars buy real food, the same as anyone’s. Jesus once pointed out a widow who gave two tiny coins. He said she gave more than the wealthy donors, because they gave from extra and she gave from very little. The math of heaven isn’t the math of the room.",
       "next": "If it still stings, say it to someone you trust: “I had almost nothing to give and felt small.” Let them remind you that the gift was real.",
       "close": "A small gift from a whole heart is not small to God."
      },
      "forgot": {
       "label": "Say, “Left my wallet in the car,” and pass the jar along",
       "impact": "Not wanting your four dollars sitting next to Brody’s fifty is completely understandable. But the excuse isn’t true, and it keeps real help out of the jar. It also trains you to think that giving belongs only to people with extra.",
       "next": "Next week, give what you actually have, even if it’s a little. Drop it in before class if that feels easier.",
       "close": "What you have is enough to give."
      },
      "later": {
       "label": "Pass the jar on now and quietly slip your money in after class",
       "impact": "You still give, which is good. But hiding it suggests your gift is something embarrassing, and that idea can quietly stick around. It isn’t true, and it’s worth not letting it win.",
       "next": "Next time, give in the open once. Notice that nobody is actually grading the amount, and God never was.",
       "close": "There is no shame in giving a little."
      }
     }
    },
    "adult": {
     "title": "Until payday",
     "place": "Office · food drive week",
     "text": "Mr. Haddad, the office manager, is collecting for the food pantry drive this week. Brody from accounting just dropped in a fifty, and a few people cheered. With daycare costs this month, you have about eleven dollars until payday. Your face goes warm as the jar lands on your desk.",
     "ask": "The jar is on your desk. What do you do?",
     "talk": "When have you felt like what you had to give was too small to matter? What do you think Jesus pays attention to when people give?",
     "choices": {
      "drop": {
       "label": "Put in what you can spare without comment and pass the jar on",
       "impact": "Your few dollars buy real food, just as anyone’s do. Jesus once pointed out a widow who gave two tiny coins and said she had given more than the wealthy donors, because she gave out of very little. What God sees is not what the room sees.",
       "next": "If it still stings, tell someone you trust, “I had almost nothing to give and felt small.” Let them remind you that the gift was real.",
       "close": "A small gift from a whole heart is not small to God."
      },
      "forgot": {
       "label": "Say, “I’ll get you something later,” and pass the jar along",
       "impact": "Not wanting your few dollars set beside a fifty is understandable, especially when money is tight. But “later” probably isn’t true, and it keeps real help out of the jar. It also feeds the idea that giving is only for people with extra.",
       "next": "Before the drive ends, give what you actually have, even if it’s a few dollars. Hand it to Mr. Haddad privately if that feels easier.",
       "close": "What you have is enough to give."
      },
      "later": {
       "label": "Pass the jar on now and slip your money in after everyone leaves",
       "impact": "You still give, which is good. But hiding it suggests a small gift is something to be embarrassed about, and that thought can follow you into other parts of life. It isn’t true, and it’s worth not letting it win.",
       "next": "Next time, give in the open once. Notice that nobody is actually grading the amount, and God never was.",
       "close": "There is no shame in giving a little."
      }
     }
    }
   }
  },
  {
   "id": "generosity-coat",
   "title": "Isn’t that your coat?",
   "place": "School bus · cold morning",
   "verse": {
    "ref": "Matthew 6:3–4",
    "usfm": "MAT.6.3-4"
   },
   "text": "Last month you gave your green coat to the church clothing drive. Now Malik is sitting three seats up, wearing it. Ingrid leans over and says, loud enough to carry, “Isn’t that your old coat?” Your stomach drops. Malik’s shoulders go still.",
   "ask": "Ingrid is waiting for an answer. What do you do?",
   "alt": "On the school bus, a classmate leans over and points while you hug your arms.",
   "talk": "Why might it matter who knows about a gift? When has someone helped you quietly?",
   "scene": {
    "bg": "bus",
    "me": [
     "uneasy",
     "hug"
    ],
    "them": [
     [
      "k3",
      "curious",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "yep",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Yep, I gave it away. Looks good on him, right?”",
     "impact": "You aren’t trying to be mean, and feeling a little proud is natural. But now half the bus knows Malik is wearing your old coat, and that could make him feel small. The gift stops being about keeping him warm.",
     "next": "Don’t bring it up again with anyone. If Ingrid mentions it later, say, “Let’s leave it. It’s his coat now.”",
     "close": "A gift is finished once you give it away."
    },
    {
     "id": "nope",
     "kind": "mixed",
     "act": "lie",
     "label": "Say, “No, mine was a different green,” to cover for Malik",
     "impact": "Wanting to protect Malik is a kind instinct. But it’s a lie, and Ingrid might push or remember it later. There’s a way to protect him that doesn’t need a cover story.",
     "next": "Next time, skip the made-up part and just steer away: “It’s his coat now. Did you finish the science page?”",
     "close": "Kindness doesn’t need a cover story."
    },
    {
     "id": "quiet",
     "kind": "strong",
     "act": "calm",
     "label": "Say quietly, “It’s his coat now. Let’s not make it a thing,” and change the subject",
     "impact": "This protects Malik without a lie or a speech. It also keeps your gift the way Jesus described good giving: done quietly, without needing anyone to know. Ingrid will probably follow your lead.",
     "next": "If Ingrid asks why later, tell her privately: “He might feel embarrassed. I’d want someone to do that for me.”",
     "close": "The best gifts don’t need your name on them."
    }
   ],
   "levels": {
    "upper": {
     "text": "Last month you gave your green coat to the church clothing drive. Now Malik is on the bus, wearing it. Ingrid says loudly, “Isn’t that your old coat?” Your stomach drops. Malik sits very still.",
     "ask": "Ingrid is waiting. What do you do?",
     "talk": "Why might it matter who knows about a gift? When has someone helped you without making a fuss?",
     "choices": {
      "yep": {
       "label": "Laugh and say, “Yep, I gave it away. Looks good on him, right?”",
       "impact": "You are not trying to be mean, and feeling proud is natural. But now everyone knows it was your coat. Malik might feel embarrassed.",
       "next": "Don’t bring it up again. If Ingrid asks, say, “Let’s leave it. It’s his coat now.”",
       "close": "A gift is finished once you give it away."
      },
      "nope": {
       "label": "Say, “No, mine was a different green,” to cover for Malik",
       "impact": "Wanting to protect Malik is kind. But it is not true, and Ingrid might keep asking. You can protect him without a lie.",
       "next": "Next time, just say, “It’s his coat now,” and talk about something else.",
       "close": "Kindness doesn’t need a cover story."
      },
      "quiet": {
       "label": "Say softly, “It’s his coat now. Let’s not make it a thing”",
       "impact": "This keeps Malik from feeling embarrassed, with no lie. Jesus taught that giving quietly is best. Ingrid will probably drop it.",
       "next": "If Ingrid asks why later, tell her, “He might feel shy. I’d want someone to do that for me.”",
       "close": "The best gifts don’t need your name on them."
      }
     }
    },
    "early": {
     "text": "You gave your old green coat to the church. Now Malik wears it on the bus. Ingrid says, “Hey, that’s your coat!” Malik looks down.",
     "ask": "Ingrid looks at you. What do you do?",
     "talk": "Why is it nice to give in a quiet way? Who helps you quietly?",
     "choices": {
      "yep": {
       "label": "Laugh and say, “Yep, I gave it to him!”",
       "impact": "You feel proud. That makes sense. But Malik might feel shy and sad now.",
       "next": "Say, “Let’s stop talking about it. It’s his coat now.”",
       "close": "A gift belongs to the new person."
      },
      "nope": {
       "label": "Say, “No, it’s not mine”",
       "impact": "You want to help Malik. That is kind. But it is not true.",
       "next": "Next time, say, “It’s his coat now.” Then talk about something else.",
       "close": "You can be kind and true."
      },
      "quiet": {
       "label": "Whisper, “It’s his coat now. Let’s play I spy”",
       "impact": "Malik does not feel shy. Ingrid stops asking. Your gift stays quiet, like Jesus said.",
       "next": "Play the game with Ingrid. Don’t talk about the coat again.",
       "close": "Quiet gifts are good gifts."
      }
     }
    },
    "high": {
     "title": "Isn’t that your jacket?",
     "place": "School bus · cold morning",
     "text": "Last month you donated your good winter jacket to the clothing closet at church. This morning Malik, from your chemistry class, climbs onto the bus wearing it. Ingrid nudges you and says, loud enough for three rows to hear, “Wait, isn’t that your jacket?” Malik’s shoulders stiffen.",
     "ask": "Ingrid is waiting for an answer. What do you do?",
     "talk": "Why might it matter who knows about a gift? When has someone helped you in a way that let you keep your dignity?",
     "choices": {
      "yep": {
       "label": "Laugh and say, “Yeah, I donated it. Honestly, it looks better on him”",
       "impact": "You probably mean it as a compliment, and a little pride in giving is human. But you just told three rows of people that Malik is wearing your hand-me-down. Even said kindly, it can make him feel exposed, and the gift turns into a story about you.",
       "next": "Let it go from here and don’t retell it. If Ingrid raises it again, say, “Let’s drop it. It’s his jacket now.”",
       "close": "A gift is finished once you give it away."
      },
      "nope": {
       "label": "Say, “Nah, mine was a different green,” to cover for Malik",
       "impact": "The instinct to shield Malik is a good one. But it’s still a lie, and if Ingrid presses or remembers, it gets awkward for everyone. There’s a way to protect him that doesn’t depend on a cover story.",
       "next": "Next time, skip the invented part and just redirect: “It’s his jacket now. Did you finish the lab write-up?”",
       "close": "Kindness doesn’t need a cover story."
      },
      "quiet": {
       "label": "Say quietly, “It’s his now. Let’s not make it a thing,” and move the conversation on",
       "impact": "This protects Malik without lying and without a lecture. It also keeps the gift in the spirit Jesus described, given so quietly that even your other hand doesn’t keep score. Ingrid will most likely take your cue.",
       "next": "If Ingrid asks later, explain privately: “He might feel embarrassed. I’d want someone to do that for me.”",
       "close": "The best gifts don’t need your name on them."
      }
     }
    },
    "adult": {
     "place": "City bus · morning commute",
     "text": "A few weeks ago you gave your good wool coat to the clothing closet your church runs. This morning, on the commuter bus, Malik from the building next to your office is wearing it. Ingrid, a friend who rides with you, leans over and says loudly, “Isn’t that your coat?” Malik glances up and goes still.",
     "ask": "Ingrid is waiting for an answer. What do you do?",
     "talk": "Why might it matter who knows about a gift? When has someone helped you in a way that protected your dignity?",
     "choices": {
      "yep": {
       "label": "Laugh and say, “Guilty. I donated it. Looks better on him anyway”",
       "impact": "You likely mean it warmly, and a little satisfaction in giving is human. But you have just told a bus full of people that Malik is wearing your donation. Even kindly said, it can leave him feeling exposed, and the gift quietly becomes a story about you.",
       "next": "Let it go and don’t retell it at work. If Ingrid brings it up again, say, “Let’s leave it. It’s his coat now.”",
       "close": "A gift is finished once you give it away."
      },
      "nope": {
       "label": "Say, “No, mine was a different color,” to cover for Malik",
       "impact": "Wanting to shield Malik is a good instinct. But it is still a lie, and if Ingrid presses or remembers, it gets awkward for everyone. There is a way to protect him that doesn’t rely on a cover story.",
       "next": "Next time, skip the invented detail and simply redirect: “It’s his coat now. How was your weekend?”",
       "close": "Kindness doesn’t need a cover story."
      },
      "quiet": {
       "label": "Say quietly, “It’s his now. Let’s not make it a thing,” and change the subject",
       "impact": "This protects Malik without a lie or a lecture. It also keeps your gift in the spirit Jesus taught, given so quietly that you don’t keep score of it yourself. Ingrid will very likely take your cue.",
       "next": "If Ingrid asks later, explain privately: “He might feel embarrassed. I’d want someone to do that for me.”",
       "close": "The best gifts don’t need your name on them."
      }
     }
    }
   }
  },
  {
   "id": "generosity-scooter",
   "title": "The scooter in the pile",
   "place": "Driveway · Saturday morning",
   "verse": {
    "ref": "Acts 20:35",
    "usfm": "ACT.20.35"
   },
   "text": "You and Mom are clearing out the garage. You planned to sell your old scooter for twenty-five dollars. Then Mom nods toward Nayeli next door, wobbling along on a scooter with a cracked wheel. “What do you think?” Mom asks. You feel pulled both ways.",
   "ask": "Mom is waiting. What do you do?",
   "alt": "Outside by the garage, your mom gestures toward a little girl who waves, while you stand with your hand on your chin.",
   "talk": "What is something you have that someone else would really use? How does it feel to give away something you could have kept?",
   "adult": "mom",
   "scene": {
    "bg": "brick",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "mom",
      "curious",
      "half"
     ],
     [
      "k7",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "give",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Say, “Let’s give it to Nayeli,” and help Mom wipe it down and pump the tires first",
     "impact": "Twenty-five dollars is real money, so this costs you something. But Nayeli gets a safe scooter today, and getting it ready yourself makes it a true gift. Jesus said there is more happiness in giving than in getting.",
     "next": "Ask Mom to check with Nayeli’s mom first. Then hand it over simply: “This was mine. I hope you have fun on it.”",
     "close": "Some things are worth more given than sold."
    },
    {
     "id": "price",
     "kind": "mixed",
     "act": "kind",
     "to": 1,
     "label": "Offer to sell it to Nayeli’s family for ten dollars, a friend price",
     "impact": "Lowering the price is generous, and you still get something back. But Nayeli’s family might not have ten dollars to spare, and now they have to say no or stretch. The kind idea comes with a catch.",
     "next": "Ask Mom, “Could we just give it to her instead?” You can still sell other things from the pile.",
     "close": "A gift doesn’t ask for anything back."
    },
    {
     "id": "sell",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Say, “I still want to sell it,” and carry it to the sale pile",
     "impact": "Saving up is a good habit, and the scooter really is yours. But Nayeli keeps riding on a cracked wheel, and the money would only add a little to your savings. You might miss a chance to make a big difference for her.",
     "next": "It’s okay to change your mind. Tell Mom, “I wanted the money, but Nayeli could really use it. Can I sell something else instead?”",
     "close": "Changing your mind toward giving is always allowed."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Mom are cleaning out the garage. You planned to sell your old scooter for twenty-five dollars. Then Mom points at Nayeli next door. Her scooter has a cracked wheel. “What do you think?” Mom asks.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What do you have that someone else could really use? How does it feel to give something away?",
     "choices": {
      "give": {
       "label": "Say, “Let’s give it to Nayeli,” and help clean it up first",
       "impact": "Twenty-five dollars is a lot, so this costs you something. But Nayeli gets a safe scooter today. Jesus said giving brings more happiness than getting.",
       "next": "Ask Mom to check with Nayeli’s mom first. Then say, “This was mine. I hope you have fun.”",
       "close": "Some things are worth more given than sold."
      },
      "price": {
       "label": "Offer to sell it to Nayeli’s family for ten dollars",
       "impact": "A lower price is kind, and you still get some money. But her family might not have ten dollars to spare. Now they have to say no or stretch.",
       "next": "Ask Mom, “Could we just give it to her?” You can sell other things from the pile.",
       "close": "A gift doesn’t ask for anything back."
      },
      "sell": {
       "label": "Say, “I still want to sell it,” and put it in the sale pile",
       "impact": "Saving money is a good habit, and the scooter is yours. But Nayeli keeps riding a broken one. You might miss a chance to really help her.",
       "next": "You can change your mind. Tell Mom, “Can we give the scooter and sell something else?”",
       "close": "Changing your mind toward giving is always allowed."
      }
     }
    },
    "early": {
     "title": "The old scooter",
     "place": "Garage · Saturday",
     "text": "You and Mom clean the garage. You want to sell your old scooter. Nayeli next door has a broken scooter. Mom asks, “What do you think?”",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What do you have that a friend could use? How does giving feel?",
     "choices": {
      "give": {
       "label": "Say, “Let’s give it to Nayeli”",
       "impact": "You don’t get money. But Nayeli gets a good scooter. Jesus said giving makes us happy.",
       "next": "Help Mom clean it. Then say, “I hope you have fun!”",
       "close": "Giving can be better than selling."
      },
      "price": {
       "label": "Ask Nayeli’s family for ten dollars",
       "impact": "That is less money, so it is kind. But her family might not have ten dollars. Then she can’t get it.",
       "next": "Ask Mom, “Can we just give it to her?”",
       "close": "A gift is free."
      },
      "sell": {
       "label": "Say, “No, I want to sell it”",
       "impact": "You want money. That makes sense. But Nayeli still has a broken scooter.",
       "next": "Tell Mom, “I changed my mind. Can we give it?”",
       "close": "You can change your mind to give."
      }
     }
    },
    "high": {
     "title": "The old bike",
     "text": "You and Mom are clearing out the garage, and your old bike is in the pile. You were going to sell it for eighty dollars toward car insurance. Then Mom nods at Nayeli, the seventh grader next door, walking a bike with a bent wheel up the street again. “Thoughts?” Mom asks. You feel pulled both ways.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What do you own that someone else would actually use more than you do? How does it feel to give away something you could have turned into cash?",
     "choices": {
      "give": {
       "label": "Say, “Let’s give it to Nayeli,” and spend the afternoon tuning it up first",
       "impact": "Eighty dollars toward insurance is not nothing, so this genuinely costs you. But Nayeli gets a working bike now, and tuning it yourself turns a castoff into a real gift. Jesus said there is more blessing in giving than in receiving, and this is one way to test that.",
       "next": "Have Mom check with Nayeli’s parents first. Then keep the handoff low-key: “This was mine. Hope it gets you around.”",
       "close": "Some things are worth more given than sold."
      },
      "price": {
       "label": "Offer it to Nayeli’s family for thirty dollars, a neighbor discount",
       "impact": "Lowering the price is generous, and you still recover something. But her family may not have thirty dollars to spare, and now they either have to decline or stretch. A kind offer can still come with a catch.",
       "next": "Ask Mom, “What if we just gave it to her?” You can still sell other things from the pile for your insurance.",
       "close": "A gift doesn’t ask for anything back."
      },
      "sell": {
       "label": "Say, “I still need the money,” and list the bike for sale",
       "impact": "Saving toward insurance is responsible, and the bike is yours to sell. But Nayeli keeps walking a broken bike, and eighty dollars covers only a small piece of a big bill. You might be trading a real difference for her for a small one for you.",
       "next": "Changing your mind is allowed. Tell Mom, “I want to give the bike. Help me find something else to sell?”",
       "close": "Changing your mind toward giving is always allowed."
      }
     }
    },
    "adult": {
     "title": "The outgrown bike",
     "text": "Mom is visiting, and the two of you are clearing out your garage. Your son’s outgrown bike is in the pile, and you planned to sell it for eighty dollars, since the budget is thin this month. Then Mom nods at Nayeli next door, riding a bike with a bent wheel. “Thoughts?” she asks. You feel pulled both ways.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What do you own that someone nearby would use more than you do? How has giving something away changed the way you see it?",
     "choices": {
      "give": {
       "label": "Say, “Let’s give it to Nayeli,” and tune it up together first, with your son’s okay",
       "impact": "Eighty dollars matters in a thin month, so this costs you something real. But Nayeli gets a safe bike now, and fixing it up together turns a castoff into a gift. Jesus said there is more blessing in giving than receiving, and your son gets to see that happen.",
       "next": "Check with Nayeli’s parents first. Then keep the handoff simple: “This was ours. We hope she loves it.”",
       "close": "Some things are worth more given than sold."
      },
      "price": {
       "label": "Offer it to Nayeli’s parents for thirty dollars, a neighbor price",
       "impact": "Lowering the price is generous, and you still recover something for the budget. But her family may be stretched too, and now they have to decline or find thirty dollars. A kind offer can still come with a catch.",
       "next": "Ask yourself honestly whether you could give it outright. You can still sell other things in the pile to cover the gap.",
       "close": "A gift doesn’t ask for anything back."
      },
      "sell": {
       "label": "Say, “We really need the money right now,” and list the bike online",
       "impact": "Being careful with a thin budget is wise, and the bike is yours to sell. But Nayeli keeps riding a broken one, and eighty dollars may not change your month much. You might trade a big difference for her for a small one for you.",
       "next": "You can still change course. Tell Mom, “Let’s give the bike and find something else to sell.”",
       "close": "Changing your mind toward giving is always allowed."
      }
     }
    }
   }
  },
  {
   "id": "generosity-sign",
   "title": "Outside the store",
   "place": "Grocery store parking lot · evening",
   "verse": {
    "ref": "Matthew 25:40",
    "usfm": "MAT.25.40"
   },
   "text": "You and Dad are walking out of the grocery store with bags. A man near the cart return holds a cardboard sign that says he is hungry. You have five dollars of chore money in your pocket. Your steps slow down, and you’re not sure where to look.",
   "ask": "Dad is unlocking the car. What do you do?",
   "alt": "Outside a store at evening, your dad turns to you with a caring look while you hold your hands together.",
   "talk": "What do you usually feel when you see someone in need? How has your family helped people you didn’t know?",
   "adult": "dad",
   "scene": {
    "bg": "dusk",
    "me": [
     "uneasy",
     "together"
    ],
    "them": [
     [
      "dad",
      "caring",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "fast",
     "kind": "mixed",
     "act": "help",
     "to": "solo",
     "label": "Hurry over, hand the man your five dollars fast without looking at him, and rush back",
     "impact": "Your gift is real, and the man can use it. But rushing past without looking at him can make him feel invisible, even while you help. Going over without Dad also isn’t the safest way to do it.",
     "next": "Next time, ask Dad to come with you. Slow down, look at the person, and say, “Have a good night.”",
     "close": "Seeing someone is part of helping them."
    },
    {
     "id": "meal",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Ask Dad, “Can we buy him a sandwich and some water? I’ll pay with my five dollars”",
     "impact": "Asking Dad keeps you safe and lets you help together. Food answers what the sign actually says, and your five dollars becomes part of a real meal. Jesus said that when we help someone in need, it is like helping him.",
     "next": "Let Dad lead when you talk with the man. Ask, “Is there something you’d like?” and say, “Have a good night,” when you hand it over.",
     "close": "Helping a stranger is one way of loving Jesus."
    },
    {
     "id": "shoes",
     "kind": "risky",
     "act": "ignore",
     "to": "solo",
     "label": "Look down at your shoes and hurry to the car",
     "impact": "Feeling awkward around someone in need is very normal, and not knowing what to do is hard. But hurrying past means the moment is gone. The man stays hungry, and you may keep wondering about him all evening.",
     "next": "In the car, tell Dad, “I didn’t know what to do back there.” Make a plan together, like keeping snack bags in the car to give.",
     "close": "Not knowing what to do is okay. Asking is a good start."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Dad walk out of the grocery store with bags. A man by the carts holds a sign. It says he is hungry. You have five dollars of chore money. Your feet slow down, and you don’t know where to look.",
     "ask": "Dad is unlocking the car. What do you do?",
     "talk": "How do you feel when you see someone in need? How has your family helped people you didn’t know?",
     "choices": {
      "fast": {
       "label": "Run over, give the man your five dollars without looking, and rush back",
       "impact": "Your gift is real, and he can use it. But rushing without looking at him can make him feel unseen. Going without Dad is not the safest way, either.",
       "next": "Next time, ask Dad to come too. Look at the person and say, “Have a good night.”",
       "close": "Seeing someone is part of helping them."
      },
      "meal": {
       "label": "Ask Dad, “Can we buy him a sandwich? I’ll use my five dollars”",
       "impact": "Asking Dad keeps you safe, and you help together. The man gets real food. Jesus said helping someone in need is like helping him.",
       "next": "Let Dad lead. Ask the man, “What would you like?” and say, “Have a good night.”",
       "close": "Helping a stranger is one way of loving Jesus."
      },
      "shoes": {
       "label": "Look at your shoes and hurry to the car",
       "impact": "Feeling unsure around someone in need is normal. But now the moment is gone. The man is still hungry, and you might keep thinking about him.",
       "next": "In the car, tell Dad, “I didn’t know what to do.” Make a plan, like keeping snacks in the car to give.",
       "close": "Not knowing what to do is okay. Asking is a good start."
      }
     }
    },
    "early": {
     "text": "You and Dad leave the store. A man holds a sign. It says he is hungry. You have five dollars. You don’t know what to do.",
     "ask": "Dad is at the car. What do you do?",
     "talk": "How do you feel when someone needs help? How can your family help?",
     "choices": {
      "fast": {
       "label": "Run and give him money, then run back",
       "impact": "You gave him a gift. That is kind. But you went without Dad. That is not safe.",
       "next": "Next time, hold Dad’s hand and go together.",
       "close": "Help people with a grown-up."
      },
      "meal": {
       "label": "Ask Dad, “Can we buy him food?”",
       "impact": "You and Dad help together. The man gets food. Jesus says helping people is like helping him.",
       "next": "Stay with Dad. Say, “Have a good night,” to the man.",
       "close": "Helping people is loving Jesus."
      },
      "shoes": {
       "label": "Look down and hurry to the car",
       "impact": "You feel shy. That is okay. But the man is still hungry.",
       "next": "Tell Dad, “I want to help.” Make a plan together.",
       "close": "You can ask Dad how to help."
      }
     }
    },
    "high": {
     "text": "You and Dad are loading groceries into the car. A man by the cart return holds a sign saying he’s hungry and anything helps. You have twenty dollars from your shift in your pocket, and you’ve walked past people like him a hundred times without really looking. Something about tonight feels different.",
     "ask": "Dad is closing the trunk. What do you do?",
     "talk": "What goes on inside you when you pass someone asking for help? Where have you seen your family or church care for people they didn’t know?",
     "choices": {
      "fast": {
       "label": "Jog over, hand him the twenty without making eye contact, and jog back",
       "impact": "The money is a real gift, and he can use it. But handing it over without looking at him treats him more like a problem to solve than a person. A few seconds of eye contact and a kind word are part of what you give.",
       "next": "Next time, slow down. Look at the person, ask their name if it feels right, and say, “Take care tonight.” Bring Dad along.",
       "close": "Seeing someone is part of helping them."
      },
      "meal": {
       "label": "Say to Dad, “Can we get him a meal? I’ll pay,” and go back in together",
       "impact": "Going together is wiser than going alone, and a meal answers what the sign actually says. Paying with your own money makes it your gift, not just your family’s. Jesus said that what we do for someone in need, we do for him.",
       "next": "Ask the man what he’d like before you buy it, and hand it over like a neighbor would: “Hope this helps. Have a good night.”",
       "close": "Helping a stranger is one way of loving Jesus."
      },
      "shoes": {
       "label": "Check your phone and get into the car like you didn’t notice",
       "impact": "Feeling awkward and unsure is completely normal, and nobody hands you a script for this. But pretending not to see him means the moment slips away, and the man stays hungry while you think about it the whole drive home.",
       "next": "In the car, be honest with Dad: “I didn’t know what to do back there.” Make a plan, like keeping a few meal cards or snack bags in the car.",
       "close": "Not knowing what to do is okay. Asking is a good start."
      }
     }
    },
    "adult": {
     "text": "You’re helping Dad with his weekly shopping now that he no longer drives. In the parking lot, a man by the cart return holds a sign saying he’s hungry. You have cash in your wallet and a long list of errands still to run. Dad slows down and looks at you, the way he did when you were a kid.",
     "ask": "Dad is waiting to see what you do. What do you do?",
     "talk": "What goes on inside you when you pass someone asking for help? Where have you seen someone care for a stranger in a way that stayed with you?",
     "choices": {
      "fast": {
       "label": "Hand the man some cash quickly without really looking at him, and move on",
       "impact": "The money is a real gift, and he can use it. But giving without eye contact can treat him more like an interruption than a person, especially with Dad watching how you do it. A few seconds of real attention are part of what you give.",
       "next": "Next time, slow down. Look at the person, ask their name if it feels right, and say, “Take care tonight.”",
       "close": "Seeing someone is part of helping them."
      },
      "meal": {
       "label": "Say, “Dad, let’s get him a hot meal,” and go back in together to ask what he’d like",
       "impact": "Doing it together honors Dad and the man at the same time. A meal answers what the sign actually says, and asking what he’d like treats him with dignity. Jesus said that what we do for someone in need, we do for him.",
       "next": "Let the man choose. Hand it over like a neighbor would: “Hope this helps. Have a good night.” Then ask Dad what he remembers about giving.",
       "close": "Helping a stranger is one way of loving Jesus."
      },
      "shoes": {
       "label": "Steer Dad toward the car and talk about the next errand",
       "impact": "You’re juggling a lot, and not knowing what to do in that moment is completely human. But steering past means the moment is gone. The man stays hungry, and the moment may stay with you for the rest of the day.",
       "next": "In the car, be honest: “I didn’t know what to do back there.” Make a plan, like keeping meal cards or snack bags in the glove box.",
       "close": "Not knowing what to do is okay. Asking is a good start."
      }
     }
    }
   }
  },
  {
   "id": "generosity-pizza",
   "title": "Just water for Kwame",
   "place": "Pizza place · after practice",
   "verse": {
    "ref": "1 John 3:17–18",
    "usfm": "1JN.3.17-18"
   },
   "text": "After practice, the team piles into the pizza place. Everyone orders slices, but Kwame just asks for water and says he’s not hungry. Last week he mentioned that money is tight at home. You have twelve dollars, and you hear his stomach growl.",
   "ask": "It’s your turn to order. What do you do?",
   "alt": "In a pizza place, one teammate sits quietly looking down while another laughs, and you hold some cash.",
   "talk": "How can you help someone without making them feel embarrassed? When has someone shared with you in a way that felt good?",
   "scene": {
    "bg": "cafe",
    "me": [
     "thinking",
     "hold",
     "cash"
    ],
    "them": [
     [
      "k5",
      "down",
      "down"
     ],
     [
      "k12",
      "laugh",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "eat",
     "kind": "risky",
     "act": "ignore",
     "label": "Order your slices and talk about the game so nothing gets awkward",
     "impact": "Not wanting to embarrass Kwame is thoughtful. But acting like you didn’t notice leaves him sitting hungry while everyone eats. Staying quiet can feel safer, but it doesn’t help him.",
     "next": "It isn’t too late. Go back to the counter, get one more slice, and set it down: “I got you one. No big deal.”",
     "close": "Noticing is the first part of sharing."
    },
    {
     "id": "loud",
     "kind": "mixed",
     "act": "kind",
     "to": 0,
     "label": "Call out, “I’ve got Kwame’s pizza, everybody!” and order him two slices",
     "impact": "Paying for Kwame is generous, and he gets to eat. But announcing it puts him on the spot in front of the team, and he might feel like everyone now knows his family’s business.",
     "next": "Next time, order quietly and just slide the plate over. Let the gift be between the two of you.",
     "close": "How you give matters as much as what you give."
    },
    {
     "id": "slice",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Order an extra slice, slide it over, and say quietly, “I got you one. No big deal”",
     "impact": "This feeds Kwame without a spotlight, and “no big deal” gives him an easy way to just eat. The Bible says love shows up in what we do, not only in what we say or feel. Sharing quietly is exactly that.",
     "next": "If he says no, don’t push or bring it up later. Just keep being his friend, and keep your eyes open next time.",
     "close": "Quiet kindness lets people keep their dignity."
    }
   ],
   "levels": {
    "upper": {
     "text": "After practice, the team goes out for pizza. Everyone orders slices, but Kwame only asks for water. He says he’s not hungry. Last week he said money is tight at home. You have twelve dollars, and you hear his stomach growl.",
     "ask": "It’s your turn to order. What do you do?",
     "talk": "How can you help someone without embarrassing them? When has someone shared with you in a nice way?",
     "choices": {
      "eat": {
       "label": "Order your slices and talk about the game so it isn’t awkward",
       "impact": "Not wanting to embarrass Kwame is thoughtful. But acting like you didn’t notice leaves him hungry while everyone eats.",
       "next": "It’s not too late. Get one more slice and set it down: “I got you one. No big deal.”",
       "close": "Noticing is the first part of sharing."
      },
      "loud": {
       "label": "Call out, “I’ve got Kwame’s pizza, everybody!” and buy him two slices",
       "impact": "Buying Kwame pizza is generous, and he gets to eat. But saying it loudly puts him on the spot. He might feel embarrassed in front of the team.",
       "next": "Next time, order quietly and slide the plate over. Keep it between the two of you.",
       "close": "How you give matters as much as what you give."
      },
      "slice": {
       "label": "Order an extra slice, slide it over, and say, “I got you one. No big deal”",
       "impact": "Kwame gets to eat without anyone making a fuss. The Bible says love shows up in what we do, not just what we say. This is love you can see.",
       "next": "If he says no, don’t push. Just keep being his friend.",
       "close": "Quiet kindness is the best kind."
      }
     }
    },
    "early": {
     "title": "Just water",
     "place": "Pizza place · after soccer",
     "text": "Your team gets pizza after soccer. Kwame only gets water. He says he is not hungry. But his tummy growls. You have money for two slices.",
     "ask": "It’s your turn. What do you do?",
     "talk": "How can you share in a kind way? Who shares with you?",
     "choices": {
      "eat": {
       "label": "Eat your pizza and talk about soccer",
       "impact": "You don’t want Kwame to feel shy. That is kind. But he is still hungry.",
       "next": "Get him a slice. Say, “I got you one.”",
       "close": "Look around to see who needs help."
      },
      "loud": {
       "label": "Yell, “I’m buying Kwame pizza!”",
       "impact": "You share, and that is kind. But everyone looks at Kwame. He feels shy.",
       "next": "Next time, give it to him quietly.",
       "close": "Share in a quiet way."
      },
      "slice": {
       "label": "Give Kwame a slice and say, “This one’s yours”",
       "impact": "Kwame gets to eat. Nobody makes a fuss. You show love by what you do.",
       "next": "If he says no, that is okay. Just be his friend.",
       "close": "Love is something you do."
      }
     }
    },
    "high": {
     "place": "Diner · after practice",
     "text": "After practice, the team crowds into a booth at the diner. Everyone orders burgers, but Kwame says he already ate and just gets water. You know his dad’s hours got cut this fall. You got paid yesterday, and from across the table you can hear his stomach growl.",
     "ask": "The server is at your end of the booth. What do you do?",
     "talk": "How do you help someone without making them feel like a charity case? When has someone been generous to you in a way that let you keep your pride?",
     "choices": {
      "eat": {
       "label": "Order your burger and keep the conversation on the game so it isn’t awkward",
       "impact": "Not wanting to embarrass Kwame is a considerate instinct. But acting like you didn’t notice leaves him sitting hungry while everyone else eats. Keeping things smooth can feel like kindness, but here it mostly protects everyone from discomfort.",
       "next": "You can still fix it. Order a basket of fries for the middle of the table and nudge it toward him: “Help me with these.”",
       "close": "Noticing is the first part of sharing."
      },
      "loud": {
       "label": "Announce, “Kwame’s food is on me tonight,” and order him a burger",
       "impact": "Covering Kwame is generous, and he gets to eat. But saying it to the whole booth turns his situation into public information, and he may feel like he owes you. The same gift given quietly would land very differently.",
       "next": "Next time, take care of it with the server privately, or just slide food over without commentary.",
       "close": "How you give matters as much as what you give."
      },
      "slice": {
       "label": "Order an extra burger, slide it over, and say quietly, “Got you one. Don’t worry about it”",
       "impact": "This feeds Kwame without putting him on display, and “don’t worry about it” gives him an easy way to just accept. Scripture says love that sees a need and does nothing isn’t really love. This is love with its sleeves rolled up.",
       "next": "If he turns it down, respect that and don’t bring it up later. Keep being his friend, and keep paying attention.",
       "close": "Quiet kindness lets people keep their dignity."
      }
     }
    },
    "adult": {
     "place": "Café · team lunch",
     "text": "Your team goes out for lunch to celebrate finishing a big project. Everyone orders, but Kwame, who joined the company last month, says he’s not hungry and asks for water. Earlier he mentioned that his first paycheck hasn’t arrived yet. You notice him glancing at the menu prices again.",
     "ask": "The server is at your end of the table. What do you do?",
     "talk": "How do you help someone without making them feel like a charity case? When has someone been generous to you in a way that protected your pride?",
     "choices": {
      "eat": {
       "label": "Order your lunch and keep the conversation on the project so it isn’t awkward",
       "impact": "Not wanting to embarrass Kwame is a considerate instinct. But acting like you didn’t notice leaves him sitting with water while everyone else eats. Keeping things smooth can feel like kindness, but here it mostly spares everyone the discomfort.",
       "next": "You can still fix it. Order an appetizer for the table and set it near him: “Help me with this.”",
       "close": "Noticing is the first part of sharing."
      },
      "loud": {
       "label": "Announce, “Kwame’s lunch is on me, everyone,” and order for him",
       "impact": "Covering Kwame is generous, and he gets to eat. But saying it to the whole team makes his finances public in his first month, and he may feel he owes you. The same gift given quietly would land very differently.",
       "next": "Next time, handle it with the server privately, or tell him later, “Lunch is on me today. You’ll get the next one.”",
       "close": "How you give matters as much as what you give."
      },
      "slice": {
       "label": "Quietly tell the server to add Kwame’s order to your bill and say, “Order something, my treat”",
       "impact": "This feeds Kwame without putting him on display, and it gives him an easy way to accept. Scripture says love that sees a need and does nothing isn’t really love. This is love with its sleeves rolled up.",
       "next": "If he declines, respect it and don’t bring it up later. Keep including him, and keep paying attention to new people.",
       "close": "Quiet kindness lets people keep their dignity."
      }
     }
    }
   }
  },
  {
   "id": "generosity-camp",
   "title": "Short for camp",
   "place": "Youth room · Wednesday night",
   "verse": {
    "ref": "2 Corinthians 8:12",
    "usfm": "2CO.8.12"
   },
   "text": "Ms. Delgado tells the youth group they are sixty dollars short of sending one more kid to summer camp. You have forty-five dollars saved for headphones, and you’re almost there. Your heart beats faster as she starts passing around the envelope.",
   "ask": "The envelope is coming to you. What do you do?",
   "alt": "In the church youth room, your leader holds out an envelope with a hopeful look while you hold some cash.",
   "talk": "How do you decide how much to give? What is something you could give that would cost you a little?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "thinking",
     "hold",
     "cash"
    ],
    "them": [
     [
      "leader",
      "hopeful",
      "offer",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "all",
     "kind": "mixed",
     "act": "share",
     "label": "Put all forty-five dollars in before you can change your mind",
     "impact": "That’s a big-hearted move, and the camp fund gets a real boost. But giving it all in a rush might leave you upset later, and a gift given with regret can turn sour inside you. God cares more about a willing heart than the biggest amount.",
     "next": "Next time, take a minute first. Pray, then decide an amount you can give gladly. If regret shows up now, talk it through with a parent.",
     "close": "A gift is best when it comes from a calm, willing heart."
    },
    {
     "id": "part",
     "kind": "strong",
     "act": "think",
     "label": "Stop, decide on a part you can give gladly, like fifteen dollars, and put it in",
     "impact": "Giving part still helps a real kid get to camp. Deciding first, instead of reacting, lets you give without regret. The Bible says a willing gift is measured by what you have, not by what you don’t have.",
     "next": "Ask Ms. Delgado if there’s another way to help, like the car wash. Tonight, pray for the kid who gets to go.",
     "close": "Giving from what you have is enough."
    },
    {
     "id": "pass",
     "kind": "risky",
     "act": "silent",
     "label": "Pass the envelope along, figuring someone with more money will cover it",
     "impact": "Wanting to reach your goal makes sense, and it’s your money. But if everyone thinks someone else will give, the fund stays short. Even a little from you could help close the gap.",
     "next": "It isn’t too late. Ask Ms. Delgado, “Is the camp fund still open? I’d like to put in some of my savings.”",
     "close": "Even a small part helps fill the gap."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Delgado tells your church group they need sixty more dollars to send one more kid to camp. You have forty-five dollars saved for headphones. You’re almost there. Your heart beats fast as the envelope comes around.",
     "ask": "The envelope is coming to you. What do you do?",
     "talk": "How do you decide how much to give? What could you give that would cost you a little?",
     "choices": {
      "all": {
       "label": "Put in all forty-five dollars before you change your mind",
       "impact": "That is very generous, and the camp fund gets a big boost. But giving it all in a rush might make you upset later. God cares about a willing heart more than a big amount.",
       "next": "Next time, take a minute first. Pray, then pick an amount you can give gladly.",
       "close": "A gift is best when it comes from a willing heart."
      },
      "part": {
       "label": "Stop and pick a part you can give gladly, like fifteen dollars",
       "impact": "Your gift still helps a real kid go to camp. Deciding first means you won’t feel sorry later. The Bible says God is glad for what you give from what you have.",
       "next": "Ask Ms. Delgado if you can also help at the car wash. Pray for the kid who gets to go.",
       "close": "Giving from what you have is enough."
      },
      "pass": {
       "label": "Pass the envelope on and hope someone richer will pay",
       "impact": "Wanting to reach your goal makes sense. But if everyone waits for someone else, the fund stays short. Even a little from you could help.",
       "next": "It’s not too late. Ask Ms. Delgado, “Can I still give to the camp fund?”",
       "close": "Even a small part helps."
      }
     }
    },
    "early": {
     "text": "At church, Ms. Delgado says a kid needs money to go to camp. You saved money for a toy. The money envelope is coming to you.",
     "ask": "The envelope is here. What do you do?",
     "talk": "How much do you like to give? What could you share?",
     "choices": {
      "all": {
       "label": "Put in all your toy money fast",
       "impact": "That is very kind. But you did it so fast. Later, you might feel sad.",
       "next": "Next time, stop and pray first. Then pick how much.",
       "close": "God loves a happy gift."
      },
      "part": {
       "label": "Stop, think, and give some of it",
       "impact": "Your gift helps a kid go to camp. You feel happy, not sad. God loves what you give.",
       "next": "Pray for the kid who gets to go to camp.",
       "close": "Giving some is still a real gift."
      },
      "pass": {
       "label": "Pass the envelope and keep your money",
       "impact": "You want your toy. That makes sense. But the kid still can’t go to camp.",
       "next": "Ask Ms. Delgado, “Can I still give some?”",
       "close": "A little help is still help."
      }
     }
    },
    "high": {
     "text": "Ms. Delgado tells youth group they’re three hundred dollars short of sending a middle schooler to camp. You have two hundred saved toward a used car, and every shift you work counts. Your chest tightens as the envelope makes its way down the row, and you can feel the bills in your pocket.",
     "ask": "The envelope is two people away. What do you do?",
     "talk": "How do you decide how much to give when you’re saving for something real? What would giving that costs you something look like right now?",
     "choices": {
      "all": {
       "label": "Put in the whole two hundred before you can talk yourself out of it",
       "impact": "That is a wildly generous impulse, and the fund gets a huge boost. But a gift made in a rush, against your own plans, can turn into quiet resentment by next week. Paul wrote that God looks for a willing gift, not a pressured one.",
       "next": "Next time, give yourself a minute. Pray, then decide an amount you can stand behind tomorrow. If regret hits now, talk it out with a parent.",
       "close": "A gift is best when it comes from a calm, willing heart."
      },
      "part": {
       "label": "Pause, decide on a part you can give gladly, like fifty dollars, and put it in",
       "impact": "Fifty dollars gets a real kid closer to camp, and deciding first means you can give without second-guessing. Scripture says a willing gift is measured by what you have, not by what you don’t. That frees you to give honestly instead of heroically.",
       "next": "Ask Ms. Delgado how else you can help close the gap, like running the car wash. Pray for the kid who goes.",
       "close": "Giving from what you have is enough."
      },
      "pass": {
       "label": "Pass the envelope along, figuring the adults with real jobs will cover it",
       "impact": "Saving for a car is a legitimate goal, and the money is yours. But when everyone assumes someone else will cover it, funds like this stay short. Even a small part from you could make the difference.",
       "next": "It isn’t too late. Text Ms. Delgado: “Is the camp fund still open? I’d like to put in some of my savings.”",
       "close": "Even a small part helps fill the gap."
      }
     }
    },
    "adult": {
     "place": "Church · Wednesday night",
     "text": "At the midweek gathering, Ms. Delgado, who leads the youth ministry, says they are three hundred dollars short of sending a kid from the neighborhood to camp. You’ve been setting aside money for a family trip, and you finally have enough. The envelope is coming down your row, and your stomach tightens.",
     "ask": "The envelope is two seats away. What do you do?",
     "talk": "How do you decide how much to give when you’re saving for something good? What would giving that costs you something look like in this season?",
     "choices": {
      "all": {
       "label": "Put in the full three hundred from the trip fund before you can reconsider",
       "impact": "That is a generous impulse, and it closes the gap in one move. But a gift made in a rush, without talking to your family, can turn into tension at home and quiet regret. Paul wrote that God looks for a willing gift, not a pressured one.",
       "next": "Next time, give yourself a day. Pray, talk it over at home, then decide. If regret shows up now, be honest about it with your family.",
       "close": "A gift is best when it comes from a calm, willing heart."
      },
      "part": {
       "label": "Pause, decide on a part you can give gladly, like seventy-five dollars, and put it in",
       "impact": "Your gift moves a real kid closer to camp, and deciding first lets you give without second-guessing. Scripture says a willing gift is measured by what you have, not by what you don’t. That frees you to give honestly, not heroically.",
       "next": "Ask Ms. Delgado if there are other ways to help close the gap. Tell your family about the gift and pray together for the kid who goes.",
       "close": "Giving from what you have is enough."
      },
      "pass": {
       "label": "Pass the envelope along, assuming someone with more margin will cover it",
       "impact": "Saving for time with your family is good stewardship, and the money is yours. But when everyone assumes someone else has it covered, funds like this stay short. Even a small part from you could make the difference.",
       "next": "It isn’t too late. Message Ms. Delgado: “Is the camp fund still open? We’d like to give something.”",
       "close": "Even a small part helps fill the gap."
      }
     }
    }
   }
  },
  {
   "id": "generosity-cousin",
   "title": "Read to me?",
   "place": "Living room · Saturday afternoon",
   "verse": {
    "ref": "1 Peter 4:9",
    "usfm": "1PE.4.9"
   },
   "text": "Your little cousin Mei is staying with you all weekend. You’ve been saving this Saturday to finish your model city. Now Mei plops down beside you holding a picture book. “Will you read to me? Please?” she asks. You feel your shoulders slump.",
   "ask": "Mei is waiting. What do you do?",
   "alt": "In the living room, your little cousin holds out a book with a hopeful face while you rub the back of your neck.",
   "talk": "What does it feel like to give someone your time? Who has given you their time when they had other plans?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k8",
      "hopeful",
      "offer",
      "book"
     ]
    ]
   },
   "choices": [
    {
     "id": "timer",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Let’s read for half an hour, then I need time for my project,” and give her your full attention",
     "impact": "Half an hour of your full attention is a real gift to a little kid. Being clear about your time also keeps you from getting grumpy later. The Bible talks about welcoming guests without grumbling, and this is what that can look like.",
     "next": "Set a timer so she knows when reading ends. When it rings, ask if she wants to hand you pieces for your model.",
     "close": "Your time is one of the best things you can give."
    },
    {
     "id": "half",
     "kind": "mixed",
     "act": "phone",
     "label": "Read to her while you check your phone between pages",
     "impact": "You said yes, and that is generous. But Mei can tell when your mind is somewhere else, and half attention can make her feel like she’s in the way. She gets your time, but not really you.",
     "next": "Put the phone in another room for a short, set time. Twenty focused minutes beat an hour of half-listening.",
     "close": "Being fully there is part of the gift."
    },
    {
     "id": "busy",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “I’m busy. Go ask someone else,” and turn back to your project",
     "impact": "You’ve planned this time, and wanting it is fair. But Mei is a guest who looks up to you, and a quick no can feel like a door closing. She might stop asking, and you might miss a sweet part of the weekend.",
     "next": "Go find her and try, “Sorry I said that. Let’s read one book now, and I’ll work on my project after.”",
     "close": "It’s never too late to make room for someone."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your little cousin Mei is staying with you all weekend. You were saving this Saturday to finish your model city. Now Mei sits next to you with a picture book. “Will you read to me? Please?” Your shoulders slump.",
     "ask": "Mei is waiting. What do you do?",
     "talk": "How does it feel to give someone your time? Who has spent time with you when they had other plans?",
     "choices": {
      "timer": {
       "label": "Say, “Let’s read for half an hour, then I’ll do my project,” and really listen",
       "impact": "Half an hour of your full attention is a real gift to a little kid. Saying when it ends keeps you from getting grumpy. The Bible says to welcome guests without grumbling.",
       "next": "Set a timer. When it rings, ask if she wants to hand you pieces for your model.",
       "close": "Your time is one of the best things you can give."
      },
      "half": {
       "label": "Read to her while you check the tablet between pages",
       "impact": "You said yes, and that is kind. But Mei can tell your mind is somewhere else. She might feel like she is in the way.",
       "next": "Put the tablet away for a short time. Twenty minutes of real reading is better than an hour of half listening.",
       "close": "Being fully there is part of the gift."
      },
      "busy": {
       "label": "Say, “I’m busy. Go ask someone else,” and go back to your project",
       "impact": "You planned this time, and wanting it is fair. But Mei is a guest who looks up to you. A quick no might hurt her feelings.",
       "next": "Go find her and say, “Sorry. Let’s read one book now. I’ll do my project after.”",
       "close": "It’s never too late to make room for someone."
      }
     }
    },
    "early": {
     "text": "Your cousin Mei is staying at your house. She is four. She holds up a book. “Read to me?” she asks. But you want to build with your blocks.",
     "ask": "Mei is waiting. What do you do?",
     "talk": "Who likes to play with you? How can you give someone your time?",
     "choices": {
      "timer": {
       "label": "Say, “I’ll read two books. Then I’ll build”",
       "impact": "Mei is so happy. You read and really listen. Then you still get to build.",
       "next": "Read two books. Then ask Mei to help you build.",
       "close": "Your time is a good gift."
      },
      "half": {
       "label": "Read but keep looking at the tablet",
       "impact": "You said yes. That is kind. But Mei can tell you are not really with her.",
       "next": "Put the tablet away. Read one book all the way.",
       "close": "Really being there is a gift."
      },
      "busy": {
       "label": "Say, “Go away. I’m busy”",
       "impact": "You wanted to build. That is okay. But Mei feels sad and left out.",
       "next": "Say, “Sorry, Mei. Let’s read one book.”",
       "close": "You can always make room for someone."
      }
     }
    },
    "high": {
     "text": "Your cousin Mei, who is seven, is staying the weekend while her parents are at a wedding. You blocked out this Saturday to finish a college essay and maybe see friends. Now she’s next to you on the couch with a book, giving you her most hopeful look. “Read to me? Please?” You feel your shoulders tighten.",
     "ask": "Mei is waiting. What do you do?",
     "talk": "What does it cost you to give someone your full attention? Who gave you time when you were younger, and what did it mean?",
     "choices": {
      "timer": {
       "label": "Say, “Let’s read for half an hour, then I’ve got to write,” and actually focus on her",
       "impact": "Thirty minutes of real attention means a lot to a seven-year-old, and naming the limit protects you from resenting her later. Scripture talks about welcoming people without grumbling. That’s easier when you’ve been honest about what you can give.",
       "next": "Set a timer so the end isn’t a surprise. When it goes off, give her a small job nearby, like drawing a picture for your essay.",
       "close": "Your time is one of the best things you can give."
      },
      "half": {
       "label": "Read to her while answering texts between pages",
       "impact": "You said yes, which counts for something. But kids notice divided attention fast, and Mei may come away feeling like an interruption. She gets your time, but not really you.",
       "next": "Put the phone in another room for a short, set stretch. Twenty focused minutes beat an hour of half-presence.",
       "close": "Being fully there is part of the gift."
      },
      "busy": {
       "label": "Say, “Not now, I’m busy. Go find my mom,” and put your headphones on",
       "impact": "Your essay deadline is real, and guarding your time is sometimes right. But Mei is a guest who adores you, and headphones are a pretty clear closed door. She might stop asking, and you might miss something you’ll be glad you didn’t.",
       "next": "Take the headphones off and find her: “Sorry. Let’s read one book now, and then I need to write for a while.”",
       "close": "It’s never too late to make room for someone."
      }
     }
    },
    "adult": {
     "place": "Living room · Saturday afternoon",
     "text": "Your sister’s daughter Mei is staying the weekend while her parents are at a wedding. You had planned a quiet Saturday to finally rest after a long, draining week. Now Mei, who is seven, climbs onto the couch beside you with a book. “Will you read to me?” she asks, eyes hopeful. You feel the tiredness settle into your shoulders.",
     "ask": "Mei is waiting. What do you do?",
     "talk": "What does it cost you to give someone your full attention? Who gave you time when you needed it, and what did it mean?",
     "choices": {
      "timer": {
       "label": "Say, “Let’s read for half an hour, then I need a rest,” and give her your full attention",
       "impact": "Thirty minutes of real attention means a lot to a seven-year-old, and naming your limit protects you from resenting her later. Scripture talks about welcoming people without grumbling. That is easier when you have been honest about what you can give.",
       "next": "Set a timer so the end isn’t a surprise. When it rings, offer her a quiet activity beside you while you rest.",
       "close": "Your time is one of the best things you can give."
      },
      "half": {
       "label": "Read to her while scrolling your phone between pages",
       "impact": "You said yes, which counts for something. But children notice divided attention quickly, and Mei may come away feeling like an interruption. She gets your time, but not really you.",
       "next": "Put the phone in another room for a short, set stretch. Twenty focused minutes beat an hour of half-presence.",
       "close": "Being fully there is part of the gift."
      },
      "busy": {
       "label": "Say, “Not now, sweetie, I’m worn out,” and put a show on for her instead",
       "impact": "You are genuinely tired, and rest matters. But Mei is a guest who wants you, not a screen, and a quick handoff can feel like a door closing. She may stop asking, and you may miss a small moment you would have treasured.",
       "next": "Turn the show off after a bit and try, “Okay, one book together. Then I’m going to rest, and you can draw next to me.”",
       "close": "It’s never too late to make room for someone."
      }
     }
    }
   }
  },
  {
   "id": "generosity-tag",
   "title": "The giving tree tag",
   "place": "Store aisle · December afternoon",
   "verse": {
    "ref": "Deuteronomy 15:10",
    "usfm": "DEU.15.10"
   },
   "text": "You picked a tag from the church giving tree: “Boy, age 10: warm gloves, soccer ball.” Now you and Freya are at the store with twenty dollars of your own money. Freya grabs the cheapest of each. “He won’t know the difference,” she says.",
   "ask": "Freya holds out the cheap gloves. What do you do?",
   "alt": "In a store aisle, your friend holds out a ball with a little smirk while you stand with your hand on your chin.",
   "talk": "What makes a gift feel special to the person who gets it? How do you choose a gift for someone you’ll never meet?",
   "scene": {
    "bg": "plain",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k10",
      "smirk",
      "offer",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "cheap",
     "kind": "risky",
     "act": "giveIn",
     "label": "Go with Freya’s picks so you have money left over for snacks",
     "impact": "It’s easy to go along, and snacks sound great after shopping. But thin gloves might not keep him warm, and the gift was meant for him, not for leftovers. You might feel a little uneasy later.",
     "next": "There’s still time. Go back, swap the gloves for a warmer pair, and say, “I want these to actually work for him.”",
     "close": "Giving your best is part of the gift."
    },
    {
     "id": "ball",
     "kind": "mixed",
     "act": "grab",
     "label": "Grab the fanciest soccer ball and skip the gloves",
     "impact": "Wanting him to have something great is generous. But the tag asked for gloves first, maybe because he really needs them. A cool ball is fun, but cold hands are still cold.",
     "next": "Read the tag again and start with what he needs most. Then use what’s left for the ball.",
     "close": "The best gifts start with what someone needs."
    },
    {
     "id": "best",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Say, “Let’s get the warm gloves first, then the best ball the rest can buy”",
     "impact": "This takes the boy’s real needs seriously and still gives him something fun. The Bible says to give freely, without a grudging heart, and choosing with care is how that looks. Freya might start seeing the tag differently too.",
     "next": "Write a short note for the bag, like “Hope these keep you warm. Merry Christmas.” Pray for him when you drop it off.",
     "close": "Give as if the gift were for someone you love."
    }
   ],
   "levels": {
    "upper": {
     "text": "You picked a tag from the church giving tree. It says, “Boy, age 10: warm gloves, soccer ball.” You and Freya are at the store with twenty dollars of your money. Freya grabs the cheapest ones. “He won’t know,” she says.",
     "ask": "Freya holds out the cheap gloves. What do you do?",
     "talk": "What makes a gift feel special? How do you pick a gift for someone you will never meet?",
     "choices": {
      "cheap": {
       "label": "Go with Freya’s picks so you have money left for snacks",
       "impact": "Going along is easy, and snacks sound good. But thin gloves might not keep him warm. The gift was meant for him, not for leftovers.",
       "next": "Go back and trade for warmer gloves. Say, “I want these to really work for him.”",
       "close": "Giving your best is part of the gift."
      },
      "ball": {
       "label": "Grab the fanciest soccer ball and skip the gloves",
       "impact": "Wanting him to have something great is kind. But the tag asked for gloves first. He might really need them. Cold hands are still cold.",
       "next": "Read the tag again. Get what he needs most first, then the ball.",
       "close": "The best gifts start with what someone needs."
      },
      "best": {
       "label": "Say, “Let’s get warm gloves first, then the best ball we can”",
       "impact": "This cares about what he really needs and still gives him fun. The Bible says to give with an open, happy heart. Freya might think about it differently too.",
       "next": "Write a note, like “Hope these keep you warm.” Pray for him when you drop it off.",
       "close": "Give like it’s for someone you love."
      }
     }
    },
    "early": {
     "title": "The gift tree",
     "text": "Your church has a gift tree. Your tag says a boy needs warm gloves and a ball. You and Freya shop with Dad. Freya grabs cheap gloves. “He won’t care,” she says.",
     "ask": "Freya holds up the gloves. What do you do?",
     "talk": "What makes a gift special? How can you give your best?",
     "choices": {
      "cheap": {
       "label": "Get the cheap things and buy candy too",
       "impact": "Candy sounds yummy. But thin gloves might not keep him warm. The gift is for him.",
       "next": "Go back. Get the warm gloves instead.",
       "close": "Give your best."
      },
      "ball": {
       "label": "Get a fancy ball and no gloves",
       "impact": "A fancy ball is fun. But he asked for gloves. His hands might be cold.",
       "next": "Get the gloves first. Then pick a ball.",
       "close": "Start with what he needs."
      },
      "best": {
       "label": "Say, “Let’s get warm gloves first”",
       "impact": "He gets warm hands and a ball. You gave with a happy heart. God loves that.",
       "next": "Draw a card for him. Pray for him too.",
       "close": "Give like it is for a friend."
      }
     }
    },
    "high": {
     "text": "You and Freya each took a tag from the church giving tree. Yours says, “Boy, age 10: warm gloves, soccer ball.” You’re spending thirty dollars from your paycheck. In the aisle, Freya tosses the cheapest options into your cart. “Seriously, he won’t know,” she says. “Keep the rest for coffee.”",
     "ask": "Freya is already heading for checkout. What do you do?",
     "talk": "What makes a gift feel like it was chosen for you? How do you give well to someone you’ll never meet or hear from?",
     "choices": {
      "cheap": {
       "label": "Go with Freya’s picks and grab coffee with the difference",
       "impact": "Going along is easy, and nobody would ever find out. But thin gloves may not last a winter, and a gift that was meant for him quietly becomes a gift partly for you. That small trade can sit wrong long after the coffee’s gone.",
       "next": "Before checkout, swap the gloves for a pair that will actually hold up and say, “I want this to really work for him.”",
       "close": "Giving your best is part of the gift."
      },
      "ball": {
       "label": "Grab the nicest soccer ball in the store and skip the gloves",
       "impact": "Wanting him to have something great is a generous instinct. But the tag listed gloves first, probably for a reason, and a great ball doesn’t keep hands warm on a winter walk to school.",
       "next": "Reread the tag and start with the need, then put whatever is left toward the ball.",
       "close": "The best gifts start with what someone needs."
      },
      "best": {
       "label": "Say, “Gloves that’ll last first, then the best ball the rest covers,” and swap them out",
       "impact": "This takes his actual needs seriously and still gives him something to enjoy. Scripture calls for giving freely, without a grudging heart, and taking care with a stranger’s gift is what that looks like in a store aisle. Freya might rethink hers.",
       "next": "Add a short note, like “Hope these keep you warm. Merry Christmas.” Pray for him when you drop it off.",
       "close": "Give as if the gift were for someone you love."
      }
     }
    },
    "adult": {
     "text": "You and your friend Freya are shopping for the giving tree at church. Your tag says, “Boy, age 10: warm gloves, soccer ball.” Money is tight this month, and you set aside forty dollars for it. Freya holds up the cheapest pair of gloves. “Nobody will know,” she says. “Keep the rest for groceries.”",
     "ask": "Freya is holding out the cheap gloves. What do you do?",
     "talk": "What makes a gift feel like it was chosen with care? How do you give well to someone you will never meet?",
     "choices": {
      "cheap": {
       "label": "Go with the cheap picks and put the difference back toward groceries",
       "impact": "With money tight, the practical argument is real, and nobody would ever know. But thin gloves may not last a winter, and money you already set aside for him quietly shifts back to you. That small trade can sit wrong afterward.",
       "next": "Before checkout, swap the gloves for a pair that will hold up and say, “I set this aside for him. I want it to really work.”",
       "close": "Giving your best is part of the gift."
      },
      "ball": {
       "label": "Pick the best soccer ball on the shelf and skip the gloves",
       "impact": "Wanting him to have something special is generous. But the tag listed gloves first, likely for a reason, and a great ball doesn’t keep a child’s hands warm on a cold walk to school.",
       "next": "Reread the tag and start with the need, then put whatever is left toward the ball.",
       "close": "The best gifts start with what someone needs."
      },
      "best": {
       "label": "Say, “Warm gloves first, then the best ball the rest covers,” and make the swap",
       "impact": "This honors the money you already set aside and takes his needs seriously while giving him something fun. Scripture calls for giving freely, without a grudging heart, and care with a stranger’s gift is what that looks like. Freya might rethink hers.",
       "next": "Tuck in a short note, like “Hope these keep you warm. Merry Christmas.” Pray for him when you drop it off.",
       "close": "Give as if the gift were for someone you love."
      }
     }
    }
   }
  },
  {
   "id": "generosity-markers",
   "title": "Forty-eight new colors",
   "place": "Library art club · Tuesday",
   "verse": {
    "ref": "Hebrews 13:16",
    "usfm": "HEB.13.16"
   },
   "text": "At art club, you open your birthday markers for the first time, all forty-eight colors. Óscar forgot his supplies again. He leans in and asks, “Can I use some of those?” Last month he pressed so hard he smashed the tips of Ana’s pens. Your grip tightens on the box.",
   "ask": "Óscar is waiting. What do you do?",
   "alt": "In the library, a classmate reaches toward you with a hopeful look while you hold a marker close.",
   "talk": "What is hard for you to share? How can you share something you love and still take care of it?",
   "scene": {
    "bg": "library",
    "me": [
     "uneasy",
     "keepAway",
     "pencil"
    ],
    "them": [
     [
      "k11",
      "hopeful",
      "reach"
     ]
    ]
   },
   "choices": [
    {
     "id": "excuse",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Sorry, my mom said nobody else can use them”",
     "impact": "Wanting to protect something new is normal. But the excuse isn’t true, and Óscar might feel shut out again. It also skips a chance to share in a way that works for both of you.",
     "next": "Try again: “Actually, you can use some. They’re new, so please press lightly.” Sharing with a little guidance is okay.",
     "close": "You can share and still care for your things."
    },
    {
     "id": "share",
     "kind": "strong",
     "act": "share",
     "label": "Hand him a few colors and say, “Sure. They’re brand new, so go easy on the tips”",
     "impact": "You share what you have and you’re honest about what matters to you. Óscar gets to make art today, and he knows how to treat the markers. The Bible says sharing is a kind of gift that pleases God.",
     "next": "Show him the light touch you use. At the end, collect them back with a friendly, “Thanks for being careful.”",
     "close": "Sharing well includes saying what you need."
    },
    {
     "id": "old",
     "kind": "mixed",
     "act": "kind",
     "label": "Give him your old, dried-out markers instead and keep the new ones close",
     "impact": "You found a way to share, and that’s something. But Óscar may notice he got the leftovers while you keep the good ones. Sharing only what you don’t want can feel a little like being left out.",
     "next": "Add a few new colors to his pile: “Here are some new ones too. Just go easy on them.”",
     "close": "A real gift costs you a little something."
    }
   ],
   "levels": {
    "upper": {
     "text": "At art club, you open your new birthday markers. There are forty-eight colors. Óscar forgot his supplies again. He asks, “Can I use some?” Last month he pressed so hard he smashed Ana’s pens. You hold the box tight.",
     "ask": "Óscar is waiting. What do you do?",
     "talk": "What is hard for you to share? How can you share something and still take care of it?",
     "choices": {
      "excuse": {
       "label": "Say, “Sorry, my mom said nobody else can use them”",
       "impact": "Wanting to protect something new is normal. But that isn’t true. Óscar might feel left out again.",
       "next": "Try, “Actually, you can use some. Please press lightly.” Sharing with a tip is okay.",
       "close": "You can share and still care for your things."
      },
      "share": {
       "label": "Hand him a few colors and say, “Sure. They’re new, so go easy”",
       "impact": "You share, and you are honest about what you need. Óscar gets to draw today. The Bible says sharing is a gift that makes God glad.",
       "next": "Show him how lightly you press. At the end, say, “Thanks for being careful.”",
       "close": "Sharing well includes saying what you need."
      },
      "old": {
       "label": "Give him your old dried-out markers and keep the new ones",
       "impact": "You did share, and that counts. But Óscar might notice he got the leftovers. That can feel a little like being left out.",
       "next": "Add a few new colors too: “Here are some new ones. Just go easy.”",
       "close": "A real gift costs you a little something."
      }
     }
    },
    "early": {
     "title": "The new markers",
     "place": "Library · art time",
     "text": "You have new markers. They have so many colors. Óscar has none today. He asks, “Can I use some?” Last time he pressed too hard. You hold the box tight.",
     "ask": "Óscar is waiting. What do you do?",
     "talk": "What is hard for you to share? How can you share and be careful?",
     "choices": {
      "excuse": {
       "label": "Say, “My mom says no sharing”",
       "impact": "You want to keep them nice. That makes sense. But it is not true, and Óscar feels sad.",
       "next": "Say, “You can use some. Press soft, please.”",
       "close": "You can share and be careful."
      },
      "share": {
       "label": "Give him some and say, “Press soft, please”",
       "impact": "Óscar gets to color. He knows to be careful. Sharing makes God glad.",
       "next": "Show him how to press soft. Say thank you at the end.",
       "close": "You can share and say what you need."
      },
      "old": {
       "label": "Give him only your old, dry markers",
       "impact": "You did share. That is good. But Óscar sees he got the old ones.",
       "next": "Give him a few new ones too.",
       "close": "Share the good stuff too."
      }
     }
    },
    "high": {
     "title": "The new brush pens",
     "place": "Library · art club",
     "text": "At art club, you finally open the set of brush pens you saved up for, forty-eight colors you’d been eyeing for months. Óscar forgot his kit again and asks if he can borrow a few. He’s talented, but last semester he wrecked the tips on Ana’s pens by pressing too hard. Your grip tightens on the case.",
     "ask": "Óscar is waiting. What do you do?",
     "talk": "What do you find hardest to share, and why? How do you share something you value without being either a pushover or a gatekeeper?",
     "choices": {
      "excuse": {
       "label": "Say, “Sorry, they were a gift, and I promised not to lend them out”",
       "impact": "Wanting to protect something you worked for is completely reasonable. But the excuse isn’t true, and Óscar may hear it as one more no. It also skips the option of sharing on terms that would work for both of you.",
       "next": "Walk it back: “Actually, you can use a few. They’re new, so a light touch, please.”",
       "close": "You can share and still care for your things."
      },
      "share": {
       "label": "Pass him a few and say, “Sure, they’re new, so light pressure on the tips”",
       "impact": "You’re generous and honest at the same time, which is harder than it sounds. Óscar gets to work, and he knows exactly what you need from him. Scripture names sharing as a kind of offering that pleases God, and this one costs you a little risk.",
       "next": "Show him your technique without making it a lecture. At the end, collect them back with a friendly, “Thanks for being careful.”",
       "close": "Sharing well includes saying what you need."
      },
      "old": {
       "label": "Hand him your old, dried-out markers and keep the new set close",
       "impact": "You found a way to share, which counts for something. But Óscar will probably notice he got the leftovers while the good set stays guarded, and that can feel more like being managed than included.",
       "next": "Add a few new colors to his pile: “Here are some of the new ones too. Just go easy on them.”",
       "close": "A real gift costs you a little something."
      }
     }
    },
    "adult": {
     "title": "The new brush pens",
     "place": "Library · evening art class",
     "text": "At the library’s evening art class, you open the set of brush pens you finally treated yourself to after months of saving. Óscar, a friendly regular who never seems to have his own supplies, leans over and asks to borrow a few. You’ve seen how heavy his hand is. You feel your grip tighten on the case.",
     "ask": "Óscar is waiting. What do you do?",
     "talk": "What do you find hardest to share, and why? How do you share something you value without resenting it later?",
     "choices": {
      "excuse": {
       "label": "Say, “Sorry, these were a gift, and I promised not to lend them”",
       "impact": "Wanting to protect something you saved for is reasonable. But the excuse isn’t true, and Óscar may hear it as a polite door closing. It also skips the option of sharing on terms that would work for both of you.",
       "next": "Walk it back: “Actually, you’re welcome to a few. They’re new, so a light touch, please.”",
       "close": "You can share and still care for your things."
      },
      "share": {
       "label": "Pass him a few and say, “Of course. They’re new, so light pressure, please”",
       "impact": "You are generous and honest at the same time, which is harder than it sounds. Óscar gets to work, and he knows what you need from him. Scripture names sharing as a kind of offering that pleases God, and this one costs you a little risk.",
       "next": "Show him your technique without making it a lesson. At the end, collect them back with a warm, “Thanks for being careful.”",
       "close": "Sharing well includes saying what you need."
      },
      "old": {
       "label": "Hand him your old, worn-out pens and keep the new set close",
       "impact": "You found a way to share, which counts for something. But Óscar will likely notice he got the leftovers while the good set stays guarded, and that can feel more like being managed than welcomed.",
       "next": "Add a few new colors to what you gave him: “Here are some of the new ones too. Just go easy on them.”",
       "close": "A real gift costs you a little something."
      }
     }
    }
   }
  }
 ]
});
