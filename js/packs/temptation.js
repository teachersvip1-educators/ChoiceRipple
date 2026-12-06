/* ChoiceLabs — Temptation and self-control (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js temptation */
CRData.pack({
 "topic": "temptation",
 "scenarios": [
  {
   "id": "temptation-cupcakes",
   "title": "Twenty-four cupcakes",
   "place": "Grandma’s kitchen · Saturday afternoon",
   "verse": {
    "ref": "Matthew 26:41",
    "usfm": "MAT.26.41"
   },
   "text": "Grandma frosted twenty-four cupcakes for tomorrow’s church lunch, one for each person. “Hands off until Sunday,” she said, and went out to water the garden. Now it is just you and the tray. The chocolate smell makes your mouth water.",
   "ask": "Nobody else is in the kitchen. What do you do?",
   "alt": "In a kitchen, you stand alone behind a table, thinking hard with one hand on your chin.",
   "talk": "What is something that is hard for you to leave alone? What helps you when the wanting gets loud?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [],
    "extra": "table"
   },
   "choices": [
    {
     "id": "one",
     "kind": "risky",
     "act": "grab",
     "label": "Take one cupcake and slide the others over to hide the gap",
     "impact": "It smells amazing, and one out of twenty-four seems tiny. But the count was exact, so tomorrow someone goes without. Sliding the others over to hide it also gives you a secret to carry all through church.",
     "next": "Go tell Grandma before tomorrow: “I took one. I’m sorry. Can I help you bake one more?” A fix today is easier than a gap on Sunday.",
     "close": "One cupcake is small. The hiding is what gets heavy."
    },
    {
     "id": "leave",
     "kind": "strong",
     "act": "walk",
     "label": "Pray, “God, help me walk away,” then go outside and help Grandma water",
     "impact": "Wanting a cupcake is not wrong. Jesus told his friends to pray in moments like this, because even willing hearts get tired. Leaving the room does what staring never could. The smell fades, your hands get busy, and the wanting shrinks.",
     "next": "Tell Grandma the truth with a grin: “Those cupcakes are hard to be alone with.” Ask if there is a bowl to lick or a job to do.",
     "close": "Sometimes the strongest thing you can do is leave the room."
    },
    {
     "id": "stare",
     "kind": "mixed",
     "act": "silent",
     "label": "Stay by the tray and tell yourself over and over, “I will not touch them”",
     "impact": "You are holding the line, and that takes real effort. But willpower gets tired when the thing you want is six inches away. The longer you stand there, the louder the wanting gets, and the better “just a taste” starts to sound.",
     "next": "Give your willpower some help. Leave the kitchen, shut the door, and find something to do with your hands until the smell is gone.",
     "close": "You don’t have to win a staring contest with a cupcake."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma frosted twenty-four cupcakes for church lunch tomorrow. There is one for each person. “Hands off until Sunday,” she said. Then she went out to water the garden. Now it is just you and the tray, and they smell so good.",
     "ask": "Nobody else is in the kitchen. What do you do?",
     "talk": "What is hard for you to leave alone? What helps when the wanting gets loud?",
     "choices": {
      "one": {
       "label": "Take one cupcake and slide the others over to hide the gap",
       "impact": "One out of twenty-four seems tiny. But Grandma counted, so someone will go without tomorrow. Hiding the gap also gives you a secret to carry.",
       "next": "Tell Grandma today: “I took one. I’m sorry. Can I help you bake one more?”",
       "close": "One cupcake is small. Hiding it is what gets heavy."
      },
      "leave": {
       "label": "Pray, “God, help me walk away,” then go help Grandma water",
       "impact": "Wanting a cupcake is not wrong. But staring makes the wanting grow. When you leave the room, the smell fades and your hands get busy.",
       "next": "Tell Grandma, “Those cupcakes are hard to be alone with.” Ask if there is a bowl to lick.",
       "close": "Sometimes the strong thing is to leave the room."
      },
      "stare": {
       "label": "Stay by the tray and keep saying, “I will not touch them”",
       "impact": "You are trying hard, and that counts. But it is tough to say no to something right under your nose. The longer you stay, the louder the wanting gets.",
       "next": "Help yourself out. Leave the kitchen, shut the door, and find something to do with your hands.",
       "close": "You don’t have to win a staring contest with a cupcake."
      }
     }
    },
    "early": {
     "text": "Grandma made cupcakes for church. There is one for each person. “Do not touch,” she says. Then she goes outside. The cupcakes smell so good.",
     "ask": "You are alone with the cupcakes. What do you do?",
     "talk": "What is hard for you to wait for? What helps you wait?",
     "choices": {
      "one": {
       "label": "Take one and hide the empty spot",
       "impact": "You want one so much. But now one person gets no cupcake. And you have a secret to hide.",
       "next": "Tell Grandma, “I took one. I am sorry.” Help her make one more.",
       "close": "You can tell the truth and fix it."
      },
      "leave": {
       "label": "Pray, “God, help me,” and go outside",
       "impact": "Wanting a cupcake is okay. Outside, you cannot smell them. The wanting gets small.",
       "next": "Tell Grandma, “It is hard to wait!” Ask to help her.",
       "close": "You can walk away. God helps you."
      },
      "stare": {
       "label": "Stay and look, but do not touch",
       "impact": "You did not touch. That is good. But looking makes you want one more and more.",
       "next": "Go to a new room. Play until the smell is gone.",
       "close": "It is easier to wait far from the treat."
      }
     }
    },
    "high": {
     "text": "You came straight from practice to help Grandma get ready for tomorrow’s church lunch, and you never ate dinner. She has frosted exactly twenty-four cupcakes, one per guest. “Hands off until Sunday,” she said, heading out to water the garden. Now it’s you, the tray, and the smell of chocolate.",
     "ask": "The kitchen is empty. What do you do?",
     "talk": "What do you find hardest to leave alone when nobody is around? What actually helps: willpower, distance, or telling someone?",
     "choices": {
      "one": {
       "label": "Take one and rearrange the tray so the gap doesn’t show",
       "impact": "You’re honestly hungry, and one in twenty-four looks like nothing. But the count was exact, so someone at that lunch goes without. Rearranging the tray also turns a snack into a cover-up, and that is the part that will sit with you tomorrow.",
       "next": "Tell Grandma tonight: “I took one. I’m sorry. Let me bake a replacement.” Then eat a real dinner, because hunger was half the problem.",
       "close": "The cupcake was small. The hiding is what gets heavy."
      },
      "leave": {
       "label": "Pray a quick “Help me walk away,” then go outside and help Grandma",
       "impact": "Being tempted isn’t a failure. Jesus told his friends to watch and pray for exactly this reason: willing hearts, tired bodies. Leaving the room does what gritting your teeth can’t. And telling Grandma you’re starving solves the real problem, which was never the cupcakes.",
       "next": "Say it straight: “I never ate dinner, and those cupcakes are hard to be alone with.” Ask what you can make yourself to eat.",
       "close": "Sometimes the strongest move is leaving the room."
      },
      "stare": {
       "label": "Stay at the counter and keep telling yourself you won’t touch them",
       "impact": "You’re holding the line, and that takes effort. But willpower works like a muscle, and it tires fastest when you’re hungry and the thing you want is in reach. Every minute at that counter makes “just a taste of frosting” sound more reasonable.",
       "next": "Stop relying on willpower alone. Leave the kitchen, eat something real, and don’t come back until the tray is covered.",
       "close": "You don’t have to win a staring contest with a cupcake."
      }
     }
    },
    "adult": {
     "text": "You’re at Grandma’s for the weekend, helping her host tomorrow’s church lunch. She has frosted exactly twenty-four cupcakes, one per guest, from the recipe you grew up on. “Hands off until Sunday,” she said with a wink, and went out to water the garden. It has been a long week, and you are alone with the tray.",
     "ask": "The kitchen is empty. What do you do?",
     "talk": "What do you find hardest to leave alone at the end of a long week? What helps more: resolve, distance, or telling someone?",
     "choices": {
      "one": {
       "label": "Take one and rearrange the tray so the gap doesn’t show",
       "impact": "After the week you’ve had, one cupcake feels earned, and one in twenty-four looks like nothing. But the count was exact, so a guest goes without. Rearranging the tray also turns a small indulgence into a small deception, and that is what you will taste tomorrow.",
       "next": "Tell Grandma today: “I took one. I’m sorry. Let me bake a replacement.” It will cost you five awkward seconds and probably earn a laugh.",
       "close": "The cupcake was small. The hiding is what gets heavy."
      },
      "leave": {
       "label": "Pray a quick “Help me walk away,” then go outside and join Grandma",
       "impact": "Being tempted is not a failure. Jesus told his friends to watch and pray for exactly this reason: willing hearts, tired bodies. Leaving the room does what resolve cannot do at arm’s length. It also puts you beside the person you actually came to be with.",
       "next": "Tell her the truth with a smile: “Your cupcakes are hard to be left alone with.” Then ask about the recipe while you water.",
       "close": "Sometimes the strongest move is leaving the room."
      },
      "stare": {
       "label": "Stay at the counter and keep telling yourself you won’t touch them",
       "impact": "You’re holding the line, and that takes effort. But resolve wears thin fastest when you are tired and the thing you want is within reach. Every minute at that counter makes “just a swipe of frosting” sound more reasonable.",
       "next": "Stop relying on resolve alone. Cover the tray, leave the kitchen, and give your hands something else to do.",
       "close": "You don’t have to win a staring contest with a cupcake."
      }
     }
    }
   }
  },
  {
   "id": "temptation-backpages",
   "title": "Answers in the back",
   "place": "School bus · before first period",
   "verse": {
    "ref": "Hebrews 4:15–16",
    "usfm": "HEB.4.15-16"
   },
   "text": "The bus bumps toward school, and your math homework is half done. Problems nine and ten make no sense. The answers are in the back of the textbook, but Ms. Lindqvist said they are only for checking finished work. Your pencil hovers.",
   "ask": "School is ten minutes away. What do you do?",
   "alt": "On a school bus, you sit alone with a worried look, holding a textbook open on your lap.",
   "talk": "When is a shortcut hardest for you to pass up? Who could you ask for help when you feel stuck?",
   "adult": "teacher",
   "scene": {
    "bg": "bus",
    "me": [
     "worried",
     "hold",
     "book"
    ],
    "them": [],
    "extra": "?"
   },
   "choices": [
    {
     "id": "circle",
     "kind": "strong",
     "act": "write",
     "label": "Do the problems you can, circle nine and ten, and plan to ask Ms. Lindqvist before class",
     "impact": "Two circled problems show Ms. Lindqvist exactly where you are stuck, so she can help. The Bible says Jesus knows what temptation feels like, and he invites you to ask for help instead of hiding. Asking your teacher is one way to do that.",
     "next": "Get to class a few minutes early and say, “I got stuck on nine and ten. Can you show me how to start?”",
     "close": "Being stuck is not failing. Hiding it is what keeps you stuck."
    },
    {
     "id": "copy",
     "kind": "risky",
     "act": "read",
     "label": "Flip to the back and copy the two answers, just this once",
     "impact": "You are tired and stuck, so this makes sense. But copied answers tell Ms. Lindqvist you understand something you don’t. Then the quiz comes, there are no answers in the back, and you are still stuck, with a secret on top.",
     "next": "Erase the two answers before class and tell Ms. Lindqvist, “I peeked because I was stuck. Can you help me with these?”",
     "close": "A shortcut today can turn into a longer road tomorrow."
    },
    {
     "id": "blank",
     "kind": "mixed",
     "act": "pray",
     "label": "Pray, “God, help me not to peek,” shut the book, and leave nine and ten blank",
     "impact": "Praying and shutting the book took real self-control. But two blanks with no note leave Ms. Lindqvist guessing about why. You beat the temptation, and you are still just as stuck as you were.",
     "next": "Add one more step to that prayer. Write “stuck here” next to the problems and ask Ms. Lindqvist to show you how to start.",
     "close": "Saying no to the shortcut is half the job. Asking for help is the other half."
    }
   ],
   "levels": {
    "upper": {
     "text": "The bus bumps toward school, and your math homework is only half done. Problems nine and ten make no sense. The answers are in the back of the book. But Ms. Lindqvist said they are only for checking your work.",
     "ask": "School is ten minutes away. What do you do?",
     "talk": "When is a shortcut hard for you to pass up? Who can you ask for help when you are stuck?",
     "choices": {
      "circle": {
       "label": "Do the ones you can, circle nine and ten, and ask Ms. Lindqvist before class",
       "impact": "Circling shows Ms. Lindqvist where you are stuck, so she can help. Jesus knows what it feels like to be tempted. He wants you to ask for help, not hide.",
       "next": "Get to class early and say, “I got stuck on nine and ten. Can you show me how to start?”",
       "close": "Being stuck is okay. Asking for help gets you unstuck."
      },
      "copy": {
       "label": "Flip to the back and copy the two answers, just this once",
       "impact": "You are tired and stuck, so this makes sense. But copied answers tell Ms. Lindqvist you get it when you don’t. On the quiz, there are no answers in the back.",
       "next": "Erase the answers and tell Ms. Lindqvist, “I peeked because I was stuck. Can you help me?”",
       "close": "A shortcut today can make tomorrow harder."
      },
      "blank": {
       "label": "Pray, “God, help me not to peek,” shut the book, and leave them blank",
       "impact": "Praying and shutting the book took real self-control. But two blanks with no note leave Ms. Lindqvist guessing. You said no to peeking, but you are still stuck.",
       "next": "Write “stuck here” next to the two problems. Then ask Ms. Lindqvist to show you how to start.",
       "close": "Saying no is half the job. Asking for help is the other half."
      }
     }
    },
    "early": {
     "title": "The answer page",
     "place": "School bus · morning",
     "text": "You ride the bus to school. Your math page is not done. Two problems are too hard. The answers are on the last page. Ms. Lindqvist said not to look.",
     "ask": "What do you do?",
     "talk": "What is hard for you to do by yourself? Who can you ask for help?",
     "choices": {
      "circle": {
       "label": "Do the ones you can and circle the hard ones",
       "impact": "Ms. Lindqvist sees the circles. Now she knows how to help you. Jesus helps you too.",
       "next": "Show her and say, “These two are hard. Can you help me?”",
       "close": "It is okay to need help."
      },
      "copy": {
       "label": "Look at the last page and copy the answers",
       "impact": "You want to be done. But now Ms. Lindqvist thinks you know how. You still do not know how.",
       "next": "Tell Ms. Lindqvist, “I looked. I am sorry. Can you help me?”",
       "close": "You can tell the truth and learn."
      },
      "blank": {
       "label": "Pray, close the book, and leave them empty",
       "impact": "You did not look. That took work. But Ms. Lindqvist does not know you are stuck.",
       "next": "Draw a circle by the hard ones. Ask her to help.",
       "close": "Saying no is good. Asking for help is good too."
      }
     }
    },
    "high": {
     "text": "The bus is ten minutes from school, and your precalculus set is half done. Problems nine and ten have you completely lost. The worked solutions sit in the back of the textbook, and Ms. Lindqvist was clear that they are only for checking finished work. Your pencil hovers over the page.",
     "ask": "First period is close. What do you do?",
     "talk": "When are you most tempted to take a shortcut that is off-limits? What makes asking for help feel hard for you?",
     "choices": {
      "circle": {
       "label": "Finish what you can, mark nine and ten, and catch Ms. Lindqvist before class",
       "impact": "Two marked problems give Ms. Lindqvist a precise picture of where you are stuck, which is what she needs to help. Hebrews says Jesus faced temptation too and understands it from the inside. Bringing your need into the open, to God and to your teacher, is the way through.",
       "next": "Get there early and say, “I followed it until nine. Can you show me where my thinking breaks down?”",
       "close": "Being stuck is not failing. Hiding it is what keeps you stuck."
      },
      "copy": {
       "label": "Flip to the solutions and copy the two answers, just this once",
       "impact": "You are tired and it is two problems, so this barely registers as a choice. But copied work tells Ms. Lindqvist you understand something you don’t, so she moves on without you. The test will not have a back section, and the gap will still be there.",
       "next": "Erase the copied work and tell her, “I looked at the solutions because I was stuck. Can you walk me through nine?”",
       "close": "A shortcut today can turn into a longer road tomorrow."
      },
      "blank": {
       "label": "Pray for strength, close the book, and leave nine and ten blank",
       "impact": "Praying and closing the book took real self-control, and that matters. But blanks with no explanation look like you didn’t try, and Ms. Lindqvist has no reason to check in. You won against the shortcut and are still exactly as stuck.",
       "next": "Write a note beside each one, like “lost after step two,” and ask Ms. Lindqvist for five minutes at lunch.",
       "close": "Saying no to the shortcut is half the job. Asking for help is the other half."
      }
     }
    },
    "adult": {
     "title": "The answer key",
     "place": "City bus · before night class",
     "text": "You are on the bus to your night class for a work certificate, and tonight’s practice set is half done. Two problems have you stumped. The answer key is stapled in the back of the workbook, and Ms. Lindqvist, the instructor, asked everyone to use it only for checking finished work. Your pencil hovers.",
     "ask": "Class starts in ten minutes. What do you do?",
     "talk": "Where are you most tempted to cut a corner when you feel behind? What makes asking for help hard for you?",
     "choices": {
      "circle": {
       "label": "Finish what you can, mark the two problems, and ask Ms. Lindqvist before class",
       "impact": "Two marked problems show Ms. Lindqvist exactly where the material lost you, which is what she is there for. Hebrews says Jesus was tempted too and understands. Bringing your need into the open, to God and to your instructor, works better than quietly covering it.",
       "next": "Arrive a few minutes early and say, “I got lost on these two. Can you show me where to start?”",
       "close": "Being stuck is not failing. Hiding it is what keeps you stuck."
      },
      "copy": {
       "label": "Flip to the answer key and copy the two answers, just this once",
       "impact": "You worked all day and it is only practice, so this is understandable. But copied answers tell Ms. Lindqvist you understand something you don’t. The certification exam has no key in the back, and you will be paying for the gap later.",
       "next": "Cross out the copied work and tell her, “I checked the key because I was stuck. Can you walk me through it?”",
       "close": "A shortcut today can turn into a longer road tomorrow."
      },
      "blank": {
       "label": "Pray for strength, close the workbook, and leave the two problems blank",
       "impact": "Praying and closing the book took real self-control, and that counts. But two silent blanks look like a lack of time, not a real question, so Ms. Lindqvist has no reason to stop and help. You resisted the shortcut and are still exactly as stuck.",
       "next": "Write a short note beside each one, like “lost after step two,” and ask Ms. Lindqvist about them at the break.",
       "close": "Saying no to the shortcut is half the job. Asking for help is the other half."
      }
     }
    }
   }
  },
  {
   "id": "temptation-closet",
   "title": "Room first, then the park",
   "place": "Home · Saturday morning",
   "verse": {
    "ref": "Colossians 3:23",
    "usfm": "COL.3.23"
   },
   "text": "Mom said your room has to be clean before you go to the park. Now Kofi is at the door with a ball, saying the game starts in ten minutes. Your floor is covered in clothes and books. The closet has just enough space to hide it all.",
   "ask": "Kofi is waiting. What do you do?",
   "alt": "In a living room, a smiling friend holds a ball by the door while you rub the back of your neck.",
   "talk": "What job do you most want to rush through? What helps you do it well when nobody is checking?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "k5",
      "happy",
      "hold",
      "ball"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "stuff",
     "kind": "risky",
     "act": "hide",
     "label": "Shove everything into the closet, shut the door, and call, “Done!”",
     "impact": "You want to play, and this gets you out the door in two minutes. But the mess is only hidden. If Mom opens that closet, she might start checking your work before she says yes next time.",
     "next": "Tell Mom before you leave, “I stuffed it in the closet. Can I finish it right after the game?”",
     "close": "A job that is hidden is not a job that is done."
    },
    {
     "id": "alone",
     "kind": "mixed",
     "act": "silent",
     "label": "Tell Kofi to go without you, then clean the whole room while grumbling",
     "impact": "You did the job for real, and that matters. But sending Kofi away means you miss the game, and grumbling makes the work feel twice as long. There was a way to get both done.",
     "next": "Next time a friend is waiting, try asking, “Want to help? It will go twice as fast.” Then go play together.",
     "close": "Doing it right does not have to mean doing it alone."
    },
    {
     "id": "together",
     "kind": "strong",
     "act": "ask",
     "label": "Ask Kofi, “Can you help me for ten minutes? Then we’ll both go,” and clean it for real",
     "impact": "The room gets truly clean, and you still make the game. The Bible says to work with your whole heart, as if you were doing it for God, even the parts nobody checks. Work goes faster with a friend, too.",
     "next": "Give Kofi an easy job, like books on the shelf, and take the clothes yourself. Thank him on the way to the park.",
     "close": "Work done for real is work you never have to hide."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom said your room must be clean before you go to the park. Now Kofi is at the door with a ball. The game starts in ten minutes. Clothes and books cover your floor. The closet has just enough room to hide it all.",
     "ask": "Kofi is waiting. What do you do?",
     "talk": "What job do you want to rush through the most? What helps you do it well when nobody is checking?",
     "choices": {
      "stuff": {
       "label": "Shove everything into the closet, shut the door, and call, “Done!”",
       "impact": "You want to play, and this is fast. But the mess is only hidden. If Mom opens the closet, she might check your work every time after this.",
       "next": "Tell Mom before you go, “I stuffed it in the closet. Can I finish after the game?”",
       "close": "A hidden mess is not a clean room."
      },
      "alone": {
       "label": "Tell Kofi to go without you, then clean while you grumble",
       "impact": "You did the job for real, and that matters. But you miss the game, and grumbling makes the work feel longer. There was a way to do both.",
       "next": "Next time, ask the friend who is waiting, “Want to help? It will go faster.”",
       "close": "Doing it right does not mean doing it alone."
      },
      "together": {
       "label": "Ask Kofi, “Can you help me for ten minutes? Then we’ll both go”",
       "impact": "The room gets clean for real, and you still make the game. The Bible says to work with your whole heart, like you are doing it for God. Work is faster with a friend.",
       "next": "Give Kofi the books to put away and take the clothes yourself. Say thanks on the way to the park.",
       "close": "Work done for real never has to be hidden."
      }
     }
    },
    "early": {
     "title": "Clean up, then play",
     "text": "Mom says, “Clean your room, then you can play.” Kofi is at the door with a ball. Toys are all over the floor. The closet is right there.",
     "ask": "Kofi wants to go. What do you do?",
     "talk": "What job is hard for you to finish? What helps you do it well?",
     "choices": {
      "stuff": {
       "label": "Push all the toys in the closet and say, “Done!”",
       "impact": "You want to play. But the toys are still a mess. They are just behind the door.",
       "next": "Tell Mom, “I put them in the closet. I will fix it later.”",
       "close": "Hiding a mess is not cleaning it."
      },
      "alone": {
       "label": "Tell Kofi to go and clean up all alone",
       "impact": "Your room gets clean. That is good. But you miss the game, and you feel grumpy.",
       "next": "Next time, ask your friend, “Can you help me?”",
       "close": "You can ask for help with a big job."
      },
      "together": {
       "label": "Ask Kofi, “Can you help me clean? Then we go!”",
       "impact": "Two kids clean fast. The room is clean for real. God sees the work you do.",
       "next": "Give Kofi the books. You do the toys. Then say thanks.",
       "close": "Clean for real, then go play."
      }
     }
    },
    "high": {
     "title": "Garage first, then the game",
     "text": "Mom asked you to clear the garage before you head to the pickup game. Kofi is at the door with a ball, saying everyone is already there. Boxes, bikes and sports gear are everywhere, and the dark corner behind the car could swallow most of it in two minutes.",
     "ask": "Kofi is tapping the ball. What do you do?",
     "talk": "What kind of work do you most want to cut corners on? What helps you do it well when nobody is checking?",
     "choices": {
      "stuff": {
       "label": "Pile everything behind the car, sweep the open spot, and call it done",
       "impact": "You want to play, and from the doorway it would look finished. But the mess is only relocated, and Mom will find it the first time she backs out. After that, she might start inspecting your work before she says yes to anything.",
       "next": "Tell Mom before you leave, “I rushed it and piled stuff behind the car. I’ll finish it right after the game.”",
       "close": "A job that is hidden is not a job that is done."
      },
      "alone": {
       "label": "Wave Kofi off, then clear the whole garage while resenting every box",
       "impact": "You did the job properly, and that counts. But you miss the game, and an hour of resentment makes the work heavier than it needed to be. There was a way to do it right and still go.",
       "next": "Next time someone is waiting on you, try, “Help me for fifteen minutes and we’ll both get there faster.”",
       "close": "Doing it right does not have to mean doing it alone."
      },
      "together": {
       "label": "Ask Kofi, “Help me for fifteen minutes and we’ll both go,” and clear it properly",
       "impact": "The garage actually gets cleared, and you still make most of the game. Colossians talks about working wholeheartedly, as if for God and not just for whoever checks. Work like that goes faster with a friend.",
       "next": "Give Kofi the bikes and take the boxes yourself. On the drive over, thank him for giving up a few minutes of his game.",
       "close": "Work done for real is work you never have to hide."
      }
     }
    },
    "adult": {
     "title": "Kitchen first, then the game",
     "place": "Shared house · Saturday morning",
     "text": "It is your week on the chore chart at the house you share, and the kitchen is a mess of pans from last night. Kofi, a friend from church, is at the door with a basketball. The pickup game starts in ten minutes, and the oven has just enough room to hide the dirty pans.",
     "ask": "Kofi is waiting. What do you do?",
     "talk": "Where are you most tempted to do just enough to look finished? What helps you work well when nobody is checking?",
     "choices": {
      "stuff": {
       "label": "Stack the dirty pans in the oven, wipe the counter, and call it done",
       "impact": "You want to play, and the kitchen would look clean in two minutes. But the pans are only hidden, and the next person to preheat the oven will find them. After that, your housemates might start checking your chores instead of trusting them.",
       "next": "Send the house a quick text before you go: “Pans are in the oven. I rushed it. I’ll wash them as soon as I’m back.”",
       "close": "A job that is hidden is not a job that is done."
      },
      "alone": {
       "label": "Tell Kofi to go ahead, then scrub everything while quietly resenting it",
       "impact": "You did the job properly, and that matters. But you miss the game, and resentment makes the work heavier than it needed to be. There was a way to do it right and still go.",
       "next": "Next time someone is waiting on you, try, “Dry for ten minutes and we’ll both get there faster.”",
       "close": "Doing it right does not have to mean doing it alone."
      },
      "together": {
       "label": "Ask Kofi, “Dry for ten minutes and we’ll both go,” and clean it properly",
       "impact": "The kitchen actually gets clean, and you still make the game. Colossians talks about working wholeheartedly, as if for God and not only for whoever is looking. Ordinary chores done that way stay done, and they go faster with a friend.",
       "next": "Hand Kofi a towel, take the scrubbing yourself, and thank him on the way to the court.",
       "close": "Work done for real is work you never have to hide."
      }
     }
    }
   }
  },
  {
   "id": "temptation-sale",
   "title": "On sale today only",
   "place": "Store aisle · Saturday afternoon",
   "verse": {
    "ref": "Proverbs 21:5",
    "usfm": "PRO.21.5"
   },
   "text": "You have saved eighty dollars toward a guitar, and you need twenty more. Today at the store with your sister Lucía, you spot wireless earbuds on sale for thirty dollars. A bright sign says “Today only.” Lucía shrugs. “Your money, your call.”",
   "ask": "The money is in your pocket. What do you do?",
   "alt": "In a store, your sister looks on with one hand out while you hold up some cash with a hopeful look.",
   "talk": "What is something you are saving or waiting for? What helps you when a want shows up right in front of you?",
   "scene": {
    "bg": "plain",
    "me": [
     "hopeful",
     "hold",
     "cash"
    ],
    "them": [
     [
      "k8",
      "curious",
      "half"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "buy",
     "kind": "risky",
     "act": "grab",
     "label": "Grab the earbuds and buy them, and worry about the guitar later",
     "impact": "A sale sign is built to make waiting feel like losing, so this pull is real. But thirty dollars takes you from almost there to far away. Weeks from now, the earbuds might feel ordinary, and the guitar is still on the shelf.",
     "next": "Check the store’s return rules on the receipt. If you can, bring them back this week and put the money straight into your guitar savings.",
     "close": "A good deal is only good if it fits your plan."
    },
    {
     "id": "wait",
     "kind": "strong",
     "act": "think",
     "label": "Snap a photo of the price, put them back, and say, “If I still want them Saturday, I’ll decide then”",
     "impact": "Waiting a few days lets the sale sign stop shouting, so you can see what you really want. Proverbs says careful plans tend to lead somewhere good, and rushing tends to leave you short. Your guitar plan is still on track.",
     "next": "On the way home, tell Lucía how close you are: “Twenty more and the guitar is mine.” Saying the goal out loud helps it win.",
     "close": "Waiting a little now can mean getting what you really want."
    },
    {
     "id": "cheap",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Skip the sale pair and buy a cheaper set for ten dollars instead",
     "impact": "You spent less, and you noticed the pull and pushed back on it. But the want still decided for you, just at a lower price. You still need thirty dollars now, not twenty, and the guitar moves a little further off.",
     "next": "Next time, give yourself a waiting rule before you shop, like “Nothing over five dollars on the same day I see it.”",
     "close": "Spending less is good. Deciding ahead of time is even better."
    }
   ],
   "levels": {
    "upper": {
     "text": "You have saved eighty dollars for a guitar. You need twenty more. Today at the store with your sister Lucía, you see earbuds on sale for thirty dollars. A sign says “Today only.” Lucía shrugs. “Your money, your call.”",
     "ask": "The money is in your pocket. What do you do?",
     "talk": "What are you saving or waiting for? What helps when you see something you want right away?",
     "choices": {
      "buy": {
       "label": "Grab the earbuds and buy them, and worry about the guitar later",
       "impact": "Sale signs make waiting feel like losing, so this is tempting. But now you are fifty dollars away, not twenty. Soon the earbuds might feel normal, and the guitar is still far off.",
       "next": "Look at the receipt to see if you can return them. If you can, bring them back and save the money.",
       "close": "A deal is only good if it fits your plan."
      },
      "wait": {
       "label": "Take a photo of the price, put them back, and decide on Saturday",
       "impact": "Waiting lets the sale sign stop shouting, so you can think. Proverbs says careful plans lead somewhere good, and rushing leaves you short. Your guitar plan stays on track.",
       "next": "Tell Lucía on the way home, “Twenty more and the guitar is mine.” Saying your goal out loud helps.",
       "close": "Waiting a little can get you what you really want."
      },
      "cheap": {
       "label": "Skip the sale pair and buy a cheaper set for ten dollars",
       "impact": "You spent less, and you pushed back on the want. That is good. But you still need thirty dollars now, so the guitar is a little further away.",
       "next": "Make a rule before you shop next time, like “I wait one day before I buy anything big.”",
       "close": "Spending less is good. Planning ahead is even better."
      }
     }
    },
    "early": {
     "title": "Piggy bank money",
     "place": "Toy store · Saturday",
     "text": "You are saving for a big red kite. You almost have enough. At the store, you see a toy car. It costs most of your money. Your sister Lucía says, “You pick.”",
     "ask": "What do you do?",
     "talk": "What are you saving for? What helps you wait?",
     "choices": {
      "buy": {
       "label": "Buy the toy car right now",
       "impact": "The car looks so fun. But now your kite money is gone. You have to start saving again.",
       "next": "Ask a grown-up if you can take the car back.",
       "close": "Think about the kite before you buy."
      },
      "wait": {
       "label": "Put the car back and keep saving for the kite",
       "impact": "Waiting is hard. But your kite money is still there. Soon the kite will be yours. God helps you wait.",
       "next": "Tell Lucía, “I am almost there!” Count your money at home.",
       "close": "Waiting can get you the thing you want most."
      },
      "cheap": {
       "label": "Buy a small toy car instead",
       "impact": "You spent less money. That is good. But now the kite takes longer to get.",
       "next": "Next time, plan before you go: “I am saving for my kite.”",
       "close": "A plan helps you choose."
      }
     }
    },
    "high": {
     "title": "Today only",
     "text": "You have saved four hundred dollars from your job toward the summer mission trip, and the next payment is due in three weeks. Shopping with your sister Lucía, you find a jacket you have wanted for months, marked down to sixty dollars. The sign says “Today only.” Lucía shrugs. “Your money, your call.”",
     "ask": "Your wallet is already out. What do you do?",
     "talk": "What are you saving or planning for right now? What tends to pull your money or time off course?",
     "choices": {
      "buy": {
       "label": "Buy the jacket now and plan to pick up extra shifts to make up the gap",
       "impact": "A “today only” sign is designed to make waiting feel like a loss, and it works. But extra shifts are a hope, not a plan. If they don’t come through, the trip payment gets tight, and the jacket starts to feel like it cost more than sixty dollars.",
       "next": "Check the return policy tonight. If the trip money is short, take the jacket back this week and move the sixty straight into savings.",
       "close": "A good deal is only good if it fits your plan."
      },
      "wait": {
       "label": "Take a photo of the tag, put it back, and give yourself until the weekend to decide",
       "impact": "A few days lets the sale pressure fade so you can tell a real need from a passing want. Proverbs says careful planning leads somewhere good and haste leaves you short. The trip stays funded, and if the jacket still matters, you can look again.",
       "next": "Tell Lucía your number on the way out: “I’m three weeks from the trip payment.” Naming the goal makes it easier to protect.",
       "close": "Waiting a little now can mean getting what you really want."
      },
      "cheap": {
       "label": "Skip the jacket but buy a cheaper hoodie so you don’t leave empty-handed",
       "impact": "You spent less, and you noticed the pull and pushed back. But the urge to buy something still made the call, just at a smaller price. The trip fund is thinner, and you didn’t really want the hoodie.",
       "next": "Before your next shopping trip, set a rule in advance, like “Nothing over twenty dollars the same day I see it.”",
       "close": "Spending less is good. Deciding ahead of time is even better."
      }
     }
    },
    "adult": {
     "title": "Today only",
     "text": "You and your spouse have been setting money aside all year for a family trip, and you are almost there. Shopping with your sister Lucía, you spot a coat you have wanted for ages, marked down to one hundred twenty dollars. The sign says “Today only.” Lucía shrugs. “Your money, your call.”",
     "ask": "Your wallet is already out. What do you do?",
     "talk": "What are you saving or planning for right now? Where do impulse purchases most often catch you?",
     "choices": {
      "buy": {
       "label": "Buy the coat now and tell yourself you’ll trim the grocery budget to cover it",
       "impact": "A “today only” sign is designed to make waiting feel like a loss, and after a long year a treat feels earned. But trimming groceries is a hope, not a plan, and the trip fund was a shared goal. The coat might start to feel heavier than it looks.",
       "next": "Talk to your spouse tonight before the tags come off. If the trip money is tight, return the coat this week and move the money back.",
       "close": "A good deal is only good if it fits your plan."
      },
      "wait": {
       "label": "Photograph the tag, put the coat back, and talk it over with your spouse first",
       "impact": "A short pause lets the sale pressure fade so you can tell a real need from a passing want. Proverbs says careful planning leads somewhere good and haste leaves you short. The trip stays on track, and a shared goal stays shared.",
       "next": "Bring it up at dinner: “I found a coat I loved. Does it fit the plan, or should it wait until after the trip?”",
       "close": "Waiting a little now can mean getting what you really want."
      },
      "cheap": {
       "label": "Leave the coat but buy a cheaper scarf so the trip out was not wasted",
       "impact": "You spent far less, and you noticed the pull and pushed back. But the urge to buy something still made the call, just at a smaller price. The trip fund is a little thinner, and the scarf was never really the point.",
       "next": "Before your next shopping trip, agree on a rule with your spouse, like “Anything over fifty dollars waits a day.”",
       "close": "Spending less is good. Deciding ahead of time is even better."
      }
     }
    }
   }
  },
  {
   "id": "temptation-pretzels",
   "title": "Pretzels on the way home",
   "place": "Sidewalk · after school",
   "verse": {
    "ref": "1 Corinthians 10:13",
    "usfm": "1CO.10.13"
   },
   "text": "School is out, and Priya and Jonah are heading to the bakery for warm pretzels. “Come with us,” Jonah says. “It’s on the way.” Mom’s rule is straight home unless you ask first. You can already smell the bakery.",
   "ask": "Your friends are waiting. What do you do?",
   "alt": "On a sidewalk by a brick wall, one friend waves and another laughs and points down the street while you stop to think.",
   "talk": "When is it hard for you to say “not yet” to friends? What is a way out that has worked for you before?",
   "adult": "mom",
   "scene": {
    "bg": "brick",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k1",
      "happy",
      "wave"
     ],
     [
      "k9",
      "laugh",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "call",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Say, “Hang on, let me ask my mom,” and call her before you decide",
     "impact": "You stay with your friends and keep Mom’s trust at the same time. The Bible says that when you are tempted, God makes a way out. Sometimes the way out is as simple as one phone call. Mom might say yes, and if she says no, you still asked.",
     "next": "If Mom says no, tell your friends, “Not today, but save me a seat next time.” If she says yes, text her when you get home.",
     "close": "Asking first turns a sneaky choice into an honest one."
    },
    {
     "id": "go",
     "kind": "risky",
     "act": "giveIn",
     "label": "Go along and figure you will only be twenty minutes late",
     "impact": "Warm pretzels with friends sounds great, and twenty minutes seems tiny. But if Mom calls the house and you are not there, she might worry. Next time you ask to go somewhere, she may be slower to say yes.",
     "next": "Call Mom now from the bakery: “I came with Priya and Jonah without asking. I’m sorry. I’m heading home.”",
     "close": "A rule is easier to keep than trust is to win back."
    },
    {
     "id": "strict",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “I can’t, my mom is way too strict,” and walk home by yourself",
     "impact": "You kept the rule, and that took self-control. But blaming Mom makes her the bad guy for a rule that keeps you safe. You also skipped the easy step of asking, which might have gotten you a yes.",
     "next": "Next time, try asking first. Or say it plainly: “I have to go home today. Have fun.”",
     "close": "You can keep a rule without putting down the person who made it."
    }
   ],
   "levels": {
    "upper": {
     "text": "School is out. Priya and Jonah are going to the bakery for warm pretzels. “Come with us,” Jonah says. “It’s on the way.” Mom’s rule is straight home unless you ask first. You can already smell the bakery.",
     "ask": "Your friends are waiting. What do you do?",
     "talk": "When is it hard to say “not yet” to friends? What way out has worked for you before?",
     "choices": {
      "call": {
       "label": "Say, “Hang on, let me ask my mom,” and call her first",
       "impact": "You stay with your friends and keep Mom’s trust too. The Bible says God gives you a way out when you are tempted. This time it is one phone call.",
       "next": "If Mom says no, tell your friends, “Not today. Next time!” If she says yes, call her when you get home.",
       "close": "Asking first turns a sneaky choice into an honest one."
      },
      "go": {
       "label": "Go along and figure you will only be a little late",
       "impact": "Pretzels with friends sounds great. But if Mom calls and you are not home, she might worry. Next time, she may not say yes so fast.",
       "next": "Call Mom now: “I went with my friends without asking. I’m sorry. I’m coming home.”",
       "close": "Keeping a rule is easier than fixing trust."
      },
      "strict": {
       "label": "Say, “I can’t, my mom is way too strict,” and walk home alone",
       "impact": "You kept the rule, and that took self-control. But blaming Mom is not fair to her. You also did not ask, and she might have said yes.",
       "next": "Next time, ask first. Or just say, “I have to go home today. Have fun.”",
       "close": "You can keep a rule and still be kind about it."
      }
     }
    },
    "early": {
     "title": "Come play with us",
     "place": "Front yard · after school",
     "text": "You are playing in your front yard. Priya and Jonah call to you. “Come play at our house!” Mom’s rule is to ask before you leave the yard.",
     "ask": "Your friends are calling. What do you do?",
     "talk": "Who do you ask before you go somewhere? Why does it help?",
     "choices": {
      "call": {
       "label": "Say, “Wait! I will ask my mom,” and go ask",
       "impact": "You ask Mom first. She knows where you are. God helps you make good choices.",
       "next": "If Mom says no, say, “Maybe next time.”",
       "close": "Ask first, then go."
      },
      "go": {
       "label": "Run to their house without asking",
       "impact": "Playing sounds fun. But Mom looks out, and you are gone. She feels scared.",
       "next": "Go back and tell Mom, “I am sorry. I did not ask.”",
       "close": "Mom needs to know where you are."
      },
      "strict": {
       "label": "Yell, “My mom won’t let me!” and stomp inside",
       "impact": "You did not leave the yard. That is good. But you did not ask Mom. She might say yes.",
       "next": "Next time, go ask Mom. It is fast!",
       "close": "Asking is a good way out."
      }
     }
    },
    "high": {
     "title": "One more stop",
     "place": "Church parking lot · Friday night",
     "text": "Youth group just ended, and Priya and Jonah want to grab late-night food across town. “Come on, it’s Friday,” Jonah says. Your family’s rule is home by ten unless you call first, and it is already nine forty. You can practically taste the fries.",
     "ask": "Your friends are heading to the car. What do you do?",
     "talk": "When do you feel most pulled to skip a step you know matters? What way out have you found that actually works?",
     "choices": {
      "call": {
       "label": "Say, “Give me one minute,” and call Mom to ask before you decide",
       "impact": "You stay part of the plan without going around your parents. Paul wrote that with every temptation, God makes a way out so you can stand up under it. Sometimes that way out is a one-minute call. Mom might say yes, and if not, you kept your word.",
       "next": "If she says no, tell your friends, “I’m out tonight. Let’s do it next Friday.” If she says yes, text her when you leave the restaurant.",
       "close": "Asking first turns a sneaky choice into an honest one."
      },
      "go": {
       "label": "Go along and text home later with something vague about running late",
       "impact": "It is Friday, it is just food, and a vague text feels close enough to asking. But curfews are about your parents knowing where you are. If they find out, the next yes might take a lot more convincing.",
       "next": "Call Mom now instead of texting: “I went with Priya and Jonah without asking. I’m sorry. I’ll be home by eleven.”",
       "close": "A rule is easier to keep than trust is to win back."
      },
      "strict": {
       "label": "Tell them, “My parents are ridiculous about curfew,” and drive home annoyed",
       "impact": "You kept the rule, and that counts. But putting your parents down to save face makes them the obstacle instead of the reason. You also never asked, and that might have gotten you a yes.",
       "next": "Next time, ask first. Or say it straight: “I’m heading home tonight. Have fun.”",
       "close": "You can keep a rule without putting down the people who made it."
      }
     }
    },
    "adult": {
     "title": "Dinner instead",
     "place": "Office parking lot · after work",
     "text": "Priya and Jonah from work are heading out for dinner at a new place and want you along. “Come on, you never come,” Jonah says. You promised Mom you would stop by tonight to help her set up her new phone. Dinner sounds a lot more fun, and Mom would probably say it can wait.",
     "ask": "Your coworkers are waiting. What do you do?",
     "talk": "When do you feel most pulled to quietly let a promise slide? What way out has helped you before?",
     "choices": {
      "call": {
       "label": "Say, “Give me one minute,” and call Mom to ask if another night works",
       "impact": "You treat your promise as something to talk about, not something to quietly drop. Paul wrote that God provides a way out with every temptation. Sometimes it is just an honest phone call. Mom might happily move it, and if she can’t, you know where to be.",
       "next": "If Mom needs you tonight, tell your coworkers, “Not tonight, but invite me next time. I mean it.”",
       "close": "Asking first turns a quiet slip into an honest choice."
      },
      "go": {
       "label": "Go to dinner and text Mom that something came up at work",
       "impact": "You are tired, the invitation is kind, and Mom probably would understand. But “something came up” is not the real story, and she might sit by the door waiting. A small cover story can make your next promise sound thinner to her.",
       "next": "Call Mom from the restaurant: “I went to dinner instead. I should have asked. Can I come over tomorrow?”",
       "close": "A promise is easier to keep than trust is to win back."
      },
      "strict": {
       "label": "Say, “I can’t, my mom needs me for everything,” and drive over resentful",
       "impact": "You kept your word, and that matters. But complaining about Mom makes her the problem when she simply asked for help. Arriving resentful also takes the warmth out of the visit you chose to make.",
       "next": "Next time, ask Mom if the night can move. Or say it plainly: “I promised my mom tonight. Have a great time.”",
       "close": "You can keep a promise without putting down the person you made it to."
      }
     }
    }
   }
  },
  {
   "id": "temptation-peek",
   "title": "The bag on the top shelf",
   "place": "Hall closet · four days before your birthday",
   "verse": {
    "ref": "Galatians 5:22–23",
    "usfm": "GAL.5.22-23"
   },
   "text": "Mom sent you to the hall closet for a towel. On the top shelf sits a shopping bag with your name on a sticky note, and your birthday is in four days. The tissue paper is pulled back just a little. Nobody else is upstairs.",
   "ask": "One quick look would tell you. What do you do?",
   "alt": "In a hallway by a closet, you stand alone with a curious look, reaching up toward a high shelf.",
   "talk": "What is the hardest thing for you to wait for? How does waiting change the way a good thing feels?",
   "adult": "mom",
   "scene": {
    "bg": "plain",
    "me": [
     "curious",
     "reach"
    ],
    "them": [],
    "extra": "?"
   },
   "choices": [
    {
     "id": "look",
     "kind": "risky",
     "act": "hide",
     "label": "Pull the bag down, take one quick look, and put it back exactly the way it was",
     "impact": "Wanting to know is natural, and one look feels harmless. But on your birthday you will have to act surprised, and Mom might sense something is off. The fun she planned turns into a secret you are carrying.",
     "next": "Tell Mom tonight, “I peeked at the bag in the closet. I’m sorry.” She might laugh, and it is better than pretending on your birthday.",
     "close": "A surprise is a gift too. Peeking spends it early."
    },
    {
     "id": "hints",
     "kind": "mixed",
     "act": "joke",
     "label": "Leave it alone, but spend the evening teasing Mom for hints about the bag",
     "impact": "You did not peek, and that took self-control. But begging for hints keeps the bag at the center of your mind, and Mom might feel her surprise is being chipped away. The wanting stays loud for four more days.",
     "next": "Give the hints a rest. Pick something fun to fill the next four days, like planning a game for your party.",
     "close": "Not peeking is a good start. Letting it go is the rest."
    },
    {
     "id": "warn",
     "kind": "strong",
     "act": "honest",
     "to": "adult",
     "label": "Grab the towel, shut the door, and tell Mom, “Heads up, your secret bag is peeking out”",
     "impact": "Mom gets to move her surprise, and you stop fighting the temptation every time you need a towel. The Bible lists patience and self-control among the good things God’s Spirit grows in people. Sometimes self-control looks like closing a door.",
     "next": "Say it with a smile so she knows you did not look. Then let yourself enjoy the waiting.",
     "close": "Waiting well makes the surprise yours to enjoy."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mom sent you to the hall closet for a towel. On the top shelf is a bag with your name on a sticky note. Your birthday is in four days. The paper on top is pulled back a little. Nobody else is upstairs.",
     "ask": "One quick look would tell you. What do you do?",
     "talk": "What is the hardest thing for you to wait for? How does waiting make a good thing feel?",
     "choices": {
      "look": {
       "label": "Pull the bag down, take one quick look, and put it back the same way",
       "impact": "Wanting to know is normal. But on your birthday you will have to act surprised. Mom’s fun plan becomes a secret you carry.",
       "next": "Tell Mom tonight, “I peeked at the bag. I’m sorry.” She might laugh, and you won’t have to pretend.",
       "close": "A surprise is a gift too. Peeking spends it early."
      },
      "hints": {
       "label": "Leave it, but keep asking Mom for hints all evening",
       "impact": "You did not peek, and that took self-control. But asking for hints keeps the bag stuck in your mind. Mom might feel her surprise is being spoiled.",
       "next": "Stop asking for hints. Plan something fun for the next four days, like a game for your party.",
       "close": "Not peeking is a good start. Letting it go is the rest."
      },
      "warn": {
       "label": "Grab the towel, shut the door, and tell Mom, “Your secret bag is peeking out”",
       "impact": "Mom can move her surprise, and you can stop fighting the wanting. The Bible says God’s Spirit helps grow patience and self-control in us.",
       "next": "Say it with a smile so she knows you did not look. Then enjoy the waiting.",
       "close": "Waiting well makes the surprise more fun."
      }
     }
    },
    "early": {
     "title": "A bag with your name",
     "place": "Hall closet · before your birthday",
     "text": "You get a towel from the closet. You see a bag with your name on it! Your birthday is in two days. Nobody is looking.",
     "ask": "What do you do?",
     "talk": "What is hard for you to wait for? What helps you wait?",
     "choices": {
      "look": {
       "label": "Take a quick peek inside the bag",
       "impact": "You really want to know. But now the surprise is gone. You have to pretend on your birthday.",
       "next": "Tell Mom, “I peeked. I am sorry.”",
       "close": "A surprise is fun to wait for."
      },
      "hints": {
       "label": "Do not peek, but ask Mom for hints all day",
       "impact": "You did not peek. That is good. But you keep thinking about the bag. Waiting feels so long.",
       "next": "Stop asking. Go play a game instead.",
       "close": "Not peeking is good. Playing helps you wait."
      },
      "warn": {
       "label": "Shut the door and tell Mom, “I see a bag!”",
       "impact": "Mom can hide it better. Now it is easy to wait. God helps you wait.",
       "next": "Smile and say, “I did not look.”",
       "close": "Waiting makes the surprise fun."
      }
     }
    },
    "high": {
     "text": "Mom asked you to grab the vacuum from the hall closet. On the top shelf is a gift bag with your name in her handwriting, and your birthday is Saturday. The tissue paper is half pulled out, and you think you can see the corner of a box. Nobody else is home.",
     "ask": "One look would settle it. What do you do?",
     "talk": "What do you find hardest to wait for right now? How does waiting change the way a good thing lands?",
     "choices": {
      "look": {
       "label": "Pull the bag down, take one quick look, and put it back exactly as it was",
       "impact": "Curiosity is natural, and one look seems harmless. But on Saturday you will be performing surprise for someone who knows you well, and Mom might notice. The fun she planned becomes a small secret you carry through your own birthday.",
       "next": "Tell Mom tonight, “I saw the bag and I looked. Sorry.” She might laugh, and it beats faking a reaction.",
       "close": "A surprise is a gift too. Peeking spends it early."
      },
      "hints": {
       "label": "Leave it, but spend the week fishing for hints every time Mom walks by",
       "impact": "You did not look, and that took self-control. But fishing for hints keeps the bag at the center of your attention and slowly chips away at Mom’s surprise. The wanting stays loud all week.",
       "next": "Drop the hints. Put that energy into planning something for Saturday that you and your friends will enjoy.",
       "close": "Not peeking is a good start. Letting it go is the rest."
      },
      "warn": {
       "label": "Take the vacuum, shut the door, and tell Mom, “Your secret bag is showing”",
       "impact": "Mom gets to protect her surprise, and you stop wrestling with it every time you open that closet. Galatians names patience and self-control as fruit the Spirit grows. Sometimes self-control is just closing a door and saying so.",
       "next": "Tell her with a grin so she knows you did not look. Then let the anticipation be part of the gift.",
       "close": "Waiting well makes the surprise yours to enjoy."
      }
     }
    },
    "adult": {
     "place": "Mom’s hall closet · birthday weekend",
     "text": "You are staying at Mom’s for your birthday weekend, and she sent you to the hall closet for extra towels. On the top shelf is a gift bag with your name in her handwriting. The tissue is half pulled out, and you think you can see the corner of a box. She is busy in the kitchen.",
     "ask": "One look would settle it. What do you do?",
     "talk": "What do you find hardest to wait for? How has waiting changed the way a good thing felt to you?",
     "choices": {
      "look": {
       "label": "Lift the tissue, take one quick look, and set it back exactly as it was",
       "impact": "Curiosity does not end at adulthood, and one look seems harmless. But tomorrow you will be performing surprise for the person who knows your face best. The joy she planned becomes a small secret you carry through your own birthday.",
       "next": "Tell her tonight, “I saw the bag and I looked. Sorry.” She will probably laugh, and it beats faking a reaction.",
       "close": "A surprise is a gift too. Peeking spends it early."
      },
      "hints": {
       "label": "Leave it, but tease Mom for hints over dinner and dessert",
       "impact": "You did not look, and that took self-control. But fishing for hints keeps the bag at the center of the evening and chips away at the surprise she worked on. The wanting stays loud all weekend.",
       "next": "Drop the hints and ask her about something she cares about instead. Let the evening be about the two of you.",
       "close": "Not peeking is a good start. Letting it go is the rest."
      },
      "warn": {
       "label": "Take the towels, shut the door, and tell Mom, “Your secret bag is showing”",
       "impact": "Mom gets to protect her surprise, and you stop wrestling with it every time you pass that closet. Galatians names patience and self-control as fruit the Spirit grows, not traits you have to force. Sometimes it looks like closing a door.",
       "next": "Tell her with a smile so she knows you did not look. Then let the anticipation be part of the gift.",
       "close": "Waiting well makes the surprise yours to enjoy."
      }
     }
    }
   }
  },
  {
   "id": "temptation-markers",
   "title": "Your brother’s good markers",
   "place": "Kitchen table · Sunday evening",
   "verse": {
    "ref": "Matthew 7:12",
    "usfm": "MAT.7.12"
   },
   "text": "Your science poster is due tomorrow, and every one of your markers is dried out. Your older brother Tavita’s new art markers sit on the counter. He asked everyone not to touch them, and he is at practice. Your little cousin Mina points. “He won’t even know.”",
   "ask": "The markers are right there. What do you do?",
   "alt": "In a kitchen, your little cousin grins and points at the counter while you stop and think, one hand reaching out.",
   "talk": "How do you feel when someone uses your things without asking? What do you do when the easy way is not yours to take?",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "reach"
    ],
    "them": [
     [
      "k3",
      "cheeky",
      "point"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "borrow",
     "kind": "risky",
     "act": "grab",
     "label": "Use his markers carefully and put every cap back exactly where it was",
     "impact": "Your poster really does need color, and you plan to be careful. But Tavita asked, and he might notice a marker that is a little lighter or a cap on wrong. If he does, he may stop trusting anyone around his things.",
     "next": "Tell Tavita when he gets home, “I used your markers for my poster without asking. I’m sorry. I’ll replace any that ran low.”",
     "close": "Careful borrowing is still borrowing without asking."
    },
    {
     "id": "text",
     "kind": "strong",
     "act": "phone",
     "label": "Text Tavita, “Can I borrow three of your markers for my poster? I’ll be careful,” and wait for his answer",
     "impact": "You are treating his things the way you would want yours treated, which is what Jesus taught. Tavita might say yes, since you asked. If he says no, you can use a pencil and colored paper, and nobody’s trust gets bent.",
     "next": "While you wait, sketch the poster in pencil so you are ready either way. If he says yes, show him the finished poster.",
     "close": "Asking first keeps both the poster and the friendship in good shape."
    },
    {
     "id": "snap",
     "kind": "mixed",
     "act": "refuse",
     "label": "Push the markers away and snap at Mina, “Stop trying to get me in trouble”",
     "impact": "You respected Tavita’s things, and that took self-control. But Mina was only trying to help, and snapping might hurt her feelings. You also still have a poster with no color.",
     "next": "Tell Mina, “Sorry I snapped. Want to help me find something else to color with?” Then text Tavita to ask.",
     "close": "You can say no to the shortcut and still be kind to the person who offered it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your science poster is due tomorrow, and your markers are dried out. Your big brother Tavita’s new art markers are on the counter. He asked everyone not to touch them, and he is at practice. Your little cousin Mina says, “He won’t even know.”",
     "ask": "The markers are right there. What do you do?",
     "talk": "How do you feel when someone uses your things without asking? What can you do when the easy way is not yours?",
     "choices": {
      "borrow": {
       "label": "Use his markers carefully and put every cap back where it was",
       "impact": "Your poster needs color, and you plan to be careful. But Tavita asked you not to. If he notices, he might stop trusting anyone with his things.",
       "next": "Tell Tavita when he gets home, “I used your markers without asking. I’m sorry.”",
       "close": "Careful borrowing is still borrowing without asking."
      },
      "text": {
       "label": "Text Tavita, “Can I borrow three markers for my poster? I’ll be careful”",
       "impact": "You treat his things the way you want yours treated. Jesus taught that. Tavita might say yes because you asked. If he says no, you can find another way.",
       "next": "While you wait, draw the poster in pencil so you are ready either way.",
       "close": "Asking first keeps things good between you."
      },
      "snap": {
       "label": "Push the markers away and snap at Mina, “Stop trying to get me in trouble”",
       "impact": "You did not touch Tavita’s things, and that took self-control. But Mina was only trying to help, and snapping might hurt her. Your poster still has no color.",
       "next": "Tell Mina, “Sorry I snapped. Want to help me find something else?” Then text Tavita to ask.",
       "close": "You can say no and still be kind."
      }
     }
    },
    "early": {
     "title": "Big brother’s markers",
     "text": "Your picture needs blue. Your blue marker is dry. Big brother Tavita has new markers. He said, “Please don’t use them.” Cousin Mina says, “He won’t know.”",
     "ask": "What do you do?",
     "talk": "How do you feel when someone takes your things? What can you do instead?",
     "choices": {
      "borrow": {
       "label": "Use his blue marker and put it back",
       "impact": "You want a blue sky. But Tavita said no. He might feel sad when he finds out.",
       "next": "Tell Tavita, “I used your blue. I am sorry.”",
       "close": "Ask before you use someone’s things."
      },
      "text": {
       "label": "Call Tavita and ask, “Can I use blue?”",
       "impact": "You treat Tavita how you want to be treated. Jesus says to do that. He might say yes.",
       "next": "Color the rest now. Wait to hear what he says.",
       "close": "Asking first is kind."
      },
      "snap": {
       "label": "Push the markers away and yell at Mina",
       "impact": "You did not take the markers. That is good. But Mina feels sad. She was trying to help.",
       "next": "Say, “Sorry, Mina. Let’s find a crayon.”",
       "close": "You can say no in a kind way."
      }
     }
    },
    "high": {
     "title": "Not yours to borrow",
     "place": "Kitchen table · Sunday night",
     "text": "The poster for tomorrow’s youth group event is your job, and your markers are all dried out. Your older brother Tavita’s professional art markers are on the counter, the set he saved two months for. He asked everyone not to touch them, and he works until ten. Your cousin Mina shrugs. “He’d never know.”",
     "ask": "The poster is due tomorrow. What do you do?",
     "talk": "How do you react when someone uses your things without asking? What do you do when the easiest option belongs to someone else?",
     "choices": {
      "borrow": {
       "label": "Use his markers carefully and line every cap up exactly as he left it",
       "impact": "The deadline is real and you intend to be careful. But professional markers run dry fast, and Tavita will likely notice. Then the problem is not three markers. It is that his one clear request did not hold, even at home.",
       "next": "Tell him tonight, “I used your markers for the poster without asking. That wasn’t fair. I’ll pay to replace any that ran low.”",
       "close": "Careful borrowing is still borrowing without asking."
      },
      "text": {
       "label": "Text Tavita, “Could I use three of your markers for the youth poster? I’ll be careful”",
       "impact": "Jesus put it simply: treat others the way you would want to be treated. You would want to be asked, so you ask. Tavita might say yes because you did, and if he says no, a simpler poster costs you a lot less than his trust.",
       "next": "Sketch the layout in pencil while you wait so you can move either way. If he agrees, offer to replace whatever you use up.",
       "close": "Asking first keeps both the poster and the friendship in good shape."
      },
      "snap": {
       "label": "Shove the markers away and tell Mina, “Seriously, stop trying to get me in trouble”",
       "impact": "You respected Tavita’s things, and that counts. But Mina was trying to help in her own way, and snapping makes her the villain of your stress. The poster is also still blank.",
       "next": "Tell Mina, “Sorry, that was the deadline talking.” Then text Tavita and ask properly.",
       "close": "You can say no to the shortcut and still be kind to the person who offered it."
      }
     }
    },
    "adult": {
     "title": "Not yours to borrow",
     "place": "Kitchen table · Sunday night",
     "text": "Your daughter Mina’s class bake sale is tomorrow, and you promised to make the sign. Every marker in the house is dry. Your brother Tavita left his expensive paint pens here after a visit and asked you to keep them safe until he picks them up. Mina points at the case. “Uncle Tavita won’t mind.”",
     "ask": "The sign is due in the morning. What do you do?",
     "talk": "How do you react when someone uses your things without asking? What do you do when the easy option belongs to someone else?",
     "choices": {
      "borrow": {
       "label": "Use his paint pens carefully and put the case back exactly the way he left it",
       "impact": "The deadline is real, and you will be careful. But paint pens run low fast, and Tavita trusted you to keep them safe, not to use them. Mina is also watching to see how her parent handles something that is not theirs.",
       "next": "Call Tavita tomorrow: “I used your pens for Mina’s sign without asking. I’m sorry. Let me replace whatever ran low.”",
       "close": "Careful borrowing is still borrowing without asking."
      },
      "text": {
       "label": "Text Tavita, “Could we use a few of your pens for Mina’s bake sale sign?” and wait",
       "impact": "Jesus put it plainly: treat others the way you would want to be treated. You would want to be asked, so you ask. Tavita will probably say yes, and Mina gets to see what asking first looks like.",
       "next": "Sketch the sign in pencil with Mina while you wait, so you are ready either way.",
       "close": "Asking first keeps both the sign and the trust in good shape."
      },
      "snap": {
       "label": "Move the case out of reach and tell Mina sharply, “Those are not ours. Drop it”",
       "impact": "You respected your brother’s things, and that matters. But Mina was trying to help, and a sharp answer might make her feel she did something wrong. The sign is also still blank.",
       "next": "Kneel down and say, “Sorry I was sharp. Those are Uncle Tavita’s, so let’s ask him.” Then text him together.",
       "close": "You can say no to the shortcut and still be kind to the person who offered it."
      }
     }
    }
   }
  },
  {
   "id": "temptation-readinglog",
   "title": "Three hours short",
   "place": "Library desk · last day of summer",
   "verse": {
    "ref": "Proverbs 10:9",
    "usfm": "PRO.10.9"
   },
   "text": "The summer reading challenge ends today, and twenty hours earns a ticket to the water park day. Your log says seventeen. Ms. Haddad waves you over to the desk. “Ready to turn it in?” Your pen is still in your hand, and nobody ever checks.",
   "ask": "Ms. Haddad is holding out her hand. What do you do?",
   "alt": "At a library desk, a smiling woman reaches out to talk while you hold a paper with an uneasy look.",
   "talk": "When have you been close to a goal and tempted to round up? What did you feel afterward?",
   "adult": "leader",
   "scene": {
    "bg": "library",
    "me": [
     "uneasy",
     "hold",
     "paper"
    ],
    "them": [
     [
      "leader",
      "smile",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "real",
     "kind": "strong",
     "act": "honest",
     "label": "Hand it in with seventeen and say, “I didn’t quite make it, but I loved the mystery books”",
     "impact": "Your seventeen hours were real reading, and you get to be proud of every one. Proverbs says a person who walks with integrity walks safely, with nothing to hide. Ms. Haddad might even point you to the next challenge.",
     "next": "Ask Ms. Haddad, “What should I read next?” Then set a smaller goal for the fall, like one book a month.",
     "close": "An honest seventeen is worth more than a made-up twenty."
    },
    {
     "id": "add",
     "kind": "risky",
     "act": "write",
     "label": "Quickly add an hour to three different days before you hand it in",
     "impact": "You read a lot this summer, and three hours feels like a rounding error. But the ticket would rest on hours that never happened. At the water park, part of you might remember how you got there, and the fun gets a little quieter.",
     "next": "Before you leave, ask for the log back and say, “I added hours I didn’t read. The real number is seventeen.”",
     "close": "A prize you have to hide the story behind is hard to enjoy."
    },
    {
     "id": "skip",
     "kind": "mixed",
     "act": "ignore",
     "label": "Mumble, “Not yet,” and leave without turning in the log at all",
     "impact": "You did not change the numbers, and that matters. But now seventeen real hours go unseen, and Ms. Haddad never gets to cheer for them. Hiding from the temptation also meant hiding the good work you did.",
     "next": "Go back before closing and hand in the true log. Say, “Seventeen. Not twenty, but I’m proud of it.”",
     "close": "You don’t have to hide good work just because it fell short."
    }
   ],
   "levels": {
    "upper": {
     "text": "The summer reading challenge ends today. Kids who read twenty hours get a ticket to the water park day. Your log says seventeen. Ms. Haddad waves you over. “Ready to turn it in?” You still have your pen, and nobody ever checks.",
     "ask": "Ms. Haddad is waiting. What do you do?",
     "talk": "When have you been close to a goal and wanted to round up? How did it feel after?",
     "choices": {
      "real": {
       "label": "Hand it in with seventeen and say, “I didn’t make it, but I loved the books”",
       "impact": "Your seventeen hours were real, so you can be proud of them. Proverbs says honest people walk safely, with nothing to hide. Ms. Haddad might help you find what to read next.",
       "next": "Ask Ms. Haddad, “What should I read next?” Then set a smaller goal for the fall.",
       "close": "An honest seventeen beats a made-up twenty."
      },
      "add": {
       "label": "Quickly add an hour to three days before you hand it in",
       "impact": "You read a lot, and three hours feels tiny. But the ticket would be for reading you never did. At the water park, you might remember that, and it can take some fun away.",
       "next": "Ask for the log back and say, “I added hours I didn’t read. The real number is seventeen.”",
       "close": "A prize you have to hide is hard to enjoy."
      },
      "skip": {
       "label": "Mumble, “Not yet,” and leave without turning in your log",
       "impact": "You did not change the numbers, and that matters. But now your seventeen real hours go unseen. Ms. Haddad never gets to cheer for them.",
       "next": "Go back before closing and hand in the true log. Say, “Not twenty, but I’m proud of it.”",
       "close": "Good work counts even when it falls short."
      }
     }
    },
    "early": {
     "title": "Two stars short",
     "place": "Library · last day of summer",
     "text": "You get a star for each book you read. Ten stars wins a sticker. You have eight stars. Ms. Haddad smiles. “Can I see your chart?” You have a crayon.",
     "ask": "What do you do?",
     "talk": "What is something you worked hard on? How did it feel?",
     "choices": {
      "real": {
       "label": "Show your eight stars and name a favorite book",
       "impact": "Your eight stars are real. You can be proud of them. Telling the truth feels good.",
       "next": "Ask Ms. Haddad, “Can you help me pick a book?”",
       "close": "Eight true stars are great."
      },
      "add": {
       "label": "Draw two more stars fast before she looks",
       "impact": "You really want the sticker. But you did not read two books. The sticker will not feel good.",
       "next": "Tell Ms. Haddad, “I drew two stars. I only have eight.”",
       "close": "True stars feel the best."
      },
      "skip": {
       "label": "Say, “Not yet,” and hide your chart",
       "impact": "You did not draw fake stars. That is good. But no one sees your eight real stars.",
       "next": "Go back and show her your chart.",
       "close": "Your real work is worth showing."
      }
     }
    },
    "high": {
     "title": "Three hours short",
     "place": "Library desk · end of semester",
     "text": "Your service club requires forty volunteer hours by today, and you have spent the semester shelving books at the library. Your log says thirty-seven. Ms. Haddad, who supervises volunteers, signs whatever forms students bring her. She waves you over. “Need my signature?”",
     "ask": "The form is in your hand. What do you do?",
     "talk": "When have you been close to a goal and tempted to round up? What did you notice in yourself afterward?",
     "choices": {
      "real": {
       "label": "Hand her the form with thirty-seven and ask what your options are for the last three",
       "impact": "Thirty-seven real hours are something to stand behind. Proverbs says the person who walks in integrity walks securely, with no story to keep straight. Ms. Haddad may know a way to make up the hours, and either way you are not carrying anything.",
       "next": "Ask her directly, “Is there a shift I could pick up this week?” Then tell your club advisor where you stand.",
       "close": "An honest thirty-seven is worth more than a made-up forty."
      },
      "add": {
       "label": "Spread three extra hours across earlier dates before she signs",
       "impact": "You put in real work all semester, and three hours seems like rounding. But her signature would be vouching for time that never happened, and she trusted you with that. Small edits on official forms have a way of becoming a habit.",
       "next": "Before the form goes anywhere, ask for it back and say, “I padded the last three hours. The real number is thirty-seven.”",
       "close": "A requirement met on paper only is not really met."
      },
      "skip": {
       "label": "Say, “Not yet,” and leave without getting anything signed",
       "impact": "You did not change the numbers, and that matters. But now thirty-seven real hours sit unsigned, and you have dodged the conversation that could have solved this. Avoiding the temptation also meant avoiding the help.",
       "next": "Go back before the deadline, get the true hours signed, and ask your advisor about the last three.",
       "close": "You don’t have to hide good work just because it fell short."
      }
     }
    },
    "adult": {
     "title": "Three hours short",
     "place": "Library desk · end of the quarter",
     "text": "Your company gives the library a grant for every employee who logs twenty volunteer hours a quarter, and the library really needs it. Your log says seventeen. Ms. Haddad, the volunteer coordinator, signs whatever forms people bring. She waves you over. “Need my signature?” Three hours would help the library, too.",
     "ask": "The form is in your hand. What do you do?",
     "talk": "When have you been tempted to round up because the cause seemed good? What helped you decide?",
     "choices": {
      "real": {
       "label": "Hand her the form with seventeen and ask whether there is a shift you could still pick up",
       "impact": "Seventeen real hours are something to stand behind. Proverbs says the person who walks in integrity walks securely, with no story to keep straight. Ms. Haddad may have an event this week, and either way the grant rests on the truth.",
       "next": "Ask her directly, “Is there anything I could help with before Friday?” If not, plan the next quarter now.",
       "close": "An honest seventeen is worth more than a made-up twenty."
      },
      "add": {
       "label": "Add an hour to three earlier dates, since the money goes to a good cause",
       "impact": "Helping the library is a real good, which is what makes this so tempting. But her signature would vouch for time that never happened, and grants are built on trust. A good cause does not make the numbers true.",
       "next": "Before the form is submitted, ask for it back: “I rounded up three hours. The real number is seventeen.”",
       "close": "A good cause deserves honest numbers."
      },
      "skip": {
       "label": "Tell her, “Not yet,” and leave without turning anything in",
       "impact": "You did not change the numbers, and that matters. But now seventeen real hours go unrecorded, and you have dodged a conversation that might have fixed this. Avoiding the temptation also meant avoiding the help.",
       "next": "Go back before the deadline, submit the true hours, and ask Ms. Haddad what else is coming up.",
       "close": "You don’t have to hide good work just because it fell short."
      }
     }
    }
   }
  },
  {
   "id": "temptation-flashlight",
   "title": "Under the covers",
   "place": "Your bedroom · a school night",
   "verse": {
    "ref": "Psalm 127:2",
    "usfm": "PSA.127.2"
   },
   "text": "Lights-out was an hour ago, and your book just reached the part where the hidden door finally opens. Your flashlight is under the pillow. Downstairs, Dad’s footsteps have gone quiet. Your eyes sting, and tomorrow is the class field trip.",
   "ask": "The story is calling. What do you do?",
   "alt": "In a dark bedroom at night, you sit alone holding a book with a tired, uneasy look.",
   "talk": "What is hard for you to stop once you have started? What helps you stop when it is time?",
   "scene": {
    "bg": "room",
    "me": [
     "uneasy",
     "hold",
     "book"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "covers",
     "kind": "risky",
     "act": "hide",
     "label": "Pull the covers over your head and read with the flashlight until the book is done",
     "impact": "A great story is hard to put down, and finishing it would feel amazing. But it is a school night, and sneaking makes the rule feel like it does not count. Tomorrow you might drag through the field trip you were excited about.",
     "next": "Tell Dad in the morning, “I read way past lights-out.” Then ask if you can have a reading time before bed that fits the rules.",
     "close": "A story will wait for you. Sleep is harder to catch up on."
    },
    {
     "id": "onemore",
     "kind": "mixed",
     "act": "read",
     "label": "Read just one more chapter, then turn the flashlight off for real",
     "impact": "Setting a limit shows you are trying to stop, and that counts. But one more chapter often ends on another cliffhanger, and it is still past lights-out. The rule bends a little, and the stopping gets harder.",
     "next": "Next time, stop at the end of a chapter before lights-out, not after. Leave the flashlight in a drawer.",
     "close": "Stopping is easiest before you start the next chapter."
    },
    {
     "id": "rest",
     "kind": "strong",
     "act": "pray",
     "label": "Slip in a bookmark, set the book across the room, and pray, “Thanks for a good story. Help me sleep”",
     "impact": "Putting the book out of reach does what willpower alone can’t. A psalm says God gives rest to the people he loves, and sleep is a gift, not a waste of time. The hidden door will still be there at breakfast, and so will you, wide awake.",
     "next": "Tomorrow, tell Dad, “I couldn’t stop reading last night.” Ask if you can read the next chapter together after dinner.",
     "close": "Sleep is a gift, and a good story will wait."
    }
   ],
   "levels": {
    "upper": {
     "text": "Lights-out was an hour ago. Your book just got to the part where the hidden door opens. Your flashlight is under your pillow. Dad’s footsteps have gone quiet downstairs. Your eyes sting, and tomorrow is the class field trip.",
     "ask": "The story is calling. What do you do?",
     "talk": "What is hard for you to stop once you start? What helps you stop when it is time?",
     "choices": {
      "covers": {
       "label": "Pull the covers over your head and read with the flashlight until the end",
       "impact": "A great story is hard to put down. But sneaking makes the rule feel like it doesn’t count. Tomorrow you might be too tired to enjoy the field trip.",
       "next": "Tell Dad in the morning, “I read past lights-out.” Ask if you can have reading time before bed instead.",
       "close": "A story will wait. Sleep is hard to catch up on."
      },
      "onemore": {
       "label": "Read just one more chapter, then turn the light off for real",
       "impact": "Setting a limit shows you are trying, and that counts. But one more chapter often ends with another surprise. It is still past lights-out, too.",
       "next": "Next time, stop at the end of a chapter before lights-out. Keep the flashlight in a drawer.",
       "close": "Stopping is easiest before the next chapter."
      },
      "rest": {
       "label": "Add a bookmark, put the book across the room, and pray, “Help me sleep”",
       "impact": "Putting the book out of reach makes stopping easier. A psalm says God gives rest to the people he loves. The hidden door will still be there at breakfast.",
       "next": "Tell Dad tomorrow, “It was hard to stop reading.” Ask if you can read the next part together after dinner.",
       "close": "Sleep is a gift, and a good story will wait."
      }
     }
    },
    "early": {
     "title": "One more page",
     "place": "Your bedroom · bedtime",
     "text": "It is bedtime. The light is off. Your new book is so good. You have a flashlight under your pillow. Dad is downstairs.",
     "ask": "What do you do?",
     "talk": "What is hard for you to stop doing? What helps you stop?",
     "choices": {
      "covers": {
       "label": "Read under the covers with the flashlight",
       "impact": "The book is so fun. But you stay up too late. Tomorrow you feel tired and grumpy.",
       "next": "Tell Dad, “I read in bed.” Ask for a story time tomorrow.",
       "close": "The book will wait for you."
      },
      "onemore": {
       "label": "Read one more page, then stop",
       "impact": "You try to stop. That is good. But one page makes you want another page.",
       "next": "Next time, put the flashlight away before bed.",
       "close": "It is easier to stop before you start."
      },
      "rest": {
       "label": "Put the book away and pray, “Help me sleep”",
       "impact": "Your body gets the rest it needs. God gives you sleep. The book will be there in the morning.",
       "next": "Ask Dad to read the next part with you tomorrow.",
       "close": "Sleep is a gift from God."
      }
     }
    },
    "high": {
     "title": "One more chapter",
     "place": "Your bedroom · 1 a.m.",
     "text": "It is past one in the morning, and the novel you started after dinner has you completely hooked. Only eighty pages are left, and the big reveal is close. You told your parents you’d be asleep by eleven, and you open at the bakery at six. Your eyes are burning, but the next chapter is right there.",
     "ask": "The story is pulling hard. What do you do?",
     "talk": "What do you find hardest to stop once you have started? What actually helps you shut it down at night?",
     "choices": {
      "covers": {
       "label": "Read straight through to the end and deal with being tired in the morning",
       "impact": "A great book is a real pleasure, and finishing it would feel incredible. But you would be trading the end of a story for a shift spent running on four hours of sleep. The promise to your parents also quietly stops counting.",
       "next": "Tell your parents the truth tomorrow, and give yourself a cutoff time for reading that you set before you start.",
       "close": "A story will wait for you. Sleep is harder to catch up on."
      },
      "onemore": {
       "label": "Read one more chapter, then turn off the light no matter what",
       "impact": "Setting a limit means you are trying to stop, and that counts. But authors end chapters on cliffhangers for a reason, and you are already two hours past your word. One more has a way of turning into three.",
       "next": "Next time, set an alarm for your cutoff and stop at that chapter break, not the one after.",
       "close": "Stopping is easiest before you start the next chapter."
      },
      "rest": {
       "label": "Mark your page, put the book in another room, and pray for rest",
       "impact": "Distance does what willpower struggles to do at 1 a.m. A psalm says it is useless to stay up late and wear yourself out, because God gives sleep to those he loves. The reveal will still be there after your shift.",
       "next": "Tomorrow, tell your parents you stayed up later than you promised. Plan to finish the book on your break.",
       "close": "Sleep is a gift, and a good story will wait."
      }
     }
    },
    "adult": {
     "title": "One more chapter",
     "place": "Your bedroom · past midnight",
     "text": "It is past midnight, and the novel you picked up after the kids went to bed has you completely hooked. The final section is only forty pages long. You have an early meeting you need to be sharp for, and you told yourself you would stop at eleven. Your eyes are burning, but the reveal is right there.",
     "ask": "The story is pulling hard. What do you do?",
     "talk": "What do you find hardest to stop doing at the end of the day? What helps you give yourself permission to rest?",
     "choices": {
      "covers": {
       "label": "Read straight through to the end and let tomorrow handle itself",
       "impact": "After a long day, this hour might be the only time that feels like yours, and that matters. But you would be trading the end of a story for a meeting on four hours of sleep. The promise you made yourself also quietly stops counting.",
       "next": "Tomorrow, look at why this hour felt so needed. Plan a protected reading time earlier in the evening.",
       "close": "A story will wait for you. Sleep is harder to catch up on."
      },
      "onemore": {
       "label": "Read one more chapter, then turn off the light no matter what",
       "impact": "Setting a limit means you are trying, and that counts. But authors end chapters on cliffhangers for a reason, and you are already past your own cutoff. One more has a way of turning into three.",
       "next": "Next time, set an alarm for your cutoff and stop at that chapter break, not the one after.",
       "close": "Stopping is easiest before you start the next chapter."
      },
      "rest": {
       "label": "Mark your page, put the book in another room, and pray for rest",
       "impact": "Distance does what willpower struggles to do at midnight. A psalm says it is useless to stay up late and wear yourself out, because God gives sleep to those he loves. Rest is not wasted time, and the book will be there tomorrow.",
       "next": "Plan to finish the book over lunch or tomorrow evening, and enjoy it more for being rested.",
       "close": "Sleep is a gift, and a good story will wait."
      }
     }
    }
   }
  },
  {
   "id": "temptation-plums",
   "title": "Plums over the fence",
   "place": "Back alley · late summer afternoon",
   "verse": {
    "ref": "Matthew 6:13",
    "usfm": "MAT.6.13"
   },
   "text": "Mrs. Kowalski’s plum tree hangs over the fence into the alley, heavy with ripe fruit. She asked kids to leave them because she makes jam for the church sale. Bao reaches up. “They’re over the alley, so they’re free, right?” A plum is right by your hand.",
   "ask": "Bao is already reaching. What do you do?",
   "alt": "By a brick wall in an alley, your friend reaches up with a grin while you stand thinking.",
   "talk": "When have you heard a reason that made something off-limits sound okay? What helped you see it clearly?",
   "scene": {
    "bg": "brick",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k11",
      "cheeky",
      "reach"
     ]
    ]
   },
   "choices": [
    {
     "id": "knock",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “She asked us not to. Let’s knock and see if she’ll trade a few for help picking”",
     "impact": "Jesus taught his friends to pray for help with temptation, and sometimes help looks like a better idea. Mrs. Kowalski might say yes, especially if you offer to help. Then the plums are a gift instead of a secret.",
     "next": "Knock and say, “Your plums look amazing. Could we help you pick some for your jam?” If she says no, thank her and go.",
     "close": "Asking turns something off-limits into something you can enjoy."
    },
    {
     "id": "pick",
     "kind": "risky",
     "act": "giveIn",
     "label": "Pick a couple with Bao, since they’re hanging over the alley anyway",
     "impact": "Ripe plums on a hot day are hard to resist, and Bao’s reason sounds almost fair. But Mrs. Kowalski asked, and the fruit is for her church jam. If she sees, she might feel the kids on her street don’t listen.",
     "next": "Knock on her door and say, “We picked two of your plums. We’re sorry. Can we help you pick the rest?”",
     "close": "A good-sounding reason does not change who something belongs to."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “Not me,” and walk off down the alley, leaving Bao there",
     "impact": "You stayed out of it, and that took self-control. But walking off leaves Bao alone with the same choice. A friend who says “Let’s ask instead” might have helped him out of it too.",
     "next": "Go back and say, “Hey, let’s just ask her. She might say yes.” Bringing a friend along with you is better than leaving.",
     "close": "Saying no for yourself is good. Helping a friend find a way out is even better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mrs. Kowalski’s plum tree hangs over the fence into the alley. The plums are ripe. She asked kids to leave them, because she makes jam for the church sale. Bao reaches up. “They’re over the alley, so they’re free, right?”",
     "ask": "Bao is already reaching. What do you do?",
     "talk": "When has a reason made something off-limits sound okay? What helped you see it clearly?",
     "choices": {
      "knock": {
       "label": "Say, “She asked us not to. Let’s knock and ask if we can help her pick”",
       "impact": "Jesus taught his friends to pray for help when they are tempted. Sometimes help is a better idea. Mrs. Kowalski might say yes, and then the plums are a gift.",
       "next": "Knock and say, “Your plums look great. Can we help you pick some?” If she says no, thank her.",
       "close": "Asking can turn off-limits into a gift."
      },
      "pick": {
       "label": "Pick a couple with Bao, since they hang over the alley anyway",
       "impact": "Ripe plums are hard to resist, and Bao’s reason sounds almost fair. But Mrs. Kowalski asked you not to. She might feel the kids on her street don’t listen.",
       "next": "Knock and say, “We picked two of your plums. We’re sorry. Can we help you?”",
       "close": "A good reason does not change who it belongs to."
      },
      "leave": {
       "label": "Say, “Not me,” and walk away, leaving Bao there",
       "impact": "You stayed out of it, and that took self-control. But Bao is left alone with the same choice. You could have helped him out of it too.",
       "next": "Go back and say, “Let’s just ask her. She might say yes.”",
       "close": "Saying no is good. Helping a friend say no is even better."
      }
     }
    },
    "early": {
     "title": "Berries by the fence",
     "place": "Back alley · summer",
     "text": "Mrs. Kowalski grows big red berries by her fence. She said, “Please don’t pick them.” Bao reaches for one. “Let’s eat some!”",
     "ask": "What do you do?",
     "talk": "What is hard not to take? What can you do instead?",
     "choices": {
      "knock": {
       "label": "Say, “Let’s ask her first,” and knock on her door",
       "impact": "Mrs. Kowalski is glad you asked. Maybe she shares some. God helps you choose.",
       "next": "Say, “Can we have a berry, please?” If she says no, say, “Okay.”",
       "close": "Ask first. It is kind."
      },
      "pick": {
       "label": "Pick some berries with Bao",
       "impact": "The berries look so good. But they are not yours. Mrs. Kowalski feels sad.",
       "next": "Tell Mrs. Kowalski, “We took some. We are sorry.”",
       "close": "Ask before you take."
      },
      "leave": {
       "label": "Say, “Not me,” and walk away from Bao",
       "impact": "You did not take any. That is good. But Bao is all alone with the berries.",
       "next": "Go back. Say, “Bao, let’s ask her.”",
       "close": "Help your friend choose too."
      }
     }
    },
    "high": {
     "title": "Figs over the fence",
     "place": "Back alley · late summer evening",
     "text": "You and Bao are walking home from practice along the alley behind Mrs. Kowalski’s yard. Her fig tree hangs over the fence, loaded with ripe fruit, and she has asked people to leave it because she makes preserves for the church sale. Bao reaches up. “Anything over the alley is fair game.”",
     "ask": "Bao is already reaching. What do you do?",
     "talk": "When has a reasonable-sounding argument made something off-limits feel okay to you? What helped you see past it?",
     "choices": {
      "knock": {
       "label": "Say, “She asked people not to. Let’s knock and offer to help her pick instead”",
       "impact": "Jesus taught his followers to pray to be kept from temptation, and sometimes the way out is simply a better idea. Mrs. Kowalski might gladly share if you offer to help. Then the figs are a gift, and nobody has to explain anything.",
       "next": "Knock and say, “Your figs look incredible. Could we help you pick some for your preserves?” If she declines, thank her and head home.",
       "close": "Asking turns something off-limits into something you can enjoy."
      },
      "pick": {
       "label": "Grab a few with Bao, since they’re technically hanging over public space",
       "impact": "Ripe figs after practice are hard to pass up, and Bao’s argument has a technical ring to it. But she asked, and the fruit is for her church preserves. A loophole does not change whose tree it is.",
       "next": "Knock and own it: “We took a few of your figs. That wasn’t right. Can we help you pick the rest?”",
       "close": "A good-sounding reason does not change who something belongs to."
      },
      "leave": {
       "label": "Say, “I’m good,” and keep walking, leaving Bao to decide on his own",
       "impact": "You stayed out of it, and that took restraint. But walking off leaves Bao with the same pull and no one to offer an alternative. A friend who says “Let’s just ask” can pull two people out instead of one.",
       "next": "Turn around and say, “Hey, let’s knock and ask. She’s nice about it.” Bringing a friend along beats leaving him behind.",
       "close": "Saying no for yourself is good. Helping a friend find a way out is even better."
      }
     }
    },
    "adult": {
     "title": "Apples on our side",
     "place": "Shared driveway · early fall",
     "text": "Mrs. Kowalski’s apple tree leans over the driveway you share with her, and the branches on your side are loaded with ripe fruit. She mentioned she is saving them for the church harvest sale. Your friend Bao, over for the afternoon, reaches up. “If it’s over your property, it’s legally yours.”",
     "ask": "Bao is already reaching. What do you do?",
     "talk": "When have you used a technicality to make something feel okay? What helped you see past it?",
     "choices": {
      "knock": {
       "label": "Say, “She’s saving these. Let’s knock and offer to help her pick instead”",
       "impact": "Jesus taught his followers to pray to be kept from temptation, and sometimes the way out is a better idea. Mrs. Kowalski might gladly share if you offer to help, and good neighbors are worth more than a bag of apples.",
       "next": "Knock and say, “Your tree is loaded. Could we help you pick for the sale?” If she declines, thank her and leave them be.",
       "close": "Asking turns something off-limits into something you can enjoy."
      },
      "pick": {
       "label": "Pick a few with Bao, since they’re hanging over your side anyway",
       "impact": "Ripe apples within reach are hard to ignore, and Bao might even be right about the law. But she told you what they are for, and a technicality does not change that. Shared driveways go better when neighbors trust each other.",
       "next": "Take the apples over and say, “We picked a few from your tree and shouldn’t have. Can we help with the rest for the sale?”",
       "close": "A good-sounding reason does not change who something belongs to."
      },
      "leave": {
       "label": "Say, “Leave them,” and head inside, leaving Bao to decide",
       "impact": "You stayed out of it, and that took restraint. But heading inside leaves your guest with the same pull and no better idea. A host who says “Let’s just ask her” can turn the moment into something good for everyone.",
       "next": "Step back out and say, “Come on, let’s knock and ask. She’s lovely about it.”",
       "close": "Saying no for yourself is good. Helping a friend find a way out is even better."
      }
     }
    }
   }
  }
 ]
});
