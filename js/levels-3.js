/* ChoiceLabs — grade-level wording, part 3: communication, safety, fear and trusting God.
   For each scenario: `upper` = Grades 3–5, `early` = K–2. Middle school uses the wording in data.js / data-faith.js. */
CRData.addLevels({
  /* ───────── Communication ───────── */
  directions: {
    upper: {
      text: 'Your teacher explains the science lab and says, “Go ahead and start.” The kids around you begin to write. You look at your worksheet. You do not know what to do first.',
      ask: 'The others are all writing. What do you do?',
      talk: 'Why can it feel hard to ask a question in class? What would help?',
      choices: {
        raise: { label: 'Raise your hand and ask, “Can you say the first step again?”',
          impact: 'Asking right away gets you going before you fall behind. You are probably not the only one who is mixed up.',
          next: 'Say which part you got: “I know we measure. What do we write first?”',
          close: 'Asking questions is how you get smarter.' },
        copy: { label: 'Quietly copy what the kid next to you writes',
          impact: 'Copying puts words on your page, so you look busy. But you still don’t understand the lab, and your neighbor could be wrong.',
          next: 'Ask your neighbor to explain instead: “What are we supposed to do first?”',
          close: 'Looking busy is not the same as understanding.' },
        pretend: { label: 'Pretend to work and hope you get it later',
          impact: 'Pretending feels safer than asking, but you get more lost with each step. Soon a quick question becomes a whole lab to redo.',
          next: 'Ask early. You can even go to the teacher’s desk and say, “I’m lost on step one.”',
          close: 'A quick question now saves a big mess later.' }
      }
    },
    early: {
      text: 'Your teacher says, “You can start now.” The other kids start to write. You look at your paper. You do not know what to do.',
      ask: 'You feel stuck. What do you do?',
      talk: 'Is it hard to ask for help in class? Why?',
      choices: {
        raise: { label: 'Raise your hand and ask, “What comes first?”',
          impact: 'Your teacher tells you again. Now you know what to do. Other kids may be glad you asked.',
          next: 'You can say, “I don’t know what to do first.”',
          close: 'Asking helps you learn.' },
        copy: { label: 'Copy what the kid next to you writes',
          impact: 'Now your paper has words on it. But you still don’t know what to do. And that kid may be wrong.',
          next: 'Ask the kid next to you, “What do we do first?”',
          close: 'Copying is not the same as knowing.' },
        pretend: { label: 'Pretend to work and hope it makes sense',
          impact: 'It feels safe not to ask. But you still don’t know what to do. You get more and more lost.',
          next: 'Go to your teacher and say, “I need help.”',
          close: 'It is okay to ask for help.' }
      }
    }
  },

  talkedover: {
    upper: {
      text: 'Your group is planning a poster. You start to share an idea, but Priya talks right over you. You try again, and Marcus cuts in. Neither of them notices you were talking.',
      ask: 'You still want to share. What do you do?',
      talk: 'Has someone ever talked over you? What do you wish you had said?',
      choices: {
        giveup: { label: 'Give up and let them decide everything',
          impact: 'Staying quiet keeps things calm, and sometimes that is fine. But the group misses your idea, and Priya and Marcus never learn they cut you off.',
          next: 'Try one more time with a clear start: “Wait, I have an idea I want to finish.”',
          close: 'Your ideas deserve a turn too.' },
        shutdown: { label: 'Mutter, “Forget it, you never listen,” and stop helping',
          impact: 'They hear that you are mad, but not what you need. When you stop helping, the group may think you are the problem.',
          next: 'Say what you need, not just that you are mad: “Can I finish my idea?”',
          close: 'People can only help when they know what you need.' },
        speak: { label: 'Say, “Hang on, I have an idea I’d like to finish”',
          impact: 'A calm, clear sentence gets them to listen without starting a fight. Most people who cut in don’t know they are doing it.',
          next: 'If it keeps happening, say, “Let’s go around so everyone gets a turn.”',
          close: 'Speaking up kindly is a skill. You just practiced it.' }
      }
    },
    early: {
      text: 'Your group is making a poster. You start to tell your idea. Priya talks before you finish. You try again. Marcus does it too.',
      ask: 'What do you do with your idea?',
      talk: 'Has someone talked while you were talking? How did it feel?',
      choices: {
        giveup: { label: 'Stop trying and let them pick',
          impact: 'No one gets mad. But no one hears your idea. Priya and Marcus don’t know you had one.',
          next: 'Try one more time. Say, “Wait, I have an idea.”',
          close: 'Your ideas matter too.' },
        shutdown: { label: 'Say, “You never listen,” and stop helping',
          impact: 'They can tell you are mad. But they don’t know what you need. The poster gets made without you.',
          next: 'Tell them what you need: “Can I say my idea?”',
          close: 'Tell people what you need.' },
        speak: { label: 'Say, “Wait, I have an idea”',
          impact: 'You say it in a calm voice. They stop and listen. They did not know you were still talking.',
          next: 'If it happens again, say, “Let’s take turns.”',
          close: 'You can speak up and be kind.' }
      }
    }
  },

  phonegrab: {
    upper: {
      text: 'You are texting in the hallway when Sadie reaches for your phone. “Let me see who you’re talking to!” she says with a grin. This is the third time this week. You already asked her to stop.',
      ask: 'Sadie reaches for your phone again. What do you do?',
      talk: 'What is something that feels private to you, even with good friends?',
      choices: {
        hand: { label: 'Hand it over so there is no fight',
          impact: 'Handing it over stops a fight today. But Sadie learns that grabbing works, and your messages are not private anymore.',
          next: 'You can stay friends and still say no: “I like hanging out. My phone is private.”',
          close: 'You can avoid a fight and still keep things private.' },
        boundary: { label: 'Say, “No, that’s private. Please stop grabbing my phone”',
          impact: 'You say clearly what is not okay and what you need. A good friend may be surprised, but she will listen.',
          next: 'If she tries again, say it once more and put your phone away. If it keeps happening, tell an adult you trust.',
          close: 'You can be kind and still say no.' },
        grabback: { label: 'Grab her phone to show her how it feels',
          impact: 'It may feel fair, but now you have both done the same thing. It can turn into a grabbing match or a real fight.',
          next: 'Use words instead of payback: “I don’t look through your phone. Don’t look through mine.”',
          close: 'Show people how to treat you. Don’t copy them.' }
      }
    },
    early: {
      text: 'You are holding your phone. Sadie reaches for it. “Let me see!” she says. You have asked her to stop before.',
      ask: 'Sadie grabs again. What do you do?',
      talk: 'What things of yours should friends ask before they touch?',
      choices: {
        hand: { label: 'Give it to her so you don’t fight',
          impact: 'There is no fight today. But Sadie learns that grabbing works. She may grab again.',
          next: 'You can say, “I like you. My phone is mine.”',
          close: 'You can say no to a friend.' },
        boundary: { label: 'Say, “No. Please stop grabbing my phone”',
          impact: 'You tell Sadie what you need. You use a calm voice. A good friend will listen.',
          next: 'If she grabs again, say it again. If she keeps on, tell a grown-up.',
          close: 'It is okay to say no.' },
        grabback: { label: 'Grab her phone to show how it feels',
          impact: 'Now you are both grabbing. No one learns a thing. It can turn into a fight.',
          next: 'Use your words. Say, “Please don’t grab my things.”',
          close: 'Use words, not grabbing.' }
      }
    }
  },

  nickname: {
    upper: {
      text: 'Cole keeps calling you a nickname you hate. You have asked him to stop two times. Today at recess he does it again. He shrugs and says, “Relax, I’m just playing.”',
      ask: 'Cole just grins at you. What do you do?',
      talk: 'How can you tell when teasing is not fun for someone anymore?',
      choices: {
        meaner: { label: 'Make up an even meaner nickname for him',
          impact: 'Now it is a contest to see who can be meaner, and nobody wins. Cole can say you are doing the same thing.',
          next: 'Don’t call him a name back. Tell him plainly: “I don’t like that name. Stop.”',
          close: 'You can stand up for yourself without being mean.' },
        laughoff: { label: 'Laugh it off again so it’s not a big deal',
          impact: 'Laughing keeps things light. But it also tells Cole the nickname is okay, so he can’t tell it bothers you.',
          next: 'Stop smiling and say it plainly: “I asked you to stop. Use my name.”',
          close: 'Your feelings matter. You can take them seriously.' },
        firm: { label: 'Look at him and say, “I said stop. Use my name”',
          impact: 'A steady voice and looking right at him show this is not a joke. Cole now knows just what you need.',
          next: 'If he keeps going after that, it is not playing anymore. That is the time to tell a teacher.',
          close: 'Your name is yours. You decide what you are called.' }
      }
    },
    early: {
      text: 'Cole calls you a name you don’t like. You asked him to stop. He does it again. “I’m just playing,” he says.',
      ask: 'Cole is grinning. What do you do?',
      talk: 'When is teasing not fun anymore?',
      choices: {
        meaner: { label: 'Make up a meaner name for him',
          impact: 'Now you are both being mean. Cole can say you did it too. The name-calling does not stop.',
          next: 'Don’t call names. Say, “I don’t like that name. Stop.”',
          close: 'You can be strong without being mean.' },
        laughoff: { label: 'Laugh so it’s not a big deal',
          impact: 'Things stay easy for now. But Cole sees you smile. He thinks the name is okay.',
          next: 'Stop smiling. Say, “Please stop. Use my name.”',
          close: 'Your feelings matter.' },
        firm: { label: 'Look at him. Say, “Stop. Use my name”',
          impact: 'You look at Cole and use a strong voice. He knows it is not a joke. He knows what you want.',
          next: 'If he does not stop, tell a teacher.',
          close: 'Your name is yours.' }
      }
    }
  },

  /* ───────── Safety and asking for help ───────── */
  secret: {
    upper: {
      text: 'Your friend Riley has been very quiet for weeks. Today Riley says, “Sometimes I feel like nothing matters. Promise you won’t tell anyone.” Riley hugs their arms and won’t look up.',
      ask: 'Riley is waiting for your promise. What do you do?',
      talk: 'Which three adults could you tell if a friend said something that worried you?',
      choices: {
        promise: { label: 'Promise to keep it secret',
          impact: 'Promising feels like being a good friend. But Riley needs an adult’s help, and words like these are too big to keep secret.',
          next: 'Stay with Riley. Tell a trusted adult today, like a parent, counselor, or teacher. Do this even though Riley asked you not to.',
          close: 'Telling is not breaking trust. It is how you stay Riley’s friend.' },
        together: { label: 'Say, “I can’t keep this secret. Let’s go to the counselor together”',
          impact: 'You listened and took Riley’s words seriously. Going together makes getting help feel less scary. This is what a caring friend does.',
          next: 'Stay with Riley until an adult is helping. If Riley won’t go, tell the counselor or a parent yourself today.',
          close: 'You don’t have to fix it. Bring in someone who can.' },
        brush: { label: 'Say, “Everyone feels like that sometimes,” and change the subject',
          impact: 'You may be trying to comfort Riley. But it can sound like the feelings are no big deal. Then Riley might not tell anyone else.',
          next: 'Go back and say, “I’m sorry I brushed that off. I’m worried about you.” Then tell a trusted adult today.',
          close: 'It is never too late to take a friend seriously.' }
      }
    },
    early: {
      text: 'Your friend Riley has been very quiet. Today Riley says, “I feel sad all the time. Promise you won’t tell.” Riley looks down.',
      ask: 'Riley wants you to promise. What now?',
      talk: 'Which grown-ups can you tell when a friend is very sad?',
      choices: {
        promise: { label: 'Promise not to tell',
          impact: 'You want to be a good friend. But Riley needs a grown-up to help. This is too big for kids.',
          next: 'Stay with Riley. Tell a grown-up you trust today. It is okay to tell this secret.',
          close: 'Telling is how you help your friend.' },
        together: { label: 'Say, “Let’s tell the counselor together”',
          impact: 'You listen to Riley. You do not leave Riley alone. Going with a friend feels less scary.',
          next: 'Stay with Riley. If Riley won’t go, you tell a grown-up today.',
          close: 'You don’t have to fix it alone.' },
        brush: { label: 'Say, “Everyone gets sad.” Talk about something else',
          impact: 'You want Riley to feel better. But Riley may think you did not hear. Riley may stop telling people.',
          next: 'Say, “I’m sorry. I am worried about you.” Then tell a grown-up today.',
          close: 'You can still go back and listen.' }
      }
    }
  },

  smoke: {
    upper: {
      text: 'You and Mateo smell smoke near the science rooms. A little gray smoke is drifting along the ceiling. Mateo points down the hall. “Let’s go check it out ourselves!” he says.',
      ask: 'Mateo starts to walk toward it. What do you do?',
      talk: 'If something at school felt unsafe, which nearby adult would you tell?',
      choices: {
        check: { label: 'Go with Mateo to see where the smoke comes from',
          impact: 'Walking toward smoke takes you both closer to the problem, and smoke is not safe to breathe. Adults also lose time if they must look for you.',
          next: 'Move away from the smoke. Tell the nearest adult where you smelled it, then follow your school’s safety directions.',
          close: 'Brave is not walking toward danger. It is getting help fast.' },
        keepwalking: { label: 'Keep walking. Someone else probably told a teacher',
          impact: 'Walking away from the smoke keeps you safer, and that part is right. But if everyone thinks someone else told, nobody tells.',
          next: 'Take ten seconds to tell an adult: “I smelled smoke by the science rooms.” If they already know, that is fine.',
          close: 'If you notice it, tell someone. Don’t wait for “someone else.”' },
        tell: { label: 'Stop him, move away, and tell the nearest teacher where it is',
          impact: 'You keep both of you safe and get the news to someone who can help. Saying where the smoke is helps adults act fast.',
          next: 'Follow your school’s safety directions right away. Stay with your class so adults know you are safe.',
          close: 'Quick thinking and clear words can keep a whole school safe.' }
      }
    },
    early: {
      text: 'You and Mateo smell smoke in the hall. You see a little gray smoke up high. Mateo says, “Let’s go look!”',
      ask: 'Mateo starts walking. What do you do?',
      talk: 'If something does not feel safe at school, who do you tell?',
      choices: {
        check: { label: 'Go with Mateo to find the smoke',
          impact: 'Now you are both closer to the smoke. Smoke is not safe. Grown-ups have to come find you.',
          next: 'Walk away from the smoke. Tell a grown-up where it is.',
          close: 'Being brave means getting help fast.' },
        keepwalking: { label: 'Keep walking. Someone else will tell',
          impact: 'Walking away keeps you safe. That part is good. But maybe no one told a grown-up yet.',
          next: 'Tell a grown-up, “I smell smoke by the science rooms.”',
          close: 'If you see it, tell a grown-up.' },
        tell: { label: 'Stop Mateo, move away, and tell a teacher',
          impact: 'You and Mateo stay safe. The teacher knows where the smoke is. Now grown-ups can help fast.',
          next: 'Do what your teacher says. Stay with your class.',
          close: 'Telling a teacher keeps everyone safe.' }
      }
    }
  },

  ride: {
    upper: {
      text: 'Practice ended late and your ride is not here. A car pulls up. A man you have seen at a few games rolls down the window. “I’m Luca’s uncle. Your mom sent me. Hop in.” Your mom never told you this.',
      ask: 'He is waiting in the car. What do you do?',
      talk: 'Does your family have a pickup plan or code word? Who could you ask for help?',
      choices: {
        getin: { label: 'Get in, since he knows your friend and your mom',
          impact: 'He might be telling the truth, but you can’t check from the sidewalk. Anyone can learn a name. You have more choices outside the car.',
          next: 'Step back from the car. Say, “I need to check with my mom first.” Then find your coach or another adult you know.',
          close: 'Staying safe matters more than being polite.' },
        waitalone: { label: 'Say, “No thanks, I’ll wait,” and stay at the gate alone',
          impact: 'Saying no and staying out of the car is exactly right. But you are still alone, and no adult knows what happened.',
          next: 'Walk back to your coach or other adults. Tell them about the car, and call home from there.',
          close: 'A strong no works best with a safe place to go.' },
        findcoach: { label: 'Step back, say “I’ll check first,” and go find your coach',
          impact: 'You stay back, and you don’t have to guess if he is telling the truth. Your coach can call your mom in a minute. If the ride is real, nothing is lost.',
          next: 'Talk with your family about a pickup plan. You could pick a code word only you and they know.',
          close: 'Checking first is never rude. Safe adults understand.' }
      }
    },
    early: {
      text: 'Your ride is late. A man you have seen before drives up. He says, “I’m Luca’s uncle. Your mom sent me. Hop in.” Mom never said this.',
      ask: 'He is waiting. What do you do?',
      talk: 'Who picks you up? Who can you ask if that changes?',
      choices: {
        getin: { label: 'Get in, since he knows your mom',
          impact: 'He may be telling the truth. But you can’t know for sure. It is safer to check first.',
          next: 'Stay out of the car. Say, “I have to ask Mom.” Go find your coach.',
          close: 'You can say no to stay safe.' },
        waitalone: { label: 'Say, “No thanks,” and wait there alone',
          impact: 'Saying no is just right. But you are still alone. No grown-up knows what happened.',
          next: 'Walk back to your coach. Tell your coach about the car.',
          close: 'Say no, then go to a grown-up.' },
        findcoach: { label: 'Step back, say “I’ll check,” and find Coach',
          impact: 'You stay back from the car. Your coach can call your mom. Then you know for sure.',
          next: 'Ask your family, “Who picks me up? Can we have a code word?”',
          close: 'Checking first is never rude.' }
      }
    }
  },

  backpack: {
    upper: {
      text: 'At the lockers, Emeka unzips his backpack a little. Inside is a pocketknife. “It’s my brother’s. Cool, right?” he whispers. “Don’t tell anyone. I’d be in big trouble.” Your stomach feels tight. You like Emeka.',
      ask: 'The bell is about to ring. What do you do?',
      talk: 'How is a fun secret different from a secret that could get someone hurt?',
      choices: {
        takehome: { label: 'Tell Emeka, “That’s not safe. Take it home,” and say nothing else',
          impact: 'Telling Emeka the truth takes courage, and he may listen. But the knife is still at school, and no adult knows it is there.',
          next: 'Take the next step. Quietly tell a teacher right away: “I’m worried about something in a friend’s backpack.”',
          close: 'Some problems are too big for kids to handle alone.' },
        teacher: { label: 'Go straight to a teacher and quietly say what you saw',
          impact: 'A teacher can handle it calmly and quietly, before anyone gets hurt. Emeka may be upset at first, but this is safer for him too.',
          next: 'You don’t have to talk to Emeka or touch the backpack. Just tell the adult what you saw and where.',
          close: 'Telling to keep people safe is not snitching.' },
        promise: { label: 'Promise to keep it secret and ask to see it',
          impact: 'Keeping the promise feels like being a good friend. But this secret could get someone hurt. Accidents can happen fast, even when nobody means harm.',
          next: 'A promise like this one is okay to break. Step away and tell a teacher or another trusted adult right away.',
          close: 'Safety secrets are the ones you are allowed to tell.' }
      }
    },
    early: {
      text: 'Emeka opens his backpack a little. You see a small knife inside. “Don’t tell,” he whispers. “I will be in trouble.” You like Emeka.',
      ask: 'The bell will ring soon. What now?',
      talk: 'Which secrets are fun? Which secrets should a grown-up know?',
      choices: {
        takehome: { label: 'Say, “Take it home,” and tell no one',
          impact: 'It is brave to tell Emeka. But the knife is still at school. No grown-up knows it is there.',
          next: 'Tell a teacher right away. Say, “I saw something that is not safe.”',
          close: 'Some things are too big for kids.' },
        teacher: { label: 'Go quietly tell a teacher what you saw',
          impact: 'The teacher can take care of it in a calm way. Emeka may be upset at first. But everyone stays safe.',
          next: 'You don’t have to touch the backpack. Just tell what you saw.',
          close: 'Telling to keep people safe is not tattling.' },
        promise: { label: 'Promise not to tell. Ask to see it',
          impact: 'You want to be a good friend. But this secret is not safe. Someone could get hurt by accident.',
          next: 'It is okay to break this promise. Step away and tell a teacher.',
          close: 'You can always tell a safety secret.' }
      }
    }
  },

  /* ───────── Fear and trusting God ───────── */
  surgery: {
    upper: {
      text: 'Grandpa Samuel is having an operation on his heart tomorrow morning. The house is quiet, but your chest feels tight and you can’t stop thinking. Down the hall, you see light under Mom’s door.',
      ask: 'It’s late and you can’t sleep. What do you do?',
      talk: 'Who can you tell when you are scared for someone you love? What could you tell God?',
      choices: {
        search: { label: 'Look up what can go wrong in heart operations on your phone',
          impact: 'Wanting to know more makes sense. But searching at night mostly finds scary stories, not facts about Grandpa. Then it is even harder to sleep.',
          next: 'Put the phone down and take your questions to Mom. She knows what the doctors really said about Grandpa.',
          close: 'Scary questions are better asked to a person than a screen.' },
        mom: { label: 'Knock on Mom’s door, say “I’m scared,” and ask to pray together',
          impact: 'Saying it out loud makes the fear smaller, even if it does not go away. Mom can tell you what the doctors said. Praying together reminds you that you are not alone.',
          next: 'Tomorrow, ask Mom when you will hear news. You could also make Grandpa a card to show your love.',
          close: 'You can be scared and still trust. God is with you.' },
        alone: { label: 'Whisper a quick prayer, then lie there telling yourself you’re fine',
          impact: 'Praying is a real way to bring your fear to God, and that counts. But keeping it all inside can mean a long night alone.',
          next: 'Keep your prayer honest, like “God, I’m really scared.” Then tell Mom too. You can do both.',
          close: 'God can handle your honest feelings. So can people who love you.' }
      }
    },
    early: {
      text: 'Grandpa Samuel is having an operation on his heart tomorrow. It is late. You feel worried and can’t sleep. Mom’s light is still on.',
      ask: 'You can’t sleep. What do you do?',
      talk: 'Who can you tell when you feel scared? What can you tell God?',
      choices: {
        search: { label: 'Look up heart operations on your phone',
          impact: 'It is okay to want to know. But the phone does not know Grandpa. It just shows scary things.',
          next: 'Put the phone down. Ask Mom your questions. She talked to the doctors.',
          close: 'Ask a person, not a screen.' },
        mom: { label: 'Tell Mom, “I’m scared,” and ask to pray',
          impact: 'Mom tells you what the doctors said. You pray together. The fear gets smaller when you share it.',
          next: 'Tomorrow, you can make a card for Grandpa.',
          close: 'You can feel scared. God is with you.' },
        alone: { label: 'Whisper a prayer, then tell yourself, “I’m fine”',
          impact: 'Praying is good. God hears you. But the worry is still there, and you are alone with it.',
          next: 'Tell God, “I am scared.” Then tell Mom too. You can do both.',
          close: 'Tell God and Mom how you feel.' }
      }
    }
  },

  newschool: {
    upper: {
      text: 'Your family moved this summer. Now Dad’s car is stopped at the gate of your new school. You don’t know anyone, and your stomach flips. Dad asks, “Ready?” A girl named Thandiwe walks by and gives a small wave.',
      ask: 'The bell will ring soon. What do you do?',
      talk: 'What helps you take a first step when you are scared? Where have you felt God near?',
      choices: {
        fine: { label: 'Tell Dad, “I’m fine,” and walk in with your head down',
          impact: 'You got out of the car, and that takes courage. But “I’m fine” leaves Dad guessing. Looking down also makes it hard for kids to say hi.',
          next: 'Tell Dad one true thing, like “I’m nervous.” Then look up for one friendly face, like Thandiwe’s.',
          close: 'Brave does not mean not scared. It means going in with help.' },
        step: { label: 'Tell Dad you’re nervous, pray together, then wave back at Thandiwe',
          impact: 'Telling Dad lets him cheer you on. A short prayer reminds you that you are not walking in alone. Waving back gives the day a friendly start.',
          next: 'Pick one small goal for today, like learning two names. Tonight, tell Dad the good parts and the hard parts.',
          close: 'God goes with you into new places.' },
        sick: { label: 'Tell Dad your stomach hurts so he will take you home',
          impact: 'Your stomach really does feel bad, so going home sounds good. But that only moves the first day to tomorrow. Dad also doesn’t learn what is really wrong.',
          next: 'Tell Dad the real reason: “I’m scared I won’t know anyone.” He can help you plan the first ten minutes.',
          close: 'The first step is usually the hardest one.' }
      }
    },
    early: {
      text: 'Dad stops the car at your new school. You don’t know anyone. Your tummy feels funny. A girl named Thandiwe waves at you.',
      ask: 'School starts soon. What do you do?',
      talk: 'What helps you in a scary new place? When have you felt God near?',
      choices: {
        fine: { label: 'Say, “I’m fine,” and walk in looking down',
          impact: 'You got out of the car. That is brave. But Dad can’t help if he doesn’t know.',
          next: 'Tell Dad, “I feel scared.” Then look up for a kind face.',
          close: 'Brave kids can feel scared too.' },
        step: { label: 'Tell Dad you’re scared, pray, and wave back',
          impact: 'Dad cheers you on. You pray, and you know you are not alone. Waving back is a friendly start.',
          next: 'Try to learn two names today. Tell Dad about it tonight.',
          close: 'God goes with you to new places.' },
        sick: { label: 'Tell Dad your tummy hurts to go home',
          impact: 'Your tummy does feel funny. But going home does not fix it. The first day just waits for tomorrow.',
          next: 'Tell Dad the real thing: “I’m scared. I don’t know anyone.”',
          close: 'The first step is the hardest.' }
      }
    }
  },

  storm: {
    upper: {
      text: 'Thunder shakes the windows at Grandma’s house. Then the lights go out. Your little brother Eli grabs your arm and whispers, “I’m scared.” Your own heart is pounding. Grandma is in the kitchen.',
      ask: 'It is dark and Eli is holding on. What now?',
      talk: 'What helps you feel safe when something is loud or scary? How can you help someone younger?',
      choices: {
        grandma: { label: 'Take Eli’s hand, find Grandma, and ask her to pray with you',
          impact: 'Grandma knows what to do in a storm, like where the flashlight is. Being together makes the dark feel smaller, and praying gives your fear somewhere to go.',
          next: 'While you wait, say together, “When I’m afraid, I will trust you.” (Psalm 56:3) Then ask Grandma about the storm plan.',
          close: 'God is near in the storm. So are people who love you.' },
        tough: { label: 'Snap, “Stop being a baby, it’s just thunder,” and act fine',
          impact: 'Acting tough hides your own fear for a moment. But Eli may stop telling you when he is scared, and you are still scared too.',
          next: 'Try the honest way: “I’m a little scared too. Let’s go find Grandma together.”',
          close: 'Saying “me too” is one of the kindest things you can do.' },
        blanket: { label: 'Pull a blanket over you both and keep praying the storm stops',
          impact: 'Staying close to Eli and praying are both good. But the storm may last a while, and Grandma doesn’t know you two are scared.',
          next: 'Keep praying, and also go get Grandma. You can ask God for courage right now too.',
          close: 'Praying and asking for help go together.' }
      }
    },
    early: {
      text: 'Thunder booms at Grandma’s house. The lights go out. Your little brother Eli holds your arm. “I’m scared,” he says. You are too. Grandma is in the kitchen.',
      ask: 'It is dark. What do you do?',
      talk: 'What helps you feel safe when it is loud or dark?',
      choices: {
        grandma: { label: 'Take Eli’s hand and find Grandma to pray',
          impact: 'Grandma knows what to do. She knows where the flashlight is. You pray together, and the dark feels smaller.',
          next: 'Say with Grandma, “When I’m afraid, I will trust you.” (Psalm 56:3)',
          close: 'God is near. Grandma is near too.' },
        tough: { label: 'Say, “Don’t be a baby,” and act fine',
          impact: 'You hide that you are scared. But Eli feels worse. Next time he may not tell you.',
          next: 'Say, “I’m scared too. Let’s go find Grandma.”',
          close: 'Saying “me too” is kind.' },
        blanket: { label: 'Hide under a blanket with Eli and pray',
          impact: 'Staying close and praying are good. But the storm may last. Grandma does not know you are scared.',
          next: 'Keep praying. And go get Grandma too.',
          close: 'Pray, and ask for help too.' }
      }
    }
  },

  tryout: {
    upper: {
      text: 'You prayed about today’s soccer tryout all week. Your hands are shaking anyway. Your friend Jaylen says, “You prayed, right? So why are you still nervous?” Coach calls the next group.',
      ask: 'Your group is next. What do you do?',
      talk: 'Can you trust God and feel nervous at the same time? What would you tell a friend?',
      choices: {
        deal: { label: 'Pray, “Please let me make the team,” and decide that settles it',
          impact: 'Asking God for what you hope for is honest, and praying can calm you. But a prayer is not a promise that you will make the team.',
          next: 'Add one more line to your prayer: “Help me do my best and be okay either way.” Then go play.',
          close: 'Prayer is talking with God, not making a deal.' },
        skip: { label: 'Tell Coach you don’t feel well and sit out the tryout',
          impact: 'Sitting out makes the shaky feeling stop for now. But you never find out what you could do, and skipping gets easier next time.',
          next: 'It is okay to be nervous. Take three slow breaths, tell Jaylen, “Yeah, I’m nervous,” and take your turn.',
          close: 'You can do things even when you are scared.' },
        both: { label: 'Say, “I prayed and I’m still nervous,” then breathe and go',
          impact: 'You told the truth, and both things can be true. Trusting God does not turn off nerves. It means you don’t face them alone.',
          next: 'Whatever happens, tell a parent or Coach how it felt. Thank God for the courage, not just the result.',
          close: 'Courage is showing up, even with nerves.' }
      }
    },
    early: {
      text: 'Today you try out for the soccer team. You prayed about it. Your hands still shake. Your friend Jaylen asks, “You prayed. Why are you still scared?”',
      ask: 'It is your turn next. What now?',
      talk: 'Can you trust God and still feel scared?',
      choices: {
        deal: { label: 'Pray to make the team, then feel sure',
          impact: 'It is good to ask God. Praying can help you feel calm. But it is not a promise to make the team.',
          next: 'Also pray, “Help me do my best and be okay.” Then go play.',
          close: 'Praying is talking with God.' },
        skip: { label: 'Tell Coach you feel sick and sit out',
          impact: 'The shaky feeling stops for now. But you do not get to try. Next time may feel even harder.',
          next: 'Take three slow breaths. Say, “I’m scared.” Then take your turn.',
          close: 'You can do things while scared.' },
        both: { label: 'Say, “I prayed. I’m still scared,” and go',
          impact: 'You tell the truth and take a slow breath. You can pray and still feel scared. God is with you.',
          next: 'Tell a grown-up how it felt. Thank God for helping you be brave.',
          close: 'Being brave means trying while scared.' }
      }
    }
  }
});
