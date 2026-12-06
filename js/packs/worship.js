/* ChoiceLabs — Worship and rest (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js worship */
CRData.pack({
 "topic": "worship",
 "scenarios": [
  {
   "id": "worship-doodle",
   "title": "Tic-tac-toe in the pew",
   "place": "Church · Sunday sermon",
   "verse": {
    "ref": "Psalm 46:10",
    "usfm": "PSA.46.10"
   },
   "text": "Pastor Lindqvist is twenty minutes into the sermon, and your legs are restless. Mateo slides the bulletin over with a tic-tac-toe grid drawn on the back. Mom is three seats down. You really are bored, and the grid looks fun.",
   "ask": "The grid is waiting. What do you do?",
   "alt": "In a church, a grinning boy holds out a paper toward you while you rest your chin on your hand.",
   "talk": "What helps you pay attention when something feels long? When has something from church stayed with you during the week?",
   "scene": {
    "bg": "church",
    "me": [
     "neutral",
     "chin"
    ],
    "them": [
     [
      "k5",
      "cheeky",
      "offer",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "play",
     "kind": "risky",
     "act": "joke",
     "label": "Grab the pencil, play a few rounds, and try not to giggle",
     "impact": "Being bored is real, and a quick game feels harmless. But giggles are hard to hide, and the people around you lose their focus too. By the end, you couldn’t say one thing the sermon was about.",
     "next": "Next time, fold the paper and whisper, “Rematch after church.” Then pick one sentence from the sermon to remember.",
     "close": "You can be bored and still choose to be there."
    },
    {
     "id": "notes",
     "kind": "strong",
     "act": "write",
     "label": "Whisper, “Rematch after church,” and use the bulletin to jot down one idea Pastor Lindqvist says",
     "impact": "Mateo still gets his game, just later. Writing something down gives your restless hands a job and keeps your mind in the room. You might be surprised when that one line sticks with you all week.",
     "next": "After church, play your rematch. On the way home, tell Mom the idea you wrote down and what you think it means.",
     "close": "Listening is easier with a pencil in your hand."
    },
    {
     "id": "drift",
     "kind": "mixed",
     "act": "ignore",
     "label": "Shake your head at Mateo, then spend the rest of the sermon planning your afternoon in your head",
     "impact": "You didn’t distract anyone, and that matters. But your mind left even though your body stayed. Sitting still is not quite the same as listening, and the sermon slid right past you.",
     "next": "When you notice your mind wandering, pull it back with one question: “What is Pastor Lindqvist asking us to do?”",
     "close": "Being still on the outside is a start. Listening is the next step."
    }
   ],
   "levels": {
    "upper": {
     "text": "Pastor Lindqvist has been preaching for twenty minutes, and your legs are wiggly. Your friend Mateo slides over the bulletin. He has drawn a tic-tac-toe game on the back. Mom is three seats away. You are bored, and the game looks fun.",
     "ask": "The game is waiting. What do you do?",
     "talk": "What helps you listen when something feels long? When have you learned something good at church?",
     "choices": {
      "play": {
       "label": "Grab the pencil, play a few rounds, and try not to giggle",
       "impact": "Being bored is real, and a game feels harmless. But giggles are hard to hide, and people nearby stop listening too. Later, you can’t remember the sermon at all.",
       "next": "Next time, whisper, “Let’s play after church.” Then listen for one sentence to remember.",
       "close": "You can be bored and still choose to be there."
      },
      "notes": {
       "label": "Whisper, “Rematch after church,” and write down one thing the pastor says",
       "impact": "Mateo still gets his game, just later. Writing gives your wiggly hands a job and keeps your mind listening. That one idea might stay with you all week.",
       "next": "Play your rematch after church. In the car, tell Mom what you wrote down.",
       "close": "Listening is easier with a pencil in your hand."
      },
      "drift": {
       "label": "Shake your head at Mateo, then daydream about your afternoon",
       "impact": "You didn’t distract anyone, and that is good. But your mind left even though you stayed in your seat. The sermon went right past you.",
       "next": "When your mind wanders, bring it back with a question: “What is the pastor asking us to do?”",
       "close": "Sitting still is a start. Listening is the next step."
      }
     }
    },
    "early": {
     "text": "Church feels long today. Your legs feel wiggly. Your friend Mateo holds out a paper. He drew a game on it. It looks fun.",
     "ask": "Mateo wants to play now. What do you do?",
     "talk": "What helps you sit and listen? What do you like about church?",
     "choices": {
      "play": {
       "label": "Play the game and giggle with Mateo",
       "impact": "The game is fun. But giggles are loud. Now people near you can’t hear.",
       "next": "Say, “Let’s play after church.” Then listen for one thing.",
       "close": "There is a time to play and a time to listen."
      },
      "notes": {
       "label": "Say, “Later,” and draw what the pastor talks about",
       "impact": "Mateo gets to play later. Your hands stay busy. Your ears keep listening.",
       "next": "Show Mom your drawing after church. Tell her what it means.",
       "close": "You can listen with a crayon in your hand."
      },
      "drift": {
       "label": "Say no, then think about playing at home",
       "impact": "You did not bother anyone. That is good. But you did not hear the story either.",
       "next": "When your mind wanders, ask, “What is the pastor saying?”",
       "close": "Sitting still is good. Listening is better."
      }
     }
    },
    "high": {
     "text": "Twenty minutes into the sermon, your attention is long gone. Mateo slides the bulletin over. On the back he has started a draft list for tonight’s pickup game, and he wants your picks. Your mom is three seats down, and honestly, the draft sounds more interesting.",
     "ask": "Mateo is waiting for your picks. What do you do?",
     "talk": "What pulls your attention away when you’re trying to listen? Where has a sermon or a quiet moment actually stayed with you?",
     "choices": {
      "play": {
       "label": "Take the pencil and start trading picks with Mateo in the margin",
       "impact": "Being checked out is understandable, and a list feels quieter than talking. But now you’re both fully somewhere else, and the people behind you can see it. You leave having spent an hour in church without taking anything from it.",
       "next": "Fold the list and whisper, “Draft after church.” Then try to catch one point from the sermon you can actually use this week.",
       "close": "Being bored doesn’t mean there’s nothing there for you."
      },
      "notes": {
       "label": "Whisper, “Draft after church,” and use the margin to write one line from the sermon",
       "impact": "Mateo still gets his draft, just an hour later. Writing gives your restless brain something to do and keeps you in the room. Sometimes the line you didn’t expect to care about is the one you think about on Wednesday.",
       "next": "Do the draft after church. Then text yourself the line you wrote, and come back to it once this week.",
       "close": "Listening gets easier when you give it something to hold."
      },
      "drift": {
       "label": "Shake your head at Mateo, then mentally plan your evening for the rest of the sermon",
       "impact": "You didn’t pull anyone else off track, which counts. But mentally you left the building. Sitting quietly can look like listening from the outside while nothing is actually landing.",
       "next": "When you catch yourself drifting, pull back with one question: “What is this asking me to actually do?”",
       "close": "Stillness on the outside is a start. Attention is the next step."
      }
     }
    },
    "adult": {
     "text": "Twenty minutes into the sermon, your mind is already on Monday. Your friend Mateo slides the bulletin over. On the back he has written a list of possible names for the new church softball team, and he wants your vote. It is a fun list, and right now it is more appealing than the sermon.",
     "ask": "Mateo is waiting for your vote. What do you do?",
     "talk": "What pulls your attention away in worship these days? Where has a sermon or a quiet moment stayed with you longer than you expected?",
     "choices": {
      "play": {
       "label": "Take the pencil and start voting on names with Mateo in the margin",
       "impact": "A tired mind wants something lighter, and a list feels harmless. But the two of you are now fully elsewhere, and the people behind you notice. You walk out having been present for an hour without receiving anything from it.",
       "next": "Fold the list and whisper, “After the service.” Then aim to catch one point from the sermon you can carry into Monday.",
       "close": "Boredom is a feeling, not a verdict on what is there for you."
      },
      "notes": {
       "label": "Whisper, “After the service,” and use the margin to note one line from the sermon",
       "impact": "Mateo still gets his vote, an hour later. Writing gives a busy mind something to hold, and it keeps you present. Often the line you least expected to matter is the one that surfaces midweek, right when you need it.",
       "next": "Vote on names over coffee afterward. Then put the line you wrote somewhere you will see it this week.",
       "close": "Attention grows when you give it something to hold."
      },
      "drift": {
       "label": "Shake your head at Mateo, then quietly plan the week ahead for the rest of the sermon",
       "impact": "You didn’t pull anyone else off track, and that is considerate. But your mind went to the office while you sat in the pew. Quiet can look like listening from the outside while nothing is actually landing.",
       "next": "When you notice yourself drifting, return with one question: “What is this asking of me this week?”",
       "close": "Stillness is a start. Attention is the next step."
      }
     }
    }
   }
  },
  {
   "id": "worship-final",
   "title": "Final on choir Sunday",
   "place": "Soccer field · Thursday practice",
   "verse": {
    "ref": "Proverbs 16:3",
    "usfm": "PRO.16.3"
   },
   "text": "Coach Adeyemi just announced that your team made the final, and it’s Sunday at ten. That’s when the kids’ choir sings, and weeks ago you promised Ms. Haddad you’d be there. Everyone cheers, and your stomach sinks. Mom is waiting by the car.",
   "ask": "You need to decide soon. What do you do?",
   "alt": "On a sports field, your coach talks happily while your mom waits with a caring look and you rub the back of your neck.",
   "talk": "What do you do when two good things land on the same day? Who helps you sort out a choice like that?",
   "adult": "mom",
   "scene": {
    "bg": "field",
    "me": [
     "worried",
     "neck"
    ],
    "them": [
     [
      "coach",
      "happy",
      "half"
     ],
     [
      "mom",
      "caring",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "sulk",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Tell Coach you can’t play, then sit through choir feeling miserable about the game",
     "impact": "Keeping your promise to Ms. Haddad matters, and that’s real. But deciding alone and then sulking means nobody helped you weigh it. You might sing with a heavy heart and start blaming church for the game you missed.",
     "next": "Before you decide, talk it through with Mom. Even if you end up at choir, it helps to know you chose it instead of getting stuck with it.",
     "close": "A choice feels different when you make it with help."
    },
    {
     "id": "skip",
     "kind": "risky",
     "act": "hide",
     "label": "Plan to go to the final and hope nobody at choir notices you’re missing",
     "impact": "You really want to play, and that makes sense. But Ms. Haddad planned the songs around the kids she counted on, and finding a gap on Sunday morning is hard on her. Hoping nobody notices usually means someone does.",
     "next": "Message Ms. Haddad now: “I promised to sing, but our team made the final. Can we talk about it?” Giving warning is the kind thing.",
     "close": "People can handle a change better than a surprise."
    },
    {
     "id": "plan",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Tell Mom about both, then talk with Coach and Ms. Haddad early to work out a plan",
     "impact": "Mom can help you think about what you promised and what matters most. Talking early gives Coach and Ms. Haddad time to adjust, whichever way you go. Maybe there’s a way to do both, or a way to choose without leaving anyone stranded.",
     "next": "Tonight, ask Mom, “Can we figure this out and pray about it together?” Then tell both adults your plan before Sunday, in your own words.",
     "close": "Two good things can clash. Honest planning helps you choose well."
    }
   ],
   "levels": {
    "upper": {
     "text": "Coach Adeyemi says your team made the final. It’s on Sunday at ten. But that’s when the kids’ choir sings, and you promised Ms. Haddad you’d be there. Everyone cheers, and your stomach sinks. Mom waits by the car.",
     "ask": "You need to decide soon. What do you do?",
     "talk": "What do you do when two good things happen on the same day? Who helps you choose?",
     "choices": {
      "sulk": {
       "label": "Tell Coach you can’t play, then feel miserable all through choir",
       "impact": "Keeping your promise to Ms. Haddad is good. But you decided alone, so nobody helped you think. You might sing grumpily and blame church for missing the game.",
       "next": "Talk to Mom first. Even if you pick choir, it helps to know you chose it.",
       "close": "A choice feels better when you make it with help."
      },
      "skip": {
       "label": "Plan to play in the final and hope nobody at choir notices",
       "impact": "You really want to play, and that makes sense. But Ms. Haddad is counting on you. A missing singer is a hard surprise on Sunday morning.",
       "next": "Tell Ms. Haddad now: “Our team made the final. Can we talk about choir?”",
       "close": "A heads-up is kinder than a surprise."
      },
      "plan": {
       "label": "Tell Mom about both, then talk to Coach and Ms. Haddad early",
       "impact": "Mom can help you think about your promise and what matters most. Talking early gives both grown-ups time to plan. Maybe you can do both, or choose without leaving anyone stuck.",
       "next": "Tonight, say, “Mom, can we figure this out and pray about it together?” Then tell both grown-ups before Sunday.",
       "close": "Two good things can clash. Honest planning helps."
      }
     }
    },
    "early": {
     "title": "Big game on choir day",
     "place": "Soccer field · after practice",
     "text": "Your team has a big game on Sunday. But Sunday is when you sing in the kids’ choir. You told Ms. Haddad you would come. Your tummy feels funny.",
     "ask": "Mom is by the car. What do you do?",
     "talk": "Two fun things are on one day. How do you choose?",
     "choices": {
      "sulk": {
       "label": "Skip the game, but feel grumpy at choir",
       "impact": "You kept your promise. That is good. But you chose alone, and now you feel grumpy.",
       "next": "Talk to Mom before you choose. She can help you.",
       "close": "Choosing is easier with help."
      },
      "skip": {
       "label": "Go to the game and say nothing to Ms. Haddad",
       "impact": "You want to play. That makes sense. But Ms. Haddad waits for you, and you do not come.",
       "next": "Tell Ms. Haddad about the game before Sunday.",
       "close": "Tell people when plans change."
      },
      "plan": {
       "label": "Tell Mom about both, and make a plan",
       "impact": "Mom helps you think. You tell Coach and Ms. Haddad early. Now nobody gets a surprise.",
       "next": "Say, “Mom, can we pray and pick together?”",
       "close": "Mom and God can help you choose."
      }
     }
    },
    "high": {
     "title": "A Sunday shift",
     "place": "Rec center field · Thursday evening",
     "text": "Coach Adeyemi, who runs the youth soccer program where you work part-time, asks if you can cover Sunday’s tournament at ten. It pays extra. But that’s the morning you play guitar with the worship band, and Ms. Haddad built the set around you. Your stomach sinks. Mom is waiting in the car.",
     "ask": "Coach needs an answer by Friday. What do you do?",
     "talk": "How do you handle it when two good commitments collide? Who do you trust to help you think a choice through?",
     "choices": {
      "sulk": {
       "label": "Tell Coach no, then play the set resenting the hours you turned down",
       "impact": "Honoring your commitment to the band is real integrity. But deciding solo and then stewing means nobody helped you weigh it. You might play on autopilot and start quietly blaming church for what it costs you.",
       "next": "Before you decide, talk it through with Mom. Even if you end up on stage, it matters that you chose it rather than got cornered into it.",
       "close": "A choice made with help is easier to stand behind."
      },
      "skip": {
       "label": "Take the shift and hope Ms. Haddad finds a sub without you having to explain",
       "impact": "Extra hours matter when you’re saving, and that makes sense. But Ms. Haddad built the set around you, and a missing guitarist on Sunday morning leaves her scrambling. Avoiding the conversation only means she finds out late.",
       "next": "Message Ms. Haddad tonight: “I’ve been offered a shift on Sunday. Can we talk through options?” Early notice is the respectful move.",
       "close": "People can work with a change. A surprise is harder."
      },
      "plan": {
       "label": "Tell Mom about the clash, then talk to Coach and Ms. Haddad early to work out a plan",
       "impact": "Mom can help you sort out what you committed to and what matters most to you. Talking early gives both of them time to adjust, whichever way you go. There might be a way to cover both, or a way to choose without leaving anyone stranded.",
       "next": "Tonight, ask Mom, “Can we think and pray this through together?” Then tell both of them your decision before Sunday, yourself.",
       "close": "Good things can collide. Honest planning helps you choose well."
      }
     }
    },
    "adult": {
     "title": "Championship on Sunday",
     "place": "Rec league field · Thursday evening",
     "text": "Coach Adeyemi, who runs your weekend league team, just announced the championship is Sunday at ten. That’s the morning you’re scheduled to lead the children’s class at church, and Ms. Haddad is already short on volunteers. Your teammates are thrilled. Your stomach sinks. Your mom, who came to watch, is waiting by the car.",
     "ask": "You need to decide before Sunday. What do you do?",
     "talk": "How do you handle two good commitments that collide? Who do you trust to help you think a decision through?",
     "choices": {
      "sulk": {
       "label": "Tell Coach you’re out, then teach the class while quietly resenting the game you’re missing",
       "impact": "Keeping your word to Ms. Haddad is real faithfulness. But deciding alone and then resenting it means nobody helped you weigh it. You might teach on autopilot, and children tend to notice when a leader’s heart is somewhere else.",
       "next": "Before you decide, talk it through with someone you trust. Even if you end up teaching, it matters that you chose it rather than felt cornered.",
       "close": "A choice made with help is easier to stand behind."
      },
      "skip": {
       "label": "Plan to play and hope Ms. Haddad finds someone without you having to tell her",
       "impact": "Wanting to be there for your team makes sense, and adults need play too. But Ms. Haddad is counting on you, and a gap on Sunday morning leaves her scrambling with a room of children. Avoiding the conversation only makes the news arrive later.",
       "next": "Call Ms. Haddad tonight: “The championship landed on Sunday. Can we look at options together?” Early notice is the respectful thing.",
       "close": "People can work with a change. A surprise is harder."
      },
      "plan": {
       "label": "Talk it over with Mom, then reach out to Coach and Ms. Haddad early to work out a plan",
       "impact": "Mom has known you long enough to ask good questions about what matters most to you. Talking early gives both leaders time to adjust, whichever way you go. There may be a way to cover both, or to choose without leaving anyone stranded.",
       "next": "Ask Mom, “Will you pray about this with me?” Then tell both leaders your decision before Sunday, directly and kindly.",
       "close": "Good things can collide. Honest planning helps you choose well."
      }
     }
    }
   }
  },
  {
   "id": "worship-walk",
   "title": "Flashcards on Sunday",
   "place": "Kitchen table · Sunday afternoon",
   "verse": {
    "ref": "Psalm 23:2–3",
    "usfm": "PSA.23.2-3"
   },
   "text": "Your history test is Tuesday, and you’ve studied every night this week. Now it’s Sunday afternoon, and you’re still at the table with your flashcards. Your eyes burn. Mom grabs her jacket. “You know this stuff. Come walk with me.” Stopping feels lazy.",
   "ask": "Mom is at the door. What do you do?",
   "alt": "In a kitchen, your mom holds out a hand with a caring look while you hold your head over a table.",
   "talk": "When is it hard for you to rest? What helps you believe a break is okay?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "overwhelmed",
     "headHold"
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
     "id": "walk",
     "kind": "strong",
     "act": "walk",
     "to": 0,
     "label": "Leave the flashcards on the table and say, “Okay, let’s go”",
     "impact": "You’ve done the work, and a tired brain doesn’t learn much more anyway. Rest isn’t a reward you have to earn. God made you to need it, and a walk can help what you studied settle in.",
     "next": "Leave the cards behind for real. Tomorrow, do one short review, then go to bed on time Monday night.",
     "close": "Resting is part of how God made you, not a waste of time."
    },
    {
     "id": "cram",
     "kind": "risky",
     "act": "worry",
     "label": "Say, “I can’t, I’m not ready,” and keep going until late tonight",
     "impact": "Wanting to do well is a good thing, and the worry feels very real. But studying while exhausted usually sticks less, and staying up late can make Tuesday harder. The worry keeps saying “more,” even when you’ve done enough.",
     "next": "Set a stopping time and keep it. Then tell Mom, “I’m scared I’ll forget everything,” so the worry is out loud.",
     "close": "Enough work, then rest, is a plan. Endless work is just worry."
    },
    {
     "id": "quiz",
     "kind": "mixed",
     "act": "phone",
     "label": "Go on the walk, but quiz yourself on your phone the whole way",
     "impact": "You said yes to Mom, and moving is good for you. But you brought the test with you, so your mind never gets a break. Mom might notice she is walking with your flashcards more than with you.",
     "next": "Put the phone away for the walk. Tell Mom one thing you notice outside instead.",
     "close": "A break only works if you actually take it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your history test is on Tuesday. You have studied every night this week. Now it is Sunday afternoon, and you are still at the table with flashcards. Your eyes are tired. Mom says, “You know this. Come for a walk with me.”",
     "ask": "Mom is at the door. What do you do?",
     "talk": "When is it hard for you to take a break? What helps you rest without feeling bad about it?",
     "choices": {
      "walk": {
       "label": "Leave the flashcards and say, “Okay, let’s go”",
       "impact": "You already did the work, and a tired brain doesn’t learn much more. Rest is not a prize you earn. God made you to need it.",
       "next": "Leave the cards at home for real. Do a short review tomorrow, then go to bed on time.",
       "close": "Resting is part of how God made you."
      },
      "cram": {
       "label": "Say, “I’m not ready,” and keep studying until late",
       "impact": "Wanting to do well is good, and the worry feels big. But tired studying doesn’t stick well. Staying up late can make Tuesday harder.",
       "next": "Pick a time to stop and keep it. Tell Mom, “I’m scared I’ll forget everything.”",
       "close": "Work, then rest. That is a good plan."
      },
      "quiz": {
       "label": "Go on the walk, but quiz yourself on your phone the whole time",
       "impact": "You said yes to Mom, and moving is good for you. But you brought the test with you. Your mind never gets a break.",
       "next": "Put the phone away. Tell Mom one thing you see on the walk instead.",
       "close": "A break only helps if you really take it."
      }
     }
    },
    "early": {
     "title": "Practice or rest?",
     "place": "Kitchen · Sunday afternoon",
     "text": "You have a spelling test soon. You practiced all week. Now your eyes feel tired. Mom says, “You know your words. Let’s go for a walk.”",
     "ask": "Mom is at the door. What do you do?",
     "talk": "When do you need a rest? What helps you rest?",
     "choices": {
      "walk": {
       "label": "Put the words away and go with Mom",
       "impact": "You worked hard. Now your body and brain get a rest. God made you to need rest.",
       "next": "Enjoy the walk. Look for three pretty things outside.",
       "close": "Rest is a gift from God."
      },
      "cram": {
       "label": "Say no and keep practicing",
       "impact": "You want to do well. That is good. But a tired brain can’t learn much more.",
       "next": "Tell Mom, “I am scared I will forget.” She can help.",
       "close": "Work, then rest."
      },
      "quiz": {
       "label": "Go, but say your words the whole walk",
       "impact": "You went with Mom. That is good. But your brain still does not get a rest.",
       "next": "Stop the words. Talk with Mom about what you see.",
       "close": "A rest means really stopping."
      }
     }
    },
    "high": {
     "text": "Your chemistry final is Tuesday, and you’ve put in hours every night this week. It’s Sunday afternoon and you’re still at the kitchen table, eyes burning, going through the same deck for the fourth time. Mom grabs her keys. “You know this. Come walk with me.” Stopping feels irresponsible.",
     "ask": "Mom is at the door. What do you do?",
     "talk": "Where does the pressure to never stop come from for you? What would it look like to rest without feeling guilty?",
     "choices": {
      "walk": {
       "label": "Leave the deck on the table and say, “Okay. Let’s go”",
       "impact": "You’ve done the work, and a fifth pass usually adds less than a clear head will. Rest isn’t something you have to earn. Needing it is how God made you, and stepping away often helps what you studied settle in.",
       "next": "Actually leave the cards behind. Tomorrow, do one focused review and get a full night of sleep before the final.",
       "close": "Rest is part of the design, not a lapse in effort."
      },
      "cram": {
       "label": "Say, “I can’t, I’m not ready,” and plan to keep going past midnight",
       "impact": "Wanting to do well is good, and the anxiety is real. But exhausted studying tends to stick poorly, and losing sleep can cost you more on Tuesday than another pass gains. The worry will always say “one more round,” even when you’re ready.",
       "next": "Set a hard stop tonight and keep it. Tell Mom what’s really going on: “I’m afraid I’ll blank.” Saying it out loud takes some of its power.",
       "close": "Enough work followed by rest is a plan. Endless work is just worry."
      },
      "quiz": {
       "label": "Go on the walk, but run flashcards on your phone the entire time",
       "impact": "You said yes to Mom, and getting outside is good for you. But you brought the test along, so your mind never actually gets off duty. Mom may notice she’s walking next to your study session more than next to you.",
       "next": "Put the phone in your pocket for the walk. Ask Mom how her week was, and let the test wait twenty minutes.",
       "close": "A break only works if you actually take it."
      }
     }
    },
    "adult": {
     "title": "Laptop on Sunday",
     "text": "A big proposal is due Tuesday, and you’ve worked late every night this week. It’s Sunday afternoon and you’re still at the kitchen table with your laptop, eyes burning, rereading the same pages. Your mom, visiting for the weekend, grabs her jacket. “You’ve done the work. Come walk with me.” Stopping feels irresponsible.",
     "ask": "Mom is at the door. What do you do?",
     "talk": "Where does the pressure to keep going come from for you? What would rest without guilt look like in your week?",
     "choices": {
      "walk": {
       "label": "Close the laptop and say, “Okay. Let’s go”",
       "impact": "You’ve done the work, and a fifth read-through usually adds less than a rested mind will. Rest isn’t something you earn by finishing everything. Needing it is part of how God made you, and stepping away often brings a clarity the screen can’t.",
       "next": "Leave the laptop closed for the evening. On Monday, do one focused review and protect a full night of sleep.",
       "close": "Rest is part of the design, not a lapse in commitment."
      },
      "cram": {
       "label": "Say, “I can’t, I’m behind,” and plan to work well into the night",
       "impact": "Caring about good work is a strength, and the pressure is real. But tired effort tends to produce more mistakes, and lost sleep can cost you more on Tuesday than another hour gains. The anxiety will always ask for one more pass.",
       "next": "Set a stopping time and keep it. Tell Mom what is underneath: “I’m afraid it won’t be good enough.” Saying it aloud loosens its grip.",
       "close": "Enough work followed by rest is a plan. Endless work is just worry."
      },
      "quiz": {
       "label": "Go on the walk, but answer work emails on your phone the whole way",
       "impact": "You said yes to your mom, and getting outside is good for you. But you brought the office along, so your mind never leaves work. She came to spend time with you, and she may feel she is walking beside your inbox.",
       "next": "Silence the phone for the walk. Ask Mom how she is really doing, and let the email wait an hour.",
       "close": "A break only works if you actually take it."
      }
     }
    }
   }
  },
  {
   "id": "worship-nightstand",
   "title": "The booklet on your nightstand",
   "place": "Your room · bedtime",
   "verse": {
    "ref": "Psalm 1:2–3",
    "usfm": "PSA.1.2-3"
   },
   "text": "Two weeks ago you started reading one short Bible passage each night. The booklet is on your nightstand, and you’ve skipped three nights in a row. Now you’re in bed scrolling, eyes heavy. A thought pops up: “You already messed up, so why bother?”",
   "ask": "It’s getting late. What do you do?",
   "alt": "In a bedroom at night, you sit alone looking at a phone with a thoughtful face.",
   "talk": "What gets in the way of quiet time with God for you? What makes it easier to start again after you miss a few days?",
   "scene": {
    "bg": "room",
    "me": [
     "thinking",
     "phone",
     "phone"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "scroll",
     "kind": "risky",
     "act": "phone",
     "label": "Keep scrolling and tell yourself you’ll start fresh next week",
     "impact": "Missing a few days can make starting again feel awkward, so waiting for a fresh start is tempting. But “next week” is easy to push back again. The scrolling also keeps you awake, and tomorrow starts tired.",
     "next": "Tonight, just read one verse. Starting small is still starting.",
     "close": "You don’t need a fresh week to begin again. Tonight works."
    },
    {
     "id": "catchup",
     "kind": "mixed",
     "act": "think",
     "label": "Put the phone down, feel bad, and promise to read four passages tomorrow to catch up",
     "impact": "Putting the phone down is a good step, and caring about this matters. But quiet time with God isn’t a debt you pay back. Big catch-up promises usually turn the reading into a chore, and the guilt makes it harder to come back.",
     "next": "Drop the catch-up plan. Read tonight’s one passage, or even one verse, and go to sleep.",
     "close": "God isn’t keeping score of the nights you missed."
    },
    {
     "id": "read",
     "kind": "strong",
     "act": "read",
     "label": "Put the phone across the room, read tonight’s short passage, and tell God one honest sentence",
     "impact": "Moving the phone takes away the pull. Reading just tonight’s passage lets you begin again without making up for the missed nights. God is glad to meet you tonight, not counting the gap.",
     "next": "Leave the phone charging away from your bed every night this week. If you miss a night, just pick up with the next one.",
     "close": "Starting again is always allowed."
    }
   ],
   "levels": {
    "upper": {
     "text": "You started reading a Bible story every night. The book is on your nightstand. But you skipped the last three nights. Now you are in bed with the tablet, and your eyes are heavy. A thought pops up: “You already messed up. Why try?”",
     "ask": "It’s getting late. What do you do?",
     "talk": "What gets in the way of quiet time with God? How do you start again after you miss a few days?",
     "choices": {
      "scroll": {
       "label": "Keep playing and say you’ll start again next week",
       "impact": "Starting again after missing days can feel strange. But “next week” is easy to push back again. Staying up late also makes tomorrow tired.",
       "next": "Tonight, read just one verse. Starting small is still starting.",
       "close": "You don’t need a new week to start again."
      },
      "catchup": {
       "label": "Put the tablet down, feel bad, and promise to read four stories tomorrow",
       "impact": "Putting the tablet down is good, and you care about this. But reading the Bible is not something you owe back. Big catch-up promises turn it into a chore.",
       "next": "Skip the catch-up plan. Read tonight’s story, then go to sleep.",
       "close": "God is not counting the nights you missed."
      },
      "read": {
       "label": "Put the tablet away, read tonight’s story, and tell God one true thing",
       "impact": "Putting the tablet away helps you focus. Reading just tonight’s story lets you start fresh. God is happy to be with you tonight.",
       "next": "Keep the tablet out of your room at night this week. If you miss a night, just start again.",
       "close": "You can always start again."
      }
     }
    },
    "early": {
     "title": "Bedtime Bible story",
     "place": "Your bed · bedtime",
     "text": "You like to read a Bible story at bedtime. But you forgot for three nights. Now you are in bed with the tablet. Your eyes feel sleepy.",
     "ask": "It is late. What do you do?",
     "talk": "When do you like to talk to God? What helps you remember?",
     "choices": {
      "scroll": {
       "label": "Keep playing on the tablet",
       "impact": "The tablet is fun. But you stay up late. Tomorrow you will feel tired.",
       "next": "Put the tablet down. Read one short story.",
       "close": "You can start again tonight."
      },
      "catchup": {
       "label": "Stop, feel bad, and say you will read lots tomorrow",
       "impact": "Stopping is good. But feeling bad makes stories feel like work. God is not mad at you.",
       "next": "Read one story tonight. That is enough.",
       "close": "God is glad when you come back."
      },
      "read": {
       "label": "Put the tablet away and read one story",
       "impact": "Your eyes rest from the screen. You hear a story about God. Then you tell God goodnight.",
       "next": "Put the tablet in the kitchen at bedtime.",
       "close": "You can always start again with God."
      }
     }
    },
    "high": {
     "title": "The reading plan you dropped",
     "text": "A few weeks ago you committed to reading a short passage every night, and you even told your small group. You’ve missed the last four nights. Now it’s late, you’re in bed scrolling, and a thought cuts in: “You already blew it, so why pretend?”",
     "ask": "It’s getting late. What do you do?",
     "talk": "What actually crowds out quiet time with God for you? What helps you come back after a gap without beating yourself up?",
     "choices": {
      "scroll": {
       "label": "Keep scrolling and tell yourself you’ll restart properly next Monday",
       "impact": "After a gap, coming back can feel awkward, so waiting for a clean start is tempting. But “next Monday” is easy to move again, and the scrolling eats sleep you need. The gap gets longer while you wait for the perfect moment.",
       "next": "Read one verse tonight, just one. Restarting small still counts as restarting.",
       "close": "You don’t need a clean week to begin again. Tonight works."
      },
      "catchup": {
       "label": "Put the phone down, feel guilty, and plan to read all four missed passages tomorrow",
       "impact": "Putting the phone down is a good move, and caring about this is real. But time with God isn’t a debt you owe back. Catch-up plans usually turn it into a chore, and guilt makes it harder to show up next time.",
       "next": "Drop the catch-up math. Read tonight’s passage, or one verse, and go to sleep.",
       "close": "God isn’t keeping score of the nights you missed."
      },
      "read": {
       "label": "Put the phone across the room, read tonight’s passage, and pray one honest sentence",
       "impact": "Moving the phone removes the pull. Reading just tonight’s passage lets you begin again without making up for anything. The point was never a perfect streak. It was time with God, and that is open to you tonight.",
       "next": "Charge the phone across the room every night this week. When you miss a night, pick up the next one without the guilt spiral.",
       "close": "Starting again is always allowed."
      }
     }
    },
    "adult": {
     "title": "The reading plan you dropped",
     "text": "A few weeks ago you started reading a short passage every evening once the house is quiet. You’ve missed the last five nights. Now the dishes are done, you’re in bed scrolling, and a familiar thought arrives: “You never stick with anything, so why pretend?” Your eyes are heavy.",
     "ask": "It’s getting late. What do you do?",
     "talk": "What tends to crowd out quiet time with God in this season of your life? What helps you return after a gap without guilt?",
     "choices": {
      "scroll": {
       "label": "Keep scrolling and tell yourself you’ll restart properly once life calms down",
       "impact": "After a gap, returning can feel awkward, and waiting for a calmer season sounds sensible. But life rarely calms on schedule, and scrolling takes the rest you need. The gap quietly grows while you wait for the right moment.",
       "next": "Read one verse tonight. A small return still counts as a return.",
       "close": "You don’t need a calmer season to begin again. Tonight works."
      },
      "catchup": {
       "label": "Put the phone down, feel guilty, and plan to read every missed passage tomorrow",
       "impact": "Putting the phone down is a good move, and caring about this matters. But time with God isn’t a debt to repay. Catch-up plans tend to turn it into one more obligation, and guilt makes the next return harder.",
       "next": "Let the missed days go. Read tonight’s passage, or a single verse, and go to sleep.",
       "close": "God isn’t keeping score of the nights you missed."
      },
      "read": {
       "label": "Put the phone across the room, read tonight’s passage, and pray one honest sentence",
       "impact": "Moving the phone removes the pull. Reading only tonight’s passage lets you begin again without paying anything back. The goal was never a flawless streak. It was time with God, and that is open to you tonight.",
       "next": "Charge the phone outside the bedroom this week. When you miss a night, simply pick up the next one.",
       "close": "Starting again is always allowed."
      }
     }
    }
   }
  },
  {
   "id": "worship-loud",
   "title": "The loudest singer",
   "place": "Church · morning worship",
   "verse": {
    "ref": "Psalm 100:1–2",
    "usfm": "PSA.100.1-2"
   },
   "text": "The worship band starts your favorite song, and two rows ahead, Mrs. Abernathy sings at full volume with both arms raised. Jun leans over, grinning, and starts copying her, arms waving. A few kids behind you snicker. Your face gets warm.",
   "ask": "Jun is waiting for you to laugh. What do you do?",
   "alt": "In a church, a smirking boy points ahead while you stand tense and uneasy.",
   "talk": "What helps you worship when you feel self-conscious? What different ways of worshiping have you seen?",
   "scene": {
    "bg": "church",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k2",
      "smirk",
      "point"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "mouth",
     "kind": "mixed",
     "act": "hide",
     "label": "Don’t laugh, but just mouth the words so nobody notices you",
     "impact": "Not joining the joke took some nerve. But hiding your own voice means the snickering still decides how you worship. Your favorite song goes by, and you barely sang it.",
     "next": "Sing just loud enough to hear yourself. You don’t have to be loud like Mrs. Abernathy to be real like her.",
     "close": "Your voice belongs in the song too."
    },
    {
     "id": "sing",
     "kind": "strong",
     "act": "kind",
     "label": "Whisper, “She’s just really into it. I kind of like that,” and sing your favorite song",
     "impact": "You stand up for Mrs. Abernathy without a big speech. Jun might roll his eyes, or he might stop. Either way, you get to worship your own way, and people raise hands, stand still, or sing softly, all for the same God.",
     "next": "After church, you could tell Mrs. Abernathy, “I love how you sing.” It might make her whole week.",
     "close": "There is more than one right way to worship."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and wave your arms around too, like Jun",
     "impact": "Laughing along feels easier than being the only one who doesn’t. But Mrs. Abernathy might turn around and see. Making fun of how someone worships can make everyone, you included, feel less free to sing.",
     "next": "Stop the copying now. Later, tell Jun, “That was kind of mean. She’s just happy.”",
     "close": "Everyone worships a little differently, and that’s okay."
    }
   ],
   "levels": {
    "upper": {
     "text": "The band starts your favorite song. Two rows ahead, Mrs. Abernathy sings really loud with her arms up high. Your friend Jun grins and copies her, waving his arms. Kids behind you giggle. Your face feels warm.",
     "ask": "Jun wants you to laugh. What do you do?",
     "talk": "What helps you sing when you feel shy? What different ways of worshiping have you seen?",
     "choices": {
      "mouth": {
       "label": "Don’t laugh, but just move your lips so nobody hears you",
       "impact": "Not joining the joke took courage. But now the giggles decide how you sing. Your favorite song goes by, and you barely sang it.",
       "next": "Sing just loud enough to hear yourself. You don’t need to be loud to be real.",
       "close": "Your voice belongs in the song too."
      },
      "sing": {
       "label": "Whisper, “She’s really into it. I like that,” and sing",
       "impact": "You stand up for Mrs. Abernathy in a small way. Jun might stop. People worship in different ways, loud or quiet, and God hears them all.",
       "next": "After church, tell Mrs. Abernathy, “I like how you sing.” It might make her day.",
       "close": "There is more than one right way to worship."
      },
      "laugh": {
       "label": "Laugh and wave your arms around too, like Jun",
       "impact": "Laughing along feels easier. But Mrs. Abernathy might turn and see. Teasing how people worship makes everyone feel less free to sing.",
       "next": "Stop copying now. Later, tell Jun, “That was kind of mean. She’s just happy.”",
       "close": "Everyone worships a little differently."
      }
     }
    },
    "early": {
     "text": "At church, everyone sings your favorite song. Mrs. Abernathy sings very loud. Her arms are up high. Your friend Jun copies her and laughs.",
     "ask": "Jun wants you to laugh too. What do you do?",
     "talk": "How do you like to sing to God? Loud or soft?",
     "choices": {
      "mouth": {
       "label": "Don’t laugh, but sing very, very quietly",
       "impact": "You did not laugh at her. That is kind. But you hide your own voice too.",
       "next": "Sing so you can hear yourself. God likes your voice.",
       "close": "Your voice can sing to God too."
      },
      "sing": {
       "label": "Say, “She’s happy. I like it,” and sing",
       "impact": "You are kind about Mrs. Abernathy. People sing to God in different ways. Loud and soft are both okay.",
       "next": "After church, tell her, “I like your singing.”",
       "close": "There are many ways to sing to God."
      },
      "laugh": {
       "label": "Laugh and wave your arms like Jun",
       "impact": "Laughing with Jun feels fun. But Mrs. Abernathy might see. She could feel sad.",
       "next": "Stop now. Tell Jun, “She is just happy.”",
       "close": "Everyone sings to God their own way."
      }
     }
    },
    "high": {
     "text": "The band kicks into a song you love, and two rows ahead, Mrs. Abernathy is singing at full volume with both hands raised. Jun leans over with a smirk and starts doing an exaggerated impression, arms swaying. A couple of guys behind you crack up. Your face gets warm, because you were about to sing too.",
     "ask": "Jun is waiting for a reaction. What do you do?",
     "talk": "What makes it hard to worship freely around your friends? What different styles of worship have you seen that seemed real?",
     "choices": {
      "mouth": {
       "label": "Don’t laugh, but just mouth the words so nobody notices you",
       "impact": "Staying out of the joke took some backbone. But hiding your own voice means the guys in the back row are still deciding how you worship. A song you love goes by, and you barely sang it.",
       "next": "Sing at a normal volume, enough to hear yourself. You don’t have to worship like Mrs. Abernathy to be as honest as she is.",
       "close": "Your voice belongs in the song too."
      },
      "sing": {
       "label": "Whisper, “She means it. Honestly, respect,” and sing the song you love",
       "impact": "You shut it down without making a scene. Jun might roll his eyes, or he might quietly stop. Either way, you get to worship as yourself, and you’ve said out loud that raised hands and still ones are both real ways to meet the same God.",
       "next": "After the service, think about telling Mrs. Abernathy, “I love how you worship.” People rarely hear that, and it could mean a lot.",
       "close": "There’s more than one right way to worship."
      },
      "laugh": {
       "label": "Laugh and throw your arms up too, matching Jun’s impression",
       "impact": "Going along feels easier than being the only one not laughing. But Mrs. Abernathy might turn around, and mocking how someone worships tends to make everyone, you included, more guarded. It quietly teaches the group that meaning it is something to laugh at.",
       "next": "Stop now. After church, tell Jun, “That was kind of harsh. She’s just all in.” Saying it to him alone is enough.",
       "close": "Everyone worships a little differently, and that’s okay."
      }
     }
    },
    "adult": {
     "text": "The band starts a song that carried you through a hard year, and two rows ahead, Mrs. Abernathy is singing at full volume with both arms raised. Your friend Jun, visiting church with you, leans over with a smirk and does a small impression of her. You feel your face warm. You were about to raise your own hands.",
     "ask": "Jun is looking for a reaction. What do you do?",
     "talk": "What makes it hard to worship freely around certain people? What styles of worship have you seen that struck you as sincere?",
     "choices": {
      "mouth": {
       "label": "Don’t laugh, but keep your hands down and just mouth the words",
       "impact": "Not joining in was gracious to Mrs. Abernathy. But holding back your own worship means a smirk is deciding how you meet God this morning. A song that has meant a great deal to you goes by, and you barely sang it.",
       "next": "Sing at your normal volume. Later, you could tell Jun why this song matters to you, which may help more than any explanation.",
       "close": "Your voice belongs in the song too."
      },
      "sing": {
       "label": "Smile and whisper, “She means every word. This song got me through this year,” then sing",
       "impact": "You answer without embarrassing Jun or defending yourself. He gets a glimpse of why people worship the way they do, and you get to sing as yourself. Raised hands and still ones are both real ways to meet the same God.",
       "next": "Over lunch, if Jun asks, share a little of your year and what the song meant. Let it be a conversation, not a sermon.",
       "close": "There’s more than one right way to worship."
      },
      "laugh": {
       "label": "Chuckle along with Jun so he feels comfortable",
       "impact": "Wanting your guest to feel at ease is kind, and the moment is awkward. But laughing at how someone worships tends to make everyone more guarded, including you. Jun also learns that worship here is something even you don’t quite take seriously.",
       "next": "Let it pass, then sing. Later, tell Jun lightly, “I laughed, but honestly, I admire how she worships.”",
       "close": "Everyone worships a little differently, and that’s okay."
      }
     }
    }
   }
  },
  {
   "id": "worship-organ",
   "title": "Grandma’s church",
   "place": "Grandma’s church · holiday weekend",
   "verse": {
    "ref": "John 4:23–24",
    "usfm": "JHN.4.23-24"
   },
   "text": "You’re visiting Grandma for the holiday, so you’re at her church instead of yours. There’s no band, just an organ, and everyone reads prayers together from a book. You don’t know when to stand or sit. Your cousin Ximena whispers, “Our church is way better.”",
   "ask": "Ximena is waiting for you to agree. What do you do?",
   "alt": "In a church, your grandma stands with hands together while your cousin crosses her arms and you shrug, confused.",
   "talk": "What is a way of worshiping that’s different from what you are used to? What did you notice about God there?",
   "adult": "grandma",
   "scene": {
    "bg": "church",
    "me": [
     "confused",
     "shrug"
    ],
    "them": [
     [
      "grandma",
      "happy",
      "together"
     ],
     [
      "k7",
      "annoyed",
      "crossed"
     ]
    ]
   },
   "choices": [
    {
     "id": "learn",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Whisper to Grandma, “Can you show me where we are?” and follow along in the book",
     "impact": "Grandma gets to share something that matters to her, and you stop feeling lost. Different churches worship in different ways. Jesus said what matters is worshiping God honestly, not the style or the place.",
     "next": "After church, ask Grandma which part she loves most and why. Tell Ximena one thing you liked too.",
     "close": "God is worshiped in many ways, and you can join in any of them."
    },
    {
     "id": "copy",
     "kind": "mixed",
     "act": "giveIn",
     "to": 1,
     "label": "Shrug at Ximena and just copy everyone else, counting the minutes until it’s over",
     "impact": "You didn’t put down Grandma’s church, which is kind. But copying without joining in keeps you an outsider the whole time. You might leave thinking it was boring when you never really tried.",
     "next": "Pick one part, like the prayer everyone reads together, and really mean the words as you say them.",
     "close": "Joining in, even a little, changes how a place feels."
    },
    {
     "id": "agree",
     "kind": "risky",
     "act": "joke",
     "to": 1,
     "label": "Whisper back, “So boring,” and roll your eyes together",
     "impact": "Feeling lost is uncomfortable, and agreeing with Ximena makes you feel less alone. But Grandma is right there, and this church is home to her. Making fun of it could hurt her, even if she pretends not to notice.",
     "next": "Stop the whispering. Afterward, say, “Grandma, I didn’t know how it works. Will you explain it?”",
     "close": "Different doesn’t mean worse."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are visiting Grandma, so you go to her church instead of yours. There is no band, just an organ. Everyone reads prayers from a book. You don’t know when to stand or sit. Your cousin Ximena whispers, “Our church is way better.”",
     "ask": "Ximena wants you to agree. What do you do?",
     "talk": "Have you ever worshiped in a way that felt new to you? What did you notice about God there?",
     "choices": {
      "learn": {
       "label": "Whisper, “Grandma, can you show me where we are?” and follow along",
       "impact": "Grandma gets to share something she loves, and you stop feeling lost. Churches worship in different ways. Jesus said what matters is worshiping God with an honest heart.",
       "next": "After church, ask Grandma which part she loves most. Tell Ximena one thing you liked.",
       "close": "God hears worship in many different styles."
      },
      "copy": {
       "label": "Shrug at Ximena and copy everyone, counting the minutes",
       "impact": "You didn’t make fun of Grandma’s church, and that is kind. But you never really join in. You might leave thinking it was boring without really trying.",
       "next": "Pick one part, like the prayer everyone reads, and really mean the words.",
       "close": "Joining in, even a little, makes a big difference."
      },
      "agree": {
       "label": "Whisper back, “So boring,” and roll your eyes",
       "impact": "Feeling lost is hard, and agreeing feels less lonely. But Grandma is right there, and this church is home to her. Her feelings could get hurt.",
       "next": "Stop whispering. After church, say, “Grandma, can you explain how it works?”",
       "close": "Different doesn’t mean worse."
      }
     }
    },
    "early": {
     "text": "You go to Grandma’s church. It is not like your church. There is no band. You don’t know when to stand. Your cousin Ximena says, “Our church is better.”",
     "ask": "Ximena wants you to agree. What do you do?",
     "talk": "Have you been to a church that was different? What did you like?",
     "choices": {
      "learn": {
       "label": "Ask Grandma, “Can you show me?”",
       "impact": "Grandma is happy to help. Now you can join in. God hears you in every church.",
       "next": "Ask Grandma what part she loves best.",
       "close": "You can worship God in any church."
      },
      "copy": {
       "label": "Copy everyone, but wait for it to end",
       "impact": "You are polite. That is good. But you do not really join in.",
       "next": "Pick one song or prayer. Say the words like you mean them.",
       "close": "Joining in makes it feel better."
      },
      "agree": {
       "label": "Say, “Yeah, it’s boring,” and make a face",
       "impact": "You feel lost, so you agree. But Grandma can see. Her feelings might get hurt.",
       "next": "Say sorry to Grandma. Ask her to tell you about her church.",
       "close": "Different is not worse."
      }
     }
    },
    "high": {
     "text": "You’re at Grandma’s church for the holiday weekend. No band, no screens, just an organ, a prayer book, and a lot of standing, sitting and kneeling you don’t know the cues for. You’re a beat behind on everything. Your cousin Ximena leans over and mutters, “This is painful. Our church is so much better.”",
     "ask": "Ximena is waiting for you to agree. What do you do?",
     "talk": "When have you worshiped in a style that felt foreign to you? What did it show you about God that your usual style might not?",
     "choices": {
      "learn": {
       "label": "Lean over and ask Grandma, “Can you show me where we are?” then follow along",
       "impact": "Grandma gets to share something that clearly matters to her, and you stop feeling like an outsider. Churches worship in very different ways. Jesus said the place and the style aren’t the point. What matters is worshiping God honestly, in spirit and in truth.",
       "next": "Afterward, ask Grandma which part means the most to her and why. Then tell Ximena one thing that surprised you.",
       "close": "God is worshiped in many styles, and you can meet him in any of them."
      },
      "copy": {
       "label": "Shrug at Ximena and mechanically copy everyone, waiting for it to end",
       "impact": "You didn’t trash Grandma’s church, which is decent. But going through the motions keeps you an observer for the whole hour. You might leave with your opinion confirmed, without ever really trying to enter in.",
       "next": "Choose one part, like the prayer everyone reads aloud, and actually mean the words. Notice what that’s like.",
       "close": "Entering in, even a little, changes what you experience."
      },
      "agree": {
       "label": "Mutter back, “Seriously, it’s so slow,” and trade eye rolls",
       "impact": "Feeling lost is uncomfortable, and siding with Ximena makes it less lonely. But Grandma is sitting right there, and this church has been her home for decades. Writing it off could hurt her, and it treats your own preference as the only real way to worship.",
       "next": "Drop it now. After the service, say, “Grandma, I didn’t know any of the cues. Can you walk me through it?”",
       "close": "Different doesn’t mean worse."
      }
     }
    },
    "adult": {
     "text": "You’re home for the holidays, so you’re at Grandma’s church instead of your own. No band and no screens, just an organ, a prayer book and cues you don’t remember. You feel a beat behind on everything. Your cousin Ximena, sitting beside you, whispers, “I forgot how slow this is. Our churches are so much better.”",
     "ask": "Ximena is waiting for you to agree. What do you do?",
     "talk": "When have you worshiped in a tradition unlike your own? What did it show you about God that your usual style might not?",
     "choices": {
      "learn": {
       "label": "Lean toward Grandma and ask, “Can you show me where we are?” then follow along",
       "impact": "Grandma gets to share something that clearly matters to her, and you stop feeling like a visitor. Churches worship in very different ways. Jesus said the place and the style aren’t the point. What matters is worshiping God honestly, in spirit and in truth.",
       "next": "Over lunch, ask Grandma what this service has meant to her over the years. Share with Ximena one thing that moved you.",
       "close": "God is worshiped in many traditions, and you can meet him in any of them."
      },
      "copy": {
       "label": "Shrug at Ximena and go through the motions politely until it ends",
       "impact": "You didn’t dismiss Grandma’s church, which is gracious. But going through the motions keeps you a spectator for the whole hour. You may leave with your preference confirmed, never having let the service reach you.",
       "next": "Choose one part, like the prayer everyone reads together, and pray it as your own. Notice what that is like.",
       "close": "Entering in, even a little, changes what you receive."
      },
      "agree": {
       "label": "Whisper back, “I know, it’s so slow,” and trade a knowing look",
       "impact": "Feeling out of step is uncomfortable, and agreeing with Ximena makes it less lonely. But Grandma is right beside you, and this church has been her spiritual home for decades. Dismissing it could wound her, and it treats your own style as the measure of real worship.",
       "next": "Let it go now. After the service, ask, “Grandma, I’ve forgotten the rhythm of this. Will you walk me through it?”",
       "close": "Different doesn’t mean worse."
      }
     }
    }
   }
  },
  {
   "id": "worship-thursday",
   "title": "Family song night",
   "place": "Living room · Thursday evening",
   "verse": {
    "ref": "Deuteronomy 6:6–7",
    "usfm": "DEU.6.6-7"
   },
   "text": "Dad has started something new: every Thursday after dinner, the family sings one song, reads a few verses, and shares one thing from the week. Your little sister Hana loves it. You think it’s kind of awkward, and your game is waiting. Dad calls, “Ready?”",
   "ask": "Dad and Hana are waiting. What do you do?",
   "alt": "In a living room, your dad looks hopeful while your little sister waves happily and you rub the back of your neck.",
   "talk": "What would make worshiping at home feel more like yours? Where do you notice God on regular weekdays?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "dad",
      "hopeful",
      "half"
     ],
     [
      "k8",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "excuse",
     "kind": "risky",
     "act": "lie",
     "label": "Call back, “I’ve got a ton of homework,” and close your door",
     "impact": "Feeling awkward about something new is normal, and an excuse is the easy way out. But Dad might find out the homework was really a game, and Hana notices you’re missing. It also keeps the awkward feeling around, because you never get used to it.",
     "next": "Open the door and say, “Sorry, I don’t actually have homework. Can I still join?”",
     "close": "Awkward things often get easier once you’re in them."
    },
    {
     "id": "pick",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Come in and say, “Can I pick the song this week?”",
     "impact": "Joining is easier when part of it is yours. Picking a song you actually like makes the night feel less like Dad’s thing and more like the family’s. Worship isn’t only for Sunday. It can happen in a living room on a Thursday.",
     "next": "Choose a song before next week. You could also offer to read the verses one Thursday.",
     "close": "Worship can happen at home, on any day of the week."
    },
    {
     "id": "arms",
     "kind": "mixed",
     "act": "silent",
     "label": "Come sit down, but stay quiet with your arms crossed the whole time",
     "impact": "You showed up, and that means something to Dad. But sitting there with your arms crossed tells everyone you’d rather be somewhere else. Hana might start to think it’s not cool to join in.",
     "next": "Try one small piece, like sharing one thing from your week. You don’t have to love it yet to take part.",
     "close": "Showing up is a start. Joining in is the next step."
    }
   ],
   "levels": {
    "upper": {
     "text": "Dad started something new. Every Thursday after dinner, the family sings a song, reads a few verses, and shares about the week. Your little sister Hana loves it. You feel a bit silly, and your game is waiting. Dad calls, “Ready?”",
     "ask": "Dad and Hana are waiting. What do you do?",
     "talk": "What would make family worship feel more like yours? Where do you notice God on a normal weekday?",
     "choices": {
      "excuse": {
       "label": "Call, “I have lots of homework,” and close your door",
       "impact": "Feeling silly about something new is normal. But Dad might find out it was really a game. Hana will notice you are missing too.",
       "next": "Open the door and say, “Sorry, I don’t really have homework. Can I come?”",
       "close": "New things often get easier once you try them."
      },
      "pick": {
       "label": "Come in and ask, “Can I pick the song this week?”",
       "impact": "Joining is easier when part of it is yours. A song you like makes the night feel like the whole family’s. Worship isn’t just for Sunday.",
       "next": "Pick a song for next week. You could also read the verses one night.",
       "close": "You can worship God at home on a Thursday."
      },
      "arms": {
       "label": "Sit down, but stay quiet with your arms crossed",
       "impact": "You came, and that matters to Dad. But crossed arms say you don’t want to be there. Hana might think joining in is not cool.",
       "next": "Try one small part, like sharing one thing from your week.",
       "close": "Showing up is a start. Joining in is next."
      }
     }
    },
    "early": {
     "text": "After dinner, Dad says it is family song time. Your little sister Hana claps. You want to keep playing your game. You feel a little shy.",
     "ask": "Dad says, “Ready?” What do you do?",
     "talk": "How do you like to sing or pray at home?",
     "choices": {
      "excuse": {
       "label": "Say, “I’m busy,” and keep playing",
       "impact": "You want to play, and that is okay. But you are not really busy. Hana misses you.",
       "next": "Go to Dad and say, “Can I come now?”",
       "close": "Family time is better with you."
      },
      "pick": {
       "label": "Come and ask, “Can I pick the song?”",
       "impact": "You get to choose a song you like. Hana sings with you. You can sing to God at home too.",
       "next": "Think of a song to pick next time.",
       "close": "You can sing to God any day."
      },
      "arms": {
       "label": "Come, but sit with your arms crossed",
       "impact": "You came. That is good. But you look grumpy, and Hana feels sad.",
       "next": "Sing one song with Hana.",
       "close": "Join in, just a little."
      }
     }
    },
    "high": {
     "title": "Family worship night",
     "text": "Dad has started a weekly family worship night: one song, a few verses, and everyone shares something from their week. Your little sister Hana loves it. You find it a little forced, you have a paper due, and your friends are online. Dad leans into the hallway: “Ready?”",
     "ask": "Dad and Hana are waiting. What do you do?",
     "talk": "What would make faith at home feel like your own rather than something assigned? Where do you notice God during an ordinary week?",
     "choices": {
      "excuse": {
       "label": "Call back, “I really need to work on my paper,” even though you were going to game first",
       "impact": "A new family ritual can feel forced at your age, and the paper is a believable out. But Dad may figure out what you were actually doing, and Hana notices when you skip. Avoiding it also means it never gets a chance to feel less awkward.",
       "next": "Go out and say, “Honestly, I was going to game first. Can I still join?” Owning it costs less than being caught.",
       "close": "Awkward things often loosen up once you’re in them."
      },
      "pick": {
       "label": "Come in and say, “Can I pick the song this week, and maybe the passage too?”",
       "impact": "Owning part of it changes the whole thing. Choosing a song you connect with makes it less Dad’s project and more the family’s. It also turns worship from a Sunday-only thing into part of an ordinary week.",
       "next": "Choose something before next Thursday. You might even offer to lead one night, which Hana would probably love.",
       "close": "Worship can live in a living room on a Thursday."
      },
      "arms": {
       "label": "Show up, but sit back with your arms crossed and say as little as possible",
       "impact": "You came, and that matters more to Dad than he’ll say. But your body language says you’re there under protest, and Hana is watching how you treat it. Younger kids often learn from older siblings what counts as cool.",
       "next": "Take one small part, like sharing one honest thing from your week. You don’t have to love it yet to be in it.",
       "close": "Showing up is a start. Joining in is the next step."
      }
     }
    },
    "adult": {
     "title": "Family worship night",
     "text": "You’re staying with your parents for a few weeks between apartments. Dad has started a Thursday family worship night: one song, a few verses, and everyone shares from their week. Your younger sister Hana loves it. You find it a little forced, and you have work emails to answer. Dad calls from the living room, “Ready?”",
     "ask": "Dad and Hana are waiting. What do you do?",
     "talk": "What would make worship at home feel like your own? Where do you notice God in the middle of an ordinary week?",
     "choices": {
      "excuse": {
       "label": "Call back, “I’m swamped with work tonight,” though the emails could easily wait",
       "impact": "Joining your parents’ new ritual as an adult can feel strange, and work is an easy reason. But Dad will likely sense it, and Hana notices who shows up. Avoiding it also means it never gets the chance to feel less awkward.",
       "next": "Go out and say, “Honestly, the emails can wait. Can I join?” A small honest correction goes a long way.",
       "close": "Awkward things often loosen up once you’re in them."
      },
      "pick": {
       "label": "Come in and ask, “Can I pick the song this week, and maybe share a passage?”",
       "impact": "Taking part of it as your own changes the evening. Choosing a song you connect with makes it less Dad’s project and more the family’s, and it makes worship part of an ordinary weeknight instead of only a Sunday thing.",
       "next": "Bring a song and a passage next Thursday. You might also ask Dad what prompted him to start this.",
       "close": "Worship can live in a living room on a Thursday."
      },
      "arms": {
       "label": "Sit with them, but hang back with your arms crossed and say as little as possible",
       "impact": "You came, and that probably means more to Dad than he will say. But holding back signals you are there under protest, and Hana notices. Family traditions take their shape from the people who show up fully.",
       "next": "Take one small part, like sharing one honest thing from your week. You don’t have to love it to be present in it.",
       "close": "Showing up is a start. Joining in is the next step."
      }
     }
    }
   }
  },
  {
   "id": "worship-helper",
   "title": "Six Sundays in a row",
   "place": "Church hall · after the service",
   "verse": {
    "ref": "Luke 5:15–16",
    "usfm": "LUK.5.15-16"
   },
   "text": "Ms. Kowalski catches you by the snack table. “You’re so good with the little ones. Can you help in the kids’ room next week?” You’ve said yes five Sundays in a row, and you haven’t sat in your own youth class since. You’re tired, and you miss your friends.",
   "ask": "Ms. Kowalski is waiting for an answer. What do you do?",
   "alt": "In a church hall by a table, a hopeful leader talks to you while you hug your arms.",
   "talk": "When is it hard for you to say no to something good? What helps you know when you need a break?",
   "adult": "leader",
   "scene": {
    "bg": "cafe",
    "me": [
     "overwhelmed",
     "hug"
    ],
    "them": [
     [
      "leader",
      "hopeful",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "yes",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Smile and say, “Sure,” even though you’re worn out",
     "impact": "Helping the little kids is a real gift, and you care about them. But saying yes when you’re empty usually turns into quiet grumbling. Ms. Kowalski thinks everything is fine, so she won’t look for anyone else.",
     "next": "Tell her this week, “I’m happy to help sometimes, but I need some Sundays in my own class.”",
     "close": "A yes means more when a no is allowed too."
    },
    {
     "id": "vanish",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Maybe,” then just don’t show up next Sunday",
     "impact": "Saying no to a grown-up face to face is hard, so slipping away feels easier. But Ms. Kowalski might be left alone with a room full of little kids. She’s more likely to understand a no than a no-show.",
     "next": "Send her a message today: “I’m sorry, I can’t help next week. I need a break to be in my own class.”",
     "close": "A clear no is kinder than quietly disappearing."
    },
    {
     "id": "break",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “I love helping, but I need a few Sundays in my own class. Can I come back next month?”",
     "impact": "You’re honest and kind at the same time. Ms. Kowalski gets time to find someone else, and you get to worship and learn too. Even when crowds kept coming to Jesus for help, he often slipped away to quiet places to pray.",
     "next": "Pick a Sunday next month and offer it to her. Then enjoy your youth class without feeling bad about it.",
     "close": "Serving and resting both have a place."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Kowalski finds you by the snack table. “You’re great with the little kids. Can you help in their room next week?” You have said yes five Sundays in a row. You miss your own class and your friends. You feel tired.",
     "ask": "Ms. Kowalski is waiting. What do you do?",
     "talk": "When is it hard to say no to something good? How do you know when you need a break?",
     "choices": {
      "yes": {
       "label": "Smile and say, “Sure,” even though you feel worn out",
       "impact": "Helping the little kids is a real gift. But saying yes when you’re tired can turn into grumbling. Ms. Kowalski won’t know you need a break.",
       "next": "Tell her, “I like helping, but I need some Sundays in my own class.”",
       "close": "A yes means more when a no is okay too."
      },
      "vanish": {
       "label": "Say, “Maybe,” then just don’t come next Sunday",
       "impact": "Saying no to a grown-up is hard, so slipping away feels easier. But Ms. Kowalski could be alone with lots of little kids. She would rather hear a no.",
       "next": "Tell her today, “Sorry, I can’t help next week. I need a break.”",
       "close": "A clear no is kinder than not showing up."
      },
      "break": {
       "label": "Say, “I love helping, but I need a break. Can I come back next month?”",
       "impact": "You are honest and kind. Ms. Kowalski has time to find a helper. Even when crowds needed Jesus, he went to quiet places to pray.",
       "next": "Pick a Sunday next month to help. Then enjoy your own class.",
       "close": "Helping and resting both matter to God."
      }
     }
    },
    "early": {
     "title": "Snack helper again?",
     "place": "Church snack table · Sunday",
     "text": "Ms. Kowalski asks, “Can you be my snack helper again?” You helped for many Sundays. You miss story time with your friends. You feel tired.",
     "ask": "Ms. Kowalski is waiting. What do you do?",
     "talk": "When do you need a break? How do you say no kindly?",
     "choices": {
      "yes": {
       "label": "Say yes, but feel tired and grumpy",
       "impact": "Helping is kind. But you are tired. Grumpy helping is not much fun.",
       "next": "Tell her, “I need a break from helping.”",
       "close": "It is okay to need a break."
      },
      "vanish": {
       "label": "Say, “Maybe,” and then stay away next week",
       "impact": "Saying no is hard. But Ms. Kowalski waits for you. She does not know where you are.",
       "next": "Tell her, “I can’t help this week.”",
       "close": "A kind no is better than staying away."
      },
      "break": {
       "label": "Say, “I need a break. Can I help next month?”",
       "impact": "You tell the truth kindly. Ms. Kowalski finds another helper. You get story time with your friends.",
       "next": "Pick a day next month to help again.",
       "close": "Helping and resting are both good."
      }
     }
    },
    "high": {
     "text": "Ms. Kowalski catches you by the coffee table after the service. “The kids adore you. Can you lead the second-grade room again next week?” You’ve covered it five Sundays straight, missed every youth service, and you’re running on fumes with finals coming. Saying no to her feels almost selfish.",
     "ask": "Ms. Kowalski is waiting. What do you do?",
     "talk": "Why can saying no to good things feel selfish? How do you notice when serving has started to empty you instead of fill you?",
     "choices": {
      "yes": {
       "label": "Smile and say, “Sure, no problem,” while you feel yourself sinking",
       "impact": "Serving those kids is a real gift, and you care about them. But a yes on empty usually leaks out as resentment, sometimes toward the kids themselves. And Ms. Kowalski has no reason to recruit anyone else while you keep agreeing.",
       "next": "This week, tell her plainly: “I love this, but I need some Sundays in youth. Can we find a rotation?”",
       "close": "A yes means more when no is also an option."
      },
      "vanish": {
       "label": "Give a vague “Maybe,” then quietly not show up next week",
       "impact": "Saying no to someone you respect, face to face, is genuinely hard, so drifting off feels gentler. But it could leave Ms. Kowalski alone with a room of seven-year-olds. Most leaders handle a clear no far better than a silent no-show.",
       "next": "Message her today: “I’m sorry, I can’t cover next week. I need a break and some time in youth.”",
       "close": "A clear no is kinder than a quiet disappearance."
      },
      "break": {
       "label": "Tell her, “I love doing this, but I need a few weeks off. Could I come back on a rotation?”",
       "impact": "You’re honest and generous in the same breath. Ms. Kowalski gets time to build a team, and you get to be poured into, not only pour out. Even with crowds waiting to be healed, Jesus often slipped away to quiet places to pray.",
       "next": "Offer her specific dates next month. Then go to youth without explaining yourself to anyone, including your own guilt.",
       "close": "Serving and resting both belong in a life with God."
      }
     }
    },
    "adult": {
     "text": "Ms. Kowalski catches you at the coffee table after the service. “Can you take the kids’ class again next week? Nobody does it like you.” You’ve taught every Sunday for six weeks, missed every sermon, and between work and home you’re running on empty. Saying no to her feels almost selfish.",
     "ask": "Ms. Kowalski is waiting. What do you do?",
     "talk": "Why does saying no to good things sometimes feel selfish? How do you tell when serving has started to drain you instead of fill you?",
     "choices": {
      "yes": {
       "label": "Smile and say, “Of course,” while privately feeling yourself sink",
       "impact": "Serving those children is a real gift, and you care about them. But a yes given on empty often turns into quiet resentment. And Ms. Kowalski has no reason to recruit anyone else while you keep agreeing.",
       "next": "This week, tell her plainly: “I love this, but I need some Sundays in the service. Can we build a rotation?”",
       "close": "A yes means more when no is also an option."
      },
      "vanish": {
       "label": "Give a vague “Let me check,” then never quite get back to her",
       "impact": "Saying no to someone you respect is hard, so letting it drift feels gentler. But she may be left scrambling on Saturday night for a room of children. Most leaders handle a clear no far better than an answer that never comes.",
       "next": "Message her today: “I’m sorry, I can’t take next week. I need a break and some time in the service.”",
       "close": "A clear no is kinder than silence."
      },
      "break": {
       "label": "Tell her, “I love teaching them, but I need a few weeks off. Could we set up a rotation?”",
       "impact": "You are honest and generous in the same breath. Ms. Kowalski gets time to build a team, and you get to receive, not only give. Even with crowds waiting to be healed, Jesus often slipped away to quiet places to pray.",
       "next": "Offer specific dates next month. Then sit through the sermon without apologizing to anyone, including yourself.",
       "close": "Serving and resting both belong in a life with God."
      }
     }
    }
   }
  },
  {
   "id": "worship-pew",
   "title": "Still mad in the pew",
   "place": "Church · Sunday morning",
   "verse": {
    "ref": "Matthew 5:23–24",
    "usfm": "MAT.5.23-24"
   },
   "text": "You and your sister Priya fought over the bathroom this morning, and you called her selfish. The car ride was silent. Now the first song is starting, and Priya stands right beside you, staring at the floor. Your jaw is still tight.",
   "ask": "The song is starting. What do you do?",
   "alt": "In a church, your sister stands looking hurt and down while you cross your arms beside her.",
   "talk": "What do you do when you come to church still upset with someone? How has making up with someone changed how you felt?",
   "scene": {
    "bg": "church",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "k10",
      "stung",
      "down"
     ]
    ],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "sorry",
     "kind": "strong",
     "act": "honest",
     "label": "Lean over and whisper, “I’m sorry I called you selfish,” then sing",
     "impact": "A short sorry can melt a whole silent morning. It’s hard to sing about God’s love while you’re holding a grudge against the person next to you. Jesus taught that making things right with someone is part of worship.",
     "next": "After church, talk about the bathroom for real, like making a morning schedule together.",
     "close": "Making peace can be the first song you sing."
    },
    {
     "id": "glare",
     "kind": "risky",
     "act": "silent",
     "label": "Keep your arms crossed and skip singing so Priya knows you’re still mad",
     "impact": "You’re still upset, and that makes sense. But staying stiff makes the fight follow you into church. Priya might feel worse, and so might you, all through the service.",
     "next": "Even halfway through, you can whisper, “Sorry about this morning.” It’s never too late in the service.",
     "close": "A grudge is heavy to carry into church."
    },
    {
     "id": "prayonly",
     "kind": "mixed",
     "act": "pray",
     "label": "Pray, “God, help me not be mad,” but keep ignoring Priya",
     "impact": "Bringing your anger to God is a good, honest step. But Priya is still standing there hurt, and she can’t hear your prayer. The prayer might work best if it leads you to talk to her.",
     "next": "Pray, then turn to Priya and say, “Sorry I called you selfish.” Let the prayer go somewhere.",
     "close": "Prayer is a good start. Making up finishes it."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and your sister Priya fought over the bathroom this morning. You called her selfish. The car ride was quiet. Now the first song starts, and Priya stands next to you, looking at the floor. Your jaw still feels tight.",
     "ask": "The song is starting. What do you do?",
     "talk": "What do you do when you come to church still upset? How did making up with someone change how you felt?",
     "choices": {
      "sorry": {
       "label": "Whisper, “I’m sorry I called you selfish,” then sing",
       "impact": "A short sorry can fix a quiet, grumpy morning. It’s hard to sing about God’s love while you stay mad at the person next to you. Jesus said making up is part of worship.",
       "next": "After church, make a bathroom plan together so mornings go better.",
       "close": "Making peace can be your first song."
      },
      "glare": {
       "label": "Cross your arms and don’t sing so Priya knows you’re mad",
       "impact": "You are still upset, and that makes sense. But the fight follows you into church. Priya might feel worse, and so might you.",
       "next": "You can still whisper, “Sorry about this morning,” anytime in the service.",
       "close": "A grudge is heavy to carry."
      },
      "prayonly": {
       "label": "Pray, “God, help me not be mad,” but keep ignoring Priya",
       "impact": "Telling God about your anger is a good step. But Priya is still hurt, and she can’t hear your prayer. Your prayer can lead you to talk to her.",
       "next": "Pray, then turn and say, “Sorry I called you selfish.”",
       "close": "Prayer is a good start. Making up finishes it."
      }
     }
    },
    "early": {
     "title": "Still mad at church",
     "text": "You and your sister Priya had a fight this morning. You said a mean thing. Now you are at church. Priya stands next to you. She looks sad.",
     "ask": "The song is starting. What do you do?",
     "talk": "What helps you make up after a fight?",
     "choices": {
      "sorry": {
       "label": "Whisper, “Sorry I was mean,” and sing",
       "impact": "Priya smiles a little. You both feel better. Now you can sing together.",
       "next": "Give Priya a hug after church.",
       "close": "Making up helps your heart sing."
      },
      "glare": {
       "label": "Cross your arms and don’t sing",
       "impact": "You still feel mad. That is okay. But now you and Priya both feel bad.",
       "next": "Whisper, “Sorry about this morning.”",
       "close": "It is never too late to say sorry."
      },
      "prayonly": {
       "label": "Ask God to help, but don’t talk to Priya",
       "impact": "Talking to God is good. But Priya is still sad. She did not hear you.",
       "next": "Pray, then say sorry to Priya too.",
       "close": "Pray, then make up."
      }
     }
    },
    "high": {
     "text": "You and your sister Priya got into it over the bathroom this morning, and you called her selfish loudly enough for the whole house to hear. The drive was completely silent. Now the band starts the first song, Priya is next to you staring at the floor, and you can still feel your pulse in your jaw.",
     "ask": "The first song is starting. What do you do?",
     "talk": "What do you do when you walk into worship still angry at someone? When has making things right changed how you felt about God, too?",
     "choices": {
      "sorry": {
       "label": "Lean over and quietly say, “I’m sorry I called you selfish,” then sing",
       "impact": "Two seconds of humility can undo a whole silent morning. It’s hard to mean a song about God’s love while you’re freezing out the person beside you. Jesus taught that making things right with someone can come even before bringing your offering.",
       "next": "After church, actually solve the bathroom problem, maybe with a schedule. The apology lasts longer when the cause gets fixed.",
       "close": "Making peace can be the first act of worship."
      },
      "glare": {
       "label": "Keep your arms crossed and sit out the singing so Priya knows you’re still mad",
       "impact": "You’re still angry, and you haven’t had time to cool off. But holding the line drags the fight into the service. Priya likely feels worse, and the hour you could have spent with God gets spent replaying the argument.",
       "next": "Even mid-service, you can whisper, “Sorry about this morning.” There’s no point where it’s too late to start fixing it.",
       "close": "A grudge is heavy to carry into church."
      },
      "prayonly": {
       "label": "Silently pray, “God, help me let this go,” while continuing to ignore Priya",
       "impact": "Bringing your anger to God is honest and good. But Priya is standing right there, and she can’t hear what you just prayed. Sometimes the answer to that prayer looks like turning to the person beside you.",
       "next": "Finish the prayer, then turn and say, “Sorry I called you selfish.” Let it go somewhere.",
       "close": "Prayer is a good start. Making up finishes it."
      }
     }
    },
    "adult": {
     "text": "You and your teenage daughter Priya argued in the car about how late she was getting ready, and you said, “You’re so selfish,” more sharply than you meant to. The rest of the drive was silent. Now the first song begins, Priya stands beside you staring at the floor, and your jaw is still tight.",
     "ask": "The first song is starting. What do you do?",
     "talk": "What do you do when you come to worship still upset with someone at home? When has making things right changed how you felt about God?",
     "choices": {
      "sorry": {
       "label": "Lean over and quietly say, “I’m sorry I called you selfish,” then sing",
       "impact": "A quick, sincere apology can undo a whole silent morning, and it shows Priya what repair looks like. It is hard to mean a song about God’s love while freezing out the person beside you. Jesus taught that making things right can come even before bringing your offering.",
       "next": "After church, solve the real problem together, maybe an earlier alarm or a plan for Sunday mornings. Repair lasts longer when the cause is addressed.",
       "close": "Making peace can be the first act of worship."
      },
      "glare": {
       "label": "Keep your arms crossed and skip the singing so Priya knows she crossed a line",
       "impact": "You are still frustrated, and the lateness was a real problem. But staying cold brings the argument into the service. Priya likely feels worse, and the hour you could have spent with God gets spent replaying the car ride.",
       "next": "Even mid-service, you can whisper, “I’m sorry about the car.” It is never too late for a parent to go first.",
       "close": "A grudge is heavy to carry into church."
      },
      "prayonly": {
       "label": "Silently pray, “God, help me let this go,” while still not looking at Priya",
       "impact": "Bringing your frustration to God is honest and good. But Priya is right there, and she cannot hear what you just prayed. Sometimes the answer to that prayer is simply to turn to the person beside you.",
       "next": "Finish the prayer, then turn and say, “I’m sorry I called you selfish.” Let it go somewhere.",
       "close": "Prayer is a good start. Making up finishes it."
      }
     }
    }
   }
  },
  {
   "id": "worship-sleepover",
   "title": "Sunday after the sleepover",
   "place": "Your house · Sunday morning",
   "verse": {
    "ref": "Psalm 122:1",
    "usfm": "PSA.122.1"
   },
   "text": "Freya slept over last night, and you both stayed up way too late laughing. Now Mom calls from the hall, “Church in forty minutes.” Freya’s family doesn’t go to church, and she looks unsure. Your eyes are heavy, and part of you wishes you could stay in bed.",
   "ask": "Freya is looking at you. What do you do?",
   "alt": "In a living room, your mom smiles and waves while your friend hugs her arms and looks unsure, and you shrug.",
   "talk": "What would you want a friend to know before visiting your church? What makes you glad to go?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "shrug"
    ],
    "them": [
     [
      "k3",
      "nervous",
      "hug"
     ],
     [
      "mom",
      "smile",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "boring",
     "kind": "mixed",
     "act": "joke",
     "label": "Get ready, but keep telling Freya, “Sorry, it’s boring. It’ll be over soon”",
     "impact": "You’re trying to make Freya comfortable, and that’s kind. But calling it boring before she even gets there sets her up to dislike it. She might also wonder why you go, if you don’t like it.",
     "next": "Tell her one thing you actually like, such as, “The music is good, and there are donuts after.”",
     "close": "Share what you like about church, not just what you put up with."
    },
    {
     "id": "invite",
     "kind": "strong",
     "act": "ask",
     "label": "Ask Freya, “Want to come with us? It’s fine if you’d rather go home,” then check with Mom",
     "impact": "Freya gets a real choice, with no pressure. If she comes, she’ll know you want her there. If she goes home, she’ll know that’s okay too. Either way, you treated her like a friend, not a project.",
     "next": "Tell Mom what Freya picked so she can call Freya’s parents. If Freya comes, sit together and explain anything new.",
     "close": "An invitation is a gift, not a test."
    },
    {
     "id": "pretend",
     "kind": "risky",
     "act": "hide",
     "label": "Pull the blanket over your head and whisper, “Let’s pretend we’re asleep so we can skip”",
     "impact": "Being tired after a late night is real, and sleeping in sounds amazing. But pretending puts Freya in an awkward spot and leaves Mom guessing. If you’re worn out, Mom would probably rather hear it from you.",
     "next": "Get up and tell Mom the truth: “We stayed up too late. We’re really tired.” Then decide together.",
     "close": "Being honest about feeling tired works better than hiding."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friend Freya slept over, and you stayed up too late laughing. Now Mom calls, “Church in forty minutes.” Freya’s family doesn’t go to church, and she looks unsure. Your eyes feel heavy.",
     "ask": "Freya is looking at you. What do you do?",
     "talk": "What would you want a friend to know about your church? What makes you glad to go?",
     "choices": {
      "boring": {
       "label": "Get ready, but tell Freya, “Sorry, it’s boring. It ends soon”",
       "impact": "You want Freya to feel okay, and that’s kind. But calling it boring makes her expect a bad time. She might wonder why you go at all.",
       "next": "Tell her one thing you like: “The songs are fun, and there are snacks after.”",
       "close": "Share what you like about church."
      },
      "invite": {
       "label": "Ask, “Want to come with us? It’s okay if you want to go home,” then tell Mom",
       "impact": "Freya gets a real choice with no pressure. If she comes, she knows you want her there. If she goes home, that’s okay too.",
       "next": "Tell Mom what Freya picked. If she comes, sit together and explain new things.",
       "close": "An invitation is a gift, not a test."
      },
      "pretend": {
       "label": "Pull up the blanket and whisper, “Let’s pretend we’re asleep”",
       "impact": "Being tired is real, and sleeping in sounds great. But pretending puts Freya in a weird spot. Mom doesn’t know what’s going on.",
       "next": "Get up and tell Mom, “We stayed up too late. We’re really tired.”",
       "close": "Telling the truth works better than pretending."
      }
     }
    },
    "early": {
     "title": "Church after a sleepover",
     "text": "Your friend Freya slept at your house. You stayed up late. Now Mom says, “Time to get ready for church.” Freya looks unsure. You feel sleepy.",
     "ask": "Freya looks at you. What do you do?",
     "talk": "What do you like best about church?",
     "choices": {
      "boring": {
       "label": "Get ready, but say, “Sorry, church is boring”",
       "impact": "You want Freya to feel okay. That is kind. But now she thinks church will be bad.",
       "next": "Tell Freya one thing you like, like the songs.",
       "close": "Tell friends what you like."
      },
      "invite": {
       "label": "Ask, “Do you want to come? It’s okay if not”",
       "impact": "Freya gets to choose. She knows you want her there. Mom can help with the rest.",
       "next": "Tell Mom what Freya says.",
       "close": "Asking kindly is a gift."
      },
      "pretend": {
       "label": "Hide under the blanket and pretend to sleep",
       "impact": "You feel sleepy. That is okay. But pretending is not true, and Mom does not know.",
       "next": "Tell Mom, “We are very tired.”",
       "close": "Tell the truth, even when tired."
      }
     }
    },
    "high": {
     "text": "Freya stayed over after the game, and the two of you talked until almost three. Now Mom knocks: “Church in forty minutes.” Freya didn’t grow up going to church, and you can see her trying to read what’s expected of her. You’re exhausted, and part of you would love a reason to stay in bed.",
     "ask": "Freya is looking at you. What do you do?",
     "talk": "What would you want a friend to know before visiting your church? What actually makes you glad to go?",
     "choices": {
      "boring": {
       "label": "Get ready, but keep apologizing: “Sorry, it’s kind of boring. It’ll be over soon”",
       "impact": "You’re trying to make Freya comfortable, which is considerate. But framing it as boring sets her up to dislike it before she walks in. She might also quietly wonder why you go, if even you can’t say anything good about it.",
       "next": "Tell her one honest thing you like: “The music’s good, and the people are real.” Let her form her own opinion.",
       "close": "You can be honest about church and still be glad for it."
      },
      "invite": {
       "label": "Ask Freya, “Want to come with us? Totally fine if you’d rather head home,” then talk to Mom",
       "impact": "Freya gets a real choice, without pressure or guilt. If she comes, she knows you actually want her there. If she heads home, the friendship is untouched. Either way, you’ve treated her as a friend, not a project.",
       "next": "Let Mom know what Freya decides so the rides work out. If she comes, sit together and quietly explain anything unfamiliar.",
       "close": "An invitation is a gift, not a test."
      },
      "pretend": {
       "label": "Pull the blanket up and whisper, “Let’s fake being asleep and maybe she’ll let us skip”",
       "impact": "Being wiped out after a late night is real, and skipping sounds great. But pretending pulls Freya into a scheme in someone else’s house and leaves Mom guessing. If you’re genuinely exhausted, she’d probably rather hear it straight.",
       "next": "Get up and be honest: “We stayed up way too late. Can we talk about this morning?” Then decide together.",
       "close": "Owning that you’re tired beats hiding from it."
      }
     }
    },
    "adult": {
     "text": "You’re spending the holiday weekend at your mom’s house, and your old friend Freya came along. The two of you talked until almost three. Now Mom knocks: “Church in forty minutes.” Freya hasn’t been to church in years, and you can see her trying to figure out what’s expected. You’re exhausted, and staying in bed sounds wonderful.",
     "ask": "Freya is looking at you. What do you do?",
     "talk": "What would you want a friend to know before visiting your church? What actually makes you glad to go?",
     "choices": {
      "boring": {
       "label": "Get ready, but keep apologizing: “Sorry, it runs long. We’ll be quick after”",
       "impact": "You’re trying to make Freya comfortable, which is considerate. But apologizing for it ahead of time sets her up to endure it rather than experience it. She might also wonder what it means to you, if all you can do is apologize for it.",
       "next": "Tell her one honest thing you value: “My mom’s church has been good to us. I love the singing.” Let her form her own view.",
       "close": "You can be honest about church and still be glad for it."
      },
      "invite": {
       "label": "Ask Freya, “Want to come along? No pressure at all if you’d rather rest,” then tell Mom",
       "impact": "Freya gets a real choice, without pressure or guilt. If she comes, she knows she is wanted. If she stays, the friendship is untouched. Either way, you’ve treated her as a friend, not a project.",
       "next": "Let Mom know the plan. If Freya comes, sit together and quietly explain anything unfamiliar.",
       "close": "An invitation is a gift, not a test."
      },
      "pretend": {
       "label": "Stay quiet behind the door and hope Mom gives up and leaves without you",
       "impact": "Being exhausted after a late night is real, and rest would be welcome. But hiding from your own mother leaves her guessing and puts Freya in an awkward spot. If you need sleep, saying so plainly is simpler and kinder.",
       "next": "Open the door and say, “We stayed up far too late. Can we talk about this morning?” Then decide together.",
       "close": "Owning that you’re tired beats hiding from it."
      }
     }
    }
   }
  }
 ]
});
