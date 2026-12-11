/* ChoiceLabs — Conflict and anger (Everyday Life): more scenarios. The first four are in js/data.js.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js conflict */
CRData.pack({
 "topic": "conflict",
 "scenarios": [
  {
   "id": "conflict-afterschool",
   "title": "Meet me after school",
   "place": "Hallway · last period",
   "text": "Marcus heard you laughed at his shoes. He corners you by the stairs. “You and me. After school, by the fence.” By last period, half the grade is talking about it. Someone messages you, “You better show up or you’re scared.”",
   "ask": "The last bell rings in ten minutes. What do you do?",
   "alt": "In a school hallway, a classmate points at you angrily while you stand tense, your stomach in knots.",
   "talk": "Why does backing out of a fight feel so hard when people are watching? What would actually keep you safe?",
   "adult": "teacher",
   "scene": {
    "bg": "hall",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "k4",
      "angry",
      "point"
     ]
    ]
   },
   "choices": [
    {
     "id": "tell",
     "kind": "strong",
     "act": "tell",
     "label": "Tell a teacher or counselor about the fight before the bell, and ask for help getting home",
     "impact": "Telling an adult isn’t snitching. It’s how fights get stopped before anyone is hurt or suspended. An adult can talk to Marcus, make sure you get home safely, and help sort out the shoe thing.",
     "next": "If you did laugh, you can own it later in a calm place: “I shouldn’t have laughed. My bad.” That can end it for real.",
     "close": "Walking away from a fight takes more courage than walking into one."
    },
    {
     "id": "show",
     "kind": "risky",
     "act": "giveIn",
     "label": "Show up at the fence, because backing down means everyone thinks you’re scared",
     "impact": "Showing up feels like protecting your name. But fights get out of control fast, people get hurt, and phones come out. You could both be suspended, and a video could follow you for a long time.",
     "next": "If you’re already there, it’s not too late to leave. Say, “I’m not doing this,” walk toward an adult, and tell them what’s happening.",
     "close": "A fight doesn’t prove who’s brave. It only proves who got hurt."
    },
    {
     "id": "sneak",
     "kind": "mixed",
     "act": "hide",
     "label": "Slip out a different door and hope it blows over by tomorrow",
     "impact": "Avoiding the fight keeps you safe today, and that matters. But nothing has been settled, so it may just move to tomorrow, with more people hyping it up. You’re also carrying it alone.",
     "next": "Tomorrow morning, tell a teacher or counselor what was planned. They can help end it so you’re not dodging Marcus every day.",
     "close": "Getting away is a start. Getting help is how it ends."
    }
   ],
   "levels": {
    "upper": {
     "text": "Marcus heard that you laughed at his shoes. He stops you by the stairs. “You and me. After school, by the fence.” Soon lots of kids are talking about it. A kid tells you, “Show up, or you’re scared.”",
     "ask": "School ends soon. What do you do?",
     "talk": "Why is it hard to back out of a fight when kids are watching? What would keep you safe?",
     "choices": {
      "tell": {
       "label": "Tell a teacher about the fight before school ends",
       "impact": "Telling a grown-up is not snitching. It stops fights before anyone gets hurt. A teacher can talk to Marcus and help you get home safely.",
       "next": "If you did laugh, you can say sorry later: “I shouldn’t have laughed. My bad.”",
       "close": "Walking away from a fight takes real courage."
      },
      "show": {
       "label": "Go to the fence so nobody thinks you’re scared",
       "impact": "It feels like you’re protecting your name. But fights get out of control fast, and people get hurt. You could both get in big trouble, and someone might film it.",
       "next": "If you’re already there, you can still leave. Say, “I’m not doing this,” and go to a grown-up.",
       "close": "A fight doesn’t prove you’re brave."
      },
      "sneak": {
       "label": "Sneak out a different door and hope it’s over tomorrow",
       "impact": "Staying away keeps you safe today, and that matters. But the problem isn’t fixed. It may just move to tomorrow, with more kids talking.",
       "next": "Tomorrow morning, tell a teacher what was planned. They can help end it for real.",
       "close": "Getting away is a start. Getting help ends it."
      }
     }
    },
    "early": {
     "text": "Marcus is mad at you. He says, “After school, we fight by the fence.” Other kids talk about it. Your tummy hurts.",
     "ask": "School is almost over. What do you do?",
     "talk": "Who can you go to when someone wants to fight you?",
     "choices": {
      "tell": {
       "label": "Tell your teacher right away",
       "impact": "Telling is not tattling. It keeps kids safe. Your teacher can talk to Marcus and help you.",
       "next": "Stay near your teacher until your grown-up comes.",
       "close": "Walking away from a fight is brave."
      },
      "show": {
       "label": "Go to the fence to fight",
       "impact": "Fights hurt people. You and Marcus could both get hurt. You could both get in trouble.",
       "next": "Walk away and find a grown-up. Say, “I won’t fight.”",
       "close": "Fighting does not make you brave."
      },
      "sneak": {
       "label": "Sneak out the other door",
       "impact": "You stayed safe today. That is good. But Marcus may still be mad tomorrow.",
       "next": "Tomorrow, tell your teacher. They can help fix it.",
       "close": "Telling a grown-up helps it end."
      }
     }
    }
   }
  },
  {
   "id": "conflict-backup",
   "title": "Do you have my back?",
   "place": "School gate · after school",
   "text": "Your best friend Theo is furious. An eighth grader shoved him in the lunch line and took his spot. “He’s out by the buses. Come with me. If he starts something, you jump in, okay? You’re my best friend.” Theo is already walking.",
   "ask": "Theo is heading for the buses. What do you do?",
   "alt": "At the school gate, your friend stomps ahead with clenched fists while you reach out to stop him, looking worried.",
   "talk": "What does having someone’s back really mean? Can you be loyal and still stop a friend?",
   "adult": "teacher",
   "scene": {
    "bg": "gate",
    "me": [
     "worried",
     "reach"
    ],
    "them": [
     [
      "k5",
      "angry",
      "fists"
     ]
    ]
   },
   "choices": [
    {
     "id": "jump",
     "kind": "risky",
     "act": "giveIn",
     "label": "Go with Theo and get ready to jump in if anything happens",
     "impact": "Standing by a friend feels loyal. But two against one turns a shove into a real fight, and now three kids could be hurt or in trouble. Theo’s anger is steering both of you.",
     "next": "If things heat up, pull Theo back and say, “He’s not worth it. Let’s go.” Then find an adult right away.",
     "close": "Backing a friend into a fight isn’t the same as having their back."
    },
    {
     "id": "stop",
     "kind": "strong",
     "act": "calm",
     "label": "Catch up and say, “I’ve got your back, so I’m not letting you do this. Let’s tell someone”",
     "impact": "This is loyalty that protects Theo. You take his side without feeding the fight. Once he cools down a little, an adult can deal with the shove instead of his fists.",
     "next": "Walk with him somewhere calm. If he’s still set on it, tell a teacher or bus monitor right away. That keeps everyone safe.",
     "close": "Sometimes having a friend’s back means holding them back."
    },
    {
     "id": "stay",
     "kind": "mixed",
     "act": "refuse",
     "label": "Tell Theo, “I’m not doing that,” and let him go by himself",
     "impact": "You kept yourself out of a fight, and that was the right call for you. But Theo is still walking toward trouble, alone and angry. He may feel like you left him.",
     "next": "Go one step further. Tell a nearby adult that a fight might start by the buses. Then text Theo, “I’m still on your side.”",
     "close": "Saying no for yourself is good. Helping stop it is even better."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your best friend Theo is really mad. An older kid pushed him in the lunch line. Theo says, “He’s out by the buses. Come with me. If he starts something, you jump in. You’re my best friend.” Theo starts walking.",
     "ask": "Theo is walking to the buses. What do you do?",
     "talk": "What does it mean to have a friend’s back? Can you stop a friend and still be loyal?",
     "choices": {
      "jump": {
       "label": "Go with Theo and get ready to jump in",
       "impact": "Sticking with a friend feels loyal. But two against one turns a push into a real fight. Now three kids could get hurt or in trouble.",
       "next": "If it gets heated, pull Theo away. Say, “He’s not worth it. Let’s go.” Then find a grown-up.",
       "close": "Helping a friend fight is not having their back."
      },
      "stop": {
       "label": "Say, “I’ve got your back, so I won’t let you fight. Let’s tell someone”",
       "impact": "You are on Theo’s side, and you are keeping him safe. Once he calms down, a grown-up can fix the problem without fists.",
       "next": "Walk with Theo somewhere calm. If he still wants to fight, tell a teacher right away.",
       "close": "Sometimes a good friend holds you back."
      },
      "stay": {
       "label": "Say, “I’m not doing that,” and let him go alone",
       "impact": "You kept yourself out of a fight. That was a good choice. But Theo is still going to the buses, alone and angry.",
       "next": "Tell a grown-up nearby that a fight might start. Then tell Theo, “I’m still your friend.”",
       "close": "Saying no is good. Getting help is even better."
      }
     }
    },
    "early": {
     "text": "A big kid pushed your friend Theo. Theo is very mad. He says, “Come with me. If he starts a fight, you help me.”",
     "ask": "Theo walks away fast. What do you do?",
     "talk": "How can you help a friend who is very mad?",
     "choices": {
      "jump": {
       "label": "Go with Theo to help him fight",
       "impact": "You want to help your friend. But now it could be a big fight. Kids could get hurt.",
       "next": "Pull Theo away. Say, “Let’s go.” Then find a grown-up.",
       "close": "Fighting is not how to help a friend."
      },
      "stop": {
       "label": "Say, “I won’t let you fight. Let’s tell a teacher”",
       "impact": "You are a good friend. You helped Theo stay safe. A teacher can fix the problem.",
       "next": "Walk with Theo to a teacher. Help him tell what happened.",
       "close": "Good friends help each other stay safe."
      },
      "stay": {
       "label": "Say “No” and let Theo go alone",
       "impact": "You stayed out of the fight. Good job. But Theo is still mad and alone.",
       "next": "Tell a grown-up that Theo might fight. That helps him.",
       "close": "Getting help is a big way to help."
      }
     }
    }
   }
  }
 ]
});
