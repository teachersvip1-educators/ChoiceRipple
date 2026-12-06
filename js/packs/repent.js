/* ChoiceLabs — Confession and making it right (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js repent */
CRData.pack({
 "topic": "repent",
 "scenarios": [
  {
   "id": "repent-change",
   "title": "Six dollars of change",
   "place": "Kitchen table · after dinner",
   "verse": {
    "ref": "Luke 19:8",
    "usfm": "LUK.19.8"
   },
   "text": "Last week Mom sent you to the store with a twenty. You kept the six dollars of change and told her prices went up. Now she sorts bills at the kitchen table and sighs, “No pizza night this week.” The money is still in your jacket pocket. Your neck feels hot.",
   "ask": "Mom keeps sorting the bills. What do you do?",
   "alt": "At a kitchen table, your mom frowns over a stack of papers while you rub the back of your neck.",
   "talk": "Why is it hard to give back something you took, even something small? How does it feel after you make a wrong thing right?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "mom",
      "worried",
      "hold",
      "papers"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "keep",
     "kind": "risky",
     "act": "silent",
     "label": "Keep the money and tell yourself six dollars is too small to matter",
     "impact": "Six dollars does look tiny next to a pile of bills, so this makes sense. But the size was never the real problem. Each day it stays in your pocket, the lie gets harder to bring up, and you feel it every time Mom talks about money.",
     "next": "It is not too late. Find Mom tonight and say, “I need to tell you something about the change from the store.”",
     "close": "Small wrongs still have weight."
    },
    {
     "id": "giveback",
     "kind": "strong",
     "act": "honest",
     "label": "Put the money on the table and say, “Mom, I lied about the change. Here it is. I’m sorry.”",
     "impact": "Saying it out loud is hard, but it ends the hiding. Mom might be disappointed, and she also gets her money and the truth back. When Zacchaeus met Jesus, he paid back what he had taken, and it was a fresh start, not a punishment.",
     "next": "Offer to add a little from your allowance, and tell God you’re sorry too. Once you have asked, you are forgiven. You don’t have to keep paying for it.",
     "close": "Making it right is part of saying sorry."
    },
    {
     "id": "sneak",
     "kind": "mixed",
     "act": "hide",
     "label": "Slip the six dollars back into Mom’s purse when she isn’t looking",
     "impact": "Giving the money back is a real step, and Mom gets what is hers. But the lie is still sitting between you, and you are the only one who knows it is there. Secrets like this usually stay heavy even after the money moves.",
     "next": "Tell Mom the rest: “I lied about the change, and I put it back in your purse. I’m sorry.” Then talk to God about it too.",
     "close": "Paying back fixes the money. The truth fixes the rest."
    }
   ],
   "levels": {
    "upper": {
     "text": "Last week Mom sent you to the store with twenty dollars. You kept the six dollars of change and said prices went up. Now Mom sorts bills at the table and sighs, “No pizza night this week.” The money is still in your pocket. Your neck feels hot.",
     "ask": "Mom keeps sorting bills. What do you do?",
     "talk": "Why is it hard to give back something you took? How do you feel after you make something right?",
     "choices": {
      "keep": {
       "label": "Keep the money and tell yourself six dollars is too small to matter",
       "impact": "Six dollars does seem small next to all those bills. But the size is not the real problem. The longer you wait, the harder it is to tell. You feel it every time Mom talks about money.",
       "next": "It is not too late. Find Mom tonight and say, “I need to tell you about the change.”",
       "close": "Small wrongs still feel heavy."
      },
      "giveback": {
       "label": "Put the money on the table and say, “Mom, I lied about the change. I’m sorry.”",
       "impact": "Saying it is hard, but now nothing is hidden. Mom might be sad, but she gets her money and the truth. Zacchaeus paid back what he took after he met Jesus, and it was a fresh start.",
       "next": "Offer to add a little from your allowance. Tell God you’re sorry too. Then you are forgiven, and you can let it go.",
       "close": "Making it right is part of saying sorry."
      },
      "sneak": {
       "label": "Slip the six dollars back into Mom’s purse when she isn’t looking",
       "impact": "Giving the money back is a good step. Mom gets what is hers. But the lie is still there, and only you know about it. That can stay heavy inside you.",
       "next": "Tell Mom the rest: “I lied about the change, and I put it back. I’m sorry.” Then tell God too.",
       "close": "Paying back fixes the money. The truth fixes the rest."
      }
     }
    },
    "early": {
     "title": "Coins in your pocket",
     "text": "Mom gave you money to pay for milk. You kept the coins that came back. You said there were none. Now Mom says, “No treat this week.” The coins are in your pocket.",
     "ask": "Mom looks tired. What do you do?",
     "talk": "Have you ever given back something you took? How did it feel?",
     "choices": {
      "keep": {
       "label": "Keep the coins and say nothing",
       "impact": "The coins are small, so it feels okay. But the fib stays with you. You feel funny each time Mom talks about money.",
       "next": "Go to Mom today. Say, “I have your coins. I’m sorry.”",
       "close": "Small fibs still feel heavy."
      },
      "giveback": {
       "label": "Give Mom the coins and say, “I’m sorry”",
       "impact": "It is hard to say. But now Mom has her coins. You feel light again. God loves to give fresh starts.",
       "next": "Tell God you are sorry too. Then hug Mom. It is all done.",
       "close": "Sorry means giving it back."
      },
      "sneak": {
       "label": "Put the coins back in Mom’s purse secretly",
       "impact": "Mom gets her coins back. That is good. But Mom still thinks there were none. Your fib is still a secret.",
       "next": "Tell Mom, “I kept the coins. I put them back. I’m sorry.”",
       "close": "Giving back is good. Telling is better."
      }
     }
    },
    "high": {
     "title": "Fourteen dollars short",
     "text": "On Tuesday Mom handed you sixty dollars to pick up groceries after your shift. You kept fourteen and told her the total was higher. Tonight she is at the kitchen table, frowning at the budget. “We’ll have to skip pizza Friday,” she says. The fourteen dollars is in your wallet. Your neck burns.",
     "ask": "Mom is still running the numbers. What do you do?",
     "talk": "What makes it hard to give back something you took when no one would ever find out? Where have you seen a fresh start come out of owning up?",
     "choices": {
      "keep": {
       "label": "Keep the money and tell yourself it is nothing next to what you earn at work",
       "impact": "Fourteen dollars really is small, and you do work hard, so the reasoning sounds solid. But the amount was never the issue. The longer it sits in your wallet, the more the lie hardens into something you have to keep defending.",
       "next": "Bring it up tonight while it is still small: “Mom, I need to tell you something about the groceries.”",
       "close": "A small wrong kept quiet still costs you something."
      },
      "giveback": {
       "label": "Set the fourteen dollars by her calculator and say, “I lied about the total. Here it is. I’m sorry.”",
       "impact": "This costs you some pride, and Mom may need a minute. But it ends the hiding and gives her both the money and the truth. Zacchaeus paid back what he took after meeting Jesus, and what followed was a new start, not a sentence.",
       "next": "Offer to cover pizza Friday yourself, and confess it to God too. Then receive the forgiveness. You are not on probation with God.",
       "close": "Making it right is part of meaning sorry."
      },
      "sneak": {
       "label": "Slide the money back into her wallet later so the books balance",
       "impact": "Returning it matters, and the budget is whole again. But the lie is still in place, and it is now one you are guarding alone. Quietly fixing the money leaves the relationship part untouched.",
       "next": "Tell her the rest: “I kept some of the grocery money. I put it back, but I wanted you to know. I’m sorry.”",
       "close": "Paying back fixes the money. Honesty fixes the rest."
      }
     }
    },
    "adult": {
     "title": "Groceries on Mom’s card",
     "place": "Mom’s kitchen · Sunday afternoon",
     "text": "Since Mom stopped driving, you shop for her with her card. Lately you have been adding a few things for yourself, telling yourself you earned it. Today she sits at her kitchen table with her bank statement and sighs, “Food costs so much now. I may cancel the paper.” Your neck goes hot.",
     "ask": "Mom is reading down the statement. What do you do?",
     "talk": "How do we talk ourselves into small wrongs when we feel we are owed? Where have you seen God meet you when you owned something?",
     "choices": {
      "keep": {
       "label": "Say nothing and tell yourself it is a fair trade for all the driving you do",
       "impact": "You really do give a lot of time, and feeling owed is understandable. But you decided that alone, without asking her. Each trip makes the habit harder to name, and her worry about money is partly yours to fix.",
       "next": "Tell her today, before the next trip: “Mom, I need to own something about the groceries.”",
       "close": "Feeling owed is not the same as being given."
      },
      "giveback": {
       "label": "Sit down beside her and say, “Mom, some of that is mine. I’m sorry. I’ll pay it back.”",
       "impact": "It is humbling to say to a parent, and she may be hurt. But it stops the habit and puts the truth on the table. Zacchaeus paid back what he took after meeting Jesus, and it was the start of something new, not a punishment.",
       "next": "Work out the amount together and repay it, then confess it to God. If you need help with costs, ask her openly. You are forgiven, so let it be finished.",
       "close": "Making it right is part of repentance."
      },
      "sneak": {
       "label": "Quietly transfer the money back into her account and stop adding things",
       "impact": "Repaying it and stopping are both real change. But she never learns what happened, and you carry the secret on every trip. The money is restored, while the honesty between you is not.",
       "next": "Tell her the rest: “I had been adding my own groceries. I paid it back, and I’m sorry I didn’t ask.”",
       "close": "Paying back fixes the money. The truth fixes the rest."
      }
     }
    }
   }
  },
  {
   "id": "repent-spaceship",
   "title": "It didn’t just fall",
   "place": "Living room · Saturday morning",
   "verse": {
    "ref": "Psalm 32:5",
    "usfm": "PSA.32.5"
   },
   "text": "Yesterday your little brother Tomás kept barging into your room. You got so mad that you pulled apart the block spaceship he built all week, then told Mom it fell. Now Tomás sniffles on the rug, fixing it. “Can you help me find the wings?” Your stomach twists.",
   "ask": "Tomás holds out a handful of blocks. What do you do?",
   "alt": "In a living room, your little brother sits on the rug looking sad while you stand nearby full of regret.",
   "talk": "Why do we sometimes tell God we’re sorry but not the person we hurt? Who might you need to tell the true story to?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "regret",
     "down"
    ],
    "them": [
     [
      "k5",
      "sad",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "quietly",
     "kind": "mixed",
     "act": "pray",
     "label": "Help him find the wings and silently tell God you’re sorry, but keep the real story to yourself",
     "impact": "Helping him rebuild is kind, and talking to God about it matters. God hears you. But Tomás still thinks his spaceship just fell, and Mom still believes the story. Part of the wrong is still hidden from the people it touched.",
     "next": "Let the prayer lead you to the hard part: “Tomás, it didn’t fall. I broke it because I was mad. I’m sorry.” Then tell Mom.",
     "close": "Confessing to God often walks you toward the person you hurt."
    },
    {
     "id": "wobbly",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “That shelf is wobbly. Maybe build it on the floor next time.”",
     "impact": "Keeping the story going feels safer than admitting you broke it on purpose. But now the first lie needs another one to hold it up, and Tomás might start blaming himself. Hiding usually makes the heavy feeling grow.",
     "next": "Stop and start over: “Wait. It didn’t fall. I wrecked it when I was mad, and I’m really sorry.”",
     "close": "Covering a wrong takes more work than owning it."
    },
    {
     "id": "truth",
     "kind": "strong",
     "act": "honest",
     "label": "Sit down by him and say, “It didn’t fall. I broke it because I was mad. I’m sorry. Can I help?”",
     "impact": "Tomás might get upset all over again, and that is fair. But now he knows it was not his fault, and you can rebuild it with him for real. A psalm tells how the writer stopped hiding his wrong, and God forgave him.",
     "next": "Tell Mom the true story and tell God you’re sorry. Next time Tomás barges in, try, “Give me ten minutes, then I’ll come play.”",
     "close": "Owning it out loud is where healing starts."
    }
   ],
   "levels": {
    "upper": {
     "text": "Yesterday your little brother Tomás kept barging into your room. You got mad and pulled apart the block spaceship he built all week. You told Mom it fell. Now Tomás sniffles on the rug. “Can you help me find the wings?” Your stomach twists.",
     "ask": "Tomás holds out some blocks. What do you do?",
     "talk": "Why is it easier to tell God sorry than the person we hurt? Who might need to hear the true story from you?",
     "choices": {
      "quietly": {
       "label": "Help him find the wings and tell God sorry in your head, but keep the secret",
       "impact": "Helping him is kind, and God hears your prayer. But Tomás still thinks his spaceship just fell. Mom still believes the story too. Part of the wrong is still hidden.",
       "next": "Let the prayer lead you to Tomás: “It didn’t fall. I broke it because I was mad. I’m sorry.” Then tell Mom.",
       "close": "Telling God often leads you to the person you hurt."
      },
      "wobbly": {
       "label": "Say, “That shelf is wobbly. Build it on the floor next time.”",
       "impact": "Keeping the story going feels safer. But one lie now needs another one. Tomás might even think it was his fault. Hiding usually makes the bad feeling bigger.",
       "next": "Start over: “Wait. It didn’t fall. I broke it when I was mad. I’m really sorry.”",
       "close": "Covering a wrong is harder than owning it."
      },
      "truth": {
       "label": "Sit by him and say, “It didn’t fall. I broke it. I’m sorry. Can I help fix it?”",
       "impact": "Tomás might get upset, and that is fair. But now he knows it was not his fault. A psalm tells how the writer stopped hiding his wrong, and God forgave him.",
       "next": "Tell Mom the true story, and tell God you’re sorry. Next time, try, “Give me ten minutes, then I’ll play.”",
       "close": "Telling the truth is where fixing starts."
      }
     }
    },
    "early": {
     "title": "The block rocket",
     "text": "Your little brother Tomás built a block rocket. He kept bugging you. You got mad and broke it. You told Mom it fell. Now Tomás is sad. He asks you to help fix it.",
     "ask": "Tomás holds out a block. What do you do?",
     "talk": "Is it hard to say “I did it”? Who can you tell the truth to?",
     "choices": {
      "quietly": {
       "label": "Help fix it and say sorry to God inside",
       "impact": "Helping is kind. God hears you. But Tomás still thinks it fell. Mom does too.",
       "next": "Tell Tomás, “I broke it. I’m sorry.” Then tell Mom.",
       "close": "God helps you tell the truth."
      },
      "wobbly": {
       "label": "Say, “The shelf is wobbly.”",
       "impact": "It feels safer to hide it. But now there are two fibs. Tomás might think it was his fault.",
       "next": "Say, “Wait. It didn’t fall. I broke it. I’m sorry.”",
       "close": "Hiding a wrong is hard work."
      },
      "truth": {
       "label": "Say, “I broke it. I’m sorry. I’ll help fix it.”",
       "impact": "Tomás might be sad for a bit. But now he knows the truth. God forgives you when you tell him.",
       "next": "Tell Mom too. Then build the rocket together.",
       "close": "The truth helps fix things."
      }
     }
    },
    "high": {
     "text": "Last night you were cramming for a chemistry test, and your little brother Tomás kept bursting in. You lost it and swept his block spaceship off the desk, then told Mom he knocked it over himself. This morning he is on the rug rebuilding, eyes red. “Can you help me find the wings?” Your stomach twists.",
     "ask": "Tomás holds out a handful of blocks. What do you do?",
     "talk": "Why can confessing to God feel easier than confessing to the person we hurt? Is there a true story you still need to tell someone?",
     "choices": {
      "quietly": {
       "label": "Help him look for the wings and pray an apology in your head, but keep the real story to yourself",
       "impact": "Helping him rebuild is good, and your prayer is real. God hears it. But Tomás may still believe he broke his own spaceship, and Mom heard your version. Some of the wrong is still sitting on the people it touched.",
       "next": "Let the prayer push you into the harder conversation: “Tomás, you didn’t knock it over. I did, because I was stressed. I’m sorry.” Then set it straight with Mom.",
       "close": "Honest prayer usually sends you back to the person you hurt."
      },
      "wobbly": {
       "label": "Say, “Maybe keep it off my desk next time, okay?”",
       "impact": "You were under real pressure, and admitting you snapped at an eight-year-old stings. But this keeps the blame on him, and he is old enough to believe it. Each layer of cover makes the truth harder to bring out.",
       "next": "Turn it around now: “Actually, that’s not fair. I knocked it off because I was stressed. I’m sorry.”",
       "close": "Covering a wrong takes more energy than owning it."
      },
      "truth": {
       "label": "Sit on the rug and say, “It wasn’t your fault. I knocked it off. I’m sorry. Can I help?”",
       "impact": "He might be hurt again, and that is fair. But it lifts the blame off him and lets you rebuild with him honestly. A psalm describes a writer who stopped hiding his wrong and found that God forgave him.",
       "next": "Tell Mom the real story and bring it to God too. During finals, put a sign on your door with a time you’ll come out to play.",
       "close": "Owning it out loud is where repair begins."
      }
     }
    },
    "adult": {
     "text": "Yesterday your son Tomás kept interrupting a hard work call. When it ended, you snapped and pulled apart the block spaceship he built all week, then said it fell when you moved the table. This morning he is on the rug rebuilding, quieter than usual. “Can you help me find the wings?” Your stomach twists.",
     "ask": "Tomás holds out a handful of blocks. What do you do?",
     "talk": "What does it teach a child when a parent says, “I was wrong”? Is there a story you still need to set straight with someone close to you?",
     "choices": {
      "quietly": {
       "label": "Help him rebuild and ask God’s forgiveness silently, but leave the story about the table alone",
       "impact": "Helping him rebuild is loving, and God hears your prayer. But Tomás still believes an accident took his spaceship, and he may sense something is off without knowing what. He misses the chance to see what an apology looks like.",
       "next": "Let the prayer lead you to him: “Tomás, it didn’t fall. I broke it because I was frustrated. That was wrong, and I’m sorry.”",
       "close": "Confessing to God often leads us back to the people we hurt."
      },
      "wobbly": {
       "label": "Say, “Let’s build it somewhere safer this time,” and move on",
       "impact": "Admitting to your own child that you lost your temper is humbling, so moving on is tempting. But the cover story stays, and children often fill in the gaps by blaming themselves. A parent’s lie usually weighs more than it looks.",
       "next": "Go back to it today: “I need to tell you the truth about your spaceship. I broke it, and I’m sorry.”",
       "close": "Covering a wrong takes more work than owning it."
      },
      "truth": {
       "label": "Sit on the rug and say, “It didn’t fall. I broke it, and I’m sorry. Will you forgive me?”",
       "impact": "He may be sad again, and that is fair. But he learns it was not his fault and sees a parent confess and ask forgiveness. A psalm describes a writer who stopped hiding his wrong and found that God forgave him.",
       "next": "Rebuild it together and confess the anger to God. Before your next big call, give Tomás a clear plan, such as a timer and a quiet activity.",
       "close": "Owning it out loud is where healing starts."
      }
     }
    }
   }
  },
  {
   "id": "repent-birdbath",
   "title": "Grandma’s cracked birdbath",
   "place": "Grandma’s backyard · Sunday afternoon",
   "verse": {
    "ref": "Numbers 5:6–7",
    "usfm": "NUM.5.6-7"
   },
   "text": "You and your cousin Zeke are kicking a ball in Grandma’s backyard when your kick knocks over her birdbath. The bowl cracks in two. Grandma steps out, sees it, and presses a hand to her mouth. “Oh no. What happened?” Zeke looks at you. Your heart pounds.",
   "ask": "Grandma is waiting for an answer. What do you do?",
   "alt": "In a backyard, your grandma covers her mouth in shock while your cousin stands beside you looking worried.",
   "talk": "When you break something, what helps you make it right and not just say sorry? Who has shown you what that looks like?",
   "adult": "grandma",
   "scene": {
    "bg": "field",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "grandma",
      "shock",
      "mouthCover"
     ],
     [
      "k11",
      "worried",
      "down"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "makeright",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “Grandma, I kicked it. I’m so sorry. Can I help fix it or pay toward a new one?”",
     "impact": "Owning it right away keeps Zeke out of it and gives Grandma the truth. Offering to repair it shows your sorry is more than words. In the Bible, people who wronged someone confessed and then paid back what was lost, plus a little extra.",
     "next": "Ask Grandma what would help most, like gluing the bowl or doing yard work to earn part of a new one. Then follow through.",
     "close": "A sorry that fixes things says the most."
    },
    {
     "id": "blur",
     "kind": "risky",
     "act": "ignore",
     "label": "Shrug and say, “We were both playing,” so nobody knows whose kick it was",
     "impact": "Seeing Grandma upset is scary, so blurring the details feels safer. But now Zeke shares the blame for your kick, and Grandma does not get a straight answer. A half-truth like this usually leaves everyone a little uneasy.",
     "next": "Clear it up now: “Actually, it was my kick, not Zeke’s. I’m sorry, Grandma. Can I help fix it?”",
     "close": "Your part is yours to own."
    },
    {
     "id": "sorrygo",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “Sorry, Grandma, that was me,” and go back to the game",
     "impact": "Telling the truth right away is a big deal, and Grandma knows what happened. But the birdbath is still lying cracked on the grass, and she is left to deal with it alone. Sorry is the start of making it right, not the whole thing.",
     "next": "Come back and ask, “How can I help make it right? I could glue it or help pay for a new one.”",
     "close": "Making it right finishes what sorry starts."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and your cousin Zeke are kicking a ball in Grandma’s backyard. Your kick knocks over her birdbath, and the bowl cracks in two. Grandma comes out and covers her mouth. “Oh no. What happened?” Zeke looks at you. Your heart pounds.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "When you break something, how can you make it right, not just say sorry? Who has shown you how?",
     "choices": {
      "makeright": {
       "label": "Say, “Grandma, I kicked it. I’m so sorry. Can I help fix it?”",
       "impact": "Owning it right away keeps Zeke out of trouble. Offering to fix it shows you mean your sorry. In the Bible, people who did wrong paid back what was lost, and a little extra.",
       "next": "Ask Grandma what would help, like gluing the bowl or doing yard work toward a new one. Then do it.",
       "close": "A sorry that fixes things says the most."
      },
      "blur": {
       "label": "Shrug and say, “We were both playing,” so nobody knows it was you",
       "impact": "Seeing Grandma upset is scary, so this feels safer. But now Zeke gets blamed too. Grandma doesn’t get a straight answer, and everyone feels uneasy.",
       "next": "Fix it now: “Actually, it was my kick, not Zeke’s. I’m sorry, Grandma.”",
       "close": "Your part is yours to own."
      },
      "sorrygo": {
       "label": "Say, “Sorry, Grandma, that was me,” and go back to playing",
       "impact": "Telling the truth fast is a big deal. But the birdbath is still broken on the grass. Grandma is left to deal with it alone.",
       "next": "Go back and ask, “How can I help make it right? I could help glue it.”",
       "close": "Making it right finishes what sorry starts."
      }
     }
    },
    "early": {
     "title": "Grandma’s birdbath",
     "text": "You and your cousin Zeke play ball at Grandma’s. Your kick knocks over her birdbath. It cracks. Grandma says, “Oh no! What happened?” Zeke looks at you.",
     "ask": "What do you do?",
     "talk": "What can you do after you break something? How can you help fix it?",
     "choices": {
      "makeright": {
       "label": "Say, “I kicked it. I’m sorry. Can I help?”",
       "impact": "Now Grandma knows the truth. Zeke is not in trouble. Helping fix it shows you really care.",
       "next": "Help Grandma glue it or clean up the yard.",
       "close": "Sorry plus helping is best."
      },
      "blur": {
       "label": "Say, “We were both playing”",
       "impact": "You feel scared, so you hide a little. But now Zeke gets blamed too. That is not fair to him.",
       "next": "Say, “It was my kick, not Zeke’s. I’m sorry.”",
       "close": "Say what you did."
      },
      "sorrygo": {
       "label": "Say, “Sorry, it was me,” and run off",
       "impact": "You told the truth. That is good. But the birdbath is still broken. Grandma has to fix it alone.",
       "next": "Go back. Ask Grandma, “Can I help fix it?”",
       "close": "Sorry is the first step."
      }
     }
    },
    "high": {
     "text": "You are home for Sunday lunch at Grandma’s, kicking a ball around the backyard with your younger cousin Zeke. One hard kick knocks over her birdbath, and the bowl cracks in two. Grandma steps out, sees it, and presses a hand to her mouth. “Oh no. What happened?” Zeke glances at you, and your heart pounds.",
     "ask": "Grandma is waiting for an answer. What do you do?",
     "talk": "What is the difference between apologizing and actually making something right? When have you seen someone do both?",
     "choices": {
      "makeright": {
       "label": "Say, “That was my kick, Grandma. I’m sorry. I want to fix it or help replace it.”",
       "impact": "Owning it immediately keeps your younger cousin out of it and gives Grandma a straight answer. Offering to repair or replace it turns your apology into something real. In the Bible, confessing a wrong came with paying back what was lost, plus extra.",
       "next": "Ask what she would prefer, then follow through, whether that means repairing the bowl or putting part of your paycheck toward a new one.",
       "close": "An apology you can see means the most."
      },
      "blur": {
       "label": "Shrug and say, “We were just messing around,” without saying whose kick it was",
       "impact": "Watching Grandma get upset is hard, and staying vague feels like a softer landing. But it quietly splits the blame with a younger kid who did nothing. Grandma also senses she is not getting the full story.",
       "next": "Straighten it out: “Actually, that was all me. Zeke didn’t do it. I’m sorry, Grandma.”",
       "close": "Your part is yours to own."
      },
      "sorrygo": {
       "label": "Say, “Sorry, Grandma, that was me,” and head back inside to eat",
       "impact": "Admitting it straight away matters, and she knows the truth. But the cracked birdbath is still on the grass, and the cost of fixing it lands on her. Confession is the start of making it right, not the end of it.",
       "next": "Go back out: “I want to make this right. Can I repair it or help pay for a new one?”",
       "close": "Making it right finishes what sorry starts."
      }
     }
    },
    "adult": {
     "text": "Backing out of Grandma’s narrow driveway after Sunday lunch, you feel a thump. Your bumper has knocked over her birdbath, and the bowl lies cracked in two. Your cousin Zeke had been waving you back. Grandma comes out onto the porch and presses a hand to her mouth. “Oh no. What happened?” Your heart pounds.",
     "ask": "Grandma is waiting for an answer. What do you do?",
     "talk": "What does making something right look like beyond saying sorry? Who in your life has modeled that well?",
     "choices": {
      "makeright": {
       "label": "Get out and say, “Grandma, I backed into it. I’m so sorry. I’ll replace it.”",
       "impact": "Owning it right away keeps Zeke from taking any blame and gives Grandma a straight answer. Replacing it shows your apology is more than words. In the Bible, confessing a wrong came with paying back what was lost, plus extra.",
       "next": "Ask her which one she would like, and set a day to install it together. Let the repair be part of the visit, not a chore.",
       "close": "An apology you can see means the most."
      },
      "blur": {
       "label": "Say, “Zeke was waving me back, and I couldn’t see it,” and leave it there",
       "impact": "It is true that Zeke was guiding you, and you really could not see it. But saying it this way nudges the blame toward him, and Grandma is left with no one owning the damage.",
       "next": "Take it fully: “I was driving, so it’s on me. I’m sorry, Grandma. I’ll replace it.”",
       "close": "Your part is yours to own."
      },
      "sorrygo": {
       "label": "Roll down the window, say, “Sorry, Grandma, that was me,” and head home",
       "impact": "Admitting it right away matters, and she knows what happened. But the cracked birdbath is still in her yard, and the cost and the cleanup are left to her. Confession starts the repair. It does not finish it.",
       "next": "Call her tonight: “I want to make this right. Can I buy a new one and set it up this weekend?”",
       "close": "Making it right finishes what sorry starts."
      }
     }
    }
   }
  },
  {
   "id": "repent-copying",
   "title": "Three weeks of copying",
   "place": "Cafeteria · before the bell",
   "verse": {
    "ref": "Acts 3:19",
    "usfm": "ACT.3.19"
   },
   "text": "For three weeks you have copied Keoni’s math homework at breakfast. Last night at youth group, the leader said repenting means turning around and heading a new way. Now Keoni slides his paper across the table. “Here, hurry.” Your hand stops.",
   "ask": "The bell rings in five minutes. What do you do?",
   "alt": "In a cafeteria, a boy slides a paper across the table toward you while you sit with your hand on your chin.",
   "talk": "Is there a habit you would like to turn around? What would the first small step look like?",
   "adult": "teacher",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "chin"
    ],
    "them": [
     [
      "k9",
      "neutral",
      "offer",
      "paper"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “I’m good today,” and go do your own work at another table without explaining",
     "impact": "Doing your own work is a real turn, and that matters. But the copied pages are still turned in under your name, so Mr. Halvorsen thinks you understand things you don’t. Keoni might also wonder why you suddenly pulled away.",
     "next": "Finish the turn. Tell Keoni why you stopped, and ask Mr. Halvorsen, “I copied some homework. Can I redo it?”",
     "close": "Turning around includes facing what is behind you."
    },
    {
     "id": "turn",
     "kind": "strong",
     "act": "refuse",
     "label": "Slide it back and say, “Thanks, but I’m done copying. Can you show me how you did number four?”",
     "impact": "It feels awkward, and you will probably miss some problems at first. But now you are learning for real, and Keoni can help in a way that actually helps. Turning a new direction is what repenting means, and God gives fresh starts.",
     "next": "Tell God you’re sorry for the weeks of copying. Then ask Mr. Halvorsen if you can redo those pages yourself.",
     "close": "Turning around starts with one small no."
    },
    {
     "id": "lastone",
     "kind": "risky",
     "act": "giveIn",
     "label": "Copy it one last time and promise yourself you’ll start fresh next week",
     "impact": "Math is confusing right now, so next week sounds easier. But “one last time” has a way of becoming every time. Each copied page also leaves you further behind for the unit test, where Keoni can’t help you.",
     "next": "Start today, even with just one problem: “Keoni, can you walk me through this one instead?”",
     "close": "The best day to turn around is today."
    }
   ],
   "levels": {
    "upper": {
     "text": "For three weeks you have copied Keoni’s math homework at breakfast. Last night at church, your leader said repenting means turning around and going a new way. Now Keoni slides his paper over. “Here, hurry.” Your hand stops.",
     "ask": "The bell rings soon. What do you do?",
     "talk": "Is there a habit you want to turn around? What could your first small step be?",
     "choices": {
      "quiet": {
       "label": "Say, “I’m good today,” and do your own work at another table",
       "impact": "Doing your own work is a real turn. But the copied pages still have your name on them. Mr. Halvorsen thinks you understand more than you do.",
       "next": "Tell Keoni why you stopped. Then ask Mr. Halvorsen, “I copied some homework. Can I redo it?”",
       "close": "Turning around means facing what is behind you too."
      },
      "turn": {
       "label": "Slide it back and say, “I’m done copying. Can you show me number four?”",
       "impact": "It feels awkward, and you might miss some problems at first. But now you are really learning. Turning a new way is what repenting means, and God gives fresh starts.",
       "next": "Tell God you’re sorry for copying. Ask Mr. Halvorsen if you can redo those pages.",
       "close": "Turning around starts with one small no."
      },
      "lastone": {
       "label": "Copy it one last time and plan to start fresh next week",
       "impact": "Math is confusing, so next week sounds easier. But “one last time” often turns into every time. You also fall further behind for the test.",
       "next": "Start today with just one problem: “Keoni, can you show me this one?”",
       "close": "The best day to turn around is today."
      }
     }
    },
    "early": {
     "title": "Keoni’s spelling page",
     "place": "School table · morning",
     "text": "Keoni lets you copy his spelling page every day. At church you learned that God helps you turn and do right. Keoni holds out his page. “Here you go.”",
     "ask": "What do you do?",
     "talk": "Is there something you want to stop doing? Who can help you?",
     "choices": {
      "quiet": {
       "label": "Say, “No thanks,” and move to another seat",
       "impact": "You do your own work. That is good. But your teacher still thinks you did the other pages.",
       "next": "Tell your teacher, “I copied. Can I try again?”",
       "close": "Turning around means telling the truth too."
      },
      "turn": {
       "label": "Say, “I want to try myself. Will you help me?”",
       "impact": "It is harder at first. But now you are really learning. God helps you start fresh.",
       "next": "Tell God sorry for copying. Tell your teacher too.",
       "close": "You can turn around today."
      },
      "lastone": {
       "label": "Copy it just one more time",
       "impact": "Spelling is hard, so copying is easy. But one more time can turn into every time.",
       "next": "Try one word by yourself today. Ask Keoni to help.",
       "close": "Today is a good day to start."
      }
     }
    },
    "high": {
     "title": "Borrowed lab reports",
     "place": "Library · before first period",
     "text": "All semester you have been reworking Keoni’s chemistry lab reports into your own before first period. Sunday night at youth group, the talk was about repentance as an actual change of direction, not just feeling bad. Now Keoni drops his report on the table. “Here, you’ve got ten minutes.” Your hand stops.",
     "ask": "First period starts soon. What do you do?",
     "talk": "Is there a habit you know needs to change direction? What would an honest first step cost you, and what would it give you?",
     "choices": {
      "quiet": {
       "label": "Say, “I’m good,” and quietly start doing your own reports from now on",
       "impact": "Doing your own work from here on is genuine change. But the earlier reports are still graded as yours, and your teacher has a false picture of what you know. Keoni may also be confused when you go quiet on him.",
       "next": "Close the loop. Tell Keoni what changed, and ask your teacher whether you can redo or discuss the earlier reports.",
       "close": "Real change faces backward as well as forward."
      },
      "turn": {
       "label": "Hand it back and say, “I need to stop using yours. Can you explain the yield part to me?”",
       "impact": "It costs some pride and probably a few points at first. But you start learning the material, and Keoni can help in a way that does not put him at risk too. Repentance is a turn, and God offers a fresh start to anyone who makes one.",
       "next": "Confess the weeks of copying to God. Then talk to your teacher about the earlier reports before they come up on their own.",
       "close": "Turning around starts with one honest no."
      },
      "lastone": {
       "label": "Use it today and tell yourself you’ll start doing your own after this unit",
       "impact": "The material really is hard right now, so waiting for a cleaner start feels reasonable. But there is rarely a better week to change, and the gap in what you understand grows with every report you rework.",
       "next": "Start with today’s, even if it is rough: “Keoni, can you walk me through this section instead?”",
       "close": "The best day to turn around is today."
      }
     }
    },
    "adult": {
     "title": "Keoni’s weekly numbers",
     "place": "Break room · Monday morning",
     "text": "For a month your coworker Keoni has sent you his weekly sales summary, and you have pasted parts of it into your own report as if you did the analysis. Sunday’s sermon was about repentance as a real change of direction. Now Keoni holds up a printout. “Want this week’s? I’ll send it over.” Your stomach tightens.",
     "ask": "Your report is due at noon. What do you do?",
     "talk": "Where are you being invited to change direction right now? What has helped you make a real turn in the past?",
     "choices": {
      "quiet": {
       "label": "Say, “I’m good this week,” and start doing your own analysis without mentioning the past month",
       "impact": "Doing your own work from now on is real change. But your manager still thinks the earlier analysis was yours, and Keoni gave credit he never received. The past month stays quietly misrepresented.",
       "next": "Finish the turn. Tell Keoni plainly what you did, and let your manager know whose analysis those reports used.",
       "close": "Repentance faces what is behind as well as ahead."
      },
      "turn": {
       "label": "Say, “I need to stop borrowing yours. Could you show me how you build it?”",
       "impact": "It is humbling, and your first reports may be slower. But you start building the skill, and Keoni is treated fairly. Repentance is a turn, not a mood, and God gives a fresh start to anyone who makes one.",
       "next": "Confess it to God, then credit Keoni to your manager for the earlier reports. Ask for training if the analysis is new to you.",
       "close": "Turning around starts with one honest step."
      },
      "lastone": {
       "label": "Take it this week and plan to learn the analysis yourself next quarter",
       "impact": "You are busy, and next quarter sounds like a cleaner start. But habits like this tend to stretch, and the gap between what your reports claim and what you can do keeps growing.",
       "next": "Start now, even imperfectly: “Thanks, but I’ll do my own this week. Can I ask you a question about it?”",
       "close": "The best day to turn around is today."
      }
     }
    }
   }
  },
  {
   "id": "repent-mural",
   "title": "Not Mateo’s fault",
   "place": "Art club · Thursday afternoon",
   "verse": {
    "ref": "Proverbs 28:13",
    "usfm": "PRO.28.13"
   },
   "text": "At art club, you flicked paint off your brush to make Mateo laugh, and a blue streak hit the mural. Ms. Okoro turns and sees seven-year-old Mateo holding a brush. “Mateo, we talked about this.” His lip starts to shake. Your face goes hot.",
   "ask": "Ms. Okoro is waiting for Mateo to answer. What do you do?",
   "alt": "At an art table, your club leader stands with her hands on her hips facing a scared little boy with a brush, while you rub your neck nearby.",
   "talk": "Have you ever seen someone blamed for something you did? What makes it hard to speak up, and what makes it worth it?",
   "adult": "leader",
   "scene": {
    "bg": "plain",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "leader",
      "firm",
      "hip"
     ],
     [
      "k4",
      "scared",
      "hold"
     ]
    ]
   },
   "choices": [
    {
     "id": "stayquiet",
     "kind": "risky",
     "act": "silent",
     "label": "Keep painting and say nothing, since she’ll probably forget about it by snack time",
     "impact": "Nobody wants to be the one in trouble in front of everyone. But Mateo is taking the blame for something he didn’t do, and he is young enough to believe he really messed up. Staying quiet usually feels worse the longer it lasts.",
     "next": "It is not too late, even after snack: “Ms. Okoro, can I talk to you? The paint was me, not Mateo.”",
     "close": "Hiding a wrong rarely keeps it small."
    },
    {
     "id": "rag",
     "kind": "mixed",
     "act": "help",
     "to": 1,
     "label": "Grab a rag, help Mateo scrub the mural, and whisper, “Sorry, buddy”",
     "impact": "Helping clean is kind, and Mateo knows you feel bad. But Ms. Okoro still thinks he did it, so he might lose his turn with the paint next week. Your sorry is real, but it only does half the job.",
     "next": "Say the other half out loud: “Ms. Okoro, Mateo didn’t do it. I was flicking paint.”",
     "close": "Making it right includes clearing someone’s name."
    },
    {
     "id": "wasme",
     "kind": "strong",
     "act": "honest",
     "label": "Step forward and say, “Ms. Okoro, that was me. I was flicking paint. I’ll clean it up.”",
     "impact": "Speaking up after someone else is blamed takes real courage. Mateo is cleared right away, and Ms. Okoro sees that you tell the truth even when it costs you. Proverbs says that the person who stops hiding a wrong finds mercy.",
     "next": "Tell Mateo you’re sorry he got blamed, and help fix the mural. Next time, keep the jokes away from the paint.",
     "close": "Owning it quickly protects other people too."
    }
   ],
   "levels": {
    "upper": {
     "text": "At art club, you flicked paint to make Mateo laugh, and a blue streak hit the mural. Ms. Okoro turns and sees seven-year-old Mateo holding a brush. “Mateo, we talked about this.” His lip starts to shake. Your face gets hot.",
     "ask": "Ms. Okoro waits for Mateo. What do you do?",
     "talk": "Have you ever seen someone blamed for something you did? What makes it hard to speak up?",
     "choices": {
      "stayquiet": {
       "label": "Keep painting and say nothing, since she will forget soon",
       "impact": "Nobody wants to get in trouble in front of everyone. But Mateo is blamed for something he didn’t do. He might really think he messed up. Staying quiet usually feels worse over time.",
       "next": "It is not too late: “Ms. Okoro, can I talk to you? The paint was me, not Mateo.”",
       "close": "Hiding a wrong rarely keeps it small."
      },
      "rag": {
       "label": "Help Mateo scrub the mural and whisper, “Sorry, buddy”",
       "impact": "Helping clean is kind, and Mateo knows you feel bad. But Ms. Okoro still thinks he did it. He might miss his turn to paint next week.",
       "next": "Say the other half out loud: “Ms. Okoro, Mateo didn’t do it. It was me.”",
       "close": "Making it right means clearing his name."
      },
      "wasme": {
       "label": "Step up and say, “Ms. Okoro, that was me. I’ll clean it up.”",
       "impact": "Speaking up takes courage. Mateo is cleared right away, and Ms. Okoro sees you tell the truth. Proverbs says the person who stops hiding a wrong finds mercy.",
       "next": "Tell Mateo you’re sorry he got blamed. Then help fix the mural together.",
       "close": "Owning it quickly protects other people too."
      }
     }
    },
    "early": {
     "text": "At art time, you flick paint to make Mateo laugh. Blue paint lands on the big picture. Ms. Okoro thinks Mateo did it. Mateo looks like he might cry.",
     "ask": "What do you do?",
     "talk": "Has someone gotten in trouble for something you did? What did you do?",
     "choices": {
      "stayquiet": {
       "label": "Keep painting and say nothing",
       "impact": "You don’t want to get in trouble. But Mateo is sad for something he did not do.",
       "next": "Go to Ms. Okoro. Say, “It was me, not Mateo.”",
       "close": "Telling the truth helps your friends."
      },
      "rag": {
       "label": "Help Mateo clean and say, “Sorry”",
       "impact": "Helping is kind. But Ms. Okoro still thinks Mateo did it. He is still in trouble.",
       "next": "Tell Ms. Okoro, “Mateo didn’t do it. I did.”",
       "close": "Sorry is good. The truth is better."
      },
      "wasme": {
       "label": "Say, “Ms. Okoro, it was me. I’m sorry.”",
       "impact": "That was brave. Now Mateo is not in trouble. God loves it when we tell the truth.",
       "next": "Tell Mateo sorry too. Then help clean the paint.",
       "close": "The truth keeps friends safe."
      }
     }
    },
    "high": {
     "text": "You volunteer with the kids’ art program at the rec center. While goofing around to make seven-year-old Mateo laugh, you flicked paint and a blue streak landed across the mural. Ms. Okoro turns and sees Mateo holding a brush. “Mateo, we talked about this.” His lip starts to shake, and your face goes hot.",
     "ask": "Ms. Okoro is waiting for Mateo to answer. What do you do?",
     "talk": "What makes it hard to own something when you’re supposed to be the one in charge? Where have you seen mercy follow honesty?",
     "choices": {
      "stayquiet": {
       "label": "Stay quiet and keep helping the other kids, since it will blow over by pickup",
       "impact": "Admitting it would be embarrassing, especially as a volunteer who is supposed to set the example. But a seven-year-old is absorbing blame that is yours, and kids that age often take it to heart. The silence also gets harder to break.",
       "next": "Break it before pickup: “Ms. Okoro, can I talk to you? The paint was me, not Mateo.”",
       "close": "A hidden wrong rarely stays small."
      },
      "rag": {
       "label": "Help Mateo scrub the mural and quietly tell him, “Sorry, that was my fault”",
       "impact": "Helping clean is good, and Mateo knows the truth. But Ms. Okoro still has him down as the one who broke the rule, which could follow him next week. A private apology does not undo a public blame.",
       "next": "Finish it: “Ms. Okoro, Mateo didn’t do this. I was flicking paint to make him laugh.”",
       "close": "Making it right includes clearing someone’s name."
      },
      "wasme": {
       "label": "Step in and say, “That was me, not Mateo. I was messing around. I’ll clean it.”",
       "impact": "Owning it in front of the kids you lead costs some pride. But Mateo is cleared immediately, and you show them what honesty looks like under pressure. Proverbs says the one who stops concealing a wrong finds mercy.",
       "next": "Apologize to Mateo for the blame he took, and help repair the mural. Keep the jokes away from the paint table.",
       "close": "Owning it quickly protects the people around you."
      }
     }
    },
    "adult": {
     "title": "The tray by the mural",
     "place": "Church craft night · Thursday evening",
     "text": "You volunteer at the church kids’ craft night. Rushing past with supplies, you bumped a paint tray, and blue splashed across the mural. You kept walking. Now Ms. Okoro, the coordinator, sees seven-year-old Mateo by the tray. “Mateo, we talked about this.” His lip starts to shake, and your face goes hot.",
     "ask": "Ms. Okoro is waiting for Mateo to answer. What do you do?",
     "talk": "What makes it hard for adults to admit small wrongs in front of others? Where have you seen mercy follow honesty?",
     "choices": {
      "stayquiet": {
       "label": "Keep setting up and say nothing, since it was an accident anyway",
       "impact": "It was an accident, and stopping to explain feels awkward. But a child is now being corrected for what you did, and children often carry that kind of blame longer than adults expect. The silence also gets harder to break.",
       "next": "Break it before pickup: “Ms. Okoro, that splash was me. I bumped the tray. Mateo didn’t do it.”",
       "close": "A hidden wrong rarely stays small."
      },
      "rag": {
       "label": "Grab a rag, help Mateo wipe the mural, and tell him quietly, “That was me, sorry”",
       "impact": "Helping clean is kind, and Mateo knows the truth. But Ms. Okoro still believes he broke a rule, and she may tell his parents at pickup. A quiet apology leaves the public blame in place.",
       "next": "Say it where it counts: “Ms. Okoro, Mateo didn’t do this. I bumped the tray on my way past.”",
       "close": "Making it right includes clearing someone’s name."
      },
      "wasme": {
       "label": "Step over and say, “That was me. I bumped the tray and kept going. I’ll clean it up.”",
       "impact": "Admitting it in front of other volunteers is a little humbling. But Mateo is cleared at once, and the children see an adult own a mistake. Proverbs says the one who stops concealing a wrong finds mercy.",
       "next": "Tell Mateo you’re sorry he was blamed, and help repair the mural. Next time, stop when something spills.",
       "close": "Owning it quickly protects the people around you."
      }
     }
    }
   }
  },
  {
   "id": "repent-bikerack",
   "title": "The museum joke",
   "place": "Bike rack · after school",
   "verse": {
    "ref": "2 Corinthians 7:10",
    "usfm": "2CO.7.10"
   },
   "text": "Yesterday at the bike rack, you joked that Aditi’s old bike belonged in a museum. Everyone laughed. Aditi rode home without a word. Today she is unlocking it by herself and not looking up. Your chest feels tight.",
   "ask": "Aditi is almost ready to leave. What do you do?",
   "alt": "Outside by a brick wall and a bike rack, a girl looks down, hurt, while you stand nearby rubbing your neck.",
   "talk": "What makes an apology feel real to you? Who might be waiting for a full sorry from you?",
   "scene": {
    "bg": "brick",
    "me": [
     "regret",
     "neck"
    ],
    "them": [
     [
      "k10",
      "hurt",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "fullsorry",
     "kind": "strong",
     "act": "ask",
     "label": "Walk over and say, “Aditi, I’m sorry I made fun of your bike. That was mean. Will you forgive me?”",
     "impact": "A full sorry with no excuse attached shows you understand what hurt. Aditi might need some time, and that is okay. Paul wrote that the right kind of sorrow leads to real change, not just bad feelings.",
     "next": "If the others bring it up again, say, “I shouldn’t have said that.” Then keep treating Aditi like the friend she is.",
     "close": "A real sorry names the wrong."
    },
    {
     "id": "mybad",
     "kind": "mixed",
     "act": "kind",
     "label": "Say, “My bad about yesterday,” then quickly ask about the math homework",
     "impact": "You did bring it up, and that is a start. But a quick “my bad” can sound like you are brushing it off. Aditi may not be sure you understand why it hurt, so the sting stays.",
     "next": "Slow down and say it fully: “I’m sorry I made fun of your bike in front of everyone. That wasn’t fair.”",
     "close": "Saying exactly what you did shows you mean it."
    },
    {
     "id": "kidding",
     "kind": "risky",
     "act": "joke",
     "label": "Call out, “Hey, it was just a joke. You know I was kidding, right?”",
     "impact": "You probably didn’t mean to hurt her, so this feels true. But “just a joke” tells Aditi her hurt doesn’t count. It hands her the job of getting over it, instead of you owning what you said.",
     "next": "Try again: “Actually, it wasn’t funny to you, and I’m sorry. I won’t do that again.”",
     "close": "If it hurt, it wasn’t just a joke."
    }
   ],
   "levels": {
    "upper": {
     "text": "Yesterday at the bike rack, you joked that Aditi’s old bike belonged in a museum. Everyone laughed. Aditi rode home without a word. Today she is unlocking it alone and not looking up. Your chest feels tight.",
     "ask": "Aditi is about to leave. What do you do?",
     "talk": "What makes a sorry feel real to you? Is there someone who needs a full sorry from you?",
     "choices": {
      "fullsorry": {
       "label": "Walk over and say, “I’m sorry I made fun of your bike. Will you forgive me?”",
       "impact": "A full sorry shows you know what hurt. Aditi might need some time, and that is okay. The Bible says real sorrow leads to real change.",
       "next": "If kids bring it up again, say, “I shouldn’t have said that.” Then keep being a good friend.",
       "close": "A real sorry names what you did."
      },
      "mybad": {
       "label": "Say, “My bad about yesterday,” then talk about homework",
       "impact": "You did bring it up. That is a start. But a quick “my bad” can sound like it was no big deal. Aditi may still feel hurt.",
       "next": "Say it fully: “I’m sorry I made fun of your bike in front of everyone.”",
       "close": "Saying what you did shows you mean it."
      },
      "kidding": {
       "label": "Call out, “It was just a joke. You know I was kidding, right?”",
       "impact": "You didn’t mean to hurt her, so this feels true. But “just a joke” says her hurt doesn’t count. Now she has to get over it alone.",
       "next": "Try again: “Actually, it wasn’t funny to you. I’m sorry.”",
       "close": "If it hurt, it wasn’t just a joke."
      }
     }
    },
    "early": {
     "title": "The old bike joke",
     "text": "Yesterday you laughed at Aditi’s old bike. Other kids laughed too. Aditi went home sad. Now she is by her bike all alone.",
     "ask": "What do you do?",
     "talk": "How do you say a real sorry? Who could use one from you?",
     "choices": {
      "fullsorry": {
       "label": "Say, “I’m sorry I laughed at your bike”",
       "impact": "Aditi hears that you know it hurt. She may still be sad for a bit. Saying sorry helps hearts heal.",
       "next": "Ask Aditi to play with you at recess.",
       "close": "A real sorry says what you did."
      },
      "mybad": {
       "label": "Say, “Oops, my bad,” and run off",
       "impact": "You said something. That is a start. But it was very fast. Aditi may still feel sad.",
       "next": "Go back. Say, “I’m sorry I laughed at your bike.”",
       "close": "Slow down when you say sorry."
      },
      "kidding": {
       "label": "Say, “It was just a joke!”",
       "impact": "You did not want her to be sad. But this says her sad feeling does not matter.",
       "next": "Try, “It was not funny to you. I’m sorry.”",
       "close": "If it hurt, it was not funny."
      }
     }
    },
    "high": {
     "title": "The parking lot joke",
     "place": "School parking lot · after school",
     "text": "Yesterday in the student parking lot, you joked loudly that Aditi’s old car must run on hope and duct tape. Your friends cracked up. Aditi got in and drove off without a word. Today she is by the same car, keys in hand, not looking your way. Your chest tightens.",
     "ask": "Aditi is about to get in. What do you do?",
     "talk": "Why is a full apology harder than a quick one? Who might still be waiting to hear one from you?",
     "choices": {
      "fullsorry": {
       "label": "Walk over and say, “I’m sorry about the car comment. That was a cheap shot. Will you forgive me?”",
       "impact": "Naming exactly what you did, without padding it, shows you understand the hurt. She may stay cool for a while, and that is her right. Paul wrote that godly sorrow leads to real change and leaves no regret behind.",
       "next": "If your friends bring it up, shut it down: “That was out of line.” Then treat Aditi with the respect you would want.",
       "close": "A real apology names the wrong without an excuse."
      },
      "mybad": {
       "label": "Say, “Hey, my bad about yesterday,” and change the subject to the game",
       "impact": "You acknowledged it, which is more than nothing. But a quick “my bad” can read as you wanting the awkwardness to end, not as you understanding what stung. She may not be sure you get it.",
       "next": "Slow it down: “I’m sorry I made fun of your car in front of everyone. That wasn’t fair to you.”",
       "close": "Specific apologies are the ones people believe."
      },
      "kidding": {
       "label": "Call out, “Come on, it was a joke. You know I didn’t mean anything by it.”",
       "impact": "You probably weren’t trying to wound her, so this feels honest. But it tells her that being hurt is her problem. It shifts the burden onto her and lets you skip owning what you actually said.",
       "next": "Walk it back: “Actually, it didn’t land as a joke, and I’m sorry. I won’t do that again.”",
       "close": "If it hurt, it wasn’t just a joke."
      }
     }
    },
    "adult": {
     "title": "The parking lot joke",
     "place": "Office parking lot · end of the day",
     "text": "Yesterday, walking out with a group of coworkers, you joked loudly that Aditi’s old car must run on hope and duct tape. Everyone laughed. Aditi got in and drove off without a word. Today she is by the same car, keys in hand, not looking your way. Your chest tightens.",
     "ask": "Aditi is about to get in. What do you do?",
     "talk": "What makes an apology feel real to you? Is there someone who is still waiting for a full one from you?",
     "choices": {
      "fullsorry": {
       "label": "Walk over and say, “Aditi, the car comment was a cheap shot. I’m sorry. Will you forgive me?”",
       "impact": "A specific apology with no excuse shows you understand the hurt. She may stay reserved for a while, and that is her right. Paul wrote that godly sorrow leads to real change and leaves no regret behind.",
       "next": "If coworkers bring it up, say plainly, “I was out of line.” Then let your respect for her show over time.",
       "close": "A real apology names the wrong without an excuse."
      },
      "mybad": {
       "label": "Say, “Sorry if that came out wrong yesterday,” and move to small talk",
       "impact": "You did acknowledge it. But “sorry if” suggests the problem was how she heard it, not what you said. She may drive home still unsure whether you understand why it stung.",
       "next": "Say it without the “if”: “I’m sorry I made fun of your car in front of everyone. That wasn’t fair to you.”",
       "close": "Specific apologies are the ones people believe."
      },
      "kidding": {
       "label": "Call out, “Come on, it was a joke. You know I didn’t mean anything by it.”",
       "impact": "You probably were not trying to hurt her, so this feels honest. But it tells her that being hurt is her problem, and it lets you skip owning what you said in front of others.",
       "next": "Walk it back: “Actually, it didn’t land as a joke, and I’m sorry. I won’t do that again.”",
       "close": "If it hurt, it wasn’t just a joke."
      }
     }
    }
   }
  },
  {
   "id": "repent-earnit",
   "title": "Earning it back",
   "place": "Living room · Friday night",
   "verse": {
    "ref": "Luke 15:20–22",
    "usfm": "LUK.15.20-22"
   },
   "text": "Last week you lied to Mom about your reading log, then told her the truth. She hugged you and said, “You’re forgiven.” Since then you have done extra chores to make up for it. Tonight she pats the couch. “Come watch the movie with us.” Your throat tightens.",
   "ask": "The movie is starting. What do you do?",
   "alt": "In a living room, your mom smiles and waves you over to the couch while you stand hugging your arms.",
   "talk": "Is it hard for you to accept being forgiven? What helps you believe God’s forgiveness is a gift?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "regret",
     "hug"
    ],
    "them": [
     [
      "mom",
      "smile",
      "wave"
     ]
    ],
    "extra": "heart"
   },
   "choices": [
    {
     "id": "dontdeserve",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “I don’t deserve movie night,” and go wipe the counters again",
     "impact": "Wanting to make up for a lie shows you care. But Mom already forgave you, and turning down her invite can tell her it didn’t count. Trying to earn what was freely given can keep you feeling bad long after it is over.",
     "next": "Go back and say, “Actually, I’d like to watch. Thanks for forgiving me.” Then sit down and let it be finished.",
     "close": "Forgiveness is a gift, not a paycheck."
    },
    {
     "id": "receive",
     "kind": "strong",
     "act": "kind",
     "label": "Sit down next to Mom and say, “Thanks for forgiving me. I’m really glad.”",
     "impact": "Accepting her forgiveness lets it do its work, for both of you. In Jesus’ story, the son came home planning to work like a servant, but his father ran to hug him and threw a party. God forgives like that, as a gift.",
     "next": "If the old feeling comes back, pray, “Thank you that I am forgiven,” and remember Mom’s hug. Keep the reading log honest from now on.",
     "close": "You can’t earn a gift. You can only receive it."
    },
    {
     "id": "scrubfirst",
     "kind": "mixed",
     "act": "help",
     "label": "Say you’ll come, but only after you scrub the stove so you’ve earned it",
     "impact": "Joining in is good, and helping around the house is kind. But scrubbing to earn your seat means you still think forgiveness has to be paid for. Mom might sense that you are not quite letting it in.",
     "next": "Tell Mom what is going on inside: “I keep feeling like I have to make up for it.” Let her tell you again that you don’t.",
     "close": "Help because you love them, not to pay a debt."
    }
   ],
   "levels": {
    "upper": {
     "text": "Last week you lied to Mom about your reading log. Then you told her the truth. She hugged you and said, “You’re forgiven.” Since then you have done extra chores to make up for it. Tonight she pats the couch. “Come watch the movie with us.”",
     "ask": "The movie is starting. What do you do?",
     "talk": "Is it hard for you to believe you are forgiven? What helps you remember God’s forgiveness is a gift?",
     "choices": {
      "dontdeserve": {
       "label": "Say, “I don’t deserve movie night,” and go wipe the counters",
       "impact": "Wanting to make up for the lie shows you care. But Mom already forgave you. Saying no to her can make it seem like her forgiveness didn’t count.",
       "next": "Go back and say, “Actually, I want to watch. Thanks for forgiving me.”",
       "close": "Forgiveness is a gift, not a paycheck."
      },
      "receive": {
       "label": "Sit next to Mom and say, “Thanks for forgiving me.”",
       "impact": "Saying yes lets the forgiveness really work. In Jesus’ story, a son came home ready to work as a servant. His father ran to hug him and threw a party instead.",
       "next": "If you feel bad again, pray, “Thank you that I am forgiven.” Keep your reading log honest.",
       "close": "You can’t earn a gift. You can only take it."
      },
      "scrubfirst": {
       "label": "Say you will come after you scrub the stove, so you’ve earned it",
       "impact": "Joining in is good, and helping is kind. But scrubbing to earn your seat means you think you still have to pay. Mom might feel you are not letting her forgiveness in.",
       "next": "Tell Mom, “I keep feeling like I have to make up for it.” Let her remind you that you don’t.",
       "close": "Help because you love them, not to pay a debt."
      }
     }
    },
    "early": {
     "text": "You told Mom you cleaned your room, but you didn’t. Then you told the truth. Mom said, “I forgive you.” Now you keep doing extra jobs. Mom says, “Come watch a movie with us.”",
     "ask": "What do you do?",
     "talk": "How does it feel to be forgiven? What does God do when we say sorry?",
     "choices": {
      "dontdeserve": {
       "label": "Say, “No, I can’t,” and keep cleaning",
       "impact": "You want to make it right. That is kind. But Mom already forgave you. She wants you with her.",
       "next": "Say, “Okay, I’ll come. Thank you, Mom.”",
       "close": "Forgiven means it is all done."
      },
      "receive": {
       "label": "Sit with Mom and say, “Thank you”",
       "impact": "Mom is happy you came. You feel warm and safe. God forgives you like that too.",
       "next": "If you feel bad again, say, “Thank you, God. I am forgiven.”",
       "close": "Forgiveness is a gift."
      },
      "scrubfirst": {
       "label": "Say, “First I have to do more jobs”",
       "impact": "Helping is kind. But you don’t have to earn it. Mom already said yes.",
       "next": "Tell Mom, “I still feel bad.” Let her give you a hug.",
       "close": "You don’t have to earn a gift."
      }
     }
    },
    "high": {
     "text": "Last week you told Mom you were at the library when you were really at a friend’s house. You came clean the next day, and she said, “Thank you for telling me. You’re forgiven.” Since then you have been doing extra chores. Tonight she pats the couch for movie night. “Come sit with us.” Your throat tightens.",
     "ask": "The movie is starting. What do you do?",
     "talk": "Why can receiving forgiveness be harder than asking for it? What helps you believe that God’s forgiveness is not something you earn?",
     "choices": {
      "dontdeserve": {
       "label": "Say, “I’m good, I’ll finish the dishes,” and stay in the kitchen",
       "impact": "Wanting to show you are serious about changing is a good instinct. But Mom already forgave you, and pulling away can make her feel her forgiveness did not land. Working to earn what was freely given can keep you stuck in it.",
       "next": "Go in and say, “Actually, I’d like to watch. Thanks for forgiving me.” Let the matter be closed.",
       "close": "Forgiveness is a gift, not a paycheck."
      },
      "receive": {
       "label": "Sit down next to her and say, “Thanks for forgiving me. That means a lot.”",
       "impact": "Receiving it lets forgiveness actually restore things. In Jesus’ story, the son rehearsed a speech about working as a hired hand, but his father ran to him and called for a celebration. God’s forgiveness works like that.",
       "next": "Rebuild trust by being straight with her about where you are going. When guilt creeps back, thank God that it is already settled.",
       "close": "You can’t earn a gift. You can only receive it."
      },
      "scrubfirst": {
       "label": "Tell her you’ll join once you’ve finished cleaning the whole kitchen",
       "impact": "You will be there, and helping out is a good thing. But treating your seat as something you have to earn keeps a quiet debt in place. Mom may sense that you have not let her forgiveness in.",
       "next": "Name it to her: “I keep feeling like I owe you.” Let her answer, and let trust grow through honesty, not scrubbing.",
       "close": "Serve out of love, not to pay a debt."
      }
     }
    },
    "adult": {
     "title": "Pie on the porch",
     "place": "Mom’s porch · Saturday afternoon",
     "text": "A month ago you missed Mom’s birthday dinner and told her work kept you, when really you forgot. You confessed later, and she said, “I forgive you, honey.” Since then you have fixed her gutters, cleaned her car and sent flowers twice. Today she sets out two slices of pie. “Would you just sit with me?” Your throat tightens.",
     "ask": "The pie is waiting. What do you do?",
     "talk": "Where do you still try to earn forgiveness, from God or from people? What helps you receive it as a gift?",
     "choices": {
      "dontdeserve": {
       "label": "Say, “Let me finish the gutters first,” and head back up the ladder",
       "impact": "Your effort comes from real love and regret. But she has already forgiven you, and she is asking for your company, not more work. Earning what was freely given can keep you both from moving on.",
       "next": "Come down and sit: “Thank you for forgiving me. I think I’ve been trying to make up for it.”",
       "close": "Forgiveness is a gift, not a paycheck."
      },
      "receive": {
       "label": "Sit down beside her and say, “Thank you for forgiving me, Mom. I needed that.”",
       "impact": "Receiving it lets the relationship rest again. In Jesus’ story, the son came home ready to work as a hired hand, but the father ran to him and called for a celebration. That is how God forgives.",
       "next": "Keep showing up honestly, and when guilt resurfaces, thank God that it is finished. Put her birthday in your calendar with a reminder.",
       "close": "You can’t earn a gift. You can only receive it."
      },
      "scrubfirst": {
       "label": "Sit down, but keep listing the other jobs you plan to do for her this week",
       "impact": "You are there, and your help is real. But turning the visit into a list of tasks suggests you still feel in debt. She may sense that her forgiveness has not quite reached you.",
       "next": "Say what is underneath: “I keep feeling like I owe you.” Then let her answer and simply enjoy the pie.",
       "close": "Serve out of love, not to pay a debt."
      }
     }
    }
   }
  },
  {
   "id": "repent-shove",
   "title": "The shove from behind",
   "place": "Soccer field · after the game",
   "verse": {
    "ref": "Hebrews 12:14",
    "usfm": "HEB.12.14"
   },
   "text": "In the second half, Rafael from the other team stole the ball, and you shoved him from behind. He went down hard, and you got a yellow card. Now the game is over. Rafael is brushing grass off his scraped knee by his team’s bench. Your cheeks still burn.",
   "ask": "His team is packing up. What do you do?",
   "alt": "On a soccer field, your coach stands with arms crossed while a player from the other team looks down at his knee.",
   "talk": "Is it harder to say sorry to a friend or to someone on the other team? What helps you cool down in a game?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "coach",
      "firm",
      "crossed"
     ],
     [
      "k12",
      "hurt",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "coachonly",
     "kind": "mixed",
     "act": "tell",
     "to": "adult",
     "label": "Tell Coach Lindqvist, “Sorry about the card, Coach,” but skip going over to Rafael",
     "impact": "Owning it with your coach is a real step, and Coach will likely respect it. But Rafael is the one who hit the ground, and he hasn’t heard a word from you. The person you hurt is the one who most needs the sorry.",
     "next": "Walk over before his team leaves: “Hey, I shouldn’t have shoved you. Is your knee okay?”",
     "close": "Sorry belongs first to the person who got hurt."
    },
    {
     "id": "flopped",
     "kind": "risky",
     "act": "refuse",
     "to": "solo",
     "label": "Tell your teammates, “He flopped. I barely touched him.”",
     "impact": "In the heat of a game, it is easy to see things your way, and the card already stings. But rewriting what happened lets you skip owning it, and your teammates may start treating Rafael as the problem. The anger can carry into the next game.",
     "next": "Be honest with yourself first. Then find Rafael: “That shove was on me. Sorry.”",
     "close": "Owning it ends a fight. Excuses keep it going."
    },
    {
     "id": "crossover",
     "kind": "strong",
     "act": "calm",
     "to": 1,
     "label": "Walk over to Rafael and say, “I’m sorry I shoved you. That wasn’t okay. Is your knee all right?”",
     "impact": "Crossing to the other team’s bench takes guts. Rafael might just nod, or he might say thanks, and either is fine. The Bible says to work hard at living in peace with everyone, and that includes the other team.",
     "next": "Tell Coach you apologized. Ask God to help you cool down when a play goes wrong, and next game try one slow breath before you react.",
     "close": "Peace with a rival is still peace."
    }
   ],
   "levels": {
    "upper": {
     "text": "In the second half, Rafael from the other team stole the ball, and you shoved him from behind. He fell hard, and you got a yellow card. Now the game is over. Rafael is brushing grass off his scraped knee. Your cheeks still burn.",
     "ask": "His team is packing up. What do you do?",
     "talk": "Is it harder to say sorry to a friend or to someone on the other team? What helps you calm down in a game?",
     "choices": {
      "coachonly": {
       "label": "Tell Coach Lindqvist, “Sorry about the card,” but don’t go to Rafael",
       "impact": "Owning it with Coach is a good step. But Rafael is the one who fell, and he hasn’t heard anything from you. He is the one who needs the sorry most.",
       "next": "Go over before his team leaves: “I shouldn’t have pushed you. Is your knee okay?”",
       "close": "Sorry belongs to the person who got hurt."
      },
      "flopped": {
       "label": "Tell your teammates, “He faked it. I barely touched him.”",
       "impact": "After a game, it is easy to see things your way. But changing the story lets you skip owning it. Your team might start treating Rafael like the bad guy.",
       "next": "Be honest with yourself. Then find Rafael: “That push was my fault. Sorry.”",
       "close": "Owning it ends a fight. Excuses keep it going."
      },
      "crossover": {
       "label": "Walk over and say, “I’m sorry I pushed you. Is your knee okay?”",
       "impact": "Walking to the other team takes guts. Rafael might just nod, and that is fine. The Bible says to work hard at living in peace with everyone, even the other team.",
       "next": "Tell Coach you said sorry. Ask God to help you stay calm, and take one slow breath next time.",
       "close": "Peace with the other team is still peace."
      }
     }
    },
    "early": {
     "title": "The push at soccer",
     "text": "At soccer, Rafael took the ball from you. You pushed him, and he fell. Coach made you sit out. Now the game is over. Rafael has a scrape on his knee.",
     "ask": "What do you do?",
     "talk": "Who could you say sorry to? What helps you calm down?",
     "choices": {
      "coachonly": {
       "label": "Say sorry to Coach, but not to Rafael",
       "impact": "Telling Coach is good. But Rafael is the one who fell. He still feels hurt.",
       "next": "Go to Rafael. Say, “I’m sorry I pushed you.”",
       "close": "Say sorry to the one who got hurt."
      },
      "flopped": {
       "label": "Say, “He fell on purpose!”",
       "impact": "You feel embarrassed, so you blame him. But that is not true. Now your team is mad at Rafael.",
       "next": "Tell the truth. Then say sorry to Rafael.",
       "close": "Telling the truth stops the fight."
      },
      "crossover": {
       "label": "Go to Rafael and say, “I’m sorry I pushed you”",
       "impact": "That takes a brave heart. Rafael smiles a little. God wants us to make peace.",
       "next": "Next time you feel mad, stop and take a big breath.",
       "close": "Making peace is brave."
      }
     }
    },
    "high": {
     "text": "Late in the second half, Rafael from the other school stripped the ball from you, and you shoved him from behind. He went down hard, the ref showed you a yellow card, and Coach Lindqvist subbed you out. Now the game is over. Rafael is by his bench, brushing grass off a scraped knee. Your cheeks still burn.",
     "ask": "His team is heading to the bus. What do you do?",
     "talk": "Why is it harder to apologize to a rival than to a friend? What helps you stay in control when competition gets heated?",
     "choices": {
      "coachonly": {
       "label": "Tell Coach Lindqvist, “That card was on me,” but don’t go near Rafael",
       "impact": "Owning it with your coach is genuine accountability, and it matters for the team. But Rafael took the hit, and he has heard nothing from you. An apology to the coach does not reach the person on the ground.",
       "next": "Catch him before the bus: “I shouldn’t have shoved you. That was a cheap play. Is your knee all right?”",
       "close": "An apology belongs first to the one who got hurt."
      },
      "flopped": {
       "label": "Tell your teammates, “He sold that. I barely touched him.”",
       "impact": "Competitive adrenaline makes it easy to replay things in your favor, and the card stings. But rewriting the play excuses you and turns Rafael into the villain. That kind of story tends to carry into the next matchup.",
       "next": "Get honest with yourself first, then with him: “That shove was on me. Sorry.”",
       "close": "Owning it ends a feud. Excuses keep it going."
      },
      "crossover": {
       "label": "Walk to their bench and say, “I’m sorry I shoved you. That was a cheap play. Is your knee okay?”",
       "impact": "Walking over to the other team’s bench takes humility. He might be short with you, or he might shake your hand, and either is okay. Hebrews says to make every effort to live at peace with everyone, rivals included.",
       "next": "Let Coach know you apologized. Pray about what flares up in you during games, and build a reset habit, like one slow breath before reacting.",
       "close": "Peace with a rival is still peace."
      }
     }
    },
    "adult": {
     "text": "In your Sunday rec league game, Rafael on the other team stripped the ball from you, and you shoved him from behind. He went down hard, the ref gave you a yellow card, and your team captain, Coach Lindqvist, sat you for the rest of the half. Now the game is over. Rafael is by his bench, brushing grass off a scraped knee.",
     "ask": "His team is packing up. What do you do?",
     "talk": "Where does your competitive side sometimes get the better of you? What helps you make peace afterward?",
     "choices": {
      "coachonly": {
       "label": "Tell Coach Lindqvist, “Sorry about that, I lost my head,” but leave Rafael alone",
       "impact": "Owning it with your captain is real accountability, and it matters for your team. But Rafael is the one who hit the ground, and he has heard nothing from you. The apology has not reached the person who was hurt.",
       "next": "Walk over before he leaves: “I shouldn’t have shoved you. That was out of line. How’s the knee?”",
       "close": "An apology belongs first to the one who got hurt."
      },
      "flopped": {
       "label": "Tell your teammates, “He went down easy. I barely touched him.”",
       "impact": "Adrenaline makes it easy to tell the story in your favor, and the card is embarrassing. But it excuses you and casts Rafael as the problem. In a small league, that story will follow both of you into the next game.",
       "next": "Be honest with yourself first, then with him: “That shove was on me. I’m sorry.”",
       "close": "Owning it ends a feud. Excuses keep it going."
      },
      "crossover": {
       "label": "Walk to their bench and say, “I’m sorry I shoved you. That was out of line. Is your knee okay?”",
       "impact": "Crossing to the other bench takes humility, especially with people watching. He may be short with you or shake your hand, and either is fine. Hebrews says to make every effort to live at peace with everyone.",
       "next": "Let your captain know you apologized. Ask God what stirs up that anger in games, and build a habit, like one slow breath before reacting.",
       "close": "Peace with a rival is still peace."
      }
     }
    }
   }
  },
  {
   "id": "repent-chess",
   "title": "Glad she lost",
   "place": "Library chess tournament · Saturday",
   "verse": {
    "ref": "Psalm 51:10",
    "usfm": "PSA.51.10"
   },
   "text": "At the chess tournament, your friend Kalinda just lost, the first time all year. Inside, you feel a little jump of gladness, because she always wins and everyone notices. Jun leans over and whispers, “Finally. About time someone beat her.” Your face feels warm.",
   "ask": "Jun is waiting for you to laugh. What do you do?",
   "alt": "In a library set up for a chess tournament, a girl smirks and whispers to you while you look down, uneasy.",
   "talk": "Have you ever felt glad when someone else lost? What could you say to God about a feeling like that?",
   "scene": {
    "bg": "library",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k8",
      "smirk",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "newheart",
     "kind": "strong",
     "act": "pray",
     "to": "solo",
     "label": "Pray quietly, “God, I was glad she lost. Please change my heart,” then go find Kalinda",
     "impact": "Jealous feelings show up in everyone, and being honest with God about them is where change starts. In a psalm, David asks God to make his heart clean and new. Going to Kalinda lets that new heart turn into action.",
     "next": "Tell Kalinda, “That was a tough game. You’ve played so well all year.” If Jun brings it up again, say, “She’s a good player.”",
     "close": "God can handle the honest truth about your heart."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and whisper back, “I know. She needed that.”",
     "impact": "Jun started it, and agreeing feels easy and even a little satisfying. But now the secret glad feeling has turned into words about your friend, and words like that tend to travel. Kalinda might hear about it.",
     "next": "Take it back: “Actually, that was mean. She’s a good player.” Then tell God about the jealousy.",
     "close": "Jealousy grows when you feed it."
    },
    {
     "id": "pushdown",
     "kind": "mixed",
     "act": "walk",
     "label": "Ignore Jun, go tell Kalinda “Good game,” and try not to think about the glad feeling",
     "impact": "Walking away from Jun’s comment and being kind to Kalinda are both good. But pushing the jealousy down without facing it means it could pop up again the next time she wins. Feelings you hide from God usually stay.",
     "next": "Tonight, tell God the honest truth: “I was glad she lost. I don’t want to be like that.” Ask him for a new heart toward her.",
     "close": "Kindness outside grows best from honesty inside."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the chess tournament, your friend Kalinda just lost for the first time all year. Inside, you feel a little bit glad, because she always wins. Jun leans over and whispers, “Finally. About time someone beat her.” Your face feels warm.",
     "ask": "Jun wants you to laugh. What do you do?",
     "talk": "Have you ever felt glad when someone else lost? What could you tell God about that feeling?",
     "choices": {
      "newheart": {
       "label": "Pray, “God, I was glad she lost. Please change my heart,” then find Kalinda",
       "impact": "Everyone feels jealous sometimes. Being honest with God is where change starts. In a psalm, David asks God for a clean, new heart. Going to Kalinda puts that into action.",
       "next": "Tell Kalinda, “That was a hard game. You’ve played great all year.”",
       "close": "God can handle the truth about your heart."
      },
      "laugh": {
       "label": "Laugh and whisper back, “I know. She needed that.”",
       "impact": "Jun started it, so agreeing feels easy. But now your secret feeling has turned into mean words about your friend. Kalinda might hear about it.",
       "next": "Take it back: “Actually, that was mean. She’s a good player.” Then tell God about it.",
       "close": "Jealousy grows when you feed it."
      },
      "pushdown": {
       "label": "Ignore Jun, tell Kalinda “Good game,” and try to forget the glad feeling",
       "impact": "Walking away from Jun and being kind to Kalinda are both good. But if you just push the jealous feeling down, it could pop up again next time.",
       "next": "Tonight, tell God, “I was glad she lost. I don’t want to be like that.” Ask for a new heart.",
       "close": "Kindness grows best from an honest heart."
      }
     }
    },
    "early": {
     "title": "Kalinda lost the game",
     "text": "Your friend Kalinda always wins at chess. Today she lost. Inside, you feel a little glad. Jun whispers, “Ha! She lost!”",
     "ask": "What do you do?",
     "talk": "Have you ever felt glad when a friend lost? You can tell God about it.",
     "choices": {
      "newheart": {
       "label": "Pray, “God, help my heart,” then go to Kalinda",
       "impact": "God hears you. He can help your heart be kind. Kalinda is glad you came.",
       "next": "Tell Kalinda, “You play chess so well.”",
       "close": "You can tell God anything."
      },
      "laugh": {
       "label": "Laugh with Jun",
       "impact": "Laughing with Jun is easy. But it is unkind to Kalinda. She might feel sad if she hears.",
       "next": "Say, “Wait, that was mean. Kalinda is good.”",
       "close": "Be kind, even when you feel jealous."
      },
      "pushdown": {
       "label": "Walk away and tell Kalinda, “Good game”",
       "impact": "That is kind to Kalinda. But you still feel jealous inside. It is good to tell God.",
       "next": "Tonight, pray, “God, I felt jealous. Please help me.”",
       "close": "God helps us with jealous feelings."
      }
     }
    },
    "high": {
     "text": "At the regional chess tournament, your friend Kalinda just lost in the semifinal, her first loss all season. Inside, you feel a small rush of satisfaction, because she always takes the top spot and the attention. Jun leans over and murmurs, “Finally. She was getting a little full of herself.” Your face warms.",
     "ask": "Jun is waiting for you to agree. What do you do?",
     "talk": "When has someone else’s loss felt like your win? What would it look like to be fully honest with God about that?",
     "choices": {
      "newheart": {
       "label": "Pray silently, “God, I was glad she lost. Make my heart new,” then go find Kalinda",
       "impact": "Envy is common, and naming it honestly to God is where real change begins. In a psalm, David asks God to create a clean heart in him. Going to Kalinda turns that prayer into something she can actually feel.",
       "next": "Tell Kalinda, “That was a brutal match. You’ve had an incredible season.” If Jun brings it up, say, “Honestly, she earned every win.”",
       "close": "God can handle the honest truth about your heart."
      },
      "laugh": {
       "label": "Smirk and murmur back, “Yeah, she kind of needed that.”",
       "impact": "Jun opened the door, and agreeing feels easy and a little satisfying. But it turns a private feeling into talk about a friend, and that kind of talk tends to get back to people. It also feeds the envy instead of facing it.",
       "next": "Walk it back now: “Actually, that’s not fair. She’s a great player.” Then bring the envy honestly to God.",
       "close": "Envy grows when you feed it."
      },
      "pushdown": {
       "label": "Ignore Jun, tell Kalinda “Good game,” and try to shake off the feeling",
       "impact": "Refusing to join Jun and showing up for Kalinda are both good. But pushing the envy down without naming it leaves it in place, ready for the next time she wins. What we hide from God rarely loosens its grip.",
       "next": "Tonight, be specific with God: “I was glad she lost, and I don’t want to be that person.” Ask him to change how you see her.",
       "close": "Kindness lasts when it grows from honesty."
      }
     }
    },
    "adult": {
     "title": "Glad she was passed over",
     "place": "Office hallway · Monday morning",
     "text": "The promotion went to someone outside the team, not to your coworker Kalinda, who everyone assumed would get it. Inside, you feel a small rush of satisfaction, because she always seems to get the credit. Jun catches your eye in the hallway and murmurs, “Guess she isn’t the golden child after all.” Your face warms.",
     "ask": "Jun is waiting for you to agree. What do you do?",
     "talk": "When has someone else’s setback felt like your win? What would honest prayer about that sound like?",
     "choices": {
      "newheart": {
       "label": "Pray silently, “God, I was glad she lost out. Make my heart new,” then go check on Kalinda",
       "impact": "Envy is common at work, and naming it honestly to God is where change begins. In a psalm, David asks God to create a clean heart in him. Going to Kalinda turns that prayer into something she can feel.",
       "next": "Tell Kalinda, “I’m sorry it didn’t go your way. Your work this year has been strong.” If Jun brings it up, say, “She deserved a shot.”",
       "close": "God can handle the honest truth about your heart."
      },
      "laugh": {
       "label": "Smile and murmur back, “Maybe that will humble her a little.”",
       "impact": "Jun opened the door, and agreeing feels easy and even satisfying. But it turns a private feeling into office talk about a colleague, and that talk tends to travel. It also feeds the envy instead of facing it.",
       "next": "Walk it back: “Actually, that wasn’t fair of me. She’s good at what she does.” Then bring the envy honestly to God.",
       "close": "Envy grows when you feed it."
      },
      "pushdown": {
       "label": "Ignore Jun, send Kalinda a kind note, and try to shake off the feeling",
       "impact": "Refusing to gossip and reaching out to Kalinda are both good. But burying the envy without naming it leaves it ready to resurface the next time she is praised. What we hide from God rarely loosens its grip.",
       "next": "Tonight, be specific with God: “I was glad she was passed over. I don’t want to be like that.” Ask him to change how you see her.",
       "close": "Kindness lasts when it grows from honesty."
      }
     }
    }
   }
  },
  {
   "id": "repent-again",
   "title": "The fourth time this week",
   "place": "Stairs at home · after dinner",
   "verse": {
    "ref": "1 John 1:9",
    "usfm": "1JN.1.9"
   },
   "text": "For the fourth time this week, you snapped at your sister Lupita, this time for humming while you did homework. Every night you tell God sorry and promise to do better. Now you sit alone on the stairs and wonder if God is tired of hearing it. Your shoulders slump.",
   "ask": "You are alone on the stairs. What do you do?",
   "alt": "On the stairs at home, you sit by yourself, hugging your arms.",
   "talk": "Is there something you keep having to say sorry for? Who could help you make a plan to change it?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "down",
     "hug"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "tryharder",
     "kind": "mixed",
     "act": "think",
     "label": "Promise God you will never snap again and try harder on your own",
     "impact": "Wanting to change is good, and God is glad you care. But a promise to be perfect usually breaks in the next hard moment, and then you feel worse. Change usually grows with help and a plan, not just more effort.",
     "next": "Pick one small plan, like “When Lupita hums, I’ll put on headphones.” Ask Mom to help you notice when you’re getting grumpy.",
     "close": "You don’t have to change all by yourself."
    },
    {
     "id": "againgrace",
     "kind": "strong",
     "act": "pray",
     "label": "Pray, “God, I did it again. Thank you for forgiving me. Help me change,” then go say sorry to Lupita",
     "impact": "John wrote that when we confess, God is faithful to forgive, every time, not just the first few. Knowing you are forgiven gives you strength to try again. Saying sorry to Lupita makes it right with her too.",
     "next": "Ask Mom to help you figure out what keeps setting you off, like being tired or hungry after school. Make a plan together.",
     "close": "God’s forgiveness doesn’t run out."
    },
    {
     "id": "giveup",
     "kind": "risky",
     "act": "worry",
     "label": "Stop praying about it, since it never seems to change anything",
     "impact": "Feeling stuck is discouraging, so wanting to give up makes sense. But stopping prayer does not stop the snapping. It just means facing it alone, and God never asked you to do that.",
     "next": "Go back to God honestly: “I’m tired of doing this. Please help me.” Then tell Mom you want help with it.",
     "close": "You can bring the same thing to God again."
    }
   ],
   "levels": {
    "upper": {
     "text": "For the fourth time this week, you snapped at your sister Lupita, this time for humming during homework. Every night you tell God sorry and promise to do better. Now you sit alone on the stairs. You wonder if God is tired of hearing it.",
     "ask": "You are alone on the stairs. What do you do?",
     "talk": "Is there something you keep saying sorry for? Who could help you make a plan to change?",
     "choices": {
      "tryharder": {
       "label": "Promise God you will never snap again and try harder by yourself",
       "impact": "Wanting to change is good. But a promise to be perfect usually breaks fast, and then you feel worse. Change grows best with help and a plan.",
       "next": "Make one small plan, like “When Lupita hums, I’ll use headphones.” Ask Mom to help you.",
       "close": "You don’t have to change all by yourself."
      },
      "againgrace": {
       "label": "Pray, “God, I did it again. Thank you for forgiving me. Help me change.”",
       "impact": "The Bible says when we tell God our wrongs, he forgives us, every time. Knowing that gives you strength to try again. Then you can go say sorry to Lupita.",
       "next": "Tell Lupita you’re sorry. Ask Mom to help you see what sets you off, like being tired after school.",
       "close": "God’s forgiveness doesn’t run out."
      },
      "giveup": {
       "label": "Stop praying about it, since nothing seems to change",
       "impact": "Feeling stuck is hard, so wanting to give up makes sense. But stopping prayer won’t stop the snapping. You would just face it alone.",
       "next": "Tell God honestly, “I’m tired of this. Please help me.” Then ask Mom for help too.",
       "close": "You can bring the same thing to God again."
      }
     }
    },
    "early": {
     "text": "You yelled at your sister Lupita again. You keep telling God sorry. Now you sit on the stairs alone. You think, “Is God tired of me?”",
     "ask": "What do you do?",
     "talk": "What do you keep saying sorry for? Who can help you?",
     "choices": {
      "tryharder": {
       "label": "Promise God you will never yell again",
       "impact": "You want to do better. That is good. But nobody is perfect. You need help, not just trying.",
       "next": "Ask Mom, “Can you help me stay calm?”",
       "close": "You don’t have to do it alone."
      },
      "againgrace": {
       "label": "Pray, “God, I did it again. Help me.”",
       "impact": "God is never tired of you. He forgives you every time. Now you can say sorry to Lupita.",
       "next": "Go tell Lupita, “I’m sorry I yelled.”",
       "close": "God always loves to forgive."
      },
      "giveup": {
       "label": "Stop telling God about it",
       "impact": "You feel stuck, and that is hard. But God still wants to hear. He can help you.",
       "next": "Pray, “God, please help me.” Then tell Mom.",
       "close": "You can tell God again and again."
      }
     }
    },
    "high": {
     "text": "For the fourth time this week, you snapped at your little sister Lupita, this time for humming while you studied. Every night you confess it to God and promise to do better. Now you sit alone on the stairs, wondering whether God is getting tired of hearing the same confession. Your shoulders slump.",
     "ask": "You are alone on the stairs. What do you do?",
     "talk": "Is there a pattern you keep confessing? What would it look like to get real help with it instead of just trying harder?",
     "choices": {
      "tryharder": {
       "label": "Vow to God that this is the last time and resolve to white-knuckle it from here",
       "impact": "Wanting to change is good, and God takes your intention seriously. But vows of perfection usually break at the next stressful moment, which makes the shame worse. Lasting change tends to come from help and a plan, not grit alone.",
       "next": "Choose one concrete step, like noise-canceling headphones while you study. Ask Mom to help you notice the warning signs.",
       "close": "You were never meant to change on willpower alone."
      },
      "againgrace": {
       "label": "Pray, “God, I did it again. Thank you for forgiving me. Help me change,” then go apologize to Lupita",
       "impact": "John wrote that when we confess, God is faithful to forgive, with no limit on how many times. Resting in that forgiveness frees you to keep working on the pattern instead of drowning in it. Apologizing to Lupita repairs things with her too.",
       "next": "Talk with Mom about what triggers you, like stress or too little sleep, and make a plan together. Keep confessing honestly when you slip.",
       "close": "God’s forgiveness doesn’t run out."
      },
      "giveup": {
       "label": "Stop bringing it to God, since confessing never seems to change anything",
       "impact": "Feeling stuck in the same failure is discouraging, so pulling back makes sense. But stopping prayer does not stop the pattern. It only means facing it alone, which God never asked you to do.",
       "next": "Come back honestly: “I’m worn out by this. Please help me.” Then let Mom or a mentor in on it.",
       "close": "You can bring the same thing to God again."
      }
     }
    },
    "adult": {
     "text": "For the fourth time this week, you snapped at your teenage daughter Lupita, this time for humming while you tried to answer work emails. Every night you confess it to God and resolve to do better. Now you sit alone on the stairs, wondering whether God is tired of hearing the same confession. Your shoulders slump.",
     "ask": "You are alone on the stairs. What do you do?",
     "talk": "Is there a pattern you keep confessing? Who could help you understand it and change it, not just try harder?",
     "choices": {
      "tryharder": {
       "label": "Vow to God that this was the last time and resolve to grit your teeth from now on",
       "impact": "Wanting to change is good, and God takes it seriously. But vows of perfection usually break at the next stressful moment, which deepens the shame. Lasting change tends to come from help and a plan, not willpower alone.",
       "next": "Choose one concrete step, like no work email after dinner. Ask your spouse or a close friend to point out when you are getting short.",
       "close": "You were never meant to change on willpower alone."
      },
      "againgrace": {
       "label": "Pray, “God, I did it again. Thank you for forgiving me. Help me change,” then go apologize to Lupita",
       "impact": "John wrote that when we confess, God is faithful to forgive, with no limit on how many times. Resting in that frees you to work on the pattern instead of sinking in it. Apologizing to Lupita also shows her what repentance looks like.",
       "next": "Look honestly at what triggers you, like work stress spilling into evenings. Talk it over with your pastor or a trusted friend and make a plan.",
       "close": "God’s forgiveness doesn’t run out."
      },
      "giveup": {
       "label": "Stop bringing it to God, since confessing never seems to change anything",
       "impact": "Feeling stuck in the same failure is discouraging, so pulling back makes sense. But stopping prayer does not stop the pattern. It only means facing it alone, and God never asked you to do that.",
       "next": "Come back honestly: “I’m worn out by this. Please help me.” Then let someone you trust in on it.",
       "close": "You can bring the same thing to God again."
      }
     }
    }
   }
  }
 ]
});
