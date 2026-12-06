/* ChoiceLabs — Work and doing your best (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js diligence */
CRData.pack({
 "topic": "diligence",
 "scenarios": [
  {
   "id": "diligence-pepper",
   "title": "Pepper’s rainy walk",
   "place": "Your street · rainy evening",
   "verse": {
    "ref": "Ephesians 6:6–7",
    "usfm": "EPH.6.6-7"
   },
   "text": "Walking Pepper after dinner is your job this month. Tonight it’s cold and drizzly, and nobody at home ever checks how far you go. At the corner, Pepper sniffs a puddle. Your fingers are freezing, and the full route takes twenty minutes.",
   "ask": "You’re at the corner. What do you do?",
   "alt": "Outside at evening, you stand alone on the street, hugging your arms against the cold.",
   "talk": "What is a job you do where nobody checks? How do you decide how well to do it?",
   "scene": {
    "bg": "dusk",
    "me": [
     "uneasy",
     "hug"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "short",
     "kind": "risky",
     "act": "walk",
     "label": "Turn around at the corner and tell yourself Pepper doesn’t mind",
     "impact": "Heading home early on a freezing night is easy to understand, and Pepper probably won’t complain. But she needs the walk to stay calm and healthy, and a shortcut nobody sees usually becomes the next night’s plan too.",
     "next": "Next time, decide the route before you leave the house. On a really bad night, ask Mom or Dad if a shorter walk is okay.",
     "close": "The way you work when nobody checks is the real way you work."
    },
    {
     "id": "full",
     "kind": "strong",
     "act": "pray",
     "label": "Pray a quick “Help me do this well,” zip your jacket, and walk the full route",
     "impact": "A short prayer turns a cold chore into something you do for God, not just for your parents. Pepper gets the walk she needs, and you get home knowing the job is really done, even though nobody will ever ask.",
     "next": "Ask for gloves or a warmer hat tomorrow, so the full route is easier on cold nights.",
     "close": "God sees the walks nobody else sees."
    },
    {
     "id": "sulk",
     "kind": "mixed",
     "act": "silent",
     "label": "Walk the whole route, but sulk and tug Pepper along the whole way",
     "impact": "You did the full twenty minutes, and that matters. But rushing Pepper past every smell turns her walk into a chore for her too, and you come home grumpier than you left. The time got done, but the care didn’t.",
     "next": "Pick one thing to enjoy on the walk, like the streetlights in the rain, and let Pepper sniff a few extra corners.",
     "close": "Doing a job well includes the attitude you bring to it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Walking Pepper after dinner is your job this month. Tonight it is cold and drizzly. Nobody at home checks how far you go. At the corner, Pepper sniffs a puddle. Your fingers are freezing, and the full walk takes twenty minutes.",
     "ask": "You are at the corner. What do you do?",
     "talk": "What is a job you do when nobody checks? How do you decide how well to do it?",
     "choices": {
      "short": {
       "label": "Turn around at the corner. Pepper won’t mind",
       "impact": "Wanting to get warm makes sense. But Pepper needs her walk to stay healthy and calm. A shortcut nobody sees often turns into the plan every night.",
       "next": "Next time, plan the route before you go. On a really bad night, ask Mom or Dad if a short walk is okay.",
       "close": "How you work when nobody checks is how you really work."
      },
      "full": {
       "label": "Pray, “God, help me do this well,” zip up, and walk the whole way",
       "impact": "A quick prayer turns a cold chore into something you do for God. Pepper gets the walk she needs. You come home knowing the job is really done.",
       "next": "Ask for warmer gloves tomorrow so cold walks are easier.",
       "close": "God sees the walks nobody else sees."
      },
      "sulk": {
       "label": "Walk the whole way, but sulk and pull Pepper along",
       "impact": "You did the full twenty minutes, and that counts. But Pepper gets rushed past every smell. You both come home grumpy.",
       "next": "Find one thing to enjoy, like the rain on the streetlights. Let Pepper sniff a little.",
       "close": "Doing a job well includes your attitude."
      }
     }
    },
    "early": {
     "title": "Pepper in the yard",
     "place": "Backyard · rainy evening",
     "text": "Your job is to take Pepper out to the yard after dinner. Tonight it is cold and wet. Pepper wants to play. Nobody is watching. You want to go back in fast.",
     "ask": "It is cold outside. What do you do?",
     "talk": "What is a job you do at home? Do you do it well when nobody looks?",
     "choices": {
      "short": {
       "label": "Run back inside after one minute",
       "impact": "You are cold, so that makes sense. But Pepper did not get to play. She may be wild inside later.",
       "next": "Next time, wear your warm coat. Play with Pepper the whole time.",
       "close": "Do your job well, even when no one looks."
      },
      "full": {
       "label": "Pray for help, zip your coat, and play with Pepper",
       "impact": "You ask God to help you. You do the whole job. Pepper is happy and tired.",
       "next": "Ask Mom for mittens. Cold days will be easier.",
       "close": "God sees the good jobs no one else sees."
      },
      "sulk": {
       "label": "Stay out, but cross your arms and pout",
       "impact": "You stay outside. That is good. But Pepper plays all alone, and you feel grumpy.",
       "next": "Throw the ball for Pepper. See if she makes you smile.",
       "close": "A happy heart makes a job better."
      }
     }
    },
    "high": {
     "text": "Walking Pepper after dinner is your job this semester, and your parents stopped checking months ago. Tonight it’s cold and drizzly, you have a test tomorrow, and your hands are numb. At the corner, Pepper stops to sniff a puddle. The full loop is twenty minutes. Home is two minutes away.",
     "ask": "You’re at the corner. What do you do?",
     "talk": "Where in your life does nobody check your work anymore? What shapes how you do it when the checking stops?",
     "choices": {
      "short": {
       "label": "Turn back at the corner and tell yourself Pepper doesn’t know the difference",
       "impact": "With a test tomorrow and frozen hands, the short way is easy to justify, and Pepper won’t file a complaint. But she needs the exercise to stay calm and healthy, and a shortcut nobody notices tends to become the new normal by next week.",
       "next": "Decide the route before you leave the house. If the weather is truly bad, ask your parents whether a shorter walk is fine, so it’s a decision and not a dodge.",
       "close": "Who you are when nobody checks is who you actually are."
      },
      "full": {
       "label": "Pray a quick “Help me do this well,” zip your jacket, and walk the full loop",
       "impact": "A ten-second prayer turns a cold chore into work you do for God, not for parents who might notice. Pepper gets what she needs, and you get home with the job actually done, which tends to make studying easier than guilt does.",
       "next": "Keep gloves by the door, and run through your test material in your head while you walk, so the full loop costs you less.",
       "close": "God sees the walks nobody else sees."
      },
      "sulk": {
       "label": "Walk the full loop, but sulk and drag Pepper past every smell",
       "impact": "You put in the full twenty minutes, which counts for something. But hurrying Pepper past everything she wants to sniff turns her walk into a chore for her as well, and you come home more irritated than you left. The time got done. The care didn’t.",
       "next": "Pick one thing to notice on the walk, like the rain under the streetlights, and give Pepper a few extra corners.",
       "close": "A job done with resentment is only half done."
      }
     }
    },
    "adult": {
     "text": "Your neighbor, Mrs. Ito, is recovering from knee surgery, and you offered to walk her dog, Pepper, every evening. Tonight it’s cold and drizzly after a long workday, and your hands are numb. At the corner, Pepper sniffs a puddle. The full route takes twenty minutes. Mrs. Ito will never know which way you went.",
     "ask": "You’re at the corner. What do you do?",
     "talk": "Where in your work or home life does nobody check anymore? What shapes how you do it when no one is watching?",
     "choices": {
      "short": {
       "label": "Turn back at the corner and tell yourself Pepper doesn’t know the difference",
       "impact": "After a long day in the cold, the short way is easy to justify, and Pepper won’t complain. But Mrs. Ito is counting on her dog getting real exercise while she can’t, and a shortcut nobody notices tends to become the new routine.",
       "next": "Decide the route before you leave. On a truly bad night, text Mrs. Ito and ask if a shorter walk is fine, so it’s her call, not a quiet cut.",
       "close": "Who you are when nobody checks is who you actually are."
      },
      "full": {
       "label": "Pray a quick “Help me do this well,” zip your jacket, and walk the full route",
       "impact": "A ten-second prayer turns a favor into work done for God, not just for a neighbor who might notice. Pepper gets what she needs, Mrs. Ito’s trust is honored, and you come home with nothing to explain to yourself.",
       "next": "Keep gloves by your door, and when you bring Pepper back, ask Mrs. Ito how her knee is doing.",
       "close": "God sees the walks nobody else sees."
      },
      "sulk": {
       "label": "Walk the full route, but sulk and hurry Pepper past every smell",
       "impact": "You put in the full twenty minutes, and that counts. But rushing Pepper turns her one outing of the day into a chore for her too, and the resentment you carry home tends to leak into your evening. The time got done. The care didn’t.",
       "next": "Pick one thing to notice on the walk, like the rain under the streetlights, and give Pepper a few extra corners.",
       "close": "A favor done with resentment is only half a favor."
      }
     }
    }
   }
  },
  {
   "id": "diligence-lettering",
   "title": "Lettering at eleven",
   "place": "Your bedroom · late on a school night",
   "verse": {
    "ref": "Matthew 11:28–30",
    "usfm": "MAT.11.28-30"
   },
   "text": "Your water cycle poster is due tomorrow, and it’s done except the title. You’ve redrawn the letters four times, and they still look crooked to you. It’s almost eleven. Dad knocks and says, “Lights out soon, okay?” Your eyes sting.",
   "ask": "The poster is on your desk. What do you do?",
   "alt": "In a bedroom at night, your dad leans in with a caring look and one hand out while you hold your head in your hands.",
   "talk": "Is there something you keep redoing because it never feels good enough? What helps you call something finished?",
   "adult": "dad",
   "scene": {
    "bg": "room",
    "me": [
     "overwhelmed",
     "headHold"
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
     "id": "again",
     "kind": "risky",
     "act": "write",
     "label": "Tell Dad, “Five more minutes,” then erase the title and start it over",
     "impact": "Caring about how your work looks is a good thing. But at eleven at night, tired hands usually make letters worse, not better. You could end up exhausted tomorrow over a title that probably looks fine to everyone else.",
     "next": "Set a rule before you start a project: two tries for anything, then it stays. Tonight, put the marker down and say, “It’s done.”",
     "close": "Done well is good. Done perfectly isn’t the goal."
    },
    {
     "id": "awake",
     "kind": "mixed",
     "act": "worry",
     "label": "Go to bed, but lie awake listing everything wrong with the poster",
     "impact": "Stopping was the right call, and your body will get some rest. But your mind keeps working the night shift, so you wake up tired anyway. The poster is finished. The worry about it isn’t.",
     "next": "When the list starts, tell God about it, then picture handing him the poster. Remind yourself, “I did my best, and that’s enough.”",
     "close": "God gives rest to your mind, not just your body."
    },
    {
     "id": "enough",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Ask Dad, “Does this look okay? I can’t tell anymore,” and go to bed after he answers",
     "impact": "Tired eyes stop seeing clearly, so a second opinion shows you the poster the way others will. Saying you’re stuck lets Dad remind you that you matter more than straight letters, and sleep will help you more tomorrow than a fifth try.",
     "next": "Thank Dad, turn off the light, and pray, “Jesus, I’m tired. Help me rest.” In the morning, hand it in as it is.",
     "close": "Your best is enough, even when it isn’t perfect."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your water cycle poster is due tomorrow. It is done except the title. You have redrawn the letters four times, and they still look crooked. It is almost eleven. Dad knocks and says, “Lights out soon, okay?” Your eyes sting.",
     "ask": "The poster is on your desk. What do you do?",
     "talk": "Is there something you keep redoing because it never feels good enough? How do you know when to stop?",
     "choices": {
      "again": {
       "label": "Say, “Five more minutes,” and start the title over",
       "impact": "Caring about your work is good. But tired hands usually make letters worse, not better. You might be worn out tomorrow over a title that looks fine to others.",
       "next": "Try a rule: two tries, then it stays. Tonight, put the marker down and say, “It’s done.”",
       "close": "Done well is good. Perfect is not the goal."
      },
      "awake": {
       "label": "Go to bed, but lie awake thinking about what’s wrong with it",
       "impact": "Stopping was smart, and your body gets some rest. But your mind keeps working, so you still wake up tired.",
       "next": "When the worry starts, tell God about it. Say, “I did my best, and that’s enough.”",
       "close": "God can give your mind rest too."
      },
      "enough": {
       "label": "Ask Dad, “Does this look okay? I can’t tell anymore,” then go to bed",
       "impact": "Tired eyes stop seeing clearly, so Dad’s eyes help. He can remind you that you matter more than straight letters. Sleep will help you more than a fifth try.",
       "next": "Thank Dad, turn off the light, and pray, “Jesus, I’m tired. Help me rest.”",
       "close": "Your best is enough, even when it isn’t perfect."
      }
     }
    },
    "early": {
     "title": "Erasing at bedtime",
     "place": "Your bedroom · bedtime",
     "text": "Your picture for school is done. But one line looks wrong to you. You erase it again and again. Now it is bedtime. Dad says, “Lights out.” Your eyes feel tired.",
     "ask": "Dad is waiting. What do you do?",
     "talk": "Do you ever want things to be just right? What helps you stop?",
     "choices": {
      "again": {
       "label": "Say, “One more time,” and erase it again",
       "impact": "You care about your picture. That is good. But tired hands make it harder. You will be sleepy tomorrow.",
       "next": "Put the crayon down. Say, “It’s done. I did my best.”",
       "close": "Your best is good. It does not have to be perfect."
      },
      "awake": {
       "label": "Go to bed, but keep thinking about it",
       "impact": "Going to bed is good. But you keep worrying in the dark. It is hard to fall asleep.",
       "next": "Tell God about the picture. Then think of something happy.",
       "close": "God can help you rest."
      },
      "enough": {
       "label": "Ask Dad, “Is it okay?” Then go to bed",
       "impact": "Dad looks and smiles. He loves you, not just your picture. Now you can rest.",
       "next": "Pray, “God, thank you. Help me sleep.” Then close your eyes.",
       "close": "Your best is good enough."
      }
     }
    },
    "high": {
     "title": "Title slide at midnight",
     "place": "Your bedroom · past midnight",
     "text": "Your history presentation is due at 8 a.m., and the slides are done except the title slide. You’ve redesigned it five times, and the spacing still looks off to you. It’s past midnight. Dad knocks and says, “You need sleep.” Your eyes burn and your jaw is tight.",
     "ask": "The laptop is still open. What do you do?",
     "talk": "What do you keep reworking because it never feels finished? How do you decide when good is good enough?",
     "choices": {
      "again": {
       "label": "Tell Dad, “Ten more minutes,” and start the title slide over from scratch",
       "impact": "Caring about the quality of your work is a real strength, not something to apologize for. But at midnight your judgment fades along with your energy, and you could end up running on four hours of sleep for a detail most people probably won’t notice.",
       "next": "Give yourself a rule for projects: two passes on any detail, then it ships. Tonight, close the laptop and say out loud, “It’s finished.”",
       "close": "Excellent is a good goal. Flawless is a trap."
      },
      "awake": {
       "label": "Close the laptop, but lie awake replaying everything that’s off about it",
       "impact": "Stopping was the right decision, and your body gets some rest. But your mind keeps working the night shift, listing flaws you can’t fix until morning, so you wake up nearly as tired. The project is finished. The worry isn’t.",
       "next": "When the list starts running, name it to God and picture setting the laptop in his hands. Then say, “I did my best, and that’s enough.”",
       "close": "God offers rest to your mind, not just your body."
      },
      "enough": {
       "label": "Ask Dad, “Honestly, does this look fine? I can’t tell anymore,” then go to bed",
       "impact": "By midnight, your eyes have stopped seeing the work clearly, so an outside view helps. Admitting you’re stuck lets Dad remind you that your worth isn’t riding on spacing, and real sleep will help your presentation far more than a sixth version.",
       "next": "Thank Dad, turn off the light, and pray, “Jesus, I’m tired of carrying this. Help me rest.” Present it in the morning as it is.",
       "close": "Your best is enough, even when it isn’t perfect."
      }
     }
    },
    "adult": {
     "title": "Title slide at midnight",
     "place": "Home office · past midnight",
     "text": "Your dad is staying with you this week. You’re up past midnight on slides for an 8 a.m. client meeting, and they’re done except the opening slide, which you’ve redesigned five times. Dad, up for a glass of water, leans in and says, “You need sleep, kiddo.” Your eyes burn.",
     "ask": "The laptop is still open. What do you do?",
     "talk": "What do you keep reworking because it never feels finished? Where did you learn that your work had to be flawless?",
     "choices": {
      "again": {
       "label": "Tell Dad, “Ten more minutes,” and start the opening slide over from scratch",
       "impact": "Caring about quality is part of why people trust your work. But past midnight your judgment fades along with your energy, and you could walk into the meeting on four hours of sleep over a detail the client probably won’t notice.",
       "next": "Give yourself a working rule: two passes on any detail, then it ships. Tonight, close the laptop and say out loud, “It’s finished.”",
       "close": "Excellent is a good goal. Flawless is a trap."
      },
      "awake": {
       "label": "Close the laptop, but lie awake replaying everything that’s off about it",
       "impact": "Stopping was wise, and your body gets some rest. But your mind keeps working the night shift, listing flaws you can’t fix until morning, so you wake up nearly as tired. The slides are finished. The worry isn’t.",
       "next": "When the list starts running, name it to God and picture setting the laptop in his hands. Then say, “I did my best, and that’s enough.”",
       "close": "God offers rest to your mind, not just your body."
      },
      "enough": {
       "label": "Ask Dad, “Honestly, does this look fine? I can’t tell anymore,” then go to bed",
       "impact": "By midnight your eyes have stopped seeing the work clearly, so an outside view helps. Admitting you’re stuck lets Dad remind you that your worth was never riding on one slide, and real sleep will serve the meeting far better than a sixth version.",
       "next": "Thank Dad, turn off the light, and pray, “Jesus, I’m tired of carrying this. Help me rest.” Present it in the morning as it is.",
       "close": "Your best is enough, even when it isn’t perfect."
      }
     }
    }
   }
  },
  {
   "id": "diligence-measures",
   "title": "The easy song again",
   "place": "Living room · after school",
   "verse": {
    "ref": "Proverbs 13:4",
    "usfm": "PRO.13.4"
   },
   "text": "Your piano recital is in two weeks, and measures nine to sixteen still trip you up. Mom set a twenty-minute timer and went upstairs. Your little sister Lina twirls and begs, “Play the dancing song again.” That one you can play with your eyes closed.",
   "ask": "The timer is running. What do you do?",
   "alt": "In the living room, your little sister waves at you happily while you rest your chin on your hand, thinking.",
   "talk": "What do you want to be good at? Where have you seen God help you stick with the hard part of something?",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k8",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "slow",
     "kind": "strong",
     "act": "share",
     "to": 0,
     "label": "Tell Lina, “Dancing song at the end, I promise,” and play the hard measures slowly first",
     "impact": "Slow practice on the hard part is how fingers actually learn, even though it feels clumsy and boring. Lina still gets her song, just later, and the reward at the end makes the hard part easier to face.",
     "next": "Play measures nine to sixteen at half speed three times in a row without a mistake before speeding up. Then play the dancing song for Lina.",
     "close": "Wanting to play well and practicing well are two different things."
    },
    {
     "id": "easy",
     "kind": "risky",
     "act": "giveIn",
     "label": "Play the dancing song for Lina over and over until the timer dings",
     "impact": "Making Lina happy is sweet, and the easy song feels good to play. But twenty minutes of what you already know doesn’t move the hard part at all, and the recital keeps getting closer either way.",
     "next": "Tomorrow, play the hard measures first while you’re fresh, then use the dancing song as your reward.",
     "close": "Practice counts most on the parts that are hard."
    },
    {
     "id": "once",
     "kind": "mixed",
     "act": "kind",
     "label": "Play the hard measures once, fast and sloppy, then switch back to the dancing song",
     "impact": "You did touch the hard part, which is better than skipping it. But rushing through it once mostly practices the mistakes, so your fingers learn the stumble instead of the notes.",
     "next": "Try the hard part at half speed, just two measures at a time, until it feels smooth. Speed comes after.",
     "close": "Slow and right beats fast and messy."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your piano recital is in two weeks, and one part still trips you up. Mom set a twenty-minute timer and went upstairs. Your little sister Lina twirls and begs, “Play the dancing song again.” You can play that one with your eyes closed.",
     "ask": "The timer is running. What do you do?",
     "talk": "What is something you want to be good at? What part of practicing is hardest for you?",
     "choices": {
      "slow": {
       "label": "Tell Lina, “Dancing song at the end,” and play the hard part slowly first",
       "impact": "Slow practice on the hard part is how fingers learn, even when it feels boring. Lina still gets her song later. The reward helps you finish the hard part.",
       "next": "Play the hard part slowly three times with no mistakes. Then play the dancing song for Lina.",
       "close": "Wanting to play well is not the same as practicing well."
      },
      "easy": {
       "label": "Play the dancing song for Lina until the timer dings",
       "impact": "Making Lina happy is sweet, and the easy song feels good. But the hard part does not get any better. The recital still gets closer.",
       "next": "Tomorrow, play the hard part first. Save the dancing song for a reward.",
       "close": "Practice counts most on the hard parts."
      },
      "once": {
       "label": "Play the hard part once, fast, then go back to the dancing song",
       "impact": "You did try the hard part, and that is better than skipping it. But playing it fast and sloppy teaches your fingers the mistakes.",
       "next": "Play just two measures at a time, slowly, until they feel smooth. Speed comes later.",
       "close": "Slow and right beats fast and messy."
      }
     }
    },
    "early": {
     "text": "You are learning a song on the piano. One part is hard. Mom set a timer and went upstairs. Your sister Lina says, “Play the dancing song!” That one is easy.",
     "ask": "The timer is on. What do you do?",
     "talk": "What are you learning to do? What part is hard for you?",
     "choices": {
      "slow": {
       "label": "Say, “Later, Lina,” and play the hard part slowly",
       "impact": "Going slow helps your fingers learn. Lina gets her song at the end. You both win.",
       "next": "Play the hard part slowly three times. Then play for Lina.",
       "close": "Hard parts get easier when you practice them."
      },
      "easy": {
       "label": "Play the dancing song again and again",
       "impact": "Lina is happy, and that is kind. But the hard part is still hard. It does not get better.",
       "next": "Play the hard part first next time. Then the fun song.",
       "close": "Practice the hard part first."
      },
      "once": {
       "label": "Play the hard part once, super fast",
       "impact": "You tried the hard part. That is good. But going too fast makes more mistakes.",
       "next": "Play it slow, a little bit at a time.",
       "close": "Slow and careful helps you learn."
      }
     }
    },
    "high": {
     "text": "Jazz band auditions are in two weeks, and the run in measures nine to sixteen still falls apart. You promised yourself forty minutes of practice today. Your little sister Lina twirls and begs for “the dancing song,” which you can play half asleep. Nobody else is home to hear the difference.",
     "ask": "The clock is running. What do you do?",
     "talk": "What do you want to be good at badly enough to practice the boring parts? What makes the hard part easier to face?",
     "choices": {
      "slow": {
       "label": "Tell Lina, “Dancing song at the end, I promise,” and work the hard run slowly first",
       "impact": "Slow, deliberate work on the hard passage is how skill actually gets built, even though it feels clumsy and dull. Lina still gets her song, just later, and saving the easy piece as a reward makes it easier to stay with the part you’d rather avoid.",
       "next": "Play the run at half tempo three times clean before nudging the speed up. Then give Lina a full performance of the dancing song.",
       "close": "Wanting to be good and practicing to be good are different things."
      },
      "easy": {
       "label": "Play the dancing song for Lina on repeat until the time is up",
       "impact": "Making your sister happy is genuinely sweet, and playing something you’re good at feels great after a long day. But forty minutes on what you already know doesn’t move the hard passage at all, and the audition keeps approaching either way.",
       "next": "Tomorrow, practice the hard run first while you’re fresh and use the dancing song as the reward at the end.",
       "close": "Practice counts most on the parts that are hard."
      },
      "once": {
       "label": "Run the hard passage once at full speed, then go back to the dancing song",
       "impact": "You did face the hard part, which is better than avoiding it. But one rushed pass mostly rehearses the mistakes, so your hands memorize the stumble instead of the notes, and it may feel worse the next time you try.",
       "next": "Break the run into two-measure chunks at half tempo until each one is smooth. Speed is the last thing you add.",
       "close": "Slow and right beats fast and messy."
      }
     }
    },
    "adult": {
     "place": "Living room · Thursday evening",
     "text": "You agreed to play piano at church on Sunday, and the bridge of the closing song still falls apart under your hands. You set aside thirty minutes after dinner. Your daughter Lina twirls beside the bench and begs for “the dancing song,” which you could play in your sleep. Nobody at church will hear this practice either way.",
     "ask": "The evening is slipping away. What do you do?",
     "talk": "What do you want to do well enough to practice the dull parts? Where have you sensed God in quiet, unseen preparation?",
     "choices": {
      "slow": {
       "label": "Tell Lina, “Dancing song at the end, I promise,” and work the bridge slowly first",
       "impact": "Slow, deliberate work on the hard passage is how a skill gets built, even when it feels clumsy after a long day. Lina still gets her song, and saving it for the end makes the hard part easier to face. Sunday’s music is being prepared tonight.",
       "next": "Play the bridge at half tempo three times clean before speeding up. Then give Lina a full, silly performance of the dancing song.",
       "close": "Wanting to serve well and preparing well are different things."
      },
      "easy": {
       "label": "Play the dancing song for Lina on repeat until bedtime",
       "impact": "Delighting your daughter is a good use of an evening, and playing something you know well feels restful. But the bridge doesn’t improve, and by Saturday night you may be scrambling, which tends to make Sunday feel more like a test than worship.",
       "next": "Tomorrow, give the bridge the first fifteen minutes while you’re fresh, and let the dancing song be Lina’s reward and yours.",
       "close": "Practice counts most on the parts that are hard."
      },
      "once": {
       "label": "Run the bridge once at full speed, then go back to the dancing song",
       "impact": "You did face the hard part, which is better than avoiding it. But one rushed pass mostly rehearses the mistakes, so your hands memorize the stumble instead of the notes, and Sunday morning nerves usually make a shaky passage shakier.",
       "next": "Break the bridge into two-measure chunks at half tempo until each is smooth. Add speed last.",
       "close": "Slow and right beats fast and messy."
      }
     }
    }
   }
  },
  {
   "id": "diligence-model",
   "title": "Starting tomorrow, again",
   "place": "Front door · Tuesday afternoon",
   "verse": {
    "ref": "Proverbs 6:6–8",
    "usfm": "PRO.6.6-8"
   },
   "text": "Your cell model is due Friday, and you’ve said “I’ll start today” three days in a row. The clay is still in the bag. Now Mateo is at the door with a basketball. “Park? Everybody’s going.” Your stomach knots up a little.",
   "ask": "Mateo is waiting. What do you do?",
   "alt": "At the front door of your home, your friend smiles and holds out a basketball while you rub the back of your neck.",
   "talk": "What do you tend to put off, and why? What helps you take the first small step?",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "k5",
      "smile",
      "offer",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "later",
     "kind": "risky",
     "act": "giveIn",
     "label": "Grab your shoes and go. You can start on Thursday",
     "impact": "A sunny afternoon with friends is hard to turn down, and Thursday feels far away. But each day you wait makes the project bigger and the time smaller, and Thursday night could become a stressful rush that’s no fun for anyone.",
     "next": "Before you leave next time, do one small piece first, like rolling the nucleus. Even ten minutes makes the next start easier.",
     "close": "Starting is often the hardest part, and it gets harder the longer you wait."
    },
    {
     "id": "plan",
     "kind": "mixed",
     "act": "write",
     "label": "Send Mateo off and spend an hour making the perfect plan and color chart",
     "impact": "Choosing the project over the park took real self-control, and planning does help. But an hour of planning can feel like work while the model still sits in the bag. Sometimes a perfect plan is a fancy way to put off the start.",
     "next": "Keep the plan to five minutes. Then open the clay and make one part, even if it’s messy.",
     "close": "A plan helps, but only a start gets things done."
    },
    {
     "id": "start",
     "kind": "strong",
     "act": "calm",
     "label": "Tell Mateo, “Give me forty minutes. I’m starting my project,” and set a timer",
     "impact": "Proverbs points to the ant, who gets ready early without anyone telling her to. Forty minutes won’t finish the model, but starting breaks the stuck feeling, and you can still play with a clear head instead of a knot in your stomach.",
     "next": "Do the easiest part first, like shaping the nucleus. When the timer rings, leave everything where you can see it for tomorrow.",
     "close": "A small start today beats a big rush on Thursday."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your cell model is due Friday. Three days in a row you said, “I’ll start today.” The clay is still in the bag. Now Mateo is at the door with a basketball. “Park? Everybody’s going.” Your stomach feels tight.",
     "ask": "Mateo is waiting. What do you do?",
     "talk": "What do you like to put off? What helps you take the first small step?",
     "choices": {
      "later": {
       "label": "Grab your shoes and go. You can start on Thursday",
       "impact": "A sunny day with friends is hard to say no to. But each day you wait, the project gets bigger and the time gets smaller. Thursday night could be a big rush.",
       "next": "Next time, do one small piece before you go out, like rolling the nucleus.",
       "close": "Starting gets harder the longer you wait."
      },
      "plan": {
       "label": "Send Mateo off, then spend an hour making a perfect plan",
       "impact": "Picking the project over the park took self-control. Planning helps too. But after an hour, the model is still in the bag.",
       "next": "Keep the plan short. Then open the clay and make one part, even if it is messy.",
       "close": "A plan helps, but a start gets it done."
      },
      "start": {
       "label": "Tell Mateo, “Give me forty minutes,” and set a timer to start",
       "impact": "The Bible praises ants that get ready early with no boss. Forty minutes won’t finish the model, but starting makes the stuck feeling go away. Then you can play without worry.",
       "next": "Do the easiest part first. When the timer rings, leave your things out for tomorrow.",
       "close": "A small start today beats a big rush later."
      }
     }
    },
    "early": {
     "place": "Front door · after school",
     "text": "Your teacher sent home reading words to practice this week. You keep saying, “Later.” Now Mateo is at the door with a ball. “Come play!”",
     "ask": "Mateo wants to play. What do you do?",
     "talk": "What do you like to wait to do? What helps you start?",
     "choices": {
      "later": {
       "label": "Run out to play. Do the words tomorrow",
       "impact": "Playing is fun. But the words are still not done. Tomorrow you will have more to do.",
       "next": "Next time, read your words first. Then go play.",
       "close": "Starting early makes things easier."
      },
      "plan": {
       "label": "Stay in and color your word list pretty",
       "impact": "You stayed in to work. That is good. But you colored and did not read the words.",
       "next": "Color later. Read the words out loud first.",
       "close": "Doing the work is the main thing."
      },
      "start": {
       "label": "Say, “Give me ten minutes,” and read your words",
       "impact": "In the Bible, ants work hard with no boss. You read your words. Then you play with no worry.",
       "next": "Ask Mom to set a timer. When it rings, go play.",
       "close": "Work first, then play feels great."
      }
     }
    },
    "high": {
     "place": "Front door · Tuesday afternoon",
     "text": "A scholarship essay is due Friday, and for three days you’ve opened a blank document, stared at it, and closed it. Now Mateo is at the door with a basketball. “Pickup game at the park. You in?” You haven’t written a single sentence, and the knot in your stomach tightens.",
     "ask": "Mateo is waiting. What do you do?",
     "talk": "What do you tend to put off, and what is usually underneath it? What helps you take the first small step?",
     "choices": {
      "later": {
       "label": "Grab your shoes and go. You’ll write it all on Thursday night",
       "impact": "A pickup game with friends is hard to pass up, and Thursday feels far away. But every day you wait shrinks the time and grows the dread, and an essay written in one panicked night rarely shows who you really are.",
       "next": "Next time, write one rough paragraph before you leave the house. A bad first sentence is far easier to fix than a blank page.",
       "close": "Starting is the hardest part, and it gets harder the longer you wait."
      },
      "plan": {
       "label": "Send Mateo off, then spend an hour building a detailed outline and schedule",
       "impact": "Choosing the essay over the game took real discipline, and planning does help. But an hour of outlining can feel productive while the blank page stays blank, and sometimes a perfect plan is just a more respectable way to avoid starting.",
       "next": "Cap the planning at ten minutes. Then write the messiest possible first paragraph and let yourself fix it later.",
       "close": "A plan helps, but only a start gets anything done."
      },
      "start": {
       "label": "Tell Mateo, “Give me forty minutes, then I’m in,” and start writing",
       "impact": "Proverbs points to the ant, who prepares ahead with no one standing over her. Forty minutes won’t finish the essay, but a rough first draft breaks the stuck feeling, and you get to play with a clear head instead of a knot in your stomach.",
       "next": "Write badly on purpose for the first ten minutes. When the timer goes off, jot one note about where you’ll pick up tomorrow.",
       "close": "A rough start today beats a perfect plan on Thursday."
      }
     }
    },
    "adult": {
     "place": "Front door · Tuesday evening",
     "text": "Your section of the team’s annual report is due Friday, and for three evenings you’ve opened the file, answered emails instead, and closed it. Now Mateo, your friend from small group, is at the door with a basketball. “Pickup game at the park. You in?” You haven’t written a word, and your stomach tightens.",
     "ask": "Mateo is waiting. What do you do?",
     "talk": "What do you tend to put off, and what is usually underneath it? What helps you take the first small step?",
     "choices": {
      "later": {
       "label": "Grab your shoes and go. You’ll write it all on Thursday night",
       "impact": "A game with a friend after a long day is a good thing, and Thursday feels far away. But every evening you wait shrinks the time and grows the dread, and work written in one late, frantic night rarely reflects what you can actually do.",
       "next": "Next time, write one rough paragraph before you leave the house. A bad first draft is far easier to fix than a blank page.",
       "close": "Starting is the hardest part, and it gets harder the longer you wait."
      },
      "plan": {
       "label": "Send Mateo off, then spend an hour building a detailed outline and schedule",
       "impact": "Choosing the work over the game took discipline, and planning does help. But an hour of outlining can feel productive while the page stays blank, and sometimes a perfect plan is just a more respectable way to avoid starting.",
       "next": "Cap the planning at ten minutes. Then write the messiest possible first paragraph and let yourself fix it later.",
       "close": "A plan helps, but only a start gets anything done."
      },
      "start": {
       "label": "Tell Mateo, “Give me forty minutes, then I’m in,” and start writing",
       "impact": "Proverbs points to the ant, who prepares ahead with no one standing over her. Forty minutes won’t finish the report, but a rough draft breaks the stuck feeling, and you get to enjoy the game with a clear head.",
       "next": "Write badly on purpose for the first ten minutes. When the timer goes off, jot one note about where you’ll pick up tomorrow.",
       "close": "A rough start today beats a perfect plan on Thursday."
      }
     }
    }
   }
  },
  {
   "id": "diligence-sickday",
   "title": "Homework under the blanket",
   "place": "Living room couch · sick day",
   "verse": {
    "ref": "Mark 6:31",
    "usfm": "MRK.6.31"
   },
   "text": "You’ve had a fever since yesterday, and Mom said today is for resting. But you’re missing a quiz review, so the math packet is on your lap. The numbers blur, and your head pounds. Mom walks in with soup. “What are you doing?”",
   "ask": "Mom is waiting. What do you say?",
   "alt": "In the living room, your mom stands close with a caring hand on your shoulder while you hug your arms, worried.",
   "talk": "Is it hard for you to rest when work is waiting? What do you think God thinks about rest?",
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
      "comfort"
     ]
    ]
   },
   "choices": [
    {
     "id": "tell",
     "kind": "strong",
     "act": "tell",
     "label": "Tell Mom, “I’m scared I’ll fall behind,” and ask her to help you email Ms. Duarte",
     "impact": "Naming the real worry lets Mom help with it, and teachers usually have a plan for students who are sick. Even Jesus told his tired friends to come away and rest. Resting now is how your body gets you back to class sooner.",
     "next": "Write a short email together asking what you can make up later. Then put the packet on a shelf and let yourself sleep.",
     "close": "Resting when you need it is part of doing your best."
    },
    {
     "id": "hide",
     "kind": "risky",
     "act": "hide",
     "label": "Hand Mom the packet, then pull it back out once she leaves",
     "impact": "Not wanting to fall behind shows you care about school. But working through a fever usually means slower healing and mistakes you’ll have to fix later, and hiding it means Mom can’t help with what’s really worrying you.",
     "next": "Call Mom back and tell her the truth: “I keep thinking about the quiz.” She can help you make a plan to catch up.",
     "close": "Your body needs rest to do good work."
    },
    {
     "id": "check",
     "kind": "mixed",
     "act": "phone",
     "label": "Put the packet away, but spend the afternoon checking the class page for what you’re missing",
     "impact": "Putting the packet down was a good step. But reading about everything you’re missing keeps your mind racing, so your body rests while your worry doesn’t. That kind of rest doesn’t restore much.",
     "next": "Check the class page once, write down what’s due, and hand the list to Mom. Then put the phone away and nap.",
     "close": "Rest means letting go of the work for a while."
    }
   ],
   "levels": {
    "upper": {
     "text": "You have had a fever since yesterday. Mom said today is for resting. But you are missing a quiz review, so the math packet is on your lap. The numbers look blurry, and your head hurts. Mom walks in with soup. “What are you doing?”",
     "ask": "Mom is waiting. What do you say?",
     "talk": "Is it hard for you to rest when work is waiting? What do you think God thinks about rest?",
     "choices": {
      "tell": {
       "label": "Tell Mom, “I’m scared I’ll fall behind,” and ask her to help email your teacher",
       "impact": "Mom can help once she knows the worry. Teachers usually have a plan for sick kids. Even Jesus told his tired friends to go rest. Rest helps you get back sooner.",
       "next": "Write a short email together. Then put the packet on a shelf and sleep.",
       "close": "Resting when you need it is part of doing your best."
      },
      "hide": {
       "label": "Hand Mom the packet, then take it back out when she leaves",
       "impact": "You care about school, and that is good. But working with a fever makes you heal slower. And Mom can’t help with your worry if she doesn’t know.",
       "next": "Call Mom back. Say, “I keep thinking about the quiz.” She can help you plan.",
       "close": "Your body needs rest to do good work."
      },
      "check": {
       "label": "Put the packet away, but keep checking the class page for what you’re missing",
       "impact": "Putting the packet away was a good step. But reading about what you are missing keeps you worried. Your body rests, but your mind does not.",
       "next": "Check once and write down what’s due. Give the list to Mom, then nap.",
       "close": "Rest means letting go of the work for a while."
      }
     }
    },
    "early": {
     "title": "Rest day on the couch",
     "text": "You are sick at home. Mom says, “Rest today.” But you want to do your reading sheet. Your head hurts. Mom brings you soup. “What are you doing?”",
     "ask": "Mom is asking. What do you say?",
     "talk": "Is it hard for you to rest? How does God help you rest?",
     "choices": {
      "tell": {
       "label": "Tell Mom, “I’m scared I’ll miss my work”",
       "impact": "Mom can help now. She will tell your teacher. Jesus told his friends to rest too.",
       "next": "Put the sheet away. Snuggle up and sleep.",
       "close": "Resting is good when you are sick."
      },
      "hide": {
       "label": "Hide the sheet and do it when Mom leaves",
       "impact": "You want to do good work. But a sick body needs rest. Mom can’t help if she doesn’t know.",
       "next": "Tell Mom, “I keep thinking about my work.”",
       "close": "Your body needs rest to get better."
      },
      "check": {
       "label": "Put it away, but check school on the tablet",
       "impact": "Putting it away is good. But now you worry about school. Your mind does not rest.",
       "next": "Turn off the tablet. Close your eyes and rest.",
       "close": "Rest means stop working for now."
      }
     }
    },
    "high": {
     "text": "You’ve had a fever for two days, and Mom made you stay home again. But there’s a chemistry test Thursday and a group project you’re supposed to be leading, so your laptop is open on the couch. The screen swims, and your head pounds. Mom comes in with soup and stops. “What are you doing?”",
     "ask": "Mom is waiting. What do you say?",
     "talk": "Why is it hard for you to rest when work is waiting? What do you believe God thinks about your rest?",
     "choices": {
      "tell": {
       "label": "Tell Mom, “I’m scared of falling behind,” and ask her to help you email your teacher and group",
       "impact": "Naming the real fear lets Mom help carry it, and teachers and classmates usually adjust when someone is sick. Even Jesus pulled his exhausted friends away to rest. Recovering now gets you back to full strength faster than pushing through.",
       "next": "Send one short email to your teacher and one message to the group explaining what you can’t do this week. Then close the laptop and sleep.",
       "close": "Resting when you need it is part of doing your best."
      },
      "hide": {
       "label": "Close the laptop for Mom, then reopen it as soon as she leaves",
       "impact": "Not wanting to let your group down shows you care. But working through a fever usually slows healing and produces work you’ll have to redo, and hiding it keeps Mom from helping with what’s actually worrying you.",
       "next": "Call Mom back and be straight: “I can’t stop thinking about the project.” Together you can make a realistic catch-up plan.",
       "close": "Your body is not a machine. It needs rest to do good work."
      },
      "check": {
       "label": "Close the laptop, but keep checking the group chat and class page all afternoon",
       "impact": "Closing the laptop was a real step. But watching every update keeps your mind in work mode, so your body is resting while your worry isn’t, and that kind of rest doesn’t restore much.",
       "next": "Check once, write down what’s due, and send one message saying you’re offline until you’re well. Then put the phone across the room and sleep.",
       "close": "Rest means actually letting go of the work for a while."
      }
     }
    },
    "adult": {
     "title": "Laptop under the blanket",
     "text": "You’ve had a fever for two days. Your mom drove over with soup and told you to stay off work. But a deadline is Friday and your team is counting on you, so your laptop is open on the couch. The screen swims, and your head pounds. Mom sets down the soup and frowns. “What are you doing?”",
     "ask": "Mom is waiting. What do you say?",
     "talk": "Why is it hard for you to rest when work is waiting? What do you believe God thinks about your rest?",
     "choices": {
      "tell": {
       "label": "Tell Mom, “I’m scared of letting my team down,” and ask her to help you write to your manager",
       "impact": "Naming the real fear lets Mom help carry it, and most teams can adjust when someone is truly sick. Even Jesus pulled his exhausted friends away to rest. Recovering now will serve your team better than half-working for a week.",
       "next": "Send your manager a short note saying what’s at risk and when you hope to be back. Then close the laptop and sleep.",
       "close": "Resting when you need it is part of doing your best."
      },
      "hide": {
       "label": "Close the laptop for Mom, then reopen it as soon as she leaves",
       "impact": "Not wanting to let people down shows you care. But working through a fever usually slows healing and produces work someone will have to redo, and hiding it keeps Mom from helping with what’s actually weighing on you.",
       "next": "Call Mom back and be honest: “I can’t stop thinking about Friday.” Together you can sort out what really needs you.",
       "close": "Your body is not a machine. It needs rest to do good work."
      },
      "check": {
       "label": "Close the laptop, but keep checking work messages on your phone all afternoon",
       "impact": "Closing the laptop was a real step. But watching every message keeps your mind on the clock, so your body is resting while your worry isn’t, and that kind of rest restores very little.",
       "next": "Check once, set an out-of-office message, and put the phone in another room. Then let yourself sleep.",
       "close": "Rest means actually letting go of the work for a while."
      }
     }
    }
   }
  },
  {
   "id": "diligence-sabbath",
   "title": "A whole afternoon off",
   "place": "Church parking lot · Sunday noon",
   "verse": {
    "ref": "Genesis 2:2–3",
    "usfm": "GEN.2.2-3"
   },
   "text": "The district spelling bee is in three weeks, and you planned to study all afternoon. But after church, Grandma announces a lake picnic, and your cousin Imani cheers. You studied every day this week. Still, a whole afternoon off feels like falling behind.",
   "ask": "Grandma is jingling her keys. What do you do?",
   "alt": "Outside the church, your grandma smiles and waves you over while your cousin laughs with a hand in the air.",
   "talk": "What does real rest look like for you? Where have you felt close to God on a day off?",
   "adult": "grandma",
   "scene": {
    "bg": "church",
    "me": [
     "uneasy",
     "chin"
    ],
    "them": [
     [
      "grandma",
      "happy",
      "wave"
     ],
     [
      "k7",
      "laugh",
      "raise"
     ]
    ]
   },
   "choices": [
    {
     "id": "stay",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Ask Grandma to drop you at home so you can study all afternoon",
     "impact": "Wanting to be ready for the bee shows real dedication. But studying with no break usually makes words blur together, and you’d miss an afternoon with Grandma and Imani that won’t come back. A rested brain tends to remember more.",
     "next": "If you need to study today, ask for one hour after dinner, and give the rest of the afternoon to the picnic.",
     "close": "Rest is not falling behind. It’s part of the plan."
    },
    {
     "id": "go",
     "kind": "strong",
     "act": "kind",
     "to": 1,
     "label": "Leave your word list in the car and say, “Imani, race you to the water”",
     "impact": "God finished making the world and then rested, and he gave his people a day to stop and enjoy what he made. You already did the week’s work. A free afternoon lets your mind rest, and you might come back to the words sharper.",
     "next": "Pick up where you left off tomorrow. If worry shows up at the lake, thank God for the week’s work and let it wait.",
     "close": "God built rest into the week on purpose."
    },
    {
     "id": "list",
     "kind": "mixed",
     "act": "read",
     "label": "Go to the picnic, but bring the word list and quiz yourself at the table",
     "impact": "Going along was kind, and you’re there with your family. But with one eye on the list, you’re only half at the picnic, and your brain never gets the full break it needs. Imani might give up asking you to play.",
     "next": "Give the list ten minutes in the car, then zip it into your bag until you’re home.",
     "close": "Half rest is still half work."
    }
   ],
   "levels": {
    "upper": {
     "text": "The spelling bee is in three weeks. You planned to study all afternoon. But after church, Grandma plans a lake picnic, and your cousin Imani cheers. You studied every day this week. Still, a day off feels like falling behind.",
     "ask": "Grandma is jingling her keys. What do you do?",
     "talk": "What does real rest look like for you? When have you felt close to God on a day off?",
     "choices": {
      "stay": {
       "label": "Ask Grandma to drop you at home so you can study",
       "impact": "Wanting to be ready shows you care. But studying with no break can make words blur together. You would also miss fun with Grandma and Imani.",
       "next": "If you need to study, ask for one hour after dinner. Give the rest of the day to the picnic.",
       "close": "Rest is not falling behind. It is part of the plan."
      },
      "go": {
       "label": "Leave your list in the car and say, “Imani, race you to the water”",
       "impact": "God made the world and then rested. He gave people a day to stop and enjoy. You already worked hard this week. A rested brain often remembers more.",
       "next": "Study again tomorrow. If you start to worry at the lake, thank God for this week’s work.",
       "close": "God made rest on purpose."
      },
      "list": {
       "label": "Go to the picnic, but bring your word list and quiz yourself",
       "impact": "Going was kind, and you are with your family. But with one eye on the list, you are only half there. Your brain doesn’t get a real break.",
       "next": "Look at the list for ten minutes in the car. Then zip it in your bag.",
       "close": "Half rest is still half work."
      }
     }
    },
    "early": {
     "title": "Picnic or practice",
     "place": "Church parking lot · Sunday",
     "text": "You want to be the best at your spelling words. You planned to practice all day. But Grandma says, “Picnic at the lake!” Your cousin Imani jumps up and down.",
     "ask": "Grandma is ready to go. What do you do?",
     "talk": "What do you like to do to rest? How is rest a gift from God?",
     "choices": {
      "stay": {
       "label": "Say, “No, I want to practice my words”",
       "impact": "You want to do well. That is good. But your brain needs a break too. You miss the fun.",
       "next": "Practice a little after dinner. Go have fun now.",
       "close": "Resting is part of learning."
      },
      "go": {
       "label": "Leave your words in the car and run to play",
       "impact": "God made the world. Then God rested. Now you rest and play too.",
       "next": "Practice your words again tomorrow.",
       "close": "God made rest a gift."
      },
      "list": {
       "label": "Go, but practice your words at the picnic",
       "impact": "You went with your family. That is good. But you are thinking about words, not playing.",
       "next": "Put the words in your bag. Go play with Imani.",
       "close": "Rest means stop for a while."
      }
     }
    },
    "high": {
     "text": "Your college entrance exam is three weeks out, and you planned a long study block this afternoon. After church, Grandma announces a lake picnic, and your cousin Imani is already begging you to come. You studied every day this week. Still, a free afternoon feels like losing ground.",
     "ask": "Grandma is jingling her keys. What do you do?",
     "talk": "What does real rest look like for you, as opposed to just stopping? Where have you sensed God on a day off?",
     "choices": {
      "stay": {
       "label": "Ask Grandma to drop you at home so you can get the study block in",
       "impact": "Wanting to be ready is real dedication, and the exam does matter. But studying without a break usually brings smaller and smaller returns, and you’d trade an afternoon with Grandma and Imani for hours your tired brain may not hold onto anyway.",
       "next": "If you truly need study time today, ask for one focused hour after dinner and give the rest of the afternoon to the people around you.",
       "close": "Rest isn’t falling behind. It’s part of the plan."
      },
      "go": {
       "label": "Leave the prep book in the car and tell Imani, “Race you to the water”",
       "impact": "God finished his work and then rested, and he built a day of rest into the week for his people. You already put in the work. An afternoon fully off lets your mind settle what you’ve learned, and reminds you that your future doesn’t rest on your shoulders alone.",
       "next": "Pick up the plan tomorrow. If worry follows you to the lake, thank God for the week’s work and hand him the test.",
       "close": "God built rest into the week on purpose."
      },
      "list": {
       "label": "Go to the picnic, but bring the prep book and work through a section at the table",
       "impact": "Going was the kinder call, and you’re there with your family. But with half your attention on practice problems, you’re only partly present, and your brain never gets the real break that makes studying stick.",
       "next": "Give the book ten minutes in the car, then leave it there. Tell Imani you’re all hers until dinner.",
       "close": "Half rest is still half work."
      }
     }
    },
    "adult": {
     "text": "It’s been a brutal week at work, and you meant to spend Sunday afternoon on a folder of reports so Monday feels lighter. After church, your grandmother announces a lake picnic, and your cousin Imani is already insisting you come. You worked late every night this week. Still, a free afternoon feels irresponsible.",
     "ask": "Grandma is jingling her keys. What do you do?",
     "talk": "What does real rest look like for you, as opposed to just stopping? What keeps you from taking it?",
     "choices": {
      "stay": {
       "label": "Tell Grandma you’ll skip it so you can get ahead on work",
       "impact": "Wanting Monday to go smoothly is responsible, and the work is real. But working through every day off tends to wear down judgment and joy, and you’d trade an afternoon with your grandmother and cousin for tasks that will likely refill by Tuesday.",
       "next": "If something truly can’t wait, give it one focused hour tonight and give the rest of the afternoon to the people in front of you.",
       "close": "Rest isn’t falling behind. It’s part of the plan."
      },
      "go": {
       "label": "Leave the folder in the car and tell Imani, “Race you to the water”",
       "impact": "God finished his work and rested, and he built a day of rest into the week for his people. You already gave this week everything. An afternoon fully off restores what the week drained, and reminds you the world keeps turning without you.",
       "next": "Make a short list Monday morning of what matters most. If work worries follow you to the lake, hand them to God and let them wait.",
       "close": "God built rest into the week on purpose."
      },
      "list": {
       "label": "Go to the picnic, but bring the reports and read through them at the table",
       "impact": "Going was the kinder call, and you’re there with your family. But with half your attention on work, you’re only partly present, and your mind never gets the real break that makes Monday manageable.",
       "next": "Read for ten minutes in the car, then leave the folder there. Tell Imani you’re all hers until dinner.",
       "close": "Half rest is still half work."
      }
     }
    }
   }
  },
  {
   "id": "diligence-ribbon",
   "title": "No ribbon this time",
   "place": "School gym · science fair night",
   "verse": {
    "ref": "Ephesians 2:8–10",
    "usfm": "EPH.2.8-10"
   },
   "text": "You spent three weeks testing which paper towel soaks up the most water. Tonight the judges hand out ribbons, and your name isn’t called. You hold a participation certificate, and your face burns. Mom squeezes your shoulder. “I’m so proud of you.”",
   "ask": "Mom is smiling at you. What do you say?",
   "alt": "In a big hall, your mom stands close with a caring hand on your shoulder while you hold a certificate.",
   "talk": "Have you ever worked hard and not gotten the result you hoped for? What did you tell yourself afterward?",
   "adult": "mom",
   "scene": {
    "bg": "plain",
    "me": [
     "stung",
     "hold",
     "paper"
    ],
    "them": [
     [
      "mom",
      "caring",
      "comfort"
     ]
    ]
   },
   "choices": [
    {
     "id": "proud",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I’m really disappointed, Mom,” then show her the part of your project you’re proudest of",
     "impact": "Being honest about the sting lets Mom comfort the real feeling. Showing her your best part reminds you both that the work was good, even without a ribbon. God made you and loves you, and that doesn’t change with a judge’s score.",
     "next": "On the way home, name one thing you learned and one thing you’d try next time. Then thank God for the three weeks of work.",
     "close": "Your worth isn’t a ribbon. It was settled before you started."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "silent",
     "label": "Smile, say, “It’s fine,” and quietly decide you’re just not a science person",
     "impact": "Staying polite when you’re hurting takes effort. But swallowing the feeling leaves it alone inside you, and one judge’s choice starts to sound like the truth about who you are. That can make the next try feel pointless.",
     "next": "Tell Mom the real thing: “I worked hard and I’m bummed.” Then ask her what she liked about your project.",
     "close": "One result doesn’t decide what you’re good at."
    },
    {
     "id": "trash",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “It was a waste of time,” and drop the certificate in the trash on your way out",
     "impact": "When you’ve worked that hard, disappointment can come out as anger, and that’s understandable. But calling the work a waste throws away what you learned too, and it can make Mom’s words feel like they don’t count.",
     "next": "Fish the certificate out, or just say, “Sorry, I’m upset.” Then talk about what went well, once the sting fades.",
     "close": "Hard work is never wasted, even when it isn’t rewarded."
    }
   ],
   "levels": {
    "upper": {
     "text": "You spent three weeks testing which paper towel soaks up the most water. Tonight the judges hand out ribbons. Your name is not called. You hold a certificate, and your face burns. Mom squeezes your shoulder. “I’m so proud of you.”",
     "ask": "Mom is smiling at you. What do you say?",
     "talk": "Have you worked hard and not gotten what you hoped? What did you tell yourself?",
     "choices": {
      "proud": {
       "label": "Say, “I’m really disappointed,” then show Mom the part you’re proudest of",
       "impact": "Being honest lets Mom comfort you. Showing your best part reminds you the work was good. God loves you the same with or without a ribbon.",
       "next": "On the way home, name one thing you learned. Thank God for the work you did.",
       "close": "Your worth is not a ribbon."
      },
      "fine": {
       "label": "Smile, say, “It’s fine,” and decide you’re just not good at science",
       "impact": "Being polite while hurt takes effort. But hiding the feeling keeps it stuck inside. One judge’s choice can start to feel like the truth about you.",
       "next": "Tell Mom, “I worked hard, and I’m sad.” Ask her what she liked about your project.",
       "close": "One result doesn’t decide what you’re good at."
      },
      "trash": {
       "label": "Say, “It was a waste,” and throw the certificate away",
       "impact": "Feeling angry after working so hard makes sense. But calling it a waste throws away what you learned. Mom’s kind words might feel like they don’t count.",
       "next": "Take the certificate back, or say, “Sorry, I’m upset.” Talk about it later.",
       "close": "Hard work is never wasted."
      }
     }
    },
    "early": {
     "place": "School gym · science night",
     "text": "You made a volcano for the science fair. You worked so hard. Other kids got ribbons. You did not. Mom hugs you. “I’m proud of you!”",
     "ask": "Mom is smiling. What do you say?",
     "talk": "Did you ever try hard and not win? How did you feel?",
     "choices": {
      "proud": {
       "label": "Say, “I’m sad,” and show Mom your best part",
       "impact": "Mom hugs you. She likes your volcano. God loves you, ribbon or no ribbon.",
       "next": "Tell Mom one thing you learned. Thank God for your hard work.",
       "close": "God loves you more than any ribbon."
      },
      "fine": {
       "label": "Smile and say, “It’s fine,” but feel sad",
       "impact": "Being nice is good. But you keep the sad feeling inside. Mom does not know.",
       "next": "Say, “Mom, I feel sad.” Let her help.",
       "close": "It is okay to say you feel sad."
      },
      "trash": {
       "label": "Say, “It was a waste,” and throw the paper away",
       "impact": "You feel mad. That makes sense. But you worked hard, and you learned a lot.",
       "next": "Get the paper back. Say, “Sorry, Mom. I’m upset.”",
       "close": "Hard work is never a waste."
      }
     }
    },
    "high": {
     "place": "Convention hall · science fair night",
     "text": "You spent four months on your water-filtration project, weekends included. Tonight the regional fair judges announce the winners, and your name isn’t among them. You’re holding a participation certificate, and your face burns. Mom squeezes your shoulder. “I’m so proud of you.”",
     "ask": "Mom is smiling at you. What do you say?",
     "talk": "When have you worked hard and missed the result you wanted? What did it seem to say about you, and was it true?",
     "choices": {
      "proud": {
       "label": "Say, “Honestly, I’m crushed,” then show Mom the part of the project you’re proudest of",
       "impact": "Being honest about the sting lets Mom comfort what you actually feel. Pointing to your best work reminds you both that the project was good, ribbon or not. You were God’s handiwork before you started, and a judge’s score can’t change that.",
       "next": "On the drive home, name one thing you learned and one thing you’d do differently. Then thank God for four months of real work.",
       "close": "Your worth isn’t a ribbon. It was settled before you started."
      },
      "fine": {
       "label": "Smile, say, “It’s fine,” and quietly decide science isn’t really your thing",
       "impact": "Staying gracious when you’re hurting takes effort. But swallowing the disappointment leaves it to grow, and one panel’s decision starts to sound like a verdict on your ability. That story can quietly make the next attempt feel pointless.",
       "next": "Give Mom the real version: “I put everything into this, and I’m really let down.” Then ask her what stood out to her.",
       "close": "One result doesn’t decide what you’re good at."
      },
      "trash": {
       "label": "Say, “Four months, for nothing,” and toss the certificate in the trash on the way out",
       "impact": "After that much effort, disappointment coming out as anger is understandable. But calling it nothing writes off everything you learned and built, and it can leave Mom’s pride with nowhere to land.",
       "next": "Take a breath and say, “Sorry, I’m just really upset.” Once the sting fades, talk through what actually went well.",
       "close": "Hard work is never wasted, even when it isn’t rewarded."
      }
     }
    },
    "adult": {
     "place": "Community center · art show night",
     "text": "You spent a year of evening classes learning to paint, and you entered your best piece in the community art show. Tonight the ribbons go up, and none are on yours. You’re holding a participation certificate, and your face burns. Your mom, who drove an hour to be here, squeezes your shoulder. “I’m so proud of you.”",
     "ask": "Mom is smiling at you. What do you say?",
     "talk": "When have you worked hard and missed the result you wanted? What did it seem to say about you, and was it true?",
     "choices": {
      "proud": {
       "label": "Say, “Honestly, I’m disappointed,” then show Mom the part you’re proudest of",
       "impact": "Being honest about the sting lets your mom comfort what you actually feel. Pointing to your best work reminds you both that the painting is good, ribbon or not. You were God’s handiwork long before you picked up a brush, and a judge can’t change that.",
       "next": "On the way out, name one thing this year taught you and one thing you want to try next. Then thank God for the joy of learning something new.",
       "close": "Your worth isn’t a ribbon. It was settled before you started."
      },
      "fine": {
       "label": "Smile, say, “It’s fine,” and quietly decide you’re too old to be any good at this",
       "impact": "Staying gracious when you’re hurting takes effort. But swallowing the disappointment leaves it to grow, and one judge’s choice starts to sound like a verdict on whether you should keep painting at all.",
       "next": "Give Mom the real version: “I put a lot into this, and I’m let down.” Then ask her what she noticed in the painting.",
       "close": "One result doesn’t decide what you’re good at."
      },
      "trash": {
       "label": "Say, “A whole year, for nothing,” and leave the certificate on the table on your way out",
       "impact": "After a year of effort, disappointment coming out as frustration is understandable. But calling it nothing writes off everything you learned, and it can leave your mom’s pride, and her long drive, with nowhere to land.",
       "next": "Take a breath and say, “Sorry, Mom. I’m just really disappointed.” Once the sting fades, talk through what you’re glad you learned.",
       "close": "Hard work is never wasted, even when it isn’t rewarded."
      }
     }
    }
   }
  },
  {
   "id": "diligence-revise",
   "title": "Just change a few words",
   "place": "School library · study period",
   "verse": {
    "ref": "1 Corinthians 10:31",
    "usfm": "1CO.10.31"
   },
   "text": "Ms. Ferreira returned your essay draft with a note: “Paragraph two doesn’t support your point.” Final drafts are due at the end of the period. Jun leans over. “Just swap some words. She won’t compare them that closely.” Your shoulders tighten.",
   "ask": "Forty minutes are left. What do you do?",
   "alt": "In the school library, your friend smirks and points at your paper while you rub the back of your neck.",
   "talk": "When is it tempting for you to do just enough to get by? What does doing it for God look like in schoolwork?",
   "scene": {
    "bg": "library",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k11",
      "smirk",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "swap",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh, say, “Good idea,” and swap a few words so it looks revised",
     "impact": "Forty minutes feels short, and Jun’s idea sounds easy. But the paragraph still won’t support your point, so the essay stays weak, and you miss the one skill the revision was meant to teach you.",
     "next": "Use the next twenty minutes on paragraph two only. Ask yourself, “How does this prove my point?” and rewrite one sentence at a time.",
     "close": "Looking finished and being finished aren’t the same."
    },
    {
     "id": "scratch",
     "kind": "mixed",
     "act": "write",
     "label": "Decide the whole essay is bad and start over from the first line",
     "impact": "Taking the note seriously shows you care about good work. But tearing down the parts that already work leaves no time to fix the part that didn’t, and you could end up turning in something rushed and unfinished.",
     "next": "Keep what works. Put all your effort into paragraph two, then reread the whole essay if there’s time left.",
     "close": "Fix what needs fixing, and keep what’s already good."
    },
    {
     "id": "real",
     "kind": "strong",
     "act": "refuse",
     "to": 0,
     "label": "Tell Jun, “Nah, I’m fixing paragraph two for real,” and rework it first",
     "impact": "Doing your work for God, not just for a grade, means giving the hard part your real effort. Focusing on the circled paragraph uses your time where it matters, and a stronger argument is something you keep for every essay after this one.",
     "next": "Write one sentence that states your point, then find one fact that proves it. If you’re stuck, ask Ms. Ferreira a quick question before time runs out.",
     "close": "Whatever you do, you can do it for God, even an essay."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Ferreira gave back your essay with a note: “Paragraph two doesn’t support your point.” The final copy is due at the end of class. Your friend Jun leans over. “Just change a few words. She won’t check.” Your shoulders feel tight.",
     "ask": "Forty minutes are left. What do you do?",
     "talk": "When do you feel like doing just enough to get by? What does working for God look like at school?",
     "choices": {
      "swap": {
       "label": "Laugh, say, “Good idea,” and change a few words",
       "impact": "Forty minutes feels short, and Jun’s idea sounds easy. But paragraph two still won’t prove your point. You miss the chance to learn how to fix it.",
       "next": "Spend twenty minutes on paragraph two. Ask, “How does this prove my point?”",
       "close": "Looking finished is not the same as being finished."
      },
      "scratch": {
       "label": "Decide the whole essay is bad and start over",
       "impact": "Taking the note seriously shows you care. But starting over wipes out the good parts too. You might run out of time.",
       "next": "Keep what works. Put your effort into paragraph two.",
       "close": "Fix what needs fixing. Keep what is good."
      },
      "real": {
       "label": "Tell Jun, “No thanks, I’m really fixing it,” and work on paragraph two",
       "impact": "Working for God, not just a grade, means real effort on the hard part. Fixing that one paragraph uses your time well. You also learn something for every essay after this.",
       "next": "Write one sentence that says your point. Then find one fact that proves it.",
       "close": "You can do your work for God, even an essay."
      }
     }
    },
    "early": {
     "title": "Fix your story",
     "place": "School library · writing time",
     "text": "Ms. Ferreira says, “Fix your story. Add one more sentence.” Your friend Jun whispers, “Just make the letters darker. She won’t know.” You feel a little stuck.",
     "ask": "Writing time is almost over. What do you do?",
     "talk": "Do you like to do just enough? What does doing your best look like?",
     "choices": {
      "swap": {
       "label": "Laugh and make the letters darker",
       "impact": "That is quick and easy. But your story still needs a sentence. You did not fix it.",
       "next": "Ask, “What else happens in my story?” Write that.",
       "close": "Fixing it for real feels good."
      },
      "scratch": {
       "label": "Erase the whole story and start over",
       "impact": "You want it to be good. But now the good parts are gone too. Time might run out.",
       "next": "Keep the good parts. Just add one new sentence.",
       "close": "Keep what is good. Fix the rest."
      },
      "real": {
       "label": "Say, “No thanks, Jun,” and add a real sentence",
       "impact": "You work hard, like you are doing it for God. Your story gets better. You learn how to fix stories.",
       "next": "Read your story out loud. Then add what happens next.",
       "close": "You can do your work for God."
      }
     }
    },
    "high": {
     "text": "Ms. Ferreira returned your argumentative essay with one comment: “Your second paragraph doesn’t support your thesis.” Final drafts are due at the end of the period. Jun leans over. “Just reword it. She’s grading ninety of these. She won’t compare drafts.” He might be right. Your shoulders tighten.",
     "ask": "Forty minutes are left. What do you do?",
     "talk": "Where are you tempted to do just enough to get by? What would doing that work for God actually change?",
     "choices": {
      "swap": {
       "label": "Laugh, say, “Fair point,” and reword the paragraph so it looks revised",
       "impact": "Forty minutes is tight, and Jun is probably right that she won’t compare drafts closely. But the paragraph still won’t support your thesis, so the essay stays weak, and you skip the one skill this revision was built to teach you.",
       "next": "Spend twenty minutes on paragraph two alone. For every sentence, ask, “How does this prove my thesis?” and cut what doesn’t.",
       "close": "Looking finished and being finished aren’t the same."
      },
      "scratch": {
       "label": "Decide the whole essay is weak and start rewriting from the first line",
       "impact": "Taking feedback seriously is a strength. But tearing down sections that already work leaves no time to fix the one that didn’t, and you could hand in something rushed and half done. That may be weaker than the draft you started with.",
       "next": "Keep what works. Put your full effort into paragraph two, then reread the whole essay if time allows.",
       "close": "Fix what needs fixing, and keep what’s already good."
      },
      "real": {
       "label": "Tell Jun, “I’m actually going to fix it,” and rebuild paragraph two first",
       "impact": "Working for God rather than for a grader means real effort on the hard part, even when nobody would catch the shortcut. Targeting the flagged paragraph uses your time where it counts, and you keep that skill for every essay after this.",
       "next": "Write one sentence restating your thesis, then find the strongest piece of evidence for it. If you’re stuck, ask Ms. Ferreira one quick question.",
       "close": "Whatever you do, you can do it for God, even an essay."
      }
     }
    },
    "adult": {
     "place": "College library · evening class",
     "text": "You went back to school at night to finish your degree. Your instructor, Ms. Ferreira, returned your paper with one comment: “Your second section doesn’t support your thesis.” It’s due at the end of tonight’s library session. Jun, a classmate, leans over. “Just reword it. She won’t compare drafts.” Your shoulders tighten.",
     "ask": "Forty minutes are left. What do you do?",
     "talk": "Where are you tempted to do just enough to get by? What would doing that work for God actually change?",
     "choices": {
      "swap": {
       "label": "Laugh, say, “Fair point,” and reword the section so it looks revised",
       "impact": "After a full workday, forty minutes feels tight, and Jun is probably right that she won’t compare drafts. But the section still won’t support your thesis, so the paper stays weak, and you skip the very skill you’re paying to learn.",
       "next": "Spend twenty minutes on that section alone. For each sentence, ask, “How does this prove my thesis?” and cut what doesn’t.",
       "close": "Looking finished and being finished aren’t the same."
      },
      "scratch": {
       "label": "Decide the whole paper is weak and start rewriting from the first line",
       "impact": "Taking feedback seriously is a strength. But tearing down sections that already work leaves no time to fix the one that didn’t, and you could hand in something rushed and half done after an already long day.",
       "next": "Keep what works. Put your full effort into the weak section, then reread the whole paper if time allows.",
       "close": "Fix what needs fixing, and keep what’s already good."
      },
      "real": {
       "label": "Tell Jun, “I’m actually going to fix it,” and rebuild that section first",
       "impact": "Working for God rather than for a grade means real effort on the hard part, even when nobody would catch the shortcut. Targeting the flagged section uses your limited time well, and you leave with a skill, not just a credit.",
       "next": "Write one sentence restating your thesis, then find the strongest evidence for it. If you’re stuck, ask Ms. Ferreira one quick question.",
       "close": "Whatever you do, you can do it for God, even a paper."
      }
     }
    }
   }
  },
  {
   "id": "diligence-dishes",
   "title": "The crusty lasagna pan",
   "place": "Kitchen · after dinner",
   "verse": {
    "ref": "Ecclesiastes 9:10",
    "usfm": "ECC.9.10"
   },
   "text": "It’s your night for dishes, and practice ran long. The plates are easy, but the lasagna pan is crusted with burnt cheese. Your brother Arjun looks up from his homework. “You always leave the pan to soak, and I end up doing it.” Your arms feel heavy.",
   "ask": "The sink is full. What do you do?",
   "alt": "In the kitchen, your brother points from the table with an annoyed look while you stand with your arms crossed.",
   "talk": "Which chore do you most like to leave for someone else? What would doing it with your whole heart look like?",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "k2",
      "annoyed",
      "point"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "soak",
     "kind": "risky",
     "act": "ignore",
     "label": "Fill the pan with water, say, “It needs to soak,” and head upstairs",
     "impact": "After a long practice, being tired is real, and soaking does loosen burnt food. But if the pan is still there in the morning, it quietly becomes Arjun’s job, and he’s already said that bothers him.",
     "next": "Let it soak for fifteen minutes while you shower, then come back and finish it. Tell Arjun, “Tonight it’s mine.”",
     "close": "A job isn’t done until the hardest part is done."
    },
    {
     "id": "scrub",
     "kind": "strong",
     "act": "breathe",
     "label": "Take a breath, put on a favorite song, and scrub the pan first while you still have energy",
     "impact": "Doing the hardest part first makes the rest feel easy, and a song makes the work lighter. The Bible encourages putting your whole strength into whatever job is in front of you, even a crusty pan.",
     "next": "When you’re done, tell Arjun, “Pan’s done. Sorry for leaving it before.” Then go rest.",
     "close": "Even a crusty pan can be done with your whole heart."
    },
    {
     "id": "grumble",
     "kind": "mixed",
     "act": "yell",
     "label": "Scrub everything, but bang the pans and grumble the whole time",
     "impact": "You did the whole job, including the pan, and that counts. But the banging and grumbling fill the kitchen with your bad mood, and Arjun might feel blamed for asking. The dishes are clean, but the evening isn’t better.",
     "next": "Next time, name the feeling once instead: “I’m wiped out, but I’ve got it.” Saying it plainly helps you let it go.",
     "close": "How you do a job matters too."
    }
   ],
   "levels": {
    "upper": {
     "text": "It is your night for dishes, and practice ran long. The plates are easy, but the lasagna pan is crusted with burnt cheese. Your brother Arjun looks up. “You always leave the pan to soak, and then I have to do it.” Your arms feel heavy.",
     "ask": "The sink is full. What do you do?",
     "talk": "Which chore do you like to leave for someone else? What would doing it with your whole heart look like?",
     "choices": {
      "soak": {
       "label": "Fill the pan with water, say, “It needs to soak,” and go upstairs",
       "impact": "You are tired, and soaking does help. But if the pan is still there tomorrow, it becomes Arjun’s job. He already said that bothers him.",
       "next": "Let it soak while you shower, then come back and finish. Tell Arjun, “Tonight it’s mine.”",
       "close": "A job is not done until the hard part is done."
      },
      "scrub": {
       "label": "Take a breath, put on a song, and scrub the pan first",
       "impact": "Doing the hard part first makes the rest feel easy. A song helps too. The Bible says to put your whole strength into the work in front of you.",
       "next": "When you finish, tell Arjun, “Pan’s done. Sorry I left it before.”",
       "close": "Even a crusty pan can be done with your whole heart."
      },
      "grumble": {
       "label": "Wash everything, but bang the pans and grumble",
       "impact": "You did the whole job, and that counts. But the banging puts everyone in a bad mood. Arjun might feel blamed for asking.",
       "next": "Next time, say it once: “I’m really tired, but I’ve got it.”",
       "close": "How you do a job matters too."
      }
     }
    },
    "early": {
     "title": "The sticky spot",
     "text": "Your job is to wipe the table after dinner. You are tired. There is a sticky spot of jam. Your brother Arjun says, “You always leave the sticky part for me.”",
     "ask": "The table is messy. What do you do?",
     "talk": "What job do you like to skip? How can you do it with a happy heart?",
     "choices": {
      "soak": {
       "label": "Say, “I’ll do it later,” and go play",
       "impact": "You are tired. That is okay. But Arjun has to clean the sticky spot again.",
       "next": "Come back and wipe the spot. Say, “It’s my job.”",
       "close": "Do the whole job, even the hard part."
      },
      "scrub": {
       "label": "Take a big breath and scrub the sticky spot first",
       "impact": "The hard part is done first. Now the rest is easy. You did your job with your whole heart.",
       "next": "Tell Arjun, “All done!” Then go play.",
       "close": "Doing the hard part first feels good."
      },
      "grumble": {
       "label": "Wipe it all, but stomp and grumble",
       "impact": "You did the whole job. That is good. But the stomping makes everyone grumpy.",
       "next": "Say, “I’m tired, but I can do it.”",
       "close": "How you do a job matters too."
      }
     }
    },
    "high": {
     "text": "It’s your night for dishes, and you just got home from a late shift. The plates are easy, but the lasagna pan is welded shut with burnt cheese. Your brother Arjun doesn’t look up from his laptop. “Let me guess. It needs to soak, and I’ll find it in the morning.” Your arms feel like lead.",
     "ask": "The sink is full. What do you do?",
     "talk": "Which jobs do you tend to leave for someone else to finish? What would doing them with your whole strength look like?",
     "choices": {
      "soak": {
       "label": "Fill the pan with water, say, “It needs to soak,” and head to your room",
       "impact": "After a shift, being exhausted is real, and soaking does loosen burnt food. But if the pan is still in the sink tomorrow, it quietly becomes Arjun’s job, and his comment says that pattern already bothers him.",
       "next": "Let it soak while you shower, then come back and finish it. Tell Arjun, “Tonight it’s mine, and you’re right, I’ve been leaving it.”",
       "close": "A job isn’t done until the hardest part is done."
      },
      "scrub": {
       "label": "Take a breath, put on a song, and scrub the pan first while you still have something left",
       "impact": "Tackling the worst part first makes everything after it feel easy, and music takes the edge off. Scripture encourages putting your full strength into whatever work is in front of you, and that includes the unglamorous jobs nobody posts about.",
       "next": "When it’s done, tell Arjun, “Pan’s done. And sorry I kept leaving it for you.” Then go to bed.",
       "close": "Even a crusty pan can be done with your whole heart."
      },
      "grumble": {
       "label": "Scrub everything, but bang the pans and mutter the whole time",
       "impact": "You did the full job, pan included, and that counts. But the noise and muttering fill the kitchen with your frustration, and Arjun may feel blamed for pointing out something true. The dishes are clean. The mood isn’t.",
       "next": "Name it once instead of acting it out: “I’m wiped out, but I’ve got this.” Saying it plainly usually lets it go.",
       "close": "How you do a job matters too."
      }
     }
    },
    "adult": {
     "text": "It’s your turn for dishes, and you got home late after a long day at work. The plates are easy, but the lasagna pan is welded shut with burnt cheese. Your brother Arjun, who is staying with you for a few months, glances over. “Let me guess. It needs to soak, and I’ll find it in the morning.” Your arms feel like lead.",
     "ask": "The sink is full. What do you do?",
     "talk": "Which jobs do you tend to leave for someone else to finish? What would doing them with your whole strength look like?",
     "choices": {
      "soak": {
       "label": "Fill the pan with water, say, “It needs to soak,” and head to bed",
       "impact": "After a long day, being exhausted is real, and soaking does loosen burnt food. But if the pan is still in the sink tomorrow, it quietly becomes Arjun’s job, and his comment says that pattern already bothers him.",
       "next": "Let it soak while you change, then come back and finish it. Tell Arjun, “Tonight it’s mine, and you’re right, I’ve been leaving it.”",
       "close": "A job isn’t done until the hardest part is done."
      },
      "scrub": {
       "label": "Take a breath, put on a song, and scrub the pan first while you still have something left",
       "impact": "Tackling the worst part first makes everything after it feel easy, and music takes the edge off. Scripture encourages putting your full strength into whatever work is in front of you, and that includes the unglamorous jobs at home nobody thanks you for.",
       "next": "When it’s done, tell Arjun, “Pan’s done. And sorry I kept leaving it for you.” Then go rest.",
       "close": "Even a crusty pan can be done with your whole heart."
      },
      "grumble": {
       "label": "Scrub everything, but bang the pans and mutter the whole time",
       "impact": "You did the full job, pan included, and that counts. But the noise and muttering fill the kitchen with your frustration, and Arjun may feel blamed for pointing out something true. The dishes are clean. The mood isn’t.",
       "next": "Name it once instead of acting it out: “I’m wiped out, but I’ve got this.” Saying it plainly usually lets it go.",
       "close": "How you do a job matters too."
      }
     }
    }
   }
  },
  {
   "id": "diligence-oneyes",
   "title": "One more yes",
   "place": "Church hallway · Wednesday night",
   "verse": {
    "ref": "Exodus 18:17–18",
    "usfm": "EXO.18.17-18"
   },
   "text": "After youth group, Ms. Adeyemi catches you. “Could you run the snack table for the kids’ program on Saturdays?” You already have soccer, piano and choir, and lately you fall asleep over homework. You don’t want to let her down. Your chest feels tight.",
   "ask": "Ms. Adeyemi is waiting. What do you say?",
   "alt": "In a church hallway, your youth leader looks hopeful with her hands together while you stand tense.",
   "talk": "How do you know when you have too much on your plate? Who helps you decide what to say yes to?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "leader",
      "hopeful",
      "together"
     ]
    ]
   },
   "choices": [
    {
     "id": "notnow",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “I’d love to help, but my week is already full. Could I help in the summer?”",
     "impact": "In the Bible, Moses tried to do everything himself until his father-in-law told him it would wear him out. Saying no kindly is honest about your limits, and it leaves room for someone else to serve.",
     "next": "Tell Mom or Dad about the ask tonight, and look at your week together. If something else should change, you can decide that with them.",
     "close": "Knowing your limits is part of serving well."
    },
    {
     "id": "yes",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say, “Sure, I can do it,” right away so she isn’t disappointed",
     "impact": "Wanting to help and not wanting to disappoint someone are both good things. But a yes that doesn’t fit your week usually gets paid for with sleep, homework and fun, and you might end up doing everything tired.",
     "next": "It’s not too late. Tell her, “I said yes too fast. My week is actually full. Can we talk about another time?”",
     "close": "A tired yes isn’t the same as a glad one."
    },
    {
     "id": "maybe",
     "kind": "mixed",
     "act": "hide",
     "label": "Say, “Maybe, I’ll think about it,” and then avoid her for the next few weeks",
     "impact": "Not saying yes right away protected your week, and that was wise. But dodging Ms. Adeyemi leaves her waiting and planning around an answer that never comes. It also leaves you feeling uneasy every time you see her.",
     "next": "Give her a clear answer by Sunday: “I thought about it, and I can’t this time. Thanks for asking me.”",
     "close": "A kind, clear no is a gift to both of you."
    }
   ],
   "levels": {
    "upper": {
     "text": "After youth group, Ms. Adeyemi asks, “Could you run the snack table for the kids’ program on Saturdays?” You already have soccer, piano and choir. Lately you fall asleep doing homework. You don’t want to let her down.",
     "ask": "Ms. Adeyemi is waiting. What do you say?",
     "talk": "How do you know when you have too much to do? Who helps you decide what to say yes to?",
     "choices": {
      "notnow": {
       "label": "Say, “I’d love to, but my week is full. Could I help in the summer?”",
       "impact": "In the Bible, Moses tried to do everything alone. His father-in-law said it would wear him out. A kind no is honest, and someone else gets a turn to help.",
       "next": "Tell Mom or Dad about it tonight. Look at your week together.",
       "close": "Knowing your limits is part of serving well."
      },
      "yes": {
       "label": "Say, “Sure, I can do it,” so she isn’t disappointed",
       "impact": "Wanting to help is good. But a yes that doesn’t fit your week costs sleep and fun. You might end up tired and grumpy.",
       "next": "Tell her, “I said yes too fast. My week is full. Can I help another time?”",
       "close": "A tired yes is not the same as a glad one."
      },
      "maybe": {
       "label": "Say, “Maybe,” and then stay away from her for weeks",
       "impact": "Not saying yes right away was smart. But now Ms. Adeyemi is still waiting for an answer. You feel weird every time you see her.",
       "next": "Give her a clear answer on Sunday: “I can’t this time. Thanks for asking.”",
       "close": "A kind, clear no helps everyone."
      }
     }
    },
    "early": {
     "place": "Church · Sunday morning",
     "text": "At church, Ms. Adeyemi asks, “Can you help me with the little kids on Saturday?” You already have swim lessons and a party that day. You feel very tired.",
     "ask": "What do you say to Ms. Adeyemi?",
     "talk": "Do you ever feel too busy? Who helps you choose what to do?",
     "choices": {
      "notnow": {
       "label": "Say, “Not this time, but thank you for asking”",
       "impact": "You tell the truth in a kind way. Your body gets rest. Another kid can help.",
       "next": "Tell Mom what Ms. Adeyemi asked. Plan together.",
       "close": "Saying no kindly is okay."
      },
      "yes": {
       "label": "Say, “Yes,” fast so she is happy",
       "impact": "You want her to be happy. That is kind. But you are already so tired.",
       "next": "Tell her, “I’m sorry. I said yes too fast.”",
       "close": "You do not have to say yes to everything."
      },
      "maybe": {
       "label": "Say, “Maybe,” then hide from her",
       "impact": "You did not say yes. That is good. But she is still waiting. You feel funny inside.",
       "next": "Go tell her, “No, thank you. Not this time.”",
       "close": "A kind, clear no helps everyone."
      }
     }
    },
    "high": {
     "text": "You lead worship band rehearsal on Wednesdays, work weekends at the grocery store, and carry three advanced classes. After youth group, Ms. Adeyemi asks if you’d co-lead a small group of sixth graders this fall. You’d be good at it, and you love those kids. You’ve also been sleeping five hours a night.",
     "ask": "Ms. Adeyemi is waiting. What do you say?",
     "talk": "How do you tell the difference between a calling and one more obligation? Who helps you weigh your yeses?",
     "choices": {
      "notnow": {
       "label": "Say, “I’d love to, and I can’t do it well right now. Could we talk again in the spring?”",
       "impact": "Moses tried to carry every need himself until his father-in-law warned him it would wear him out, and the people too. A clear, kind no is honest about your capacity, and it opens a spot for someone with the time to give those kids their best.",
       "next": "Tell your parents about the ask tonight and look at your whole week together. If this matters more than something else, decide that on purpose.",
       "close": "Knowing your limits is part of serving well."
      },
      "yes": {
       "label": "Say, “Absolutely,” on the spot, and figure out the schedule later",
       "impact": "Wanting to serve and not wanting to disappoint someone you respect are both good instincts. But a yes your week can’t hold usually gets paid for with sleep, schoolwork and joy, and the sixth graders end up with a leader running on empty.",
       "next": "It isn’t too late. Tell her, “I answered too fast. I want to do this well, and my schedule won’t let me right now.”",
       "close": "A tired yes isn’t the same as a glad one."
      },
      "maybe": {
       "label": "Say, “Let me think about it,” and then avoid her for the next few weeks",
       "impact": "Not committing on the spot was wise. But dodging Ms. Adeyemi leaves her planning around an answer that never comes, and the low-level guilt follows you into every youth group night until you finally say something.",
       "next": "Give her a clear answer by Sunday: “I’ve thought and prayed about it, and I can’t this season. Thank you for thinking of me.”",
       "close": "A kind, clear no is a gift to both of you."
      }
     }
    },
    "adult": {
     "place": "Church hallway · Sunday morning",
     "text": "You work full time, coach your daughter’s soccer team, and take your mother to appointments twice a week. After the service, Ms. Adeyemi, who leads the children’s ministry, asks if you’d chair the fall festival. You’d be good at it, and you love that event. You’ve also been running on five hours of sleep for a month.",
     "ask": "Ms. Adeyemi is waiting. What do you say?",
     "talk": "How do you tell the difference between a calling and one more obligation? Who helps you weigh your yeses?",
     "choices": {
      "notnow": {
       "label": "Say, “I’d love to, and I can’t do it well this year. Could we talk again next fall?”",
       "impact": "Moses tried to carry every need himself until his father-in-law warned him it would wear him out, and the people too. A clear, kind no is honest about your capacity, and it opens the role to someone with the time to give it their best.",
       "next": "Talk it through with someone close to you tonight and look at your whole week. If this matters more than something else, change that on purpose.",
       "close": "Knowing your limits is part of serving well."
      },
      "yes": {
       "label": "Say, “Absolutely,” on the spot, and figure out the schedule later",
       "impact": "Wanting to serve and not wanting to disappoint a friend are both good instincts. But a yes your life can’t hold usually gets paid for by your sleep, your family and your joy, and the festival ends up with a leader running on empty.",
       "next": "It isn’t too late. Tell her, “I answered too fast. I want to do this well, and my life won’t let me right now.”",
       "close": "A tired yes isn’t the same as a glad one."
      },
      "maybe": {
       "label": "Say, “Let me pray about it,” and then avoid her for the next few weeks",
       "impact": "Not committing on the spot was wise, and praying about it is good. But dodging Ms. Adeyemi leaves her planning around an answer that never comes, and the guilt follows you into every Sunday until you finally say something.",
       "next": "Give her a clear answer this week: “I’ve prayed about it, and I can’t this season. Thank you for thinking of me.”",
       "close": "A kind, clear no is a gift to both of you."
      }
     }
    }
   }
  }
 ]
});
