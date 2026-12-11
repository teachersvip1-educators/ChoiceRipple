/* ChoiceLabs — Safety and asking for help (Everyday Life): more scenarios. The first four are in js/data.js.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js safety */
CRData.pack({
 "topic": "safety",
 "scenarios": [
  {
   "id": "safety-package",
   "title": "Twenty dollars to carry a bag",
   "place": "Park · Saturday afternoon",
   "text": "At the park, an older teen you’ve seen around waves you over. He holds out a small taped-up bag and a twenty. “Easy money. Take this to my friend by the gas station. Don’t open it, and don’t tell anybody.” He keeps looking around.",
   "ask": "He’s holding out the bag and the money. What do you do?",
   "alt": "In a park, an older teen smirks and holds out cash while you put up a hand and lean back, uneasy.",
   "talk": "Why would someone pay a kid to carry something they won’t explain? What makes an offer a warning sign?",
   "adult": "dad",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "stop"
    ],
    "them": [
     [
      "k5",
      "smirk",
      "offer",
      "cash"
     ]
    ]
   },
   "choices": [
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “I can’t,” leave the park, and keep it to yourself",
     "impact": "Walking away kept you safe today, and that was the most important part. But keeping it secret means he can keep asking you, or other kids, and no grown-up can step in to help.",
     "next": "Tell a parent or another trusted adult tonight. A secret like this is one you are allowed to share.",
     "close": "Some secrets are meant to be told."
    },
    {
     "id": "refuse",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “No thanks,” walk straight to where adults are, and tell your parent what happened",
     "impact": "Paying a kid to carry a secret bag is a big warning sign. Whatever is inside, the risk would land on you, not him. Saying no and telling a grown-up keeps you out of it and helps protect other kids too.",
     "next": "Tell your parent who asked, what he looked like, and where. Stay near adults or friends at the park for a while.",
     "close": "Easy money from someone you barely know is never really easy."
    },
    {
     "id": "take",
     "kind": "risky",
     "act": "giveIn",
     "label": "Take the twenty and carry the bag. It’s only a few blocks",
     "impact": "Twenty dollars for a short walk sounds great. But you don’t know what’s in the bag or who’s waiting. If it’s something illegal, you could be the one caught holding it, and he may ask again with bigger jobs.",
     "next": "If you already took it, don’t deliver it. Go to a trusted adult right away and tell them everything. Telling fast is the safest move.",
     "close": "If it has to be a secret, it’s not a job for a kid."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the park, an older teen waves you over. He holds out a small taped-up bag and twenty dollars. “Easy money. Take this to my friend by the gas station. Don’t open it. Don’t tell anybody.”",
     "ask": "He is holding out the bag. What do you do?",
     "talk": "Why would someone pay a kid to carry a secret bag? What makes an offer a warning sign?",
     "choices": {
      "leave": {
       "label": "Say, “I can’t,” leave, and keep it to yourself",
       "impact": "Walking away kept you safe, and that matters most. But if you keep it secret, he can ask you or other kids again.",
       "next": "Tell a parent or trusted grown-up tonight. This is a secret you’re allowed to tell.",
       "close": "Some secrets are meant to be told."
      },
      "refuse": {
       "label": "Say, “No thanks,” go to where grown-ups are, and tell your parent",
       "impact": "Paying a kid to carry a secret bag is a big warning sign. Saying no keeps you out of it. Telling a grown-up helps keep other kids safe too.",
       "next": "Tell your parent who asked and where. Stay near grown-ups or friends at the park.",
       "close": "Easy money from a stranger is never easy."
      },
      "take": {
       "label": "Take the money and carry the bag",
       "impact": "Twenty dollars sounds great. But you don’t know what’s in the bag. You could get in serious trouble, and he may ask you to do more.",
       "next": "Don’t deliver it. Go to a trusted grown-up right away and tell them everything.",
       "close": "If it has to be a secret, it’s not a job for a kid."
      }
     }
    },
    "early": {
     "text": "At the park, a big kid shows you a bag and money. He says, “Take this bag to my friend. Don’t tell anyone.”",
     "ask": "He holds out the bag. What do you do?",
     "talk": "What should you do if someone asks you to keep a secret?",
     "choices": {
      "leave": {
       "label": "Say “No” and walk away",
       "impact": "You stayed safe. Good job. But a grown-up should know what happened.",
       "next": "Tell your grown-up today. This secret is okay to tell.",
       "close": "Some secrets should be told."
      },
      "refuse": {
       "label": "Say “No” and tell your grown-up",
       "impact": "Great choice. A secret bag is not safe. Your grown-up can help keep you safe.",
       "next": "Stay close to your grown-up at the park.",
       "close": "Say no, and tell a grown-up."
      },
      "take": {
       "label": "Take the money and the bag",
       "impact": "You do not know what is in the bag. It could get you in big trouble. That is not safe.",
       "next": "Do not take it anywhere. Tell a grown-up right away.",
       "close": "A secret job is not a kid’s job."
      }
     }
    }
   }
  },
  {
   "id": "safety-friday",
   "title": "The fight planned for Friday",
   "place": "Group chat · Thursday night",
   "text": "The class group chat is blowing up. Two groups of kids are planning to “settle it” at the park after school tomorrow. People are posting fire emojis and telling everyone to come. Someone writes, “It’s going to get really bad.” No adult knows.",
   "ask": "The messages keep coming. What do you do?",
   "alt": "In your room at night, you sit with your phone, looking worried, as a warning mark pops up beside you.",
   "talk": "Why might kids keep quiet when they know a fight is coming? What would help you speak up?",
   "adult": "mom",
   "scene": {
    "bg": "room",
    "me": [
     "worried",
     "phone",
     "phone"
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "tell",
     "kind": "strong",
     "act": "tell",
     "label": "Show a parent the chat tonight, or tell a counselor first thing tomorrow",
     "impact": "Telling an adult before a fight is how people stay safe. The school can step in, and families can keep kids away. You can ask the adult to keep your name out of it.",
     "next": "Many schools have a way to report without your name. Ask a parent to help you use it, or tell a counselor you trust.",
     "close": "Speaking up early can keep someone from getting hurt."
    },
    {
     "id": "go",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say you’ll come watch. Everyone’s going to be there",
     "impact": "Watching seems harmless, but a crowd is what turns a fight into a big one. Kids who come to watch can get hurt, caught up in it, or filmed. And with a crowd cheering, a fight is harder to stop.",
     "next": "Change your mind. Stay away from the park tomorrow, and tell an adult what’s planned. It’s not too late.",
     "close": "A fight with no audience is a lot easier to stop."
    },
    {
     "id": "mute",
     "kind": "mixed",
     "act": "silent",
     "label": "Mute the chat and stay home Friday, but say nothing",
     "impact": "Staying away keeps you out of danger, and that’s a good choice. But the fight is still happening, and other kids may get hurt. Adults can only stop what they know about.",
     "next": "You can still tell tomorrow morning. Show a counselor or parent the messages. You don’t have to do it alone.",
     "close": "Staying safe is good. Helping others stay safe is even better."
    }
   ],
   "levels": {
    "upper": {
     "text": "The class group chat is busy. Two groups of kids plan to “settle it” at the park after school tomorrow. Kids post fire emojis and tell everyone to come. Someone writes, “It’s going to get bad.”",
     "ask": "The messages keep coming. What do you do?",
     "talk": "Why might kids stay quiet about a fight? What would help you speak up?",
     "choices": {
      "tell": {
       "label": "Show a parent the chat tonight, or tell a counselor tomorrow",
       "impact": "Telling a grown-up before a fight keeps people safe. The school can step in. You can ask the grown-up to keep your name private.",
       "next": "Ask a parent to help you tell the school. Some schools let you report without your name.",
       "close": "Speaking up early can keep someone from getting hurt."
      },
      "go": {
       "label": "Say you’ll come watch, since everyone is going",
       "impact": "Watching seems safe. But a crowd makes a fight bigger. Kids who watch can get hurt or get in trouble too.",
       "next": "Change your mind. Stay away from the park, and tell a grown-up what is planned.",
       "close": "A fight with no crowd is easier to stop."
      },
      "mute": {
       "label": "Mute the chat and stay home, but tell no one",
       "impact": "Staying away keeps you safe, and that’s good. But the fight will still happen. Grown-ups can only stop what they know about.",
       "next": "You can still tell tomorrow morning. Show a counselor or parent the messages.",
       "close": "Staying safe is good. Helping others is even better."
      }
     }
    },
    "early": {
     "text": "Kids in your class are talking about a fight. It will be at the park tomorrow. Lots of kids want to watch. No grown-up knows.",
     "ask": "You know about the fight. What do you do?",
     "talk": "Why is it good to tell a grown-up about a fight?",
     "choices": {
      "tell": {
       "label": "Tell your grown-up about the fight",
       "impact": "Great choice. Grown-ups can stop the fight before kids get hurt.",
       "next": "Tell your teacher at school too.",
       "close": "Telling can keep kids safe."
      },
      "go": {
       "label": "Go to the park to watch",
       "impact": "Watching makes a fight bigger. Kids who watch can get hurt too.",
       "next": "Stay away. Tell a grown-up what kids are planning.",
       "close": "Do not watch fights. Tell a grown-up."
      },
      "mute": {
       "label": "Stay home and tell no one",
       "impact": "You stayed safe. Good. But other kids could still get hurt.",
       "next": "Tell your grown-up. They can help stop it.",
       "close": "Help keep other kids safe too."
      }
     }
    }
   }
  }
 ]
});
