/* ChoiceLabs — Words that build up (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js words */
CRData.pack({
 "topic": "words",
 "scenarios": [
  {
   "id": "words-campout",
   "title": "Rain on the campout",
   "place": "Tent at the lake · Saturday evening",
   "verse": {
    "ref": "Psalm 34:1",
    "usfm": "PSA.34.1"
   },
   "text": "Dad planned this camping trip for weeks, and it has rained since lunch. The hike is off and your sleeping bag is damp. Dad ducks into the tent. “Well, we’ve got cards and a flashlight,” he says. Your jaw is tight.",
   "ask": "The complaints are lined up. What do you say?",
   "alt": "Outdoors at evening, your dad leans in hopefully with one hand out while you sit with your arms crossed.",
   "talk": "What do you usually say when plans fall apart? When has a hard day turned out better than you expected?",
   "adult": "dad",
   "scene": {
    "bg": "dusk",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "dad",
      "hopeful",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "list",
     "kind": "risky",
     "act": "yell",
     "label": "Tell Dad, “This is the worst trip ever,” and list everything that went wrong",
     "impact": "You are allowed to be disappointed, and the rain really did wreck the plan. But a long list of complaints doesn’t dry anything out. It can make Dad feel the whole weekend was a mistake, and the evening gets gloomier for both of you.",
     "next": "Try again with one honest line: “Sorry, Dad. I’m just really bummed about the hike. What’s the card game?”",
     "close": "Complaining doesn’t change the weather, but it can change the mood."
    },
    {
     "id": "cards",
     "kind": "strong",
     "act": "share",
     "label": "Say, “I’m bummed about the hike. But okay, deal me in,” and pick the first game",
     "impact": "Saying the disappointment once is honest, and then you let it go. Dad hears that you noticed his effort, and a soggy night has a chance to turn into a story you both laugh about later.",
     "next": "Before bed, thank God for one good thing from today, even a small one like the card game or Dad’s silly jokes.",
     "close": "You can name the disappointment and still choose your words."
    },
    {
     "id": "sulk",
     "kind": "mixed",
     "act": "silent",
     "label": "Don’t complain out loud, but zip into your sleeping bag and say nothing",
     "impact": "Keeping the complaints in is better than dumping them on Dad, and that takes effort. But silence can say plenty too. Dad might sit with the cards alone, wondering what he did wrong.",
     "next": "Unzip and say one kind thing: “Thanks for trying, Dad. I’m disappointed, but I’ll play one round.”",
     "close": "Holding back complaints is a start. Kind words finish the job."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dad planned this camping trip for weeks. It has rained since lunch. The hike is off, and your sleeping bag is wet. Dad peeks into the tent. “Well, we have cards and a flashlight,” he says. You feel grumpy all over.",
     "ask": "You have a lot of complaints ready. What do you say?",
     "talk": "What do you say when plans fall apart? When did a bad day turn out better than you thought?",
     "choices": {
      "list": {
       "label": "Tell Dad, “This is the worst trip ever,” and list everything that went wrong",
       "impact": "Feeling let down makes sense, because the rain ruined the plan. But a list of complaints does not dry anything. It can make Dad feel the whole trip was a mistake.",
       "next": "Try one honest line: “Sorry, Dad. I’m just sad about the hike. What game should we play?”",
       "close": "Complaining can’t change the weather, but it changes the mood."
      },
      "cards": {
       "label": "Say, “I’m bummed about the hike. But okay, deal me in”",
       "impact": "You said how you feel one time, then let it go. Dad hears that you noticed how hard he tried. A soggy night might become a funny story later.",
       "next": "Before bed, thank God for one good thing today, even a small one.",
       "close": "You can feel let down and still choose kind words."
      },
      "sulk": {
       "label": "Don’t complain out loud, but hide in your sleeping bag and say nothing",
       "impact": "Keeping complaints in is better than dumping them on Dad. But silence says a lot too. Dad may sit there alone, wondering what he did wrong.",
       "next": "Peek out and say, “Thanks for trying, Dad. I’ll play one round.”",
       "close": "Holding back complaints is a start. Kind words finish it."
      }
     }
    },
    "early": {
     "text": "Dad took you camping. Now it is raining hard. The hike is off. Your sleeping bag is wet. Dad smiles and holds up some cards. You feel so grumpy.",
     "ask": "What do you say to Dad?",
     "talk": "What do you say when plans go wrong?",
     "choices": {
      "list": {
       "label": "Say, “This is the worst trip ever”",
       "impact": "You feel sad about the rain. That is okay. But grumpy words make Dad sad too.",
       "next": "Say, “Sorry, Dad. I’m sad about the hike. Let’s play.”",
       "close": "Grumpy words make a gray day grayer."
      },
      "cards": {
       "label": "Say, “I’m sad. But okay, let’s play cards”",
       "impact": "You said how you feel. Then you said yes to Dad. Now the rainy night can be fun.",
       "next": "At bedtime, thank God for one good thing today.",
       "close": "You can be sad and still be kind."
      },
      "sulk": {
       "label": "Say nothing and hide in your sleeping bag",
       "impact": "You did not say grumpy things. That is good. But Dad feels alone with his cards.",
       "next": "Peek out and say, “Thanks, Dad. I’ll play one game.”",
       "close": "Kind words help more than no words."
      }
     }
    },
    "high": {
     "text": "Dad booked this lakeside campsite months ago, one last family trip before your summer job starts. It has rained since noon, the hike is canceled, and there’s no signal. Dad unzips the tent, smiling a little too hard. “Well, we’ve got cards and a flashlight.” Your list of complaints is ready.",
     "ask": "The complaints are lined up. What do you say?",
     "talk": "What comes out of your mouth when plans fall apart? Have you ever seen a ruined day turn into one worth remembering?",
     "choices": {
      "list": {
       "label": "Tell Dad, “This is honestly the worst trip,” and run through everything that went wrong",
       "impact": "The disappointment is real, and you gave up a weekend for this. But a running list of complaints doesn’t stop the rain. It mostly tells Dad his plan failed, and it drags the whole tent into a worse evening.",
       "next": "Reset with one honest sentence: “Sorry, Dad. I’m frustrated about the hike, not about you. What are we playing?”",
       "close": "Complaining rarely changes the weather. It reliably changes the room."
      },
      "cards": {
       "label": "Say, “I’m pretty bummed about the hike. But fine, deal me in,” and pick the first game",
       "impact": "Naming the disappointment once is honest, and then you set it down. Dad hears that his effort registered, and a soggy night has room to become the trip everyone laughs about years from now.",
       "next": "Tonight, thank God for one specific good thing from the day, even if it’s only Dad’s terrible card tricks.",
       "close": "You can name the disappointment and still choose your words."
      },
      "sulk": {
       "label": "Skip the complaining, but put your hood up and stay silent for the rest of the night",
       "impact": "Not unloading on Dad takes self-control, and that matters. But silence sends a message too. Dad may end up playing cards alone by flashlight, wondering what he ruined, and the evening is lost anyway.",
       "next": "Break the silence with one kind line: “Thanks for planning this. I’m disappointed, but I’m in for a round.”",
       "close": "Holding back complaints is half the work. Kind words are the other half."
      }
     }
    },
    "adult": {
     "text": "Your dad, newly retired, planned this camping weekend for just the two of you, like when you were small. You took time off work to come, and it has rained since lunch. Dad ducks into the tent. “Well, we’ve got cards and a flashlight,” he says. Your jaw tightens.",
     "ask": "The complaints are lined up. What do you say?",
     "talk": "What do your words sound like when plans fall apart? Where have you seen God in a day that went wrong?",
     "choices": {
      "list": {
       "label": "Say, “Honestly, this is a disaster,” and list everything you gave up to be here",
       "impact": "The frustration is fair, and you did rearrange a busy week. But listing what it cost you doesn’t stop the rain. It mostly tells Dad that his gift landed as a burden, and he may quietly wonder whether to plan another.",
       "next": "Repair it with one honest sentence: “Sorry, Dad. I’m frustrated with the weather, not with you. Deal me in.”",
       "close": "Complaining rarely changes the weather. It reliably changes the room."
      },
      "cards": {
       "label": "Say, “I’m disappointed about the hike, but I’m glad we’re here. Deal me in”",
       "impact": "Naming the disappointment once is honest, and then you set it down. Dad hears that time with you matters more than the plan, and a soggy evening can become one of the stories you both keep telling.",
       "next": "Before you sleep, thank God for this time with your dad, rain included. Ask Dad about a trip he remembers from long ago.",
       "close": "You can name the disappointment and still choose your words."
      },
      "sulk": {
       "label": "Keep the complaints to yourself, but go quiet and scroll your phone all evening",
       "impact": "Not unloading on Dad takes restraint, and that counts. But withdrawing says plenty on its own. Dad may play cards alone by flashlight, wondering whether he got it wrong, and the time you came for slips past.",
       "next": "Put the phone away and say, “Thanks for planning this, Dad. What was the best trip we ever took?”",
       "close": "Holding back complaints is half the work. Kind words are the other half."
      }
     }
    }
   }
  },
  {
   "id": "words-airplane",
   "title": "The paper airplane",
   "place": "Living room · Sunday afternoon",
   "verse": {
    "ref": "Ephesians 4:29",
    "usfm": "EPH.4.29"
   },
   "text": "Your little brother Kofi spent all afternoon folding a paper airplane. “Watch this, it’s the best one ever!” he shouts, and it nosedives straight into the rug. Your friend Haruto snorts. A sarcastic line pops into your head, and you know it would get a big laugh.",
   "ask": "Kofi is looking right at you. What do you say?",
   "alt": "In a living room, a younger boy hopefully holds up a paper airplane while a friend laughs beside you.",
   "talk": "When does sarcasm feel funny to you, and when does it sting? Who in your family could use an encouraging word this week?",
   "scene": {
    "bg": "home",
    "me": [
     "smirk",
     "down"
    ],
    "them": [
     [
      "k2",
      "hopeful",
      "hold",
      "paper"
     ],
     [
      "k9",
      "laugh",
      "down"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "crack",
     "kind": "risky",
     "act": "joke",
     "to": 0,
     "label": "Make a sarcastic crack about his “best one ever” to get Haruto laughing",
     "impact": "Getting a laugh from a friend feels good, and sarcasm can seem like harmless joking. But Kofi hears the meaning under the joke. He might crumple the plane and decide not to show you the things he makes anymore.",
     "next": "Fix it fast: “Sorry, Kofi, that wasn’t fair. Want help making it fly farther?”",
     "close": "A joke that costs someone else isn’t really funny."
    },
    {
     "id": "nice",
     "kind": "mixed",
     "act": "kind",
     "to": 0,
     "label": "Say, “Nice try, buddy,” and turn back to Haruto",
     "impact": "That’s kind, and it keeps Haruto from piling on. But it’s over in two seconds. Kofi worked all afternoon and still feels the crash, and “nice try” can sound like the end of the conversation.",
     "next": "Before you turn away, add one real detail: “Those wing folds are really neat. Try bending the back edges up a little.”",
     "close": "Quick kind words are good. Specific ones stick."
    },
    {
     "id": "fix",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Say, “The folds are great. I think it just needs a little weight on the nose,” and help him try again",
     "impact": "You noticed the work, not just the crash, and you turned the moment toward fixing it. Haruto’s laugh fades when you take it seriously, and Kofi learns that you are on his side.",
     "next": "Throw it together a few times and cheer the best flight. Later, tell Kofi one more thing you liked about it.",
     "close": "God gave you words to build people up, starting at home."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your little brother Kofi worked all afternoon on a paper airplane. “Watch, it’s the best one ever!” he yells. It flies straight down into the rug. Your friend Haruto laughs. A sarcastic joke pops into your head.",
     "ask": "Kofi is looking at you. What do you say?",
     "talk": "When does a joke feel funny, and when does it hurt? Who in your family could use a kind word?",
     "choices": {
      "crack": {
       "label": "Make a sarcastic joke about his “best one ever” so Haruto laughs",
       "impact": "Making a friend laugh feels great, and it might seem like just teasing. But Kofi hears what the joke really means. He might stop showing you the things he makes.",
       "next": "Fix it fast: “Sorry, Kofi, that wasn’t fair. Want help making it fly?”",
       "close": "A joke that hurts someone isn’t really funny."
      },
      "nice": {
       "label": "Say, “Nice try, buddy,” and turn back to Haruto",
       "impact": "That is kind, and it stops Haruto from laughing more. But it is over fast. Kofi worked hard, and he still feels the crash.",
       "next": "Add one real thing you liked: “Those wing folds are really neat.”",
       "close": "Quick kind words are good. Real details stick."
      },
      "fix": {
       "label": "Say, “The folds are great. Let’s add weight to the nose,” and help him",
       "impact": "You noticed his hard work, not just the crash. Haruto stops laughing when you take it seriously. Kofi learns that you are on his side.",
       "next": "Throw it together a few times and cheer for the best flight.",
       "close": "God gave you words to build people up, starting at home."
      }
     }
    },
    "early": {
     "text": "Your little brother Kofi made a paper plane. “Watch!” he says. It falls right down. Your friend Haruto laughs. You want to make a joke too.",
     "ask": "Kofi looks at you. What do you say?",
     "talk": "When has a joke hurt your feelings?",
     "choices": {
      "crack": {
       "label": "Make a joke about the plane so Haruto laughs",
       "impact": "Making a friend laugh is fun. But the joke hurts Kofi. He may not want to show you things.",
       "next": "Say, “Sorry, Kofi. Want help to make it fly?”",
       "close": "A joke that hurts is not funny."
      },
      "nice": {
       "label": "Say, “Nice try,” and go back to Haruto",
       "impact": "That is kind. But it is very quick. Kofi still feels sad about his plane.",
       "next": "Say one more thing you like: “I like your folds.”",
       "close": "Kind words that are real help most."
      },
      "fix": {
       "label": "Say, “I like it! Let’s fix it,” and help him",
       "impact": "You see how hard Kofi worked. You help him try again. Kofi feels happy.",
       "next": "Fly it together. Cheer when it goes far.",
       "close": "God gave you words to build people up."
      }
     }
    },
    "high": {
     "text": "Your little brother Kofi spent the whole afternoon folding a paper airplane from a video he found. “Watch, this is the best one ever,” he announces, and it nosedives straight into the rug. Your friend Haruto snorts. A perfectly dry, sarcastic line comes to mind, the kind that always gets a laugh.",
     "ask": "Kofi is looking right at you. What do you say?",
     "talk": "Where does sarcasm show up in how you and your friends talk? When has it stopped being funny for someone?",
     "choices": {
      "crack": {
       "label": "Deliver the dry, sarcastic line about his “best one ever” and wait for Haruto to laugh",
       "impact": "Sarcasm is the main language of a lot of friendships, and a laugh from Haruto feels good. But Kofi isn’t in on the joke. He hears the meaning under it, and he may quietly stop bringing you the things he’s proud of.",
       "next": "Walk it back right away: “Sorry, Kofi. That was cheap. Let’s figure out why it dove.”",
       "close": "A laugh that costs someone smaller than you is expensive."
      },
      "nice": {
       "label": "Say, “Nice try, buddy,” and pick your conversation with Haruto back up",
       "impact": "It’s kind, and it keeps Haruto from piling on. But it’s over in two seconds. Kofi spent an afternoon on this, and “nice try” can sound like a polite way of saying the show is over.",
       "next": "Before you turn away, add something specific: “Those folds are clean. I think the nose needs more weight.”",
       "close": "Quick kind words are good. Specific ones stick."
      },
      "fix": {
       "label": "Say, “The folds are really clean. I bet it needs weight on the nose,” and help him retry",
       "impact": "You noticed the work instead of the crash and turned the moment toward a fix. Haruto’s laugh fades once you take it seriously, and Kofi learns that the older sibling he watches is in his corner.",
       "next": "Do a few test flights together and celebrate the best one. Later, mention one more thing you liked about it.",
       "close": "Building someone up can be as simple as noticing the work."
      }
     }
    },
    "adult": {
     "text": "Your son Kofi spent all afternoon folding a paper airplane. “Watch, it’s the best one ever,” he announces, and it nosedives straight into the rug. Your old friend Haruto, over for coffee, snorts. A dry, sarcastic line comes to you instantly, the kind that always got laughs in your friend group.",
     "ask": "Kofi is looking right at you. What do you say?",
     "talk": "How much sarcasm runs through the way your household talks? What would it sound like to build each other up instead?",
     "choices": {
      "crack": {
       "label": "Deliver the sarcastic line about his “best one ever” and share a laugh with Haruto",
       "impact": "Sarcasm can feel like friendly shorthand between adults, and Haruto will probably laugh. But Kofi isn’t in on it. Children tend to hear the meaning under the joke, and he may learn to keep his proud moments away from you.",
       "next": "Turn back to him right away: “Sorry, Kofi. That wasn’t kind. Let’s see why it dove.”",
       "close": "A laugh that costs your child is expensive."
      },
      "nice": {
       "label": "Say, “Nice try, buddy,” and return to your conversation with Haruto",
       "impact": "It’s warm, and it keeps Haruto from adding to the joke. But it is over in two seconds. Kofi spent an afternoon on this, and a quick “nice try” can feel like a polite dismissal.",
       "next": "Before you turn back, add something specific: “Those folds are really clean. Let’s put a little weight on the nose.”",
       "close": "Quick kind words are good. Specific ones stick."
      },
      "fix": {
       "label": "Say, “Those folds are really clean. I bet it needs weight on the nose,” and help him retry",
       "impact": "You noticed the work instead of the crash and turned the moment toward a fix. Haruto watches you take it seriously, and Kofi learns that the person whose opinion matters most to him is in his corner.",
       "next": "Do a few test flights together and celebrate the best one. Tonight, mention one more thing you liked about it.",
       "close": "Building up your child can be as simple as noticing the work."
      }
     }
    }
   }
  },
  {
   "id": "words-teammate",
   "title": "The missed shot",
   "place": "Soccer field · halftime",
   "verse": {
    "ref": "Isaiah 50:4",
    "usfm": "ISA.50.4"
   },
   "text": "Your team is down by one, and Marisol just missed an open shot in front of the goal. Now she sits alone at the end of the bench, staring at her cleats. A few teammates groan, and someone mutters about the miss. You’re frustrated too, but you see her blink hard.",
   "ask": "Halftime is short. What do you say?",
   "alt": "On a sports field, a girl in a jersey sits with her head down while you stand nearby, thinking.",
   "talk": "What words have helped you after you messed up? Who on your team or in your class could use encouragement this week?",
   "scene": {
    "bg": "field",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k12",
      "down",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "build",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Sit beside Marisol and say, “Tough angle. Your pass set up our only goal. We need you out there”",
     "impact": "Encouragement right after a mistake is when it counts most. You named something true she did well, and you reminded her the team still needs her. She is more likely to go back out ready to try again instead of playing scared.",
     "next": "In the second half, call her name when she makes a good run. After the game, tell her one more thing she did well.",
     "close": "Building someone up often means reminding them of what is still true."
    },
    {
     "id": "groan",
     "kind": "risky",
     "act": "giveIn",
     "to": "solo",
     "label": "Groan along with the others, “We really needed that one”",
     "impact": "You care about winning, and the miss really did hurt the team. But when everyone piles on, Marisol is likely to play the second half afraid of the ball. A teammate who feels blamed usually plays worse, not better.",
     "next": "Before the whistle, walk over and say, “Forget that one. The next one’s yours.”",
     "close": "A team plays better when the words on the bench build up."
    },
    {
     "id": "shout",
     "kind": "mixed",
     "act": "kind",
     "to": 0,
     "label": "Call out, “It’s fine, don’t worry about it,” from across the bench",
     "impact": "That is kind, and it is better than groaning. But shouting it across the bench is quick and a little vague. Marisol might hear it as something people just say, while the muttering still rings in her ears.",
     "next": "Go sit with her for ten seconds and name one real thing: “Your pass set up our goal.”",
     "close": "Kind words land best up close."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your soccer team is losing by one. Marisol just missed an easy shot. Now she sits at the end of the bench, looking at her shoes. Some kids groan. You feel upset too, but you see that her eyes are wet.",
     "ask": "Halftime is short. What do you say?",
     "talk": "What words helped you after you made a mistake? Who could use a kind word from you this week?",
     "choices": {
      "build": {
       "label": "Sit by Marisol and say, “Your pass got us our only goal. We need you”",
       "impact": "A kind word right after a mistake matters most. You told her something true she did well. Now she can go back out ready to try again.",
       "next": "In the second half, cheer her name when she makes a good play.",
       "close": "Building someone up means reminding them what is still true."
      },
      "groan": {
       "label": "Groan with the others and say, “We needed that one”",
       "impact": "You want to win, and the miss did hurt. But when everyone groans, Marisol may play scared. Kids who feel blamed usually play worse, not better.",
       "next": "Before the whistle, go tell her, “Forget that one. The next one is yours.”",
       "close": "A team plays better when the bench builds each other up."
      },
      "shout": {
       "label": "Call out, “It’s fine, don’t worry,” from the other end of the bench",
       "impact": "That is kind, and better than groaning. But it is quick, and shouted from far away. Marisol may still hear the groans more.",
       "next": "Go sit with her and say one real thing: “Your pass got us our goal.”",
       "close": "Kind words work best up close."
      }
     }
    },
    "early": {
     "text": "Your soccer team is losing. Marisol kicked and missed the goal. Now she sits all alone. She looks sad. Some kids groan at her.",
     "ask": "What do you say to Marisol?",
     "talk": "What helps you feel better when you mess up?",
     "choices": {
      "build": {
       "label": "Sit by her and say, “Your pass was great!”",
       "impact": "You told her a true, good thing. She may feel brave again. She wants to keep playing.",
       "next": "Cheer her name when she runs for the ball.",
       "close": "Kind words help friends try again."
      },
      "groan": {
       "label": "Groan with the other kids",
       "impact": "You wanted to win. But groaning makes Marisol sad. She may be scared to kick now.",
       "next": "Go tell her, “It’s okay. You can do it.”",
       "close": "Groans hurt. Kind words help."
      },
      "shout": {
       "label": "Yell, “It’s fine!” from far away",
       "impact": "That is kind. But it is fast and far away. Marisol still hears the groans.",
       "next": "Go sit by her. Tell her one good thing she did.",
       "close": "Kind words work best up close."
      }
     }
    },
    "high": {
     "text": "Your varsity team is down by one at halftime, and Marisol just sent an open shot over the crossbar. She’s sitting at the far end of the bench with a towel over her head. A couple of seniors groan, and one mutters about the miss. Your frustration is real, but you can see her shoulders shaking.",
     "ask": "Halftime is short. What do you say?",
     "talk": "What has someone said to you after a mistake that actually helped? Where have you seen God encourage you through another person?",
     "choices": {
      "build": {
       "label": "Sit next to Marisol: “Tough angle. Your pass set up our only goal. We need you out there”",
       "impact": "Encouragement lands hardest right after a mistake. You named something true and specific, and you made clear the team still needs her. That gives her a chance to play the second half to win instead of playing not to mess up.",
       "next": "In the second half, call her name when she makes a good run. After the game, tell her one more thing she did well.",
       "close": "Encouragement often means reminding someone of what is still true."
      },
      "groan": {
       "label": "Join the seniors and shake your head: “We needed that one”",
       "impact": "You care about the result, and the miss really did cost the team. But when the bench piles on, Marisol is likely to spend the next half afraid of the ball. Players who feel blamed tighten up, and that rarely leads to a comeback.",
       "next": "Before the whistle, go over and say, “Shake it off. The next one’s yours.”",
       "close": "A bench that builds each other up plays better."
      },
      "shout": {
       "label": "Call out, “You’re fine, don’t worry about it,” from the other end of the bench",
       "impact": "It’s well meant, and it beats groaning. But shouted across the bench it sounds like a reflex, and it doesn’t answer the muttering she just heard. She may still head out believing the seniors more than you.",
       "next": "Walk over for ten seconds and name one real thing: “Your pass set up our goal.”",
       "close": "Kind words land best up close."
      }
     }
    },
    "adult": {
     "title": "The overthrow",
     "place": "Softball field · fifth inning",
     "text": "Your church softball team is down a run in the fifth inning, and Marisol, who only joined this spring, just overthrew first base and let two runs score. Now she sits apart in the dugout, staring at her glove. A couple of teammates groan, and one mutters about rookies. You’re frustrated too, but you see her jaw clench.",
     "ask": "The inning break is short. What do you say?",
     "talk": "What has someone said after your mistake that actually helped? Who in your church or workplace could use encouragement this week?",
     "choices": {
      "build": {
       "label": "Sit by Marisol: “That throw happens to everyone. Your catch in the third saved us”",
       "impact": "Encouragement matters most right after a mistake, especially for someone still finding their place. You named something true she did well and treated the error as ordinary. She is more likely to play the next inning without fear, and to come back next week.",
       "next": "Next inning, cheer her name on a good play. After the game, tell her you’re glad she joined the team.",
       "close": "Encouragement often means reminding someone of what is still true."
      },
      "groan": {
       "label": "Groan with the others and say, “We really needed that out”",
       "impact": "Wanting to win is fine, even in a church league, and the throw did cost runs. But when longtime players pile on, a newcomer may quietly decide she doesn’t belong. The next inning gets tense, and next season she may not sign up.",
       "next": "Before the inning starts, go over and say, “Forget it. We’ll get those back.”",
       "close": "A team that builds up plays better and keeps its people."
      },
      "shout": {
       "label": "Call out, “Don’t worry about it,” from the other end of the dugout",
       "impact": "It’s well meant, and it beats groaning. But called out from a distance it sounds like a reflex, and it doesn’t answer the comment about rookies she just heard. She may still believe the groans more than you.",
       "next": "Walk over for a moment and name one real thing: “Your catch in the third saved us.”",
       "close": "Kind words land best up close."
      }
     }
    }
   }
  },
  {
   "id": "words-dramatic",
   "title": "Calling you dramatic",
   "place": "Kitchen · school night",
   "verse": {
    "ref": "Proverbs 12:18",
    "usfm": "PRO.12.18"
   },
   "text": "Your science fair volcano just cracked in half after three nights of work, and your eyes sting. Your older brother Rafa glances over. “Chill, you’re being so dramatic.” You know which comeback would hurt him most: the driving test he just failed.",
   "ask": "The words are right there. What do you say?",
   "alt": "In a kitchen, your older brother shrugs with a smirk while you stand tense over a broken project on the table.",
   "talk": "What comes out of your mouth when you feel hurt? How do you want your family to talk to each other when someone is upset?",
   "scene": {
    "bg": "home",
    "me": [
     "stung",
     "tense"
    ],
    "them": [
     [
      "k11",
      "smirk",
      "shrug"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "storm",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “Whatever,” and storm off to your room",
     "impact": "Walking away keeps the cruel comeback in your mouth, and that takes real self-control. But storming off leaves Rafa without a clue that he hurt you, and you carry the sting alone all evening.",
     "next": "Once you’ve cooled down, find Rafa and say, “When you called me dramatic, it really stung. I worked hard on that.”",
     "close": "Walking away is a start. Saying what hurt finishes it."
    },
    {
     "id": "true",
     "kind": "strong",
     "act": "calm",
     "to": 0,
     "label": "Take a breath and say, “I worked three nights on this. It’s not dramatic to be upset”",
     "impact": "You told the truth about what hurt without aiming at his sore spot. Rafa may not apologize right away, but calm words leave room for him to see what he missed. Bringing up the driving test would have turned one hurt into two.",
     "next": "If he softens, ask, “Can you hold this while the glue dries?” Later, tell God honestly how frustrating the night was.",
     "close": "Careless words cut. Honest, calm words can start healing."
    },
    {
     "id": "test",
     "kind": "risky",
     "act": "yell",
     "to": 0,
     "label": "Fire back the comeback about his failed driving test",
     "impact": "When you are hurt, hitting back can feel fair, even satisfying for a moment. But now there are two people stinging instead of one. The night turns into a fight, and nobody remembers the project that started it.",
     "next": "Go back and say, “I’m sorry about the driving test thing. I was upset about my project, and I took it out on you.”",
     "close": "Hurt people want to hurt back. You don’t have to."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your volcano for the science fair just cracked in half. You worked on it for three nights. Your eyes sting. Your big brother Rafa walks by and says, “Chill, you’re so dramatic.” You know a mean thing to say back about his driving test.",
     "ask": "The words are right there. What do you say?",
     "talk": "What do you say when you feel hurt? How do you want your family to talk when someone is upset?",
     "choices": {
      "storm": {
       "label": "Say, “Whatever,” and stomp off to your room",
       "impact": "Walking away stops you from saying something mean, and that is hard. But Rafa doesn’t know he hurt you. You carry the sad feeling alone all night.",
       "next": "When you feel calmer, tell Rafa, “It hurt when you called me dramatic.”",
       "close": "Walking away is a start. Saying what hurt finishes it."
      },
      "true": {
       "label": "Take a breath and say, “I worked three nights on this. I’m upset”",
       "impact": "You said what was true without trying to hurt him back. Rafa may not say sorry right away. But calm words give him room to understand.",
       "next": "Ask Rafa, “Can you help me hold this while the glue dries?” Later, tell God about your hard night.",
       "close": "Calm, honest words can help heal a hurt."
      },
      "test": {
       "label": "Say the mean thing about his driving test",
       "impact": "When you are hurt, hurting back can feel fair. But now two people feel bad, not one. It turns into a big fight.",
       "next": "Go back and say, “Sorry. I was upset about my project, not you.”",
       "close": "You can feel hurt without hurting back."
      }
     }
    },
    "early": {
     "title": "A big fuss",
     "place": "Kitchen · after school",
     "text": "Your clay volcano cracks in half. You worked so hard on it. You start to cry. Your big brother Rafa says you are making a big fuss. You want to say something mean back.",
     "ask": "What do you say to Rafa?",
     "talk": "What do you say when your feelings get hurt?",
     "choices": {
      "storm": {
       "label": "Say, “Whatever,” and stomp away",
       "impact": "You did not say the mean thing. That is good. But Rafa does not know you are hurt.",
       "next": "Later, tell Rafa, “That hurt my feelings.”",
       "close": "Tell people when they hurt you."
      },
      "true": {
       "label": "Breathe, then say, “I’m sad. I worked hard”",
       "impact": "You said the true thing. You did not say a mean thing. Now Rafa can understand.",
       "next": "Ask Rafa, “Will you help me fix it?”",
       "close": "Calm words help hurts get better."
      },
      "test": {
       "label": "Say something mean back to Rafa",
       "impact": "You are hurt, so you want to hurt back. But now Rafa is sad too. You both get mad.",
       "next": "Say, “Sorry. I was sad about my volcano.”",
       "close": "You can be hurt and still be kind."
      }
     }
    },
    "high": {
     "text": "Your robotics prototype for the showcase just snapped, three weeks of work in two pieces, and your eyes burn. Rafa, your older brother home from college, glances over from the fridge. “Relax, you’re being so dramatic.” You know what would hit back hardest: the internship he just got turned down for.",
     "ask": "The words are right there. What do you say?",
     "talk": "What tends to come out of you when you’re hurt? How would you like your family to handle each other on bad nights?",
     "choices": {
      "storm": {
       "label": "Say, “Whatever,” grab your stuff, and shut yourself in your room",
       "impact": "Leaving keeps the cruel comeback unsaid, and that takes real self-control. But slamming out leaves Rafa with no idea he hurt you, and it half proves his point. You end up carrying the sting alone all night.",
       "next": "Once you’ve cooled off, find him and say, “That comment stung. I’ve put three weeks into this.”",
       "close": "Walking away is a start. Saying what hurt finishes it."
      },
      "true": {
       "label": "Breathe and say, “I’ve put three weeks into this. Being upset isn’t dramatic”",
       "impact": "You told the truth about the hurt without reaching for his sore spot. Rafa may not apologize right away, but calm words give him room to see what he missed. Going after the internship would have turned one wound into two.",
       "next": "If he softens, ask, “Can you hold this joint while the glue sets?” Later, tell God honestly how discouraging tonight was.",
       "close": "Careless words cut. Honest, calm ones can help heal."
      },
      "test": {
       "label": "Hit back with a comment about the internship he didn’t get",
       "impact": "When you’re hurting, hurting back can feel like justice for a second. But now there are two wounds instead of one, and the night becomes a fight that neither of you will remember started over a robot.",
       "next": "Go back and own it: “I’m sorry about the internship comment. I was upset about the project and took it out on you.”",
       "close": "Hurt people want to hurt back. You don’t have to."
      }
     }
    },
    "adult": {
     "place": "Kitchen · weeknight",
     "text": "You spent three evenings building a bookshelf for your daughter, and the side panel just split on the last screw. Your chest tightens. Rafa, your younger brother who is staying with you this month, says, “Relax, you’re being so dramatic.” You know exactly what would sting him back: the job he lost this spring.",
     "ask": "The words are right there. What do you say?",
     "talk": "What comes out of you when you are hurt or exhausted? How do you want your household to speak on hard nights?",
     "choices": {
      "storm": {
       "label": "Say, “Whatever,” and leave the room before you say something worse",
       "impact": "Leaving keeps the cruel comeback unsaid, and that is real self-control. But walking out leaves Rafa with no idea he hurt you, and the tension follows you both into the evening. You carry the sting alone.",
       "next": "Once you’ve cooled off, find him and say, “That comment stung. I put a lot into this.”",
       "close": "Walking away is a start. Saying what hurt finishes it."
      },
      "true": {
       "label": "Breathe and say, “I put three evenings into this. I’m allowed to be upset”",
       "impact": "You told the truth about the hurt without reaching for his sore spot. Rafa may not apologize right away, but calm words give him room to notice what he missed. Bringing up the job would have turned one wound into two, in a house you share.",
       "next": "If he softens, ask, “Can you hold this while I clamp it?” Later, tell God honestly how worn out you feel.",
       "close": "Careless words cut. Honest, calm ones can help heal."
      },
      "test": {
       "label": "Hit back with a comment about the job he lost",
       "impact": "When you are tired and hurt, hitting back can feel like simple fairness. But now there are two wounds instead of one, he is already fragile, and the household spends days walking on eggshells over a bookshelf.",
       "next": "Go back and own it: “I’m sorry about the job comment. I was frustrated and took it out on you.”",
       "close": "Hurt people want to hurt back. You don’t have to."
      }
     }
    }
   }
  },
  {
   "id": "words-guessing",
   "title": "Why did they stop coming?",
   "place": "Church lobby · after service",
   "verse": {
    "ref": "Proverbs 16:28",
    "usfm": "PRO.16.28"
   },
   "text": "Hannah’s family hasn’t been at church in a month. In the lobby after service, your friend Brielle leans in close. “I heard something happened with her parents,” she whispers. “What do you think it is?” You don’t know anything, but a few guesses jump into your mind.",
   "ask": "Brielle wants your guess. What do you say?",
   "alt": "In a church lobby, a girl with two buns whispers behind her hand while you stand beside her, uneasy.",
   "talk": "Why do you think guessing about people is so tempting? How could your church show someone they are missed?",
   "adult": "pastor",
   "scene": {
    "bg": "church",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k8",
      "curious",
      "mouthCover"
     ]
    ]
   },
   "choices": [
    {
     "id": "guess",
     "kind": "risky",
     "act": "giveIn",
     "label": "Lean in and share your guess about what happened",
     "impact": "Being curious is normal, and sharing a guess can make you feel close to a friend. But a guess passed along often becomes a story people believe. If it reaches Hannah, she might feel too embarrassed to come back at all.",
     "next": "Take it back with Brielle now: “Actually, I don’t know anything. Let’s not guess about her family.”",
     "close": "A guess said out loud can travel like a fact."
    },
    {
     "id": "shrug",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “I don’t know,” and go find your family",
     "impact": "You stayed out of it, and that’s good. But Brielle might keep guessing with the next person she sees, and nobody has done anything for Hannah, who may just be missing her church friends.",
     "next": "Next time, add one line that turns it around: “I don’t know, but I miss her. Want to write her a note?”",
     "close": "Staying out of gossip is good. Turning toward the person is better."
    },
    {
     "id": "miss",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “I don’t know, and I don’t want to guess. But I miss her. Want to make her a card?”",
     "impact": "You didn’t scold Brielle, and you didn’t feed the guessing. You turned the curiosity into something kind. A card tells Hannah she is missed, whatever is going on, and that is the opposite of gossip.",
     "next": "Ask Pastor Lin for an envelope, write the card together, and pray for Hannah’s family by name tonight.",
     "close": "Turn curious words into caring ones."
    }
   ],
   "levels": {
    "upper": {
     "text": "Hannah’s family has not been at church for a month. After service, your friend Brielle whispers, “I heard something happened with her parents. What do you think it is?” You don’t know anything. But some guesses pop into your head.",
     "ask": "Brielle wants your guess. What do you say?",
     "talk": "Why is guessing about people so tempting? How could your church show someone they are missed?",
     "choices": {
      "guess": {
       "label": "Lean in and tell Brielle your guess",
       "impact": "Being curious is normal. But a guess can turn into a story people believe. If Hannah hears it, she may feel too embarrassed to come back.",
       "next": "Take it back now: “Actually, I don’t know anything. Let’s not guess.”",
       "close": "A guess said out loud can spread like a fact."
      },
      "shrug": {
       "label": "Say, “I don’t know,” and go find your family",
       "impact": "You stayed out of it, and that is good. But Brielle may keep guessing with someone else. And nobody did anything kind for Hannah.",
       "next": "Next time, add, “But I miss her. Want to send her a note?”",
       "close": "Staying out of gossip is good. Caring for the person is better."
      },
      "miss": {
       "label": "Say, “I don’t want to guess. But I miss her. Want to make her a card?”",
       "impact": "You did not scold Brielle, and you did not guess. You turned the talk into something kind. A card tells Hannah she is missed.",
       "next": "Ask Pastor Lin for an envelope. Tonight, pray for Hannah’s family.",
       "close": "Turn curious words into caring ones."
      }
     }
    },
    "early": {
     "text": "Your friend Hannah has not come to church in a long time. Your friend Brielle whispers, “Why do you think she stopped coming?” You don’t know why.",
     "ask": "What do you say to Brielle?",
     "talk": "How can you show a friend you miss them?",
     "choices": {
      "guess": {
       "label": "Make up a guess about why",
       "impact": "You want to know why. But a made-up guess is not true. It could hurt Hannah’s feelings.",
       "next": "Say, “I don’t really know. Let’s not guess.”",
       "close": "Only say what you know is true."
      },
      "shrug": {
       "label": "Say, “I don’t know,” and walk away",
       "impact": "You did not guess. That is good. But Hannah still feels far away and alone.",
       "next": "Say, “I miss her. Let’s draw her a card.”",
       "close": "Kind words help people feel missed."
      },
      "miss": {
       "label": "Say, “I miss her. Let’s make her a card!”",
       "impact": "You did not guess about Hannah. You thought of a kind thing to do. A card can make her smile.",
       "next": "Ask Pastor Lin to help send it. Pray for Hannah tonight.",
       "close": "Turn wondering into caring."
      }
     }
    },
    "high": {
     "place": "Youth room · Wednesday night",
     "text": "Hannah used to be at youth group every week, and she hasn’t shown up in a month. Before worship starts, Brielle leans in. “Someone said there’s stuff going on with her parents,” she murmurs. “What do you think happened?” You don’t know a thing, but a couple of theories surface right away.",
     "ask": "Brielle wants your theory. What do you say?",
     "talk": "Why does guessing about other people feel so harmless while you’re doing it? What does it look like for a youth group to notice who is missing?",
     "choices": {
      "guess": {
       "label": "Lower your voice and offer your theory about what’s going on at her house",
       "impact": "Curiosity is human, and trading theories can feel like closeness, even concern. But a guess repeated twice becomes a story people treat as known. If it reaches Hannah, it might be the reason she never comes back.",
       "next": "Pull it back now: “Honestly, I don’t know anything. We shouldn’t guess about her family.”",
       "close": "A guess said out loud can travel like a fact."
      },
      "shrug": {
       "label": "Say, “No idea,” and head toward the front for worship",
       "impact": "You stayed out of it, and that counts. But Brielle may just take the question to someone else, and Hannah, who may simply be struggling, still hasn’t heard from anyone.",
       "next": "Next time, add the turn: “No idea, but I miss her. Want to text her together?”",
       "close": "Staying out of gossip is good. Turning toward the person is better."
      },
      "miss": {
       "label": "Say, “I don’t know, and I’d rather not guess. But I miss her. Let’s text her”",
       "impact": "You didn’t lecture Brielle, and you didn’t feed the guessing. You turned curiosity into contact. A message tells Hannah she is missed, whatever is happening, and that is the opposite of gossip.",
       "next": "Send something simple tonight, like “We miss you at youth. No pressure, just thinking of you.” Pray for her family by name.",
       "close": "Turn curious words into caring ones."
      }
     }
    },
    "adult": {
     "text": "Hannah and her husband have missed church for a month, after years of leading the welcome team. In the lobby after service, Brielle, who serves with you in the nursery, leans in. “I heard things are rough at home,” she says quietly. “What have you heard?” You have heard nothing, but a few guesses come to mind.",
     "ask": "Brielle wants your take. What do you say?",
     "talk": "Why does guessing about people sometimes feel like caring? How does your church notice and reach people who drift away?",
     "choices": {
      "guess": {
       "label": "Lower your voice and share what you’ve wondered about them",
       "impact": "Curiosity is human, and in church circles guessing can even sound like concern. But a guess repeated becomes a story people treat as known. If it reaches Hannah, it may be the very thing that keeps her family from coming back.",
       "next": "Pull it back now: “Honestly, I don’t know anything. I shouldn’t have guessed.”",
       "close": "A guess said out loud can travel like a fact."
      },
      "shrug": {
       "label": "Say, “I haven’t heard anything,” and excuse yourself to the coffee table",
       "impact": "You stayed out of it, which matters. But Brielle may take the question to the next person, and Hannah’s family, who may simply be worn out, still hasn’t heard from anyone who misses them.",
       "next": "Next time, add the turn: “I haven’t heard, but I miss them. Let’s reach out.”",
       "close": "Staying out of gossip is good. Turning toward the person is better."
      },
      "miss": {
       "label": "Say, “I don’t know, and I’d rather not guess. But I miss them. Let’s call her this week”",
       "impact": "You didn’t lecture Brielle, and you didn’t feed the guessing. You turned curiosity into care. A call tells Hannah her family is missed, whatever they’re facing, and lets her share only what she chooses.",
       "next": "Call or bring a meal this week, with no questions. Let Pastor Lin know the family may need support.",
       "close": "Turn curious words into caring ones."
      }
     }
    }
   }
  },
  {
   "id": "words-song",
   "title": "Be honest, is it good?",
   "place": "Inés’s room · Thursday evening",
   "verse": {
    "ref": "Proverbs 24:26",
    "usfm": "PRO.24.26"
   },
   "text": "Your friend Inés wrote a song for the talent show and just played it for you on her keyboard. The chorus is catchy, but the verses ramble and the ending fizzles out. She turns around, eyes bright. “Be honest. Is it good enough?” Auditions are Friday.",
   "ask": "Inés is waiting for your answer. What do you say?",
   "alt": "In a bedroom at night, a girl with long dark hair asks you something hopefully while you rub the back of your neck.",
   "talk": "When has someone told you a hard truth in a kind way? Is it harder for you to be honest or to be kind?",
   "scene": {
    "bg": "room",
    "me": [
     "nervous",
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
     "id": "both",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Say, “The chorus is so catchy. The verses lose me a little. Want to work on them together?”",
     "impact": "You started with something you truly liked, told the truth about what isn’t working, and offered help. Inés might feel a small sting, but she now has a few days to make it better instead of finding out at auditions.",
     "next": "Sit down with her and try trimming one verse. Tell her which line is your favorite so she keeps it.",
     "close": "An honest answer given kindly is a gift between friends."
    },
    {
     "id": "perfect",
     "kind": "risky",
     "act": "lie",
     "to": 0,
     "label": "Smile and say, “It’s perfect. Don’t change a thing”",
     "impact": "You don’t want to hurt her, and she looks so hopeful. But if the judges notice the problems, Inés may wonder why you didn’t tell her. The next time she asks for your opinion, she might not trust your answer.",
     "next": "It’s not too late. Text her tonight: “I’ve been thinking about the song. Can I share one idea for the verses?”",
     "close": "Kind words still need to be true words."
    },
    {
     "id": "blunt",
     "kind": "mixed",
     "act": "honest",
     "to": 0,
     "label": "Tell her straight out that the verses are boring and the ending doesn’t work",
     "impact": "You told the truth, and she did ask for it. But blunt words with no warmth can crush the part of her that wanted to try. She may hear only the flaws and give up, even though the chorus is really good.",
     "next": "Add what you left out: “Sorry, that came out harsh. The chorus is great. I just think the verses could be shorter.”",
     "close": "Truth lands better wrapped in kindness."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friend Inés wrote a song for the talent show. She just played it for you on her keyboard. The chorus is catchy, but the rest is long and the ending is weak. “Be honest,” she says. “Is it good?”",
     "ask": "Inés is waiting. What do you say?",
     "talk": "When has someone told you a hard truth kindly? Is it harder for you to be honest or to be kind?",
     "choices": {
      "both": {
       "label": "Say, “I love the chorus. The middle is long. Want help with it?”",
       "impact": "You started with something you liked. Then you told the truth and offered help. Inés may feel a little sting. But now she has time to fix it before the show.",
       "next": "Sit with her and try making one part shorter. Tell her your favorite line.",
       "close": "Honest words said kindly are a gift to a friend."
      },
      "perfect": {
       "label": "Smile and say, “It’s perfect. Don’t change anything”",
       "impact": "You don’t want to hurt her, and she looks so hopeful. But if the show goes badly, she may wonder why you didn’t tell her. Next time, she may not trust what you say.",
       "next": "Tonight, call her: “Can I share one idea about the song?”",
       "close": "Kind words still need to be true."
      },
      "blunt": {
       "label": "Tell her straight out that the song is kind of boring",
       "impact": "You told the truth, and that matters. But blunt words can make someone want to quit. Inés may hear only the bad part and miss that the chorus is great.",
       "next": "Try again: “Sorry, that was harsh. I love the chorus. The middle could be shorter.”",
       "close": "Truth works better with kindness wrapped around it."
      }
     }
    },
    "early": {
     "place": "Inés’s house · after school",
     "text": "Your friend Inés made up a song for the class show. She sings it for you. Some parts are fun. Some parts are too long. “Do you like it?” she asks.",
     "ask": "What do you tell Inés?",
     "talk": "How can you tell the truth in a kind way?",
     "choices": {
      "both": {
       "label": "Say, “I love the start! Can we make it shorter?”",
       "impact": "You said a true, kind thing first. Then you gave a helpful idea. Inés can make her song even better.",
       "next": "Sing it with her. Help pick the best parts.",
       "close": "Kind and true words help friends."
      },
      "perfect": {
       "label": "Say, “It’s perfect,” even though it is not",
       "impact": "You did not want to hurt her. But it is not true. Now Inés does not get to fix it.",
       "next": "Say, “Can I help make it even better?”",
       "close": "Kind words should be true words."
      },
      "blunt": {
       "label": "Tell her it is too long and boring",
       "impact": "You told the truth. But the words were not kind. Inés feels sad and wants to stop.",
       "next": "Say, “Sorry. I really like the start.”",
       "close": "Say true things in a kind way."
      }
     }
    },
    "high": {
     "text": "Inés has been writing an original song for the spring showcase, and she just played it for you. The chorus is genuinely catchy, but the verses wander and the bridge never lands. She spins around on the piano bench. “Be honest. Is it ready?” Auditions are Friday.",
     "ask": "Inés is waiting. What do you say?",
     "talk": "Who in your life tells you the truth kindly? Do you lean more toward being honest or being nice, and what does that cost?",
     "choices": {
      "both": {
       "label": "Say, “That chorus is so catchy. The verses lose me a bit. Want to work on them together?”",
       "impact": "You led with something you meant, named what isn’t working, and offered your time. It might sting a little, but Inés now has a few days to tighten the song rather than learning the hard way in front of judges.",
       "next": "Sit at the piano with her and try trimming one verse. Point out your favorite line so she protects it.",
       "close": "An honest answer given kindly is a gift between friends."
      },
      "perfect": {
       "label": "Smile and tell her, “It’s perfect. Don’t touch it”",
       "impact": "You don’t want to deflate her when she’s this excited. But if the judges hear what you heard, she may wonder why you said nothing. The next time she asks your opinion, she may wonder whether it means anything.",
       "next": "It isn’t too late. Text her tonight: “Been thinking about your song. Can I share one idea on the verses?”",
       "close": "Kindness that isn’t true doesn’t help for long."
      },
      "blunt": {
       "label": "Tell her straight out that the verses drag and the bridge doesn’t work",
       "impact": "You were honest, and she did ask for that. But criticism without any warmth can crush the part of her that wanted to try. She may hear only the flaws and skip the audition, even though the chorus is strong.",
       "next": "Add what you left out: “That came out harsh. The chorus is great. I just think the verses could be tighter.”",
       "close": "Truth lands better wrapped in kindness."
      }
     }
    },
    "adult": {
     "place": "Inés’s apartment · Thursday evening",
     "text": "Your friend Inés is giving the toast at her sister’s wedding on Saturday, and she just read you her draft. The opening story is lovely, but the middle is a long string of inside jokes and the ending trails off. She sets the paper down. “Be honest. Is it good?” You can tell she is nervous.",
     "ask": "Inés is waiting. What do you say?",
     "talk": "Who tells you the truth kindly when it matters? Do you lean more toward honesty or niceness, and what has that cost you?",
     "choices": {
      "both": {
       "label": "Say, “That opening story is lovely. The middle loses me a bit. Want to work on it together?”",
       "impact": "You led with something you meant, named what isn’t working, and offered your time. It may sting for a moment, but Inés now has two days to tighten the toast instead of watching a room full of guests lose the thread.",
       "next": "Sit with her and trim the inside jokes down to one. Tell her which line moved you so she keeps it.",
       "close": "An honest answer given kindly is a gift between friends."
      },
      "perfect": {
       "label": "Smile and say, “It’s perfect. Don’t change a word”",
       "impact": "You don’t want to add to her nerves, and she clearly worked hard on it. But if the toast drags on Saturday, she may wonder why you said nothing. The next time she asks for your honest opinion, it may count for less.",
       "next": "Call her tonight: “I’ve been thinking about the toast. Can I share one idea for the middle?”",
       "close": "Kindness that isn’t true doesn’t help for long."
      },
      "blunt": {
       "label": "Tell her plainly that the middle drags and the ending falls flat",
       "impact": "You were honest, and she did ask for it. But criticism with no warmth can rattle someone already nervous about speaking. She may hear only the flaws and walk into Saturday more anxious, forgetting that her opening is strong.",
       "next": "Add what you left out: “That came out harsh. The opening is lovely. I’d just shorten the middle.”",
       "close": "Truth lands better wrapped in kindness."
      }
     }
    }
   }
  },
  {
   "id": "words-impression",
   "title": "Mr. Haddad’s big project",
   "place": "School bus · ride home",
   "verse": {
    "ref": "Proverbs 11:12",
    "usfm": "PRO.11.12"
   },
   "text": "Mr. Haddad just assigned a huge history project, and the back of the bus is complaining. Then Darnell starts acting out how Mr. Haddad paces and waves his marker, and Yuki laughs so hard she snorts. Darnell grins at you. “Your turn. Do the marker thing.”",
   "ask": "Everyone is looking at you. What do you do?",
   "alt": "On a bus, a boy with a short fade acts something out while a girl with a bob laughs next to you.",
   "talk": "What’s the difference between complaining about a thing and making fun of a person? How do you want to be talked about when you’re not around?",
   "scene": {
    "bg": "bus",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k5",
      "cheeky",
      "half"
     ],
     [
      "k3",
      "laugh",
      "down"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "steer",
     "kind": "strong",
     "act": "ask",
     "label": "Laugh a little, then say, “Okay, but the project. Who wants to split up the research?”",
     "impact": "You didn’t lecture anyone, and you didn’t join the mocking. You steered the complaining back to the real problem, which is the project, not the person. Darnell and Yuki will probably move on, and you might even get a study group out of it.",
     "next": "Set up a time to work on it together. If the jokes come back, try, “He’s actually pretty fair. Let’s just get it done.”",
     "close": "You can complain about a problem without tearing down a person."
    },
    {
     "id": "join",
     "kind": "risky",
     "act": "joke",
     "label": "Jump in with your best impression of Mr. Haddad",
     "impact": "It feels great to make the whole back of the bus laugh, and the project really is a lot. But now the jokes are about a person, not a project. Jokes like that spread, and they make it harder to see Mr. Haddad as someone trying to help you.",
     "next": "Next time it starts, change the topic: “Okay, enough. Who’s doing the timeline part?”",
     "close": "Sometimes the wise thing is to hold your tongue."
    },
    {
     "id": "tune",
     "kind": "mixed",
     "act": "ignore",
     "label": "Shake your head, put in your earbuds, and look out the window",
     "impact": "You didn’t join in, and that matters. But Darnell and Yuki may read your silence as okay, and the mocking keeps rolling. Quietly stepping back protects you, but it doesn’t change the conversation.",
     "next": "Before your stop, try one light line: “He gave us an extra week, though. Let’s split it up.”",
     "close": "Not joining in is a start. A kind word can turn it around."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mr. Haddad gave the class a big history project. On the bus home, everyone complains. Then Darnell starts acting out how Mr. Haddad waves his marker. Yuki laughs so hard she snorts. Darnell grins at you. “Your turn!”",
     "ask": "Everyone is looking at you. What do you do?",
     "talk": "What is the difference between complaining about something and making fun of someone?",
     "choices": {
      "steer": {
       "label": "Laugh a little, then say, “Okay, but who wants to work on the project together?”",
       "impact": "You did not lecture anyone, and you did not join the teasing. You turned the talk back to the project, not the person. You might even get a study group.",
       "next": "Pick a time to meet. If the jokes start again, say, “He’s pretty fair. Let’s just get it done.”",
       "close": "You can complain about a problem without putting down a person."
      },
      "join": {
       "label": "Jump in with your best Mr. Haddad act",
       "impact": "Making everyone laugh feels great, and the project is a lot. But now the jokes are about a person. They make it harder to see that he is trying to help you.",
       "next": "Next time, change the topic: “Okay, enough. Who wants to do the map part?”",
       "close": "Sometimes the wise thing is to hold your tongue."
      },
      "tune": {
       "label": "Shake your head and look out the window",
       "impact": "You did not join in, and that is good. But Darnell and Yuki may think it is okay. The teasing keeps going.",
       "next": "Before your stop, say, “He did give us an extra week. Let’s work together.”",
       "close": "Not joining in is a start. A kind word can turn it around."
      }
     }
    },
    "early": {
     "title": "Mr. Haddad’s homework",
     "place": "School bus · going home",
     "text": "Mr. Haddad gave a lot of homework. On the bus, kids are grumpy. Darnell copies how Mr. Haddad talks. Yuki laughs. “Your turn!” says Darnell.",
     "ask": "Darnell looks at you. What do you do?",
     "talk": "How do you want people to talk about you?",
     "choices": {
      "steer": {
       "label": "Say, “Let’s do the homework together!”",
       "impact": "You did not make fun of Mr. Haddad. You thought of a better idea. Now you have homework buddies.",
       "next": "Pick a time to do it. Say, “Mr. Haddad is nice.”",
       "close": "Talk about people in kind ways."
      },
      "join": {
       "label": "Copy Mr. Haddad too, to make kids laugh",
       "impact": "Making kids laugh is fun. But now you are making fun of Mr. Haddad. That is not kind to him.",
       "next": "Next time, say, “Let’s talk about something else.”",
       "close": "Use kind words, even about grown-ups."
      },
      "tune": {
       "label": "Look out the window and say nothing",
       "impact": "You did not join in. That is good. But the kids keep making fun of him.",
       "next": "Say, “Mr. Haddad is nice. Let’s stop.”",
       "close": "A kind word can change the talk."
      }
     }
    },
    "high": {
     "place": "Team bus · away game",
     "text": "Mr. Haddad just assigned a monster research paper, and the back of the team bus is griping about it. Then Darnell launches into an impression of Mr. Haddad pacing and stabbing the air with his marker, and Yuki is crying laughing. Darnell points at you. “You do it better. Go.”",
     "ask": "Everyone is looking at you. What do you do?",
     "talk": "Where is the line for you between venting about something and tearing someone down? How would you want to be talked about when you’re not in the room?",
     "choices": {
      "steer": {
       "label": "Laugh, then say, “Okay, but real talk, who wants to split the research?”",
       "impact": "You didn’t lecture anyone and you didn’t add to the mocking. You steered the complaining back to the actual problem, the paper, not the person. The bit probably fades on its own, and you might walk off with a study group.",
       "next": "Set a time to work on it together. If it starts again, try, “He’s honestly pretty fair. Let’s just knock it out.”",
       "close": "You can complain about a problem without tearing down a person."
      },
      "join": {
       "label": "Lean into the aisle and give them your best Mr. Haddad",
       "impact": "Owning the back of the bus feels great, and the paper really is a lot. But now the jokes are about a person, not an assignment. Bits like that spread, and they make it harder to see Mr. Haddad as someone actually trying to teach you.",
       "next": "Next time it starts, pivot: “Okay, enough. Who’s doing sources?”",
       "close": "Sometimes wisdom sounds like holding your tongue."
      },
      "tune": {
       "label": "Shake your head, put your earbuds in, and stare out the window",
       "impact": "You didn’t join in, and that’s worth something. But Darnell and Yuki may take your silence as approval, and the bit keeps rolling. Pulling back protects you without changing the conversation.",
       "next": "Before you get off, try one light line: “He did give us an extra week, though. Let’s split it up.”",
       "close": "Not joining in is a start. A kind word can turn it around."
      }
     }
    },
    "adult": {
     "title": "The new system",
     "place": "Company shuttle · Monday morning",
     "text": "Your manager, Mr. Haddad, announced a new reporting system on Friday, and your coworkers on the shuttle are complaining about it. Then Darnell starts imitating the way Mr. Haddad paces in meetings, and Yuki laughs so hard she wipes her eyes. Darnell nudges you. “You do him better than I do.”",
     "ask": "Everyone is looking at you. What do you do?",
     "talk": "Where is the line for you between venting about work and tearing someone down? How would you want to be spoken of when you are not in the room?",
     "choices": {
      "steer": {
       "label": "Laugh, then say, “Okay, but honestly, what would make this new system work?”",
       "impact": "You didn’t lecture anyone, and you didn’t add to the mocking. You turned the complaining back toward the actual problem, the system, not the man. The impressions will likely fade, and the group might bring a useful idea to the next meeting.",
       "next": "Jot down the best ideas and offer to bring them to Mr. Haddad. If it starts again, try, “He’s been fair with us. Let’s give it a few weeks.”",
       "close": "You can complain about a problem without tearing down a person."
      },
      "join": {
       "label": "Give the shuttle your best impression of Mr. Haddad",
       "impact": "Getting the whole shuttle laughing feels good, and the new system really is a headache. But now the jokes are about a person. Office impressions tend to travel, and they make it harder for everyone, you included, to work well with him.",
       "next": "Next time it starts, pivot: “Okay, enough of him. What part of the system is actually the problem?”",
       "close": "Sometimes wisdom sounds like holding your tongue."
      },
      "tune": {
       "label": "Smile thinly, put your earbuds in, and look out the window",
       "impact": "You didn’t join in, and that matters. But your coworkers may read the silence as agreement, and the joke keeps rolling. Stepping back protects your own conscience without changing the conversation.",
       "next": "Before you arrive, add one fair line: “He did ask for feedback, though. Let’s actually give it.”",
       "close": "Not joining in is a start. A kind word can turn it around."
      }
     }
    }
   }
  },
  {
   "id": "words-tablet",
   "title": "Grandma and the camera",
   "place": "Grandma’s kitchen · Saturday afternoon",
   "verse": {
    "ref": "Proverbs 16:24",
    "usfm": "PRO.16.24"
   },
   "text": "Grandma got a tablet so she can video call your cousins, and she has asked you how to open the camera four times. Your friends are waiting at the park. She sighs and sets it down. “I’m just too old for all this,” she says quietly. Your foot is tapping.",
   "ask": "Grandma holds the tablet out again. What do you say?",
   "alt": "In a kitchen, your grandma sadly holds out a tablet while you sit at the table beside her.",
   "talk": "Who in your family is learning something hard right now? What words help you keep going when you feel slow?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "grandma",
      "sad",
      "offer",
      "phone"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "grab",
     "kind": "risky",
     "act": "grab",
     "label": "Sigh, take the tablet, and do it yourself fast: “Here, it’s easy”",
     "impact": "You want to help, and doing it yourself is quicker. But “it’s easy” can make Grandma feel even more behind, and she still doesn’t know how. Next time she may not ask, and she may stop calling your cousins.",
     "next": "Hand it back and slow down: “Sorry, Grandma. Let’s do it together. You press the camera button.”",
     "close": "Fast help is not always kind help."
    },
    {
     "id": "note",
     "kind": "mixed",
     "act": "write",
     "label": "Say, “You’re doing fine,” and write the steps on a sticky note before you leave",
     "impact": "Your words are kind, and a sticky note is actually useful. But you’re halfway out the door, and Grandma might still feel like a bother. “You’re doing fine” lands softer when you stay a minute.",
     "next": "Before you go, watch her do it once on her own and cheer: “See? You’ve got it.”",
     "close": "Kind words mean more when you stay to say them."
    },
    {
     "id": "together",
     "kind": "strong",
     "act": "help",
     "to": 0,
     "label": "Pull your chair closer: “You’re not too old. You already did the hard part. Show me which button”",
     "impact": "You gently pushed back on what she said about herself, and you let her press the buttons. Kind words can lift an older person as much as a kid. She learns it for real, and your cousins might get a call tonight.",
     "next": "Text your friends that you’ll be ten minutes late. Then have Grandma call you from the other room for practice.",
     "close": "Gentle words can be sweet as honey to someone who feels slow."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma got a tablet to video call your cousins. She has asked you four times how to open the camera. Your friends are waiting at the park. Grandma sighs. “I’m just too old for this,” she says quietly.",
     "ask": "Grandma holds the tablet out again. What do you say?",
     "talk": "Who in your family is learning something hard? What words help you when you feel slow?",
     "choices": {
      "grab": {
       "label": "Sigh, take the tablet, and do it fast: “Here, it’s easy”",
       "impact": "You want to help, and doing it yourself is faster. But “it’s easy” can make Grandma feel more behind. And she still does not know how.",
       "next": "Hand it back: “Sorry, Grandma. Let’s do it together. You press the button.”",
       "close": "Fast help is not always kind help."
      },
      "note": {
       "label": "Say, “You’re doing fine,” and write the steps on a note before you go",
       "impact": "Your words are kind, and the note helps. But you are halfway out the door. Grandma may still feel like she is a bother.",
       "next": "Watch her try it once before you leave, and cheer: “You did it!”",
       "close": "Kind words mean more when you stay to say them."
      },
      "together": {
       "label": "Sit closer and say, “You’re not too old. Show me which button you think it is”",
       "impact": "You told Grandma something kinder about herself. Then you let her press the buttons. She really learns it, and she can call your cousins tonight.",
       "next": "Tell your friends you will be ten minutes late. Have Grandma practice calling you.",
       "close": "Kind words are sweet, like honey."
      }
     }
    },
    "early": {
     "text": "Grandma has a new tablet. She wants to call your cousins. She can’t find the camera. “I’m too old for this,” she says. You want to go play.",
     "ask": "Grandma looks at you. What do you say?",
     "talk": "Who do you know who is learning something new?",
     "choices": {
      "grab": {
       "label": "Take it and do it fast for her",
       "impact": "You want to help. But Grandma does not learn how. She may feel sad and slow.",
       "next": "Give it back. Say, “Let’s do it together.”",
       "close": "Slow help can be kind help."
      },
      "note": {
       "label": "Say, “You’re doing good,” and run outside",
       "impact": "Your words are kind. But you left fast. Grandma still can’t find the camera.",
       "next": "Stay one more minute. Watch her try it.",
       "close": "Kind words mean more when you stay."
      },
      "together": {
       "label": "Sit by her and say, “You can do it!”",
       "impact": "Grandma feels better. You show her slowly. She may find the camera all by herself.",
       "next": "Clap for her. Then call your cousins together.",
       "close": "Kind words are sweet like honey."
      }
     }
    },
    "high": {
     "text": "Grandma bought a tablet to video call the cousins, and she has asked you how to open the camera four times in twenty minutes. Your friends are at the lake, texting you to hurry. She sets it down and sighs. “I’m just too old for all of this,” she says quietly. Your knee is bouncing.",
     "ask": "Grandma holds the tablet out again. What do you say?",
     "talk": "Who in your life is learning something hard right now? What kind of words actually help you when you feel behind?",
     "choices": {
      "grab": {
       "label": "Sigh, take the tablet, and do it yourself in three taps: “See? It’s easy”",
       "impact": "You do want to help, and doing it yourself is faster. But “it’s easy” confirms what she just said about being too old, and she still doesn’t know how. She may quietly stop asking, and stop calling the cousins too.",
       "next": "Hand it back and slow down: “Sorry, Grandma. That was rushed. You drive, and I’ll walk you through it.”",
       "close": "Fast help is not always kind help."
      },
      "note": {
       "label": "Say, “You’re doing fine,” jot the steps on a sticky note, and head for the door",
       "impact": "The words are kind, and the note is genuinely useful. But you’re leaving as you say it, and Grandma may still feel like an interruption. “You’re doing fine” lands better from someone who stays one more minute.",
       "next": "Before you go, watch her do it once alone and tell her, “See? You’ve got it.”",
       "close": "Kind words mean more when you stay to say them."
      },
      "together": {
       "label": "Scoot closer: “You’re not too old. You already did the hard part. Show me which button”",
       "impact": "You gently pushed back on what she said about herself and let her do the tapping. Gracious words land on a grandparent the same way they land on anyone. She learns it for real, and the cousins might get a call tonight.",
       "next": "Text your friends that you’ll be fifteen minutes late. Then have her call you from the porch for practice.",
       "close": "Gracious words are sweet as honey to someone who feels slow."
      }
     }
    },
    "adult": {
     "text": "Your grandmother just got a tablet so she can see the great-grandkids on video, and she has asked you how to open the camera four times. You stopped by on your lunch break and need to be back at work in twenty minutes. She sets it down. “I’m just too old for all this,” she says quietly. You glance at the clock.",
     "ask": "Grandma holds the tablet out again. What do you say?",
     "talk": "Who in your life is learning something that makes them feel slow? What words help you when you feel behind?",
     "choices": {
      "grab": {
       "label": "Take the tablet, do it in three taps, and say, “See? It’s easy”",
       "impact": "You do want to help, and with twenty minutes left, doing it yourself is efficient. But “it’s easy” confirms the very thing she just said about herself, and she still can’t do it alone. She may stop asking, and stop calling.",
       "next": "Hand it back and slow down: “Sorry, Grandma, I rushed. You tap, and I’ll talk you through it.”",
       "close": "Fast help is not always kind help."
      },
      "note": {
       "label": "Say, “You’re doing fine,” write the steps on a note, and grab your keys",
       "impact": "The words are kind, and the note is genuinely useful. But you say it on the way out, and she may still feel like a bother on your busy day. Reassurance lands better from someone who stays one more minute.",
       "next": "Before you leave, watch her do it once alone and say, “There. You’ve got it.”",
       "close": "Kind words mean more when you stay to say them."
      },
      "together": {
       "label": "Pull your chair closer: “You’re not too old. You did the hard part. Show me which button”",
       "impact": "You gently pushed back on what she believes about herself and let her do the tapping. Gracious words matter to the old as much as to the young. She learns it for real, and the great-grandkids might get a call tonight.",
       "next": "Text work that you may be five minutes late. Tonight, call her from your couch so she can practice answering.",
       "close": "Gracious words are sweet as honey to someone who feels slow."
      }
     }
    }
   }
  },
  {
   "id": "words-birthday",
   "title": "The forgotten birthday",
   "place": "School gate · Tuesday morning",
   "verse": {
    "ref": "Psalm 141:3",
    "usfm": "PSA.141.3"
   },
   "text": "Yesterday was your birthday, and Amira, your closest friend, didn’t say a word. No message, no card. Now she runs up to you at the gate, smiling and talking about a movie she saw. Your throat tightens, and a cold, sarcastic line is ready to go.",
   "ask": "Amira says, “Hi!” What do you say?",
   "alt": "At a school gate, a girl in a hijab waves happily while you stand with your arms crossed.",
   "talk": "What do you usually do with hurt feelings: say them, hide them, or throw them? Who could you tell when someone you love lets you down?",
   "scene": {
    "bg": "gate",
    "me": [
     "hurt",
     "crossed"
    ],
    "them": [
     [
      "k6",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "cold",
     "kind": "risky",
     "act": "ignore",
     "label": "Make a cold, sarcastic comment and walk right past her",
     "impact": "Your hurt is real, and it makes sense to want her to feel some of it. But sarcasm hides the actual message. Amira might feel stung and confused without ever learning what she forgot, and the day could turn into a fight.",
     "next": "Find her at lunch and start over: “Sorry I was cold. I was hurt because yesterday was my birthday.”",
     "close": "Sarcasm hides what you really mean."
    },
    {
     "id": "say",
     "kind": "strong",
     "act": "honest",
     "label": "Take a breath and say, “Hey. Yesterday was my birthday, and it hurt that you forgot”",
     "impact": "You told her the real thing, plainly, without trying to make her squirm. Most friends feel awful when they realize, and Amira might apologize right away. Saying it honestly gives the friendship a chance to heal instead of quietly cracking.",
     "next": "If she says sorry, let it be enough: “Thanks. I really missed hearing from you.” Then let her make it up to you in some small way.",
     "close": "Guarding your words doesn’t mean hiding your hurt."
    },
    {
     "id": "pray",
     "kind": "mixed",
     "act": "pray",
     "label": "Say a flat “hi,” silently ask God to guard your mouth, and keep the hurt to yourself",
     "impact": "Asking God for help with your words was wise, and you didn’t lash out. But keeping the hurt hidden all day means Amira feels the chill without knowing why. Friends can’t fix what they don’t know about.",
     "next": "Before the day ends, say it simply: “Can I tell you something? I was sad you forgot my birthday.”",
     "close": "Prayer can guard your words. Then honest words can do their part."
    }
   ],
   "levels": {
    "upper": {
     "text": "Yesterday was your birthday. Your best friend Amira didn’t say a word. No card, no call. Now she runs up at the school gate, smiling and chatting. Your throat feels tight. A cold, mean comment is ready to come out.",
     "ask": "Amira says, “Hi!” What do you say?",
     "talk": "What do you do with hurt feelings: say them, hide them, or throw them at someone?",
     "choices": {
      "cold": {
       "label": "Make a cold, sarcastic comment and walk past her",
       "impact": "Your hurt is real, and you want her to feel it too. But sarcasm hides what you really mean. Amira may feel hurt and confused, and never know what she forgot.",
       "next": "At lunch, try again: “Sorry I was cold. I was sad because yesterday was my birthday.”",
       "close": "Sarcasm hides what you really mean."
      },
      "say": {
       "label": "Take a breath and say, “Yesterday was my birthday. It hurt that you forgot”",
       "impact": "You told her the true thing, simply. Most friends feel bad when they find out. Amira may say sorry right away, and the friendship can heal.",
       "next": "If she says sorry, say, “Thanks. I missed hearing from you.” Let that be enough.",
       "close": "You can guard your words and still say how you feel."
      },
      "pray": {
       "label": "Say a flat “hi,” ask God to help you stay calm, and keep the hurt inside",
       "impact": "Asking God for help was wise, and you did not lash out. But Amira may feel something is wrong without knowing why. Hurt feelings grow when they stay hidden.",
       "next": "Before the day ends, say, “Can I tell you something? I was sad you forgot.”",
       "close": "Prayer helps you stay calm. Then honest words can help too."
      }
     }
    },
    "early": {
     "text": "Yesterday was your birthday. Your friend Amira forgot. Now she runs up to you. She is smiling. You feel sad and mad.",
     "ask": "Amira says, “Hi!” What do you say?",
     "talk": "What can you do with a hurt feeling?",
     "choices": {
      "cold": {
       "label": "Say something mean and walk past her",
       "impact": "You feel hurt, so you want to hurt back. But Amira does not know why you are mad. Now she feels bad too.",
       "next": "Say, “Sorry. I was sad. Yesterday was my birthday.”",
       "close": "Mean words hide how you really feel."
      },
      "say": {
       "label": "Say, “It was my birthday. I felt sad you forgot”",
       "impact": "You said the true thing. You did not say mean words. Amira may say sorry and hug you.",
       "next": "Say, “Thank you for saying sorry.” Then play together.",
       "close": "You can tell a friend you feel sad."
      },
      "pray": {
       "label": "Pray quietly and keep the sad inside",
       "impact": "Praying helped you stay calm. That is good. But the sad feeling stays inside you. Amira does not know.",
       "next": "Later, tell her, “I felt sad you forgot my birthday.”",
       "close": "God helps you. Friends can help too."
      }
     }
    },
    "high": {
     "place": "School parking lot · Tuesday morning",
     "text": "Yesterday was your birthday, and Amira, your closest friend since sixth grade, said nothing. No text, no post, not even a late message. Now she jogs up to you in the parking lot before first period, smiling and talking about her weekend. Your throat tightens, and a cold, sarcastic line is loaded.",
     "ask": "Amira says, “Hey!” What do you say?",
     "talk": "When you’re hurt, do you tend to say it, swallow it, or throw it? Who do you trust enough to tell when they let you down?",
     "choices": {
      "cold": {
       "label": "Fire off a cold, sarcastic comment and keep walking",
       "impact": "The hurt is real, and part of you wants her to feel a fraction of it. But sarcasm buries the actual message. Amira may feel stung and baffled without learning what she missed, and a forgotten birthday becomes a real falling-out.",
       "next": "Find her at lunch and reset: “Sorry I was cold this morning. I was hurt because yesterday was my birthday.”",
       "close": "Sarcasm hides what you actually mean."
      },
      "say": {
       "label": "Breathe and say, “Hey. Yesterday was my birthday, and honestly it hurt that you forgot”",
       "impact": "You said the real thing directly, without trying to make her squirm. Most friends are mortified when they realize, and Amira will likely apologize. Honesty gives the friendship a way to heal instead of developing a quiet crack.",
       "next": "If she apologizes, let it land: “Thanks. I really missed hearing from you.” Then let her make it up to you, even in a small way.",
       "close": "Guarding your words doesn’t mean hiding your hurt."
      },
      "pray": {
       "label": "Give her a flat “hey,” pray for God to guard your mouth, and keep the hurt to yourself",
       "impact": "Asking God to guard your words was wise, and you didn’t lash out. But Amira will probably feel the chill without knowing its cause, and hurt that stays hidden tends to grow. A friend can’t repair something she doesn’t know is broken.",
       "next": "Before the day ends, say it simply: “Can I tell you something? I was hurt you forgot my birthday.”",
       "close": "Prayer can guard your words. Then honest words can do their part."
      }
     }
    },
    "adult": {
     "place": "Office entrance · Tuesday morning",
     "text": "Yesterday was your birthday, and Amira, your closest friend for fifteen years, didn’t call or text. You caught yourself checking your phone all evening. Now she meets you at the entrance of the building where you both work, smiling and chatting about her weekend. Your jaw tightens, and a cold, sarcastic line is ready.",
     "ask": "Amira says, “Morning!” What do you say?",
     "talk": "When you are hurt, do you tend to say it, swallow it, or throw it? Who in your life deserves to hear it when they have let you down?",
     "choices": {
      "cold": {
       "label": "Make a cold, sarcastic remark and head for the elevator",
       "impact": "The hurt is real, and after fifteen years it is fair to expect better. But sarcasm buries the actual message. Amira may feel stung and baffled without ever learning what she missed, and a forgotten birthday can harden into real distance.",
       "next": "Call her at lunch and reset: “Sorry I was short this morning. I was hurt because yesterday was my birthday.”",
       "close": "Sarcasm hides what you actually mean."
      },
      "say": {
       "label": "Breathe and say, “Hey. Yesterday was my birthday, and honestly, it hurt not to hear from you”",
       "impact": "You said the real thing directly, without trying to make her squirm. Most friends are mortified when they realize, and Amira will likely apologize. Honesty gives a long friendship the chance to heal instead of quietly cooling.",
       "next": "If she apologizes, let it be enough: “Thanks. I just really missed you.” Then let her make it up to you, even in a small way.",
       "close": "Guarding your words doesn’t mean hiding your hurt."
      },
      "pray": {
       "label": "Give her a polite “morning,” pray for a guard on your mouth, and keep the hurt to yourself",
       "impact": "Asking God to guard your words was wise, and you didn’t lash out. But Amira will probably sense the distance without knowing why, and hurt that stays hidden tends to grow. A friend can’t repair what she doesn’t know is broken.",
       "next": "Before the week is out, say it simply: “Can I tell you something? I was hurt you missed my birthday.”",
       "close": "Prayer can guard your words. Then honest words can do their part."
      }
     }
    }
   }
  },
  {
   "id": "words-dinner",
   "title": "Rice and beans again",
   "place": "Kitchen table · weeknight",
   "verse": {
    "ref": "Proverbs 12:25",
    "usfm": "PRO.12.25"
   },
   "text": "Mom worked late again and just set out reheated rice and beans for the third night in a row. Your little brother Teo groans loudly. Mom sits down slowly and rubs her eyes. You were hoping for something different too, and a complaint is halfway out.",
   "ask": "Mom looks really tired. What do you say?",
   "alt": "At a kitchen table, your mom sits rubbing her neck while a boy with hair puffs pouts beside you.",
   "talk": "Who in your home works hard for you without being thanked much? What kind words could you say to them this week?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "down"
    ],
    "them": [
     [
      "mom",
      "down",
      "neck"
     ],
     [
      "k7",
      "pout",
      "crossed"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "thanks",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Say, “Thanks for dinner, Mom. You worked so long today,” and nudge Teo to say it too",
     "impact": "You noticed Mom instead of the food. A kind word can lift a heavy heart, and hearing thanks after a long day might change her whole evening. Teo might follow your lead, too.",
     "next": "After dinner, offer to clear the table and wash the dishes so she can rest for a few minutes.",
     "close": "A kind word can cheer a heavy heart."
    },
    {
     "id": "groan",
     "kind": "risky",
     "act": "giveIn",
     "to": 1,
     "label": "Groan along with Teo: “Rice and beans again?”",
     "impact": "Wanting something different is normal, and you’re tired of the same meal. But two complaints at once can make Mom feel like nothing she does is enough, right when she is running on empty.",
     "next": "Turn it around: “Sorry, Mom. Thanks for making dinner after such a long day.”",
     "close": "Complaining at the table can weigh down the person who cooked."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Don’t complain, but eat without a word and head to your room",
     "impact": "Holding in the complaint was kind, and Mom gets one less groan. But silence doesn’t tell her that her work mattered, and Teo’s groan is the only thing she heard about dinner.",
     "next": "Before you go, add one sentence: “Thanks, Mom. I know you’re tired.”",
     "close": "Not complaining is good. Saying thanks is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom worked late again. She sets out rice and beans for the third night in a row. Your little brother Teo groans loudly. Mom sits down slowly and rubs her eyes. You were hoping for something different too.",
     "ask": "Mom looks so tired. What do you say?",
     "talk": "Who works hard for you at home? What kind words could you say to them this week?",
     "choices": {
      "thanks": {
       "label": "Say, “Thanks for dinner, Mom. You worked so long today,” and nudge Teo",
       "impact": "You noticed Mom, not just the food. Kind words can cheer up a tired heart. Teo might say thanks too when he hears you.",
       "next": "After dinner, offer to clear the table so Mom can rest.",
       "close": "A kind word can cheer a heavy heart."
      },
      "groan": {
       "label": "Groan along with Teo: “Rice and beans again?”",
       "impact": "Wanting something new is normal. But two complaints at once can make Mom feel like her work is not enough. And she is already so tired.",
       "next": "Turn it around: “Sorry, Mom. Thanks for making dinner.”",
       "close": "Complaints at the table can weigh down the cook."
      },
      "quiet": {
       "label": "Don’t complain, but eat without a word and leave",
       "impact": "Not complaining was kind. But Mom does not hear that her work mattered. The only thing she heard was Teo’s groan.",
       "next": "Before you go, say, “Thanks, Mom. I know you’re tired.”",
       "close": "Not complaining is good. Saying thanks is better."
      }
     }
    },
    "early": {
     "text": "Mom worked all day. She makes rice and beans again. Your little brother Teo groans loudly. Mom looks very tired.",
     "ask": "What do you say to Mom?",
     "talk": "How can you say thank you at home?",
     "choices": {
      "thanks": {
       "label": "Say, “Thank you for dinner, Mom!”",
       "impact": "Mom hears your kind words. She smiles a little. Teo may say thank you too.",
       "next": "Help Mom clean up the table after dinner.",
       "close": "Kind words can make a tired heart glad."
      },
      "groan": {
       "label": "Groan too: “Rice and beans again?”",
       "impact": "You wanted something new. That is okay. But groaning makes tired Mom feel sad.",
       "next": "Say, “Sorry, Mom. Thank you for dinner.”",
       "close": "Grumbling makes the cook feel sad."
      },
      "quiet": {
       "label": "Eat and say nothing at all",
       "impact": "You did not complain. That is good. But Mom does not hear a thank you.",
       "next": "Before you go, say, “Thanks, Mom.”",
       "close": "Saying thank you is even better."
      }
     }
    },
    "high": {
     "text": "Mom picked up an extra shift again and just set out reheated rice and beans, the third night running. Teo, your little brother, groans loudly. Mom sinks into her chair and presses her fingers to her eyes. You were hoping for something else too, and a complaint is already halfway out.",
     "ask": "Mom looks wiped out. What do you say?",
     "talk": "Who in your home carries a lot without much thanks? What could you say to them this week, specifically?",
     "choices": {
      "thanks": {
       "label": "Say, “Thanks for dinner, Mom. I know today was long,” and give Teo a look",
       "impact": "You noticed Mom instead of the menu. A kind word can lift a heavy heart, and hearing thanks after a double shift might change her whole evening. Teo may follow your lead, since he watches you more than you think.",
       "next": "After dinner, take the dishes without being asked so she gets twenty quiet minutes.",
       "close": "A kind word can cheer a heavy heart."
      },
      "groan": {
       "label": "Back Teo up with your own groan: “Rice and beans, again?”",
       "impact": "Wanting variety is normal, and you’re tired of the same meal. But two complaints in a row can tell Mom that nothing she does is enough, right when she’s running on empty.",
       "next": "Turn it around before the first bite: “Sorry, Mom. Thanks for making dinner after a double shift.”",
       "close": "Complaining at the table can weigh down the person who cooked."
      },
      "quiet": {
       "label": "Skip the complaint, but eat in silence and head straight to your room",
       "impact": "Holding back took effort, and it was kind, since Mom gets one less groan. But silence doesn’t tell her that her work mattered, and Teo’s groan stays the only review dinner got.",
       "next": "Before you leave the table, add one sentence: “Thanks, Mom. I know you’re exhausted.”",
       "close": "Not complaining is good. Saying thanks is better."
      }
     }
    },
    "adult": {
     "title": "Tuesday dinner from Mom",
     "text": "Since your mother moved in with your family, she has insisted on cooking on Tuesdays to help out. Tonight it is the same rice and beans as last week, a little overcooked, and your teenage son Teo groans out loud. Mom’s shoulders drop as she sits down. You had a long day too, and a joke about the rice is halfway out.",
     "ask": "Mom looks deflated. What do you say?",
     "talk": "Who in your household gives without much thanks? What words could you offer them this week?",
     "choices": {
      "thanks": {
       "label": "Say, “Thanks for cooking, Mom. It’s a real help on Tuesdays,” and give Teo a look",
       "impact": "You noticed the gift instead of the menu. A kind word can lift a heavy heart, and for a parent who wants to be useful in your home, hearing thanks may matter more than you know. Teo will likely follow your example.",
       "next": "After dinner, ask Mom for the recipe or offer to cook with her next week, so it becomes something you share.",
       "close": "A kind word can cheer a heavy heart."
      },
      "groan": {
       "label": "Laugh along with Teo and add a joke about the rice",
       "impact": "After a long day, wanting a different dinner is understandable, and the joke may seem light. But two reactions at once can tell your mother that her help is a burden, and she may quietly stop offering.",
       "next": "Turn it around before the first bite: “Sorry, Mom. Thanks for cooking. It really does help.”",
       "close": "Complaining at the table can weigh down the person who cooked."
      },
      "quiet": {
       "label": "Hold back the joke, but eat in silence and check your phone",
       "impact": "Holding back was kind, and Mom is spared one more reaction. But silence doesn’t tell her that her help matters, and Teo’s groan stays the only thing said about dinner.",
       "next": "Before you leave the table, add one sentence: “Thank you, Mom. I mean it.”",
       "close": "Not complaining is good. Saying thanks is better."
      }
     }
    }
   }
  }
 ]
});
