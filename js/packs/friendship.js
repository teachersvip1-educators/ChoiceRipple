/* ChoiceLabs — Friendship and peer pressure (Everyday Life): more scenarios. The first four are in js/data.js.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js friendship */
CRData.pack({
 "topic": "friendship",
 "scenarios": [
  {
   "id": "friendship-crew",
   "title": "The crew by the courts",
   "place": "Basketball courts · after school",
   "text": "Some older teens who hang out by the courts have been extra friendly lately. Today Jaylen, a ninth grader, tosses you a red bandana. “You’re cool. Wear this and you’re with us. Sometimes you just keep a lookout on the corner for us.”",
   "ask": "Jaylen is waiting for an answer. What do you do?",
   "alt": "By the basketball courts, an older teen smirks and holds something out to you while you stand back, tense and uneasy.",
   "talk": "Why might it feel good when older kids want you around? How can you tell when a group is using you?",
   "scene": {
    "bg": "brick",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k7",
      "smirk",
      "offer"
     ]
    ]
   },
   "choices": [
    {
     "id": "wear",
     "kind": "risky",
     "act": "giveIn",
     "label": "Tie on the bandana. Being part of their group feels like being somebody",
     "impact": "Feeling wanted by older kids is a strong pull. But a group that hands out colors and lookout jobs is asking you to take risks for them. Once you’re in, saying no gets much harder.",
     "next": "It’s not too late. Give it back, stay away from the courts for now, and tell a parent or counselor what they asked you to do.",
     "close": "A group that needs you to take risks for them isn’t looking out for you."
    },
    {
     "id": "maybe",
     "kind": "mixed",
     "act": "think",
     "label": "Say, “Maybe, I’ll think about it,” and stuff the bandana in your bag",
     "impact": "You didn’t say yes, and that buys you time. But keeping the bandana and saying maybe tells them you’re still interested. They will likely come back and push harder.",
     "next": "Decide now, while you’re calm. Hand it back with a short “I’m good,” and tell a trusted adult so you’re not handling this alone.",
     "close": "“Maybe” leaves the door open. A clear no closes it."
    },
    {
     "id": "refuse",
     "kind": "strong",
     "act": "refuse",
     "label": "Hand it back, say, “Nah, I’m good,” go home a different way, and tell an adult",
     "impact": "A short, calm no doesn’t pick a fight, and it doesn’t leave room to argue. Telling an adult means someone can help keep you safe if they keep pushing. You stay free to choose your own friends.",
     "next": "Tell a parent, coach or counselor tonight what happened and who asked. Walk home with a friend or an adult for a while.",
     "close": "You can belong somewhere without owing anyone a risk."
    }
   ],
   "levels": {
    "upper": {
     "text": "Some older kids hang out by the basketball courts. Lately they have been really nice to you. Today Jaylen tosses you a red bandana. “Wear this and you’re with us. Sometimes you just watch the corner for us.”",
     "ask": "Jaylen wants an answer. What do you do?",
     "talk": "Why does it feel good when older kids like you? How can you tell if a group is using you?",
     "choices": {
      "wear": {
       "label": "Put on the bandana so you can be part of their group",
       "impact": "It feels great when older kids want you around. But a group that gives you jobs like watching the corner wants you to take risks for them. Once you’re in, it’s hard to get out.",
       "next": "It’s not too late. Give it back, stay away from the courts, and tell a grown-up you trust.",
       "close": "Real friends don’t ask you to take risks for them."
      },
      "maybe": {
       "label": "Say, “Maybe,” and put the bandana in your bag",
       "impact": "You didn’t say yes, and that gives you time. But keeping the bandana tells them you might join. They will probably come back and push harder.",
       "next": "Give it back with a short “No thanks.” Then tell a grown-up so you’re not alone with this.",
       "close": "A clear no works better than a maybe."
      },
      "refuse": {
       "label": "Hand it back, say, “No thanks,” and tell a grown-up",
       "impact": "A calm no doesn’t start a fight, and it’s hard to argue with. When you tell a grown-up, they can help keep you safe if the older kids keep asking.",
       "next": "Tell a parent, coach or counselor tonight. Walk home with a friend or a grown-up for a while.",
       "close": "You can belong without taking risks for anyone."
      }
     }
    },
    "early": {
     "text": "Big kids at the park want you in their group. Jaylen gives you a red scarf. Jaylen says, “Wear it. Then you are one of us. You can be our lookout.”",
     "ask": "Jaylen waits. What do you do?",
     "talk": "How can you tell if big kids are being real friends?",
     "choices": {
      "wear": {
       "label": "Put on the red scarf",
       "impact": "It feels good when big kids like you. But they want you to do risky jobs for them. That is not safe.",
       "next": "Give the scarf back. Tell a grown-up you trust right away.",
       "close": "Real friends keep you safe."
      },
      "maybe": {
       "label": "Say “Maybe” and keep the scarf",
       "impact": "You did not say yes. That is good. But keeping the scarf makes them think you might join.",
       "next": "Give it back and say, “No thanks.” Then tell a grown-up.",
       "close": "A clear no is best."
      },
      "refuse": {
       "label": "Say “No thanks” and tell a grown-up",
       "impact": "A calm no is strong. A grown-up can help you stay safe from the big kids.",
       "next": "Tell Mom, Dad or a teacher today. Stay near grown-ups at the park.",
       "close": "You can say no and stay safe."
      }
     }
    }
   }
  },
  {
   "id": "friendship-marker",
   "title": "Pass the marker",
   "place": "School bathroom · lunch",
   "text": "In the bathroom, Rosa and Tamsin are drawing on the stall door with a thick black marker, laughing. Rosa holds it out to you. “Your turn. Just write your initials. Everybody’s doing it, and nobody will ever know it was us.”",
   "ask": "Rosa is holding out the marker. What do you do?",
   "alt": "Near the school bathrooms, a friend laughs and holds out a marker while another points and grins. You look down, uneasy.",
   "talk": "What makes “everybody’s doing it” so hard to say no to? What could you say to get out of it?",
   "scene": {
    "bg": "hall",
    "me": [
     "uneasy",
     "down"
    ],
    "them": [
     [
      "k3",
      "laugh",
      "offer",
      "pencil"
     ],
     [
      "k8",
      "cheeky",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "leave",
     "kind": "strong",
     "act": "walk",
     "label": "Say, “Nah, I’m not into that. See you at lunch,” and walk out",
     "impact": "A light, friendly no keeps you out of it without a big scene. Leaving takes the pressure away fast. Friends who really like you will still sit with you at lunch.",
     "next": "If they bring it up later, keep it simple: “Not my thing.” If the writing gets mean or is about someone, tell a teacher.",
     "close": "You can stay friends and still say no to the plan."
    },
    {
     "id": "write",
     "kind": "risky",
     "act": "giveIn",
     "label": "Take the marker and write your initials, just this once",
     "impact": "It feels small, and it ends the awkward moment fast. But writing on school property is damage someone has to clean, and initials point right back at you. Going along once also makes the next ask easier.",
     "next": "If you already did it, own it. Tell a teacher or custodian you’ll help clean it up. Owning it now goes better than getting caught later.",
     "close": "“Everybody’s doing it” is not the same as “it’s okay.”"
    },
    {
     "id": "laugh",
     "kind": "mixed",
     "act": "silent",
     "label": "Say, “I’m good,” but stay and laugh along while they keep going",
     "impact": "You didn’t do the damage, and saying no took nerve. But staying to watch still makes you part of the moment. If a teacher walks in, it will be hard to show you weren’t involved.",
     "next": "Next time, say your no and then leave. “I’m good. See you at the table.” Walking away makes your no easier to stick to.",
     "close": "A no is strongest when your feet go with it."
    }
   ],
   "levels": {
    "upper": {
     "text": "In the bathroom, Rosa and Tamsin are drawing on the stall door with a black marker. They are laughing. Rosa holds the marker out to you. “Your turn! Just write your initials. Everybody does it.”",
     "ask": "Rosa holds out the marker. What do you do?",
     "talk": "Why is “everybody does it” hard to say no to? What could you say instead?",
     "choices": {
      "leave": {
       "label": "Say, “Nah, not my thing. See you at lunch,” and leave",
       "impact": "A friendly no keeps you out of trouble without a big fight. Leaving takes the pressure away fast. Real friends will still sit with you.",
       "next": "If they tease you later, keep it short: “Not my thing.” If they write something mean, tell a teacher.",
       "close": "You can be a friend and still say no."
      },
      "write": {
       "label": "Take the marker and write your initials",
       "impact": "It feels small, and it ends the awkward moment. But writing on the door is damage someone has to clean. Your initials point right back to you.",
       "next": "If you did it, tell a teacher and offer to help clean it. Owning it now is better than getting caught.",
       "close": "Everybody doing it doesn’t make it okay."
      },
      "laugh": {
       "label": "Say, “I’m good,” but stay and laugh while they draw",
       "impact": "You didn’t draw, and saying no took courage. But staying to watch makes you part of it. If a teacher walks in, it will look like you helped.",
       "next": "Next time, say no and then leave. “I’m good. See you at lunch.”",
       "close": "A no works best when you walk away too."
      }
     }
    },
    "early": {
     "text": "Rosa and Tamsin draw on the bathroom door with a marker. They laugh. Rosa holds the marker out to you. “Your turn! Write your name.”",
     "ask": "Rosa wants you to draw. What do you do?",
     "talk": "What can you say when friends want you to do something wrong?",
     "choices": {
      "leave": {
       "label": "Say “No thanks” and walk out",
       "impact": "You said no in a kind way. You walked away from trouble. Your friends can still play with you later.",
       "next": "If they write something mean, tell a teacher.",
       "close": "You can say no and still be a friend."
      },
      "write": {
       "label": "Take the marker and write your name",
       "impact": "It feels like a small thing. But the door is for everyone. Now someone has to clean it.",
       "next": "Tell a teacher you did it. Offer to help clean it up.",
       "close": "Doing it with friends doesn’t make it okay."
      },
      "laugh": {
       "label": "Say no, but stay and watch",
       "impact": "You did not draw. Good job. But staying makes it look like you helped.",
       "next": "Say no, and then walk out. Go back to your class or table.",
       "close": "Say no, then walk away."
      }
     }
    }
   }
  }
 ]
});
