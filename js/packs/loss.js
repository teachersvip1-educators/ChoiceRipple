/* ChoiceLabs — Loss and disappointment (Everyday Life): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js loss */
CRData.pack({
 "topic": "loss",
 "scenarios": [
  {
   "id": "loss-collar",
   "title": "Juniper’s empty bowl",
   "place": "Kitchen · Saturday morning",
   "text": "Your cat Juniper was very old, and she died peacefully in her sleep last week. This morning Dad stands by her empty food bowl. “I was thinking we could put her things away today,” he says gently. Your throat gets tight. You’re not sure you’re ready.",
   "ask": "Dad is waiting for your answer. What do you do?",
   "alt": "In a kitchen, Dad talks gently with one hand out across a table while you hug your arms.",
   "talk": "What helps you when you miss someone or something you love? Who do you like to be with when you feel sad?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "sad",
     "hug"
    ],
    "them": [
     [
      "dad",
      "caring",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "snap",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Do whatever you want,” and run up to your room",
     "impact": "Feeling raw right now makes sense, and sadness can come out sounding like anger. But Dad only hears the sharp words, not that you aren’t ready. He might put her things away without you, and you could miss saying goodbye your way.",
     "next": "When you feel calmer, find Dad and say, “Sorry I snapped. I’m not ready to put her bowl away yet. Can we wait a little?”",
     "close": "Sad can sound like mad. Saying the real feeling helps."
    },
    {
     "id": "keep",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “I’m not ready yet. Could I keep her collar in my room?”",
     "impact": "You told Dad what you really feel, so he can go at your pace. Keeping one small thing can help you remember Juniper while the rest gets put away. Dad is probably missing her too, and now you can miss her together.",
     "next": "Ask Dad to pick a day for the rest of her things, and share a favorite Juniper story while you put them away.",
     "close": "Missing her this much shows how much you loved her."
    },
    {
     "id": "fine",
     "kind": "mixed",
     "act": "silent",
     "label": "Shrug, say “It doesn’t matter,” and help clear everything away fast",
     "impact": "Helping Dad is kind, and getting it over with can feel easier. But saying it doesn’t matter hides how much it does. The sad feeling may come back later with nowhere to go.",
     "next": "Later, tell Dad, “It did matter. I miss her a lot.” Ask if you can look at her pictures together.",
     "close": "You don’t have to pretend to be fine."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your cat Juniper was very old. She died peacefully in her sleep last week. Now Dad is standing by her empty food bowl. “Maybe we can put her things away today,” he says softly. Your throat feels tight.",
     "ask": "Dad is waiting. What do you do?",
     "talk": "What helps you when you miss someone you love? Who do you like to be with when you’re sad?",
     "choices": {
      "snap": {
       "label": "Say, “Do whatever you want,” and run to your room",
       "impact": "Feeling upset makes sense. But Dad only hears the sharp words. He might put her things away without you, and you could miss your chance to say goodbye.",
       "next": "When you feel calmer, tell Dad, “Sorry I snapped. I’m not ready yet. Can we wait?”",
       "close": "Sad can sound like mad. Say the real feeling."
      },
      "keep": {
       "label": "Say, “I’m not ready yet. Can I keep her collar?”",
       "impact": "Now Dad knows how you feel, so he can slow down. Keeping one small thing helps you remember Juniper. Dad misses her too, so you can miss her together.",
       "next": "Pick a day with Dad to put the rest away. Tell each other a funny Juniper story while you do it.",
       "close": "Missing her this much shows how much you loved her."
      },
      "fine": {
       "label": "Shrug, say “It doesn’t matter,” and help put it all away",
       "impact": "Helping Dad is kind. But saying it doesn’t matter hides how much it does. The sad feeling may come back later with nowhere to go.",
       "next": "Later, tell Dad, “It did matter. I miss her a lot.” Ask to look at her pictures together.",
       "close": "You don’t have to pretend to be fine."
      }
     }
    },
    "early": {
     "text": "Your old cat Juniper died last week. You miss her a lot. Today Dad looks at her food bowl. “Can we put her things away?” he asks.",
     "ask": "What do you tell Dad?",
     "talk": "What helps you when you feel sad?",
     "choices": {
      "snap": {
       "label": "Say, “I don’t care!” and run to your room",
       "impact": "You feel sad, and that is okay. But Dad thinks you are mad. He does not know you need more time.",
       "next": "Go back and say, “Sorry. I’m not ready yet.”",
       "close": "Sad can sound like mad. Say the real feeling."
      },
      "keep": {
       "label": "Say, “Not yet. Can I keep her collar?”",
       "impact": "Now Dad knows how you feel. He can wait a bit. You keep a small thing to remember her.",
       "next": "Tell Dad a happy story about Juniper.",
       "close": "Missing her shows you loved her."
      },
      "fine": {
       "label": "Say, “It’s okay,” and help put it all away",
       "impact": "Helping Dad is kind. But you are still very sad inside. Nobody knows you need a hug.",
       "next": "Later, tell Dad, “I miss Juniper. Can I have a hug?”",
       "close": "You don’t have to act fine."
      }
     }
    }
   }
  },
  {
   "id": "loss-roster",
   "title": "Not on the list",
   "place": "Gym doors · Friday after school",
   "text": "The volleyball team list is taped to the gym door. You read it twice, then a third time. Your name isn’t there. Next to you, Rafael finds his own name and whoops, then turns to you, grinning. “Did you make it?” Your eyes start to sting.",
   "ask": "Rafael is waiting for your answer. What do you say?",
   "alt": "In a school hallway, a grinning friend asks you something with one hand out while you rub the back of your neck.",
   "talk": "When have you missed out on something you really wanted? What helped you feel better, even a little?",
   "scene": {
    "bg": "hall",
    "me": [
     "sad",
     "neck"
    ],
    "them": [
     [
      "k5",
      "happy",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "both",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “No, I didn’t. I’m pretty bummed, but congrats. You earned it.”",
     "impact": "You were honest about your own disappointment and still let Rafael enjoy his news. Both things can be true at once. Saying it out loud also means you don’t have to fake a smile all week.",
     "next": "Give yourself a day or two to feel sad. Then ask the coach, “What should I work on if I try again next year?”",
     "close": "You can be sad for you and glad for a friend."
    },
    {
     "id": "rigged",
     "kind": "risky",
     "act": "yell",
     "label": "Snap, “Whatever. Coach only picks her favorites anyway”",
     "impact": "Blaming the coach can make the hurt feel smaller for a moment. But it takes the shine off Rafael’s good news, and he might feel he has to say sorry for making it. It also skips the chance to learn what to work on.",
     "next": "Try again tomorrow: “Sorry I was grumpy yesterday. I was really disappointed. Congrats on making the team.”",
     "close": "The hurt is real, even when the blame isn’t fair."
    },
    {
     "id": "shrug",
     "kind": "mixed",
     "act": "lie",
     "label": "Say, “Nah, I didn’t even want it that much,” and hurry off",
     "impact": "Protecting yourself in a painful moment makes sense, and you didn’t spoil Rafael’s news. But he might believe you and miss that you need a friend right now. Pretending you didn’t care can also make the hurt last longer.",
     "next": "Text him later: “Honestly, I really wanted it. I’m sad, but I’m happy for you.”",
     "close": "Caring a lot is nothing to hide."
    }
   ],
   "levels": {
    "upper": {
     "text": "The volleyball team list is taped to the gym door. You read it two times. Your name isn’t on it. Your friend Rafael finds his name and cheers. Then he turns to you. “Did you make it?” Your eyes sting.",
     "ask": "Rafael is waiting. What do you say?",
     "talk": "When did you miss out on something you really wanted? What helped you feel a little better?",
     "choices": {
      "both": {
       "label": "Say, “No, I didn’t. I’m sad, but congrats. You earned it.”",
       "impact": "You told the truth about how you feel, and you let Rafael be happy too. Both things can be true. Now you don’t have to fake a smile all week.",
       "next": "Let yourself be sad for a day or two. Then ask the coach what to practice for next year.",
       "close": "You can be sad for you and glad for a friend."
      },
      "rigged": {
       "label": "Snap, “Whatever. Coach only picks her favorites”",
       "impact": "Blaming the coach can make the hurt feel smaller for a minute. But it spoils Rafael’s happy moment. It also skips the chance to learn what to practice.",
       "next": "Tomorrow, say, “Sorry I was grumpy. I was really sad. Congrats on making the team.”",
       "close": "The hurt is real, even when the blame isn’t fair."
      },
      "shrug": {
       "label": "Say, “I didn’t even want it,” and hurry away",
       "impact": "Wanting to hide a sad moment makes sense. But Rafael might believe you. Then he won’t know you need a friend right now.",
       "next": "Later, tell him, “I really did want it. I’m sad, but I’m happy for you.”",
       "close": "Caring a lot is nothing to hide."
      }
     }
    },
    "early": {
     "title": "Not picked for the relay",
     "place": "Gym · field day",
     "text": "Coach reads the names for the big relay race. Your name is not called. Your friend Rafael gets picked. He turns to you. “Did you get picked?”",
     "ask": "What do you tell Rafael?",
     "talk": "When did you not get something you wanted?",
     "choices": {
      "both": {
       "label": "Say, “No. I’m sad, but good job!”",
       "impact": "You tell the truth. You are kind to Rafael too. He can be happy, and you can be sad.",
       "next": "Tell Coach, “I want to try again next time.”",
       "close": "You can be sad and still be kind."
      },
      "rigged": {
       "label": "Say, “Coach only picks kids she likes!”",
       "impact": "Feeling left out hurts a lot. But now Rafael feels bad about getting picked. His happy moment is gone.",
       "next": "Say, “Sorry, Rafael. I was sad. Good job.”",
       "close": "Being sad is okay. Blaming is not fair."
      },
      "shrug": {
       "label": "Say, “I didn’t want to run anyway”",
       "impact": "You want to hide the sad feeling. But it is not true. Now no one knows you feel sad.",
       "next": "Tell Rafael, “I did want it. I feel sad.”",
       "close": "It is okay to say you care."
      }
     }
    }
   }
  },
  {
   "id": "loss-highway",
   "title": "The highway is closed",
   "place": "Living room · first day of break",
   "text": "The car is packed for the long drive to your cousins’ house. Then Mom hangs up the phone. “The storm closed the highway. We can’t go this time.” Your little sister Nadia bursts into tears. Your own chest sinks. You’ve been counting down for months.",
   "ask": "Nadia is crying, and Mom looks tired. What do you do?",
   "alt": "In a living room, Mom talks gently with one hand out while a little girl hides her face, crying.",
   "talk": "Think of a plan that got canceled. What helped you get through the letdown?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "down",
     "down"
    ],
    "them": [
     [
      "mom",
      "caring",
      "half"
     ],
     [
      "k8",
      "sad",
      "faceHide"
     ]
    ]
   },
   "choices": [
    {
     "id": "blame",
     "kind": "risky",
     "act": "yell",
     "label": "Say, “We should have left yesterday like I said!”",
     "impact": "Being upset makes sense after waiting so long. But the storm isn’t anyone’s fault, and blaming Mom adds a new hurt on top of the sad one. Nadia might cry even harder when voices get loud.",
     "next": "Take a breath and say, “Sorry, Mom. I’m just really disappointed.” Then ask if you can call the cousins together.",
     "close": "When a plan falls apart, nobody needs blame."
    },
    {
     "id": "vanish",
     "kind": "mixed",
     "act": "hide",
     "label": "Go to your room, shut the door and stay there until dinner",
     "impact": "Taking time alone with a big letdown is okay, and it keeps you from snapping. But Nadia is left crying, and Mom has to handle it all by herself. Being sad together can feel less lonely than being sad apart.",
     "next": "After a while, come out and sit with Nadia. Say, “I’m sad too. Want to call the cousins with me?”",
     "close": "Taking space is fine. Coming back matters too."
    },
    {
     "id": "fort",
     "kind": "strong",
     "act": "help",
     "to": 1,
     "label": "Sit by Nadia and say, “I’m sad too. Want to build a blanket fort and call the cousins?”",
     "impact": "You didn’t pretend the trip doesn’t matter. You named the sad part and then found something small to do with it. Nadia feels less alone, and Mom gets a moment to catch her breath.",
     "next": "Later, ask Mom if the family can pick a new date to visit, and mark it on the calendar together.",
     "close": "A canceled plan can still leave room for a small good day."
    }
   ],
   "levels": {
    "upper": {
     "text": "The car is packed for the long drive to your cousins’ house. Then Mom gets off the phone. “The storm closed the highway. We can’t go.” Your little sister Nadia starts to cry. You waited so long for this trip.",
     "ask": "Nadia is crying. Mom looks tired. What do you do?",
     "talk": "Think of a plan that got canceled. What helped you feel better about it?",
     "choices": {
      "blame": {
       "label": "Say, “We should have left yesterday like I said!”",
       "impact": "Feeling upset makes sense. But the storm is nobody’s fault. Blaming Mom adds a new hurt, and Nadia may cry harder when voices get loud.",
       "next": "Say, “Sorry, Mom. I’m just really sad.” Then ask if you can call your cousins.",
       "close": "When a plan falls apart, nobody needs blame."
      },
      "vanish": {
       "label": "Go to your room, shut the door and stay there",
       "impact": "Being alone for a bit is okay, and it keeps you from yelling. But Nadia is still crying, and Mom is handling it all alone.",
       "next": "After a while, come out and sit with Nadia. Say, “I’m sad too. Want to call the cousins?”",
       "close": "Taking space is fine. Coming back matters too."
      },
      "fort": {
       "label": "Sit by Nadia and say, “I’m sad too. Want to build a blanket fort?”",
       "impact": "You didn’t pretend the trip doesn’t matter. You said the sad part and then found something to do. Nadia feels less alone, and Mom gets a break.",
       "next": "Later, ask Mom to pick a new date to visit. Mark it on the calendar together.",
       "close": "A canceled trip can still have a good day in it."
      }
     }
    },
    "early": {
     "text": "Your bags are packed to see your cousins. Then Mom says, “The roads are closed. We can’t go.” Your little sister Nadia cries. You feel sad too.",
     "ask": "What do you do?",
     "talk": "What helps when a fun plan gets canceled?",
     "choices": {
      "blame": {
       "label": "Yell, “We should have left before!”",
       "impact": "You feel very sad. But the storm is nobody’s fault. Yelling makes Mom and Nadia feel worse.",
       "next": "Say, “Sorry, Mom. I’m just sad.”",
       "close": "A storm is nobody’s fault."
      },
      "vanish": {
       "label": "Go to your room and shut the door",
       "impact": "Being alone can help you calm down. But Nadia is still crying. Mom has to help her alone.",
       "next": "Come back out. Sit next to Nadia.",
       "close": "It helps to be sad together."
      },
      "fort": {
       "label": "Hug Nadia. Say, “Want to build a fort?”",
       "impact": "You are sad too, and you say so. Nadia feels better with you. Mom smiles.",
       "next": "Ask Mom to call your cousins.",
       "close": "You can make a sad day a bit better."
      }
     }
    }
   }
  },
  {
   "id": "loss-wrongname",
   "title": "Grandma calls you Rosa",
   "place": "Grandma’s apartment · Sunday visit",
   "text": "Grandma has an illness that makes her forget things, and lately it has been getting worse. Today she pats your hand and calls you Rosa, which is your mom’s name. Your stomach drops. Mom is in the kitchen making tea. Grandma smiles, waiting for you to answer.",
   "ask": "Grandma is smiling at you. What do you do?",
   "alt": "In a cozy living room, Grandma smiles and holds a hand out to you while you stand still with your arms at your sides.",
   "talk": "Is there someone older in your family you love to visit? What do you like to do or talk about together?",
   "adult": "mom",
   "scene": {
    "bg": "home",
    "me": [
     "hurt",
     "down"
    ],
    "them": [
     [
      "grandma",
      "smile",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "correct",
     "kind": "risky",
     "act": "ask",
     "label": "Say loudly, “Grandma, it’s me! Don’t you know who I am?”",
     "impact": "It hurts when someone you love mixes up your name, and wanting her to remember is natural. But her illness isn’t something she can fix by trying harder. Being corrected might confuse or upset her, and the visit could get harder for both of you.",
     "next": "Take a breath and try gently: “It’s me, Grandma, your grandkid. I brought some pictures to show you.”",
     "close": "Her love for you is still there, even when names slip."
    },
    {
     "id": "album",
     "kind": "strong",
     "act": "share",
     "label": "Hold her hand and say softly, “It’s me, Grandma. Want to look at the photo album?”",
     "impact": "You let her know who you are without making her feel wrong. Old photos can help people with memory illness feel calm, and Grandma might tell you a story you’ve never heard. You can save your own hurt for Mom later.",
     "next": "On the drive home, tell Mom, “It made me sad when she called me Rosa.” She is probably feeling some of that too.",
     "close": "You can love someone well even when they forget."
    },
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Smile, say nothing and wait for Mom to come back",
     "impact": "Staying calm and gentle with Grandma is a good thing. But sitting silently can make the visit feel long and lonely, and the hurt stays stuck inside you. Grandma would probably love to hear your voice.",
     "next": "Try an easy topic: her garden, a song she used to sing, or something funny from your week at school.",
     "close": "Your voice is still a gift to her, whatever name she uses."
    }
   ],
   "levels": {
    "upper": {
     "text": "Grandma has an illness that makes her forget things. Today she pats your hand and calls you Rosa. That is your mom’s name. Your stomach drops. Mom is in the kitchen, and Grandma is waiting for you to answer.",
     "ask": "Grandma is smiling at you. What do you do?",
     "talk": "Is there someone older in your family you love to visit? What do you like to do together?",
     "choices": {
      "correct": {
       "label": "Say loudly, “Grandma, it’s me! Don’t you know me?”",
       "impact": "It hurts when she forgets your name. But her illness isn’t something she can fix by trying. Being corrected might upset her, and the visit could get harder.",
       "next": "Try gently: “It’s me, Grandma. I brought pictures to show you.”",
       "close": "Her love is still there, even when names slip."
      },
      "album": {
       "label": "Hold her hand and say, “It’s me, Grandma. Want to look at photos?”",
       "impact": "You let her know who you are without making her feel bad. Old photos can help her feel calm, and she might tell you a new story.",
       "next": "On the way home, tell Mom, “It made me sad when she forgot my name.” Mom may feel sad too.",
       "close": "You can love someone well even when they forget."
      },
      "quiet": {
       "label": "Smile, say nothing and wait for Mom",
       "impact": "Being calm with Grandma is kind. But sitting quietly can make the visit feel long, and your sad feeling stays stuck inside.",
       "next": "Talk about something easy, like her garden or a song she likes.",
       "close": "Your voice is a gift to her, whatever name she uses."
      }
     }
    },
    "early": {
     "text": "Grandma is sick. Her sickness makes her forget things. Today she calls you Rosa. That is Mom’s name! You feel sad inside.",
     "ask": "Grandma smiles at you. What do you do?",
     "talk": "What do you like to do with an older person you love?",
     "choices": {
      "correct": {
       "label": "Say loudly, “It’s me! Don’t you know me?”",
       "impact": "It hurts when she forgets. But she can’t help it. A loud voice might upset her.",
       "next": "Say softly, “It’s me, Grandma. I love you.”",
       "close": "Grandma still loves you."
      },
      "album": {
       "label": "Hold her hand and show her a photo book",
       "impact": "Grandma feels calm with you. She smiles at the pictures. Maybe she tells you a story.",
       "next": "Later, tell Mom, “I felt sad when she forgot.”",
       "close": "You can be kind when someone forgets."
      },
      "quiet": {
       "label": "Smile and wait for Mom",
       "impact": "You are gentle with Grandma. That is kind. But you both sit quietly, and you feel sad.",
       "next": "Sing her a song you both know.",
       "close": "Grandma likes to hear your voice."
      }
     }
    }
   }
  },
  {
   "id": "loss-invite",
   "title": "The yellow flyer",
   "place": "Classroom · Monday morning",
   "text": "Mr. Lindqvist passes out bright yellow flyers. “Grandparents’ Day is next Friday. Bring someone special.” Your grandpa came every single year, but he died in the spring. All around you, kids start talking about who’s coming. Your throat closes up.",
   "ask": "The flyer is in your hands. What do you do?",
   "alt": "In a classroom, the teacher happily hands out papers while a classmate smiles nearby, and you hold a flyer and look down.",
   "talk": "Who are the special grown-ups in your life? How do you like to remember someone you miss?",
   "adult": "teacher",
   "scene": {
    "bg": "classroom",
    "me": [
     "sad",
     "hold",
     "paper"
    ],
    "them": [
     [
      "teacher",
      "happy",
      "half"
     ],
     [
      "k10",
      "happy",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "teacher",
     "kind": "strong",
     "act": "tell",
     "label": "Wait until recess and tell Mr. Lindqvist, “My grandpa died. I don’t know who to bring.”",
     "impact": "Your teacher can’t help with something he doesn’t know about. Now he can offer ideas, like bringing another grown-up who loves you or sharing a photo of Grandpa. You don’t have to carry the hard part alone.",
     "next": "Think about who else might come, like an aunt or a family friend. Or ask if you can bring Grandpa’s picture and tell one story about him.",
     "close": "Asking for help with a sad thing takes courage."
    },
    {
     "id": "crumple",
     "kind": "risky",
     "act": "refuse",
     "label": "Crumple the flyer and say, “Grandparents’ Day is dumb anyway”",
     "impact": "Pushing the flyer away can feel easier than being sad in front of everyone. But classmates might think you mean it and miss how much you’re hurting. Mr. Lindqvist won’t know you could use some help.",
     "next": "Smooth the flyer out later and show it to someone at home. Say, “This made me really miss Grandpa.”",
     "close": "Sad feelings don’t shrink when we call things dumb."
    },
    {
     "id": "stuff",
     "kind": "mixed",
     "act": "hide",
     "label": "Fold the flyer into your backpack and tell nobody how you feel",
     "impact": "Keeping it private is understandable, and you didn’t take the hurt out on anyone. But if nobody knows, nobody can help you find a way to take part. You might miss a day where you could honor Grandpa.",
     "next": "Show the flyer to someone at home tonight. Together, decide what would feel best on that Friday.",
     "close": "Hard days feel lighter with someone beside you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mr. Lindqvist passes out yellow flyers. “Grandparents’ Day is next Friday. Bring someone special!” Your grandpa came every year, but he died in the spring. Kids start talking about who’s coming. Your throat feels tight.",
     "ask": "You are holding the flyer. What do you do?",
     "talk": "Who are the special grown-ups in your life? How do you like to remember someone you miss?",
     "choices": {
      "teacher": {
       "label": "At recess, tell Mr. Lindqvist, “My grandpa died. I don’t know who to bring.”",
       "impact": "Your teacher can’t help if he doesn’t know. Now he can share ideas, like bringing another grown-up or a photo of Grandpa. You don’t have to handle it alone.",
       "next": "Think of who else could come, like an aunt or a family friend. Or bring Grandpa’s picture and tell one story.",
       "close": "Asking for help with a sad thing takes courage."
      },
      "crumple": {
       "label": "Crumple the flyer and say, “This is dumb anyway”",
       "impact": "Pushing it away can feel easier than being sad in class. But kids might think you mean it. Nobody will see how much you’re hurting.",
       "next": "Later, show the flyer to someone at home. Say, “This made me miss Grandpa.”",
       "close": "Calling it dumb doesn’t make the sad go away."
      },
      "stuff": {
       "label": "Put the flyer in your backpack and tell nobody",
       "impact": "Keeping it private makes sense. But if nobody knows, nobody can help. You might miss a chance to remember Grandpa on that day.",
       "next": "Show the flyer to someone at home tonight. Decide together what to do that Friday.",
       "close": "Hard days feel lighter with someone beside you."
      }
     }
    },
    "early": {
     "text": "Mr. Lindqvist gives out yellow papers. They say “Grandparents’ Day.” Your grandpa always came. But he died in the spring. Your eyes fill with tears.",
     "ask": "What do you do?",
     "talk": "How do you remember someone you miss?",
     "choices": {
      "teacher": {
       "label": "Tell Mr. Lindqvist, “I miss my grandpa.”",
       "impact": "Now your teacher knows. He can help you. Maybe you can bring a picture of Grandpa.",
       "next": "Think of another grown-up who could come.",
       "close": "It is good to ask for help."
      },
      "crumple": {
       "label": "Crunch up the paper and say, “This is dumb!”",
       "impact": "You feel very sad. But the kids think you are mad. No one knows you need help.",
       "next": "Show the paper at home. Say, “I miss Grandpa.”",
       "close": "It is okay to show you are sad."
      },
      "stuff": {
       "label": "Put the paper away and say nothing",
       "impact": "You keep the sad feeling inside. No one sees it. So no one can help you.",
       "next": "Show the paper to someone at home tonight.",
       "close": "Sad things feel smaller when shared."
      }
     }
    }
   }
  },
  {
   "id": "loss-calls",
   "title": "Ten-minute calls",
   "place": "Your bedroom · Thursday night",
   "text": "Your best friend Priya moved across the country in June. At first you video-called every night. Tonight, ten minutes in, she says, “Sorry, I have to go. My new friends just got here.” The screen goes dark. You sit there holding the phone, feeling left behind.",
   "ask": "The call is over. What do you do now?",
   "alt": "In a dim bedroom at night, you sit alone looking at a phone in an awkward silence.",
   "talk": "Who is someone you miss who lives far away now? How do you stay close to them?",
   "scene": {
    "bg": "room",
    "me": [
     "hurt",
     "phone",
     "phone"
    ],
    "them": [],
    "extra": "dots"
   },
   "choices": [
    {
     "id": "jab",
     "kind": "risky",
     "act": "post",
     "label": "Text her, “Guess you don’t need me anymore”",
     "impact": "Feeling replaced really stings, and wanting her to know it makes sense. But a jab like that can make Priya feel guilty instead of missed. She might pull back even more, which is the opposite of what you want.",
     "next": "Send a follow-up: “Sorry, that came out wrong. I just miss you a lot. Can we talk this weekend?”",
     "close": "“I miss you” reaches further than a sting."
    },
    {
     "id": "wait",
     "kind": "mixed",
     "act": "think",
     "label": "Decide to stop calling and wait to see if she calls you first",
     "impact": "Giving her space isn’t wrong, and you don’t want to seem pushy. But if you both wait for the other one to call, the quiet can grow on its own. Priya might be missing you too and wondering the same thing.",
     "next": "Send one easy message this week, like a photo of your old hangout spot with the words “Thought of you.”",
     "close": "Faraway friendships run on small, steady reaching."
    },
    {
     "id": "sunday",
     "kind": "strong",
     "act": "phone",
     "label": "Text, “Glad you have new friends. I miss you, though. Can we pick a call time every Sunday?”",
     "impact": "You told the truth without blaming her. A regular time gives the friendship something to count on, even across the country. It also leaves room for her new friends, and for new ones of your own.",
     "next": "Ask someone from school or your street to hang out this week too. Missing Priya and making new friends can happen at the same time.",
     "close": "Distance changes a friendship. It doesn’t have to end it."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your best friend Priya moved far away this summer. You used to video-call every night. Tonight, after ten minutes, she says, “Sorry, I have to go. My new friends are here.” The screen goes dark. You feel left behind.",
     "ask": "The call is over. What do you do now?",
     "talk": "Who do you miss who lives far away? How do you stay close to them?",
     "choices": {
      "jab": {
       "label": "Send her a message: “Guess you don’t need me anymore”",
       "impact": "Feeling replaced hurts a lot. But that message can make Priya feel guilty instead of missed. She might pull away even more.",
       "next": "Send another message: “Sorry. I just miss you. Can we talk this weekend?”",
       "close": "“I miss you” works better than a mean message."
      },
      "wait": {
       "label": "Decide to stop calling and wait for her to call first",
       "impact": "You don’t want to be pushy, and that makes sense. But if you both wait, the quiet can keep growing. Priya might be missing you too.",
       "next": "Send one small message this week, like a picture of your old spot with “Thought of you.”",
       "close": "Faraway friends need small, steady hellos."
      },
      "sunday": {
       "label": "Send, “I miss you! Can we pick a time to talk every Sunday?”",
       "impact": "You told the truth without blaming her. A set time gives you both something to look forward to. It also leaves room for new friends on both sides.",
       "next": "Ask a kid at school to play this week too. You can miss Priya and make new friends.",
       "close": "Far away can still be close."
      }
     }
    },
    "early": {
     "title": "Priya lives far away",
     "place": "Home · after dinner",
     "text": "Your best friend Priya moved far away. You talk to her on Mom’s tablet. Today she has to go fast. Her new friend is there. You feel left out.",
     "ask": "What do you do now?",
     "talk": "Who do you miss? How can you say hi to them?",
     "choices": {
      "jab": {
       "label": "Send her a mad face",
       "impact": "You feel left out. That hurts. But a mad face makes Priya feel bad. She may not want to talk.",
       "next": "Send a new one. Say, “I miss you!”",
       "close": "Say “I miss you” instead of mad."
      },
      "wait": {
       "label": "Wait and wait for Priya to call you",
       "impact": "Waiting is okay for a little while. But maybe Priya is waiting too. Then no one calls.",
       "next": "Ask Mom to help you send Priya a drawing.",
       "close": "Little hellos keep friends close."
      },
      "sunday": {
       "label": "Say, “I miss you! Can we talk on Sunday?”",
       "impact": "Priya knows you miss her. Now you both have a time to talk. That feels good.",
       "next": "Ask a friend at school to play with you too.",
       "close": "You can miss a friend and make one too."
      }
     }
    }
   }
  },
  {
   "id": "loss-bear",
   "title": "Quiet on the bus",
   "place": "School bus · Wednesday morning",
   "text": "Keoni usually talks the whole bus ride, but today he just stares out the window. When you nudge him, he mumbles, “Our dog Bear died yesterday.” You loved Bear too. Your mind goes blank, and you have no idea what to say.",
   "ask": "Keoni is looking out the window. What do you say?",
   "alt": "On a school bus, a sad friend sits looking down while you sit stiffly beside him.",
   "talk": "When a friend is sad, what do you like to say or do? What helps you most when you’re the sad one?",
   "scene": {
    "bg": "bus",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k9",
      "sad",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "sorry",
     "kind": "strong",
     "act": "help",
     "label": "Say, “I’m so sorry. Bear was the best. Do you want to talk about him?”",
     "impact": "You didn’t need perfect words. Saying sorry and using Bear’s name shows Keoni you care about what he lost. If he wants to talk, he can, and if he doesn’t, he still knows you’re there.",
     "next": "If he stays quiet, just sit with him. Later in the week, ask, “How are you doing about Bear?”",
     "close": "Showing up matters more than having the right words."
    },
    {
     "id": "puppy",
     "kind": "risky",
     "act": "kind",
     "label": "Say, “That’s so sad. But hey, maybe you’ll get a new puppy!”",
     "impact": "You’re trying to cheer him up, and that comes from a good place. But talking about a new dog so soon can sound like Bear can be replaced. Keoni might feel that nobody understands how big this is.",
     "next": "Try again: “Sorry, I know nobody could replace Bear. I miss him too.”",
     "close": "Sometimes the kindest thing is to let sad be sad."
    },
    {
     "id": "video",
     "kind": "mixed",
     "act": "joke",
     "label": "Show him a funny video on your phone to take his mind off it",
     "impact": "Wanting to lift his mood is kind, and a laugh might help for a moment. But changing the subject can tell Keoni his sadness is too much for you. He might keep the rest of it to himself.",
     "next": "After the laugh, say, “I’m really sorry about Bear. I’m here if you want to talk.”",
     "close": "A good friend can laugh with you and be sad with you."
    }
   ],
   "levels": {
    "upper": {
     "text": "Keoni usually talks the whole bus ride. Today he just stares out the window. When you nudge him, he says quietly, “Our dog Bear died yesterday.” You loved Bear too. You don’t know what to say.",
     "ask": "Keoni is looking out the window. What do you say?",
     "talk": "When a friend is sad, what do you say or do? What helps you when you’re sad?",
     "choices": {
      "sorry": {
       "label": "Say, “I’m so sorry. Bear was the best. Do you want to talk?”",
       "impact": "You don’t need perfect words. Saying sorry and saying Bear’s name shows you care. Keoni can talk if he wants, and he knows you’re there.",
       "next": "If he stays quiet, just sit with him. Later, ask, “How are you doing about Bear?”",
       "close": "Being there matters more than perfect words."
      },
      "puppy": {
       "label": "Say, “That’s sad. But maybe you’ll get a new puppy!”",
       "impact": "You want to cheer him up, and that is kind. But a new puppy can sound like Bear can be replaced. Keoni might feel you don’t understand.",
       "next": "Try again: “Sorry. Nobody could replace Bear. I miss him too.”",
       "close": "Sometimes it’s kind to just let sad be sad."
      },
      "video": {
       "label": "Show him a funny video to take his mind off it",
       "impact": "Wanting to make him laugh is kind. But changing the subject can make Keoni think his sadness is too much for you.",
       "next": "After the laugh, say, “I’m really sorry about Bear. I’m here if you want to talk.”",
       "close": "Friends can laugh together and be sad together."
      }
     }
    },
    "early": {
     "text": "Your friend Keoni is very quiet on the bus. He says, “My dog Bear died.” You liked Bear too. You don’t know what to say.",
     "ask": "What do you say to Keoni?",
     "talk": "What can you do when a friend is sad?",
     "choices": {
      "sorry": {
       "label": "Say, “I’m so sorry. Bear was a good dog.”",
       "impact": "Keoni feels less alone. He knows you care. Maybe he tells you about Bear.",
       "next": "Sit with him. Ask, “What did Bear like to do?”",
       "close": "Just being there helps."
      },
      "puppy": {
       "label": "Say, “You can get a new puppy!”",
       "impact": "You want to help him smile. But he wants Bear. A new puppy is not the same.",
       "next": "Say, “Sorry. I miss Bear too.”",
       "close": "It is okay to let a friend be sad."
      },
      "video": {
       "label": "Make a funny face to make him laugh",
       "impact": "He laughs a little. That is nice. But he is still sad about Bear inside.",
       "next": "Then say, “I’m sorry about Bear.”",
       "close": "Friends can be sad together."
      }
     }
    }
   }
  },
  {
   "id": "loss-glove",
   "title": "The glove with your initials",
   "place": "Park ball field · Saturday evening",
   "text": "Your baseball glove is gone. Aunt Bea gave it to you when you were seven and stitched your initials inside. You’ve searched the whole field twice. Your little brother Oscar was carrying the bag, and now he’s staring at his shoes. Your chest feels hollow.",
   "ask": "Oscar looks like he might cry. What do you do?",
   "alt": "On a ball field, a younger boy looks down with regret while you hold your head in your hands.",
   "talk": "What is something you own that means a lot to you? What makes it so special?",
   "scene": {
    "bg": "field",
    "me": [
     "overwhelmed",
     "headHold"
    ],
    "them": [
     [
      "k2",
      "regret",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "grab",
     "kind": "risky",
     "act": "grab",
     "label": "Yank the bag away from Oscar and say, “You lost it! You lose everything!”",
     "impact": "Losing something this special hurts, and it’s easy to look for someone to blame. But Oscar is little, and shouting won’t bring the glove back. He might feel awful for a long time, and the search stops while you two argue.",
     "next": "Take a breath and say, “Sorry I yelled. It was an accident. Let’s ask at the park office together.”",
     "close": "Losing a thing is hard. Hurting a person makes it harder."
    },
    {
     "id": "office",
     "kind": "strong",
     "act": "ask",
     "label": "Tell Oscar, “It was an accident,” then ask at the park office if anyone turned it in",
     "impact": "You’re doing the most useful thing you can right now. People often turn in lost things, and the office can call if it shows up. Taking action can also ease that helpless feeling, while Oscar sees you aren’t angry with him.",
     "next": "At home, tell a parent how sad you are, and ask for help making a “Lost glove” sign with a family phone number.",
     "close": "Do the one thing you can, and let the rest be sad."
    },
    {
     "id": "justglove",
     "kind": "mixed",
     "act": "kind",
     "label": "Tell Oscar, “It’s fine, it was just a glove,” and stop looking",
     "impact": "Letting Oscar off the hook is kind, and he’ll be relieved. But it wasn’t just a glove to you, and swallowing that can make the walk home feel heavy. You also stopped before checking the one place it might be.",
     "next": "Tell someone at home, “I lost my glove from Aunt Bea and I’m really sad.” Ask to check the lost and found tomorrow.",
     "close": "Being kind to others includes being honest about yourself."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your baseball glove is gone. Aunt Bea gave it to you and stitched your initials inside. You’ve looked all over the field. Your little brother Oscar was carrying the bag. Now he is staring at his shoes.",
     "ask": "Oscar looks like he might cry. What do you do?",
     "talk": "What is something you own that means a lot to you? Why is it special?",
     "choices": {
      "grab": {
       "label": "Grab the bag from Oscar and yell, “You lose everything!”",
       "impact": "Losing something special hurts, and wanting to blame someone is normal. But Oscar is little, and yelling won’t bring the glove back. He’ll feel awful.",
       "next": "Say, “Sorry I yelled. It was an accident. Let’s go ask at the park office.”",
       "close": "Losing a thing is hard. Hurting a person makes it harder."
      },
      "office": {
       "label": "Tell Oscar, “It was an accident,” then ask at the park office",
       "impact": "That’s the most useful thing to do. People often turn in lost things. Oscar also sees you’re not mad at him.",
       "next": "At home, tell a parent you’re sad. Ask for help making a “Lost glove” sign.",
       "close": "Do what you can, and let yourself be sad too."
      },
      "justglove": {
       "label": "Tell Oscar, “It’s fine, it was just a glove,” and stop looking",
       "impact": "Being gentle with Oscar is kind. But it wasn’t just a glove to you. You also stopped before checking the park office.",
       "next": "Tell someone at home, “I lost my glove and I’m really sad.” Ask to check the lost and found.",
       "close": "Be kind to others and honest about you."
      }
     }
    },
    "early": {
     "text": "Your baseball glove is lost. Aunt Bea gave it to you. Your little brother Oscar was carrying the bag. Now he looks at his shoes.",
     "ask": "What do you do?",
     "talk": "What is a special thing you love?",
     "choices": {
      "grab": {
       "label": "Grab the bag and yell, “You lost it!”",
       "impact": "You are sad, and that is okay. But Oscar did not mean it. Now he feels sad and scared.",
       "next": "Say, “Sorry I yelled. Let’s look together.”",
       "close": "Things get lost. Be gentle with people."
      },
      "office": {
       "label": "Say, “It’s okay, Oscar,” and ask for help",
       "impact": "Oscar feels better. A grown-up at the park can look for it. Someone may find it.",
       "next": "Tell Mom or Dad you feel sad about your glove.",
       "close": "Ask for help when something is lost."
      },
      "justglove": {
       "label": "Say, “It’s just a glove,” and go home",
       "impact": "Oscar feels better. That is kind. But you are still sad, and no one helps you look.",
       "next": "Tell a grown-up, “I lost my glove. I feel sad.”",
       "close": "It is okay to be sad about a thing."
      }
     }
    }
   }
  },
  {
   "id": "loss-oak",
   "title": "Only a stump left",
   "place": "Edge of the park · Saturday afternoon",
   "text": "The big oak at the edge of the park is gone. Only a wide, flat stump is left, with a sign saying the tree was sick. You and your neighbor Amara climbed it every summer. She’s eight, and she’s sitting on the stump crying. Your own eyes prickle.",
   "ask": "Amara looks up at you. What do you do?",
   "alt": "At the edge of a park by a wall, a younger girl hides her face in her hands while you stand nearby looking sad.",
   "talk": "Is there a place you love that has changed or gone away? What do you remember most about it?",
   "scene": {
    "bg": "brick",
    "me": [
     "sad",
     "down"
    ],
    "them": [
     [
      "k7",
      "sad",
      "faceHide"
     ]
    ]
   },
   "choices": [
    {
     "id": "tough",
     "kind": "risky",
     "act": "joke",
     "label": "Say, “Come on, it’s just a tree. Don’t be a baby”",
     "impact": "Acting tough can feel safer than crying in the park. But calling her a baby could make Amara embarrassed for loving something. It also pushes your own sad feeling away instead of letting it pass.",
     "next": "Sit down next to her and say, “Sorry. I’m sad too. I loved that tree.”",
     "close": "It’s okay to miss a place you loved."
    },
    {
     "id": "leave",
     "kind": "mixed",
     "act": "walk",
     "label": "Say, “I’m sorry,” and head home to be sad by yourself",
     "impact": "Saying sorry is kind, and wanting to be alone with a sad feeling is okay. But Amara is younger and may not have the words for this yet. She could use an older kid beside her right now.",
     "next": "Before you go, ask, “Want me to walk you home?” Or come by tomorrow to check on her.",
     "close": "A sad moment can shrink when it’s shared."
    },
    {
     "id": "rings",
     "kind": "strong",
     "act": "kind",
     "label": "Sit by her and say, “I miss it too. Want to count the rings and tell tree stories?”",
     "impact": "You’re letting Amara know her feelings make sense, and you’re sharing yours too. Remembering good times together can turn crying into talking. Counting the rings even shows how many years the tree was there for everyone.",
     "next": "Ask a grown-up whether the park plans to plant a new tree, and if kids can help with it.",
     "close": "Remembering together is one way to say goodbye."
    }
   ],
   "levels": {
    "upper": {
     "text": "The big oak tree in the park is gone. Only a flat stump is left, with a sign saying the tree was sick. You and your neighbor Amara climbed it every summer. She is sitting on the stump, crying. Your eyes sting too.",
     "ask": "Amara looks up at you. What do you do?",
     "talk": "Is there a place you love that has changed? What do you remember most about it?",
     "choices": {
      "tough": {
       "label": "Say, “Come on, it’s just a tree. Don’t be a baby”",
       "impact": "Acting tough can feel safer than crying. But it might make Amara feel embarrassed for loving the tree. It also pushes your own sad feeling away.",
       "next": "Sit next to her and say, “Sorry. I’m sad too. I loved that tree.”",
       "close": "It’s okay to miss a place you loved."
      },
      "leave": {
       "label": "Say, “I’m sorry,” and go home to be sad alone",
       "impact": "Saying sorry is kind, and wanting to be alone is okay. But Amara is younger. She could use a big kid next to her right now.",
       "next": "Before you go, ask, “Want me to walk you home?”",
       "close": "A sad moment can get smaller when it’s shared."
      },
      "rings": {
       "label": "Sit by her and say, “I miss it too. Want to count the rings?”",
       "impact": "Amara learns her feelings make sense, and you share yours too. Remembering good times together can turn crying into talking.",
       "next": "Ask a grown-up if the park will plant a new tree, and if kids can help.",
       "close": "Remembering together is one way to say goodbye."
      }
     }
    },
    "early": {
     "text": "The big tree at the park is gone. It was sick, so it was cut down. You and Amara loved to climb it. Amara is crying.",
     "ask": "What do you do?",
     "talk": "What is a place you love to play?",
     "choices": {
      "tough": {
       "label": "Say, “It’s just a tree. Don’t be a baby.”",
       "impact": "You want to look brave. But now Amara feels silly for crying. And you feel sad inside too.",
       "next": "Sit by her. Say, “Sorry. I’m sad too.”",
       "close": "It is okay to miss a place."
      },
      "leave": {
       "label": "Say, “I’m sorry,” and go home",
       "impact": "Saying sorry is kind. But Amara is little. She is still crying all alone.",
       "next": "Ask, “Do you want me to walk with you?”",
       "close": "Sad is easier with a friend."
      },
      "rings": {
       "label": "Sit by her. Say, “I miss it too.”",
       "impact": "Amara feels better with you there. You talk about fun times in the tree. You both smile a bit.",
       "next": "Ask a grown-up if they will plant a new tree.",
       "close": "You can remember things you loved."
      }
     }
    }
   }
  },
  {
   "id": "loss-musical",
   "title": "No show this spring",
   "place": "School stage · Tuesday rehearsal",
   "text": "Your cast has rehearsed the spring musical for eight weeks. Today Ms. Delgado gathers everyone on stage. “A pipe burst under the auditorium. I’m so sorry. The show is canceled.” Your friend Haruto turns to you, eyes wide. Your stomach drops.",
   "ask": "Ms. Delgado asks if anyone has questions. What do you do?",
   "alt": "On a stage, a teacher sadly explains something with one hand out while a shocked friend stands beside you.",
   "talk": "When something you worked hard on doesn’t happen, what helps? Who do you like to talk to about it?",
   "adult": "teacher",
   "scene": {
    "bg": "plain",
    "me": [
     "shock",
     "down"
    ],
    "them": [
     [
      "k11",
      "shock",
      "down"
     ],
     [
      "teacher",
      "regret",
      "half"
     ]
    ]
   },
   "choices": [
    {
     "id": "songs",
     "kind": "strong",
     "act": "ask",
     "to": 1,
     "label": "Say, “I’m really disappointed. Could we still sing a few songs for our families somewhere else?”",
     "impact": "You named the letdown honestly and turned it into a real question. Ms. Delgado might be hoping someone asks, and the cast could still share part of what you built. Even if the answer is no, she knows how much it meant.",
     "next": "Offer to help. Ask Haruto and a couple of others to list the songs everyone knows best, and bring it to Ms. Delgado.",
     "close": "Hard work isn’t wasted, even when the show doesn’t happen."
    },
    {
     "id": "quit",
     "kind": "risky",
     "act": "walk",
     "label": "Say, “Then I’m done with drama,” grab your bag and leave",
     "impact": "After eight weeks, feeling crushed is completely fair. But quitting in the moment can close a door you might want open later. Your castmates are sad too, and they might miss you.",
     "next": "Give it a day. Then tell Ms. Delgado, “I was upset yesterday. I still want to be in the next show.”",
     "close": "Big feelings fade. Big decisions last longer."
    },
    {
     "id": "itsfine",
     "kind": "mixed",
     "act": "giveIn",
     "label": "Tell Haruto, “Whatever, it’s fine,” and help stack the chairs",
     "impact": "Staying calm and pitching in is thoughtful. But “it’s fine” isn’t true, and Haruto might feel alone with his own disappointment. Saying how you really feel could help you both.",
     "next": "While you stack, say, “Actually, I’m really bummed. Are you okay?”",
     "close": "Being honest about sad things helps friends feel less alone."
    }
   ],
   "levels": {
    "upper": {
     "text": "Your cast has practiced the spring musical for eight weeks. Today Ms. Delgado calls everyone onto the stage. “A pipe burst under the stage. I’m so sorry. The show is canceled.” Your friend Haruto looks at you. Your stomach drops.",
     "ask": "Ms. Delgado asks for questions. What do you do?",
     "talk": "When something you worked hard on doesn’t happen, what helps? Who do you talk to?",
     "choices": {
      "songs": {
       "label": "Say, “I’m really sad. Could we sing a few songs for our families instead?”",
       "impact": "You said how you feel and asked a real question. Ms. Delgado might love the idea. Even if she says no, she knows how much it meant.",
       "next": "Offer to help. Ask Haruto and a few others to list everyone’s favorite songs for Ms. Delgado.",
       "close": "Hard work isn’t wasted, even without a show."
      },
      "quit": {
       "label": "Say, “Then I quit drama,” and walk out",
       "impact": "After eight weeks, feeling crushed is fair. But quitting right now can close a door you may want open later. Your friends are sad too.",
       "next": "Wait a day. Then tell Ms. Delgado, “I was upset. I still want to be in the next show.”",
       "close": "Big feelings fade. Big choices last longer."
      },
      "itsfine": {
       "label": "Tell Haruto, “Whatever, it’s fine,” and stack chairs",
       "impact": "Helping out is thoughtful. But “it’s fine” isn’t true. Haruto might feel alone with his sad feelings.",
       "next": "While you stack, say, “Actually, I’m really sad. Are you okay?”",
       "close": "Saying the true feeling helps friends feel close."
      }
     }
    },
    "early": {
     "title": "No class play",
     "place": "Classroom · after lunch",
     "text": "Your class practiced a play for weeks. Today Ms. Delgado looks sad. “A pipe broke. We can’t have the play.” Your friend Haruto gasps.",
     "ask": "What do you do?",
     "talk": "What helps when something fun gets canceled?",
     "choices": {
      "songs": {
       "label": "Ask, “Can we sing our songs for our families?”",
       "impact": "You are sad, and you say so. You also have an idea. Ms. Delgado likes it.",
       "next": "Help Haruto pick a song to sing.",
       "close": "Your hard work still counts."
      },
      "quit": {
       "label": "Say, “I will never do a play again!”",
       "impact": "You feel very sad. That is okay. But you might want to do a play next time.",
       "next": "Tell Ms. Delgado, “I was sad. I still like plays.”",
       "close": "Big sad feelings get smaller."
      },
      "itsfine": {
       "label": "Say, “It’s fine,” and put chairs away",
       "impact": "Helping is kind. But you are not fine. Haruto is sad too, and no one says so.",
       "next": "Say, “I’m sad. Are you sad too?”",
       "close": "Friends feel better when they share."
      }
     }
    }
   }
  }
 ]
});
