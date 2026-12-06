/* ChoiceLabs — Boundaries and saying no (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js boundaries */
CRData.pack({
 "topic": "boundaries",
 "scenarios": [
  {
   "id": "boundaries-tickle",
   "title": "Tickled too long",
   "place": "Living room · Sunday afternoon",
   "text": "Your brother Rafael, who is fourteen, pins you on the couch and starts tickling. It was funny for a few seconds. Now your sides ache, you can hardly catch your breath, and he keeps going because you’re still laughing. “Say uncle!” he says, grinning.",
   "ask": "He won’t let up. What do you do?",
   "alt": "In a living room, your grinning older brother reaches toward you while you hold up a hand to stop him.",
   "talk": "Has anyone ever kept going after you said stop because you were laughing? How can you make your no clear?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "firm",
     "stop"
    ],
    "them": [
     [
      "k2",
      "laugh",
      "reach"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "shove",
     "kind": "risky",
     "act": "yell",
     "label": "Yell, “Get off me!” and shove him away as hard as you can",
     "impact": "Being held down when you want out is an awful feeling, so fighting back makes sense. But a hard shove can turn tickling into a real fight, and someone could get bumped or hurt. Rafael may also think it’s still part of the game.",
     "next": "Once you’re free, stand up and say it plainly: “I’m not playing. Don’t tickle me when I say stop.” If he keeps doing it, get Mom.",
     "close": "A clear, calm stop is stronger than a shove."
    },
    {
     "id": "clear",
     "kind": "strong",
     "act": "calm",
     "label": "Stop laughing, look right at him, and say, “Stop. I’m not playing. I don’t like it anymore.”",
     "impact": "Laughing can make your stop sound like part of the game. A flat voice and steady eyes tell Rafael this is real. Most people back off once they can tell you mean it, and he learns where your line is.",
     "next": "Later, when you’re both calm, tell him, “Tickling is fine sometimes, but when I say stop, I need you to stop.” If he doesn’t listen, ask Mom to help.",
     "close": "Your no counts, even when you’re laughing."
    },
    {
     "id": "escape",
     "kind": "mixed",
     "act": "walk",
     "label": "Wriggle free, run to your room, and shut the door",
     "impact": "Getting yourself out of a moment that feels bad is smart. But Rafael may think it was all a fun chase and try it again tomorrow. He still hasn’t heard from you that it went too far.",
     "next": "When things settle, find him and say, “That was too much. When I say stop, stop.” Ask Mom to back you up if he doesn’t.",
     "close": "Getting away is a start. Saying why makes it stick."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your big brother Rafael is fourteen. He pins you on the couch and starts tickling. It was funny at first. Now your sides hurt and it’s hard to breathe. He keeps going because you’re still laughing.",
     "ask": "He won’t stop. What do you do?",
     "talk": "Has anyone kept going after you said stop? How can you make your no clear?",
     "choices": {
      "shove": {
       "label": "Yell, “Get off me!” and shove him away hard",
       "impact": "Wanting out fast makes sense. But a hard shove can turn tickling into a real fight. Rafael may also think you’re still playing.",
       "next": "Once you’re free, say it clearly: “I’m not playing. Stop when I say stop.” If he keeps going, get Mom.",
       "close": "A calm, clear stop works better than a shove."
      },
      "clear": {
       "label": "Stop laughing, look at him, and say, “Stop. I’m not playing.”",
       "impact": "When you laugh, your stop can sound like part of the game. A serious voice tells Rafael you mean it. Most people stop when they can tell.",
       "next": "Later, tell him, “When I say stop, I need you to stop.” If he doesn’t listen, ask Mom for help.",
       "close": "Your no counts, even when you’re laughing."
      },
      "escape": {
       "label": "Wriggle free, run to your room, and shut the door",
       "impact": "Getting away from something that feels bad is smart. But Rafael may think it was a fun chase. He still doesn’t know it went too far.",
       "next": "When things are calm, tell him, “That was too much. When I say stop, stop.”",
       "close": "Getting away is a start. Saying why helps more."
      }
     }
    },
    "early": {
     "text": "Your big brother Rafael is tickling you. It was fun at first. Now your tummy hurts. You are laughing, but you want him to stop.",
     "ask": "He keeps going. What do you do?",
     "talk": "What can you say when a game is too much?",
     "choices": {
      "shove": {
       "label": "Yell, “Get off!” and push him hard",
       "impact": "You want out. That makes sense. But a hard push can start a fight. Someone could get hurt.",
       "next": "Say, “I am not playing. Please stop.” Get Mom if he keeps going.",
       "close": "Use a big, clear word. Stop."
      },
      "clear": {
       "label": "Look at him. Say, “Stop. I mean it.”",
       "impact": "Your face and voice show you mean it. Rafael can tell it is not a game. He will most likely stop.",
       "next": "Later, say, “Please stop when I say stop.” Mom can help too.",
       "close": "Your body is yours. Your stop counts."
      },
      "escape": {
       "label": "Wiggle away and run to your room",
       "impact": "Getting away is smart. But Rafael thinks it was a fun game. He may do it again.",
       "next": "Later, tell him, “That was too much. Stop when I say stop.”",
       "close": "Use your words too."
      }
     }
    }
   }
  },
  {
   "id": "boundaries-hug",
   "title": "Grandma’s big squeeze",
   "place": "Front hallway · Saturday morning",
   "text": "Grandma has flown in, and it’s been over a year since you saw her. She drops her bag and opens her arms wide. “Come here and give me a great big squeeze!” You love her, but right now you feel shy and stiff, and a big hug feels like too much.",
   "ask": "Grandma’s arms are open. What do you do?",
   "alt": "In a front hallway, Grandma happily holds her arms out while Dad smiles nearby, and you hug your own arms.",
   "talk": "How do you like to say hello to family you haven’t seen in a while? Who could help you tell them?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "hug"
    ],
    "them": [
     [
      "grandma",
      "happy",
      "reach"
     ],
     [
      "dad",
      "smile",
      "down"
     ]
    ],
    "extra": "heart"
   },
   "choices": [
    {
     "id": "stiff",
     "kind": "mixed",
     "act": "giveIn",
     "to": 0,
     "label": "Walk over and let her hug you, keeping your arms stiff at your sides",
     "impact": "You didn’t want to hurt Grandma’s feelings, and that’s caring. But your body was saying “not yet,” and you went along anyway. She may never know you’d have liked a different hello, so the shy feeling stays stuck.",
     "next": "Next time, try saying first, “Can we start with a high five? I’m feeling a little shy.” A loving grandma will usually be glad you told her.",
     "close": "Being kind to others doesn’t mean ignoring how you feel."
    },
    {
     "id": "duck",
     "kind": "risky",
     "act": "hide",
     "to": 1,
     "label": "Duck behind Dad and stay there until she heads into the kitchen",
     "impact": "Hiding when you feel shy is very normal. But Grandma came a long way, and she might think you’re upset with her. The longer you hide, the harder that first hello can feel.",
     "next": "Peek out and say, “Hi, Grandma. I’m feeling shy. Can I give you a high five for now?” Dad can help you say it.",
     "close": "A small hello is better than no hello."
    },
    {
     "id": "wave",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Smile and say, “Hi, Grandma! Can I give you a high five first? I’m feeling a little shy.”",
     "impact": "You greeted her warmly and told the truth about your shy feeling. Most grandmas are happy with any hello from someone they love. You also got to pick a greeting that feels right, and a hug can come later if you want it.",
     "next": "Stay near her and ask about her trip. Once you feel more like yourself, you can decide about a hug, or not.",
     "close": "You get to choose how you say hello."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma has flown in to visit. You haven’t seen her in over a year. She opens her arms wide. “Come give me a big squeeze!” You love her, but right now you feel shy, and a big hug feels like too much.",
     "ask": "Grandma’s arms are open. What do you do?",
     "talk": "How do you like to say hello to family you haven’t seen in a while?",
     "choices": {
      "stiff": {
       "label": "Let her hug you, with your arms stiff at your sides",
       "impact": "You didn’t want to hurt Grandma’s feelings. That’s caring. But you went along even though you weren’t ready, and the shy feeling stays stuck.",
       "next": "Next time, try, “Can we start with a high five? I feel a little shy.” Most grandmas are glad you said so.",
       "close": "You can be kind and still listen to yourself."
      },
      "duck": {
       "label": "Duck behind Dad and stay there",
       "impact": "Hiding when you feel shy is normal. But Grandma came a long way. She might think you are upset with her.",
       "next": "Peek out and say, “Hi, Grandma! I’m shy. Can I give you a high five for now?”",
       "close": "A small hello is better than no hello."
      },
      "wave": {
       "label": "Say, “Hi, Grandma! Can I give you a high five first? I feel shy.”",
       "impact": "You said hello warmly and told her how you feel. Most grandmas are happy with any hello. You picked a greeting that feels right, and a hug can come later.",
       "next": "Stay close and ask about her trip. When you feel ready, you can decide about a hug.",
       "close": "You get to choose how you say hello."
      }
     }
    },
    "early": {
     "text": "Grandma is here! You have not seen her in a long time. She opens her arms. “Come give me a big hug!” You feel shy.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "How do you like to say hi to family?",
     "choices": {
      "stiff": {
       "label": "Hug her, but stand stiff",
       "impact": "You did not want Grandma to feel sad. That is kind. But you were not ready. You still feel shy.",
       "next": "Next time, say, “Can I give you a high five?”",
       "close": "Be kind to Grandma and to you."
      },
      "duck": {
       "label": "Hide behind Dad",
       "impact": "Feeling shy is okay. But Grandma came a long way. She may think you are mad.",
       "next": "Peek out and say, “Hi, Grandma! High five?”",
       "close": "A small hello is still a hello."
      },
      "wave": {
       "label": "Say, “Hi, Grandma! Can we do a high five?”",
       "impact": "You say hi in a way that feels right. Grandma is happy to see you. A hug can wait.",
       "next": "Sit by her. Ask about her trip.",
       "close": "You can pick how you say hello."
      }
     }
    }
   }
  },
  {
   "id": "boundaries-sketchbook",
   "title": "Pages flipping at lunch",
   "place": "Cafeteria · lunch",
   "text": "You leave your sketchbook on the lunch table to grab a napkin. When you come back, Imani is holding up your comic for the whole table. “Wait, you drew all of these?” A couple of kids lean in. Your ears burn, because some of those pages were just for you.",
   "ask": "Everyone is looking at your drawings. What do you do?",
   "alt": "In a cafeteria, a curious friend holds up a book at the table while you raise a hand to stop her.",
   "talk": "Which of your things feel private to you? How do you let people know without starting a fight?",
   "scene": {
    "bg": "cafe",
    "me": [
     "embarrassed",
     "stop"
    ],
    "them": [
     [
      "k7",
      "curious",
      "hold",
      "book"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "back",
     "kind": "strong",
     "act": "calm",
     "label": "Hold out your hand and say, “Can I have that back? Some of those pages are private.”",
     "impact": "You said what you needed without making Imani feel attacked. She was probably just curious and impressed, so a calm request gives her an easy way to hand it over. You also get to choose which drawings you share and when.",
     "next": "If you want, show her a page you’re proud of: “You can see this one.” Next time, tuck the sketchbook in your bag when you step away.",
     "close": "Something can be yours to share, or yours to keep."
    },
    {
     "id": "grab",
     "kind": "risky",
     "act": "grab",
     "label": "Snatch it out of her hands and say, “That’s mine. Don’t touch it!”",
     "impact": "Your private pages were out in the open, so wanting them back fast makes sense. But snatching can rip a page and makes the whole table wonder what you’re hiding. Imani may feel embarrassed in front of everyone too.",
     "next": "Try a reset: “Sorry I grabbed it. Some pages are private. Next time, please ask first.”",
     "close": "You can protect your things without a tug-of-war."
    },
    {
     "id": "laugh",
     "kind": "mixed",
     "act": "silent",
     "label": "Laugh along, sit down, and hope she gets bored and closes it",
     "impact": "Staying cool in front of the table takes effort. But Imani has no idea those pages matter to you, so she might keep flipping or show more people. You end up feeling exposed and saying nothing.",
     "next": "It’s not too late to speak up: “Hey, can I have it back? I like to choose which pages I show.”",
     "close": "People can’t respect a line they can’t see."
    }
   ],
   "levels": {
    "upper": {
     "text": "You leave your sketchbook on the lunch table for a minute. When you come back, Imani is flipping through it. She holds up your comic for the whole table. “You drew all these?” Your ears burn. Some pages were just for you.",
     "ask": "Everyone is looking. What do you do?",
     "talk": "Which of your things feel private? How can you tell people kindly?",
     "choices": {
      "back": {
       "label": "Hold out your hand and say, “Can I have that back? Some pages are private.”",
       "impact": "Imani was probably just curious. A calm voice gives her an easy way to hand it back. You also get to pick which drawings you share.",
       "next": "You could show her one you like: “You can see this one.” Next time, keep it in your bag.",
       "close": "Your things can be yours to share or yours to keep."
      },
      "grab": {
       "label": "Snatch it back and say, “That’s mine. Don’t touch it!”",
       "impact": "Wanting it back fast makes sense. But grabbing could rip a page. Imani may feel embarrassed in front of everyone.",
       "next": "Try again: “Sorry I grabbed. Some pages are private. Please ask first next time.”",
       "close": "You can protect your things without a tug-of-war."
      },
      "laugh": {
       "label": "Laugh along and wait for her to close it",
       "impact": "Staying calm is hard. But Imani doesn’t know those pages matter to you. She may keep showing them to people.",
       "next": "Speak up now: “Can I have it back? I like to choose what I show.”",
       "close": "People can’t see your line unless you show them."
      }
     }
    },
    "early": {
     "title": "My drawing book",
     "text": "At lunch, you leave your drawing book on the table. Imani picks it up. She shows your pictures to everyone. Some were just for you. Your face gets hot.",
     "ask": "Imani is showing your pictures. What do you do?",
     "talk": "What things are just yours? What can you say?",
     "choices": {
      "back": {
       "label": "Say, “Can I have it back, please?”",
       "impact": "Imani was just curious. You ask in a calm voice. It is easy for her to give it back.",
       "next": "Show her one page you like. Say, “You can see this one.”",
       "close": "You can choose what to share."
      },
      "grab": {
       "label": "Grab it and yell, “That’s mine!”",
       "impact": "You want it back. That makes sense. But grabbing can rip a page. Imani may feel sad.",
       "next": "Say, “Sorry I grabbed. Please ask first.”",
       "close": "Ask for it back. Don’t pull."
      },
      "laugh": {
       "label": "Laugh and say nothing",
       "impact": "You stay calm. But Imani does not know you mind. She keeps showing it.",
       "next": "Say, “Please give it back. Some pages are just for me.”",
       "close": "Tell people what you need."
      }
     }
    }
   }
  },
  {
   "id": "boundaries-castle",
   "title": "The castle on the shelf",
   "place": "Your bedroom · after dinner",
   "text": "You spent all week building a huge brick castle, and it’s finally done on your shelf. Your brother Bodhi, who is five, wanders in and reaches for the tallest tower. “Can I play with it? I’ll be careful!” You’ve seen what his careful looks like.",
   "ask": "His hand is almost on the tower. What do you say?",
   "alt": "In a bedroom at night, your little brother reaches out hopefully while you stop and think about what to say.",
   "talk": "What is something of yours that is hard to share? How could you share in a different way?",
   "scene": {
    "bg": "room",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k5",
      "hopeful",
      "reach"
     ]
    ]
   },
   "choices": [
    {
     "id": "fine",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Say, “Okay, fine,” and hand him the castle, even though your stomach drops",
     "impact": "Letting him play is generous, and he’ll be thrilled. But you said yes when you meant no. If a tower snaps off, you might end up angry at him for something you agreed to.",
     "next": "It’s okay to change your answer kindly: “Actually, the castle stays on the shelf. Let’s build you your own.”",
     "close": "A yes you don’t mean can turn into a grumpy later."
    },
    {
     "id": "bin",
     "kind": "strong",
     "act": "share",
     "label": "Say, “The castle stays on the shelf. But here’s my extra bin. Want to build one with me?”",
     "impact": "You protected something you worked hard on and still gave Bodhi what he really wanted, which is time with you. A clear no plus a real yes is easier for a little kid to accept than a no by itself.",
     "next": "Sit with him for ten minutes and build. Then let him set his tower on the shelf next to yours.",
     "close": "Saying no to one thing can leave room to say yes to another."
    },
    {
     "id": "out",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “No! Get out of my room!” and shut the door",
     "impact": "Protecting a week of work makes complete sense. But Bodhi is five, and a shut door tells him he’s in trouble without telling him why. He may cry, and he’ll probably keep coming back for that tower.",
     "next": "Open the door and try again: “Sorry I yelled. The castle is just for looking. Want to build your own with me?”",
     "close": "A firm no can still be a kind one."
    }
   ],
   "levels": {
    "upper": {
     "text": "You spent all week building a big castle out of building bricks. It’s finally done and sitting on your shelf. Your little brother Bodhi, who is five, reaches for the tallest tower. “Can I play with it? I’ll be careful!”",
     "ask": "His hand is almost on it. What do you say?",
     "talk": "What is something that’s hard for you to share? How could you share in a different way?",
     "choices": {
      "fine": {
       "label": "Say, “Okay, fine,” and hand it over, even though you don’t want to",
       "impact": "Letting him play is generous. But you said yes when you meant no. If a tower breaks, you may get mad at him for something you agreed to.",
       "next": "You can change your answer kindly: “Actually, the castle stays up. Let’s build you your own.”",
       "close": "A yes you don’t mean can turn grumpy later."
      },
      "bin": {
       "label": "Say, “The castle stays up. Want to build one with me from my extra bin?”",
       "impact": "You kept your castle safe. You also gave Bodhi what he really wanted, which is time with you. A no plus a yes is easier for a little kid.",
       "next": "Build with him for ten minutes. Then put his tower next to yours.",
       "close": "A no to one thing can leave room for a yes."
      },
      "out": {
       "label": "Say, “No! Get out of my room!” and shut the door",
       "impact": "Keeping your castle safe makes sense. But Bodhi is five. A shut door tells him he’s in trouble, but not why. He’ll probably keep trying.",
       "next": "Open the door. “Sorry I yelled. The castle is for looking. Want to build your own?”",
       "close": "A firm no can still be a kind no."
      }
     }
    },
    "early": {
     "title": "My block castle",
     "place": "Your room · after dinner",
     "text": "You built a big block castle. It took a long time. Your little brother Bodhi wants to play with it. He reaches for the top.",
     "ask": "What do you say to Bodhi?",
     "talk": "What is hard for you to share?",
     "choices": {
      "fine": {
       "label": "Say, “Okay,” but you feel worried",
       "impact": "That is kind. But you did not want to say yes. If it breaks, you may get mad.",
       "next": "Say, “Wait. Let’s build you your own castle.”",
       "close": "Say yes when you mean yes."
      },
      "bin": {
       "label": "Say, “Not this one. Let’s build you one!”",
       "impact": "Your castle stays safe. Bodhi gets to play with you. He is happy to build together.",
       "next": "Get out more blocks. Build next to him.",
       "close": "No to one thing. Yes to another."
      },
      "out": {
       "label": "Yell, “No! Get out!”",
       "impact": "You want your castle safe. That makes sense. But Bodhi feels sad. He does not know why.",
       "next": "Say, “Sorry I yelled. Let’s build you one.”",
       "close": "You can say no in a kind way."
      }
     }
    }
   }
  },
  {
   "id": "boundaries-pillow",
   "title": "One more round?",
   "place": "A friend’s living room · Saturday",
   "text": "You and Kenji have been having a pillow fight in his living room for twenty minutes, and it’s the most fun you’ve had all week. Kenji flops onto the rug, still laughing. “Okay, okay, I’m done.” You’re not done at all. You’ve got a pillow ready, and he’s wide open.",
   "ask": "Kenji said he’s done. What do you do?",
   "alt": "In a living room, your friend laughs with one hand up to stop the game while you pause to think.",
   "talk": "How can you tell when someone really wants to stop, even if they’re smiling? How does it feel when someone listens to your stop?",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k9",
      "laugh",
      "stop"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "check",
     "kind": "strong",
     "act": "ask",
     "label": "Drop the pillow and ask, “Done for real? Want to do something else?”",
     "impact": "Kenji was laughing, so it might not seem like he meant it. Checking tells him you heard him, and he gets to decide. Friends who stop when you say stop are the ones people want to play with again.",
     "next": "If he’s done, pick something calmer together, like a snack or a card game. Next time, agree on a stop word before you start.",
     "close": "Listening to a stop is part of playing fair."
    },
    {
     "id": "sulk",
     "kind": "mixed",
     "act": "ignore",
     "label": "Stop, but toss the pillow down and mutter, “You’re no fun”",
     "impact": "You did stop, and that matters. But the grumble makes Kenji feel bad for saying what he needed. Next time he might keep playing longer than he wants so you won’t be annoyed.",
     "next": "Fix it fast: “Sorry, that was grumpy. That was really fun. Want to get a snack?”",
     "close": "Stopping is good. Stopping kindly is better."
    },
    {
     "id": "again",
     "kind": "risky",
     "act": "grab",
     "label": "Grab the pillow, shout, “One more round!” and swing anyway",
     "impact": "You’re having a blast and want it to keep going, which is easy to understand. But Kenji said he was done. Swinging anyway turns his fun into feeling ignored, and he may not want to play rough games with you again.",
     "next": "Put it down and say, “Sorry, you said you were done. What do you want to do now?”",
     "close": "A game is only fun if both people want to be in it."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Kenji are having a pillow fight at his house. It’s so much fun. Kenji flops on the rug, still laughing. “Okay, okay, I’m done.” But you’re not done. You have a pillow ready.",
     "ask": "Kenji says he’s done. What do you do?",
     "talk": "How can you tell when someone wants to stop, even if they’re smiling?",
     "choices": {
      "check": {
       "label": "Put the pillow down and ask, “Done for real? Want to play something else?”",
       "impact": "Kenji was laughing, so it was hard to tell. Asking shows you heard him. Friends who listen to a stop are fun to play with again.",
       "next": "Pick something calmer together, like a snack or a card game. Next time, agree on a stop word first.",
       "close": "Listening to a stop is part of playing fair."
      },
      "sulk": {
       "label": "Stop, but throw the pillow down and say, “You’re no fun”",
       "impact": "You did stop, and that matters. But now Kenji feels bad for saying what he needed. Next time he may not tell you.",
       "next": "Say, “Sorry, that was grumpy. That was fun. Want a snack?”",
       "close": "Stopping is good. Stopping kindly is better."
      },
      "again": {
       "label": "Yell, “One more round!” and swing the pillow anyway",
       "impact": "You’re having fun, so wanting more is normal. But Kenji said he was done. Now he feels like you didn’t listen.",
       "next": "Put it down. “Sorry, you said you were done. What do you want to do?”",
       "close": "A game is only fun if both people want to play."
      }
     }
    },
    "early": {
     "text": "You and Kenji have a pillow fight. It is so fun! Kenji sits down. He is laughing. He says, “I’m done.” You want to keep going.",
     "ask": "Kenji says he is done. What do you do?",
     "talk": "How do you know when a friend wants to stop?",
     "choices": {
      "check": {
       "label": "Put it down. Ask, “Want to play something else?”",
       "impact": "You heard Kenji. He knows you listen. Now you can find a new game.",
       "next": "Get a snack or a puzzle together.",
       "close": "When a friend says stop, you stop."
      },
      "sulk": {
       "label": "Stop, but say, “You’re no fun”",
       "impact": "You stopped. That is good. But now Kenji feels bad.",
       "next": "Say, “Sorry. That was fun. Want a snack?”",
       "close": "Stop in a kind way."
      },
      "again": {
       "label": "Swing the pillow one more time",
       "impact": "You want to keep playing. That is normal. But Kenji said he is done. He feels like you did not listen.",
       "next": "Say, “Sorry. You said done. What do you want to do?”",
       "close": "Fun is fun when you both want it."
      }
     }
    }
   }
  },
  {
   "id": "boundaries-dance",
   "title": "The birthday dance line",
   "place": "The park · a cousin’s birthday party",
   "text": "At a birthday party in the park, the music gets loud and everyone starts a group dance on the grass. Your cousin Zara grabs your arm and tugs. “Come on! Everybody’s doing it!” You don’t feel like dancing in front of all these people. You’d rather watch and clap.",
   "ask": "Zara is still pulling your arm. What do you say?",
   "alt": "In a park, your cousin happily reaches for your arm while you stand still with your arms crossed.",
   "talk": "Have you ever been pushed to join something you didn’t want to do? What words helped, or could have helped?",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "crossed"
    ],
    "them": [
     [
      "k10",
      "happy",
      "reach"
     ]
    ]
   },
   "choices": [
    {
     "id": "along",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Let her pull you in and shuffle around, wishing the song would end",
     "impact": "Joining in keeps the party smooth, and Zara is happy. But you’re miserable the whole time, and she learns that pulling harder gets a yes. At the next party, she’ll probably pull again.",
     "next": "When the song ends, tell her, “Dancing isn’t really my thing. Next time I’ll be your cheering section.”",
     "close": "Going along to be nice still costs you something."
    },
    {
     "id": "storm",
     "kind": "risky",
     "act": "walk",
     "label": "Yank your arm back, snap, “Stop pulling me!” and stomp off to the picnic table",
     "impact": "Being tugged after you’ve made up your mind is frustrating, and wanting space makes sense. But snapping and leaving can make Zara feel embarrassed at her own party. It also means you miss the fun part.",
     "next": "Head back and say, “Sorry I snapped. I just don’t like dancing in front of people. I’ll clap for you.”",
     "close": "You can say no and still stay part of the party."
    },
    {
     "id": "cheer",
     "kind": "strong",
     "act": "refuse",
     "label": "Stay put and say, “No thanks, I’m not dancing. But I’ll be the loudest cheerer here!”",
     "impact": "You were clear and friendly at the same time. Zara gets a real answer instead of a maybe, and you still join the fun your own way. Most people stop pulling once they hear a no that sounds calm and sure.",
     "next": "If she tugs again, repeat it in the same easy voice: “Still no, but I’m cheering.” Then clap like you mean it.",
     "close": "A no can be friendly and still mean no."
    }
   ],
   "levels": {
    "upper": {
     "text": "At your cousin’s birthday party in the park, everyone starts a big group dance. Your cousin Zara grabs your arm. “Come on! Everybody’s doing it!” You don’t want to dance in front of all these people. You’d rather watch.",
     "ask": "Zara is still pulling. What do you say?",
     "talk": "Has anyone pushed you to join something you didn’t want to do? What could you say?",
     "choices": {
      "along": {
       "label": "Let her pull you in and shuffle around until the song ends",
       "impact": "Zara is happy, and the party keeps going. But you feel miserable. And Zara learns that pulling harder gets a yes.",
       "next": "After the song, say, “Dancing isn’t my thing. Next time I’ll cheer for you.”",
       "close": "Going along to be nice still costs you something."
      },
      "storm": {
       "label": "Yank your arm away, yell, “Stop pulling me!” and stomp off",
       "impact": "Being pulled is frustrating, so wanting space makes sense. But Zara may feel embarrassed at her own party. And you miss the fun.",
       "next": "Go back and say, “Sorry I yelled. I don’t like dancing, but I’ll clap for you.”",
       "close": "You can say no and still join the party."
      },
      "cheer": {
       "label": "Say, “No thanks, I’m not dancing. But I’ll cheer the loudest!”",
       "impact": "You were clear and friendly. Zara gets a real answer, and you still join the fun your own way. Most people stop pulling when a no sounds calm and sure.",
       "next": "If she pulls again, say it the same way: “Still no, but I’m cheering!”",
       "close": "A no can be friendly and still mean no."
      }
     }
    },
    "early": {
     "text": "It is your cousin Zara’s party at the park. Everyone starts to dance. Zara pulls your arm. “Come dance!” You do not want to. You want to watch.",
     "ask": "What do you say to Zara?",
     "talk": "What can you say when you don’t want to join in?",
     "choices": {
      "along": {
       "label": "Dance, but feel sad the whole time",
       "impact": "Zara is happy. But you feel sad. She does not know you did not want to.",
       "next": "Later, say, “I don’t like dancing. I like to clap.”",
       "close": "Tell people what you like."
      },
      "storm": {
       "label": "Yell, “Stop it!” and run off",
       "impact": "Being pulled is not fun. But yelling makes Zara feel bad. It is her party.",
       "next": "Go back. Say, “Sorry I yelled. I will clap for you.”",
       "close": "You can say no and still have fun."
      },
      "cheer": {
       "label": "Say, “No thanks. I will clap for you!”",
       "impact": "You say no in a kind way. Zara knows what you want. You still get to have fun.",
       "next": "Clap and cheer for everyone.",
       "close": "A kind no is still a no."
      }
     }
    }
   }
  },
  {
   "id": "boundaries-markers",
   "title": "Borrowed without asking",
   "place": "Art class · Tuesday",
   "text": "Your table partner Kofi keeps reaching into your pencil case during art. First your good eraser, then your blue marker, and now he’s using your favorite gel pen without even looking up. Your jaw tightens every time his hand reaches over.",
   "ask": "Kofi reaches over again. What do you do?",
   "alt": "In a classroom, your table partner reaches across for a pencil while you hold one hand out to talk to him.",
   "talk": "What do you do when people use your things without asking? How do you like people to ask you?",
   "scene": {
    "bg": "classroom",
    "me": [
     "annoyed",
     "half"
    ],
    "them": [
     [
      "k11",
      "neutral",
      "reach",
      "pencil"
     ]
    ]
   },
   "choices": [
    {
     "id": "snap",
     "kind": "risky",
     "act": "yell",
     "label": "Slap your hand on the pencil case and say, “Get your own stuff!”",
     "impact": "It’s frustrating to watch your things get used up, and you’ve been patient. But a loud snap in the middle of class could get you both in trouble. Kofi might also feel embarrassed and go quiet instead of changing.",
     "next": "Try again more calmly: “Sorry I snapped. I don’t mind sharing, but please ask me first.”",
     "close": "You can protect your things without making a scene."
    },
    {
     "id": "askfirst",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Hey Kofi, please ask before you take my stuff. I’ll usually say yes.”",
     "impact": "You named the problem and kept the door open. Kofi may not have realized it bothered you, and now he knows exactly what to do. Most people are fine with a simple rule like “ask first” when it’s said kindly.",
     "next": "When he asks, say yes when you can, and “Not that one, but you can use this” when you can’t. It shows the rule is fair.",
     "close": "Asking first is a small rule that saves a lot of grumbling."
    },
    {
     "id": "stash",
     "kind": "mixed",
     "act": "silent",
     "label": "Say nothing, but slide your pencil case into your desk where he can’t reach",
     "impact": "Keeping your things safe without a fight is a calm move. But Kofi never hears why, so he might think you’re mad at him, or just start reaching into someone else’s things. The real problem never gets talked about.",
     "next": "Bring it back out and say, “I’ll share, but ask me first, okay?”",
     "close": "Hiding a problem is not the same as solving it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your table partner Kofi keeps reaching into your pencil case during art. First your eraser, then your blue marker. Now he’s using your favorite gel pen without asking. Your jaw feels tight every time he reaches over.",
     "ask": "Kofi reaches over again. What do you do?",
     "talk": "How do you feel when people use your things without asking? What could you say?",
     "choices": {
      "snap": {
       "label": "Slap your hand on your pencil case and say, “Get your own stuff!”",
       "impact": "You’ve been patient, so being annoyed makes sense. But snapping in class could get you both in trouble. Kofi may just feel embarrassed.",
       "next": "Try again calmly: “Sorry I snapped. I’ll share, but please ask first.”",
       "close": "You can protect your things without making a scene."
      },
      "askfirst": {
       "label": "Say, “Kofi, please ask before you take my stuff. I’ll usually say yes.”",
       "impact": "You named the problem kindly. Kofi may not have known it bugged you. Now he knows exactly what to do.",
       "next": "When he asks, say yes when you can. If not, say, “Not that one, but you can use this.”",
       "close": "“Ask first” is a small rule that helps a lot."
      },
      "stash": {
       "label": "Say nothing and hide your pencil case in your desk",
       "impact": "Keeping your things safe is a calm move. But Kofi doesn’t know why. He may think you’re mad at him.",
       "next": "Take it out and say, “I’ll share, but ask me first, okay?”",
       "close": "Hiding a problem doesn’t solve it."
      }
     }
    },
    "early": {
     "title": "My best blue crayon",
     "place": "Art time · morning",
     "text": "It is art time. Your friend Kofi keeps taking your crayons. He does not ask. He took your best blue one. You feel mad inside.",
     "ask": "Kofi reaches again. What do you do?",
     "talk": "How do you want friends to use your things?",
     "choices": {
      "snap": {
       "label": "Yell, “Get your own!”",
       "impact": "You feel mad. That makes sense. But yelling in class makes things worse. Kofi may feel sad.",
       "next": "Say, “Sorry I yelled. Please ask first.”",
       "close": "Use a calm voice."
      },
      "askfirst": {
       "label": "Say, “Please ask first. Then I can share.”",
       "impact": "Kofi did not know you minded. Now he knows what to do. You both can share.",
       "next": "When he asks, try to say yes.",
       "close": "Asking first helps everyone."
      },
      "stash": {
       "label": "Hide your crayons and say nothing",
       "impact": "Your crayons are safe. But Kofi does not know why. He may think you are mad at him.",
       "next": "Say, “I will share. Just ask me first.”",
       "close": "Use words to fix a problem."
      }
     }
    }
   }
  },
  {
   "id": "boundaries-doorbell",
   "title": "The doorbell again",
   "place": "Your front step · after school",
   "text": "Your neighbor Lucía, who is seven, rings your doorbell every day after school to play. You like her, but today was long, your head feels heavy, and all you want is quiet time with a book. The bell rings, and there she is on the step, already holding a ball.",
   "ask": "Lucía is smiling up at you. What do you say?",
   "alt": "On a front step by a brick wall, a younger neighbor holds out a ball hopefully while you talk with one hand out.",
   "talk": "When do you need quiet time? How can you tell a friend no without hurting their feelings?",
   "scene": {
    "bg": "brick",
    "me": [
     "caring",
     "half"
    ],
    "them": [
     [
      "k1",
      "hopeful",
      "offer",
      "ball"
     ]
    ]
   },
   "choices": [
    {
     "id": "notoday",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Not today, Lucía. I need some quiet time. Want to play Saturday morning?”",
     "impact": "You were honest about what you need and gave her something to look forward to. Lucía might be a little disappointed, but a real plan feels much better than a mystery. And the rest helps you be a better friend on Saturday.",
     "next": "Keep your word on Saturday. You might also tell her, “Some days I need quiet after school, and that’s not about you.”",
     "close": "Taking care of yourself is not the same as being unkind."
    },
    {
     "id": "curtain",
     "kind": "risky",
     "act": "hide",
     "label": "Duck behind the curtain and wait for her to give up and go home",
     "impact": "Hiding skips an awkward moment, and you’re worn out. But Lucía might ring again and again, or walk home sad that nobody came. If she finds out you were home, it could sting more than a kind no.",
     "next": "Open the door before she leaves: “Hi, sorry. I’m too tired to play today. How about Saturday?”",
     "close": "A kind no is easier on everyone than a closed door."
    },
    {
     "id": "anyway",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Sigh, put down your book, and go play even though you’re worn out",
     "impact": "Not wanting to let Lucía down is caring. But you’re running on empty, so you might be short with her or have no fun at all. And if you always say yes, she never learns that you need quiet days too.",
     "next": "Set a limit you can keep: “I can play for fifteen minutes, then I need to rest.”",
     "close": "You can be a good friend and still need a break."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your neighbor Lucía is seven. She rings your doorbell every day after school to play. You like her, but today was long. Your head feels heavy and you want quiet time with a book. Then the doorbell rings again.",
     "ask": "Lucía is smiling at you. What do you say?",
     "talk": "When do you need quiet time? How can you say no kindly?",
     "choices": {
      "notoday": {
       "label": "Say, “Not today, Lucía. I need quiet time. Want to play Saturday?”",
       "impact": "You told the truth about what you need. You also gave her a plan to look forward to. She may be a bit sad, but she knows you still like her.",
       "next": "Keep your plan on Saturday. You can tell her, “Some days I need quiet. It’s not about you.”",
       "close": "Taking care of yourself isn’t being unkind."
      },
      "curtain": {
       "label": "Hide behind the curtain until she goes home",
       "impact": "You’re tired, so hiding feels easier. But Lucía may keep ringing or walk home sad. If she finds out you were home, she may feel hurt.",
       "next": "Open the door before she leaves: “Sorry, I’m too tired today. How about Saturday?”",
       "close": "A kind no is better than a closed door."
      },
      "anyway": {
       "label": "Sigh and go play, even though you’re worn out",
       "impact": "Not wanting to let her down is caring. But you’re so tired you may get grumpy. And she never learns you need quiet days.",
       "next": "Try a time limit: “I can play for fifteen minutes. Then I need to rest.”",
       "close": "Good friends need breaks too."
      }
     }
    },
    "early": {
     "text": "Your neighbor Lucía rings the bell. She wants to play. She comes every day. Today you are very tired. You want quiet time.",
     "ask": "Lucía is at the door. What do you say?",
     "talk": "When do you need quiet time?",
     "choices": {
      "notoday": {
       "label": "Say, “Not today. Can we play Saturday?”",
       "impact": "You tell the truth. Lucía knows you still like her. You get to rest.",
       "next": "Play with her on Saturday, like you said.",
       "close": "It is okay to need quiet time."
      },
      "curtain": {
       "label": "Hide and do not open the door",
       "impact": "You are tired. That is real. But Lucía waits and waits. She may feel sad.",
       "next": "Open the door. Say, “I’m tired today. Saturday?”",
       "close": "A kind no is better than hiding."
      },
      "anyway": {
       "label": "Go play, even though you are tired",
       "impact": "That is kind. But you are so tired. You may get grumpy with her.",
       "next": "Say, “I can play a little. Then I need to rest.”",
       "close": "Friends can rest too."
      }
     }
    }
   }
  },
  {
   "id": "boundaries-quiet",
   "title": "I don’t want to talk",
   "place": "The walk home · late afternoon",
   "text": "Ayesha has been quiet all day, and on the walk home she keeps her eyes on the sidewalk. You ask what’s wrong for the third time. “I don’t want to talk about it, okay?” she says. You’re her best friend, and it stings that she won’t tell you. You really want to help.",
   "ask": "Ayesha is staring at the sidewalk. What do you do?",
   "alt": "Outdoors at evening, a quiet friend looks down at the sidewalk while you walk beside her, looking worried.",
   "talk": "Have you ever wanted space when something was wrong? What did you need from the people around you?",
   "scene": {
    "bg": "dusk",
    "me": [
     "worried",
     "down"
    ],
    "them": [
     [
      "k6",
      "down",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "push",
     "kind": "risky",
     "act": "ask",
     "label": "Keep asking, “Come on, we’re best friends. You have to tell me.”",
     "impact": "You care, and not knowing is hard. But Ayesha already said no, and pushing can make her feel cornered instead of cared for. She might pull further away, even from you.",
     "next": "Back off kindly: “Sorry, I’ll stop asking. I’m here if you want to talk later.”",
     "close": "Caring about someone includes caring about their no."
    },
    {
     "id": "huff",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “Fine,” and walk a few steps ahead the rest of the way",
     "impact": "You did stop asking, and that respects her answer. But walking ahead can feel like you’re punishing her for needing space. Now she has a hard day and a friend who seems upset.",
     "next": "Slow down and fall back into step: “Sorry. You don’t have to talk. Want to just walk together?”",
     "close": "Giving space doesn’t mean going away."
    },
    {
     "id": "stay",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Okay. I’m here if you change your mind,” and talk about something easy instead",
     "impact": "Ayesha gets to choose what she shares and when, and she also knows you’re right there. Many people open up later, once they don’t feel pushed. Even if she never does, your company on the walk is a kind of help.",
     "next": "Check in tomorrow with something simple, like “Thinking of you.” If you ever worry she’s really not okay, tell a trusted adult.",
     "close": "Sometimes the best help is just walking beside someone."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your best friend Ayesha has been quiet all day. On the walk home, you ask what’s wrong for the third time. “I don’t want to talk about it, okay?” It stings that she won’t tell you. You really want to help.",
     "ask": "Ayesha is looking down. What do you do?",
     "talk": "Have you ever wanted space when something was wrong? What helped you?",
     "choices": {
      "push": {
       "label": "Keep asking, “Come on, we’re best friends. Just tell me.”",
       "impact": "You care, and not knowing is hard. But Ayesha already said no. Pushing can make her pull away.",
       "next": "Say, “Sorry, I’ll stop asking. I’m here if you want to talk.”",
       "close": "Caring about someone means caring about their no."
      },
      "huff": {
       "label": "Say, “Fine,” and walk ahead of her",
       "impact": "You stopped asking, and that’s good. But walking ahead may feel like you’re mad at her. Now she’s sad and alone.",
       "next": "Slow down and walk with her. “Sorry. You don’t have to talk.”",
       "close": "Giving space doesn’t mean going away."
      },
      "stay": {
       "label": "Say, “Okay. I’m here if you want to talk later,” and talk about something fun",
       "impact": "Ayesha gets to choose when to share. She also knows you’re there. Lots of people talk later when they don’t feel pushed.",
       "next": "Check on her tomorrow with a smile. If you’re ever worried, tell a grown-up you trust.",
       "close": "Sometimes the best help is walking beside someone."
      }
     }
    },
    "early": {
     "text": "Your friend Ayesha is sad. You ask, “What’s wrong?” She says, “I don’t want to talk.” You really want to help her.",
     "ask": "Ayesha is quiet. What do you do?",
     "talk": "What helps you when you feel sad?",
     "choices": {
      "push": {
       "label": "Keep asking, “Tell me! Tell me!”",
       "impact": "You want to help. That is kind. But she said no. Asking more can make her feel worse.",
       "next": "Say, “Okay. I will stop asking.”",
       "close": "Listen when a friend says no."
      },
      "huff": {
       "label": "Say, “Fine,” and walk away",
       "impact": "You stopped asking. That is good. But now she is sad and alone.",
       "next": "Go back. Walk next to her.",
       "close": "Stay close, even if she is quiet."
      },
      "stay": {
       "label": "Say, “Okay. I’m here,” and walk with her",
       "impact": "Ayesha feels cared for. She can talk when she is ready. You are a good friend.",
       "next": "Ask her to play tomorrow.",
       "close": "Being there is a way to help."
      }
     }
    }
   }
  },
  {
   "id": "boundaries-seat",
   "title": "Can I sit alone today?",
   "place": "School bus · morning",
   "text": "You and Oskar always sit together on the bus. Today he looks up from his book as you reach his seat. “Do you mind if I sit by myself today? I just want to read.” Your cheeks get warm. A few kids nearby are watching, and you’re not sure if you did something wrong.",
   "ask": "The bus is about to pull away. What do you do?",
   "alt": "On a school bus, a friend looks up from his book while you stand in the aisle, unsure what to do.",
   "talk": "What is the difference between someone needing space and someone not liking you? How can you tell?",
   "scene": {
    "bg": "bus",
    "me": [
     "confused",
     "down"
    ],
    "them": [
     [
      "k4",
      "neutral",
      "hold",
      "book"
     ]
    ]
   },
   "choices": [
    {
     "id": "cold",
     "kind": "mixed",
     "act": "ignore",
     "label": "Say, “Whatever,” sit somewhere else, and ignore him the rest of the day",
     "impact": "You gave him the seat, which is what he asked for. But treating it like a rejection turns a small request into a big deal. Oskar might feel punished for being honest, and you lose a whole day with your friend.",
     "next": "Find him at lunch and say, “Sorry I was weird this morning. How’s the book?”",
     "close": "Someone needing space isn’t the same as someone leaving you."
    },
    {
     "id": "sure",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “Sure, enjoy your book. See you at lunch,” and find another seat",
     "impact": "Oskar asked honestly, and you made it easy for him. That tells him he can be truthful with you without it turning into a big deal. Most of the time, a request like this is about a mood or a good book, not about you.",
     "next": "Use the ride for something you like, or say hi to someone new. At lunch, ask him about the book.",
     "close": "Saying okay to a friend’s no keeps the friendship easy."
    },
    {
     "id": "squeeze",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh, “Nice try,” and squeeze in next to him anyway",
     "impact": "It’s natural to want things to feel normal, and a joke can cover the sting. But Oskar asked plainly, and squeezing in tells him his answer doesn’t count. He might feel crowded, and the ride could get awkward for you both.",
     "next": "Stand back up and say, “Sorry, you asked. I’ll sit over there. See you at lunch.”",
     "close": "A joke doesn’t change what someone asked for."
    }
   ],
   "levels": {
    "upper": {
     "text": "You and Oskar always sit together on the bus. Today he looks up from his book. “Do you mind if I sit by myself today? I just want to read.” Your cheeks get warm. Did you do something wrong?",
     "ask": "The bus is about to go. What do you do?",
     "talk": "How can you tell if someone needs space or is upset with you?",
     "choices": {
      "cold": {
       "label": "Say, “Whatever,” and ignore him all day",
       "impact": "You gave him the seat, and that’s what he asked. But ignoring him turns a small thing into a big one. Oskar may feel bad for being honest.",
       "next": "At lunch, say, “Sorry I was grumpy. How’s your book?”",
       "close": "Needing space isn’t the same as not liking you."
      },
      "sure": {
       "label": "Say, “Sure, enjoy your book. See you at lunch!” and sit somewhere else",
       "impact": "Oskar asked honestly, and you made it easy. Now he knows he can tell you the truth. Usually it’s about a good book, not about you.",
       "next": "Say hi to someone new on the bus. Ask Oskar about the book at lunch.",
       "close": "Saying okay to a friend’s no keeps things easy."
      },
      "squeeze": {
       "label": "Laugh, “Nice try,” and squeeze in next to him anyway",
       "impact": "Wanting things to feel normal makes sense. But Oskar asked you plainly. Squeezing in tells him his answer doesn’t count.",
       "next": "Stand up and say, “Sorry, you asked. See you at lunch.”",
       "close": "A joke doesn’t change what someone asked for."
      }
     }
    },
    "early": {
     "text": "You always sit with Oskar on the bus. Today he says, “Can I sit alone today? I want to read my book.” You feel a little sad.",
     "ask": "Oskar wants to read. What do you do?",
     "talk": "Do you ever want to be alone for a little while?",
     "choices": {
      "cold": {
       "label": "Say, “Fine,” and don’t talk to him all day",
       "impact": "You let him sit alone. That is good. But not talking all day makes him sad.",
       "next": "At lunch, say, “Sorry. How is your book?”",
       "close": "Your friend still likes you."
      },
      "sure": {
       "label": "Say, “Okay! See you at lunch!”",
       "impact": "Oskar asked nicely. You said okay. Now he knows he can tell you things.",
       "next": "Sit with someone new. Ask Oskar about his book later.",
       "close": "Friends can want alone time."
      },
      "squeeze": {
       "label": "Laugh and sit with him anyway",
       "impact": "You want things to be the same. That makes sense. But Oskar said no. He feels like you did not listen.",
       "next": "Get up. Say, “Sorry. See you at lunch.”",
       "close": "Listen when a friend says no."
      }
     }
    }
   }
  }
 ]
});
