/* ChoiceLabs — Gratitude and contentment (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js thanks */
CRData.pack({
 "topic": "thanks",
 "scenarios": [
  {
   "id": "thanks-leftovers",
   "title": "Soup for the third night",
   "place": "Kitchen table · Thursday dinner",
   "verse": {
    "ref": "1 Timothy 4:4–5",
    "usfm": "1TI.4.4-5"
   },
   "text": "It is lentil soup for the third night in a row, and it is your turn to say grace. Your stomach growls for something else. Dad and your little brother Nico already have their heads bowed. Nico peeks at you with one eye.",
   "ask": "Everyone is waiting. What do you do?",
   "alt": "At a kitchen table, your dad waits with his hands together while your little brother looks at you, curious.",
   "talk": "When has saying thanks felt like just words? What is one ordinary thing you could thank God for today?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "together"
    ],
    "them": [
     [
      "dad",
      "neutral",
      "together"
     ],
     [
      "k4",
      "curious",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "groan",
     "kind": "risky",
     "act": "refuse",
     "label": "Groan, “Soup again? Do we have to thank God for this?”",
     "impact": "Being tired of the same meal is honest, and nobody loves a third night of soup. But said this way, it lands on Dad, who cooked it. It also shows Nico that thanks is only for food you like.",
     "next": "Try, “Sorry, Dad. I’m tired of soup, but I’m glad we have dinner.” Then say the grace, even a short one.",
     "close": "You can be tired of the soup and still be thankful for it."
    },
    {
     "id": "rush",
     "kind": "mixed",
     "act": "pray",
     "label": "Rattle off the usual grace as fast as you can so everyone can eat",
     "impact": "You did pray, and keeping the habit on a grumpy night counts for something. But words said on autopilot slide right past your own heart. The prayer ends, and you have not noticed one thing you were given today.",
     "next": "Next time, slow down and add one thing that is true today, like “Thank you that Dad cooked” or “Thank you that we’re all here.”",
     "close": "A short prayer you mean says more than a long one you don’t."
    },
    {
     "id": "onething",
     "kind": "strong",
     "act": "pray",
     "to": 0,
     "label": "Take a breath and pray, “God, thank you that Dad cooked and that there is enough for all of us”",
     "impact": "Looking for one true thing changes what you see. The soup is the same, but now you notice that Dad stood at the stove after work and that the pot is full. Nico hears what real thanks sounds like, too.",
     "next": "Make it a habit: before each grace, find one thing from that day to thank God for. Ask Nico to name one, too.",
     "close": "Thanks gets real when it gets specific."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is lentil soup again, for the third night. It is your turn to say grace, and your stomach wants something else. Dad and your little brother Nico bow their heads. Nico peeks at you with one eye.",
     "ask": "Everyone is waiting. What do you do?",
     "talk": "When has saying thanks felt like just words? What is one plain thing you can thank God for today?",
     "choices": {
      "groan": {
       "label": "Groan, “Soup again? Do we have to say thanks for this?”",
       "impact": "It is okay to be tired of soup. But the groan lands on Dad, who cooked it. Nico also learns that thanks is only for food you like.",
       "next": "Say, “Sorry, Dad. I’m tired of soup, but I’m glad we have dinner.” Then say grace.",
       "close": "You can be tired of soup and still be thankful."
      },
      "rush": {
       "label": "Say the usual grace as fast as you can so you can eat",
       "impact": "You did pray, and that counts for something. But fast words slide right past your heart. You did not notice one good thing from today.",
       "next": "Next time, slow down and add one true thing, like “Thank you that Dad cooked.”",
       "close": "A short prayer you mean beats a fast one you don’t."
      },
      "onething": {
       "label": "Take a breath and pray, “God, thank you that Dad cooked and there is enough”",
       "impact": "Looking for one true thing changes what you see. The soup is the same, but now you notice that Dad cooked after work. Nico hears what real thanks sounds like.",
       "next": "Before each grace, find one thing from that day to thank God for. Ask Nico to name one too.",
       "close": "Thanks feels real when you name something."
      }
     }
    },
    "early": {
     "text": "It is soup again. You do not want soup. It is your turn to say grace. Dad and your little brother Nico close their eyes.",
     "ask": "They are waiting. What do you do?",
     "talk": "What food are you glad for? What can you thank God for today?",
     "choices": {
      "groan": {
       "label": "Say, “Soup again? Yuck!”",
       "impact": "You are tired of soup. That is okay. But Dad made it, and “yuck” can make him sad.",
       "next": "Say, “Sorry, Dad. Thank you for dinner.” Then pray.",
       "close": "You can say thanks for plain food."
      },
      "rush": {
       "label": "Say the prayer super fast",
       "impact": "You did pray. That is good. But fast words do not feel like thanks.",
       "next": "Go slow next time. Tell God one thing you like.",
       "close": "Slow thanks is real thanks."
      },
      "onething": {
       "label": "Pray, “Thank you, God, that Dad cooked”",
       "impact": "You find one good thing to say. Dad smiles. Now your thanks feels true.",
       "next": "Each night, tell God one new thing you are glad for.",
       "close": "God gives us good things each day."
      }
     }
    },
    "high": {
     "text": "It’s lentil soup for the third night running, and it’s your turn to say grace. You came home from your shift hungry for anything else, and honestly a little irritated. Dad and your younger brother Nico have already bowed their heads. Nico cracks one eye open to see what’s taking you so long.",
     "ask": "The table is waiting on you. What do you do?",
     "talk": "When does giving thanks turn into a formula for you? What ordinary thing from this week have you never actually thanked God for?",
     "choices": {
      "groan": {
       "label": "Mutter, “Soup again? Are we seriously thanking God for this?”",
       "impact": "Being sick of the same meal is honest, and nobody is thrilled by a third night of soup. But the comment lands on Dad, who cooked after his own long day, and it tells Nico that thanks depends on liking the menu. The meal starts with everyone a little deflated.",
       "next": "Repair it quickly: “Sorry, Dad. I’m tired of soup, but I’m glad there’s dinner.” Then say the grace, even if it is two sentences.",
       "close": "Gratitude doesn’t require pretending the soup is exciting."
      },
      "rush": {
       "label": "Recite the usual grace on autopilot so everyone can start eating",
       "impact": "You kept the habit on a night you didn’t feel like it, and that is worth something. But a prayer you could say in your sleep asks nothing of your attention. You finish without having noticed a single thing you were actually given today.",
       "next": "Next time, slow down enough to add one thing that is true tonight, such as “Thank you that Dad cooked” or “Thank you that we’re all home.”",
       "close": "One sentence you mean outweighs a paragraph you recite."
      },
      "onething": {
       "label": "Take a breath and thank God for one real thing: Dad cooking, and enough for everyone",
       "impact": "Hunting for one true thing changes what you can see. The soup hasn’t improved, but now you notice that Dad stood at the stove after work and that the pot is full enough for seconds. Nico also hears what unscripted thanks sounds like.",
       "next": "Make it a practice: before each grace, find one thing from that specific day. Invite Nico to add one of his own.",
       "close": "Thanks becomes real when it becomes specific."
      }
     }
    },
    "adult": {
     "text": "Dad moved in with you last spring and insists on cooking on Thursdays. Tonight it’s his lentil soup, for the third night running, and it’s your turn to say grace. After the day you’ve had, you wanted something else. Dad and your son Nico have already bowed their heads, and Nico peeks at you with one eye.",
     "ask": "The table is waiting on you. What do you do?",
     "talk": "Where has giving thanks become a formula for you? What ordinary provision have you stopped noticing?",
     "choices": {
      "groan": {
       "label": "Sigh, “Soup again? I’m not sure I have a thank-you in me tonight”",
       "impact": "Being worn out and tired of the same meal is honest. But said at the table, it lands on Dad, who is contributing in the way he still can. Nico also learns that thanks depends on liking what is served, and the meal begins with everyone a little deflated.",
       "next": "Repair it simply: “Sorry, Dad. Long day. I’m glad you cooked.” Then say grace, even if it is only two honest sentences.",
       "close": "You can be tired of the soup and grateful for the hands that made it."
      },
      "rush": {
       "label": "Recite the usual grace on autopilot so everyone can start eating",
       "impact": "You kept the practice on a night you didn’t feel it, and that matters, especially with Nico watching. But words you can say without thinking ask nothing of your attention. The prayer ends, and you still haven’t noticed one thing you were given today.",
       "next": "Next time, slow down and add one thing that is true tonight: “Thank you that Dad is here with us,” or “Thank you that there is enough.”",
       "close": "A sentence you mean is worth more than a paragraph you recite."
      },
      "onething": {
       "label": "Take a breath and thank God for one real thing: Dad at the stove, and enough for all three",
       "impact": "Looking for one true thing changes what you see. The soup is the same, but now you notice that your father is at your table, that he cooked, and that there are seconds in the pot. Nico hears what unrehearsed gratitude sounds like, which will outlast any lecture about it.",
       "next": "Make it the family’s practice: before grace, each person names one thing from that day. Let Nico and Dad go first sometimes.",
       "close": "Thanks becomes real when it becomes specific."
      }
     }
    }
   }
  },
  {
   "id": "thanks-letter",
   "title": "The camp letter",
   "place": "Front hallway · after school",
   "verse": {
    "ref": "Luke 17:15–16",
    "usfm": "LUK.17.15-16"
   },
   "text": "For three weeks you prayed every night for a spot at summer camp, though the list was full. Today Mom meets you in the hallway with a letter. Someone dropped out, and you’re in. Your heart pounds, and your thumbs itch to text Jalen.",
   "ask": "The good news is one minute old. What do you do?",
   "alt": "In a hallway at home, your mom happily holds out a letter while you reach for it with a big smile.",
   "talk": "When has something you prayed for actually happened? What did you do right afterward?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "happy",
     "reach"
    ],
    "them": [
     [
      "mom",
      "happy",
      "offer",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "text",
     "kind": "risky",
     "act": "post",
     "label": "Grab your phone and text Jalen, “I’m in! I knew it would work out”",
     "impact": "Wanting to share good news right away is natural, and Jalen will be glad for you. But when the celebrating starts and the thanks never comes, three weeks of praying can shrink into “it just worked out.”",
     "next": "It is not too late. Put the phone down for one minute and tell God, “Thank you. I asked, and I see what you did.” Then text Jalen.",
     "close": "It is easy to ask and easy to forget to come back."
    },
    {
     "id": "thank",
     "kind": "strong",
     "act": "pray",
     "to": 0,
     "label": "Stop and thank God out loud with Mom first, then go tell Jalen",
     "impact": "Stopping to say thanks connects the answer to the asking. Jesus once healed ten men, and only one came back to thank him. Being that one takes thirty seconds, and the news is just as exciting to share afterward.",
     "next": "Write the date and “camp spot” somewhere you will see it. On a day when God seems quiet, it can help to remember this one.",
     "close": "Coming back to say thank you is part of the prayer."
    },
    {
     "id": "promise",
     "kind": "mixed",
     "act": "pray",
     "label": "Whisper, “Thank you, God. I promise I’ll be perfect at camp to deserve this”",
     "impact": "You remembered to say thanks, and that is the heart of it. But the promise turns a gift into a deal, as if you now owe God a perfect week. You will make mistakes at camp like everyone does, and the spot was still given in love.",
     "next": "Drop the bargain and keep the thanks: “Thank you for this. Help me enjoy it and be kind while I’m there.”",
     "close": "A gift is something you receive, not something you pay back."
    }
   ],
   "levels": {
    "upper": {
     "text": "For three weeks you prayed every night for a spot at summer camp. The list was full. Today Mom holds up a letter. Someone dropped out, and you are in. Your heart pounds, and you want to call your friend Jalen right now.",
     "ask": "The good news is one minute old. What do you do?",
     "talk": "When did something you prayed for happen? What did you do next?",
     "choices": {
      "text": {
       "label": "Run to call Jalen and say, “I’m in! I knew it would work out”",
       "impact": "Good news is fun to share, and Jalen will be glad. But if the thanks never comes, the praying gets forgotten. It starts to feel like it just worked out.",
       "next": "It is not too late. Stop for one minute and tell God, “Thank you. I asked, and you heard me.” Then call Jalen.",
       "close": "It is easy to ask and easy to forget to say thanks."
      },
      "thank": {
       "label": "Stop and thank God out loud with Mom, then go tell Jalen",
       "impact": "Saying thanks connects the answer to your asking. Jesus once healed ten men, and only one came back to thank him. You get to be like that one.",
       "next": "Write the date and “camp” where you will see it. It can help on a day when God seems quiet.",
       "close": "Coming back to say thanks is part of praying."
      },
      "promise": {
       "label": "Whisper, “Thank you, God. I promise I’ll be perfect at camp”",
       "impact": "You remembered to say thanks, and that is the big thing. But the promise turns a gift into a deal. God gave this in love, and you do not have to earn it.",
       "next": "Keep the thanks and drop the deal: “Thank you, God. Help me have fun and be kind at camp.”",
       "close": "A gift is something you get, not something you pay back."
      }
     }
    },
    "early": {
     "text": "You asked God every night for a spot at camp. Today Mom holds up a letter. You got in! You want to run and tell your friend Jalen.",
     "ask": "You feel so happy. What do you do?",
     "talk": "What have you asked God for? Did you say thank you after?",
     "choices": {
      "text": {
       "label": "Run to tell Jalen right away",
       "impact": "Good news is fun to tell. But you asked God for this. You forgot to say thank you.",
       "next": "Stop and say, “Thank you, God.” Then go tell Jalen.",
       "close": "Come back and say thank you."
      },
      "thank": {
       "label": "Say, “Thank you, God!” with Mom first",
       "impact": "You asked God for this. Now you come back to say thanks. Mom is happy with you.",
       "next": "Draw a picture of camp. It helps you remember to thank God.",
       "close": "Saying thanks is part of praying."
      },
      "promise": {
       "label": "Say, “Thanks, God. I will be so good now”",
       "impact": "You said thank you. That is good. But a gift is not a trade. God gives it with love.",
       "next": "Just say, “Thank you, God. Help me have fun and be kind.”",
       "close": "You do not have to pay God back."
      }
     }
    },
    "high": {
     "text": "For a month you prayed about the counselor job at the lake camp, the one forty people applied for. Today Mom meets you in the hallway with an envelope, and it’s a yes. Your pulse jumps. Your thumbs are already opening the group chat, and the message half writes itself: “Got it. Knew I would.”",
     "ask": "The news is one minute old. What do you do?",
     "talk": "When has something you prayed about come through? How quickly did it start to feel like your own doing, or just luck?",
     "choices": {
      "text": {
       "label": "Post it in the group chat first: “Got the camp job. Knew I would”",
       "impact": "Wanting to share a win immediately is natural, and your friends will be happy for you. But when the celebrating starts and the thanks never comes, a month of praying quietly shrinks into “it just worked out.” The asking was specific. The gratitude deserves to be, too.",
       "next": "It isn’t too late. Set the phone down for one minute and tell God, “Thank you. I asked for this, and I’m not going to pretend I didn’t.” Then post.",
       "close": "It is easy to ask and easy to forget to come back."
      },
      "thank": {
       "label": "Stop in the hallway and thank God out loud with Mom before you tell anyone else",
       "impact": "Pausing to give thanks ties the answer back to the asking. In Luke’s Gospel, Jesus heals ten men and only one returns to thank him. Being that one costs you thirty seconds, and the news is just as good to share afterward, with Mom already celebrating beside you.",
       "next": "Write the date and “camp job” somewhere you will find it later. On a day when God seems silent, a record of this one can steady you.",
       "close": "Coming back to say thank you finishes the prayer."
      },
      "promise": {
       "label": "Pray, “Thank you. I promise I’ll be the perfect counselor to deserve this”",
       "impact": "You remembered to give thanks, and that is the heart of it. But the promise turns a gift into a contract, as though you now owe God a flawless summer. You will get things wrong with those campers, as every counselor does, and the job was still given in love.",
       "next": "Keep the thanks and drop the bargain: “Thank you for this. Help me do it well and be kind to the kids I’m given.”",
       "close": "A gift is something you receive, not a debt you work off."
      }
     }
    },
    "adult": {
     "title": "The offer letter",
     "place": "Mom’s front hallway · late afternoon",
     "text": "Since the layoff you have been staying at Mom’s and praying every night about one particular job. Today she meets you in the hallway holding an envelope with the company’s name on it. Inside is the offer. Your heart pounds, and your thumb is already on your phone to tell your friend Jalen, “Finally. I knew they’d come around.”",
     "ask": "The news is one minute old. What do you do?",
     "talk": "When has something you prayed for come through? How long did the gratitude last before it felt like your own doing?",
     "choices": {
      "text": {
       "label": "Text Jalen first: “Got the offer. I knew they’d come around”",
       "impact": "After months of waiting, wanting to tell someone immediately is natural, and Jalen will be glad. But when the celebrating starts and the thanks never comes, a season of prayer quietly becomes “it finally worked out.” The asking was nightly. The gratitude can at least be once.",
       "next": "It is not too late. Put the phone down for a minute and pray, “Thank you. I asked for this for months, and I see it.” Then text Jalen.",
       "close": "It is easy to ask and easy to forget to come back."
      },
      "thank": {
       "label": "Stop in the hallway and thank God out loud with Mom before you tell anyone else",
       "impact": "Pausing to give thanks ties the answer back to the asking, and Mom has been praying, too. In Luke’s Gospel ten men are healed and one returns to say thank you. Being that one takes a minute, and it marks this as a gift before it becomes simply your salary.",
       "next": "Write down the date and what was given. In a later season when God seems silent, you will be glad to have a record of this one.",
       "close": "Coming back to say thank you finishes the prayer."
      },
      "promise": {
       "label": "Pray, “Thank you. I promise I’ll never doubt you or complain again”",
       "impact": "You remembered to give thanks, and that is the heart of it. But the vow turns a gift into a bargain, as though the job must now be paid off with flawless faith. You will doubt and complain again, because you are human, and this was still given in love.",
       "next": "Keep the thanks and release the bargain: “Thank you for this. Help me work well and stay grateful when it gets ordinary.”",
       "close": "A gift is something you receive, not a debt you work off."
      }
     }
    }
   }
  },
  {
   "id": "thanks-onegood",
   "title": "One good thing",
   "place": "Dad’s car · after a rotten day",
   "verse": {
    "ref": "1 Thessalonians 5:16–18",
    "usfm": "1TH.5.16-18"
   },
   "text": "You missed the bus, forgot your lunch and got back a quiz you’re not proud of. Now you’re slumped in Dad’s car in wet socks. He asks what he always asks: “What’s one thing you can thank God for today?” Your jaw tightens.",
   "ask": "Dad is waiting for an answer. What do you do?",
   "alt": "In the car at dusk, your dad turns to you with a caring look and one hand out while you sit with your arms crossed.",
   "talk": "What is it like to be asked to be thankful on a bad day? What small good thing has shown up on a hard day of yours?",
   "adult": "dad",
   "scene": {
    "bg": "dusk",
    "me": [
     "down",
     "crossed"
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
     "id": "both",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “Honestly, today was awful.” Then find one small true thing, like the ride home",
     "impact": "Telling the truth first makes the thanks real, not forced. Giving thanks on a hard day doesn’t mean calling the day good. It means noticing that one good thing, like a dry car and a dad who came, was there too.",
     "next": "Tell Dad the worst part and let him listen. Tonight, tell God about both: the part that hurt and the one thing you were glad for.",
     "close": "A day can be hard and still hold something to be thankful for."
    },
    {
     "id": "nothing",
     "kind": "risky",
     "act": "ignore",
     "label": "Snap, “Nothing. There’s nothing,” and turn up your music",
     "impact": "After a day like this, the question can feel like one more thing going wrong. But shutting the door on it leaves you alone with the worst version of the day. Dad still doesn’t know what happened, so he can’t help carry any of it.",
     "next": "When you’re ready, try, “Sorry, Dad. Today was really bad. Can I tell you about it first?” The thanks can come after.",
     "close": "You don’t have to feel thankful to be honest about your day."
    },
    {
     "id": "usual",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Say what you always say, “Food, family, our house,” so the question goes away",
     "impact": "You answered kindly on a day when that was hard, and those are real gifts. But the usual list hides the fact that you’re hurting. Dad hears “fine,” and you miss the chance to be thankful and sad at the same time, which God can handle.",
     "next": "Add the true part: “That’s my usual answer. Really, today was rough.” Then look for one good thing that belongs to this day only.",
     "close": "God wants your real day, not your best-sounding answer."
    }
   ],
   "levels": {
    "upper": {
     "text": "You missed the bus, forgot your lunch and did badly on a quiz. Now you sit in Dad’s car in wet socks. He asks what he always asks: “What is one thing you can thank God for today?” Your jaw gets tight.",
     "ask": "Dad is waiting for an answer. What do you do?",
     "talk": "What is it like to be asked to be thankful on a bad day? What good thing has shown up on a hard day?",
     "choices": {
      "both": {
       "label": "Say, “Today was awful.” Then find one small true thing, like the ride home",
       "impact": "Telling the truth first makes the thanks real. Giving thanks on a hard day does not mean the day was good. It means one good thing was there too.",
       "next": "Tell Dad the worst part and let him listen. Tonight, tell God the part that hurt and the part you were glad for.",
       "close": "A day can be hard and still have something good in it."
      },
      "nothing": {
       "label": "Snap, “Nothing. There’s nothing,” and turn up your music",
       "impact": "After a day like this, the question feels like one more bad thing. But now you are alone with your bad day. Dad does not know what happened, so he cannot help.",
       "next": "When you are ready, say, “Sorry, Dad. Today was really bad. Can I tell you about it first?”",
       "close": "You do not have to feel thankful to be honest."
      },
      "usual": {
       "label": "Say what you always say, “Food, family, our house,” to end the question",
       "impact": "You answered kindly on a hard day, and those are real gifts. But the usual list hides that you are hurting. Dad thinks you are fine.",
       "next": "Add the true part: “Really, today was rough.” Then look for one good thing from just today.",
       "close": "God wants your real day, not a nice-sounding answer."
      }
     }
    },
    "early": {
     "text": "You had a bad day. You missed the bus. Your socks are wet. Now you are in Dad’s car. Dad asks, “What can you thank God for today?”",
     "ask": "Dad is waiting. What do you do?",
     "talk": "What helps on a bad day? What good thing did you see today?",
     "choices": {
      "both": {
       "label": "Say, “Today was bad. But thanks for the ride”",
       "impact": "You tell the truth about your day. Then you find one good thing. Dad came to get you.",
       "next": "Tell Dad the worst part. Tell God about it tonight too.",
       "close": "A bad day can have one good thing."
      },
      "nothing": {
       "label": "Say, “Nothing!” and look away",
       "impact": "You feel mad and sad. That is okay. But now Dad does not know why.",
       "next": "Say, “Dad, I had a bad day. Can I tell you?”",
       "close": "You can tell Dad about bad days."
      },
      "usual": {
       "label": "Say, “Food and my family,” like always",
       "impact": "Those are good gifts. But Dad thinks you are okay. You are still sad inside.",
       "next": "Tell Dad, “I had a bad day.” Then find one good thing.",
       "close": "God wants to hear your real day."
      }
     }
    },
    "high": {
     "text": "You bombed a chemistry test, got left out of the starting lineup, and then your car wouldn’t start in the school lot. Now you’re slumped in Dad’s passenger seat. He asks what he’s asked since you were little: “What’s one thing you can thank God for today?” Your jaw tightens.",
     "ask": "Dad is waiting for an answer. What do you do?",
     "talk": "What is it like to be asked for gratitude on a day that went badly? What small good has turned up on a hard day of yours?",
     "choices": {
      "both": {
       "label": "Say, “Honestly, today was awful.” Then find one small true thing, like the ride",
       "impact": "Telling the truth first is what keeps the thanks from being fake. Giving thanks on a hard day doesn’t mean calling the day good or pretending the test went fine. It means noticing that one good thing, like a dad who dropped everything to come, was there as well.",
       "next": "Tell Dad the worst part and let him just listen. Tonight, bring God both halves: what stung, and the one thing you were glad for.",
       "close": "A day can be hard and still hold something worth thanks."
      },
      "nothing": {
       "label": "Snap, “Nothing. Literally nothing,” and put your earbuds in",
       "impact": "After a day like this, the question can feel like one more demand, and wanting to be left alone is fair. But shutting it down leaves you alone with the worst version of the day. Dad still has no idea what happened, so he can’t carry any of it with you.",
       "next": "When you’re ready, try, “Sorry. Today was genuinely bad. Can I tell you about it before I answer that?” The thanks can come second.",
       "close": "You don’t have to feel thankful to be honest about your day."
      },
      "usual": {
       "label": "Give the standard answer, “Family, food, a roof,” so the question goes away",
       "impact": "You answered kindly on a day when that took effort, and those really are gifts. But the stock list hides the fact that you’re hurting. Dad hears “fine,” and you miss the chance to be grateful and gutted at the same time, which God can handle.",
       "next": "Add the true part: “That’s my autopilot answer. Really, today was rough.” Then look for one good thing that belongs to this day only.",
       "close": "God wants your actual day, not your best-sounding answer."
      }
     }
    },
    "adult": {
     "text": "The presentation fell flat, your manager handed your project to someone else, and then your car wouldn’t start in the parking garage. Dad came to pick you up. As he pulls out, he asks what he has asked since you were six: “What’s one thing you can thank God for today?” Your jaw tightens.",
     "ask": "Dad is waiting for an answer. What do you do?",
     "talk": "What is it like to be asked for gratitude on a day that went badly? What small good has turned up in a hard day of yours?",
     "choices": {
      "both": {
       "label": "Say, “Honestly, today was awful.” Then find one small true thing, like Dad coming",
       "impact": "Telling the truth first keeps the thanks from being a performance. Giving thanks in a hard day is not the same as calling the day good, or pretending the meeting didn’t sting. It is noticing that something good, like a father who still comes when you call, was there as well.",
       "next": "Tell Dad the worst of it and let him simply listen. Tonight, bring God both halves: what hurt, and the one thing you were glad for.",
       "close": "A day can be hard and still hold something worth thanks."
      },
      "nothing": {
       "label": "Say, “Not today, Dad. There’s nothing,” and stare out the window",
       "impact": "After a day like this, the question can feel like one more demand, and wanting quiet is fair. But shutting it down leaves you alone with the worst version of the day. Dad came to help, and he can’t carry what he hasn’t been told.",
       "next": "When you’re ready, try, “Sorry, Dad. Today was genuinely bad. Can I tell you about it first?” The thanks can come second.",
       "close": "You don’t have to feel thankful to be honest about your day."
      },
      "usual": {
       "label": "Give the old answer, “Family, health, a roof,” so the question goes away",
       "impact": "You answered graciously when that took effort, and those truly are gifts. But the stock list hides the fact that you’re hurting. Dad hears “fine,” and you miss the chance to be grateful and discouraged at once, which is a prayer the Psalms are full of.",
       "next": "Add the true part: “That’s my automatic answer. Really, today was rough.” Then look for one good thing that belongs to this day only.",
       "close": "God wants your actual day, not your best-sounding answer."
      }
     }
    }
   }
  },
  {
   "id": "thanks-cleats",
   "title": "Mateo’s old cleats",
   "place": "Soccer field · first practice",
   "verse": {
    "ref": "1 Timothy 6:6–8",
    "usfm": "1TI.6.6-8"
   },
   "text": "You hoped for new cleats this season. Instead, your older cousin Mateo meets you at the field with his pair from last year, scrubbed clean. Beside you, Kwame laces up bright new ones. Your ears go warm. “They’ll fit,” Mateo says. “Try them.”",
   "ask": "Mateo is holding them out. What do you do?",
   "alt": "On a sports field, your cousin smiles and holds something out to you while a teammate looks on, curious.",
   "talk": "When have you gotten something used when you wanted something new? What made it easier or harder to be thankful?",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k9",
      "smile",
      "offer"
     ],
     [
      "k5",
      "curious",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "flat",
     "kind": "mixed",
     "act": "hide",
     "label": "Mumble “thanks,” put them on, and spend practice hoping nobody looks at your feet",
     "impact": "You took the gift and didn’t hurt Mateo, which matters. But a thanks you don’t mean and a practice spent hiding your feet keep you tense the whole time. The cleats work fine. It is the comparing that is wearing you out.",
     "next": "Tell Mateo one true thing, like “These fit better than my old ones.” Then notice how they play, not how they look.",
     "close": "Shoes you are ashamed of feel heavier than they are."
    },
    {
     "id": "no",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “I’m good,” and squeeze into your tight old pair so you can keep asking for new ones",
     "impact": "Wanting something new of your own is not wrong, and Kwame’s pair makes it sting more. But turning these down tells Mateo his gift wasn’t good enough, and your feet pay for it all practice. The wanting does not go away, either.",
     "next": "Find Mateo after practice: “Sorry about before. I wanted new ones and took it out on you. Can I still try them?”",
     "close": "Saying no to a good gift rarely gets you a better one."
    },
    {
     "id": "try",
     "kind": "strong",
     "act": "kind",
     "label": "Try them on and tell Mateo, “They fit. Thanks for cleaning them up for me”",
     "impact": "You can wish for new ones and still be glad for these. Thanking Mateo for what he actually did, the scrubbing and the remembering, makes the thanks true. Once practice starts, cleats that fit matter far more than cleats that shine.",
     "next": "If the wish for new ones keeps nagging, tell God plainly. Then name two things you have this season: cleats that fit and a cousin who thought of you.",
     "close": "Enough is easier to see when you stop holding it up against someone else’s."
    }
   ],
   "levels": {
    "upper": {
     "text": "You hoped for new cleats this year. But your older cousin Mateo meets you at the field with his old pair, scrubbed clean. Next to you, Kwame ties on bright new ones. Your ears feel warm. “They’ll fit,” Mateo says. “Try them.”",
     "ask": "Mateo is holding them out. What do you do?",
     "talk": "When did you get something used when you wanted something new? What helped you be thankful?",
     "choices": {
      "flat": {
       "label": "Mumble “thanks,” put them on, and hope nobody looks at your feet",
       "impact": "You took the gift and did not hurt Mateo. That matters. But hiding your feet keeps you tense all practice. The cleats work fine.",
       "next": "Tell Mateo one true thing, like “These fit better than my old ones.” Then see how they play.",
       "close": "Shoes you hide feel heavier than they are."
      },
      "no": {
       "label": "Say, “I’m good,” and squeeze into your tight old pair",
       "impact": "Wanting new ones is not wrong. But saying no tells Mateo his gift was not good enough. Your feet also hurt all practice, and you still want new ones.",
       "next": "Find Mateo after practice. Say, “Sorry about before. I wanted new ones. Can I still try them?”",
       "close": "Saying no to a good gift does not get you a better one."
      },
      "try": {
       "label": "Try them on and tell Mateo, “They fit. Thanks for cleaning them for me”",
       "impact": "You can wish for new ones and still be glad for these. Mateo cleaned them and thought of you. Once you start playing, a good fit matters more than a shine.",
       "next": "If you still wish for new ones, tell God. Then name two things you have: cleats that fit and a kind cousin.",
       "close": "You have what you need to play."
      }
     }
    },
    "early": {
     "text": "Your big cousin Mateo gives you his old soccer shoes. They are clean. But you wanted new ones. Kwame has new orange shoes. Your face feels hot.",
     "ask": "Mateo holds out the shoes. What do you do?",
     "talk": "Do you have something that was used first? What do you like about it?",
     "choices": {
      "flat": {
       "label": "Say “thanks” and hide your feet",
       "impact": "You took the shoes. That is kind to Mateo. But hiding is no fun at soccer.",
       "next": "Tell Mateo one true thing: “They fit me!”",
       "close": "Old shoes can still run fast."
      },
      "no": {
       "label": "Say, “No thanks,” and wear your tight shoes",
       "impact": "You wanted new shoes. That is okay. But Mateo may feel sad, and your toes hurt.",
       "next": "Say, “Sorry, Mateo. Can I try them now?”",
       "close": "A gift is good, even if it is not new."
      },
      "try": {
       "label": "Try them and say, “They fit! Thank you!”",
       "impact": "The shoes fit your feet. Mateo cleaned them just for you. Your thanks makes him glad.",
       "next": "Tell God thanks for shoes that fit and for Mateo.",
       "close": "You have what you need to play."
      }
     }
    },
    "high": {
     "place": "Soccer field · first day of tryouts",
     "text": "You were counting on new cleats for tryouts, but the budget went to club fees. Your older cousin Mateo meets you at the field with his pair from last season, scrubbed clean. Beside you, Kwame is breaking in a pair straight from the box. Your ears go warm. “They’ll fit,” Mateo says. “Try them.”",
     "ask": "Mateo is holding them out. What do you do?",
     "talk": "When have you been handed something secondhand when you wanted your own? What made gratitude easier or harder in that moment?",
     "choices": {
      "flat": {
       "label": "Mumble “thanks,” lace them up, and spend tryouts hoping nobody looks at your feet",
       "impact": "You accepted the gift and didn’t hurt Mateo, which matters. But a thanks you don’t mean, followed by two hours of hiding your feet, splits your attention on a day you need all of it. The cleats work fine. It’s the comparing that is wearing you out.",
       "next": "Tell Mateo one true thing, such as “These fit better than my old ones.” Then judge them by how they play, not by how they look next to Kwame’s.",
       "close": "Gear you’re ashamed of feels heavier than it is."
      },
      "no": {
       "label": "Say, “I’m good,” and squeeze into your too-small pair so you can keep pushing for new ones",
       "impact": "Wanting something new and your own isn’t wrong, and Kwame’s pair makes it sting more. But turning these down tells Mateo his effort wasn’t good enough, and your feet pay for it through every drill. The wanting doesn’t go anywhere, either.",
       "next": "Find Mateo afterward: “Sorry about earlier. I wanted new ones and took it out on you. Can I still try them?”",
       "close": "Turning down a good gift rarely produces a better one."
      },
      "try": {
       "label": "Try them on and tell Mateo, “They fit. Thanks for cleaning them up for me”",
       "impact": "You can wish for new ones and still be glad for these. Thanking Mateo for what he actually did, the scrubbing and the remembering, keeps the thanks honest. And once the whistle blows, cleats that fit matter far more than cleats that shine.",
       "next": "If the wish keeps nagging, tell God plainly. Then name what you do have going into this season: cleats that fit, and a cousin who thought of you.",
       "close": "Enough is easier to see when you stop holding it up against someone else’s."
      }
     }
    },
    "adult": {
     "place": "Rec league field · first game",
     "text": "You joined the church rec league to get moving again, and this month’s budget has no room for gear. Your cousin Mateo meets you at the field with his cleats from two seasons ago, scrubbed clean. Beside you, Kwame is lacing up a pair that still smells like the box. Your ears go warm. “They’ll fit,” Mateo says. “Try them.”",
     "ask": "Mateo is holding them out. What do you do?",
     "talk": "When have you been offered something secondhand when you wanted to provide your own? What made it hard or easy to receive?",
     "choices": {
      "flat": {
       "label": "Mumble “thanks,” lace them up, and spend the game hoping nobody notices your feet",
       "impact": "You accepted the gift and didn’t hurt Mateo, which matters. But a thanks you don’t mean, followed by an hour of managing how you look, takes the fun out of the very thing you came for. The cleats work fine. It is the comparing that is wearing you out.",
       "next": "Tell Mateo one true thing, such as “These fit better than I expected.” Then let yourself enjoy the game you signed up to play.",
       "close": "Things we’re ashamed of feel heavier than they are."
      },
      "no": {
       "label": "Say, “I’m fine in sneakers,” and slide around the wet grass rather than wear used ones",
       "impact": "Wanting to provide for yourself is not wrong, and standing next to new gear makes secondhand sting. But declining tells Mateo his thoughtfulness wasn’t good enough, and pride is a poor trade for traction. The embarrassment doesn’t go anywhere, either.",
       "next": "Find Mateo at halftime: “Sorry about before. My pride got in the way. Can I still take you up on those?”",
       "close": "Pride turns down gifts that contentment would enjoy."
      },
      "try": {
       "label": "Try them on and tell Mateo, “They fit. Thanks for cleaning them up for me”",
       "impact": "You can wish the budget were different and still be glad for these. Thanking Mateo for what he actually did, the scrubbing and the remembering, keeps the thanks honest. Receiving well is its own kind of generosity, because it lets someone’s care for you land.",
       "next": "If the sting about money lingers, tell God plainly. Then name what you do have this season: shoes that fit, a team, and a cousin who thought of you.",
       "close": "Enough is easier to see when you stop holding it up against someone else’s."
      }
     }
    }
   }
  },
  {
   "id": "thanks-doorbell",
   "title": "Kaito comes over",
   "place": "Your front door · Saturday afternoon",
   "verse": {
    "ref": "Hebrews 13:5",
    "usfm": "HEB.13.5"
   },
   "text": "Last weekend you slept over at Kaito’s house, with its game room and big yard. Today he visits your apartment for the first time. You share a room with your sister, and a blanket hides the worn spot on the couch. The buzzer sounds, and your stomach drops.",
   "ask": "Kaito is at the door. What do you do?",
   "alt": "Outside a front door, a friend smiles and waves hello while you stand hugging your arms, uneasy.",
   "talk": "When has what you have felt like not enough next to someone else’s? What do you love about your home?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "hug"
    ],
    "them": [
     [
      "k2",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "outside",
     "kind": "risky",
     "act": "lie",
     "label": "Meet him downstairs and say, “My place is boring. Let’s go to the park instead”",
     "impact": "Wanting to skip the awkward part makes sense. But steering Kaito away means you will have to keep steering, every time. He came to see where you live, and the dodge can feel to him like you don’t want him there.",
     "next": "You can still turn it around: “Actually, come up. It’s small, but I want to show you something.” Then show him one thing you like.",
     "close": "Hiding your home is harder work than sharing it."
    },
    {
     "id": "welcome",
     "kind": "strong",
     "act": "kind",
     "label": "Open the door, say, “Come in, I’ll show you around,” and start with your favorite thing",
     "impact": "Kaito came to see you, not to measure your apartment. When you lead with something you like, such as the window seat or your mom’s snacks, he gets to enjoy it with you. Being glad for your own home helps a guest feel at home in it.",
     "next": "Before the next visit, name three things about your home you would miss if they were gone. Thank God for each one by name.",
     "close": "A home doesn’t have to be big to be a good place to be invited."
    },
    {
     "id": "sorry",
     "kind": "mixed",
     "act": "honest",
     "label": "Let him in but keep apologizing: “Sorry it’s so small. Sorry about the couch”",
     "impact": "You let him in, and that took some courage. But each apology points at something Kaito probably wasn’t noticing, and it puts him to work reassuring you. You both end up thinking about the couch when you could be having fun.",
     "next": "Swap one “sorry” for one “look at this”: your sister’s funny drawings, the view, the game you love. Let him like what you like.",
     "close": "You don’t owe anyone an apology for having enough."
    }
   ],
   "levels": {
    "upper": {
     "text": "Last weekend you slept over at Kaito’s big house. It has a game room and a huge yard. Today he is coming to your apartment. You share a room with your sister, and the couch is old. The buzzer sounds, and your stomach drops.",
     "ask": "Kaito is at the door. What do you do?",
     "talk": "When has what you have felt too small next to someone else’s? What do you love about your home?",
     "choices": {
      "outside": {
       "label": "Meet him downstairs and say, “My place is boring. Let’s go to the park”",
       "impact": "Wanting to skip the awkward part makes sense. But then you have to keep him away every time. Kaito came to see your home, and he may think you do not want him there.",
       "next": "You can still fix it: “Come up. It’s small, but I want to show you something.” Then show him one thing you like.",
       "close": "Hiding your home is harder than sharing it."
      },
      "welcome": {
       "label": "Open the door, say, “Come in,” and show him your favorite thing first",
       "impact": "Kaito came to see you, not to measure your apartment. When you show him something you like, he gets to like it too. Being glad for your home helps a guest feel welcome.",
       "next": "Before his next visit, name three things about your home you would miss. Thank God for each one.",
       "close": "A home does not have to be big to be a good place."
      },
      "sorry": {
       "label": "Let him in but keep saying, “Sorry it’s so small. Sorry about the couch”",
       "impact": "You let him in, and that took courage. But each “sorry” points at something Kaito did not even notice. Now he has to keep telling you it is fine.",
       "next": "Trade one “sorry” for one “look at this.” Show him the view, or the game you love.",
       "close": "You do not have to say sorry for having enough."
      }
     }
    },
    "early": {
     "text": "Kaito has a big house and a big yard. Today he comes to your home to play. It is small, and you share a room. The doorbell rings. Your tummy flips.",
     "ask": "Kaito is at the door. What do you do?",
     "talk": "What do you like best about your home? Who would you show it to?",
     "choices": {
      "outside": {
       "label": "Say, “My home is boring. Let’s go out”",
       "impact": "You feel shy about your home. But Kaito came to see it. Now he may feel left out.",
       "next": "Say, “Come in! I want to show you something.”",
       "close": "Your home is a good place."
      },
      "welcome": {
       "label": "Say, “Come in!” and show your best thing",
       "impact": "Kaito came to play with you. You show him what you like. He has fun at your home.",
       "next": "Tell God three things you like about your home.",
       "close": "A small home can hold big fun."
      },
      "sorry": {
       "label": "Let him in, but keep saying “sorry”",
       "impact": "You let Kaito in. That is brave. But “sorry” makes you both look at the small things.",
       "next": "Skip “sorry” this time. Say, “Look at this!”",
       "close": "Your home is nothing to be sorry for."
      }
     }
    },
    "high": {
     "title": "Studying at your place",
     "place": "Your front door · Thursday evening",
     "text": "You always study at Kaito’s, with the finished basement and a fridge just for snacks. Tonight, for the first time, he’s coming to your apartment. You share a room with your sister, and the couch has a blanket over the worn spot. The buzzer sounds, and your stomach drops.",
     "ask": "Kaito is at the door. What do you do?",
     "talk": "When has what you have felt like not enough beside someone else’s? What would you miss about your home if it were gone?",
     "choices": {
      "outside": {
       "label": "Meet him downstairs and say, “It’s loud at my place. Let’s go to the library”",
       "impact": "Wanting to skip the awkward part makes sense. But steering Kaito away once means steering him away every time, and that takes more and more inventing. He came to see where you live, and the dodge can come across as you not wanting him there.",
       "next": "You can still turn it around: “Actually, come up. It’s small, but my mom made way too much food.” Then show him one thing you like about the place.",
       "close": "Hiding your home is harder work than sharing it."
      },
      "welcome": {
       "label": "Buzz him in, say, “Come on up, I’ll show you around,” and start with your favorite thing",
       "impact": "Kaito came to see you, not to appraise your apartment. When you lead with something you actually like, whether it’s the view from the fire escape or your mom’s cooking, he gets to enjoy it with you. A host who is at ease in a place puts a guest at ease in it.",
       "next": "Before the next visit, name three things about your home you would miss if they were gone. Thank God for those specifically.",
       "close": "A home doesn’t have to be big to be worth inviting someone into."
      },
      "sorry": {
       "label": "Let him in but keep apologizing: “Sorry it’s so small. Sorry about the couch”",
       "impact": "You let him in, and that took some nerve. But each apology points at something Kaito probably hadn’t noticed, and it puts him to work reassuring you. You both end up thinking about the couch when you could be getting through chemistry and laughing.",
       "next": "Trade one “sorry” for one “check this out”: your sister’s ridiculous drawings, the view, your mom’s snacks. Let him like what you like.",
       "close": "You don’t owe anyone an apology for having enough."
      }
     }
    },
    "adult": {
     "title": "Dinner at your place",
     "place": "Your front door · Saturday evening",
     "text": "Last month Kaito hosted dinner in his new house, with the kitchen island and a guest bathroom bigger than your bedroom. Tonight it’s your turn, in the two-bedroom rental where the table has to be pulled out from the wall. The casserole is in the oven. The doorbell rings, and your stomach drops.",
     "ask": "Kaito is at the door. What do you do?",
     "talk": "When has your home, or anything you have, felt like not enough beside a friend’s? What would you miss about it if it were gone?",
     "choices": {
      "outside": {
       "label": "Meet him at the door with your coat on: “The oven’s acting up. Let’s just go out to eat”",
       "impact": "Wanting to skip the comparison makes sense. But steering Kaito away once means doing it every time, and each excuse takes more inventing. He came to share your table, and the dodge can feel to him like a closed door, while a perfectly good casserole goes uneaten.",
       "next": "You can still turn it around: “Actually, come in. It’s small, but dinner’s ready and I’m glad you’re here.” Then let the evening be what it is.",
       "close": "Hiding your home is harder work than sharing it."
      },
      "welcome": {
       "label": "Open the door, say, “Come in, dinner’s almost ready,” and let the place be what it is",
       "impact": "Kaito came for your company, not to appraise the square footage. Hospitality has never depended on the size of the room. A host who is at peace with a home, pull-out table and all, puts a guest at ease in it, and that is what people remember.",
       "next": "Before your next guests come, name three things about your home you would miss if they were gone. Thank God for those specifically.",
       "close": "A home doesn’t have to be big to be worth inviting someone into."
      },
      "sorry": {
       "label": "Welcome him in but keep apologizing: “Sorry it’s so cramped. Sorry about the table”",
       "impact": "You opened the door, and that took something. But each apology points at a thing Kaito probably hadn’t noticed, and it puts him to work reassuring you all evening. You both end up thinking about the table when you could be enjoying what is on it.",
       "next": "Trade one “sorry” for one “I love this”: the evening light, the neighbors, the recipe. Let him enjoy what you enjoy.",
       "close": "You don’t owe anyone an apology for having enough."
      }
     }
    }
   }
  },
  {
   "id": "thanks-wishlist",
   "title": "Twenty-three wishes",
   "place": "Your room · late evening",
   "verse": {
    "ref": "Luke 12:15",
    "usfm": "LUK.12.15"
   },
   "text": "Two weeks ago you finally got the headphones you saved for all summer. Tonight they’re in a drawer, and you’re scrolling past a newer pair with better reviews. Your wish list is twenty-three items long now. A restless, itchy feeling sits in your chest.",
   "ask": "It is getting late. What do you do?",
   "alt": "In a bedroom at night, you sit alone with your chin in your hand, thinking, in an awkward quiet.",
   "talk": "What have you wanted badly, gotten, and then stopped noticing? What do you already have that you would miss?",
   "scene": {
    "bg": "room",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "look",
     "kind": "strong",
     "act": "think",
     "label": "Put the phone down, get the headphones out, and thank God for three things in this room",
     "impact": "Wanting is not wrong, but scrolling feeds it until nothing you own looks good enough. Stopping to use and notice what you already have turns the feeling around. The headphones are the same ones you were thrilled about two weeks ago.",
     "next": "Give new wants a waiting rule: write it down and look again in two weeks. Many will have faded by then, and the ones that last are worth saving for.",
     "close": "What you have looks different when you stop to thank God for it."
    },
    {
     "id": "scroll",
     "kind": "risky",
     "act": "phone",
     "label": "Keep scrolling, add the newer pair to the list, and work out how to ask for it",
     "impact": "A better version is always exciting, and looking costs nothing. But every new item makes what you own feel a little smaller. The list grows faster than anyone could fill it, so the itchy feeling stays no matter what arrives.",
     "next": "Close the page for tonight. Pick up the headphones you have and listen to one whole song before bed.",
     "close": "More stuff has never been a cure for wanting more."
    },
    {
     "id": "delete",
     "kind": "mixed",
     "act": "worry",
     "label": "Delete the whole list and tell yourself you’re greedy for wanting anything",
     "impact": "Clearing the list shows you noticed something was off, and that takes honesty. But calling yourself greedy only piles shame on top of the wanting, and shame does not make anyone content. God is not angry with you for liking things.",
     "next": "Trade the scolding for a prayer: “God, I keep wanting more. Help me enjoy what you’ve already given me.” Then name one thing.",
     "close": "Contentment grows from thanks, not from being hard on yourself."
    }
   ],
   "levels": {
    "upper": {
     "text": "Two weeks ago you got the headphones you saved for all summer. Tonight they are in a drawer. You are looking at a newer pair on the family tablet. Your wish list has twenty-three things on it now. You feel restless and itchy inside.",
     "ask": "It is getting late. What do you do?",
     "talk": "What did you want badly, get, and then stop noticing? What do you have that you would miss?",
     "choices": {
      "look": {
       "label": "Put the tablet down, get out the headphones, and thank God for three things",
       "impact": "Wanting is not wrong. But looking and looking makes nothing you own seem good enough. Using what you have turns the feeling around.",
       "next": "Make a waiting rule. Write a new want down and look again in two weeks. Many wants fade by then.",
       "close": "What you have looks different when you thank God for it."
      },
      "scroll": {
       "label": "Keep looking, add the newer pair to the list, and plan how to ask for it",
       "impact": "A better one is always exciting, and looking is free. But each new thing makes your own things feel smaller. The list grows, and the itchy feeling stays.",
       "next": "Close the page for tonight. Get out the headphones you have and listen to one whole song.",
       "close": "More stuff does not stop the wanting."
      },
      "delete": {
       "label": "Erase the whole list and tell yourself you are greedy",
       "impact": "Erasing the list shows you noticed something felt wrong. But calling yourself greedy only adds shame. God is not angry with you for liking things.",
       "next": "Trade the scolding for a prayer: “God, I keep wanting more. Help me enjoy what I have.”",
       "close": "Being thankful helps more than being hard on yourself."
      }
     }
    },
    "early": {
     "title": "So many toys to want",
     "place": "Your room · bedtime",
     "text": "You got a new toy last week. Now it is under your bed. You look at toys on the tablet. You want ten more. You feel grumpy inside.",
     "ask": "It is almost bedtime. What do you do?",
     "talk": "What toy did you want a lot? Do you still play with it?",
     "choices": {
      "look": {
       "label": "Put the tablet down and play with your toy",
       "impact": "You have good toys right here. You play, and you feel glad again. The wanting gets small.",
       "next": "Tell God thanks for three things in your room.",
       "close": "You already have good things."
      },
      "scroll": {
       "label": "Keep looking and ask for more toys",
       "impact": "New toys look fun. But looking makes you want more and more. Your own toys start to seem boring.",
       "next": "Turn the tablet off. Go play with one toy you have.",
       "close": "More toys do not stop the wanting."
      },
      "delete": {
       "label": "Turn it off and tell yourself wanting is bad",
       "impact": "You saw that something felt wrong. That is smart. But liking toys is okay. God is not mad at you.",
       "next": "Pray, “God, help me like what I have.” Then go play.",
       "close": "Saying thanks helps more than feeling bad."
      }
     }
    },
    "high": {
     "text": "Your first three paychecks went to the sneakers you wanted all year. Two weeks later they’re in the closet, and you’re up late with a jacket in your cart that costs more than you have. Your saved list is twenty-three items long. A restless, itchy feeling sits in your chest.",
     "ask": "It is past midnight. What do you do?",
     "talk": "What have you wanted badly, gotten, and then stopped noticing? What do you already own that you would genuinely miss?",
     "choices": {
      "look": {
       "label": "Close the app, set the sneakers by the door, and thank God for three things in this room",
       "impact": "Wanting isn’t wrong, but scrolling feeds it until nothing you own looks good enough. Stopping to use and notice what you already have reverses the feeling. Those sneakers are the same ones you worked three paychecks for and couldn’t stop looking at two weeks ago.",
       "next": "Give new wants a waiting rule: save it, then look again in two weeks. Most will have faded, and the ones that last are worth working toward.",
       "close": "What you have looks different once you’ve thanked God for it."
      },
      "scroll": {
       "label": "Keep scrolling, add the jacket to the list, and work out how to cover the cost",
       "impact": "A better version is always exciting, and looking is free. But every new item makes what you own feel a little smaller. The list grows faster than any paycheck could clear it, so the restless feeling stays no matter what shows up at the door.",
       "next": "Close the app for tonight. Tomorrow, wear the sneakers you already bought and remember how you felt about them two weeks ago.",
       "close": "More has never been a cure for wanting more."
      },
      "delete": {
       "label": "Delete the whole list and tell yourself you’re shallow for wanting any of it",
       "impact": "Clearing the list shows you noticed something was off, and that takes honesty. But calling yourself shallow only stacks shame on top of the wanting, and shame has never made anyone content. God isn’t angry with you for liking good things.",
       "next": "Trade the lecture for a prayer: “God, I keep wanting more. Help me enjoy what you’ve already given me.” Then name one thing you’re glad to own.",
       "close": "Contentment grows out of thanks, not out of being hard on yourself."
      }
     }
    },
    "adult": {
     "title": "The saved list",
     "place": "Your bedroom · after midnight",
     "text": "Three months ago you finally bought the car you had researched for a year. Tonight you’re up late on your phone, reading reviews of the next trim level and scrolling homes in a neighborhood you can’t afford. Your saved list keeps growing. A restless, itchy feeling sits in your chest.",
     "ask": "It is past midnight. What do you do?",
     "talk": "What have you wanted badly, received, and then stopped noticing? What does “enough” look like in this season of your life?",
     "choices": {
      "look": {
       "label": "Put the phone down, walk through the house, and thank God for three things by name",
       "impact": "Wanting is not wrong, but scrolling feeds it until nothing you own looks adequate. Stopping to notice what is already yours reverses the feeling. The car in the driveway is the same one you were delighted to drive home three months ago.",
       "next": "Give new wants a waiting rule: write it down and revisit it in thirty days. Most will have faded, and the ones that last can go in the budget.",
       "close": "What you have looks different once you’ve thanked God for it."
      },
      "scroll": {
       "label": "Keep scrolling, save two more listings, and start running the numbers on a loan",
       "impact": "Looking costs nothing, and imagining an upgrade is pleasant. But every new listing makes what you own feel a little smaller. The list grows faster than any income could clear it, so the restlessness remains no matter what you sign for.",
       "next": "Close the tabs for tonight. Tomorrow, drive the car you have and remember what it felt like the first week.",
       "close": "More has never been a cure for wanting more."
      },
      "delete": {
       "label": "Clear every saved item and tell yourself you’re shallow and ungrateful",
       "impact": "Clearing the list shows you noticed something was off, and that takes honesty. But contempt for yourself only stacks shame on top of the wanting, and shame has never produced contentment. God is not angry with you for enjoying good things.",
       "next": "Trade the lecture for a prayer: “God, I keep wanting more. Teach me to enjoy what you’ve already given.” Then name one thing you’re glad to have.",
       "close": "Contentment grows out of thanks, not out of being hard on yourself."
      }
     }
    }
   }
  },
  {
   "id": "thanks-card",
   "title": "Nothing to write",
   "place": "Youth room at church · Wednesday night",
   "verse": {
    "ref": "James 1:17",
    "usfm": "JAS.1.17"
   },
   "text": "Mr. Novak hands out index cards. “Write one thing from this week you want to thank God for. We’ll read a few.” Beside you, Leilani is already writing about her new puppy. Your week was school, chores and rain. Your card is blank, and your neck prickles.",
   "ask": "The cards get collected in two minutes. What do you do?",
   "alt": "In a church room, a leader smiles and holds out a card while a girl nearby writes happily and you hold a blank one.",
   "talk": "What ordinary things in your week are easy to overlook? If you thanked God for something small today, what would it be?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "confused",
     "hold",
     "paper"
    ],
    "them": [
     [
      "leader",
      "smile",
      "offer",
      "paper"
     ],
     [
      "k10",
      "happy",
      "write"
     ]
    ]
   },
   "choices": [
    {
     "id": "invent",
     "kind": "risky",
     "act": "lie",
     "label": "Make up something impressive, like “My uncle surprised us with concert tickets”",
     "impact": "Nobody wants to be the one with the boring card, so this is tempting. But a made-up blessing teaches you that only big, shiny things count. If Mr. Novak reads it aloud, you will also have to keep the story going.",
     "next": "Cross it out and write one small true thing. If it was already read, tell Mr. Novak afterward, “I made mine up. Here’s a real one.”",
     "close": "Thanks only works when it’s true."
    },
    {
     "id": "small",
     "kind": "strong",
     "act": "write",
     "label": "Think back over the week and write one small true thing, like “hot soup after a rainy walk home”",
     "impact": "An ordinary week is full of gifts that are easy to miss because they show up every day. Looking for one trains your eyes to see more of them. A small true card also lets other kids with plain weeks feel free to share theirs.",
     "next": "Try it for a week: each night, write down one ordinary thing you’re thankful for. Bring the list next Wednesday.",
     "close": "Most of God’s gifts arrive on ordinary days."
    },
    {
     "id": "blank",
     "kind": "mixed",
     "act": "silent",
     "label": "Turn the card in blank and say, “Nothing really happened this week”",
     "impact": "That is honest, and it beats making something up. But “nothing happened” skips over a week of meals, a bed and people who know your name. Thanks isn’t only for big events, and a blank card means you stopped looking a little too soon.",
     "next": "Ask Mr. Novak, “Does small stuff count?” Then take thirty seconds to walk back through one day, morning to night.",
     "close": "A plain week is not an empty one."
    }
   ],
   "levels": {
    "upper": {
     "place": "Kids’ room at church · Wednesday night",
     "text": "Mr. Novak hands out cards. “Write one thing from this week you want to thank God for,” he says. Next to you, Leilani is writing about her new puppy. Your week was just school, chores and rain. Your card is blank, and your neck prickles.",
     "ask": "He will collect the cards soon. What do you do?",
     "talk": "What plain things in your week are easy to miss? What small thing could you thank God for today?",
     "choices": {
      "invent": {
       "label": "Make up something big, like “My uncle got us concert tickets”",
       "impact": "Nobody wants the boring card, so this is tempting. But a made-up gift teaches you that only big things count. If Mr. Novak reads it out loud, you have to keep the story going.",
       "next": "Cross it out and write one small true thing. If he already read it, tell him, “I made mine up. Here is a real one.”",
       "close": "Thanks only works when it is true."
      },
      "small": {
       "label": "Think back and write one small true thing, like “hot soup after the rain”",
       "impact": "A plain week is full of gifts that are easy to miss. Looking for one helps you see more of them. Your small card also helps other kids share theirs.",
       "next": "Try it for a week. Each night, write one plain thing you are thankful for. Bring the list next time.",
       "close": "Most of God’s gifts come on plain days."
      },
      "blank": {
       "label": "Turn in a blank card and say, “Nothing really happened this week”",
       "impact": "That is honest, and it beats making something up. But “nothing” skips a week of meals, a bed and people who love you. You stopped looking a little too soon.",
       "next": "Ask Mr. Novak, “Does small stuff count?” Then think back through one day, from morning to night.",
       "close": "A plain week is not an empty week."
      }
     }
    },
    "early": {
     "title": "Nothing to draw",
     "place": "Sunday school · craft time",
     "text": "Mr. Novak gives you paper. “Draw one thing you thank God for,” he says. Leilani draws her new puppy. Nothing big happened to you this week. Your paper is empty.",
     "ask": "Craft time is almost over. What do you do?",
     "talk": "What small thing made you glad today? Can you thank God for it?",
     "choices": {
      "invent": {
       "label": "Draw a pony you do not have",
       "impact": "You want a big thing to show. But the pony is not real. Thanks is for real things.",
       "next": "Draw one true thing. It can be small, like your bed.",
       "close": "True thanks is the best thanks."
      },
      "small": {
       "label": "Draw one small true thing, like your warm bed",
       "impact": "Small things are gifts too. You look, and you find one. Now you can see even more.",
       "next": "Tonight, tell God one small thing you are glad for.",
       "close": "God gives good things every day."
      },
      "blank": {
       "label": "Leave it empty and say, “I have nothing”",
       "impact": "You did not make something up. That is honest. But you have many good things. Keep looking.",
       "next": "Think about your day. What did you eat? Who hugged you?",
       "close": "A plain week still has good things."
      }
     }
    },
    "high": {
     "text": "Mr. Novak passes out index cards at youth group. “One thing from this week you want to thank God for. We’ll read a few.” Beside you, Leilani is writing about her scholarship. Your week was school, a closing shift and rain. Your card is blank, and the back of your neck prickles.",
     "ask": "The cards get collected in two minutes. What do you do?",
     "talk": "Which ordinary parts of your week are easiest to overlook? Why do big blessings feel more worth sharing than small ones?",
     "choices": {
      "invent": {
       "label": "Write something that sounds bigger than it was, like a “breakthrough” in your quiet time",
       "impact": "Nobody wants the forgettable card, so the pull to inflate is real. But a dressed-up blessing trains you to believe that only impressive things count, and it turns thanksgiving into a performance. If Mr. Novak reads it aloud, you’ll have to keep performing.",
       "next": "Cross it out and write one small true thing. If it has already been read, tell Mr. Novak afterward, “I exaggerated mine. Here’s a real one.”",
       "close": "Thanks only works when it’s true."
      },
      "small": {
       "label": "Replay the week and write one small true thing, like “a hot shower after closing in the rain”",
       "impact": "An ordinary week is full of gifts that are easy to miss precisely because they show up every day. Searching for one trains your eyes to catch more. A small, true card also gives everyone else with a plain week permission to share theirs.",
       "next": "Try it for seven days: each night, write down one ordinary thing you’re thankful for. Bring the list next Wednesday.",
       "close": "Most of God’s gifts arrive on ordinary days."
      },
      "blank": {
       "label": "Hand the card in blank and say, “Nothing really happened this week”",
       "impact": "That’s honest, and it beats inventing something. But “nothing happened” skips over a week of meals, a bed, a job and people who know your name. Gratitude isn’t reserved for headlines, and a blank card means you stopped looking a little too soon.",
       "next": "Ask Mr. Novak, “Does small stuff count?” Then give yourself thirty seconds to walk back through one day, morning to night.",
       "close": "A plain week is not an empty one."
      }
     }
    },
    "adult": {
     "place": "Small group at church · Wednesday night",
     "text": "At small group, Mr. Novak passes out index cards. “One thing from this week you want to thank God for. We’ll read a few.” Beside you, Leilani is writing about her new grandbaby. Your week was work, laundry and a leaking gutter. Your card is blank, and the back of your neck prickles.",
     "ask": "The cards get collected in two minutes. What do you do?",
     "talk": "Which ordinary provisions in your week are easiest to overlook? Why do big blessings feel more worth sharing than small ones?",
     "choices": {
      "invent": {
       "label": "Write something that sounds more spiritual than it was, like a “breakthrough in prayer”",
       "impact": "Nobody wants the forgettable card, so the pull to inflate is real. But a dressed-up blessing trains you to believe that only impressive things count, and it turns thanksgiving into a performance. If Mr. Novak reads it aloud, you will have to keep performing.",
       "next": "Cross it out and write one small true thing. If it has already been read, tell Mr. Novak afterward, “I embellished mine. Here’s a real one.”",
       "close": "Thanks only works when it’s true."
      },
      "small": {
       "label": "Replay the week and write one small true thing, like “the gutter leaked, but the roof held”",
       "impact": "An ordinary week is full of gifts that are easy to miss precisely because they arrive every day. Searching for one trains your eyes to catch more. A small, true card also gives everyone else in the room with a plain week permission to share theirs.",
       "next": "Try it for seven days: each night, write down one ordinary thing you’re thankful for. Bring the list next Wednesday.",
       "close": "Most of God’s gifts arrive on ordinary days."
      },
      "blank": {
       "label": "Hand the card in blank and say, “Nothing really happened this week”",
       "impact": "That is honest, and it beats inventing something. But “nothing happened” skips over a week of meals, a paycheck, a bed and people who know your name. Gratitude isn’t reserved for headlines, and a blank card means you stopped looking a little too soon.",
       "next": "Ask Mr. Novak, “Do small things count?” Then give yourself thirty seconds to walk back through one day, morning to night.",
       "close": "A plain week is not an empty one."
      }
     }
    }
   }
  },
  {
   "id": "thanks-rain",
   "title": "Rained out",
   "place": "Living room · Saturday morning",
   "verse": {
    "ref": "Psalm 118:24",
    "usfm": "PSA.118.24"
   },
   "text": "Beach day has been circled on the calendar for a month. This morning rain is pouring down, and Mom has called it off. You’re flat on the couch with your towel still in your bag. Your little sister Amira bounces in with a board game. “Play with me?”",
   "ask": "Amira is waiting with the box. What do you do?",
   "alt": "In a living room, your little sister looks at you hopefully with one hand out while you sit with your arms crossed.",
   "talk": "What do you do when a day you looked forward to falls apart? When has a ruined plan turned into something good anyway?",
   "scene": {
    "bg": "home",
    "me": [
     "pout",
     "crossed"
    ],
    "them": [
     [
      "k8",
      "hopeful",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "mope",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Not now,” and spend the day in your room messaging friends about how ruined it is",
     "impact": "You waited a month, so of course you’re disappointed, and that feeling deserves some room. But a whole day spent replaying what you lost makes the loss bigger. Amira loses her Saturday too, and the rain doesn’t stop for either of you.",
     "next": "Give the disappointment a limit: ten more minutes on the couch. Then go find Amira and say, “Okay. One game. Set it up.”",
     "close": "A day you didn’t choose is still a day you’ve been given."
    },
    {
     "id": "sigh",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Play the game, but keep saying, “We’d be in the water right now”",
     "impact": "You said yes to Amira, which is kind when you feel this low. But each reminder about the beach pulls you both back to what’s missing. She gets you at the table but not really with her, and the game never gets a fair chance to be fun.",
     "next": "Say the sad part once, out loud: “I’m really bummed about the beach.” Then give the next round your full attention.",
     "close": "It is hard to enjoy the day you have while staring at the one you lost."
    },
    {
     "id": "plan",
     "kind": "strong",
     "act": "share",
     "label": "Tell Amira, “I’m sad about the beach. But okay, let’s make this a good day,” and play",
     "impact": "Naming the disappointment first means you’re not faking. Then choosing to look for what this day can hold is a kind of thanks, the kind that doesn’t depend on the weather. Amira gets a real playmate, and the day gets a second chance.",
     "next": "At bedtime, tell God one thing you missed today and one thing you would not have had at the beach.",
     "close": "This day was made by God too, rain and all."
    }
   ],
   "levels": {
    "upper": {
     "text": "Beach day has been on the calendar for a month. This morning rain is pouring down, and Mom has called it off. You are flat on the couch, still holding your towel. Your little sister Amira bounces in with a board game. “Play with me?”",
     "ask": "Amira is waiting with the box. What do you do?",
     "talk": "What do you do when a day you waited for falls apart? When did a ruined plan turn out good anyway?",
     "choices": {
      "mope": {
       "label": "Say, “Not now,” and stay in your room all day thinking about the beach",
       "impact": "You waited a month, so of course you are sad. But a whole day of thinking about what you lost makes it feel bigger. Amira loses her Saturday too.",
       "next": "Give the sad feeling ten more minutes on the couch. Then find Amira and say, “Okay. One game. Set it up.”",
       "close": "A day you did not pick is still a day you were given."
      },
      "sigh": {
       "label": "Play the game, but keep saying, “We’d be in the water right now”",
       "impact": "You said yes to Amira, and that is kind. But each time you bring up the beach, you both think about what is missing. The game never gets a chance to be fun.",
       "next": "Say the sad part one time: “I’m really sad about the beach.” Then give the next round all your attention.",
       "close": "It is hard to enjoy today while staring at the lost plan."
      },
      "plan": {
       "label": "Tell Amira, “I’m sad about the beach. But okay, let’s make today good”",
       "impact": "Saying you are sad first means you are not faking. Then you look for what this day can hold. That is a kind of thanks that does not need good weather.",
       "next": "At bedtime, tell God one thing you missed today. Then tell him one good thing you only got because you stayed home.",
       "close": "God made this day too, rain and all."
      }
     }
    },
    "early": {
     "text": "Today is beach day. But it is raining hard. Mom says no beach today. You feel so sad. Your little sister Amira holds up a game. “Play with me?”",
     "ask": "Amira is waiting. What do you do?",
     "talk": "What do you do when fun plans change? What is good about a rainy day?",
     "choices": {
      "mope": {
       "label": "Say “No!” and stay sad all day",
       "impact": "You waited a long time. Sad is okay. But a whole sad day feels very long.",
       "next": "Be sad for a little bit. Then go play one game.",
       "close": "A rainy day can still be good."
      },
      "sigh": {
       "label": "Play, but keep saying, “I want the beach”",
       "impact": "You said yes to Amira. That is kind. But the sad words stop the fun.",
       "next": "Say it one time: “I am sad.” Then play for real.",
       "close": "Look at today, not the lost plan."
      },
      "plan": {
       "label": "Say, “I’m sad. But okay, let’s play!”",
       "impact": "You tell the truth about feeling sad. Then you look for fun. Amira is so glad.",
       "next": "At bedtime, thank God for one fun thing today.",
       "close": "God made this day too."
      }
     }
    },
    "high": {
     "text": "The lake day with your friends has been on the calendar for a month, your one Saturday off. This morning rain is coming down in sheets, and the group chat has called it. You’re flat on the couch with your bag still packed. Your little sister Amira bounces in holding a board game. “Play with me?”",
     "ask": "Amira is waiting with the box. What do you do?",
     "talk": "How do you usually handle a day you were counting on falling through? When has a wrecked plan turned into something good anyway?",
     "choices": {
      "mope": {
       "label": "Say, “Not now,” and spend the day in your room trading complaints in the group chat",
       "impact": "You waited a month and gave up a shift for this, so the disappointment is real and deserves some room. But a whole day spent replaying what you lost makes the loss bigger. Amira loses her Saturday too, and the rain doesn’t stop for either of you.",
       "next": "Give the disappointment a limit: ten more minutes on the couch. Then go find Amira and say, “Okay. One game. Set it up.”",
       "close": "A day you didn’t choose is still a day you’ve been given."
      },
      "sigh": {
       "label": "Play the game, but keep saying, “We’d be out on the water right now”",
       "impact": "You said yes to Amira, which is generous when you feel this flat. But every mention of the lake drags you both back to what’s missing. She gets you at the table without really getting you, and the game never has a fair chance to be fun.",
       "next": "Say the sad part once, out loud: “I’m honestly gutted about the lake.” Then give the next round your full attention.",
       "close": "It is hard to enjoy the day you have while staring at the one you lost."
      },
      "plan": {
       "label": "Tell Amira, “I’m bummed about the lake. But okay, let’s make this a good day,” and play",
       "impact": "Naming the disappointment first means you aren’t faking anything. Choosing then to look for what this day can hold is its own kind of thanks, the kind that doesn’t depend on the forecast. Amira gets a real playmate, and the day gets a second chance.",
       "next": "Tonight, tell God one thing you missed today and one thing you would not have had at the lake. Both belong in the prayer.",
       "close": "This day was made by God too, rain and all."
      }
     }
    },
    "adult": {
     "text": "It is your first free Saturday in six weeks, and the hike has been on the calendar for a month. This morning rain is coming down in sheets, and the trail is closed. You’re flat on the couch with your boots still by the door. Your daughter Amira bounces in holding a board game. “Play with me?”",
     "ask": "Amira is waiting with the box. What do you do?",
     "talk": "How do you handle it when rest you were counting on falls through? When has a wrecked plan turned into a gift you did not expect?",
     "choices": {
      "mope": {
       "label": "Say, “Not now, sweetheart,” and spend the morning on your phone rechecking the forecast",
       "impact": "After six weeks without a break, the disappointment is real and deserves some room. But a whole day spent replaying what you lost makes the loss bigger. Amira loses her Saturday with you too, and the rain doesn’t stop for either of you.",
       "next": "Give the disappointment a limit: ten more minutes on the couch. Then go find Amira and say, “Okay. One game. You set it up.”",
       "close": "A day you didn’t choose is still a day you’ve been given."
      },
      "sigh": {
       "label": "Play the game, but keep saying, “I’d be at the summit by now”",
       "impact": "You said yes to Amira, which is generous when you feel this flat. But every mention of the trail pulls you both back to what’s missing. She gets you at the table without really getting you, and she may start to feel like the consolation prize.",
       "next": "Say the sad part once, out loud: “I’m really disappointed about the hike.” Then give her next turn your full attention.",
       "close": "It is hard to enjoy the day you have while staring at the one you lost."
      },
      "plan": {
       "label": "Tell Amira, “I’m sad about my hike. But okay, let’s make this a good day,” and play",
       "impact": "Naming the disappointment first means you aren’t faking, and it shows Amira what to do with her own. Choosing then to look for what this day can hold is a kind of thanks that doesn’t depend on the forecast. An unhurried morning with her is not a small thing.",
       "next": "Tonight, tell God one thing you missed today and one thing you would not have had on the trail. Both belong in the prayer.",
       "close": "This day was made by God too, rain and all."
      }
     }
    }
   }
  },
  {
   "id": "thanks-scarf",
   "title": "The scratchy scarf",
   "place": "Restaurant booth · birthday dinner",
   "verse": {
    "ref": "Philippians 1:3",
    "usfm": "PHP.1.3"
   },
   "text": "At your birthday dinner, Grandma slides a package across the table. Inside is a scarf she knitted, mustard yellow and scratchy. You would never pick it. She leans in, watching your face. “It took me all of October,” she says. Your cheeks feel stiff.",
   "ask": "Grandma is waiting to hear what you think. What do you do?",
   "alt": "At a restaurant table, your grandma leans forward hopefully with a gift held out while you sit unsure, rubbing your neck.",
   "talk": "How do you thank someone for a gift you don’t love? Who has given you their time, and how did you let them know it mattered?",
   "adult": "grandma",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "grandma",
      "hopeful",
      "offer"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "truly",
     "kind": "strong",
     "act": "kind",
     "label": "Put it on and say, “You spent a whole month on this for me? Thank you, Grandma”",
     "impact": "You don’t have to love the scarf to be truly thankful. A month of Grandma’s evenings is the real gift, and thanking her for that is completely honest. She can usually tell polite words from real thanks.",
     "next": "Ask her one question about making it, like how she chose the color. Tonight, thank God for Grandma by name.",
     "close": "The best part of a gift is often the person who gave it."
    },
    {
     "id": "gush",
     "kind": "mixed",
     "act": "lie",
     "label": "Gush, “I love it! Yellow is my favorite. I’ll wear it every single day”",
     "impact": "You wanted Grandma to feel good, and that is love. But praise that isn’t true is hard to keep up. She may look for the scarf every time she sees you, or knit you a matching hat. There were true things you could have thanked her for.",
     "next": "Add something real now: “What I love most is that you made it for me.” That part you will never have to pretend about.",
     "close": "You can be kind and truthful in the same sentence."
    },
    {
     "id": "quick",
     "kind": "risky",
     "act": "ignore",
     "label": "Say “thanks” without looking up, set it on the seat, and ask what’s for dessert",
     "impact": "Hiding disappointment is hard, and at least you didn’t fake it. But Grandma is reading your face, and a quick “thanks” can tell her a month of work missed. The scarf was her way of saying she thinks about you.",
     "next": "Pick it back up and try again: “Sorry, Grandma. I was surprised. Thank you for making this for me.” Then ask how she made it.",
     "close": "A gift is more than the thing inside the wrapping."
    }
   ],
   "levels": {
    "upper": {
     "text": "At your birthday dinner, Grandma slides a soft package across the table. Inside is a scarf she knitted herself. It is mustard yellow and scratchy, and you would never pick it. She watches your face. “It took me all of October,” she says.",
     "ask": "Grandma is waiting to hear what you think. What do you do?",
     "talk": "How do you thank someone for a gift you do not love? Who has given you their time?",
     "choices": {
      "truly": {
       "label": "Put it on and say, “You spent a whole month on this for me? Thank you”",
       "impact": "You do not have to love the scarf to be thankful. A month of Grandma’s time is the real gift. Thanking her for that is completely true.",
       "next": "Ask her one question, like how she picked the color. Tonight, thank God for Grandma by name.",
       "close": "The best part of a gift is often the giver."
      },
      "gush": {
       "label": "Say, “I love it! Yellow is my favorite. I’ll wear it every day”",
       "impact": "You wanted Grandma to feel good, and that is love. But words that are not true are hard to keep up. She may look for the scarf every time she sees you.",
       "next": "Add something real now: “What I love most is that you made it for me.” You never have to pretend about that.",
       "close": "You can be kind and tell the truth together."
      },
      "quick": {
       "label": "Say “thanks” without looking up and ask what’s for dessert",
       "impact": "Hiding a let-down feeling is hard, and you did not fake it. But Grandma is watching your face. A quick “thanks” can tell her that her month of work missed.",
       "next": "Pick it up and try again: “Sorry, Grandma. I was surprised. Thank you for making this for me.”",
       "close": "A gift is more than the thing inside the wrapping."
      }
     }
    },
    "early": {
     "title": "The itchy scarf",
     "text": "It is your birthday dinner. Grandma gives you a gift. It is a yellow scarf. She made it herself. It feels itchy. Grandma looks at your face.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "Who made something just for you? How did you say thank you?",
     "choices": {
      "truly": {
       "label": "Put it on and say, “You made this? Thank you!”",
       "impact": "Grandma worked hard on the scarf. You thank her for that. It is true, and she feels loved.",
       "next": "Ask Grandma how she made it. Thank God for her tonight.",
       "close": "The best gift is Grandma’s love."
      },
      "gush": {
       "label": "Say, “I love it! I’ll wear it every day!”",
       "impact": "You want Grandma to feel happy. That is kind. But it is not all true.",
       "next": "Say one true thing: “I love that you made it.”",
       "close": "You can be kind and true."
      },
      "quick": {
       "label": "Say “thanks” fast and ask for cake",
       "impact": "The scarf is not what you wanted. But Grandma worked hard on it. Now she may feel sad.",
       "next": "Say, “Sorry, Grandma. Thank you for making this for me.”",
       "close": "A gift shows someone thought of you."
      }
     }
    },
    "high": {
     "text": "At your birthday dinner, Grandma slides a soft package across the table. Inside is a scarf she knitted herself, mustard yellow and scratchy, nothing you would ever wear to school. She leans forward, watching your face. “It took me all of October,” she says. Your cheeks feel stiff.",
     "ask": "Grandma is waiting to hear what you think. What do you do?",
     "talk": "How do you thank someone honestly for a gift you don’t love? Who has spent real time on you, and how did you let them know it mattered?",
     "choices": {
      "truly": {
       "label": "Put it on and say, “You spent a whole month on this for me? Thank you, Grandma”",
       "impact": "You don’t have to love the scarf to be genuinely thankful. A month of Grandma’s evenings is the real gift, and thanking her for that is completely honest. She has been reading faces for a long time, and she can usually tell polite words from being seen.",
       "next": "Ask her one question about making it, like how she chose the color. Tonight, thank God for Grandma by name.",
       "close": "The best part of a gift is often the person who gave it."
      },
      "gush": {
       "label": "Gush, “I love it! Yellow is my favorite. I’ll wear it every single day”",
       "impact": "You wanted Grandma to feel good, and that instinct is love. But praise that isn’t true is hard to keep up. She may look for the scarf every time she sees you, or start on a matching hat. There were true things you could have thanked her for.",
       "next": "Add something real now: “What I love most is that you made it for me.” That part you will never have to pretend about.",
       "close": "You can be kind and truthful in the same sentence."
      },
      "quick": {
       "label": "Say “thanks” without looking up, set it on the seat, and ask what’s for dessert",
       "impact": "Hiding disappointment is hard, and at least you didn’t fake it. But Grandma is reading your face, and a quick “thanks” can tell her that a month of work missed. The scarf was her way of saying she thinks about you when you aren’t in the room.",
       "next": "Pick it back up and try again: “Sorry, Grandma. I was surprised. Thank you for making this for me.” Then ask how she made it.",
       "close": "A gift is more than the thing inside the wrapping."
      }
     }
    },
    "adult": {
     "title": "The mustard sweater",
     "text": "At your birthday dinner, Grandma, who turns ninety in the spring, slides a soft package across the table. Inside is a sweater she knitted herself, mustard yellow and scratchy, nothing you would wear to work. She leans forward, watching your face. “My hands are slow now. It took me since August,” she says.",
     "ask": "Grandma is waiting to hear what you think. What do you do?",
     "talk": "How do you thank someone honestly for a gift you don’t love? Whose time and care have you received lately without quite saying so?",
     "choices": {
      "truly": {
       "label": "Pull it on and say, “You’ve been working on this since August? Thank you, Grandma”",
       "impact": "You don’t have to love the sweater to be genuinely thankful. Months of her evenings, with hands that tire easily, are the real gift, and thanking her for that is completely honest. She has been reading faces for a very long time and can tell polite words from being seen.",
       "next": "Ask her about making it: the pattern, the color, who taught her. Tonight, thank God for her by name, and wear it the next time you visit.",
       "close": "The best part of a gift is often the person who gave it."
      },
      "gush": {
       "label": "Gush, “I love it! Mustard is my favorite. I’ll wear it to work every week”",
       "impact": "You wanted Grandma to feel good, and that instinct is love. But praise that isn’t true is hard to keep up. She may look for the sweater every time she sees you, or start on a matching hat. There were true things you could have thanked her for.",
       "next": "Add something real now: “What I love most is that you made it for me.” That part you will never have to pretend about.",
       "close": "You can be kind and truthful in the same sentence."
      },
      "quick": {
       "label": "Say “thanks, Grandma,” set it on the seat, and turn back to the menu",
       "impact": "Hiding disappointment is hard, and at least you didn’t fake it. But she is reading your face, and a quick “thanks” can tell her that months of work missed. The sweater was her way of saying she thinks about you when you aren’t in the room.",
       "next": "Pick it back up and try again: “Sorry, Grandma. I was caught off guard. Thank you for making this for me.” Then ask how she made it.",
       "close": "A gift is more than the thing inside the wrapping."
      }
     }
    }
   }
  },
  {
   "id": "thanks-giftshop",
   "title": "Five dollars to spend",
   "place": "Museum gift shop · class trip",
   "verse": {
    "ref": "Philippians 4:11–13",
    "usfm": "PHP.4.11-13"
   },
   "text": "Dad gave you five dollars for the museum gift shop, and you’ve found a polished blue stone you really like for four. Then Imani fans out two twenties and starts filling a basket. “What are you getting?” she asks. The stone suddenly feels small in your hand.",
   "ask": "The bus leaves in ten minutes. What do you do?",
   "alt": "In a shop, a friend happily holds up some money while you stand holding your own, looking uneasy.",
   "talk": "When has something you liked seemed smaller next to what someone else had? What does “enough” mean to you?",
   "scene": {
    "bg": "plain",
    "me": [
     "uneasy",
     "hold",
     "cash"
    ],
    "them": [
     [
      "k1",
      "happy",
      "hold",
      "cash"
     ]
    ]
   },
   "choices": [
    {
     "id": "borrow",
     "kind": "risky",
     "act": "ask",
     "label": "Ask Imani, “Can I borrow fifteen? I’ll pay you back,” so you can get the big model kit",
     "impact": "Standing next to a full basket, five dollars feels like too little, and borrowing looks like a quick fix. But now you owe weeks of allowance for something you didn’t want an hour ago. Owing a friend money can get awkward fast.",
     "next": "If you already asked, you can still say, “Never mind, I’m good with this.” Buy the stone you picked before you started comparing.",
     "close": "What you chose was enough until you looked in her basket."
    },
    {
     "id": "stone",
     "kind": "strong",
     "act": "calm",
     "label": "Hold up the stone and say, “This. Look how blue it is,” then go pay for it",
     "impact": "You liked the stone before you saw anyone else’s money, and nothing about the stone has changed. Choosing it gladly keeps the day about the museum and not about who had more. Imani may even like that you know what you want.",
     "next": "On the bus, thank God for the day and for Dad’s five dollars. At home, show Dad what you chose and tell him thanks.",
     "close": "Enough is still enough, even next to someone else’s more."
    },
    {
     "id": "pocket",
     "kind": "mixed",
     "act": "hide",
     "label": "Mumble, “Nothing, this shop is overpriced,” and buy the stone after she walks away",
     "impact": "You still got the thing you liked, and you didn’t go into debt for it. But hiding it treats your five dollars as something to be embarrassed about. You carry the stone home with a little shame stuck to it, which it never deserved.",
     "next": "On the bus, show Imani after all: “I got this. I really like it.” Saying it out loud takes the sting out.",
     "close": "There is nothing shameful about a small bag."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dad gave you five dollars for the museum gift shop. You found a smooth blue stone you really like for four. Then Imani holds up two twenties and starts filling a basket. “What are you getting?” she asks. Your stone suddenly feels small.",
     "ask": "The bus leaves in ten minutes. What do you do?",
     "talk": "When did something you liked seem smaller next to someone else’s? What does “enough” mean to you?",
     "choices": {
      "borrow": {
       "label": "Ask Imani, “Can I borrow fifteen dollars?” so you can get the big model kit",
       "impact": "Next to a full basket, five dollars feels like too little. But now you owe weeks of allowance for a thing you did not want an hour ago. Owing a friend money can get awkward.",
       "next": "You can still say, “Never mind, I’m good with this.” Buy the stone you picked before you started comparing.",
       "close": "Your stone was enough until you looked in her basket."
      },
      "stone": {
       "label": "Hold up the stone and say, “This. Look how blue it is,” then go pay",
       "impact": "You liked the stone before you saw Imani’s money, and the stone has not changed. Choosing it gladly keeps the day about the museum, not about who has more.",
       "next": "On the bus, thank God for the day and for Dad’s five dollars. At home, show Dad the stone and say thanks.",
       "close": "Enough is still enough next to someone else’s more."
      },
      "pocket": {
       "label": "Mumble, “Nothing, it all costs too much,” and buy the stone when she leaves",
       "impact": "You still got the thing you liked, and you did not borrow. But hiding it treats your five dollars like something to be ashamed of. The stone did nothing to earn that.",
       "next": "On the bus, show Imani after all: “I got this. I really like it.” Saying it out loud helps.",
       "close": "A small bag is nothing to be ashamed of."
      }
     }
    },
    "early": {
     "title": "Two dollars to spend",
     "text": "Dad gave you two dollars for the gift shop. You find a shiny blue rock you like. Then Imani shows you lots of money. Now your rock feels small.",
     "ask": "The bus leaves soon. What do you do?",
     "talk": "What small thing do you love a lot? Why is it special to you?",
     "choices": {
      "borrow": {
       "label": "Ask Imani for money to buy more",
       "impact": "You want more, like Imani has. But then you must pay her back. And you liked the rock first.",
       "next": "Say, “Never mind.” Buy the rock you picked.",
       "close": "Your rock was a good pick."
      },
      "stone": {
       "label": "Say, “I’m getting this! Look how blue!”",
       "impact": "You liked the rock first. It is still just as shiny. You feel glad about your pick.",
       "next": "Show Dad the rock at home. Tell him thank you.",
       "close": "You have enough for a good thing."
      },
      "pocket": {
       "label": "Say, “Nothing,” and buy the rock in secret",
       "impact": "You got the rock you like. That is good. But you did not need to hide it.",
       "next": "Show Imani on the bus. Say, “I like my rock.”",
       "close": "Small things can be great."
      }
     }
    },
    "high": {
     "title": "Twenty dollars to spend",
     "place": "Museum gift shop · band trip",
     "text": "You’re saving for a car, so you brought twenty dollars for the band trip. In the museum shop you’ve found a small print you really like for twelve. Then Imani pulls out a fold of birthday cash, drops two hoodies on the counter and asks, “What are you getting?” The print suddenly feels small.",
     "ask": "The bus leaves in ten minutes. What do you do?",
     "talk": "When has something you were happy with shrunk the moment you saw what someone else had? What does “enough” look like for you right now?",
     "choices": {
      "borrow": {
       "label": "Ask Imani, “Can you spot me forty? I’ll pay you back,” and grab a hoodie too",
       "impact": "Next to a stack of hoodies, twenty dollars feels thin, and borrowing looks like an easy fix. But now a week of your car fund is owed for something you didn’t want an hour ago. Money between friends has a way of getting awkward quickly.",
       "next": "If you already asked, you can still say, “Never mind, I’m good with this.” Buy the print you chose before you started comparing.",
       "close": "What you chose was enough until you looked at her pile."
      },
      "stone": {
       "label": "Hold up the print and say, “This one. I really like it,” then go pay for it",
       "impact": "You liked the print before you saw anyone else’s cash, and nothing about the print has changed. Choosing it gladly keeps the day about the trip and not about who had more, and it keeps your car fund intact. Imani may even respect that you know what you want.",
       "next": "On the bus, thank God for the trip and for a goal worth saving toward. When you get home, put the print where you will see it.",
       "close": "Enough is still enough, even next to someone else’s more."
      },
      "pocket": {
       "label": "Mutter, “Nothing, it’s all overpriced,” and buy the print after she walks away",
       "impact": "You still got the thing you liked, and you didn’t go into debt for it. But hiding it treats your budget as something to be embarrassed about, when it is actually a plan you made on purpose. The print goes home with a little shame attached that it never deserved.",
       "next": "On the bus, show Imani after all: “I got this. I’m saving for a car, so I kept it small.” Saying it out loud takes the sting out.",
       "close": "There is nothing shameful about a small bag."
      }
     }
    },
    "adult": {
     "title": "Forty dollars to spend",
     "place": "Gallery gift shop · weekend trip",
     "text": "You gave yourself forty dollars for souvenirs on this trip, and in the gallery shop you’ve found a small print you love for thirty. Then your friend Imani sets a framed original and two art books on the counter and asks, “What are you getting?” The print suddenly feels small in your hand.",
     "ask": "The shop closes in ten minutes. What do you do?",
     "talk": "When has something you were content with shrunk the moment you saw what a friend had? What does “enough” look like for you right now?",
     "choices": {
      "borrow": {
       "label": "Put a larger framed piece on your credit card and tell yourself you’ll sort it out later",
       "impact": "Next to a framed original, a thirty-dollar print feels thin, and a card makes the gap disappear for a moment. But now next month’s budget owes for something you didn’t want an hour ago. The frame will hang on your wall along with the reason you bought it.",
       "next": "If it is already rung up, you can still say, “Actually, just the print, please.” Buy what you chose before you started comparing.",
       "close": "What you chose was enough until you looked at her pile."
      },
      "stone": {
       "label": "Hold up the print and say, “This one. I love it,” then pay with the cash you brought",
       "impact": "You loved the print before you saw what Imani could spend, and nothing about the print has changed. Choosing it gladly keeps the trip about the friendship and not about who had more. It also keeps a promise you made to yourself, which is its own kind of freedom.",
       "next": "On the way home, thank God for the trip, the friend and the budget that made it possible. Hang the print where you will see it daily.",
       "close": "Enough is still enough, even next to someone else’s more."
      },
      "pocket": {
       "label": "Say, “Nothing, it’s all overpriced,” and buy the print quietly once she steps outside",
       "impact": "You still got the thing you loved, and you stayed within your means. But hiding it treats your budget as something to be embarrassed about, when it is a decision you made on purpose. The print goes home with a little shame attached that it never deserved.",
       "next": "Show Imani at dinner after all: “I did get something. I set a limit for this trip, and I love this.” Saying it plainly takes the sting out.",
       "close": "There is nothing shameful about a small bag."
      }
     }
    }
   }
  }
 ]
});
