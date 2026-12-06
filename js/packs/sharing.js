/* ChoiceLabs — Sharing and borrowing (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js sharing */
CRData.pack({
 "topic": "sharing",
 "scenarios": [
  {
   "id": "sharing-gelpens",
   "title": "My new gel pens",
   "place": "Art table · Thursday afternoon",
   "text": "You brought your new gel pens to class, happy to share if people asked. Now Mei has three of them, Yusuf is coloring with the silver one, and the gold one is out of ink. Nobody asked. Your ears get hot as you count what’s left.",
   "ask": "Your pens are all over the table. What do you do?",
   "alt": "In a classroom, two classmates at a table color happily with your pens while you stand with your arms crossed.",
   "talk": "What things are you glad to share, and what things do you want people to ask about first? How do you let them know?",
   "scene": {
    "bg": "classroom",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "k8",
      "happy",
      "hold",
      "pencil"
     ],
     [
      "k5",
      "smile",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "grab",
     "kind": "risky",
     "act": "grab",
     "label": "Scoop up every pen and say, “Fine, nobody gets to use them now”",
     "impact": "It’s fair to feel upset when your things get used up without asking. But grabbing them all back can feel harsh to Mei and Yusuf, who may not know they did anything wrong. The table turns tense, and you still haven’t said what you need.",
     "next": "Put a few back out and say, “Sorry I grabbed. I don’t mind sharing. I just want people to ask first.”",
     "close": "Saying what you need works better than taking everything back."
    },
    {
     "id": "rule",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “You can use them, but please ask first and put the caps back on”",
     "impact": "This keeps the sharing going and names the one thing that matters to you. Most people are glad to follow a clear, friendly rule. Mei and Yusuf now know how to borrow your pens without upsetting you.",
     "next": "If someone forgets, remind them in the same easy voice: “Ask first, remember?” You can also keep one favorite pen in your pocket.",
     "close": "A clear, kind rule makes sharing easier for everyone."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Say nothing and quietly put the pens away when class ends",
     "impact": "Staying calm keeps the table peaceful, and you do get your pens back. But Mei and Yusuf never learn that it bothered you, so tomorrow it could happen again. The upset feeling might grow a little each time.",
     "next": "Before class tomorrow, tell them, “I’m happy to share my pens. Just ask me first, okay?”",
     "close": "People can’t respect a rule they never heard."
    }
   ],
   "levels": {
    "upper": {
     "text": "You brought your new gel pens to class. You were happy to share if people asked. Now Mei has three of them, and Yusuf is using the silver one. The gold pen is out of ink. Nobody asked. Your ears feel hot.",
     "ask": "Your pens are all over the table. What do you do?",
     "talk": "What things do you like people to ask about before they use them? How can you tell them?",
     "choices": {
      "grab": {
       "label": "Grab all the pens and say, “Nobody can use them now”",
       "impact": "It makes sense to be upset. But grabbing them back can surprise Mei and Yusuf. Now the table feels tense, and they still don’t know what you want.",
       "next": "Put some pens back and say, “Sorry I grabbed. You can use them. Just ask me first, okay?”",
       "close": "Saying what you need works better than grabbing."
      },
      "rule": {
       "label": "Say, “You can use them, but please ask first and put the caps back”",
       "impact": "The sharing keeps going, and now everyone knows your rule. Most kids are glad to follow a clear, friendly rule like that.",
       "next": "If someone forgets, say it again in a friendly voice: “Ask first, remember?”",
       "close": "A kind, clear rule makes sharing easier."
      },
      "quiet": {
       "label": "Say nothing and put the pens away at the end of class",
       "impact": "You stay calm, and you get your pens back. But Mei and Yusuf don’t know it bothered you. Tomorrow it could happen again.",
       "next": "Tomorrow, before class, say, “You can use my pens. Just ask me first.”",
       "close": "People can’t follow a rule they never heard."
      }
     }
    },
    "early": {
     "text": "You bring new pens to school. Mei and Yusuf use them. They did not ask. Now the gold pen does not work. You feel mad.",
     "ask": "What do you do?",
     "talk": "Do you like it when people ask before they use your things?",
     "choices": {
      "grab": {
       "label": "Grab all the pens back",
       "impact": "You feel mad, and that is okay. But grabbing makes Mei and Yusuf sad. They still don’t know what you want.",
       "next": "Say, “Sorry I grabbed. Please ask me first.”",
       "close": "Use words, not grabs."
      },
      "rule": {
       "label": "Say, “You can use them. Please ask first.”",
       "impact": "Your friends still get to color. Now they know your rule. Everyone feels okay.",
       "next": "If they forget, say it again in a kind voice.",
       "close": "Kind rules help us share."
      },
      "quiet": {
       "label": "Say nothing and put them away later",
       "impact": "You stay calm. That is good. But they do not know you were mad. They may do it again.",
       "next": "Tomorrow say, “Please ask before you use my pens.”",
       "close": "Tell people what you want."
      }
     }
    }
   }
  },
  {
   "id": "sharing-juice",
   "title": "Juice on her book",
   "place": "School bus · Monday morning",
   "text": "Noor lent you her favorite mystery book last week. On Saturday your little brother spilled apple juice on it, and now the pages are wavy and sticky. Noor slides into the bus seat beside you. “Did you finish it?” she asks. Your stomach drops.",
   "ask": "The book is in your backpack. What do you say?",
   "alt": "On a school bus, your friend smiles and talks while you sit beside her holding a book.",
   "talk": "Have you ever had to tell someone that something of theirs got damaged? What made it hard, and what helped?",
   "scene": {
    "bg": "bus",
    "me": [
     "worried",
     "hold",
     "book"
    ],
    "them": [
     [
      "k6",
      "happy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "notyet",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Not yet, I’ll give it back soon,” and hope it dries out",
     "impact": "Wanting more time to figure it out is understandable. But the book won’t get better in your backpack, and the longer you wait, the more it can look like you were hiding it. Noor might be more hurt by the waiting than by the juice.",
     "next": "Tell her today: “I wasn’t honest on the bus. Juice got spilled on your book, and I’m really sorry.”",
     "close": "Bad news gets heavier the longer you carry it."
    },
    {
     "id": "brother",
     "kind": "mixed",
     "act": "share",
     "label": "Hand her the book and say, “My brother did it, not me”",
     "impact": "You told her right away, and that takes courage. But Noor lent the book to you, so keeping it safe was your job. Pointing at your brother can sound like you don’t think it’s yours to fix.",
     "next": "Add the part that matters: “It was my job to keep it safe. How can I make it right?”",
     "close": "When you borrow something, its care is on you."
    },
    {
     "id": "own",
     "kind": "strong",
     "act": "honest",
     "label": "Show her the book and say, “I’m really sorry. Juice got on it. Can I replace it?”",
     "impact": "Noor may be disappointed, and that’s okay to sit through. Hearing it straight from you, with a plan to fix it, shows her you take her things seriously. Most friends will lend to you again when you handle it like this.",
     "next": "Follow through this week. Ask a parent to help you find a new copy, or do extra chores to earn one.",
     "close": "Owning a mistake quickly keeps a friendship safe."
    }
   ],
   "levels": {
    "upper": {
     "text": "Noor lent you her favorite mystery book. On Saturday, your little brother spilled juice on it. Now the pages are wavy and sticky. Noor sits next to you on the bus. “Did you finish it?” she asks. Your stomach drops.",
     "ask": "The book is in your backpack. What do you say?",
     "talk": "Have you ever had to tell someone their thing got hurt or broken? What helped you say it?",
     "choices": {
      "notyet": {
       "label": "Say, “Not yet, I’ll give it back soon,” and hope it dries",
       "impact": "Wanting more time makes sense. But the book won’t get better in your backpack. The longer you wait, the more it looks like you were hiding it.",
       "next": "Tell her today: “I wasn’t honest on the bus. Juice got on your book. I’m really sorry.”",
       "close": "Bad news gets heavier the longer you carry it."
      },
      "brother": {
       "label": "Hand her the book and say, “My brother did it, not me”",
       "impact": "You told her right away, and that is brave. But Noor lent the book to you, so keeping it safe was your job.",
       "next": "Add, “It was my job to keep it safe. How can I make it right?”",
       "close": "When you borrow something, you take care of it."
      },
      "own": {
       "label": "Show her and say, “I’m really sorry. Juice got on it. Can I replace it?”",
       "impact": "Noor may feel let down at first. But she hears it from you, with a plan to fix it. That shows you care about her things.",
       "next": "Follow through this week. Ask a parent to help you get a new copy for Noor.",
       "close": "Owning a mistake fast keeps a friend close."
      }
     }
    },
    "early": {
     "text": "Noor let you borrow her book. Your little brother spilled juice on it. Now Noor sits by you on the bus. “Do you like my book?” she asks.",
     "ask": "What do you tell Noor?",
     "talk": "What do you do when something you borrowed gets hurt?",
     "choices": {
      "notyet": {
       "label": "Say, “I’m still reading it.”",
       "impact": "You feel scared, and that makes sense. But the book is still sticky. Noor will find out later and feel sad.",
       "next": "Tell her today. Say, “Juice got on your book. I’m sorry.”",
       "close": "Tell the truth, even when it is hard."
      },
      "brother": {
       "label": "Give her the book and say, “My brother did it!”",
       "impact": "You told her. That is good. But it was your job to keep her book safe.",
       "next": "Add, “I’m sorry. How can I fix it?”",
       "close": "Take care of things you borrow."
      },
      "own": {
       "label": "Show her and say, “I’m sorry. Juice got on it.”",
       "impact": "Noor may feel sad at first. But she knows you told the truth. You can fix it together.",
       "next": "Ask a grown-up to help you get Noor a new book.",
       "close": "Saying sorry fast is kind."
      }
     }
    }
   }
  },
  {
   "id": "sharing-coins",
   "title": "Half the coins are gone",
   "place": "Front steps · Sunday afternoon",
   "text": "Your neighbor Tomás drops off the castle game you lent him two weeks ago. “Thanks, it was awesome!” he says. You open the box right there on the steps. Half the gold coins are gone, and the rule book is torn down the middle. Your face gets hot.",
   "ask": "Tomás is still standing there. What do you do?",
   "alt": "Outside by a brick wall, your neighbor waves cheerfully while you stand holding some papers and looking stung.",
   "talk": "When something you lent comes back damaged, what do you want the other person to do? How could you tell them?",
   "scene": {
    "bg": "brick",
    "me": [
     "stung",
     "hold",
     "papers"
    ],
    "them": [
     [
      "k9",
      "happy",
      "wave"
     ]
    ]
   },
   "choices": [
    {
     "id": "check",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “Hey, a lot of the coins are missing. Could you check your room for them?”",
     "impact": "Tomás may not even know the pieces fell out. A calm question gives him a chance to fix it without feeling attacked. You also learn how he handles it when things go wrong, which helps you decide about lending next time.",
     "next": "If the coins don’t turn up, work it out together: “Could we make new ones out of cardboard?”",
     "close": "A calm question gives people room to make it right."
    },
    {
     "id": "never",
     "kind": "risky",
     "act": "yell",
     "label": "Say loudly, “You wrecked my game! I’m never lending you anything again”",
     "impact": "Being upset makes sense, because that game matters to you. But shouting can make Tomás defensive, and then he’s less likely to go looking for the coins. Things with a neighbor can get awkward fast.",
     "next": "Once you cool down, knock on his door: “Sorry I yelled. Some pieces are missing. Can you help me look?”",
     "close": "Anger tells you something matters. Calm words help you fix it."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Say, “No problem,” and close the box",
     "impact": "Keeping things friendly is kind. But you’re not really fine, and Tomás thinks the game came back okay. Next time he borrows something, he won’t know to take more care, and you may quietly stop trusting him.",
     "next": "Later, say it simply: “Hey, I noticed some coins were missing. Could you look for them?”",
     "close": "Being kind doesn’t mean hiding what’s wrong."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your neighbor Tomás brings back the castle game you lent him. “Thanks, it was awesome!” he says. You open the box on the steps. Half the gold coins are gone. The rule book is torn. Your face gets hot.",
     "ask": "Tomás is still standing there. What do you do?",
     "talk": "If something you lent came back broken, what would you want the other person to do?",
     "choices": {
      "check": {
       "label": "Say, “Hey, a lot of coins are missing. Could you look in your room?”",
       "impact": "Tomás may not know the pieces fell out. A calm question gives him a chance to fix it. He won’t feel attacked.",
       "next": "If the coins don’t turn up, fix it together: “Could we make new ones out of cardboard?”",
       "close": "A calm question helps people make it right."
      },
      "never": {
       "label": "Yell, “You wrecked my game! I’m never lending you anything again”",
       "impact": "Being upset makes sense. That game matters to you. But yelling can make Tomás upset too, and then he may not help you look.",
       "next": "When you feel calmer, say, “Sorry I yelled. Some pieces are missing. Can you help me look?”",
       "close": "Calm words help you fix things."
      },
      "fine": {
       "label": "Say, “No problem,” and close the box",
       "impact": "Being friendly is kind. But you are not really fine, and Tomás thinks the game is okay. Next time he may not be more careful.",
       "next": "Later, say it simply: “I noticed some coins were missing. Could you look for them?”",
       "close": "Being kind doesn’t mean hiding what’s wrong."
      }
     }
    },
    "early": {
     "text": "Tomás brings back the game you let him borrow. You open the box. Lots of pieces are gone. The rules page is ripped. Your face feels hot.",
     "ask": "Tomás is still here. What do you do?",
     "talk": "What can you say if a toy comes back broken?",
     "choices": {
      "check": {
       "label": "Ask, “Some pieces are gone. Can you look for them?”",
       "impact": "Tomás may not know they fell out. Now he can look. You stay friends.",
       "next": "If they are lost, make new pieces together.",
       "close": "Ask in a calm voice."
      },
      "never": {
       "label": "Yell, “You broke my game!”",
       "impact": "You are mad, and that is okay. But yelling makes Tomás mad too. Then he may not help.",
       "next": "Say, “Sorry I yelled. Can you help me look?”",
       "close": "Calm words help fix things."
      },
      "fine": {
       "label": "Say, “That’s okay,” and close the box",
       "impact": "You are being nice. But it is not okay, and Tomás does not know. He may lose pieces again.",
       "next": "Later say, “Some pieces are gone. Can you look?”",
       "close": "Nice and true can go together."
      }
     }
    }
   }
  },
  {
   "id": "sharing-swing",
   "title": "The tire swing",
   "place": "Park · Saturday morning",
   "text": "You and Ananya have been spinning on the tire swing for a long time. A little girl named Kiri stands by the pole, waiting and watching every turn. Ananya whispers, “Ignore her. We got here first.” You’re dizzy and laughing, and you really don’t want to stop.",
   "ask": "Kiri is still waiting. What do you do?",
   "alt": "In a park, your friend smirks and talks beside you while a little girl stands nearby looking hopeful, and you stop to think.",
   "talk": "How long is a fair turn on something everyone wants? How do you decide when it’s time to give it up?",
   "scene": {
    "bg": "field",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k10",
      "smirk",
      "half"
     ],
     [
      "k7",
      "hopeful",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "ignore",
     "kind": "risky",
     "act": "ignore",
     "to": 1,
     "label": "Keep spinning and act like you don’t see Kiri",
     "impact": "You did get there first, and it’s hard to stop when you’re having fun. But Kiri is watching every spin, and pretending not to see her can make her feel invisible. Other kids and parents usually notice how a swing gets shared, too.",
     "next": "Hop off after the next spin and say, “Your turn, Kiri. Want a push?”",
     "close": "Fun lasts longer when nobody is left waiting."
    },
    {
     "id": "grumble",
     "kind": "mixed",
     "act": "walk",
     "to": 1,
     "label": "Jump off, mutter, “Fine, take it,” and stomp away",
     "impact": "Giving up the swing was the fair thing to do. But a grumpy “fine” can make Kiri feel like she did something wrong just by waiting. She gets the swing, but not the friendly turn she was hoping for.",
     "next": "Turn back and add, “Have fun! Want me to give you a push?”",
     "close": "How you share matters as much as sharing."
    },
    {
     "id": "count",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Say, “Two more spins, then it’s Kiri’s turn,” and keep your word",
     "impact": "This is fair to everyone. You get to finish, and Kiri knows exactly when her turn is coming. Ananya might roll her eyes, but she’ll probably go along when she sees how happy Kiri is.",
     "next": "Count the spins out loud so Kiri can count with you, then help her climb on safely.",
     "close": "A clear turn is a kind turn."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Ananya have been on the tire swing for a long time. A little girl named Kiri stands by the pole, waiting. Ananya whispers, “Ignore her. We got here first.” You’re laughing and dizzy, and you don’t want to stop.",
     "ask": "Kiri is still waiting. What do you do?",
     "talk": "How long is a fair turn on the swings? How do you know when it’s time to get off?",
     "choices": {
      "ignore": {
       "label": "Keep spinning and act like you don’t see Kiri",
       "impact": "You did get there first, and stopping is hard. But Kiri is watching every spin. Pretending not to see her can make her feel left out.",
       "next": "Hop off after the next spin and say, “Your turn, Kiri. Want a push?”",
       "close": "Fun is better when nobody is left waiting."
      },
      "grumble": {
       "label": "Jump off, say, “Fine, take it,” and stomp away",
       "impact": "Giving her the swing was fair. But a grumpy “fine” can make Kiri feel like she did something wrong just by waiting.",
       "next": "Turn back and say, “Have fun! Want me to push you?”",
       "close": "How you share matters too."
      },
      "count": {
       "label": "Say, “Two more spins, then it’s Kiri’s turn,” and do it",
       "impact": "This is fair to everyone. You get to finish, and Kiri knows when her turn is coming. Ananya will probably go along.",
       "next": "Count the spins out loud with Kiri. Then help her climb on.",
       "close": "A clear turn is a kind turn."
      }
     }
    },
    "early": {
     "text": "You and Ananya are on the tire swing. You have been on a long time. A little girl named Kiri is waiting. Ananya says, “Don’t look at her.”",
     "ask": "Kiri is still waiting. What do you do?",
     "talk": "How do you take turns on the swings?",
     "choices": {
      "ignore": {
       "label": "Keep swinging and do not look at Kiri",
       "impact": "Swinging is fun, and it is hard to stop. But Kiri waits and waits. She feels left out.",
       "next": "Get off and say, “Your turn, Kiri!”",
       "close": "Turns are for everyone."
      },
      "grumble": {
       "label": "Get off, say, “Fine!” and stomp away",
       "impact": "You gave Kiri a turn. That is fair. But your mad voice makes her feel sad.",
       "next": "Turn back and say, “Have fun, Kiri!”",
       "close": "Share with a kind voice."
      },
      "count": {
       "label": "Say, “Two more spins, then it’s Kiri’s turn.”",
       "impact": "You get to finish. Kiri knows her turn is coming. Everyone feels it is fair.",
       "next": "Count the spins with Kiri. Then help her get on.",
       "close": "Taking turns is kind."
      }
     }
    }
   }
  },
  {
   "id": "sharing-jacket",
   "title": "A jacket nobody claimed",
   "place": "Front office hallway · after school",
   "text": "You’re digging through the lost-and-found bin for the green jacket you lost last week. It isn’t there. But there’s a puffy blue one, exactly your size, with no name inside. It has been in the bin for weeks. Your hand keeps going back to it.",
   "ask": "Nobody is around the bin right now. What do you do?",
   "alt": "In a school hallway by the lockers, you stand alone with one hand on your chin, thinking.",
   "talk": "Have you ever lost something you cared about? What would you want the person who found it to do?",
   "adult": "teacher",
   "scene": {
    "bg": "hall",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [],
    "extra": "?"
   },
   "choices": [
    {
     "id": "office",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Ask Mr. Banerjee at the front desk, “What happens to things nobody claims?”",
     "impact": "This is an honest way to find out what’s allowed. He might say the unclaimed things get donated, or he might help you look for your own jacket somewhere else. Either way, you’re not guessing about something that isn’t yours.",
     "next": "Ask him to watch for your jacket too: “It’s green with a zipper pocket. Can you let me know if it turns up?”",
     "close": "Asking first means you never have to wonder later."
    },
    {
     "id": "take",
     "kind": "risky",
     "act": "grab",
     "to": "solo",
     "label": "Stuff the blue jacket in your backpack, since nobody has claimed it",
     "impact": "Your jacket is gone and it’s getting cold, so it’s easy to see why this is tempting. But the blue jacket still belongs to someone, maybe a kid who’s been too busy or shy to look. If they come back for it, it won’t be there.",
     "next": "Put it back in the bin tomorrow, and ask the front office for help finding your own jacket.",
     "close": "Nobody claiming it doesn’t mean nobody owns it."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "to": "solo",
     "label": "Leave it in the bin and head home without asking anyone about yours",
     "impact": "Leaving the blue jacket is honest, and that matters. But you also walk away without help finding your own. The office may have a second bin or a list, and you won’t know unless you ask.",
     "next": "Stop at the front desk tomorrow: “I lost a green jacket last week. Can you help me look?”",
     "close": "Doing the right thing can include asking for help."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re looking through the lost-and-found bin for the green jacket you lost. It isn’t there. But a puffy blue jacket is, and it’s just your size. There’s no name in it. It has been in the bin for weeks.",
     "ask": "Nobody is around the bin. What do you do?",
     "talk": "Have you ever lost something you loved? What would you want the finder to do?",
     "choices": {
      "office": {
       "label": "Ask Mr. Banerjee at the front desk, “What happens to things nobody claims?”",
       "impact": "This is an honest way to find out. He might help you look for your own jacket, too. You don’t have to guess about something that isn’t yours.",
       "next": "Tell him, “Mine is green with a zipper pocket. Can you tell me if it turns up?”",
       "close": "Asking first means you never have to wonder."
      },
      "take": {
       "label": "Put the blue jacket in your backpack, since nobody claimed it",
       "impact": "You lost your jacket and it’s cold, so this is tempting. But the blue jacket still belongs to someone. If they come back for it, it will be gone.",
       "next": "Put it back in the bin tomorrow. Then ask the office to help you find yours.",
       "close": "Nobody claiming it doesn’t make it yours."
      },
      "leave": {
       "label": "Leave it in the bin and go home without asking about yours",
       "impact": "Leaving it is honest, and that matters. But nobody is helping you find your own jacket. The office might know where it is.",
       "next": "Tomorrow, ask at the front desk: “I lost a green jacket. Can you help me look?”",
       "close": "Doing right can include asking for help."
      }
     }
    },
    "early": {
     "text": "You lost your green coat. You look in the lost and found box. Your coat is not there. But a cool blue coat is. It is just your size.",
     "ask": "Nobody is looking. What do you do?",
     "talk": "What would you want someone to do if they found your coat?",
     "choices": {
      "office": {
       "label": "Ask Mr. Banerjee, “Can you help me find my coat?”",
       "impact": "Mr. Banerjee knows where lost things go. He can help you look. The blue coat stays for its owner.",
       "next": "Tell him, “My coat is green.” Then check back tomorrow.",
       "close": "Asking for help is smart."
      },
      "take": {
       "label": "Take the blue coat home",
       "impact": "You are cold, and the coat is nice. But it is not yours. Someone else may come back for it.",
       "next": "Bring it back tomorrow. Put it in the box.",
       "close": "Found things still have owners."
      },
      "leave": {
       "label": "Leave it and go home sad",
       "impact": "You left the blue coat. That is good. But nobody is helping you find your coat.",
       "next": "Tomorrow, ask a grown-up to help you look.",
       "close": "It’s okay to ask for help."
      }
     }
    }
   }
  },
  {
   "id": "sharing-paints",
   "title": "Rafi’s paint set",
   "place": "Grandma’s kitchen · rainy afternoon",
   "text": "You’re bored at Grandma’s house on a rainy afternoon. Your cousin Rafi’s new watercolor set sits on the shelf, the one he got for his birthday. Rafi is at soccer practice until five. “He’d probably say yes,” you think. The brushes look brand new.",
   "ask": "Rafi isn’t here to ask. What do you do?",
   "alt": "In a kitchen, Grandma smiles from behind the table while you stand nearby looking curious, with a hand on your chin.",
   "talk": "What is something at home you need to ask about before you use it? How does it feel when someone uses your things without asking?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "curious",
     "chin"
    ],
    "them": [
     [
      "grandma",
      "smile",
      "down"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "sneak",
     "kind": "risky",
     "act": "hide",
     "to": "solo",
     "label": "Use the paints carefully and put them back so he won’t know",
     "impact": "Wanting something to do on a gray day makes total sense, and you might be very careful. But Rafi would likely notice a damp brush or a used color, and finding out later can feel worse than being asked. He might start hiding his things from you.",
     "next": "If you already used them, tell Rafi when he gets back: “I used your paints without asking. I’m sorry. I cleaned the brushes.”",
     "close": "“He’d probably say yes” isn’t the same as yes."
    },
    {
     "id": "call",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Ask Grandma, “Can we call Rafi and ask if I can use his paints?”",
     "impact": "This gets you a real answer instead of a guess. Rafi might say yes, and then you can paint without worrying. If he says no, Grandma may help you find something else, like plain paper and her old colored pencils.",
     "next": "If he says yes, rinse the brushes and put everything back exactly the way you found it.",
     "close": "A quick question turns borrowing into a gift."
    },
    {
     "id": "mope",
     "kind": "mixed",
     "act": "silent",
     "to": "solo",
     "label": "Leave the paints alone and mope on the couch until Rafi gets home",
     "impact": "Leaving them alone respects Rafi’s things, and that’s a good call. But the whole afternoon slips by while you sit there feeling bored. There was a way to ask, and other things to try.",
     "next": "Ask Grandma for an idea, and ask Rafi tonight, “Could I try your paints next time I’m here?”",
     "close": "Respecting someone’s things and having fun can go together."
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s raining, and you’re bored at Grandma’s house. Your cousin Rafi’s new paint set is on the shelf. He got it for his birthday. Rafi is at soccer until five. “He’d probably say yes,” you think.",
     "ask": "Rafi isn’t here to ask. What do you do?",
     "talk": "What do you need to ask about before you use it? How do you feel when someone uses your things without asking?",
     "choices": {
      "sneak": {
       "label": "Use the paints carefully and put them back so he won’t know",
       "impact": "Being bored is no fun, and you might be careful. But Rafi could notice a wet brush or a used color. Finding out later can feel worse than being asked.",
       "next": "If you used them, tell Rafi: “I used your paints without asking. I’m sorry. I cleaned the brushes.”",
       "close": "“Probably yes” isn’t the same as yes."
      },
      "call": {
       "label": "Ask Grandma, “Can we call Rafi and ask if I can use his paints?”",
       "impact": "Now you get a real answer, not a guess. If Rafi says yes, you can paint without worrying. If he says no, Grandma can help you find something else.",
       "next": "If he says yes, clean the brushes and put everything back the way you found it.",
       "close": "A quick question turns borrowing into a gift."
      },
      "mope": {
       "label": "Leave the paints alone and mope on the couch",
       "impact": "Leaving them alone respects Rafi’s things. That’s good. But the whole afternoon goes by while you feel bored.",
       "next": "Ask Grandma for an idea. Then ask Rafi tonight, “Can I try your paints next time?”",
       "close": "You can respect his things and still have fun."
      }
     }
    },
    "early": {
     "text": "You are at Grandma’s house. It is raining. Your cousin Rafi has new paints. Rafi is not home. You want to paint.",
     "ask": "What do you do?",
     "talk": "What things do you ask about before you use them?",
     "choices": {
      "sneak": {
       "label": "Use the paints and do not tell",
       "impact": "You want to paint. That makes sense. But Rafi may see his paints were used. He will feel sad you did not ask.",
       "next": "Tell Rafi, “I used your paints. I’m sorry.”",
       "close": "Ask first, then use it."
      },
      "call": {
       "label": "Ask Grandma, “Can we call Rafi and ask?”",
       "impact": "Now you will know. If Rafi says yes, you can paint. If he says no, Grandma can help.",
       "next": "If he says yes, put the paints back when you are done.",
       "close": "Asking is a kind thing to do."
      },
      "mope": {
       "label": "Leave the paints and sit and pout",
       "impact": "You did not use his paints. That is good. But you stay bored all day long.",
       "next": "Ask Grandma, “Can you help me find something to do?”",
       "close": "There is always a way to ask."
      }
     }
    }
   }
  },
  {
   "id": "sharing-ball",
   "title": "Where’s my basketball?",
   "place": "Street outside · after dinner",
   "text": "Your friend Kwame borrowed your basketball two weeks ago. Every time you ask, he says, “Oh, I’ll bring it tomorrow!” Tonight you want to shoot hoops, and you can see Kwame riding his bike across the street. A flash of annoyance runs through you.",
   "ask": "Kwame waves at you. What do you do?",
   "alt": "Outdoors in the evening, your friend waves happily from across the street while you stand with your hands on your hips.",
   "talk": "Has someone ever kept something of yours too long? What words helped, or could have helped, to get it back?",
   "scene": {
    "bg": "dusk",
    "me": [
     "annoyed",
     "hip"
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
     "id": "thief",
     "kind": "risky",
     "act": "yell",
     "label": "Yell across the street, “Hey, ball thief! Give it back already!”",
     "impact": "Two weeks is a long time, and being fed up is fair. But calling him a thief in front of the whole street can embarrass him, and he might get defensive instead of getting the ball. A small problem can turn into a fight.",
     "next": "Walk over and say it plainly: “Sorry I yelled. I really want my ball tonight. Can we go get it now?”",
     "close": "Plain words get your things back faster than loud ones."
    },
    {
     "id": "norush",
     "kind": "mixed",
     "act": "kind",
     "label": "Wave back and call, “No rush on the ball!” even though there is",
     "impact": "Being friendly keeps things easy between you, and that has value. But “no rush” tells Kwame it’s fine to keep forgetting. You still don’t have your ball, and the annoyed feeling keeps building.",
     "next": "Be clear next time: “I need my ball back. Can you bring it over tonight?”",
     "close": "Kind and clear can go together."
    },
    {
     "id": "now",
     "kind": "strong",
     "act": "calm",
     "label": "Walk over and say, “Hey, can we go grab my ball now? I want to shoot tonight”",
     "impact": "This is friendly and specific, so it’s easy for Kwame to say yes. Getting it together right now means it no longer depends on him remembering. Most friends don’t mind at all when you ask this simply.",
     "next": "Next time you lend something, agree on a return day: “Can I have it back by Saturday?”",
     "close": "Asking clearly is part of lending well."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your friend Kwame borrowed your basketball two weeks ago. Every time you ask, he says, “I’ll bring it tomorrow!” Tonight you want to shoot hoops. You see Kwame riding his bike across the street. You feel annoyed.",
     "ask": "Kwame waves at you. What do you do?",
     "talk": "Has a friend ever kept something of yours too long? What could you say to get it back?",
     "choices": {
      "thief": {
       "label": "Yell, “Hey, ball thief! Give it back already!”",
       "impact": "Two weeks is a long time, so being fed up is fair. But calling him a thief can embarrass him. He might get upset instead of getting your ball.",
       "next": "Walk over and say, “Sorry I yelled. I really want my ball tonight. Can we go get it now?”",
       "close": "Plain words work better than loud ones."
      },
      "norush": {
       "label": "Wave and call, “No rush on the ball!” even though there is",
       "impact": "Being friendly is nice. But “no rush” tells Kwame it’s okay to keep forgetting. You still don’t have your ball.",
       "next": "Be clear next time: “I need my ball back. Can you bring it tonight?”",
       "close": "You can be kind and clear at the same time."
      },
      "now": {
       "label": "Walk over and say, “Can we go get my ball now? I want to play tonight”",
       "impact": "This is friendly and clear, so it’s easy for Kwame to say yes. Getting it right now means he doesn’t have to remember.",
       "next": "Next time you lend something, pick a day: “Can I have it back by Saturday?”",
       "close": "Asking clearly is part of lending well."
      }
     }
    },
    "early": {
     "text": "Kwame has your ball. He said he would give it back. But he keeps forgetting. Now you want to play. You see Kwame outside.",
     "ask": "Kwame waves at you. What do you do?",
     "talk": "What can you say when a friend keeps your toy too long?",
     "choices": {
      "thief": {
       "label": "Yell, “Give my ball back!”",
       "impact": "You waited a long time. That is hard. But yelling can make Kwame feel bad and get mad.",
       "next": "Say, “Sorry I yelled. Can we get my ball now?”",
       "close": "Use a calm voice."
      },
      "norush": {
       "label": "Wave and say, “Keep it, that’s okay.”",
       "impact": "You are being nice. But you really want your ball. Kwame will keep forgetting.",
       "next": "Say, “I want my ball back today, please.”",
       "close": "Say what you really want."
      },
      "now": {
       "label": "Ask, “Can we go get my ball now?”",
       "impact": "Kwame can say yes right away. You get your ball. You both can play.",
       "next": "Next time, say when you want it back.",
       "close": "A clear ask helps a lot."
      }
     }
    }
   }
  },
  {
   "id": "sharing-rccar",
   "title": "Can I take it home?",
   "place": "Cafeteria · Wednesday lunch",
   "text": "At lunch, Ifeoma leans across the table. “Can I borrow your new remote-control car for my sleepover? I’ll be super careful.” You got it for your birthday four days ago and have barely driven it yourself. Ifeoma is a good friend, but your shoulders tighten.",
   "ask": "Ifeoma is waiting for an answer. What do you say?",
   "alt": "In a cafeteria, a friend across the table holds her hands together and pleads while you sit looking uneasy.",
   "talk": "Is there something you own that you’d rather not lend? How could you say so and still be a good friend?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k1",
      "plead",
      "together"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "together",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “I’m not ready to lend it yet. Want to come over and drive it with me Saturday?”",
     "impact": "It’s okay to say no to lending something brand new that matters to you. Offering to drive it together shows Ifeoma the no is about the car, not about her. She might be a little disappointed, but she still gets to have fun with it.",
     "next": "Make the plan real. Ask a parent tonight if Ifeoma can come over, then tell her a time.",
     "close": "You can say no to lending and yes to the friend."
    },
    {
     "id": "broken",
     "kind": "risky",
     "act": "lie",
     "label": "Say, “Sorry, it’s already broken,” so you don’t have to say no",
     "impact": "Saying no to a friend feels awkward, so a quick excuse is tempting. But Ifeoma might see you driving it next week, and then the excuse becomes a bigger problem than a no ever would have been.",
     "next": "Tell her the truth soon: “Actually, it’s not broken. I just felt weird saying no. I’m not ready to lend it yet.”",
     "close": "An honest no is easier to fix than an excuse."
    },
    {
     "id": "sure",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Say, “Sure,” even though your stomach is in knots",
     "impact": "Wanting to be generous is a good thing. But lending something when you don’t want to can leave you worrying all weekend. You might even feel upset with Ifeoma when she has done nothing wrong.",
     "next": "It’s okay to change your answer before Friday: “I thought about it, and I’d rather we play with it together.”",
     "close": "Sharing works best when your yes is real."
    }
   ],
   "levels": {
    "upper": {
     "text": "At lunch, Ifeoma asks, “Can I borrow your new remote-control car for my sleepover? I’ll be really careful.” You just got it for your birthday. You’ve barely played with it. Ifeoma is a good friend, but your shoulders tighten.",
     "ask": "Ifeoma is waiting. What do you say?",
     "talk": "Is there something special you’d rather not lend? How could you say so kindly?",
     "choices": {
      "together": {
       "label": "Say, “I’m not ready to lend it yet. Want to come over and drive it with me?”",
       "impact": "It’s okay to say no to lending something new and special. Asking her over shows Ifeoma the no is about the car, not about her.",
       "next": "Ask a parent tonight if Ifeoma can come over. Then tell her the day.",
       "close": "You can say no to lending and yes to the friend."
      },
      "broken": {
       "label": "Say, “Sorry, it’s already broken,” so you don’t have to say no",
       "impact": "Saying no to a friend feels awkward, so an excuse is tempting. But if Ifeoma sees you playing with it later, she will know it wasn’t true.",
       "next": "Tell her the truth: “It’s not broken. I just felt weird saying no. I’m not ready to lend it.”",
       "close": "An honest no is easier than an excuse."
      },
      "sure": {
       "label": "Say, “Sure,” even though your stomach is in knots",
       "impact": "Wanting to share is a good thing. But you may worry all weekend. You might even feel mad at Ifeoma when she did nothing wrong.",
       "next": "You can change your answer: “I thought about it. Can we play with it together instead?”",
       "close": "Sharing works best when your yes is real."
      }
     }
    },
    "early": {
     "text": "Ifeoma asks, “Can I take your new toy car home?” You just got it for your birthday. You love it. You feel a little worried.",
     "ask": "What do you tell Ifeoma?",
     "talk": "Is there a toy you don’t want to lend? What can you say?",
     "choices": {
      "together": {
       "label": "Say, “Not yet. Come play with it at my house!”",
       "impact": "It is okay to say no to a new toy. Ifeoma still gets to play. You both have fun.",
       "next": "Ask a grown-up to pick a play day.",
       "close": "You can say no and still be kind."
      },
      "broken": {
       "label": "Say, “Sorry, it’s broken.”",
       "impact": "Saying no feels hard. But the car is not broken. Ifeoma may find out and feel sad.",
       "next": "Say, “It’s not broken. I just want to keep it.”",
       "close": "A true no is better than a fib."
      },
      "sure": {
       "label": "Say, “Okay,” but feel worried",
       "impact": "Sharing is nice. But you worry all weekend. You may feel mad at Ifeoma.",
       "next": "Say, “I changed my mind. Let’s play with it together.”",
       "close": "Share when you mean it."
      }
     }
    }
   }
  },
  {
   "id": "sharing-waitlist",
   "title": "Next on the list",
   "place": "School library · Wednesday morning",
   "text": "The library’s only copy of the book everyone loves is in your backpack, and you’re halfway through. “That one’s due today,” says Ms. Kowalski. “Oliver is next on the list.” Oliver is right behind you, grinning. You just reached the good part.",
   "ask": "Ms. Kowalski is waiting for the book. What do you do?",
   "alt": "In a library, the librarian smiles and talks with one hand out while a classmate waits hopefully, and you look sad holding a book.",
   "talk": "What is something you’ve had to wait your turn for? What made the waiting easier?",
   "adult": "teacher",
   "scene": {
    "bg": "library",
    "me": [
     "sad",
     "hold",
     "book"
    ],
    "them": [
     [
      "teacher",
      "smile",
      "half"
     ],
     [
      "k4",
      "hopeful",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "home",
     "kind": "risky",
     "act": "lie",
     "to": "adult",
     "label": "Say, “Oh no, I left it at home,” and keep it in your backpack",
     "impact": "You really want to finish, and that’s a nice problem to have. But Oliver has been waiting too, and every extra day you keep it comes out of his turn. A made-up excuse can also make Ms. Kowalski less sure of you next time.",
     "next": "Bring it back first thing tomorrow and say, “I actually had it with me yesterday. Sorry. Here it is.”",
     "close": "Your turn ends where someone else’s begins."
    },
    {
     "id": "handover",
     "kind": "strong",
     "act": "share",
     "to": 1,
     "label": "Hand it over and ask Ms. Kowalski to put your name back on the list",
     "impact": "Oliver gets his turn on time, and you’re lined up to finish the story soon. It stings to stop in the middle. But library books only work because people do exactly this, and you show you can be trusted with things everyone shares.",
     "next": "Ask Oliver, “No spoilers, okay?” and write down your page number so you can pick up right where you stopped.",
     "close": "Waiting your turn is how everyone gets one."
    },
    {
     "id": "plead",
     "kind": "mixed",
     "act": "ask",
     "to": 1,
     "label": "Turn to Oliver and ask, “Can I please keep it three more days?”",
     "impact": "Asking is better than hiding it, and Oliver might truly say yes. But asking right in front of the librarian can make it hard for him to say no, even if he’s been counting the days. A yes like that might not be a real yes.",
     "next": "Make it easy for him to say no: “It’s totally fine if you want it now. I can get back on the list.”",
     "close": "A fair ask leaves room for a no."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’re halfway through a book everyone wants, and it’s in your backpack. Ms. Kowalski, the librarian, says, “That one’s due today. Oliver is next.” Oliver is right behind you, smiling. You were just getting to the good part.",
     "ask": "Ms. Kowalski is waiting. What do you do?",
     "talk": "What is something you’ve had to wait your turn for? What helped you wait?",
     "choices": {
      "home": {
       "label": "Say, “Oh no, I left it at home,” and keep it in your backpack",
       "impact": "You really want to finish, and that makes sense. But Oliver has been waiting too. Every extra day you keep it takes away from his turn.",
       "next": "Bring it back tomorrow and say, “I had it with me yesterday. Sorry. Here it is.”",
       "close": "Your turn ends when someone else’s starts."
      },
      "handover": {
       "label": "Hand it over and ask to get back on the list",
       "impact": "Oliver gets his turn on time, and you’ll get the book again soon. Stopping in the middle stings. But it shows you can share fairly.",
       "next": "Ask Oliver, “No spoilers, okay?” Write down your page number so you know where you were.",
       "close": "Waiting your turn is how everyone gets one."
      },
      "plead": {
       "label": "Ask Oliver, “Can I please keep it three more days?”",
       "impact": "Asking is better than hiding it, and Oliver might say yes. But asking in front of the librarian makes it hard for him to say no.",
       "next": "Make it easy for him: “It’s okay if you want it now. I can wait.”",
       "close": "A fair ask leaves room for a no."
      }
     }
    },
    "early": {
     "text": "You have a library book. You love it. But today it goes back. Ms. Kowalski says, “Oliver gets it next.” The book is in your bag.",
     "ask": "What do you do?",
     "talk": "What is hard about waiting for your turn?",
     "choices": {
      "home": {
       "label": "Say, “I left it at home.”",
       "impact": "You want to keep reading. That makes sense. But Oliver has to wait longer. That is not fair to him.",
       "next": "Bring it back. Say, “I had it. I’m sorry.”",
       "close": "Turns are for everyone."
      },
      "handover": {
       "label": "Give the book back and wait for a turn",
       "impact": "Oliver gets his turn. You will get the book again soon. That is fair.",
       "next": "Ask Ms. Kowalski to save it for you next.",
       "close": "Waiting is part of taking turns."
      },
      "plead": {
       "label": "Beg Oliver, “Can I keep it more?”",
       "impact": "Asking is better than a fib. But Oliver may say yes when he wants to say no.",
       "next": "Say, “It’s okay if you want it now.”",
       "close": "Let friends say no too."
      }
     }
    }
   }
  },
  {
   "id": "sharing-spaceship",
   "title": "Can I fly it?",
   "place": "Living room · Sunday visit",
   "text": "Your little cousin Malik is visiting for the day. He spots the building-block spaceship you spent all week making and reaches for it with both hands. “Can I fly it?” he asks. Dad glances over at you. Your stomach tightens. Those wings snap off so easily.",
   "ask": "Malik’s hands are almost on it. What do you do?",
   "alt": "In a living room, a little boy happily reaches forward while Dad speaks gently nearby, and you stand tense.",
   "talk": "How do you share with someone much younger than you? Which of your things are too special to hand over, and what could you offer instead?",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "k11",
      "happy",
      "reach"
     ],
     [
      "dad",
      "caring",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "snatch",
     "kind": "risky",
     "act": "grab",
     "label": "Snatch it up and say, “No! You’ll break it!”",
     "impact": "Protecting something you worked hard on makes sense. But snatching it away can startle Malik and make him cry, and Dad may only see the yelling, not the reason. The visit could get tense for everybody.",
     "next": "Kneel down and say, “Sorry, I got scared it would break. Want to build your own spaceship with me?”",
     "close": "You can protect your things and still be gentle."
    },
    {
     "id": "handit",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Hand it over and hope for the best",
     "impact": "That’s generous, and Malik will be thrilled. But a little kid flying a fragile model will probably break it, and you might end up upset with him for something he couldn’t help.",
     "next": "Stay close and show him how: “Hold it here, with two hands. Let’s fly it slowly together.”",
     "close": "Sharing well means setting it up to go well."
    },
    {
     "id": "buildone",
     "kind": "strong",
     "act": "share",
     "label": "Say, “This one breaks easily. Let’s build you your very own ship!”",
     "impact": "Malik gets your attention and a ship of his own, which is often what little kids want most. Your hard work stays safe on a high shelf. Dad sees you found a way to share that works for both of you.",
     "next": "Pour out a pile of blocks and give Malik a job: “You make the wings, and I’ll make the engine.”",
     "close": "Sharing your time can be better than sharing the thing."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your little cousin Malik is visiting. He sees the block spaceship you spent all week building. “Can I fly it?” he asks, reaching for it. Dad looks over at you. Your stomach tightens. You know the wings snap off easily.",
     "ask": "Malik is reaching for it. What do you do?",
     "talk": "How do you share with someone younger than you? What could you offer instead of something special?",
     "choices": {
      "snatch": {
       "label": "Snatch it up and say, “No! You’ll break it!”",
       "impact": "You worked hard on it, so wanting to protect it makes sense. But snatching can scare Malik and make him cry. Dad may only see the yelling.",
       "next": "Kneel down and say, “Sorry, I got scared it would break. Want to build your own with me?”",
       "close": "You can protect your things and still be gentle."
      },
      "handit": {
       "label": "Hand it over and hope for the best",
       "impact": "That’s generous, and Malik will be so happy. But little kids drop things. If it breaks, you might get upset with him.",
       "next": "Stay close and help: “Hold it with two hands. Let’s fly it slowly together.”",
       "close": "Sharing well means helping it go well."
      },
      "buildone": {
       "label": "Say, “This one breaks easily. Let’s build you your very own ship!”",
       "impact": "Malik gets your time and his own ship. Little kids often love that most. Your spaceship stays safe on a high shelf.",
       "next": "Give Malik a job: “You make the wings, and I’ll make the engine.”",
       "close": "Sharing your time can be the best kind of sharing."
      }
     }
    },
    "early": {
     "text": "Your little cousin Malik comes to play. He sees the block ship you made. “Can I fly it?” he asks. Dad looks at you. You know it breaks easily.",
     "ask": "Malik reaches for it. What do you do?",
     "talk": "How do you share with little kids?",
     "choices": {
      "snatch": {
       "label": "Grab it and yell, “No!”",
       "impact": "You want to keep it safe. That makes sense. But yelling scares Malik. He may cry.",
       "next": "Say, “Sorry I yelled. Let’s build one for you.”",
       "close": "Be gentle with little kids."
      },
      "handit": {
       "label": "Give it to him and hope",
       "impact": "That is kind. Malik is happy. But it may break, and then you feel sad.",
       "next": "Stay close. Say, “Hold it with two hands.”",
       "close": "Help sharing go well."
      },
      "buildone": {
       "label": "Say, “Let’s make you your own ship!”",
       "impact": "Malik gets his own ship. You get to play together. Your ship stays safe.",
       "next": "Give Malik some blocks. Build side by side.",
       "close": "Playing together is sharing too."
      }
     }
    }
   }
  }
 ]
});
