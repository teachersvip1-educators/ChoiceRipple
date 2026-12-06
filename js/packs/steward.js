/* ChoiceLabs — Stewardship and responsibility (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js steward */
CRData.pack({
 "topic": "steward",
 "scenarios": [
  {
   "id": "steward-guitar",
   "title": "The borrowed guitar",
   "place": "Living room · Friday afternoon",
   "verse": {
    "ref": "Luke 16:12",
    "usfm": "LUK.16.12"
   },
   "text": "Ms. Adeyemi from church lent you her guitar for two weeks of practice. Your friend Benji grabs it off the couch. “Watch this,” he says, swinging it up over his head like a rock star. Your heart jumps. It is not your guitar.",
   "ask": "Benji is about to swing it. What do you do?",
   "alt": "In a living room, a grinning friend raises his arms high over his head while you look on, alarmed.",
   "talk": "What is something you have borrowed that you were nervous about? How do you look after things that belong to other people?",
   "scene": {
    "bg": "home",
    "me": [
     "alarmed",
     "reach"
    ],
    "them": [
     [
      "k9",
      "cheeky",
      "raise"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "swing",
     "kind": "risky",
     "act": "giveIn",
     "label": "Laugh and let him play rock star for a minute, then take it back",
     "impact": "It looks like harmless fun, and you don’t want to be the one who spoils it. But a guitar can crack from one bump against a lamp or the floor. Then Ms. Adeyemi loses something she trusted you with.",
     "next": "Say it now: “Hey, can you hand that back? It’s borrowed.” Then show Benji how to hold it sitting down.",
     "close": "Borrowed things get extra care, because someone trusted you."
    },
    {
     "id": "sit",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Careful, it’s Ms. Adeyemi’s. Sit down and I’ll show you a chord”",
     "impact": "Benji still gets to try the guitar, so nobody feels shut out. Saying whose it is explains why you care without making him feel like a troublemaker. The guitar stays safe, and the fun keeps going.",
     "next": "Show him one easy chord. When you’re done, put the guitar back in its case before you start something else.",
     "close": "Taking care of someone’s things is a way to care for them."
    },
    {
     "id": "lock",
     "kind": "mixed",
     "act": "grab",
     "label": "Grab it back, zip it in the case, and say, “Nobody touches it”",
     "impact": "The guitar is safe now, and that matters. But snatching it and snapping at Benji could make him feel like you think he’s careless. The afternoon might get awkward over something a few calm words could have fixed.",
     "next": "Try, “Sorry I grabbed it. I’m nervous because it’s borrowed. Want to try it sitting down?”",
     "close": "You can protect a thing without hurting a friend."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Adeyemi from church lent you her guitar for two weeks. Your friend Benji grabs it off the couch. “Watch this,” he says. He lifts it over his head like a rock star. Your heart jumps. It is not your guitar.",
     "ask": "Benji is about to swing it. What do you do?",
     "talk": "What have you borrowed from someone? How do you take care of things that are not yours?",
     "choices": {
      "swing": {
       "label": "Laugh and let him play rock star for a minute",
       "impact": "It looks like fun, and you don’t want to spoil it. But one bump could crack the guitar. Then Ms. Adeyemi loses something she trusted you with.",
       "next": "Say, “Can you hand it back? It’s borrowed.” Then show him how to hold it sitting down.",
       "close": "Borrowed things need extra care."
      },
      "sit": {
       "label": "Say, “Careful, it’s Ms. Adeyemi’s. Sit down and I’ll show you a chord”",
       "impact": "Benji still gets a turn, so he doesn’t feel left out. Saying whose it is tells him why you care. The guitar stays safe, and the fun goes on.",
       "next": "Show him one easy chord. Then put the guitar back in its case.",
       "close": "Caring for someone’s things is a way to care for them."
      },
      "lock": {
       "label": "Grab it back and say, “Nobody touches it”",
       "impact": "The guitar is safe, and that matters. But grabbing and snapping might hurt Benji’s feelings. A few calm words could have kept the fun going.",
       "next": "Try, “Sorry I grabbed it. I’m nervous because it’s borrowed. Want to try it sitting down?”",
       "close": "You can keep a thing safe and still be kind."
      }
     }
    },
    "early": {
     "text": "Ms. Adeyemi let you borrow her guitar. Your friend Benji picks it up. He holds it up high and laughs. It is not your guitar. Your heart jumps.",
     "ask": "Benji wants to swing it. What do you do?",
     "talk": "What did you borrow once? How did you take care of it?",
     "choices": {
      "swing": {
       "label": "Laugh and let him swing it",
       "impact": "It looks fun. But the guitar could bump and break. Then Ms. Adeyemi would be sad.",
       "next": "Say, “Please give it back. It is borrowed.”",
       "close": "Be extra careful with borrowed things."
      },
      "sit": {
       "label": "Say, “Sit down. I can show you how.”",
       "impact": "Benji still gets a turn. The guitar stays safe. You both have fun.",
       "next": "Show him one sound. Then put the guitar away.",
       "close": "Caring for things shows you care for people."
      },
      "lock": {
       "label": "Grab it back and say, “No touching.”",
       "impact": "The guitar is safe. That is good. But Benji feels hurt when you grab.",
       "next": "Say sorry. Then let him try it sitting down.",
       "close": "Keep things safe, and be kind too."
      }
     }
    },
    "high": {
     "text": "Ms. Adeyemi, who leads worship at youth group, lent you her good acoustic guitar so you can practice for the retreat. Benji comes over, grabs it off the couch, and swings it up over his head in a rock-star pose. Your stomach drops. This is not your guitar.",
     "ask": "Benji is mid-swing. What do you do?",
     "talk": "What has someone trusted you with lately? How did knowing it was theirs change the way you handled it?",
     "choices": {
      "swing": {
       "label": "Laugh it off and let him have his moment before you take it back",
       "impact": "It is a joke, and stopping him can feel uptight in front of a friend. But acoustic guitars crack easily, and one knock against the doorframe could do it. Ms. Adeyemi trusted you with something she cares about, and that trust is harder to repair than wood.",
       "next": "Step in now: “Hey, that’s borrowed. Hand it here and I’ll show you the song I’m learning.”",
       "close": "When you borrow something, you borrow trust along with it."
      },
      "sit": {
       "label": "Say, “Easy, that’s Ms. Adeyemi’s. Sit down and I’ll teach you the riff”",
       "impact": "You keep the guitar safe without turning Benji into the bad guy. Naming the owner explains the stakes in one sentence, and offering to teach him keeps him included. He gets to play, and you keep faith with the person who lent it.",
       "next": "Teach him the riff, then put the guitar back in its case before you move on. When you return it, thank Ms. Adeyemi for trusting you.",
       "close": "Treating borrowed things well honors the person who lent them."
      },
      "lock": {
       "label": "Snatch it back, case it, and tell him, “Nobody touches this”",
       "impact": "The guitar is protected, and your instinct to guard it is a good one. But snatching it and laying down a rule makes Benji feel accused for what was only a joke. The rest of the visit could feel stiff over something that needed one calm sentence.",
       "next": "Reset it: “Sorry I grabbed. It’s borrowed and I’m nervous about it. Want to try it sitting down?”",
       "close": "Guard the thing without guarding against your friend."
      }
     }
    },
    "adult": {
     "text": "Ms. Adeyemi from the worship team lent you her old guitar so you can lead songs at your small group. After dinner, your friend Benji picks it up off the stand and swings it overhead in a rock-star pose while everyone laughs. Your chest tightens. That guitar is older than both of you, and it is not yours.",
     "ask": "Benji is mid-swing. What do you do?",
     "talk": "What have others entrusted to you, at home, at work or at church? How does that change the way you care for it?",
     "choices": {
      "swing": {
       "label": "Laugh along and let him finish the bit before you take it back",
       "impact": "It is all in fun, and stopping a friend in front of the group can feel stuffy. But an old guitar can crack from one knock, and it could not be replaced. Ms. Adeyemi lent it because she trusted you, and that is worth more than an easy laugh.",
       "next": "Step in lightly: “Careful, that’s Ms. Adeyemi’s. Hand it over and I’ll play the next one.”",
       "close": "When someone lends you something, they lend you their trust."
      },
      "sit": {
       "label": "Say, “Easy, that one’s borrowed. Sit down and I’ll show you a chord”",
       "impact": "A light word protects the guitar without embarrassing Benji. Explaining that it is borrowed tells everyone why you care, and the offer to teach him keeps the laughter going. You keep faith with the person who lent it.",
       "next": "Show him the chord, then put the guitar back on its stand. When you return it, thank Ms. Adeyemi and tell her how the night went.",
       "close": "Treating borrowed things well honors the one who lent them."
      },
      "lock": {
       "label": "Take it out of his hands and say, “Nobody touches this one”",
       "impact": "Protecting the guitar is right, and your quick reaction makes sense. But taking it from Benji in front of the group can feel like a public scolding. The evening could cool over something a calm sentence would have handled.",
       "next": "Later, tell Benji, “Sorry I grabbed it. I’m protective because it’s borrowed. Want to try it sitting down?”",
       "close": "You can guard a thing without guarding against a friend."
      }
     }
    }
   }
  },
  {
   "id": "steward-bark",
   "title": "Names in the bark",
   "place": "Park path · after school",
   "verse": {
    "ref": "Genesis 2:15",
    "usfm": "GEN.2.15"
   },
   "text": "At the park, Kofi is scratching his initials into a young maple with a sharp stone. Soraya has already done hers, and the pale wood shows through. “Your turn,” Kofi says, holding out the stone. Your hand stops halfway. The little tree has only a few branches.",
   "ask": "Kofi is holding out the stone. What do you do?",
   "alt": "In a park, one friend holds something out with a cheeky grin while another laughs and points, and you hesitate.",
   "talk": "What is one part of God’s creation near your home that you could help care for? What makes that hard to do?",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "chin"
    ],
    "them": [
     [
      "k2",
      "cheeky",
      "offer"
     ],
     [
      "k6",
      "laugh",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "chalk",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Bark is like the tree’s skin. Let’s write our names in chalk on the path instead”",
     "impact": "You give a real reason without lecturing, and you offer something just as fun. Kofi and Soraya might shrug, but chalk names still say “we were here” without hurting the tree. You looked after something small that God made.",
     "next": "Find some chalk, or trace your names in the dirt with a stick. Next time you pass the tree, check how it is healing.",
     "close": "Caring for creation can be as simple as a better idea."
    },
    {
     "id": "carve",
     "kind": "risky",
     "act": "share",
     "label": "Take the stone and carve your initials quickly, so all three of you match",
     "impact": "Wanting to be part of the group makes sense, and it is only a few letters. But scraping off bark opens a gap that lets in bugs and disease, and a young tree has little strength to spare. Your name would stay there while the tree struggles.",
     "next": "If you already started, stop there. Tell your friends, “Let’s leave the rest of the bark alone,” and find something else to do.",
     "close": "A tree can’t ask you to stop, so you get to choose for it."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Shake your head, say nothing, and walk off down the path",
     "impact": "You kept your own hands off the tree, and that counts. But your friends keep carving, and they never hear why it matters. Leaving without a word might also leave them wondering if you’re mad at them.",
     "next": "Go back and say, “I don’t want to carve it. It hurts the tree. Want to race to the swings?”",
     "close": "Saying why helps other people care too."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the park, Kofi scratches his initials into a young tree with a sharp stone. Soraya already carved hers. “Your turn,” Kofi says, holding out the stone. Your hand stops. The little tree has only a few branches.",
     "ask": "Kofi holds out the stone. What do you do?",
     "talk": "What part of God’s world near your home could you help take care of?",
     "choices": {
      "chalk": {
       "label": "Say, “Bark is like the tree’s skin. Let’s use chalk on the path instead”",
       "impact": "You give a reason without being bossy. You also offer something fun to do. Your names still get written, and the tree is not hurt.",
       "next": "Find some chalk, or draw your names in the dirt with a stick.",
       "close": "Caring for creation can start with a new idea."
      },
      "carve": {
       "label": "Take the stone and carve your initials fast so you all match",
       "impact": "You want to be part of the group, and that makes sense. But scraping the bark hurts a young tree. Bugs and sickness can get in where the bark is gone.",
       "next": "Stop and say, “Let’s leave the rest of the bark alone.”",
       "close": "A tree can’t say stop, so you can choose for it."
      },
      "leave": {
       "label": "Shake your head and walk away without a word",
       "impact": "You kept your hands off the tree, and that is good. But your friends keep carving. They might also think you are mad at them.",
       "next": "Go back and say, “It hurts the tree. Want to race to the swings?”",
       "close": "Saying why helps others care too."
      }
     }
    },
    "early": {
     "text": "Kofi scratches his name on a little tree. He uses a sharp rock. Soraya did it too. Kofi says, “Your turn.”",
     "ask": "Kofi holds out the rock. What do you do?",
     "talk": "What can you do to take care of God’s world?",
     "choices": {
      "chalk": {
       "label": "Say, “That hurts the tree. Let’s use chalk.”",
       "impact": "You tell them why. Then you give them a fun idea. The tree stays safe.",
       "next": "Draw your names with chalk on the path.",
       "close": "God made trees. We can take care of them."
      },
      "carve": {
       "label": "Take the rock and scratch your name",
       "impact": "You want to be like your friends. But the scratch hurts the tree. It can get sick.",
       "next": "Stop. Say, “Let’s leave the tree alone.”",
       "close": "Trees can’t say stop. You can help them."
      },
      "leave": {
       "label": "Shake your head and walk away",
       "impact": "You did not hurt the tree. That is good. But your friends do not know why.",
       "next": "Go back. Say, “It hurts the tree. Let’s play.”",
       "close": "Tell your friends why it matters."
      }
     }
    },
    "high": {
     "place": "Lake trail · Saturday",
     "text": "You’re hiking the lake trail with Kofi and Soraya. At the overlook, Kofi starts scratching his initials into a young birch with a sharp stone. Soraya has already done hers, and the pale wood shows through. “Your turn,” Kofi says, holding out the stone. The tree is barely taller than you are.",
     "ask": "Kofi is holding out the stone. What do you do?",
     "talk": "Where do you see caring for creation as part of following Jesus? Where do you find it easy to ignore?",
     "choices": {
      "chalk": {
       "label": "Say, “Bark is how that tree stays alive. Let’s take a photo of the three of us instead”",
       "impact": "You give a real reason in one sentence and offer something that marks the moment just as well. Your friends might tease you for hugging trees, but most people respect a reason given without a sermon. A young birch gets to keep growing.",
       "next": "Take the photo, and leave the tree alone so the scratches can heal. Next time you pass it, look for the scar closing.",
       "close": "Caring for what God made is part of loving him."
      },
      "carve": {
       "label": "Take the stone and add your initials so the three of you match",
       "impact": "It feels like friendship, a mark that says you were here together. But stripping bark from a young birch opens it to insects and disease, and it has little strength to spare. The memory would last, but the tree might not.",
       "next": "If you have started, stop and say, “Let’s not finish. It’s actually bad for the tree.” Then suggest the photo instead.",
       "close": "A tree can’t object, so someone has to choose for it."
      },
      "leave": {
       "label": "Shake your head, say nothing, and keep walking up the trail",
       "impact": "You kept your own hands off the tree, and that took some nerve. But silence leaves your friends without a reason, so the carving goes on. They might also read your walking away as judging them, which makes it harder to talk later.",
       "next": "Catch up and say, “I didn’t want to carve it because it hurts the tree. Not trying to be weird about it.”",
       "close": "A reason shared kindly can change what others do."
      }
     }
    },
    "adult": {
     "place": "Neighborhood park · Saturday morning",
     "text": "Your neighborhood group planted six young maples in the park last spring. Today your kids, Kofi and Soraya, are scratching their initials into one with a sharp stone. Soraya’s are already done, pale against the bark. “Your turn,” Kofi grins, holding the stone out to you. You hesitate.",
     "ask": "Kofi is holding out the stone. What do you do?",
     "talk": "How do you show the people in your care that creation belongs to God? Where do you find it easy to ignore?",
     "choices": {
      "chalk": {
       "label": "Say, “Bark is how it stays alive. Let’s put our names in chalk on the path instead”",
       "impact": "You stop the harm without shaming your kids, and you give them a reason they can remember. Chalk still lets them mark the day. They also see that caring for creation is something your family does, not just something you talk about.",
       "next": "Show them the cut bark up close, and plan to visit the tree together over the summer to watch it heal.",
       "close": "Children learn to care for creation by watching you do it."
      },
      "carve": {
       "label": "Laugh, take the stone, and add your own initials to the bark",
       "impact": "It feels like a sweet family moment, and saying no can seem fussy. But cut bark lets in insects and disease, and a young tree has little to spare. Your kids might also learn that shared things are fine to mark up if it is fun.",
       "next": "Stop and say, “Actually, this isn’t good for the tree. Let’s leave the rest.” Then try chalk on the path.",
       "close": "What we teach outdoors, children carry everywhere."
      },
      "leave": {
       "label": "Shake your head, say nothing, and walk on toward the swings",
       "impact": "You did not carve, and your kids may follow you. But they never hear why, so the next tree could get the same treatment. Walking off without a word also misses a chance to show them something you care about.",
       "next": "Turn back and say, “Let’s not carve. It hurts the tree. Want to use chalk instead?”",
       "close": "Children need the reason, not just the example."
      }
     }
    }
   }
  },
  {
   "id": "steward-mural",
   "title": "A wall for the little kids",
   "place": "Church hallway · Wednesday night",
   "verse": {
    "ref": "Matthew 25:21",
    "usfm": "MAT.25.21"
   },
   "text": "Ms. Lindqvist is planning a mural for the children’s wing at church. She has seen the animals you doodle on your bulletin. “Would you design one panel?” she asks. Priya, who takes art lessons, is already sketching hers. Your face gets warm.",
   "ask": "Ms. Lindqvist is waiting for an answer. What do you do?",
   "alt": "In a church hallway, a youth leader hopefully holds out a paper while a girl happily holds up her sketch.",
   "talk": "What is something you are good at that you keep to yourself? Where could God use it?",
   "adult": "leader",
   "scene": {
    "bg": "church",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "leader",
      "hopeful",
      "offer",
      "paper"
     ],
     [
      "k10",
      "happy",
      "hold",
      "paper"
     ]
    ]
   },
   "choices": [
    {
     "id": "notme",
     "kind": "risky",
     "act": "refuse",
     "to": 0,
     "label": "Say, “I’m not really an artist. Priya should do it”",
     "impact": "Next to someone with lessons, your doodles can feel small, so stepping back is tempting. But your ability doesn’t disappear because someone else has one too. The little kids miss your animals, and your gift stays hidden on a bulletin.",
     "next": "Go back and say, “I talked myself out of it. Is there still a panel I could try?”",
     "close": "A gift kept hidden helps no one, including you."
    },
    {
     "id": "color",
     "kind": "mixed",
     "act": "help",
     "to": 1,
     "label": "Offer to color in Priya’s panel instead of drawing your own",
     "impact": "Helping Priya is generous, and the mural still gets your time. But your own way of drawing never makes it onto the wall. You might also walk away feeling a little smaller than you need to.",
     "next": "Ask Ms. Lindqvist, “Could I try one small panel and still help Priya color hers?”",
     "close": "Helping others shine is good. So is letting your own gift show."
    },
    {
     "id": "try",
     "kind": "strong",
     "act": "ask",
     "to": 0,
     "label": "Say, “I’m nervous, but I’ll try. What animals do the kids like?”",
     "impact": "Admitting the nerves takes off some pressure, and asking a question turns fear into a plan. Your panel doesn’t have to look like Priya’s. It only has to be your best, given to kids who might love it.",
     "next": "Sketch three small ideas this week and bring them to Ms. Lindqvist. Ask Priya for one tip, too.",
     "close": "God gave you your gifts to use, not to compare."
    }
   ],
   "levels": {
    "upper": {
     "text": "Ms. Lindqvist is planning a mural for the kids’ hallway at church. She has seen the animals you draw on your bulletin. “Would you design one part?” she asks. Priya takes art lessons, and she is already sketching. Your face gets warm.",
     "ask": "Ms. Lindqvist is waiting. What do you do?",
     "talk": "What are you good at that you keep to yourself? How could God use it to help others?",
     "choices": {
      "notme": {
       "label": "Say, “I’m not really an artist. Priya should do it”",
       "impact": "Next to Priya, your drawings can feel small. But your gift is still real. The little kids miss out on your animals, and your gift stays hidden.",
       "next": "Go back and say, “I changed my mind. Is there still a part I could try?”",
       "close": "A hidden gift doesn’t help anyone."
      },
      "color": {
       "label": "Offer to just color in Priya’s part",
       "impact": "Helping Priya is kind, and your time still counts. But your own drawing never gets on the wall. You might feel smaller than you need to.",
       "next": "Ask, “Could I try one small part and still help Priya?”",
       "close": "Helping others is good. Sharing your own gift is good too."
      },
      "try": {
       "label": "Say, “I’m nervous, but I’ll try. What animals do the kids like?”",
       "impact": "Saying you are nervous makes it easier. Asking a question helps you make a plan. Your part does not need to look like Priya’s. It just needs your best.",
       "next": "Draw three small ideas this week. Show them to Ms. Lindqvist.",
       "close": "God gave you gifts to use, not to compare."
      }
     }
    },
    "early": {
     "text": "Ms. Lindqvist wants to paint a big wall at church. She likes your animal drawings. She asks you to draw one. Priya draws well too. You feel shy.",
     "ask": "Ms. Lindqvist asks you. What do you do?",
     "talk": "What are you good at? How can you share it?",
     "choices": {
      "notme": {
       "label": "Say, “Priya draws better. Ask her.”",
       "impact": "Priya draws well. But you do too. Now the kids won’t see your animals.",
       "next": "Go back and say, “Can I try one?”",
       "close": "Your gifts are good to share."
      },
      "color": {
       "label": "Say you will just color Priya’s picture",
       "impact": "Helping Priya is kind. But your own animal is not on the wall.",
       "next": "Ask, “Can I draw one small animal too?”",
       "close": "Helping is good. Trying is good too."
      },
      "try": {
       "label": "Say, “I feel shy, but I will try.”",
       "impact": "Saying how you feel helps. You draw your best animal. Little kids get to see it.",
       "next": "Draw your animal at home first. Show Ms. Lindqvist.",
       "close": "God gave you gifts to use."
      }
     }
    },
    "high": {
     "text": "Ms. Lindqvist is organizing a mural for the children’s wing, and she has noticed the sketches in the margins of your notes. “Would you design one of the panels?” she asks. Priya, who is applying to art schools, already has a full sketchbook of ideas. Your face gets warm. A margin sketch is not a mural.",
     "ask": "Ms. Lindqvist is waiting. What do you say?",
     "talk": "What ability do you play down because someone else seems better at it? What might it look like to offer it to God anyway?",
     "choices": {
      "notme": {
       "label": "Say, “I’m really not an artist. Priya’s the one you want”",
       "impact": "Next to someone with a portfolio, stepping back can feel like humility, or at least realism. But comparison is not humility, and your ability does not shrink because hers is bigger. The kids lose your animals, and you lose the chance to grow by trying.",
       "next": "Go back and say, “I sold myself short earlier. Is there still a panel I could take?”",
       "close": "Burying a gift out of fear is still burying it."
      },
      "color": {
       "label": "Offer to fill in color on Priya’s panels instead of designing your own",
       "impact": "Supporting Priya is generous, and your hours still go into the wall. But you have handed your own vision away before anyone saw it. You might also walk away more convinced that your work does not count, which is not true.",
       "next": "Ask, “Could I design one small panel and still help Priya with color?”",
       "close": "Serving someone else’s gift is good. So is using yours."
      },
      "try": {
       "label": "Say, “Honestly, I’m nervous, but I’d like to try. What do the kids love?”",
       "impact": "Naming the nerves takes their power down a notch, and asking about the kids keeps the focus on who it is for. Your panel does not have to compete with Priya’s. Being faithful with a little is the whole assignment.",
       "next": "Bring three rough sketches next week. Ask Priya for one piece of feedback, and actually use it.",
       "close": "Gifts grow when they are used."
      }
     }
    },
    "adult": {
     "place": "Church hallway · Wednesday evening",
     "text": "The children’s ministry is redoing its hallway, and Ms. Lindqvist has heard you sketch in your spare time. “Would you design one of the mural panels?” she asks. Priya, a graphic designer in your small group, has already volunteered for two. Your face gets warm. You have not shown anyone your drawings in years.",
     "ask": "Ms. Lindqvist is waiting. What do you say?",
     "talk": "What ability have you set aside because others seem better at it? What might it look like to offer it again?",
     "choices": {
      "notme": {
       "label": "Say, “I just draw for fun. Priya’s the professional”",
       "impact": "Next to a professional, stepping back feels sensible, maybe even humble. But a gift set aside out of comparison is still set aside. The children lose what you could give, and you lose a chance to enjoy something God put in you.",
       "next": "Follow up this week: “I talked myself out of it. If a panel is still open, I’d like to try.”",
       "close": "Comparison is a poor reason to bury a gift."
      },
      "color": {
       "label": "Offer to help fill in Priya’s panels instead of designing your own",
       "impact": "Supporting Priya is generous, and your time still goes into the wall. But you have quietly handed your own gift back unopened. Saying yes to helping others can sometimes be a way of avoiding being seen.",
       "next": "Ask, “Could I design one small panel and still help Priya with hers?”",
       "close": "Serving someone else’s gift is good. So is using yours."
      },
      "try": {
       "label": "Say, “I’m rusty and a little nervous, but I’d love to try one”",
       "impact": "Admitting you are rusty takes off the pressure, and saying yes gives an old gift a place to be used again. Your panel does not have to match Priya’s. Faithfulness with a little is all that is asked.",
       "next": "Sketch a few ideas this week and set a time to show Ms. Lindqvist. Ask Priya for one honest note.",
       "close": "Gifts grow when they are used."
      }
     }
    }
   }
  },
  {
   "id": "steward-morning",
   "title": "Where the morning went",
   "place": "Back porch · Saturday afternoon",
   "verse": {
    "ref": "Ephesians 5:15–16",
    "usfm": "EPH.5.15-16"
   },
   "text": "You had the whole Saturday free to finish the birdhouse for Grandpa’s birthday tomorrow. Somehow it is one o’clock, and you have been watching videos since breakfast. The birdhouse still has no roof. Your phone buzzes. Kenji: “Park? Everyone’s here.”",
   "ask": "Your thumb is over the screen. What do you do?",
   "alt": "On a back porch, you hold a phone and look at it with regret, with nobody else around.",
   "talk": "Where does your free time usually go? What is one way you could plan it so it holds the things you care about?",
   "scene": {
    "bg": "plain",
    "me": [
     "regret",
     "phone",
     "phone"
    ],
    "them": []
   },
   "choices": [
    {
     "id": "plan",
     "kind": "strong",
     "act": "phone",
     "label": "Text Kenji, “Can’t until four. Got a project. Save me a spot?” and set a timer to work",
     "impact": "You still get to see your friend, and the birdhouse gets the time it needs. A clear plan keeps the afternoon from slipping away like the morning did. Time is a gift, and you just chose how to use what is left.",
     "next": "Put your phone in another room while you work. At four, go have fun without feeling guilty.",
     "close": "You can’t get the morning back, but you can choose the afternoon."
    },
    {
     "id": "later",
     "kind": "risky",
     "act": "walk",
     "label": "Head to the park now and tell yourself you’ll finish tonight",
     "impact": "After a slow morning, getting outside sounds great, and you do need a break from screens. But tonight comes with dinner, tired eyes and less light, and the birdhouse is due tomorrow. You might end up rushing a gift you wanted to be proud of.",
     "next": "Before you go, work for one solid hour. Text Kenji, “I’ll be there at two.”",
     "close": "“Later” fills up faster than you think."
    },
    {
     "id": "grind",
     "kind": "mixed",
     "act": "worry",
     "label": "Tell Kenji no, then spend the rest of the day working and feeling mad at yourself",
     "impact": "The birdhouse gets done, and that matters. But beating yourself up about the morning steals the joy from the afternoon too. You also skip time with a friend when a little planning could have fit both.",
     "next": "Pray a quick prayer: “God, I wasted the morning. Help me use what’s left.” Then text Kenji a time you can come later.",
     "close": "Grace covers wasted mornings too."
    }
   ],
   "levels": {
    "upper": {
     "text": "You had all Saturday to finish the birdhouse for Grandpa’s birthday tomorrow. But you watched videos all morning, and now it is one o’clock. The birdhouse still needs a roof. Then Kenji sends a message. “Come to the park. Everyone is here.”",
     "ask": "Kenji is waiting for an answer. What do you do?",
     "talk": "Where does your free time usually go? How could you plan it for the things you care about?",
     "choices": {
      "plan": {
       "label": "Write back, “I can come at four. I have a project first,” and set a timer",
       "impact": "You still get to see your friend. The birdhouse gets the time it needs. A plan keeps the afternoon from slipping away like the morning did.",
       "next": "Put the screen in another room while you work. At four, go have fun.",
       "close": "You can’t get the morning back, but you can choose the afternoon."
      },
      "later": {
       "label": "Go to the park now and plan to finish tonight",
       "impact": "Going outside sounds great after a slow morning. But tonight you will be tired, and it gets dark. You might rush Grandpa’s gift.",
       "next": "Work for one hour first. Then tell Kenji, “I’ll be there at two.”",
       "close": "“Later” fills up fast."
      },
      "grind": {
       "label": "Tell Kenji no, then work all day and feel mad at yourself",
       "impact": "The birdhouse gets done, and that is good. But being mad at yourself makes the afternoon hard too. You also miss your friend when you could do both.",
       "next": "Pray, “God, I wasted the morning. Help me use the rest.” Then plan to see Kenji later.",
       "close": "God is kind to you, even after a lazy morning."
      }
     }
    },
    "early": {
     "text": "You want to paint a birdhouse for Grandpa. But you watched shows all morning. It is not done. Now Kenji calls. He wants you to come play.",
     "ask": "Kenji is on the phone. What do you do?",
     "talk": "What do you like to do with your free time? What gets left out?",
     "choices": {
      "plan": {
       "label": "Say, “I can come after I paint.”",
       "impact": "You paint the birdhouse first. Then you get to play. You can do both.",
       "next": "Ask a grown-up to help you set a timer. Then paint.",
       "close": "You can choose what to do with your time."
      },
      "later": {
       "label": "Go play now and paint later",
       "impact": "Playing is fun. But later you might be too tired. Grandpa’s gift might not get done.",
       "next": "Paint a little first. Then go play.",
       "close": "Later comes fast."
      },
      "grind": {
       "label": "Say no to Kenji and feel mad at yourself",
       "impact": "You finish the birdhouse. That is good. But you feel grumpy all day.",
       "next": "Tell God, “I’m sorry. Help me.” Then play with Kenji later.",
       "close": "God loves you, even on lazy days."
      }
     }
    },
    "high": {
     "title": "Where the morning went",
     "place": "Kitchen table · Saturday afternoon",
     "text": "You blocked off Saturday to finish your scholarship essay, due Monday. Somehow it is one o’clock, and the whole morning went to short videos, one after another. The essay has an opening line and nothing else. Your phone buzzes. Kenji: “Lake? Everyone’s here.”",
     "ask": "Your thumb is over the screen. What do you do?",
     "talk": "Where does your time leak away without you deciding? What would it look like to treat your hours as something God has entrusted to you?",
     "choices": {
      "plan": {
       "label": "Text Kenji, “Can’t until four. Essay. Save me a spot?” and set a timer to write",
       "impact": "You still get the afternoon with friends, and the essay gets real, focused time. Naming a stopping point makes the work feel finite, which helps you actually start. You can’t redeem the morning, but you can decide what the afternoon is for.",
       "next": "Put your phone in another room and write in one-hour blocks. At four, go without guilt.",
       "close": "You can’t get the morning back, but you can choose the afternoon."
      },
      "later": {
       "label": "Head to the lake now and promise yourself you’ll write tonight",
       "impact": "After a lost morning, fresh air sounds like the reset you need, and you’re not wrong. But tonight brings dinner, fatigue and every other distraction, and Monday doesn’t move. You might end up turning in something rushed for a chance that matters to you.",
       "next": "Write for one solid hour first, then text Kenji, “Coming at two.” Leave the phone in the car while you’re there if you need to.",
       "close": "“Later” is usually already spoken for."
      },
      "grind": {
       "label": "Tell Kenji no, then grind out the essay all day while replaying how much time you wasted",
       "impact": "The essay gets written, and that matters. But a day spent punishing yourself rarely produces your best writing, and it drains the hours that are left. You also skip people who refill you, when a little planning could have fit both.",
       "next": "Pray honestly: “God, I wasted the morning. Help me use what’s left well.” Then give yourself a set time to stop and see your friends.",
       "close": "Grace covers wasted mornings too."
      }
     }
    },
    "adult": {
     "title": "Where the morning went",
     "place": "Garage workbench · Saturday afternoon",
     "text": "You took a rare free Saturday to finish restoring the rocking chair for Dad’s birthday tomorrow. It is somehow one o’clock, and the morning went to your phone, one article and video after another. The chair still needs its last coat of finish. Your friend Kenji texts: “Coffee? A few of us are at the corner place.”",
     "ask": "Your thumb is over the screen. What do you do?",
     "talk": "Where do your hours slip away without a decision? What would it look like to treat your time as something God has entrusted to you?",
     "choices": {
      "plan": {
       "label": "Text Kenji, “Can’t until four. Finishing Dad’s chair. Save me a seat?” and set a timer",
       "impact": "You keep the friendship and the gift, and a clear stopping point makes the work feel doable. The morning is gone, but deciding what the afternoon is for keeps it from going the same way. Time is a gift, and you just chose how to spend what is left.",
       "next": "Leave the phone inside while you work. At four, go and enjoy your friends without guilt.",
       "close": "You can’t get the morning back, but you can choose the afternoon."
      },
      "later": {
       "label": "Go for coffee now and plan to finish the chair tonight",
       "impact": "After a lost morning, getting out of the house sounds like the reset you need. But evenings fill with dinner, fatigue and the rest of life, and finish needs time to dry before tomorrow. You might hand Dad a gift you rushed and are not proud of.",
       "next": "Work for one focused hour first, then text Kenji, “See you at two.”",
       "close": "“Later” is usually already spoken for."
      },
      "grind": {
       "label": "Decline Kenji, then work all afternoon while replaying how much time you wasted",
       "impact": "The chair gets finished, and that matters. But spending the afternoon punishing yourself drains the joy out of a gift made in love. You also miss friends who refill you, when a little planning could have fit both.",
       "next": "Pray honestly: “God, I lost the morning. Help me use the rest well.” Then name a time you will stop and rest.",
       "close": "Grace covers wasted mornings too."
      }
     }
    }
   }
  },
  {
   "id": "steward-ankle",
   "title": "A root on the trail",
   "place": "Cross-country course · Tuesday practice",
   "verse": {
    "ref": "1 Corinthians 6:19–20",
    "usfm": "1CO.6.19-20"
   },
   "text": "Halfway through cross-country practice, your ankle rolls on a tree root. It throbs every time you put weight on it. Coach Novak is across the field calling out times, and the race is Saturday. You were finally keeping up with the front group.",
   "ask": "The others are pulling ahead. What do you do?",
   "alt": "On a sports field, your coach stands far off with a hand raised while you stand tense and worried.",
   "talk": "When has your body told you to slow down? What helps you listen to it, even when you don’t want to?",
   "adult": "coach",
   "scene": {
    "bg": "field",
    "me": [
     "worried",
     "tense"
    ],
    "them": [
     [
      "coach",
      "neutral",
      "raise"
     ]
    ]
   },
   "choices": [
    {
     "id": "push",
     "kind": "risky",
     "act": "hide",
     "label": "Keep running and say nothing so you don’t lose your spot in the front group",
     "impact": "Wanting to keep up after working so hard makes sense. But running on a hurt ankle can turn a small sprain into weeks off. Your body is a gift from God, and pain is one way it asks for care.",
     "next": "Stop at the next turn, walk over to Coach Novak, and say, “My ankle rolled. Can you look at it?”",
     "close": "Listening to your body is part of caring for it."
    },
    {
     "id": "walk",
     "kind": "mixed",
     "act": "walk",
     "label": "Walk the rest of practice, then ice it at home without telling Coach",
     "impact": "Slowing down protects the ankle, and icing it is smart. But Coach Novak plans Saturday’s race without knowing, and a sprain can need more than ice. Keeping it to yourself also means carrying the worry alone.",
     "next": "Tell Coach before you leave: “I rolled my ankle, so I walked the rest. What should I do?”",
     "close": "Rest works better when the right people know."
    },
    {
     "id": "stop",
     "kind": "strong",
     "act": "tell",
     "label": "Stop, limp over to Coach Novak, and say, “I rolled my ankle on a root”",
     "impact": "Stopping early can feel like giving up your spot. But Coach Novak can check it, get ice on it, and help you decide whether to rest. A few days of rest now could mean racing Saturday instead of missing weeks.",
     "next": "Follow the rest plan Coach gives you, even when it feels slow. Thank God for a body that knows how to heal.",
     "close": "Resting a hurt body is a way of honoring it."
    }
   ],
   "levels": {
    "upper": {
     "text": "At running practice, your ankle rolls on a tree root. It hurts every time you step on it. Coach Novak is far across the field. The race is Saturday, and you were finally keeping up with the fast group.",
     "ask": "The others are running ahead. What do you do?",
     "talk": "When has your body told you to slow down? What helps you listen to it?",
     "choices": {
      "push": {
       "label": "Keep running and say nothing so you stay with the fast group",
       "impact": "You worked hard to keep up, so this makes sense. But running on a hurt ankle can make it much worse. Your body is a gift from God, and pain is how it asks for care.",
       "next": "Stop at the next turn. Go to Coach Novak and say, “My ankle rolled. Can you look at it?”",
       "close": "Listening to your body is part of caring for it."
      },
      "walk": {
       "label": "Walk the rest of practice, then ice it at home without telling Coach",
       "impact": "Slowing down and icing it are smart. But Coach Novak does not know, and a hurt ankle might need more than ice. You also carry the worry alone.",
       "next": "Tell Coach before you go: “I hurt my ankle. What should I do?”",
       "close": "Rest works better when the right people know."
      },
      "stop": {
       "label": "Stop, limp over to Coach Novak, and say, “I hurt my ankle”",
       "impact": "Stopping feels like losing your spot. But Coach can check it and get you ice. A few days of rest now might mean you can race on Saturday.",
       "next": "Do the rest Coach tells you to do, even if it feels slow. Thank God that bodies can heal.",
       "close": "Resting a hurt body is a way to take care of it."
      }
     }
    },
    "early": {
     "text": "You run at practice. Your foot twists on a big root. Ouch. It hurts when you step. Coach Novak is far away.",
     "ask": "Your foot hurts. What do you do?",
     "talk": "When does your body need a rest? How can you tell?",
     "choices": {
      "push": {
       "label": "Keep running and do not tell",
       "impact": "You want to keep up. But running can make your foot hurt more. Your body needs care.",
       "next": "Stop. Tell Coach, “My foot hurts.”",
       "close": "Listen when your body says ouch."
      },
      "walk": {
       "label": "Walk slowly and tell no one",
       "impact": "Walking is better than running. But Coach does not know. Your foot might need help.",
       "next": "Tell Coach before you go home.",
       "close": "Grown-ups can help you rest."
      },
      "stop": {
       "label": "Stop and tell Coach, “My foot hurts.”",
       "impact": "Coach looks at your foot. She gets you ice. Resting helps it get better.",
       "next": "Rest your foot. Thank God that bodies can heal.",
       "close": "God made your body. Take care of it."
      }
     }
    },
    "high": {
     "text": "Halfway through the long run, your ankle rolls hard on a root. Every step after that sends a hot jolt up your leg. Coach Novak is at the far end of the course with her stopwatch, and the conference meet is Saturday. You only just earned a spot in the top seven.",
     "ask": "The pack is pulling away. What do you do?",
     "talk": "Where do you tend to push through when your body is asking you to stop? What would treating your body as a gift from God look like this week?",
     "choices": {
      "push": {
       "label": "Grit your teeth and keep pace so nobody questions your spot",
       "impact": "You fought for that spot, and backing off feels like handing it to someone else. But running on a fresh sprain is how one bad step turns into a lost season. Your body is not just equipment for your goals. It is a gift you are trusted to care for.",
       "next": "Pull up at the next turn and walk to Coach Novak: “I rolled my ankle on a root. Can you take a look?”",
       "close": "Pain is information, not a test of toughness."
      },
      "walk": {
       "label": "Walk it in, ice it at home, and keep it quiet until you see how it feels",
       "impact": "Slowing down and icing are the right instincts. But Coach Novak sets the meet lineup without the full picture, and a real sprain can need more than a bag of ice. Waiting and hoping also leaves you managing the worry by yourself.",
       "next": "Tell Coach before you leave: “I rolled my ankle and walked the rest. What do you want me to do?”",
       "close": "Rest works better when the right people know."
      },
      "stop": {
       "label": "Stop, limp to Coach Novak, and say, “I rolled my ankle. It’s bad”",
       "impact": "Stopping can feel like giving up your place. But Coach can assess it, start treatment, and help you decide what Saturday looks like. A few days of honest rest now is the fastest way back, and it treats your body as something worth protecting.",
       "next": "Follow the rest plan, even when it feels slow. Use the time to thank God for a body that knows how to heal.",
       "close": "Resting a hurt body is a way of honoring it."
      }
     }
    },
    "adult": {
     "place": "Rec league field · Thursday evening",
     "text": "Twenty minutes into your rec league game, your ankle rolls on a divot. It throbs every time you push off. Coach Novak, who organizes the team, is pacing the sideline, and you only have one sub tonight. Tomorrow you have a long workday on your feet, and you were finally feeling fit again.",
     "ask": "Play is starting again. What do you do?",
     "talk": "Where do you push past what your body is telling you? What would caring for your body as a gift from God look like this week?",
     "choices": {
      "push": {
       "label": "Wave off the pain and keep playing so the team isn’t short",
       "impact": "Not wanting to leave the team a player down is generous. But playing on a fresh sprain can turn one evening into weeks of limping through work and home. Your body is not a tool to be used up. It is a gift you are trusted to care for.",
       "next": "Signal Coach Novak at the next stoppage: “I rolled my ankle. I need to come off.”",
       "close": "Pain is information, not a test of toughness."
      },
      "walk": {
       "label": "Limp through to the end, then ice it at home without mentioning it",
       "impact": "Easing off and icing are wise. But Coach Novak plans next week without knowing, and a real sprain can need more than ice. Keeping it to yourself also means you carry tomorrow’s worry alone.",
       "next": "Text Coach tonight: “Rolled my ankle. I’ll let you know about next week.” Then ask someone at home for help.",
       "close": "Rest works better when the right people know."
      },
      "stop": {
       "label": "Step off and tell Coach Novak, “I rolled my ankle. I need to sit out”",
       "impact": "Sitting out can feel like letting the team down. But Coach can adjust the lineup, and you can get ice on it right away. A short rest now protects tomorrow’s work and the weeks after, and it treats your body as something worth caring for.",
       "next": "Rest it properly, and see a doctor if it is still swollen tomorrow. Thank God for a body that heals.",
       "close": "Resting a hurt body is a way of honoring it."
      }
     }
    }
   }
  },
  {
   "id": "steward-frog",
   "title": "A frog in a bottle",
   "place": "Creek by Grandma’s house · evening",
   "verse": {
    "ref": "Proverbs 12:10",
    "usfm": "PRO.12.10"
   },
   "text": "Your little cousin Leilani just caught a frog at the creek and dropped it into her empty water bottle. She screws the cap on tight. “He’s my pet now,” she says, beaming. The frog presses against the plastic. You know the bottle has no air holes.",
   "ask": "Leilani is heading for the house. What do you do?",
   "alt": "By a creek at evening, a little girl happily holds up a bottle while you watch, uneasy.",
   "talk": "How do you take care of the animals and small creatures around you? What do you think God feels about them?",
   "scene": {
    "bg": "dusk",
    "me": [
     "uneasy",
     "chin"
    ],
    "them": [
     [
      "k8",
      "happy",
      "hold"
     ]
    ]
   },
   "choices": [
    {
     "id": "holes",
     "kind": "risky",
     "act": "help",
     "label": "Help her poke air holes in the cap so she can keep him",
     "impact": "Air holes are a kind thought, and you want Leilani to be happy. But a wild frog needs water, bugs and the creek it came from, not a bottle in a bedroom. Frogs taken home this way usually don’t do well.",
     "next": "Tell her, “Let’s watch him for a few minutes, then let him go home.” Offer to visit the creek again tomorrow.",
     "close": "Wild things are cared for best by leaving them wild."
    },
    {
     "id": "watch",
     "kind": "strong",
     "act": "kind",
     "label": "Kneel down and say, “Let’s look at him for five minutes, then let him go home”",
     "impact": "Leilani still gets her frog moment, and the frog gets what it needs. Turning it into a game, like guessing what he eats, keeps her from feeling scolded. She learns that loving a creature can mean letting it go.",
     "next": "Open the bottle together at the water’s edge. Later, help her find a picture of that kind of frog in a book.",
     "close": "God cares about small creatures, and so can you."
    },
    {
     "id": "grab",
     "kind": "mixed",
     "act": "grab",
     "label": "Take the bottle from her and let the frog go yourself",
     "impact": "The frog is free, and that is what mattered most. But grabbing it could make Leilani cry and miss the reason why. She might hide the next creature she catches from you.",
     "next": "Sit with her and say, “Sorry I grabbed. Frogs need the creek. Want to look for him tomorrow?”",
     "close": "How you help matters as much as what you do."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your little cousin Leilani caught a frog at the creek. She put it in her empty water bottle and closed the cap tight. “He’s my pet now,” she says, smiling. The frog presses against the plastic. The bottle has no air holes.",
     "ask": "Leilani is walking to the house. What do you do?",
     "talk": "How do you take care of animals and bugs around you? How do you think God feels about them?",
     "choices": {
      "holes": {
       "label": "Help her poke air holes in the cap so she can keep him",
       "impact": "Air holes are a kind idea, and you want Leilani to be happy. But a wild frog needs water, bugs and its creek. A bottle is not a good home.",
       "next": "Say, “Let’s watch him a little, then let him go home.” Offer to come back tomorrow.",
       "close": "Wild animals do best in the wild."
      },
      "watch": {
       "label": "Kneel down and say, “Let’s look at him for five minutes, then let him go”",
       "impact": "Leilani still gets to enjoy her frog. The frog gets to go home. She learns that loving an animal can mean letting it go.",
       "next": "Open the bottle together by the water. Later, look for that kind of frog in a book.",
       "close": "God cares about small creatures, and so can you."
      },
      "grab": {
       "label": "Take the bottle from her and let the frog go yourself",
       "impact": "The frog is free, and that matters most. But grabbing might make Leilani cry. She also does not learn why.",
       "next": "Sit with her and say, “Sorry I grabbed. Frogs need the creek. Want to look for him tomorrow?”",
       "close": "How you help matters too."
      }
     }
    },
    "early": {
     "text": "Your little cousin Leilani caught a frog. She put it in her water bottle. She shut the lid. “He is my pet now,” she says.",
     "ask": "Leilani wants to take him home. What do you do?",
     "talk": "How can you be gentle with animals and bugs?",
     "choices": {
      "holes": {
       "label": "Help her make air holes to keep him",
       "impact": "Air holes are a kind idea. But a frog needs its creek. A bottle is not a good home.",
       "next": "Say, “Let’s look at him. Then let him go.”",
       "close": "Frogs are happy in the creek."
      },
      "watch": {
       "label": "Say, “Let’s look at him. Then let him go.”",
       "impact": "Leilani gets to see the frog. Then the frog goes home. You were gentle with both.",
       "next": "Open the bottle by the water together.",
       "close": "God made frogs. We can be gentle."
      },
      "grab": {
       "label": "Grab the bottle and let the frog go",
       "impact": "The frog is free. That is good. But Leilani feels sad when you grab.",
       "next": "Say sorry. Tell her frogs need the creek.",
       "close": "Be gentle with people too."
      }
     }
    },
    "high": {
     "place": "Lake cabin · family reunion evening",
     "text": "You’re keeping an eye on your little cousin Leilani at the family reunion when she catches a frog at the water’s edge and drops it into her empty water bottle. She twists the cap on tight. “He’s my pet now,” she announces. The frog presses against the plastic, and the bottle has no air holes.",
     "ask": "Leilani is heading for the cabin. What do you do?",
     "talk": "How does caring for animals and the natural world fit into following Jesus for you? Where do you find it easy to overlook?",
     "choices": {
      "holes": {
       "label": "Help her poke air holes in the cap so she can keep him",
       "impact": "Air holes come from a kind place, and you want Leilani’s night to stay happy. But a wild frog needs water, insects and the shoreline it came from, and frogs taken home in containers rarely do well. It solves her disappointment, not his needs.",
       "next": "Kneel down and say, “Let’s watch him for a few minutes, then let him go home.” Offer to frog-hunt with her again tomorrow.",
       "close": "Some things are cared for best by leaving them wild."
      },
      "watch": {
       "label": "Crouch down and say, “Let’s study him for five minutes, then let him go home”",
       "impact": "Leilani still gets her moment, and the frog gets what it needs. Making it a game, like guessing what he eats, keeps her from feeling corrected. You are also showing her, without a lecture, that loving a creature can mean letting it go.",
       "next": "Release him together at the water. Later, help her look up what kind of frog it was.",
       "close": "God cares about small creatures, and so can you."
      },
      "grab": {
       "label": "Take the bottle from her and let the frog go yourself",
       "impact": "The frog is free, which mattered most. But grabbing it from a little kid could bring tears and leave her with nothing but the feeling of being in trouble. She might hide the next creature she catches from you.",
       "next": "Sit with her and say, “Sorry I grabbed. Frogs need the lake. Want to look for him tomorrow?”",
       "close": "How you help matters as much as what you do."
      }
     }
    },
    "adult": {
     "place": "Campsite by the creek · evening",
     "text": "On a family camping trip, your daughter Leilani catches a frog at the creek and drops it into her empty water bottle. She twists the cap on tight. “He’s my pet now. Can we take him home?” she asks, beaming. The frog presses against the plastic. The bottle has no air holes, and the drive home is four hours.",
     "ask": "Leilani is waiting for your answer. What do you do?",
     "talk": "How do you teach the children in your life to care for creation? Where do you find it easy to overlook?",
     "choices": {
      "holes": {
       "label": "Help her poke air holes in the cap and agree to take him home",
       "impact": "You want to give her the joy of a pet, and air holes are a kind thought. But a wild frog needs water, insects and the creek it came from, and a four-hour drive in a bottle is hard on him. It solves her disappointment, not his needs.",
       "next": "Kneel down and say, “Let’s watch him for a few minutes, then let him go home.” Plan to look for frogs again tomorrow.",
       "close": "Some things are cared for best by leaving them wild."
      },
      "watch": {
       "label": "Kneel down and say, “Let’s look at him for five minutes, then let him go home”",
       "impact": "Leilani still gets her moment, and the frog gets what it needs. Making it a game keeps her from feeling corrected. You are teaching her, without a lecture, that loving a creature can sometimes mean letting it go.",
       "next": "Release him together at the water’s edge. Later, look up what kind of frog it was with her.",
       "close": "God cares about small creatures, and children learn to care by watching you."
      },
      "grab": {
       "label": "Take the bottle from her and let the frog go yourself",
       "impact": "The frog is free, which mattered most. But taking it from her hands could bring tears and leave her feeling she did something wrong, without knowing what. She might hide the next creature she finds from you.",
       "next": "Sit with her and say, “Sorry I grabbed. Frogs need the creek. Want to look for him tomorrow?”",
       "close": "How you help matters as much as what you do."
      }
     }
    }
   }
  },
  {
   "id": "steward-potluck",
   "title": "A plate piled too high",
   "place": "Fellowship hall · after church",
   "verse": {
    "ref": "John 6:12",
    "usfm": "JHN.6.12"
   },
   "text": "At the church potluck, you loaded your plate with a little of everything. Now you are full, and half of it is still there, including a big scoop of Mrs. Ruiz’s casserole. Your friend Joaquín stands up. “Just dump it. Nobody cares,” he says, heading for the trash.",
   "ask": "Joaquín is waiting for you. What do you do?",
   "alt": "In a fellowship hall at a table, a friend laughs and holds out his plate while you stop to think it over.",
   "talk": "What is something you have more of than you need? How could you take better care of it?",
   "adult": "mom",
   "scene": {
    "bg": "cafe",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k5",
      "laugh",
      "offer"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "save",
     "kind": "strong",
     "act": "ask",
     "to": "adult",
     "label": "Ask Mom for a container and take the rest home for tomorrow’s lunch",
     "impact": "The food doesn’t go to waste, and tomorrow’s lunch is already handled. Next time, you’ll know to start with small spoonfuls. Food is a gift from God and from the people who cooked it, and this treats it that way.",
     "next": "At the next potluck, take a little of each first, then go back for seconds of what you love.",
     "close": "Taking only what you need is a quiet way to say thanks."
    },
    {
     "id": "dump",
     "kind": "risky",
     "act": "giveIn",
     "label": "Follow Joaquín and scrape it all into the trash",
     "impact": "You are full, and it seems like a small thing at a big lunch. But someone cooked that food with care, and a lot of plates get scraped like this. Taking more than you need and tossing it can quietly become a habit.",
     "next": "For now, check whether the kitchen has containers for leftovers. Next time, try a spoonful of each first.",
     "close": "A small plate is a fine place to start."
    },
    {
     "id": "stuff",
     "kind": "mixed",
     "act": "think",
     "label": "Keep eating until the plate is clean, even though you are already full",
     "impact": "Not wanting to waste food is a good instinct. But eating past full isn’t kind to your body, which is a gift too. You end the lunch with a stomachache instead of a plan.",
     "next": "When you are full, stop. Ask Mom, “Can we take this home?”",
     "close": "Caring for food and caring for your body can go together."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the church potluck, you took a little of everything. Now you are full, and half your plate is left, including Mrs. Ruiz’s casserole. Your friend Joaquín stands up. “Just dump it. Nobody cares,” he says, walking to the trash.",
     "ask": "Joaquín is waiting. What do you do?",
     "talk": "What do you have more of than you need? How could you take better care of it?",
     "choices": {
      "save": {
       "label": "Ask Mom for a container and take the rest home for lunch",
       "impact": "The food does not go to waste. Tomorrow’s lunch is ready. Next time you’ll know to take small scoops first.",
       "next": "At the next potluck, take a little first. Then go back for more of what you like.",
       "close": "Taking what you need is a quiet way to say thanks."
      },
      "dump": {
       "label": "Follow Joaquín and scrape it all into the trash",
       "impact": "You are full, so this seems small. But people cooked that food with care. Taking too much and tossing it can become a habit.",
       "next": "Ask if the kitchen has containers. Next time, take a spoonful of each first.",
       "close": "A small plate is a good place to start."
      },
      "stuff": {
       "label": "Keep eating until the plate is clean, even though you are full",
       "impact": "Not wasting food is a good idea. But eating when you are full is not kind to your body. You end up with a stomachache.",
       "next": "When you are full, stop. Ask Mom, “Can we take this home?”",
       "close": "Care for your food and your body too."
      }
     }
    },
    "early": {
     "text": "It is lunch at church. You took lots of food. Now your tummy is full. Half your plate is left. Your friend Joaquín says, “Just throw it out.”",
     "ask": "Your plate is still full. What do you do?",
     "talk": "How can you take just what you need?",
     "choices": {
      "save": {
       "label": "Ask Mom for a box to take it home",
       "impact": "The food is not wasted. You can eat it tomorrow. Next time, you take a little.",
       "next": "Next time, take a small scoop first.",
       "close": "Food is a gift from God."
      },
      "dump": {
       "label": "Throw it in the trash like Joaquín",
       "impact": "You are full. But someone cooked that food. Now it is wasted.",
       "next": "Next time, take a small scoop first.",
       "close": "Take a little. You can get more."
      },
      "stuff": {
       "label": "Eat it all, even though you are full",
       "impact": "You don’t want to waste food. That is good. But now your tummy hurts.",
       "next": "Stop when you are full. Ask Mom for a box.",
       "close": "Listen to your tummy."
      }
     }
    },
    "high": {
     "text": "At the church potluck, you piled your plate high the way you always do. Now you are full, and half of it is untouched, including a heaping scoop of Mrs. Ruiz’s casserole. Joaquín stands up from the table with his own half-eaten plate. “Just dump it. Nobody’s checking,” he says, heading for the trash.",
     "ask": "Joaquín is waiting. What do you do?",
     "talk": "Where do you tend to take more than you need, whether food, time or things? What would stewarding that well look like?",
     "choices": {
      "save": {
       "label": "Find Mom, ask for a container, and pack the rest for tomorrow’s lunch",
       "impact": "The food gets used, and tomorrow’s lunch is handled. It also gives you honest feedback about how much you actually eat. Food is a gift from God and from the people who cooked it, and treating it that way is a small, real kind of thanks.",
       "next": "Next potluck, start with a spoonful of each dish, then go back for what you actually want more of.",
       "close": "Taking only what you need is a quiet way to say thanks."
      },
      "dump": {
       "label": "Follow Joaquín to the trash and scrape it all in",
       "impact": "You are full, and one plate at a big lunch hardly seems worth thinking about. But someone spent their morning on that casserole, and a whole room of scraped plates adds up. Piling high and tossing the rest is a habit that grows without you noticing.",
       "next": "Check whether the kitchen has containers before you scrape. Next time, start smaller and go back for seconds.",
       "close": "A small plate is a fine place to start."
      },
      "stuff": {
       "label": "Force down the rest so nothing goes to waste",
       "impact": "Not wanting to waste food is a good instinct, and it shows you were raised to respect it. But eating past full isn’t care for your body, which is also a gift. You trade one kind of waste for a stomachache, when a container would have solved both.",
       "next": "Next time you feel full, stop and ask, “Can I take this home?”",
       "close": "Caring for food and caring for your body can go together."
      }
     }
    },
    "adult": {
     "text": "At the church potluck, you filled a plate for yourself the way you always do. Now you are full, and half of it is untouched, including a large scoop of Mrs. Ruiz’s casserole. Your friend Joaquín stands up. “Just dump it. Nobody’s keeping score,” he says, heading for the trash. Mom sits across the table with her usual containers.",
     "ask": "Joaquín is waiting. What do you do?",
     "talk": "Where do you tend to take more than you need, in food, time or things? What would stewarding that well look like for your household?",
     "choices": {
      "save": {
       "label": "Borrow one of Mom’s containers and pack the rest for tomorrow’s lunch",
       "impact": "The food gets used, and tomorrow’s lunch is one less thing to think about. It also gives you honest feedback about how much you actually eat. Food is a gift from God and from the people who cooked it, and treating it that way is a real kind of thanks.",
       "next": "At the next potluck, start with a spoonful of each dish. Then go back for what you truly want more of.",
       "close": "Taking only what you need is a quiet way to say thanks."
      },
      "dump": {
       "label": "Follow Joaquín to the trash and scrape it all in",
       "impact": "You are full, and one plate hardly seems worth the thought. But someone spent a morning on that casserole, and a room full of scraped plates adds up. Taking more than you need and tossing the rest is a habit children at the table notice, too.",
       "next": "Check whether there are containers before you scrape. Next time, start smaller and go back for seconds.",
       "close": "A small plate is a fine place to start."
      },
      "stuff": {
       "label": "Finish the whole plate so nothing goes to waste",
       "impact": "Not wanting to waste food is a good instinct, and it honors the cook. But eating past full is not care for your body, which is also a gift. You trade one kind of waste for an uncomfortable afternoon, when a container would have solved both.",
       "next": "When you are full, stop. Ask Mom for a container, or wrap it in a napkin to take home.",
       "close": "Caring for food and caring for your body can go together."
      }
     }
    }
   }
  },
  {
   "id": "steward-photos",
   "title": "Before Grandma flies home",
   "place": "Kitchen · the night before Grandma leaves",
   "verse": {
    "ref": "Psalm 90:12",
    "usfm": "PSA.90.12"
   },
   "text": "Grandma flies home tomorrow after two weeks with your family. After dinner she sets a shoebox of old photos on the table. “Want to look through these with me?” You’re in an online game with your friends, two rounds from winning, and their voices are in your ear.",
   "ask": "Grandma is waiting. What do you do?",
   "alt": "In a kitchen by the table, Grandma hopefully holds out a stack of old photos while you look at a phone.",
   "talk": "Who do you wish you had more time with? How do you decide what gets your time when two good things pull at you?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "phone",
     "phone"
    ],
    "them": [
     [
      "grandma",
      "hopeful",
      "offer",
      "papers"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "later",
     "kind": "risky",
     "act": "ignore",
     "label": "Say, “Maybe later, Grandma,” and keep playing",
     "impact": "Wanting to finish with your team makes sense, and Grandma won’t make a fuss. But one game can turn into three, and by the time you look up she may have gone to bed. The game will be there every night. An evening with her is harder to come by.",
     "next": "At breakfast, ask her, “Can you tell me about one of those photos before you go?” Then plan a call with her next week.",
     "close": "Some chances come only once in a while."
    },
    {
     "id": "half",
     "kind": "mixed",
     "act": "phone",
     "label": "Sit next to her, but keep the game going on your phone between photos",
     "impact": "Sitting with her is a real kindness, and she will be glad you came. But she can tell when half of you is somewhere else, and you might miss the stories that make the photos matter. Your full attention would cost only an hour.",
     "next": "Tell your friends, “I’m off for tonight,” put the phone in another room and ask Grandma, “Who’s this?”",
     "close": "Being there counts most when all of you is there."
    },
    {
     "id": "photos",
     "kind": "strong",
     "act": "kind",
     "label": "Tell your friends, “I have to go, my grandma leaves tomorrow,” and pull up a chair",
     "impact": "Your friends might grumble for a minute, but there will be another game tomorrow. Grandma gets an evening with you, and you might hear stories nobody else can tell. A psalm asks God to teach us to count our days so we can use them wisely.",
     "next": "Pick your favorite photo and ask Grandma if you can keep a copy. Then set a day for a video call next month.",
     "close": "Time with people you love is time well spent."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma goes home tomorrow after a two-week visit. After dinner she opens a shoebox of old photos. “Want to look at these with me? Some are of your mom as a kid.” You’re in a game with your friends, and your team is about to win.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "Who do you wish you had more time with? How do you choose between two things you want to do?",
     "choices": {
      "later": {
       "label": "Say, “Maybe later, Grandma,” and keep playing",
       "impact": "Wanting to finish with your team makes sense. But one game can turn into three. By then Grandma may be in bed, and she leaves in the morning.",
       "next": "At breakfast, ask her, “Can you show me one photo before you go?” Then call her next week.",
       "close": "Some chances don’t come every day."
      },
      "half": {
       "label": "Sit with her, but keep checking your game",
       "impact": "Sitting with her is kind, and she is glad you came. But she can tell you are only half there. You might miss the best stories.",
       "next": "Tell your friends, “I’m done for tonight.” Put the game away and ask, “Who is this?”",
       "close": "Being there means all of you being there."
      },
      "photos": {
       "label": "Tell your friends, “I have to go. My grandma leaves tomorrow”",
       "impact": "Your friends can play again tomorrow. Grandma gets a whole evening with you. A prayer in the Psalms asks God to help us count our days and use them well.",
       "next": "Ask Grandma if you can keep a copy of your favorite photo. Plan a video call with her.",
       "close": "Time with people you love is a gift from God."
      }
     }
    },
    "early": {
     "title": "Grandma goes home tomorrow",
     "place": "Kitchen · after dinner",
     "text": "Grandma goes home tomorrow. She has a box of old photos. “Want to look with me?” she asks. You are in the middle of a fun game on the tablet.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "Who do you love to spend time with?",
     "choices": {
      "later": {
       "label": "Say, “Later,” and keep playing",
       "impact": "Your game is fun. But later, Grandma is asleep. In the morning she goes home.",
       "next": "At breakfast, ask Grandma to show you one photo.",
       "close": "Time with Grandma is special."
      },
      "half": {
       "label": "Sit with her, but keep playing too",
       "impact": "Sitting with Grandma is kind. But your eyes stay on the game. You miss her stories.",
       "next": "Put the tablet down. Ask her, “Who is this?”",
       "close": "Grandma likes all of you there."
      },
      "photos": {
       "label": "Stop the game and sit with Grandma",
       "impact": "The game can wait. Grandma tells you funny stories. God helps us use our days well.",
       "next": "Ask Grandma if you can keep one photo.",
       "close": "Time together is a gift from God."
      }
     }
    },
    "high": {
     "text": "Grandma flies home tomorrow after two weeks with your family, and between work and practice you’ve mostly seen her at dinner. Tonight she sets a shoebox of old photos on the table. “Want to go through these with me?” Your friends are already in the game lobby, waiting on you.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "Whose time do you tend to assume will always be there? What would it look like to treat your hours as something God has trusted you with?",
     "choices": {
      "later": {
       "label": "Say, “Maybe in a bit, Grandma,” and join your friends in the lobby",
       "impact": "Your friends are real, and showing up for them matters too. But “in a bit” usually stretches, and by the time you log off she may be asleep, with a flight in the morning. Game nights come every week. A visit like this comes once or twice a year.",
       "next": "At breakfast, ask her about one of the photos before she leaves for the airport, and set up a regular call so the conversation keeps going.",
       "close": "Some chances come only once or twice a year."
      },
      "half": {
       "label": "Sit with her, but keep your phone face up and answer your friends between photos",
       "impact": "Showing up is a real gift, and she will be glad you came. But she can tell when half of you is in another conversation, and the best stories tend to come out only when someone is fully listening. An hour of full attention costs less than it feels like.",
       "next": "Text your friends, “Out tonight, my grandma leaves tomorrow,” turn your phone over and ask, “Who took this one?”",
       "close": "Presence counts most when it’s undivided."
      },
      "photos": {
       "label": "Message your friends, “Can’t tonight, my grandma flies home tomorrow,” and pull up a chair",
       "impact": "Your friends may tease you for a minute, but the lobby will be there tomorrow. Grandma gets an evening she will remember, and you may hear stories nobody else can tell you. A psalm asks God to teach us to number our days so we can live them with wisdom.",
       "next": "Ask whether you can take pictures of a few of the photos, and put a call with her on your calendar for next month.",
       "close": "Your hours are a gift to spend on what lasts."
      }
     }
    },
    "adult": {
     "title": "Before your mother flies home",
     "place": "Kitchen · the night before her flight",
     "text": "Your mother flies home tomorrow after two weeks with your family, and between work and the kids’ schedules you’ve hardly sat down with her. Tonight she sets a shoebox of old photos on the table. “Want to go through these with me?” Your phone is full of work email you meant to clear before Monday.",
     "ask": "Your mother is waiting. What do you do?",
     "talk": "Whose time do you tend to assume will always be there? What would it look like to treat your hours as something God has trusted you with?",
     "choices": {
      "later": {
       "label": "Say, “Give me twenty minutes,” and start working through your inbox",
       "impact": "The work is real, and Monday will come either way. But twenty minutes of email rarely stays twenty minutes, and by the time you look up she may have gone to bed, with an early flight. The inbox refills all year. An evening like this does not come often.",
       "next": "At breakfast, ask her about one of the photos before you drive to the airport, and set up a regular call so the conversation keeps going.",
       "close": "Some chances come only once or twice a year."
      },
      "half": {
       "label": "Sit with her, but keep your phone on the table and answer emails between photos",
       "impact": "Sitting down with her is a real gift, and she will be glad of it. But she can tell when half of you is at work, and the stories worth hearing usually come out only when someone is fully listening. An hour of full attention costs less than it feels like.",
       "next": "Put your phone in another room, sit back and ask her, “Who took this one?”",
       "close": "Presence counts most when it’s undivided."
      },
      "photos": {
       "label": "Close your email, put the phone away and say, “I’d love to. Show me”",
       "impact": "The inbox will still be there tomorrow, and most of it can wait a day. Your mother gets an evening she will remember, and you may hear stories nobody else can tell you. A psalm asks God to teach us to number our days so we can live them with wisdom.",
       "next": "Ask whether you can take pictures of a few of the photos, and put a call with her on your calendar for next month.",
       "close": "Your hours are a gift to spend on what lasts."
      }
     }
    }
   }
  },
  {
   "id": "steward-tent",
   "title": "Packing a wet tent",
   "place": "Campsite · Sunday morning",
   "verse": {
    "ref": "1 Corinthians 4:2",
    "usfm": "1CO.4.2"
   },
   "text": "The tent your family borrowed from the Okonkwos is soaked from last night’s rain and streaked with mud. Dad is loading the car fast. “Just roll it up,” he says. “We’ll get it back to them this week.” You remember Mrs. Okonkwo saying it was brand new.",
   "ask": "Dad is waiting by the car. What do you do?",
   "alt": "At a campsite, your dad talks with one hand out while you rub the back of your neck, uneasy.",
   "talk": "What have you borrowed lately? How did you give it back?",
   "adult": "dad",
   "scene": {
    "bg": "plain",
    "me": [
     "uneasy",
     "neck"
    ],
    "them": [
     [
      "dad",
      "neutral",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "roll",
     "kind": "risky",
     "act": "giveIn",
     "label": "Roll it up wet like Dad said and stuff it in the bag",
     "impact": "Dad is tired and everyone wants to get home, so this seems fine. But a wet tent left rolled up for days can grow mold and start to smell. The Okonkwos could get back a tent that is worse than the one they lent.",
     "next": "When you get home, ask Dad, “Can we set it up in the yard to dry before we give it back?”",
     "close": "Return things the way you would want them back."
    },
    {
     "id": "dry",
     "kind": "strong",
     "act": "ask",
     "label": "Say, “It’s the Okonkwos’ tent. Can we dry it at home before we give it back?”",
     "impact": "Dad is in a hurry, but you are asking for a small plan, not a big delay. Drying it at home keeps the tent like new. The Okonkwos get back exactly what they trusted your family with.",
     "next": "Offer to do the work yourself: hang it in the yard, brush off the mud, and fold it neatly.",
     "close": "Being trusted with something means caring for it well."
    },
    {
     "id": "wipe",
     "kind": "mixed",
     "act": "help",
     "label": "Wipe off the mud with a towel, then roll it up wet",
     "impact": "Wiping off the mud shows you care, and it does help. But the wet inside is still a problem. Rolled up for days, a damp tent can still get moldy.",
     "next": "At home, unroll it and hang it to dry. Tell Dad, “I’ll take care of it.”",
     "close": "Good care finishes the job."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your family borrowed a tent from the Okonkwos. Now it is wet from last night’s rain and muddy too. Dad is packing the car fast. “Just roll it up,” he says. You remember Mrs. Okonkwo saying it was brand new.",
     "ask": "Dad is waiting by the car. What do you do?",
     "talk": "What have you borrowed from someone? How did you give it back?",
     "choices": {
      "roll": {
       "label": "Roll it up wet like Dad said and stuff it in the bag",
       "impact": "Dad is tired, and everyone wants to go home. But a wet tent rolled up for days can get moldy and smelly. The Okonkwos might get back a ruined tent.",
       "next": "At home, ask Dad, “Can we set it up in the yard to dry?”",
       "close": "Give things back the way you got them."
      },
      "dry": {
       "label": "Say, “It’s the Okonkwos’ tent. Can we dry it at home first?”",
       "impact": "Dad is in a hurry, but this is a small plan. Drying it keeps the tent like new. The Okonkwos get back what they lent.",
       "next": "Offer to hang it up, brush off the mud, and fold it yourself.",
       "close": "When people trust you, take good care."
      },
      "wipe": {
       "label": "Wipe off the mud with a towel, then roll it up wet",
       "impact": "Wiping the mud helps, and it shows you care. But the inside is still wet. It can still get moldy.",
       "next": "At home, unroll it and hang it up. Tell Dad, “I’ll do it.”",
       "close": "Good care finishes the job."
      }
     }
    },
    "early": {
     "text": "You went camping. You used a tent from the Okonkwos. It rained. Now the tent is wet and muddy. Dad says, “Just roll it up.”",
     "ask": "Dad is packing the car. What do you do?",
     "talk": "What did you borrow once? How did you give it back?",
     "choices": {
      "roll": {
       "label": "Roll up the wet tent and put it away",
       "impact": "It is fast. But a wet tent can get yucky and smelly. That is not nice for the Okonkwos.",
       "next": "At home, ask Dad to help you dry it.",
       "close": "Give back things the way you got them."
      },
      "dry": {
       "label": "Ask, “Can we dry it at home first?”",
       "impact": "Dad says that is a good plan. You dry the tent at home. The Okonkwos get it back nice.",
       "next": "Help hang the tent up. Brush off the mud.",
       "close": "Take good care of borrowed things."
      },
      "wipe": {
       "label": "Wipe off the mud, then roll it up",
       "impact": "Wiping off mud helps. But the tent is still wet inside. It can still get yucky.",
       "next": "At home, help hang it up to dry.",
       "close": "Finish the job all the way."
      }
     }
    },
    "high": {
     "text": "You set up the camping trip and borrowed the tent from the Okonkwos yourself. Now it is soaked from last night’s storm and caked with mud along one side. Dad is loading the car fast to beat traffic. “Just roll it up. We’ll get it back to them this week,” he says. Mrs. Okonkwo mentioned it was new this summer.",
     "ask": "Dad is waiting by the car. What do you do?",
     "talk": "What have you borrowed recently, and how did you return it? What does being faithful with someone else’s things look like when it is inconvenient?",
     "choices": {
      "roll": {
       "label": "Roll it up wet like Dad said and deal with it later",
       "impact": "Dad wants to beat traffic, and arguing feels petty. But a wet tent rolled up for days is how you get mold, mildew smell and stains that never come out. You borrowed it, so the Okonkwos will connect whatever comes back to you.",
       "next": "As soon as you are home, set it up in the yard or garage to dry. Brush the mud off once it has dried, then fold it neatly.",
       "close": "Return things the way you would want them back."
      },
      "dry": {
       "label": "Say, “I borrowed this from the Okonkwos. Can we dry it out at home before I return it?”",
       "impact": "You are asking for a plan, not a delay, so Dad can still beat traffic. Taking ownership of the drying also takes it off his list. The Okonkwos get back exactly what they trusted you with, and your word stays good with them.",
       "next": "Set it up in the yard the moment you get home, brush off the mud, and return it with a thank-you.",
       "close": "Being trusted with something means caring for it well."
      },
      "wipe": {
       "label": "Wipe the mud off with a towel, then roll it up wet",
       "impact": "Wiping the mud shows you care, and it helps. But the real damage comes from moisture, and a tent rolled damp for days can mildew whether it looks clean or not. It is a half-finished fix for a problem you can see coming.",
       "next": "At home, unroll it right away and hang it up to dry. Tell Dad, “I’ve got it.”",
       "close": "Good care finishes the job."
      }
     }
    },
    "adult": {
     "text": "You borrowed the Okonkwos’ new tent for a weekend away with your dad. Now it is soaked from last night’s storm and caked with mud along one side. Dad is loading the car fast, eager to get home before dark. “Just roll it up,” he says. “You can drop it off this week.” You know how busy your week is.",
     "ask": "Dad is waiting by the car. What do you do?",
     "talk": "What has someone lent you recently, and how did it come back to them? What does faithfulness with someone else’s things look like when it is inconvenient?",
     "choices": {
      "roll": {
       "label": "Roll it up wet like Dad said and plan to deal with it later",
       "impact": "Dad is tired, the drive is long, and later sounds reasonable. But a wet tent rolled up for days can mildew, stain and smell, and your week is already packed. The Okonkwos could get back something worse than they lent.",
       "next": "Set it up to dry the night you get home, even if it is late. Return it clean, with a thank-you.",
       "close": "Return things the way you would want them back."
      },
      "dry": {
       "label": "Say, “It’s the Okonkwos’ tent. I’m going to dry it at home before I return it”",
       "impact": "You are not delaying the drive, just making a plan. Drying it at home protects something a neighbor trusted you with, and it costs one evening. The Okonkwos get back what they lent, and your word stays good with them.",
       "next": "Set it up in the yard or garage that night, brush off the mud once dry, and return it folded neatly.",
       "close": "Being trusted with something means caring for it well."
      },
      "wipe": {
       "label": "Wipe the mud off with a towel, then roll it up wet",
       "impact": "Wiping off the mud shows care, and it helps. But the real damage comes from moisture, and a tent rolled damp for days can mildew whether it looks clean or not. It fixes what you can see and leaves what you can’t.",
       "next": "At home, unroll it right away and hang it up to dry before anything else.",
       "close": "Good care finishes the job."
      }
     }
    }
   }
  },
  {
   "id": "steward-rain",
   "title": "Rain on the driveway",
   "place": "Living room · Sunday afternoon",
   "verse": {
    "ref": "Proverbs 27:23",
    "usfm": "PRO.27.23"
   },
   "text": "Your bike has been lying in the driveway for a week, and Dad has reminded you twice to put it away. Now you and your sister Nia are curled up on the couch reading, and rain starts tapping the window. The bike was a birthday present from Grandma.",
   "ask": "The rain is getting harder. What do you do?",
   "alt": "In a living room, your sister smiles over her book while you hold yours and glance toward the window.",
   "talk": "What is something you own that you could take better care of? Who gave it to you?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "hold",
     "book"
    ],
    "them": [
     [
      "k7",
      "smile",
      "hold",
      "book"
     ]
    ],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "stay",
     "kind": "risky",
     "act": "read",
     "label": "Keep reading and tell yourself a little rain won’t hurt it",
     "impact": "You are cozy, and the bike has been out all week anyway. But rain on a bike that sits outside rusts the chain and bolts a little more each time. Grandma’s gift slowly turns into something squeaky and stuck.",
     "next": "Go out now, even in the rain, and roll it into the garage. Dry the chain with an old towel.",
     "close": "A little care now saves a big fix later."
    },
    {
     "id": "nia",
     "kind": "mixed",
     "act": "ask",
     "label": "Ask Nia to run out and get it, since she’s closer to the door",
     "impact": "The bike gets inside, and that matters most. But it is your bike and your job, so Nia might feel used. Handing it off also means you skip building the habit yourself.",
     "next": "Thank Nia and offer to do one of her jobs. Tomorrow, put your bike away as soon as you get home.",
     "close": "The things you own are yours to care for."
    },
    {
     "id": "rescue",
     "kind": "strong",
     "act": "walk",
     "to": "solo",
     "label": "Put down your book, run out, and roll the bike into the garage",
     "impact": "It takes two minutes, and you get a little wet, but the bike stays dry. Taking care of what you have says thanks to Grandma and to God, who gives good things. Dad won’t have to remind you a third time, either.",
     "next": "Wipe down the chain, then pick one spot where the bike always goes. Ask Dad to show you how to oil it.",
     "close": "Taking care of your things is a way of saying thank you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your bike has been in the driveway for a week. Dad reminded you twice to put it away. Now you and your sister Nia are reading on the couch, and rain starts tapping the window. Grandma gave you that bike for your birthday.",
     "ask": "The rain is getting harder. What do you do?",
     "talk": "What do you own that you could take better care of? Who gave it to you?",
     "choices": {
      "stay": {
       "label": "Keep reading and tell yourself a little rain won’t hurt it",
       "impact": "The couch is cozy, and the bike has been out all week. But rain makes the chain rusty, a little more each time. Grandma’s gift gets squeaky and stuck.",
       "next": "Go out now and roll it into the garage. Dry the chain with an old towel.",
       "close": "A little care now saves a big fix later."
      },
      "nia": {
       "label": "Ask Nia to get it, since she’s closer to the door",
       "impact": "The bike gets inside, and that is good. But it is your bike and your job. Nia might feel like you used her.",
       "next": "Thank Nia and do one of her jobs. Tomorrow, put your bike away right when you get home.",
       "close": "Your things are yours to care for."
      },
      "rescue": {
       "label": "Put down your book, run out, and roll the bike into the garage",
       "impact": "It takes two minutes, and you get a little wet. But the bike stays dry. Caring for it says thanks to Grandma and to God.",
       "next": "Wipe the chain dry. Pick one spot where your bike always goes.",
       "close": "Taking care of your things is a way to say thank you."
      }
     }
    },
    "early": {
     "text": "Your bike is out in the driveway. Dad asked you to put it away. Now it is raining. You and your sister Nia are reading on the couch.",
     "ask": "It is raining on your bike. What do you do?",
     "talk": "What toy or thing do you take good care of?",
     "choices": {
      "stay": {
       "label": "Keep reading and leave the bike out",
       "impact": "The couch is cozy. But rain makes bikes rusty. Then the bike gets squeaky.",
       "next": "Go get the bike now. Put it in the garage.",
       "close": "Take care of your things."
      },
      "nia": {
       "label": "Ask Nia to go get your bike",
       "impact": "The bike gets inside. That is good. But it is your bike, not Nia’s.",
       "next": "Say thank you to Nia. Next time, do it yourself.",
       "close": "Your things are yours to care for."
      },
      "rescue": {
       "label": "Run out and put the bike away",
       "impact": "You get a little wet. But your bike stays dry. Grandma would be glad.",
       "next": "Pick one spot for your bike every day.",
       "close": "Caring for your things says thank you."
      }
     }
    },
    "high": {
     "title": "Windows down in the rain",
     "place": "Living room · Sunday afternoon",
     "text": "You and your sister Nia share the used car Grandma helped you both buy. You drove it home this afternoon and left the windows down, and now you and Nia are on the couch with your books as rain starts drumming on the roof. The car is parked at the far end of the driveway, and the couch is very warm.",
     "ask": "The rain is picking up. What do you do?",
     "talk": "What do you own, or share, that you tend to take for granted? What would caring for it as a gift from God look like?",
     "choices": {
      "stay": {
       "label": "Keep reading and tell yourself a little rain won’t do much",
       "impact": "You are comfortable, and it feels like a small thing. But wet seats and carpet can stay damp for days and start to smell, and the inside of a car is hard to dry. You are also sharing the consequences with Nia, who did nothing wrong.",
       "next": "Go now, close the windows, and lay towels on the seats. Tell Nia it was your mistake.",
       "close": "A little care now saves a big fix later."
      },
      "nia": {
       "label": "Ask Nia to run out and close the windows, since she’s nearer the door",
       "impact": "The windows get closed, which is the main thing. But you left them down, so handing it off puts your job on someone else. Nia might do it once, but it chips away at how fair sharing the car feels.",
       "next": "Thank her, and offer to fill the tank or clean the car this week. Then start checking the windows every time you park.",
       "close": "What you own, or share, is yours to care for."
      },
      "rescue": {
       "label": "Put down your book, grab the keys, and run out to close the windows",
       "impact": "It costs you two minutes and a damp shirt, and it saves the car from a soggy week. Caring for what you have is a way of thanking the people who helped you get it, and God, who gives good things. Nia also sees you take responsibility.",
       "next": "Lay a towel on the wet seat, then make checking the windows part of how you park.",
       "close": "Taking care of what you have is a way of saying thank you."
      }
     }
    },
    "adult": {
     "title": "Tools on the porch",
     "place": "Living room · Sunday afternoon",
     "text": "Your good power tools have been sitting on the back porch since last weekend’s project. You meant to put them away. Now you and your sister Nia are on the couch with coffee and books, and rain starts drumming on the porch roof. The wind is blowing it sideways. Most of those tools were gifts from Grandma over the years.",
     "ask": "The rain is picking up. What do you do?",
     "talk": "What do you own that you tend to take for granted? What would caring for it as something entrusted to you by God look like?",
     "choices": {
      "stay": {
       "label": "Stay on the couch and tell yourself the porch roof will cover them",
       "impact": "You are comfortable, and it might be fine. But blowing rain and damp air rust blades and get into motors, and the damage often shows up later. Tools that could last decades start to wear out early.",
       "next": "Go now, carry them in, and wipe them dry. Pick one shelf in the garage where they always go back.",
       "close": "A little care now saves a big fix later."
      },
      "nia": {
       "label": "Ask Nia to grab them, since she’s closer to the back door",
       "impact": "The tools get inside, which matters most. But they are your tools and your loose end, and Nia is your guest. Handing it off also means you skip the habit that would have prevented this.",
       "next": "Thank Nia, then go wipe the tools down yourself. Next project, clean up the same day.",
       "close": "The things you own are yours to care for."
      },
      "rescue": {
       "label": "Set down your coffee, head out, and carry the tools inside",
       "impact": "It costs a few minutes and a wet sleeve, and it protects tools that could last for years. Caring for what you have honors the people who gave it and God, who gives good things. Nia also gets her afternoon back without being asked.",
       "next": "Wipe them down and put them on one shelf where they always go back. Finish the cleanup with every project.",
       "close": "Taking care of what you have is a way of saying thank you."
      }
     }
    }
   }
  }
 ]
});
