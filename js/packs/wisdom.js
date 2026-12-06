/* ChoiceLabs — Wisdom and decisions (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js wisdom */
CRData.pack({
 "topic": "wisdom",
 "scenarios": [
  {
   "id": "wisdom-clubs",
   "title": "Robotics or choir?",
   "place": "Kitchen · the night before sign-ups",
   "verse": {
    "ref": "Philippians 1:9–10",
    "usfm": "PHP.1.9-10"
   },
   "text": "Robotics club and spring choir both meet on Tuesdays after school, and sign-ups are due tomorrow. You love building, and you love singing. Imani keeps texting, “Pick choir!” Mom asks which one you’ve chosen. Your head feels split in two.",
   "ask": "Sign-ups are due tomorrow. What do you do?",
   "alt": "In a kitchen, your mom smiles and holds out a paper across the table while you stand thinking with a hand on your chin.",
   "talk": "When you have two good choices, what helps you decide? Who do you like to talk a choice through with?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "mom",
      "smile",
      "offer",
      "paper"
     ]
    ],
    "extra": "?"
   },
   "choices": [
    {
     "id": "pick",
     "kind": "mixed",
     "act": "ask",
     "label": "Ask Mom to just pick for you, since she knows you best",
     "impact": "Asking Mom is wise, and she does know you well. But if she picks, you might spend the spring wondering about the other club, or feel it was never really your choice. Her ideas help most when you still do the deciding.",
     "next": "Ask her a different question: “What have you noticed I love doing most?” Then make the choice yourself.",
     "close": "Wise people can help you choose without choosing for you."
    },
    {
     "id": "lists",
     "kind": "strong",
     "act": "write",
     "label": "Make two quick lists with Mom, what you’d gain and what you’d miss, then pray and choose by bedtime",
     "impact": "Lists slow your thoughts down so you can see the choice instead of just feeling it. Mom may notice things you missed, and praying reminds you that God cares about ordinary choices too. Both clubs are good, so you can choose without fear.",
     "next": "Pick one, then tell Imani kindly, “I chose robotics this time, but I’ll come hear you sing.” Or the other way around.",
     "close": "When both choices are good, you can choose in peace."
    },
    {
     "id": "imani",
     "kind": "risky",
     "act": "giveIn",
     "label": "Text Imani, “Fine, choir,” just to end the back-and-forth",
     "impact": "Ending the stress feels good, and being with a friend matters. But a choice made to stop the texts isn’t really yours, and you skip asking what you actually want. By March you could be wishing you had stopped to think.",
     "next": "Before the sheet is due, take ten minutes to think it through with Mom. If you still pick choir, it will be your choice, not just Imani’s.",
     "close": "A friend’s vote counts, but it isn’t the only one."
    }
   ],
   "levels": {
    "upper": {
     "text": "Robotics club and choir both meet on Tuesdays after school. Sign-ups are due tomorrow. You love building, and you love singing. Your friend Imani texts, “Pick choir!” Mom asks which one you chose. You feel stuck.",
     "ask": "Sign-ups are due tomorrow. What do you do?",
     "talk": "When you have two good choices, what helps you decide? Who helps you think it through?",
     "choices": {
      "pick": {
       "label": "Ask Mom to just pick for you",
       "impact": "Asking Mom is smart. She knows you well. But if she picks, you might wonder about the other club all spring. It might not feel like your choice.",
       "next": "Ask her, “What do you see me loving most?” Then make the choice yourself.",
       "close": "Others can help you choose without choosing for you."
      },
      "lists": {
       "label": "Make two lists with Mom, pray, and choose by bedtime",
       "impact": "Lists help you see the choice clearly. Mom might notice things you missed. Praying reminds you that God cares about small choices too. Both clubs are good, so you can relax.",
       "next": "Choose one. Then tell Imani kindly, “I picked robotics, but I’ll come hear you sing.”",
       "close": "When both choices are good, you can choose in peace."
      },
      "imani": {
       "label": "Text Imani, “Fine, choir,” just to stop the texts",
       "impact": "Being with a friend matters, and ending the stress feels good. But you did not stop to think about what you want. Later you might wish you had picked the other one.",
       "next": "Talk it over with Mom first. If you still pick choir, it will really be your choice.",
       "close": "A friend’s vote counts, but it is not the only one."
      }
     }
    },
    "early": {
     "title": "Art or swimming?",
     "place": "Kitchen · after dinner",
     "text": "You can go to art class or swim class on Saturday. Not both. You love to paint. You love to swim. Your friend Imani says, “Pick art!” Mom asks what you want.",
     "ask": "Mom is waiting. What do you do?",
     "talk": "What do you do when you like two things? Who helps you pick?",
     "choices": {
      "pick": {
       "label": "Ask Mom to pick for you",
       "impact": "Mom knows you well. That is good. But it is your class. You may wish you got to pick.",
       "next": "Ask Mom, “What do you see me love?” Then you pick.",
       "close": "Grown-ups can help you pick."
      },
      "lists": {
       "label": "Talk with Mom, pray, then pick one",
       "impact": "Mom helps you think. You tell God about it. Both classes are good, so you can pick and feel calm.",
       "next": "Pick one. Tell Imani, “I picked swim. We can paint at home.”",
       "close": "Two good things. You can pick in peace."
      },
      "imani": {
       "label": "Say, “Art,” because Imani said so",
       "impact": "You like Imani. That is good. But you did not think about what you want.",
       "next": "Stop and think. Ask, “Mom, can we talk about it?”",
       "close": "Friends can help. You still get to pick."
      }
     }
    },
    "high": {
     "title": "Robotics or the musical?",
     "text": "The robotics team and the spring musical both meet four afternoons a week, and commitment forms are due tomorrow. You’d enjoy either one. Imani, already in the cast, keeps texting, “Do the musical with us.” Mom asks which way you’re leaning. Honestly, both ways.",
     "ask": "The form is due tomorrow. What do you do?",
     "talk": "How do you make a decision when both options are good? Whose input do you trust most, and why?",
     "choices": {
      "pick": {
       "label": "Ask Mom to make the call, since she knows you better than anyone",
       "impact": "Asking Mom is wise, and she probably does know you well. But if she decides, you may spend the season wondering about the other path, or resent a choice you never owned. Her view helps most when you are still the one choosing.",
       "next": "Ask her a sharper question: “Which one have you seen me come alive in?” Then make the decision yourself.",
       "close": "Wise counsel informs your choice. It doesn’t replace it."
      },
      "lists": {
       "label": "Talk through what each would give and cost with Mom, pray, and decide before bed",
       "impact": "Laying out what each option gives and takes turns a feeling into a choice you can see. Mom may notice patterns you miss, and praying reminds you that God cares about ordinary decisions too. Since both are good, you can choose without fear.",
       "next": "Commit, then tell Imani honestly, “I’m doing robotics this spring, but I’ll be there on opening night.” Or the reverse.",
       "close": "Between two good options, you can decide in peace."
      },
      "imani": {
       "label": "Text Imani, “Fine, I’m in,” just to stop the back-and-forth",
       "impact": "Relief comes fast, and being with friends is a real reason. But a choice made to end the pressure isn’t really a choice, and four afternoons a week is a lot to give to something you didn’t pick. By March, you might wish you’d paused.",
       "next": "Before the form is due, take fifteen minutes with Mom to think it through. If you still choose the musical, it will be yours.",
       "close": "A friend’s vote matters, but it isn’t the only one."
      }
     }
    },
    "adult": {
     "title": "Two good Thursdays",
     "text": "Your church is starting two new things this fall, a Thursday night choir and a Thursday night team that cooks meals for new parents. You’d enjoy both, and you can only do one. Imani, a friend from church, keeps texting, “Choir needs you.” Your mom, visiting this week, asks which one you’ve chosen.",
     "ask": "Sign-ups close tomorrow. What do you do?",
     "talk": "How do you decide between two good ways to spend your time? Where have you sensed God guiding a choice like this?",
     "choices": {
      "pick": {
       "label": "Ask your mom to decide, since she has always known you well",
       "impact": "Her opinion is worth hearing, and she likely sees things in you that you don’t. But handing her the decision lets you avoid owning it, and you may spend the fall wondering about the other one. Her insight helps most when you still do the choosing.",
       "next": "Ask her instead, “Where have you seen me most alive?” Then make the decision yourself.",
       "close": "Good counsel shapes a decision. It doesn’t replace it."
      },
      "lists": {
       "label": "Talk through what each would give and cost with your mom, pray, and decide tonight",
       "impact": "Naming what each option gives and takes turns a vague pull into a choice you can actually weigh. Your mom may see something you’ve missed, and praying reminds you that God cares about ordinary Thursdays too. Both are good, so you can decide without fear.",
       "next": "Make the call, then tell Imani plainly, “I’m cooking meals this fall, but I’ll come to the concert.” Or the reverse.",
       "close": "Between two good options, you can choose in peace."
      },
      "imani": {
       "label": "Text Imani, “Fine, sign me up,” just to end the back-and-forth",
       "impact": "Ending the pull feels like relief, and serving beside a friend is a real good. But a decision made to stop the texts isn’t really yours, and a weekly commitment is a lot to give to something you didn’t choose. By November it could feel like a chore.",
       "next": "Before sign-ups close, take fifteen minutes with your mom to weigh it. If you still choose choir, it will be your choice, not just Imani’s.",
       "close": "A friend’s vote matters, but it isn’t the only one."
      }
     }
    }
   }
  },
  {
   "id": "wisdom-elective",
   "title": "The elective form",
   "place": "Library · forms due Friday",
   "verse": {
    "ref": "Proverbs 29:25",
    "usfm": "PRO.29.25"
   },
   "text": "Elective forms for next year are due Friday. Tomasz and Leilani are both checking Art 2 and want you with them. You’ve wanted to try coding since fifth grade, but nobody you know is signing up. Leilani taps your form with her pencil. Your stomach tightens.",
   "ask": "Your pencil is over the form. What do you do?",
   "alt": "In a library, two friends at a table smile and point toward the paper you are holding.",
   "talk": "When have you chosen something mostly because your friends did? What helps you choose what fits you?",
   "adult": "mom",
   "scene": {
    "bg": "library",
    "me": [
     "uneasy",
     "hold",
     "paper"
    ],
    "them": [
     [
      "k11",
      "smile",
      "point"
     ],
     [
      "k8",
      "happy",
      "hold",
      "pencil"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "art",
     "kind": "risky",
     "act": "giveIn",
     "label": "Check Art 2 so the three of you can stay together",
     "impact": "Wanting to be with your friends makes a lot of sense, and art could be fun. But you’d be giving up something you’ve wanted for years to avoid feeling alone for one class period. Friends usually stay friends even with different classes.",
     "next": "Ask yourself, “If they weren’t taking it, what would I pick?” If the answer is coding, you can still change the form before Friday.",
     "close": "Good friends can sit in different rooms and still be friends."
    },
    {
     "id": "later",
     "kind": "mixed",
     "act": "silent",
     "label": "Leave the form blank and say you’ll decide later",
     "impact": "Taking time to think can be wise, and it stops the pressure for now. But if you only wait so you don’t have to disappoint your friends, Friday will bring the same feeling. A last-minute choice often turns into whatever is easiest.",
     "next": "Use the time on purpose. Tonight, pray about it and ask Mom, “What do you think I’d enjoy?” Then decide by Thursday.",
     "close": "Waiting helps when you use the time to think."
    },
    {
     "id": "coding",
     "kind": "strong",
     "act": "kind",
     "label": "Check coding and tell them with a smile, “I’m trying coding. Save me a seat at lunch, okay?”",
     "impact": "Saying it warmly shows your friends this is about the class, not about them. Choosing what fits you, even when it feels a little lonely, is part of growing wise. God goes with you into rooms where you don’t know anyone yet.",
     "next": "Make a lunch plan with Tomasz and Leilani so you still have time together. On the first day of coding, say hi to one new person.",
     "close": "You can love your friends and still make your own choices."
    }
   ],
   "levels": {
    "upper": {
     "title": "The club form",
     "text": "Forms for spring clubs are due Friday. Tomasz and Leilani are picking Art Club and want you with them. You have wanted to try Coding Club for a long time. But nobody you know is in it. Leilani taps your form and grins.",
     "ask": "Your pencil is over the form. What do you do?",
     "talk": "Have you ever picked something just because your friends did? What helps you choose what is right for you?",
     "choices": {
      "art": {
       "label": "Check Art Club so the three of you stay together",
       "impact": "Wanting to be with your friends makes sense. Art could be fun too. But you would give up something you really wanted. Friends can stay friends in different clubs.",
       "next": "Ask yourself, “If they weren’t in art, what would I pick?” You can still change the form before Friday.",
       "close": "Good friends stay friends in different rooms."
      },
      "later": {
       "label": "Leave the form blank and say you’ll decide later",
       "impact": "Taking time to think can be smart. But if you wait just to avoid saying no to your friends, Friday will feel the same. You might pick whatever is easiest.",
       "next": "Pray about it tonight. Ask Mom, “What do you think I’d enjoy?” Then decide by Thursday.",
       "close": "Waiting helps when you use the time to think."
      },
      "coding": {
       "label": "Check Coding Club and say, “I’m trying coding. Let’s still eat lunch together.”",
       "impact": "Saying it kindly shows your friends you still like them. Picking what fits you takes courage. God is with you, even in a room full of new kids.",
       "next": "Make a lunch plan with your friends. At Coding Club, say hi to one new kid.",
       "close": "You can love your friends and still choose for yourself."
      }
     }
    },
    "early": {
     "title": "Paint or build?",
     "place": "Library · club sign-up day",
     "text": "You get to pick a fun club. Tomasz and Leilani pick painting. They want you to pick it too. You really want to try the building club. Nobody else you know is going.",
     "ask": "What do you pick?",
     "talk": "Did you ever pick something just because a friend did? How did it go?",
     "choices": {
      "art": {
       "label": "Pick painting so you can be with them",
       "impact": "You like your friends. That makes sense. But you really wanted to build.",
       "next": "Ask yourself, “What do I want to try?” You can still change it.",
       "close": "Friends are still friends in different clubs."
      },
      "later": {
       "label": "Say, “I don’t know yet,” and wait",
       "impact": "Thinking first is good. But waiting will not make it easier. Your friends will still ask.",
       "next": "Ask God to help you. Ask Mom what she thinks. Then pick.",
       "close": "Thinking helps when you really do it."
      },
      "coding": {
       "label": "Pick building and say, “Let’s play at recess!”",
       "impact": "Your friends know you still like them. You get to try what you wanted. God is with you in new places.",
       "next": "Play with them at recess. At building club, say hi to a new kid.",
       "close": "You can pick what is right for you."
      }
     }
    },
    "high": {
     "title": "Course sign-up week",
     "place": "Library · sign-ups close Friday",
     "text": "Course requests for junior year close Friday. Tomasz and Leilani are both taking Studio Art and want you in it with them. You’ve been curious about computer science for years, but nobody you know is taking it, and it meets during their lunch period. Leilani taps your screen and grins.",
     "ask": "The request closes Friday. What do you do?",
     "talk": "Where do you notice yourself choosing what is comfortable over what you actually want? What helps you choose with your own mind?",
     "choices": {
      "art": {
       "label": "Request Studio Art so the three of you stay together",
       "impact": "Wanting your people around you is completely human, and art could be good. But you would be setting aside something you’ve wanted for years to avoid one lonely class period. Friendships that matter usually survive different schedules.",
       "next": "Ask yourself honestly, “If they weren’t taking it, what would I pick?” If the answer is computer science, change the request before Friday.",
       "close": "Real friends can handle you sitting in a different room."
      },
      "later": {
       "label": "Leave the request blank and tell them you’re still deciding",
       "impact": "Giving a decision time can be wise, and it eases the pressure for now. But if you’re only stalling so you don’t have to disappoint anyone, Friday will bring the same tension. A last-minute decision usually slides toward the easiest option.",
       "next": "Use the time on purpose. Pray about it tonight, ask Mom or a teacher what they’ve seen you enjoy, and decide by Thursday.",
       "close": "Waiting is wise only if you use it to think."
      },
      "coding": {
       "label": "Request computer science and tell them, “I’m trying it. Let’s keep Friday lunches.”",
       "impact": "Saying it warmly makes clear this is about a class, not about them. Choosing what fits you when it costs a little comfort is part of becoming wise. And trusting God with a room full of strangers is often how new friendships begin.",
       "next": "Set up a standing lunch or weekend plan with Tomasz and Leilani. On the first day of class, introduce yourself to one person.",
       "close": "You can love your friends and still choose your own path."
      }
     }
    },
    "adult": {
     "title": "The training sign-up",
     "place": "Office library · sign-ups close Friday",
     "text": "Your workplace is paying for one training course each this year. Tomasz and Leilani, your closest coworkers, are signing up for the leadership workshop and want you there too. You’ve wanted to learn data analysis for a long time, but nobody you know is taking it. Leilani taps your form and grins.",
     "ask": "Sign-ups close Friday. What do you do?",
     "talk": "Where do you notice yourself choosing what keeps people comfortable over what you are actually called to? What helps you decide freely?",
     "choices": {
      "art": {
       "label": "Sign up for the leadership workshop so the three of you go together",
       "impact": "Wanting company in something new is natural, and the workshop could be useful. But you would be setting aside a skill you’ve wanted for years to avoid a few awkward sessions alone. Good work friendships usually survive different schedules.",
       "next": "Ask yourself, “If they weren’t going, what would I choose?” If the answer is data analysis, change the form before Friday.",
       "close": "Friendship doesn’t require the same calendar."
      },
      "later": {
       "label": "Leave the form blank and tell them you’re still deciding",
       "impact": "Not rushing a decision can be wise, and it lowers the pressure for now. But if you’re only stalling to avoid letting them down, Friday will bring the same tension. Decisions made at the deadline tend to drift toward the easiest option.",
       "next": "Use the time on purpose. Pray about it, ask a close friend or mentor what they’ve seen you do well, and decide by Thursday.",
       "close": "Waiting is wise only if you use it to think."
      },
      "coding": {
       "label": "Sign up for data analysis and tell them, “I’m trying this one. Let’s compare notes over lunch.”",
       "impact": "Saying it warmly makes clear this is about a course, not about them. Choosing what fits your gifts when it costs a little comfort is part of growing wise. The fear of what people think loosens its grip when you trust God with the outcome.",
       "next": "Put a lunch with Tomasz and Leilani on the calendar for after the courses. In the first session, introduce yourself to one new person.",
       "close": "You can value your friends and still choose your own path."
      }
     }
    }
   }
  },
  {
   "id": "wisdom-tablet",
   "title": "Today only",
   "place": "School bus · ride home",
   "verse": {
    "ref": "Proverbs 19:2",
    "usfm": "PRO.19.2"
   },
   "text": "On the ride home, Rafael, an eighth grader, holds up his old tablet. “Forty dollars, but only if you bring it tomorrow,” he says. You have exactly forty dollars saved for a new bike. The screen has a small crack, but it turns on. Your heart is pounding.",
   "ask": "Rafael wants an answer now. What do you do?",
   "alt": "On a school bus, an older student grins and holds a device out toward you while you sit tense.",
   "talk": "When have you felt rushed to decide something? What helps you slow down when a choice feels exciting?",
   "adult": "dad",
   "scene": {
    "bg": "bus",
    "me": [
     "hopeful",
     "tense"
    ],
    "them": [
     [
      "k5",
      "cheeky",
      "offer",
      "phone"
     ]
    ]
   },
   "choices": [
    {
     "id": "wait",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “I can’t decide today. I need to ask my parents first,” and talk to Dad tonight",
     "impact": "Slowing down gives you time to ask good questions, like whether it works well and whether you even need it. Dad might spot problems you can’t see on a bumpy bus. If it’s a real deal, it will usually still be a deal tomorrow.",
     "next": "Tonight, show Dad what you know about it and pray about what you’re saving for. Then decide together whether the bike or the tablet matters more.",
     "close": "A good choice can almost always wait one day."
    },
    {
     "id": "deal",
     "kind": "risky",
     "act": "giveIn",
     "label": "Shake on it and promise to bring the money tomorrow",
     "impact": "It’s exciting, and forty dollars for a tablet sounds great. But a rushed deal skips every question, like what else is wrong with it and why he’s in such a hurry. If it stops working next week, your bike money could be gone.",
     "next": "It’s not too late. Tell Rafael tomorrow, “I need to check with my dad before I buy anything.” Then talk it over at home.",
     "close": "Rushed choices often cost more than they look."
    },
    {
     "id": "hold",
     "kind": "mixed",
     "act": "share",
     "label": "Give Rafael ten dollars now to hold it for you while you think",
     "impact": "Wanting time to think is smart. But handing over money first ties you to the deal before you’ve asked anyone wise. If you change your mind, that ten dollars may be hard to get back.",
     "next": "Ask for time without paying: “Can I tell you Friday? I want to talk to my dad.”",
     "close": "You can ask for time without paying for it."
    }
   ],
   "levels": {
    "upper": {
     "text": "On the bus, Rafael, an older kid, holds up his old tablet. “Forty dollars, but only if you bring it tomorrow,” he says. You have exactly forty dollars saved for a bike. The screen has a crack, but it works. Your heart pounds.",
     "ask": "Rafael wants an answer now. What do you do?",
     "talk": "When have you felt rushed to decide something? What helps you slow down?",
     "choices": {
      "wait": {
       "label": "Say, “I need to ask my parents first,” and talk to Dad tonight",
       "impact": "Waiting gives you time to ask questions. Dad might notice problems you missed. If it is a good deal, it will still be good tomorrow.",
       "next": "Tell Dad about it tonight and pray about it. Then decide together if the bike or the tablet matters more.",
       "close": "A good choice can almost always wait a day."
      },
      "deal": {
       "label": "Shake on it and promise to bring the money tomorrow",
       "impact": "It feels exciting, and a tablet sounds great. But you did not ask any questions first. If it breaks next week, your bike money is gone.",
       "next": "Tell Rafael tomorrow, “I need to check with my dad first.” Then talk about it at home.",
       "close": "Rushed choices often cost more than they look."
      },
      "hold": {
       "label": "Give Rafael ten dollars now so he saves it for you",
       "impact": "Wanting time to think is smart. But paying first ties you to the deal. If you change your mind, you might not get the ten dollars back.",
       "next": "Ask for time without paying: “Can I tell you Friday? I want to ask my dad.”",
       "close": "You can ask for time without paying for it."
      }
     }
    },
    "early": {
     "text": "On the bus, a big kid named Rafael has an old tablet. He says, “Give me all your coins tomorrow, and it’s yours.” You are saving for a bike. You feel excited.",
     "ask": "Rafael wants to know now. What do you do?",
     "talk": "Did you ever want something right away? What helps you wait?",
     "choices": {
      "wait": {
       "label": "Say, “I have to ask my dad first.”",
       "impact": "You do not rush. Dad can help you think. If it is a good idea, it can wait.",
       "next": "Tell Dad about it tonight. Pray and pick together.",
       "close": "Good choices can wait a day."
      },
      "deal": {
       "label": "Say, “Yes! I’ll bring my coins!”",
       "impact": "It feels fun to say yes. But you did not ask Dad. The tablet might not work well.",
       "next": "Tell Rafael, “Wait. I need to ask my dad first.”",
       "close": "Fast yes can be a sad yes."
      },
      "hold": {
       "label": "Give him some coins to save it for you",
       "impact": "You want time to think. That is good. But now some coins are gone.",
       "next": "Just say, “I will tell you later. I need to ask Dad.”",
       "close": "You can wait without paying."
      }
     }
    },
    "high": {
     "place": "Activity bus · after practice",
     "text": "On the activity bus, Rafael, a senior, holds up his old phone. “A hundred and twenty, cash tomorrow, or I sell it to someone else,” he says. That is almost exactly what you’ve saved toward a car. The phone has a cracked corner, but it turns on. Your pulse picks up.",
     "ask": "Rafael wants an answer before his stop. What do you do?",
     "talk": "When have you felt pressure to decide fast? What does a deadline someone else sets do to your judgment?",
     "choices": {
      "wait": {
       "label": "Tell him, “I don’t buy anything the same day. I’ll talk to my dad tonight”",
       "impact": "Slowing down lets you ask the questions a rushed buyer skips, like the battery, whether it is locked, and whether you need it at all. Dad might catch what you miss on a bouncing bus. A fair deal usually survives a day.",
       "next": "Tonight, walk Dad through the offer and pray about what you are really saving for. Decide together whether the car fund or the phone matters more.",
       "close": "If a deal can’t wait a day, it probably isn’t a good one."
      },
      "deal": {
       "label": "Shake on it and promise to bring the cash tomorrow",
       "impact": "It’s tempting, and the price looks great. But a same-day deal skips every question, like why he’s in such a hurry and what isn’t showing on the screen. If it fails next month, the car fund takes the hit and there’s no getting it back.",
       "next": "Tell Rafael tomorrow, “I need to check with my dad before I buy anything.” Backing out of a handshake now is easier than regretting it later.",
       "close": "Rushed decisions usually cost more than they look."
      },
      "hold": {
       "label": "Give Rafael twenty dollars now to hold it while you think",
       "impact": "Wanting time to decide is wise. But putting money down first ties you to the deal before you’ve asked anyone you trust, and a deposit between friends is easy to lose if you change your mind.",
       "next": "Ask for time without paying: “Can I tell you Friday? I want to run it by my dad.”",
       "close": "Asking for time shouldn’t cost you anything."
      }
     }
    },
    "adult": {
     "place": "Commuter bus · ride home",
     "text": "On the ride home, Rafael, a coworker, holds up his barely used laptop. “Four hundred, cash tomorrow, or it goes to someone else,” he says. That is almost exactly what you set aside for the car repair. It looks great, and your old one is failing. Your pulse quickens.",
     "ask": "Rafael wants an answer before his stop. What do you do?",
     "talk": "When have you made a fast decision you later regretted, or a slow one you were glad of? Who helps you think through money choices?",
     "choices": {
      "wait": {
       "label": "Tell him, “I don’t buy anything the same day. I’ll talk it over with my dad tonight”",
       "impact": "Slowing down gives you room for the questions a rushed buyer skips, like the repair money, the battery, and whether you need it now. Your dad has made a lot of money decisions, and a fair offer usually survives a day.",
       "next": "Tonight, call your dad, lay out the offer and the car repair side by side, and pray about it. Then give Rafael a clear answer.",
       "close": "If a deal can’t wait a day, it probably isn’t a good one."
      },
      "deal": {
       "label": "Shake on it and promise to bring the cash tomorrow",
       "impact": "It’s tempting, and the price is good. But a deadline someone else sets can push you past every sensible question, and the money was already meant for the car. If the laptop disappoints, the repair still needs paying.",
       "next": "Tell Rafael tomorrow, “I spoke too fast. I need a few days before I buy anything.” Then weigh it with someone you trust.",
       "close": "Rushed decisions usually cost more than they look."
      },
      "hold": {
       "label": "Give Rafael fifty dollars now to hold it while you think",
       "impact": "Wanting time is wise. But putting money down ties you to the deal before you’ve talked with anyone, and a deposit between coworkers is awkward to ask back if you change your mind.",
       "next": "Ask for time without paying: “Can I tell you Friday? I want to talk it over first.”",
       "close": "Asking for time shouldn’t cost you anything."
      }
     }
    }
   }
  },
  {
   "id": "wisdom-violin",
   "title": "Done with violin",
   "place": "Grandma’s kitchen · after lessons",
   "verse": {
    "ref": "Proverbs 15:22",
    "usfm": "PRO.15.22"
   },
   "text": "Four years of violin, and today’s lesson went badly again. Your friend Kwame quit trumpet last month and says it was the best thing he ever did. Grandma sets down two cups of tea. “You’re quiet today,” she says. You want to shove the case in the closet.",
   "ask": "Grandma is waiting. What do you do?",
   "alt": "In a kitchen, your grandma leans across the table with a caring look and one hand out while you sit with your arms crossed.",
   "talk": "Who do you go to when you want to quit something? What helps you tell a hard week from a real change?",
   "adult": "grandma",
   "scene": {
    "bg": "home",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "grandma",
      "caring",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "fine",
     "kind": "mixed",
     "act": "silent",
     "label": "Say, “Nothing’s wrong,” and keep going to lessons without telling anyone how you feel",
     "impact": "Sticking with something hard can be a good thing. But hiding how you feel means nobody can help you figure out whether this is a rough patch or a real change. The feeling may keep growing quietly.",
     "next": "Tell Grandma one honest sentence: “I’m thinking about quitting, and I don’t know if I should.”",
     "close": "Hard feelings are easier to sort out with someone wise."
    },
    {
     "id": "quit",
     "kind": "risky",
     "act": "refuse",
     "label": "Tell Grandma, “I’m quitting. Kwame says it’s the best thing he ever did”",
     "impact": "After a bad lesson, quitting can feel like the fastest way to feel better. But deciding on your worst day, with advice from one friend who wanted out of something else, leaves out a lot. Next month you might miss it.",
     "next": "Try, “I’m really frustrated tonight. Can we talk about it this weekend, when I’m calmer?”",
     "close": "Big choices usually go better on a calm day."
    },
    {
     "id": "ask",
     "kind": "strong",
     "act": "ask",
     "label": "Tell Grandma you’re thinking of quitting and ask what she thinks, then plan to ask your teacher too",
     "impact": "Grandma has listened to you play for years, and your teacher knows what is hard about this stage. Hearing from more than one wise person helps you see whether this is a bad week or a real change. Praying about it together can calm you down.",
     "next": "Ask Grandma, “Will you pray with me about it?” Then write one question for your teacher, like “Is this part hard for everyone?”",
     "close": "Wise plans usually come from more than one voice."
    }
   ],
   "levels": {
    "upper": {
     "text": "You have played violin for four years, and today’s lesson went badly again. Your friend Kwame quit trumpet and says it was the best thing ever. Grandma sets down two cups of cocoa. “You’re quiet today,” she says. You want to quit.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "Who do you talk to when you want to quit something? How can you tell a bad day from a real change?",
     "choices": {
      "fine": {
       "label": "Say, “Nothing’s wrong,” and keep going without telling anyone",
       "impact": "Sticking with hard things can be good. But if you hide how you feel, nobody can help. The feeling might keep growing.",
       "next": "Tell Grandma, “I’m thinking about quitting. I don’t know if I should.”",
       "close": "Hard feelings are easier with someone wise."
      },
      "quit": {
       "label": "Say, “I’m quitting. Kwame says it’s the best thing ever”",
       "impact": "After a bad lesson, quitting sounds like relief. But this is your worst day, and Kwame is only one voice. Next month you might miss playing.",
       "next": "Try, “I’m upset tonight. Can we talk about it this weekend?”",
       "close": "Big choices go better on a calm day."
      },
      "ask": {
       "label": "Tell Grandma you might quit and ask what she thinks",
       "impact": "Grandma has heard you play for years. Your teacher knows what is hard right now. Asking more than one wise person helps you see clearly. Praying together can help you calm down.",
       "next": "Ask Grandma, “Will you pray with me about it?” Then ask your teacher, “Is this part hard for everyone?”",
       "close": "Good plans usually come from more than one voice."
      }
     }
    },
    "early": {
     "title": "No more piano",
     "text": "Piano was hard again today. Your friend Kwame quit his music class. He says it is great. Grandma gives you a snack. “You look sad,” she says. You want to quit.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "Who do you talk to when something feels too hard?",
     "choices": {
      "fine": {
       "label": "Say, “I’m fine,” and keep it inside",
       "impact": "You keep going. That is good. But Grandma can’t help if she doesn’t know.",
       "next": "Tell Grandma, “Piano feels too hard. I want to quit.”",
       "close": "Tell someone how you feel."
      },
      "quit": {
       "label": "Say, “I quit! Kwame did.”",
       "impact": "You are mad, so quitting sounds good. But today was just one bad day. You might miss piano later.",
       "next": "Say, “I’m mad today. Can we talk about it later?”",
       "close": "Big choices go better when you are calm."
      },
      "ask": {
       "label": "Tell Grandma you want to quit and ask her",
       "impact": "Grandma has heard you play a lot. She can help you think. You can pray together too.",
       "next": "Ask Grandma, “Can we pray about it?” Ask your teacher too.",
       "close": "Wise people help you choose."
      }
     }
    },
    "high": {
     "place": "Grandma’s kitchen · after a rehearsal",
     "text": "You’ve played violin since you were small, and tonight’s youth orchestra rehearsal was rough again. Kwame dropped band in the fall and swears it freed up his whole life. Grandma, who drives you every week, sets two mugs on the table. “You’re quiet tonight,” she says. Part of you is ready to be done.",
     "ask": "Grandma is waiting for an answer. What do you do?",
     "talk": "Whose advice do you seek when you’re thinking about stepping away from something? How do you tell burnout from a real calling to change?",
     "choices": {
      "fine": {
       "label": "Say, “Nothing’s wrong,” and keep showing up without telling anyone what you’re thinking",
       "impact": "Pushing through a hard season can be a real strength. But keeping it all inside means nobody can help you sort out whether this is a slump or something that’s actually ended. Unspoken frustration tends to grow.",
       "next": "Give Grandma one honest sentence: “I’m thinking about quitting, and I honestly don’t know if I should.”",
       "close": "Hard feelings get clearer when you say them to someone wise."
      },
      "quit": {
       "label": "Tell Grandma, “I’m done. Kwame quit band and it was the best thing he did”",
       "impact": "After a bad rehearsal, quitting can feel like the quickest relief. But deciding on your worst night, guided by one friend who was leaving something different, leaves out most of the picture. Next season you might miss it more than you expect.",
       "next": "Try, “I’m frustrated tonight. Can we talk this weekend when I’ve cooled off?” Then actually have that talk.",
       "close": "Big decisions deserve a calmer day than this one."
      },
      "ask": {
       "label": "Tell Grandma you’re thinking of quitting, ask her honest view, and plan to talk to your director",
       "impact": "Grandma has watched you grow as a player, and your director knows what this stage demands. Hearing from more than one wise voice helps you tell a slump from a true change in direction. Praying about it together can settle the storm.",
       "next": "Ask Grandma, “Will you pray with me about this?” Then write down one question for your director, like “Is this plateau normal?”",
       "close": "Plans hold up better with more than one wise voice."
      }
     }
    },
    "adult": {
     "title": "Done with the choir",
     "place": "Grandma’s kitchen · after rehearsal",
     "text": "You’ve sung in the church choir for ten years, and tonight’s rehearsal left you drained again. Your friend Kwame stepped down from the worship team last spring and says it was the best decision he made. Grandma sets two mugs of tea on the table. “You’re quiet tonight,” she says. Part of you wants to email the director and quit tonight.",
     "ask": "Grandma is waiting. What do you do?",
     "talk": "Whose counsel do you seek before stepping away from a commitment? How do you tell weariness from a real call to change?",
     "choices": {
      "fine": {
       "label": "Say, “Nothing’s wrong,” and keep going to rehearsals without telling anyone what you’re weighing",
       "impact": "Faithfulness through a dry season can be a real strength. But keeping it all inside means nobody can help you tell whether this is a passing weariness or a season that has ended. Unspoken frustration tends to harden.",
       "next": "Give Grandma one honest sentence: “I’m thinking about stepping down, and I don’t know if I should.”",
       "close": "Hard feelings get clearer when you say them to someone wise."
      },
      "quit": {
       "label": "Tell Grandma, “I’m done. Kwame stepped away and never looked back,” and send the email tonight",
       "impact": "After a draining night, stepping down can feel like instant relief. But deciding at your lowest point, guided by one friend whose situation was different, leaves out most of the picture. In a month you might miss it more than you expect.",
       "next": "Save the email as a draft. Tell her, “I’m worn out tonight. Can we talk this weekend?” Then talk with the choir director, too.",
       "close": "Big decisions deserve a calmer day than this one."
      },
      "ask": {
       "label": "Tell Grandma you’re thinking of stepping down, ask her honest view, and plan to see the director",
       "impact": "Grandma has watched you serve for years, and the director knows what the choir needs and what a break might look like. Hearing from more than one wise voice helps you tell weariness from a real change. Praying about it together can quiet the storm.",
       "next": "Ask Grandma, “Will you pray with me about this?” Then ask the director whether a season off is possible rather than a full goodbye.",
       "close": "Plans hold up better with more than one wise voice."
      }
     }
    }
   }
  },
  {
   "id": "wisdom-lamp",
   "title": "The advanced math letter",
   "place": "Your room · late at night",
   "verse": {
    "ref": "Psalm 119:105",
    "usfm": "PSA.119.105"
   },
   "text": "A letter says you can move up to advanced math next year. It means more homework, and your friend Sofia won’t be in your class. It’s past ten, and your mind keeps spinning. Your Bible sits on the nightstand, and your phone is right next to it.",
   "ask": "You can’t sleep. What do you do?",
   "alt": "In a dim bedroom under a soft light, you sit thinking while holding a book.",
   "talk": "Where do you turn first when you have a big choice to make? Has something from the Bible ever helped you decide?",
   "adult": "mom",
   "scene": {
    "bg": "room",
    "me": [
     "thinking",
     "hold",
     "book"
    ],
    "them": [],
    "extra": "light"
   },
   "choices": [
    {
     "id": "read",
     "kind": "strong",
     "act": "read",
     "label": "Read a few verses about wisdom, pray, jot down your questions, and plan to talk with Mom tomorrow",
     "impact": "The Bible doesn’t name your math class, but it shows you how to ask God for wisdom and how to look for wise people. Writing your questions down lets your mind rest. Tomorrow, Mom and your teacher can help answer them.",
     "next": "Write three questions, like “How much homework is it?” and “Can I switch back?” Put them by your shoes so you remember them.",
     "close": "God’s word lights the next step, even when the whole path isn’t clear yet."
    },
    {
     "id": "flip",
     "kind": "mixed",
     "act": "pray",
     "label": "Ask God for a sign, flip your Bible open, and treat the first verse you see as your answer",
     "impact": "Turning to God and the Bible is a good instinct. But a random verse could mean almost anything, and it was never about your math class. You might feel sure of an answer the verse doesn’t really give.",
     "next": "Read a whole passage instead, like a chapter of Proverbs, and ask, “What does this say about choosing wisely?” Then talk it over with Mom.",
     "close": "The Bible guides best when you read it, not when you flip it."
    },
    {
     "id": "scroll",
     "kind": "risky",
     "act": "phone",
     "label": "Grab your phone and read what strangers online say about advanced math until you fall asleep",
     "impact": "Wanting more information makes sense. But strangers online don’t know you or your school, and scrolling late usually makes worries bigger, not smaller. Tomorrow you could be tired and more confused than before.",
     "next": "Put the phone across the room, hand the worry to God in a short prayer, and save your questions for Mom and your teacher.",
     "close": "Late-night scrolling rarely answers a daytime question."
    }
   ],
   "levels": {
    "upper": {
     "title": "The harder math class",
     "text": "A note from school says you can join the harder math group next year. It means more homework. Your friend Sofia won’t be in it. It’s late, and your mind keeps spinning. Your Bible is on the nightstand, next to the tablet.",
     "ask": "You can’t sleep. What do you do?",
     "talk": "Where do you turn when you have a big choice? Has a Bible story ever helped you decide something?",
     "choices": {
      "read": {
       "label": "Read a few verses, pray, write your questions, and plan to talk to Mom",
       "impact": "The Bible does not name your math group. But it shows you how to ask God for wisdom. Writing questions down helps your mind rest. Mom can help you answer them.",
       "next": "Write three questions, like “How much homework is it?” Put them by your shoes for the morning.",
       "close": "God’s word lights the next step, even when you can’t see far."
      },
      "flip": {
       "label": "Ask God for a sign, flip your Bible open, and take the first verse as the answer",
       "impact": "Going to God is a good idea. But a random verse could mean almost anything. It was never about your math group.",
       "next": "Read a whole story or a chapter of Proverbs instead. Then talk it over with Mom.",
       "close": "The Bible helps most when you read it, not flip it."
      },
      "scroll": {
       "label": "Grab the tablet and watch videos about math class until you fall asleep",
       "impact": "Wanting to know more makes sense. But late-night screens usually make worries bigger. Tomorrow you could feel tired and more mixed up.",
       "next": "Put the tablet away, say a short prayer, and save your questions for Mom.",
       "close": "Late-night screens rarely answer daytime questions."
      }
     }
    },
    "early": {
     "title": "The new reading group",
     "place": "Your room · bedtime",
     "text": "Your teacher says you can join a new reading group. The books are harder. Your friend Sofia stays in the old group. Now it is bedtime. You can’t stop thinking about it.",
     "ask": "You can’t sleep. What do you do?",
     "talk": "Who helps you when you have a big choice?",
     "choices": {
      "read": {
       "label": "Look at your Bible, pray, and plan to ask Mom",
       "impact": "You tell God about it. You feel calmer. Mom can help you think in the morning.",
       "next": "In the morning, say, “Mom, can we talk about reading group?”",
       "close": "God helps you take the next step."
      },
      "flip": {
       "label": "Open your Bible fast and pick any page",
       "impact": "Going to God is good. But one fast page will not tell you about reading group.",
       "next": "Ask Mom to read a Bible story with you. Then talk about it.",
       "close": "The Bible helps when you read it."
      },
      "scroll": {
       "label": "Sneak the tablet and watch shows",
       "impact": "Shows feel fun for a bit. But you stay up late. Then you are tired and still worried.",
       "next": "Put the tablet away. Pray, and ask Mom in the morning.",
       "close": "Sleep helps your worries get smaller."
      }
     }
    },
    "high": {
     "title": "The honors track",
     "text": "Your counselor emailed: you’ve been recommended for the honors math track next year. It means heavier homework during soccer season, and Sofia won’t be in your classes anymore. It’s almost midnight and your mind won’t stop running. Your Bible is on the nightstand, and your phone is right beside it.",
     "ask": "You can’t sleep. What do you do?",
     "talk": "Where do you turn first when you face a big decision? How has Scripture actually shaped a choice you’ve made?",
     "choices": {
      "read": {
       "label": "Read a passage on wisdom, pray, write down your real questions, and plan to talk to Mom",
       "impact": "Scripture won’t name your schedule, but it does show you how to ask God for wisdom and to seek out wise people. Writing your questions down lets your mind settle enough to sleep. Tomorrow, Mom and your counselor can help answer them.",
       "next": "Write three questions, like “What happens if I fall behind?” and “Can I switch back?” Bring them to your counselor this week.",
       "close": "God’s word lights the next step, even when the whole path isn’t visible."
      },
      "flip": {
       "label": "Ask God for a sign, open your Bible at random, and treat the first verse as the answer",
       "impact": "Bringing this to God is a good instinct. But a random verse can be bent to mean almost anything, and you could walk away certain of something it never said. That isn’t how the Bible was meant to guide.",
       "next": "Read a whole passage instead, maybe a chapter of Proverbs or James 1, and ask what it says about choosing wisely. Then talk it through with Mom.",
       "close": "The Bible guides best when you read it, not when you roll it like dice."
      },
      "scroll": {
       "label": "Grab your phone and read forum threads about honors math until you finally fall asleep",
       "impact": "Wanting information makes sense. But strangers online don’t know you, your school or your season, and late-night scrolling tends to feed anxiety rather than answer it. You’d face tomorrow tired and more unsettled.",
       "next": "Put the phone across the room, hand the worry to God in a short prayer, and save your questions for Mom and your counselor.",
       "close": "Midnight scrolling rarely answers a daytime question."
      }
     }
    },
    "adult": {
     "title": "The transfer offer",
     "place": "Your bedroom · late at night",
     "text": "Your manager offered you a promotion that would mean transferring to the office across the state. It pays more, but it means moving your family away from friends and from Sofia, the neighbor who has become like a sister. It’s past midnight. Your Bible is on the nightstand, and your phone is right beside it.",
     "ask": "You can’t sleep. What do you do?",
     "talk": "Where do you turn first when you face a decision that affects others? How has Scripture actually guided a choice you’ve made?",
     "choices": {
      "read": {
       "label": "Read a passage on wisdom, pray, write down your real questions, and plan to talk it over tomorrow",
       "impact": "Scripture won’t name the job, but it does show you how to ask God for wisdom and to seek out wise counsel. Writing your questions down lets your mind settle enough to rest. Tomorrow, your family and a trusted friend can help weigh them.",
       "next": "Write three questions, like “What would this cost the kids?” and “Is there another path?” Bring them to your family this week.",
       "close": "God’s word lights the next step, even when the whole path isn’t visible."
      },
      "flip": {
       "label": "Ask God for a sign, open your Bible at random, and treat the first verse you see as the answer",
       "impact": "Bringing the decision to God is right. But a random verse can be bent to mean almost anything, and you could act with confidence on something it never said. Scripture guides through reading and reflection, not chance.",
       "next": "Read a whole passage instead, perhaps Proverbs 3 or James 1, and ask what it says about wise choosing. Then talk it through with someone you trust.",
       "close": "The Bible guides best when you read it, not when you roll it like dice."
      },
      "scroll": {
       "label": "Grab your phone and read strangers’ stories about moving for work until you fall asleep",
       "impact": "Wanting information is reasonable. But strangers online don’t know your family, and late-night scrolling usually feeds anxiety rather than answering it. You’d face tomorrow tired and no closer to a decision.",
       "next": "Put the phone across the room, hand the decision to God in a short prayer, and save your questions for daylight and the people who know you.",
       "close": "Midnight scrolling rarely answers a daytime question."
      }
     }
    }
   }
  },
  {
   "id": "wisdom-creek",
   "title": "The creek after the storm",
   "place": "Church picnic · by the creek",
   "verse": {
    "ref": "Proverbs 22:3",
    "usfm": "PRO.22.3"
   },
   "text": "At the church picnic, Freya wants to cross the creek on the stepping stones. After yesterday’s storm, the water is brown and rushing over half the stones. Other kids are lining up behind her. “Come on, it’s fine,” Freya says. Your chest tightens.",
   "ask": "Freya is waiting at the edge. What do you do?",
   "alt": "At a park, a friend waves you toward the creek while a youth leader stands farther back by the picnic tables.",
   "talk": "When have you noticed a problem before anyone else did? What helps you speak up when everyone else is going ahead?",
   "adult": "leader",
   "scene": {
    "bg": "field",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k9",
      "happy",
      "wave"
     ],
     [
      "leader",
      "neutral",
      "down"
     ]
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "alone",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “Not me,” and walk back to the picnic tables by yourself",
     "impact": "Trusting your gut about the water was wise. But walking off alone leaves Freya and the others at the creek with nobody saying anything. The grown-ups may not even know what’s happening down there.",
     "next": "Go straight to Ms. Tanaka and say, “Some kids want to cross the creek, and the water’s really high today.”",
     "close": "Wise choices can look out for the people around you too."
    },
    {
     "id": "check",
     "kind": "strong",
     "act": "tell",
     "to": "adult",
     "label": "Say, “It’s too fast today. Let’s ask Ms. Tanaka first,” and go get her",
     "impact": "You don’t have to win an argument with Freya. Bringing over a grown-up who can see the water lets a calm adult make the call. Fast, muddy water can be stronger than it looks, so checking first is smart, not scared.",
     "next": "Offer something else to do: “Want to skip rocks from the bank instead?” That keeps the fun going while you wait.",
     "close": "Seeing trouble coming and stepping back is wise, not weak."
    },
    {
     "id": "cross",
     "kind": "risky",
     "act": "giveIn",
     "label": "Follow Freya across, since everyone else is going",
     "impact": "Nobody wants to be the one left on the bank, and it worked fine last summer. But the creek is different today, and a crowd doesn’t make slippery stones any safer. A slip could mean a cold, muddy fall and a lot of worried grown-ups.",
     "next": "Stop at the edge and say, “I’m going to check with Ms. Tanaka first.” It’s okay to change your mind halfway.",
     "close": "A crowd going one way doesn’t make it the wise way."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the church picnic, Freya wants to cross the creek on the stepping stones. After yesterday’s storm, the water is brown and fast. It rushes over some stones. Kids line up behind her. “Come on, it’s fine,” Freya says. Your chest feels tight.",
     "ask": "Freya is waiting. What do you do?",
     "talk": "When have you noticed a problem before others did? What helps you speak up when everyone else is going?",
     "choices": {
      "alone": {
       "label": "Say, “Not me,” and walk back to the picnic by yourself",
       "impact": "Trusting your gut was smart. But the other kids are still at the creek. The grown-ups might not know what is going on.",
       "next": "Go tell Ms. Tanaka, “Some kids want to cross the creek, and the water is really high.”",
       "close": "Wise choices can look out for others too."
      },
      "check": {
       "label": "Say, “It’s too fast today. Let’s ask Ms. Tanaka first,” and go get her",
       "impact": "You don’t have to argue with Freya. A grown-up can look at the water and decide. Fast, muddy water can be stronger than it looks.",
       "next": "Say, “Want to skip rocks from the side instead?” That keeps the fun going.",
       "close": "Stepping back from trouble is smart, not scared."
      },
      "cross": {
       "label": "Follow Freya across because everyone else is going",
       "impact": "Nobody wants to be left behind, and it worked last summer. But the creek is different today. A slip could mean a cold, muddy fall.",
       "next": "Stop at the edge and say, “I’m going to ask Ms. Tanaka first.” You can change your mind.",
       "close": "Everyone going doesn’t make it wise."
      }
     }
    },
    "early": {
     "text": "You are at the church picnic. Freya wants to walk across the creek on the rocks. The water is high and fast today. Other kids line up. You feel scared.",
     "ask": "Freya waves at you. What do you do?",
     "talk": "When did you see something that did not look safe? Who did you tell?",
     "choices": {
      "alone": {
       "label": "Say, “Not me,” and walk away alone",
       "impact": "You did not go in. That is smart. But the other kids are still there.",
       "next": "Tell Ms. Tanaka, “Kids want to cross the creek.”",
       "close": "You can help your friends stay safe too."
      },
      "check": {
       "label": "Say, “Let’s ask Ms. Tanaka,” and get her",
       "impact": "Ms. Tanaka looks at the water. She can decide. Now everyone stays dry and safe.",
       "next": "Say, “Let’s throw rocks in instead.”",
       "close": "Asking a grown-up is smart."
      },
      "cross": {
       "label": "Go across with Freya",
       "impact": "You want to go with your friends. But the rocks are slippery. You could fall in the cold water.",
       "next": "Stop and say, “Wait. I want to ask Ms. Tanaka.”",
       "close": "You can stop and change your mind."
      }
     }
    },
    "high": {
     "title": "High water at the retreat",
     "place": "Youth retreat · by the river",
     "text": "On the youth retreat’s free afternoon, Freya wants a group to wade across the river to the sandbar like last year. After two days of rain, the water is brown, fast and higher on the rocks than you remember. Several people are already pulling off their shoes. “It’s fine, don’t be dramatic,” Freya says.",
     "ask": "The group is heading in. What do you do?",
     "talk": "When have you seen a risk that the people around you were brushing off? What makes it hard to be the cautious voice?",
     "choices": {
      "alone": {
       "label": "Say, “I’m sitting this one out,” and head back to the lodge alone",
       "impact": "Trusting your read on the water was wise. But leaving quietly means the group goes in with nobody naming the risk, and the leaders may not know where anyone is. Wisdom that only protects you leaves half the job undone.",
       "next": "Find Ms. Tanaka right away and say, “A group is about to wade across, and the river is a lot higher than last year.”",
       "close": "Wisdom looks out for the people around you too."
      },
      "check": {
       "label": "Say, “The water’s way up. Let’s check with Ms. Tanaka first,” and go find her",
       "impact": "You don’t need to win a debate on the bank. Bringing a leader who can judge the current lets someone responsible make the call. High, muddy water hides how strong it is, so checking first is good sense, not drama.",
       "next": "Suggest a different plan while you wait: “Let’s hike the ridge trail instead.” It keeps the afternoon fun.",
       "close": "Seeing trouble coming and stepping back is wisdom, not weakness."
      },
      "cross": {
       "label": "Pull off your shoes and wade in behind everyone else",
       "impact": "Nobody wants to be the one who overthinks it, and last year it was easy. But rain changed the river, and a group of confident people doesn’t make the current any weaker. A slip could mean a cold, rough tumble downstream and a very different retreat.",
       "next": "Stop at the edge and say, “I’m going to check with Ms. Tanaka.” Turning back halfway is not failure.",
       "close": "A crowd going one way doesn’t make it the wise way."
      }
     }
    },
    "adult": {
     "title": "High water at the retreat",
     "place": "Church retreat · by the river",
     "text": "On the church family retreat, your friend Freya is rounding up parents and kids to wade across the river to the sandbar like last year. After two days of rain, the water is brown, fast and noticeably higher. A few families are already rolling up their pants. “It’s fine, it’s only knee deep,” Freya says.",
     "ask": "The group is heading in. What do you do?",
     "talk": "When have you seen a risk that others were brushing off? What makes it hard to be the cautious voice among friends?",
     "choices": {
      "alone": {
       "label": "Say, “We’ll sit this one out,” and take your own kids back to the lodge",
       "impact": "Trusting your read on the water was wise, and your own children are safe. But walking away quietly leaves other families going in with nobody naming the risk. The retreat leaders may not know what is happening.",
       "next": "Find Ms. Tanaka, the retreat leader, and say, “A group is about to wade across, and the river is much higher than last year.”",
       "close": "Wisdom looks out for the people around you too."
      },
      "check": {
       "label": "Say, “The river’s way up. Let’s check with Ms. Tanaka first,” and go find her",
       "impact": "You don’t have to win a debate on the bank. Bringing the retreat leader to judge the current lets someone responsible make the call for the whole group. High, muddy water hides its strength, so checking is good sense, not fussing.",
       "next": "Offer another plan while you wait: “Let’s take the kids on the ridge trail instead.” It keeps the afternoon fun.",
       "close": "Seeing trouble coming and stepping back is wisdom, not weakness."
      },
      "cross": {
       "label": "Roll up your pants and wade in with everyone else",
       "impact": "Nobody wants to be the overcautious parent, and last year it was easy. But rain changed the river, and a cheerful crowd doesn’t make the current weaker. A slip could turn a good day into a frightening one for your family and others.",
       "next": "Stop at the edge and say, “I’m going to check with Ms. Tanaka first.” Turning back halfway is not failure.",
       "close": "A crowd going one way doesn’t make it the wise way."
      }
     }
    }
   }
  },
  {
   "id": "wisdom-cousin",
   "title": "Just tell me what to do",
   "place": "Back porch · summer evening",
   "verse": {
    "ref": "Proverbs 20:5",
    "usfm": "PRO.20.5"
   },
   "text": "Your younger cousin Amara is staying with you for the week. On the porch, she says her coach invited her onto the travel soccer team, but her best friend is staying on the town team. “Just tell me what to do,” she says, picking at her shoelace.",
   "ask": "Amara is waiting. What do you do?",
   "alt": "On a porch in the evening, your younger cousin hugs her arms and looks worried while you think with a hand on your chin.",
   "talk": "When someone asks you for advice, how do you decide what to say? Who has helped you think something through?",
   "scene": {
    "bg": "dusk",
    "me": [
     "thinking",
     "chin"
    ],
    "them": [
     [
      "k7",
      "worried",
      "hug"
     ]
    ]
   },
   "choices": [
    {
     "id": "questions",
     "kind": "strong",
     "act": "ask",
     "label": "Ask her questions, like “What do you love about each team?” and offer to pray with her",
     "impact": "Good questions help Amara find what she already thinks, instead of just borrowing your answer. Praying together reminds you both that God cares about her choice too. She might not decide tonight, and that’s okay.",
     "next": "Suggest she tell her mom what she told you: “Say that to your mom. She’ll help you decide.”",
     "close": "Sometimes the wisest help is a good question."
    },
    {
     "id": "coin",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Flip a coin. Heads, travel team”",
     "impact": "Keeping things light can feel kind when someone is stressed. But a coin can’t know what matters to Amara, and the joke might tell her the choice is silly when it feels huge to her. She may stop asking you for help.",
     "next": "Try again: “Sorry, that was a joke. What part feels hardest?” Then really listen.",
     "close": "Big choices feel big, even when they look small to someone else."
    },
    {
     "id": "decide",
     "kind": "mixed",
     "act": "calm",
     "label": "Tell her what you would do: “Travel team, for sure”",
     "impact": "Amara asked, and sharing your view is a real help. But your answer fits you, not her, and she might pick it just to please you. Then she misses the chance to learn how to make a choice herself.",
     "next": "Add, “That’s me, though. What do you want?” Then help her think through her own reasons.",
     "close": "Your advice is a gift, not the final word."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your younger cousin Amara is staying for the week. On the porch, she says her coach asked her to join the travel soccer team. But her best friend is staying on the town team. “Just tell me what to do,” she says. She looks at you like you know.",
     "ask": "Amara is waiting. What do you do?",
     "talk": "When someone asks for your advice, what do you say? Who has helped you think something through?",
     "choices": {
      "questions": {
       "label": "Ask her, “What do you love about each team?” and offer to pray with her",
       "impact": "Questions help Amara find what she already thinks. Praying together reminds you both that God cares about her choice. She doesn’t have to decide tonight.",
       "next": "Tell her, “Say that to your mom. She’ll help you decide.”",
       "close": "Sometimes the best help is a good question."
      },
      "coin": {
       "label": "Laugh and say, “Flip a coin. Heads, travel team”",
       "impact": "A joke can feel friendly. But a coin doesn’t know what matters to Amara. She might feel like her big choice is silly to you.",
       "next": "Say, “Sorry, that was a joke. What part feels hardest?” Then listen.",
       "close": "Big choices feel big, even if they look small."
      },
      "decide": {
       "label": "Tell her what you would do: “Travel team, for sure”",
       "impact": "She asked, and sharing your idea helps. But your answer fits you, not her. She might pick it just to make you happy.",
       "next": "Add, “That’s me, though. What do you want?” Then help her think.",
       "close": "Your advice helps, but it isn’t the final word."
      }
     }
    },
    "early": {
     "text": "Your little cousin Amara is staying over. She can join a new soccer team. But her best friend is on the old team. “You pick for me,” she says. She looks worried.",
     "ask": "Amara is waiting. What do you do?",
     "talk": "When a friend needs help to choose, what can you say?",
     "choices": {
      "questions": {
       "label": "Ask, “What do you like about each team?”",
       "impact": "Amara thinks about it. She tells you what she likes. You can pray together too.",
       "next": "Say, “Tell your mom what you told me.”",
       "close": "A good question can help a lot."
      },
      "coin": {
       "label": "Laugh and say, “Just flip a coin!”",
       "impact": "You want to be funny. But Amara feels worried. Now she feels silly too.",
       "next": "Say, “Sorry. What part is hard?” Then listen.",
       "close": "Little choices can feel big."
      },
      "decide": {
       "label": "Say, “Pick the new team.”",
       "impact": "You help a little. But that is what you like. Amara needs to know what she likes.",
       "next": "Ask, “What do you want, Amara?” Then listen.",
       "close": "Help your friend think for herself."
      }
     }
    },
    "high": {
     "text": "Your cousin Amara, two years younger, is staying with your family for the week. On the porch she tells you she’s been invited onto a club volleyball team, but it means leaving her school team and her closest friends there. “You’re older. Just tell me what to do,” she says, picking at her shoelace.",
     "ask": "Amara is waiting. What do you do?",
     "talk": "When someone looks up to you for advice, how do you handle that weight? Who has helped you think something through instead of handing you an answer?",
     "choices": {
      "questions": {
       "label": "Ask her real questions, like “What would you miss most either way?” and offer to pray with her",
       "impact": "Good questions help Amara hear what she already thinks, rather than borrowing your opinion. Praying together reminds you both that God cares about this choice too. She might not land on an answer tonight, and that’s fine.",
       "next": "Encourage her to bring what she said to her parents: “Tell your mom what you just told me. She’ll help you sort it.”",
       "close": "Sometimes the wisest help is a good question."
      },
      "coin": {
       "label": "Laugh and say, “Flip a coin. Heads, club team”",
       "impact": "Humor can feel like a way to ease the tension. But a coin can’t weigh what matters to her, and the joke may tell her the decision is trivial when it feels huge. She might stop bringing you the things that matter.",
       "next": "Walk it back: “Sorry, that was a dodge. What part feels hardest?” Then actually listen.",
       "close": "Big choices feel big, even when they look small from outside."
      },
      "decide": {
       "label": "Give her your verdict: “Club team, no question”",
       "impact": "She asked, and your honest view has value. But your answer reflects your life, not hers, and she may choose it mainly to please you. She also misses the chance to practice deciding for herself.",
       "next": "Add, “That’s me, though. What do you actually want?” Then help her think through her own reasons.",
       "close": "Your advice is a gift, not the final word."
      }
     }
    },
    "adult": {
     "text": "Your younger sister Amara is staying with you for the weekend. On the porch she tells you she’s been offered a job in another city, but it means leaving the church and friends she loves. “You always know what to do. Just tell me,” she says, picking at the porch rail. She looks at you like you have the answer.",
     "ask": "Amara is waiting. What do you do?",
     "talk": "When someone looks to you for advice, how do you decide what to say? Who has helped you think something through instead of giving you the answer?",
     "choices": {
      "questions": {
       "label": "Ask her real questions, like “What would you grieve either way?” and offer to pray with her",
       "impact": "Good questions help Amara hear what she already knows, instead of living by your opinion. Praying together reminds you both that God cares about her path. She may not decide tonight, and that’s fine.",
       "next": "Encourage her to take what she said to people who know the details, like a pastor or a mentor at work.",
       "close": "Sometimes the wisest help is a good question."
      },
      "coin": {
       "label": "Laugh and say, “Flip a coin. Heads, you move”",
       "impact": "Lightening the mood can feel kind when someone is stressed. But a coin can’t weigh what matters to her, and the joke may suggest you don’t see how big this is. She might stop bringing you the things that matter.",
       "next": "Walk it back: “Sorry, that was a dodge. What part feels hardest?” Then listen without fixing.",
       "close": "Big choices feel big, even when they look small from outside."
      },
      "decide": {
       "label": "Give her your verdict: “Take the job. It’s too good to pass up”",
       "impact": "She asked, and your honest view has value. But your answer reflects your life, not hers, and she may lean on it to avoid owning the choice. If it goes badly, she might quietly blame you for it.",
       "next": "Add, “That’s me, though. What do you want?” Then help her name her own reasons.",
       "close": "Your advice is a gift, not the final word."
      }
     }
    }
   }
  },
  {
   "id": "wisdom-table",
   "title": "Which lunch table",
   "place": "Cafeteria · second week of school",
   "verse": {
    "ref": "Proverbs 13:20",
    "usfm": "PRO.13.20"
   },
   "text": "Colton’s table is the loudest, funniest one in the cafeteria, and today he waves you over. You’ve noticed they spend a lot of lunch making fun of kids who walk by. Priya, your friend since fourth grade, is saving your usual seat. Your tray suddenly feels heavy.",
   "ask": "Both tables are looking your way. What do you do?",
   "alt": "In a cafeteria, one student laughs and waves you over while another smiles beside an empty seat.",
   "talk": "How do the people you spend time with change you? Who brings out the best in you, and how has God used them?",
   "scene": {
    "bg": "cafe",
    "me": [
     "uneasy",
     "hold",
     "lunchbox"
    ],
    "them": [
     [
      "k2",
      "laugh",
      "wave"
     ],
     [
      "k6",
      "smile",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Sit with Colton, but stay quiet when the jokes start",
     "impact": "Staying quiet means you aren’t joining the mean jokes, and that matters. But sitting there every day, it can slowly get easier to laugh along. Meanwhile Priya may end up eating alone and wondering what happened.",
     "next": "Tomorrow, sit with Priya. Or, if you’re at Colton’s table, try, “Can we talk about something else?”",
     "close": "Where you sit every day shapes you more than one lunch does."
    },
    {
     "id": "priya",
     "kind": "strong",
     "act": "kind",
     "to": 0,
     "label": "Wave back to Colton with a smile, “Maybe another time,” then sit down with Priya",
     "impact": "You can be friendly to Colton without spending every lunch at a table that makes fun of people. Steady friends like Priya help you grow into who you want to be. Waving back also keeps the door open for kindness with Colton later.",
     "next": "Ask Priya about her day. If Colton ever seems open to it, invite him to sit with the two of you.",
     "close": "Choose friends who bring out your best, and be kind to everyone."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "label": "Sit at Colton’s table and laugh along so you fit in",
     "impact": "Being invited to the fun table feels great, and laughing along can seem harmless. But jokes about kids walking by can really hurt, and over time you could become the one making them. Priya may also feel left behind.",
     "next": "Tomorrow, go back to Priya: “Sorry I disappeared yesterday. Can I still sit here?”",
     "close": "Fitting in isn’t worth becoming someone you don’t want to be."
    }
   ],
   "levels": {
    "upper": {
     "text": "Colton’s lunch table is loud and funny, and today he waves you over. But they spend a lot of lunch making fun of kids who walk by. Priya has sat with you since first grade. She is saving your seat. Your tray feels heavy.",
     "ask": "Both tables are looking at you. What do you do?",
     "talk": "How do the friends you spend time with change you? Who helps you be your best?",
     "choices": {
      "quiet": {
       "label": "Sit with Colton, but stay quiet when the jokes start",
       "impact": "Staying quiet means you are not joining the mean jokes. That matters. But it can get easier to laugh along each day. And Priya might eat alone.",
       "next": "Sit with Priya tomorrow. Or at Colton’s table, say, “Can we talk about something else?”",
       "close": "Where you sit every day changes you."
      },
      "priya": {
       "label": "Wave to Colton, say, “Maybe another time,” and sit with Priya",
       "impact": "You can be friendly to Colton without joining the mean jokes. Friends like Priya help you be who you want to be. Waving back keeps things kind with Colton.",
       "next": "Ask Priya about her day. If Colton is ever kind and open, invite him to sit with you.",
       "close": "Pick friends who bring out your best. Be kind to everyone."
      },
      "laugh": {
       "label": "Sit with Colton and laugh along so you fit in",
       "impact": "Being invited feels great, and laughing seems harmless. But the jokes can hurt other kids. Over time you might start making them. Priya may feel left out.",
       "next": "Go back to Priya tomorrow: “Sorry I left. Can I still sit here?”",
       "close": "Fitting in is not worth being unkind."
      }
     }
    },
    "early": {
     "title": "Where to sit",
     "place": "Lunchroom · Monday",
     "text": "Colton’s table is loud and silly. He waves at you. But they laugh at kids who walk by. Your friend Priya saves you a seat.",
     "ask": "Where do you sit?",
     "talk": "Which friends help you be kind?",
     "choices": {
      "quiet": {
       "label": "Sit with Colton but don’t laugh",
       "impact": "You don’t laugh at kids. That is good. But Priya sits all alone.",
       "next": "Sit with Priya tomorrow.",
       "close": "Sit with friends who are kind."
      },
      "priya": {
       "label": "Wave to Colton, then sit with Priya",
       "impact": "You are friendly to Colton. You sit with a kind friend. Priya is so happy.",
       "next": "Ask Priya, “What did you do today?”",
       "close": "Kind friends help you be kind."
      },
      "laugh": {
       "label": "Sit with Colton and laugh too",
       "impact": "It feels fun to be at the loud table. But the jokes hurt other kids. Priya feels sad.",
       "next": "Tomorrow, say, “Sorry, Priya. Can I sit here?”",
       "close": "Being kind is better than fitting in."
      }
     }
    },
    "high": {
     "title": "The new crowd",
     "place": "Cafeteria · start of junior year",
     "text": "Colton’s crowd is the group everyone notices, and this week they’ve started saving you a spot. You’ve also noticed how much of their lunch goes to tearing apart whoever walks past. Priya, your friend since middle school, is at your usual table with an open seat. You stand there with your tray.",
     "ask": "Both tables can see you. What do you do?",
     "talk": "How have the people you spend time with shaped who you are becoming? Who consistently brings out the best in you?",
     "choices": {
      "quiet": {
       "label": "Sit with Colton’s group and just stay quiet when the comments start",
       "impact": "Not joining in matters, and it shows real restraint. But daily exposure has a way of sanding down your discomfort, and laughing along gets easier than you expect. Meanwhile Priya is quietly learning she’s been replaced.",
       "next": "Sit with Priya tomorrow. Or, if you’re at Colton’s table, steer it: “Okay, new topic.”",
       "close": "Who you sit with every day shapes you more than any one lunch."
      },
      "priya": {
       "label": "Nod to Colton with a friendly “Next time, maybe,” then sit with Priya",
       "impact": "You can be warm toward Colton without spending your days in a circle built on putting people down. Steady friends like Priya pull you toward the person you want to be. A friendly nod also leaves room for real kindness with Colton later.",
       "next": "Ask Priya how she’s actually doing. If Colton ever seems open, invite him to join the two of you.",
       "close": "Walk with people who make you wiser, and be kind to everyone."
      },
      "laugh": {
       "label": "Join Colton’s group and laugh along so you’re in",
       "impact": "Being chosen by the group everyone notices is a real rush, and laughing along feels harmless. But the comments land on real people, and over time you could become the one making them. Priya may decide you’ve moved on.",
       "next": "Go back to Priya tomorrow and own it: “Sorry I vanished yesterday. Can I still sit here?”",
       "close": "Fitting in isn’t worth becoming someone you don’t respect."
      }
     }
    },
    "adult": {
     "title": "The lunch crowd",
     "place": "Break room · first month at work",
     "text": "At your new job, Colton’s lunch group is the one everyone wants into, and today he waves you over. You’ve noticed their lunches are mostly about mocking coworkers who aren’t there. Priya, who trained you and has been quietly kind, is eating at the small table and has an open seat. You hold your lunch, feeling the pull.",
     "ask": "Both tables can see you. What do you do?",
     "talk": "How have the people you spend time with shaped the person you are becoming? Who brings out the best in you?",
     "choices": {
      "quiet": {
       "label": "Sit with Colton’s group and stay quiet when the jokes about coworkers start",
       "impact": "Not joining in matters, and it shows restraint. But daily exposure wears down your discomfort, and laughing along can become easier than you expect. Priya may also conclude she was only useful until you found better company.",
       "next": "Sit with Priya tomorrow. Or, at Colton’s table, steer it: “Hey, what’s everyone doing this weekend?”",
       "close": "Who you spend lunch with every day shapes you more than you notice."
      },
      "priya": {
       "label": "Nod to Colton with a friendly “Next time,” then sit with Priya",
       "impact": "You can be warm toward Colton without spending every lunch in a circle built on putting people down. People like Priya pull you toward the person you want to be at work. A friendly nod also leaves room for kindness with Colton later.",
       "next": "Ask Priya how her week is going. If Colton ever seems open, invite him to join you both.",
       "close": "Walk with people who make you wiser, and be kind to everyone."
      },
      "laugh": {
       "label": "Join Colton’s group and laugh along so you’re part of things",
       "impact": "Being welcomed by the group that matters socially is a relief in a new job, and laughing along feels harmless. But the jokes land on real colleagues, and over time you could become known as one of the people making them.",
       "next": "Go back to Priya tomorrow: “Sorry I disappeared yesterday. Mind if I join you?”",
       "close": "Fitting in isn’t worth becoming someone you don’t respect."
      }
     }
    }
   }
  },
  {
   "id": "wisdom-timing",
   "title": "Not the best moment",
   "place": "Kitchen · just after six",
   "verse": {
    "ref": "Ecclesiastes 3:1",
    "usfm": "ECC.3.1"
   },
   "text": "The permission slip for the class trip to the coast is due tomorrow, and it costs sixty dollars. Dad just walked in from a long shift. He drops his keys, sits down at the table and stares at a pile of bills, rubbing his neck. The slip feels hot in your hand.",
   "ask": "The slip is due tomorrow. What do you do?",
   "alt": "In a kitchen, your dad sits at the table rubbing his neck while you stand nearby holding a paper.",
   "talk": "How can you tell when it’s a good time to ask for something? When has waiting a little made a talk go better?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "nervous",
     "hold",
     "paper"
    ],
    "them": [
     [
      "dad",
      "down",
      "neck"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "now",
     "kind": "risky",
     "act": "ask",
     "label": "Hold up the slip right away: “I need sixty dollars by tomorrow. Please, everyone’s going”",
     "impact": "The deadline is real, so asking right away makes sense. But Dad is worn out and thinking about bills. A rushed money question right now might get a tired, quick no, even if a yes was possible later.",
     "next": "Try, “Sorry, bad timing. Can we talk after dinner?” Then help get dinner on the table.",
     "close": "The right question at the wrong time can still go wrong."
    },
    {
     "id": "hide",
     "kind": "mixed",
     "act": "hide",
     "label": "Slip the paper back in your backpack and plan to tell your teacher you’re not going",
     "impact": "Not wanting to add to Dad’s stress is caring. But you decided for him without asking, and he might have wanted you to go or found a way. You could miss the trip without anyone knowing you wanted it.",
     "next": "Tell Dad in the morning, “I didn’t want to add stress, but there’s a trip I’d love to go on.” Ask your teacher if the slip can wait a day.",
     "close": "Caring about someone includes letting them decide for themselves."
    },
    {
     "id": "later",
     "kind": "strong",
     "act": "help",
     "label": "Help with dinner first, then ask, “Is now a good time to talk about a school trip?”",
     "impact": "Giving Dad a few minutes to rest shows you care about him, not just the trip. Asking if it’s a good time helps him get ready to listen. Even if money is tight, he can think it through instead of just reacting.",
     "next": "Say a quiet prayer while you set the table. Then show him the slip, mention the deadline, and listen. If it’s no, ask whether the school has help for trip costs.",
     "close": "Good timing is part of being wise."
    }
   ],
   "levels": {
    "upper": {
     "text": "The slip for the class trip is due tomorrow. It costs sixty dollars. Dad just got home from a long day at work. He sits at the table, rubs his neck, and looks at a pile of bills. The slip feels hot in your hand.",
     "ask": "The slip is due tomorrow. What do you do?",
     "talk": "How can you tell when it is a good time to ask for something? When has waiting helped?",
     "choices": {
      "now": {
       "label": "Hold up the slip: “I need sixty dollars by tomorrow. Please?”",
       "impact": "The deadline is real, so asking now makes sense. But Dad is tired and thinking about bills. He might say a quick no, even if he could say yes later.",
       "next": "Try, “Sorry, bad timing. Can we talk after dinner?” Then help get dinner ready.",
       "close": "A good question at a bad time can still go wrong."
      },
      "hide": {
       "label": "Put the slip away and tell your teacher you can’t go",
       "impact": "Not wanting to stress Dad is kind. But you decided for him without asking. He might have wanted you to go.",
       "next": "Tell Dad in the morning, “There’s a trip I’d love to go on.” Ask your teacher if the slip can wait a day.",
       "close": "Let the people who love you decide with you."
      },
      "later": {
       "label": "Help with dinner first, then ask, “Is now a good time to talk?”",
       "impact": "Giving Dad time to rest shows you care about him. Asking if it is a good time helps him listen. Even if money is tight, he can think instead of just reacting.",
       "next": "Pray quietly while you set the table. Then show Dad the slip and listen to his answer.",
       "close": "Good timing is part of being wise."
      }
     }
    },
    "early": {
     "title": "The farm trip",
     "text": "Your class is going to a farm. Dad needs to sign a paper and pay. Dad just got home. He looks very tired. He is looking at a pile of bills.",
     "ask": "When do you ask Dad?",
     "talk": "How can you tell if it is a good time to ask?",
     "choices": {
      "now": {
       "label": "Wave the paper and ask right now",
       "impact": "You want to go. That makes sense. But Dad is tired. He might say no fast.",
       "next": "Say, “Sorry, Dad. Can I ask after dinner?”",
       "close": "Wait for a good time to ask."
      },
      "hide": {
       "label": "Hide the paper and don’t ask at all",
       "impact": "You don’t want Dad to feel more tired. That is kind. But now you might miss the trip.",
       "next": "In the morning, tell Dad, “I want to go to the farm.”",
       "close": "You can still ask kindly."
      },
      "later": {
       "label": "Help with dinner, then ask Dad",
       "impact": "Dad gets to rest. He feels your love. Now he is ready to listen.",
       "next": "Pray a little. Then show Dad the paper.",
       "close": "Good timing helps a lot."
      }
     }
    },
    "high": {
     "title": "The choir tour deposit",
     "text": "The two hundred dollar deposit for the spring choir tour is due tomorrow. Dad just walked in after a double shift, dropped his keys, and sat down at the table with the stack of bills he’s been dreading. He’s rubbing the back of his neck. The form in your hand suddenly feels heavy.",
     "ask": "The deposit is due tomorrow. What do you do?",
     "talk": "How do you read when someone is ready for a hard conversation? When has waiting for the right moment changed how a talk went?",
     "choices": {
      "now": {
       "label": "Bring it up right away: “I need two hundred by tomorrow. Everyone’s going”",
       "impact": "The deadline is real, so getting it out fast makes sense. But Dad is exhausted and staring at bills. A money request right now could get a reflexive no, even if a yes was possible after he had a minute to breathe.",
       "next": "Walk it back: “Sorry, terrible timing. Can we talk after dinner?” Then help get dinner going.",
       "close": "The right question at the wrong moment can still go wrong."
      },
      "hide": {
       "label": "Put the form away and quietly tell the director you’re skipping the tour",
       "impact": "Not wanting to add to Dad’s load is a caring instinct. But you made his decision for him, and he might have wanted you to go or had a plan. You could miss something important without anyone knowing you wanted it.",
       "next": "Tell Dad tomorrow morning, “I didn’t want to add stress, but I really want to go on this tour.” Ask the director if the deposit can wait a day.",
       "close": "Loving someone includes letting them have a say."
      },
      "later": {
       "label": "Help with dinner first, then ask, “Is now an okay time to talk about the choir tour?”",
       "impact": "Giving Dad room to land shows you care about him and not only the trip. Asking whether it’s a good time lets him get ready to listen. Even if money is tight, he can think it through rather than react.",
       "next": "Pray quietly while you cook. Then lay out the cost and the deadline, listen fully, and if it’s a no, ask about payment plans or a fundraiser.",
       "close": "Wisdom includes knowing when, not just what."
      }
     }
    },
    "adult": {
     "title": "Asking Dad for help",
     "text": "Your dad has lived with your family since last year. Your boss just asked you to travel for three days next week, and you need Dad to watch the kids after school. He just came in from a long volunteer shift, sat down at the table with his own pile of bills, and is rubbing his neck. You hold the trip schedule.",
     "ask": "You need an answer by tomorrow. What do you do?",
     "talk": "How do you read when someone is ready for a big request? When has waiting for the right moment changed how a conversation went?",
     "choices": {
      "now": {
       "label": "Bring it up right away: “I need you to cover the kids next week. Can you?”",
       "impact": "The deadline is real, so asking right away makes sense. But Dad is worn out and worried about his own bills. A big request right now could get a tired yes he regrets or a short no, when a better talk was possible later.",
       "next": "Walk it back: “Sorry, bad timing. Can we talk after dinner?” Then help get dinner going.",
       "close": "The right question at the wrong moment can still go wrong."
      },
      "hide": {
       "label": "Say nothing and tell your boss you can’t travel",
       "impact": "Protecting Dad from more stress is a caring instinct. But you made his decision for him, and he might have been glad to help or had an idea you haven’t thought of. You could miss an opportunity without anyone knowing you wanted it.",
       "next": "Talk with Dad in the morning: “I didn’t want to add stress, but I need help next week.” Ask your boss if you can confirm by Thursday.",
       "close": "Loving someone includes letting them have a say."
      },
      "later": {
       "label": "Help with dinner first, then ask, “Is now an okay time to talk about next week?”",
       "impact": "Giving Dad room to rest shows you care about him and not only about your schedule. Asking whether it’s a good time lets him get ready to listen. Even if he can’t do it all, he can think it through rather than react.",
       "next": "Pray quietly while you cook. Then lay out the dates, listen fully, and ask what would make it easier for him, like a neighbor covering one day.",
       "close": "Wisdom includes knowing when, not just what."
      }
     }
    }
   }
  },
  {
   "id": "wisdom-wednesdays",
   "title": "Room for one more?",
   "place": "Church lobby · after service",
   "verse": {
    "ref": "James 1:5",
    "usfm": "JAS.1.5"
   },
   "text": "After service, Pastor Adeyemi asks if you’d help with the little kids’ class on Wednesday nights. You feel proud that he asked. But your week already has soccer, piano and a big science project due soon. He smiles and waits. You rub the back of your neck.",
   "ask": "Pastor Adeyemi is waiting. What do you do?",
   "alt": "In a church, your pastor smiles and talks with one hand out while you rub the back of your neck.",
   "talk": "How do you decide when to say yes and when to say no? Have you ever asked God for wisdom about how to spend your time?",
   "adult": "pastor",
   "scene": {
    "bg": "church",
    "me": [
     "nervous",
     "neck"
    ],
    "them": [
     [
      "pastor",
      "happy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "check",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Thank you for asking me. Can I pray about it and look at my week? I’ll tell you Sunday”",
     "impact": "Asking for a few days lets you look at your week honestly instead of answering on a happy feeling. God gives wisdom generously to people who ask, and talking it over with your parents helps you see what fits. Pastor still gets a real answer.",
     "next": "Tonight, look at your week with a parent and pray about it. Then give Pastor Adeyemi your answer on Sunday, even if it’s “Not this year.”",
     "close": "Asking God for wisdom goes best with following through."
    },
    {
     "id": "maybe",
     "kind": "mixed",
     "act": "pray",
     "label": "Say, “I’ll pray about it,” and then never get back to him",
     "impact": "Praying about it is a good first step. But if you never answer, Pastor is left waiting and might hold a spot for you. “I’ll pray about it” can quietly become a way to avoid saying no.",
     "next": "Pick a day to answer and keep it. Even “I can’t this year, but thank you for asking” is a kind, clear reply.",
     "close": "A clear no is kinder than a maybe that never ends."
    },
    {
     "id": "yes",
     "kind": "risky",
     "act": "giveIn",
     "label": "Say, “Yes, of course,” right away because you don’t want to let him down",
     "impact": "Wanting to help and not wanting to disappoint Pastor are both good. But saying yes without looking at your week could mean tired Wednesdays, a rushed science project, and little kids with a helper who is worn out.",
     "next": "It’s okay to go back: “I said yes too fast. Could I try it for a month, or help in a smaller way?”",
     "close": "Saying yes to everything can mean doing nothing well."
    }
   ],
   "levels": {
    "upper": {
     "text": "After church, Pastor Adeyemi asks if you’d help with the little kids’ class on Wednesday nights. You feel proud. But you already have soccer, piano and a big school project. He smiles and waits. You rub your neck.",
     "ask": "Pastor Adeyemi is waiting. What do you do?",
     "talk": "How do you decide when to say yes or no? Have you ever asked God to help you choose?",
     "choices": {
      "check": {
       "label": "Say, “Thank you! Can I pray and look at my week? I’ll tell you Sunday”",
       "impact": "Waiting a few days lets you look at your week. God gives wisdom to people who ask. Your parents can help you see what fits. Pastor still gets a real answer.",
       "next": "Look at your week with a parent tonight and pray. Give Pastor your answer on Sunday, even if it’s no.",
       "close": "Ask God for wisdom, then follow through."
      },
      "maybe": {
       "label": "Say, “I’ll pray about it,” and then never answer",
       "impact": "Praying is a good start. But Pastor is left waiting. Saying “I’ll pray about it” can turn into a way to avoid saying no.",
       "next": "Pick a day to answer. Even “Not this year, but thank you” is a kind answer.",
       "close": "A clear no is kinder than a forever maybe."
      },
      "yes": {
       "label": "Say, “Yes!” right away so you don’t let him down",
       "impact": "Wanting to help is good. But you didn’t look at your week. You might be tired on Wednesdays and rush your school project.",
       "next": "You can go back and say, “I said yes too fast. Can I help in a smaller way?”",
       "close": "Saying yes to everything can wear you out."
      }
     }
    },
    "early": {
     "text": "At church, Pastor Adeyemi asks for your help. He wants you to hand out snacks to little kids on Wednesday. You feel proud. But Wednesday is swim class. He smiles and waits.",
     "ask": "What do you say?",
     "talk": "How do you know when to say yes? Can you ask God to help you?",
     "choices": {
      "check": {
       "label": "Say, “Thank you! Can I ask my mom and dad?”",
       "impact": "You don’t rush. You can pray and ask your family. Then you can give a real answer.",
       "next": "Pray tonight. Ask your family. Tell Pastor on Sunday.",
       "close": "God helps when you ask him."
      },
      "maybe": {
       "label": "Say, “Maybe,” and then forget about it",
       "impact": "Saying maybe is easy. But Pastor keeps waiting. He doesn’t know what to plan.",
       "next": "Pick a day. Tell Pastor yes or no.",
       "close": "A clear answer is kind."
      },
      "yes": {
       "label": "Say, “Yes!” right away",
       "impact": "You want to help. That is good. But you have swim class. Now you have two things at once.",
       "next": "Tell Pastor, “Oops. I have swim. Can I help another day?”",
       "close": "Think first, then say yes."
      }
     }
    },
    "high": {
     "title": "One more yes",
     "text": "After service, Pastor Adeyemi asks if you’d co-lead the middle school small group on Wednesday nights. It means a lot that he thought of you. But you already have varsity practice, a part-time job on weekends and two big projects due this month. He smiles and waits. You rub the back of your neck.",
     "ask": "Pastor Adeyemi is waiting. What do you do?",
     "talk": "How do you tell the difference between a good opportunity and one more thing than you can carry? When have you asked God for wisdom about your time?",
     "choices": {
      "check": {
       "label": "Say, “Thank you for thinking of me. Can I pray about it and look at my schedule? I’ll answer Sunday”",
       "impact": "A few days lets you look at your real week instead of answering on the high of being asked. God gives wisdom generously to people who ask, and talking it over with a parent helps you see what fits. Pastor still gets an honest answer.",
       "next": "Look at your actual week with a parent, pray about it, and give Pastor Adeyemi a clear answer Sunday, even if it’s “Not this semester.”",
       "close": "Asking God for wisdom goes best with following through."
      },
      "maybe": {
       "label": "Say, “I’ll pray about it,” and then avoid him for the next few weeks",
       "impact": "Praying first is a good instinct. But if you never answer, Pastor is left planning around a maybe. “I’ll pray about it” can turn into a polite way to dodge a no you don’t want to say.",
       "next": "Set a day to answer and keep it. “I can’t this semester, but thank you for asking” is a clear and kind reply.",
       "close": "A clear no is kinder than a maybe that never ends."
      },
      "yes": {
       "label": "Say, “Absolutely,” on the spot because you don’t want to disappoint him",
       "impact": "Wanting to serve and to honor Pastor’s trust are both good. But committing without looking at your week could mean exhausted Wednesdays, slipping grades and a group of middle schoolers with a leader running on empty.",
       "next": "It’s okay to revisit it: “I answered too fast. Could I start after season ends, or help in a smaller way?”",
       "close": "Saying yes to everything can mean doing nothing well."
      }
     }
    },
    "adult": {
     "title": "One more yes",
     "text": "After service, Pastor Adeyemi asks if you’d lead the new Wednesday night parenting class. You’re honored he asked. But you already work full time, coach your son’s team and help your mother with her errands. He smiles and waits for your answer. You rub the back of your neck.",
     "ask": "Pastor Adeyemi is waiting. What do you do?",
     "talk": "How do you tell a good opportunity from one commitment too many? When have you asked God for wisdom about how to spend your time?",
     "choices": {
      "check": {
       "label": "Say, “Thank you for thinking of me. Can I pray about it and talk with my family? I’ll answer Sunday”",
       "impact": "A few days lets you look at your real week instead of answering on the warmth of being asked. God gives wisdom generously to people who ask, and your family will feel the effects of a yes too. Pastor still gets an honest answer.",
       "next": "Sit down with your family and your calendar, pray about it, and give Pastor Adeyemi a clear answer Sunday, even if it’s “Not this season.”",
       "close": "Asking God for wisdom goes best with following through."
      },
      "maybe": {
       "label": "Say, “I’ll pray about it,” and then quietly let it drift",
       "impact": "Praying first is the right instinct. But if you never answer, Pastor is left planning around a maybe. “I’ll pray about it” can become a polite way to avoid a no you don’t want to say.",
       "next": "Set a day to answer and keep it. “I can’t this season, but thank you for asking me” is a clear and kind reply.",
       "close": "A clear no is kinder than a maybe that never ends."
      },
      "yes": {
       "label": "Say, “Of course,” on the spot because you don’t want to let him down",
       "impact": "Wanting to serve and to honor Pastor’s trust are both good. But committing without counting the cost could mean stretched evenings, less time at home and a class led by someone running on empty.",
       "next": "It’s okay to revisit it: “I answered too quickly. Could I co-lead, or start next term?”",
       "close": "Saying yes to everything can mean doing nothing well."
      }
     }
    }
   }
  }
 ]
});
