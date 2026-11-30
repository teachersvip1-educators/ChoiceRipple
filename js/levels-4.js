/* ChoiceLabs — grade-level wording, part 4: prayer and patience, forgiveness and grace, identity and purpose.
   For each scenario: `upper` = Grades 3–5, `early` = K–2. Middle school uses the wording in data-faith.js. */
CRData.addLevels({

  /* ───────── Prayer and patience ───────── */
  unanswered: {
    upper: {
      text: 'Dad lost his job two months ago. Every night you pray that he will find a new one. Tonight he shuts his laptop and sighs again. Your throat feels tight. Mom is drying dishes close by.',
      ask: 'Nothing seems to change. What do you do?',
      talk: 'Have you ever prayed for something that took a long time? How did that feel?',
      choices: {
        blame: { label: 'Decide you are praying wrong and try harder, telling no one',
          impact: 'It makes sense to look for a reason. But you did not pray wrong, and Dad’s job is not yours to fix. Blaming yourself adds a heavy worry that nobody knows about.',
          next: 'Tell Mom what you have been thinking. You could say, “I keep praying and nothing changes. Is it my fault?”',
          close: 'There is no wrong way to bring an honest heart to God.' },
        stop: { label: 'Quietly stop praying about it and keep your sad feelings inside',
          impact: 'It is okay to feel let down, and you are not in trouble. But the sad feeling stays inside with nowhere to go. Mom and Dad can’t help if they don’t know.',
          next: 'You can tell God the hard part too: “I’m tired of waiting.” Then tell Mom the same thing.',
          close: 'It is okay to tell God you are frustrated.' },
        share: { label: 'Tell Mom, “I keep praying for Dad and I feel frustrated”',
          impact: 'Now Mom knows how you feel. She can tell you how the job search is really going. Being honest with her and with God means you are not stuck alone.',
          next: 'Ask if you can do one small thing for Dad, like a note or a hug. Keep praying honestly, even when you are tired.',
          close: 'Waiting is easier when someone waits with you.' }
      }
    },
    early: {
      text: 'Dad lost his job. You pray for him every night. Tonight Dad sighs again. You feel sad. Mom is close by.',
      ask: 'Nothing has changed. What do you do?',
      talk: 'Have you ever prayed and had to wait? How did it feel?',
      choices: {
        blame: { label: 'Think you pray wrong and tell no one',
          impact: 'You did not pray wrong. Dad’s job is not yours to fix. This worry is too big to hold alone.',
          next: 'Tell Mom. Ask her, “Is it my fault?” Let her answer.',
          close: 'There is no wrong way to pray.' },
        stop: { label: 'Stop praying and keep the sad inside',
          impact: 'It is okay to feel sad. You are not in trouble. But Mom can’t help if she doesn’t know.',
          next: 'Tell God, “I am tired of waiting.” Then tell Mom too.',
          close: 'You can tell God when you feel upset.' },
        share: { label: 'Tell Mom, “I keep praying and I’m upset”',
          impact: 'Now Mom knows how you feel. She can tell you what is going on. You are not alone now.',
          next: 'Give Dad a hug or a note. Keep praying, even when you are tired.',
          close: 'You do not have to wait alone.' }
      }
    }
  },

  waiting: {
    upper: {
      text: 'Your dog Biscuit got out the gate three days ago. You have prayed every morning. Now it is getting dark. Your neighbor Mirae texts, “I think I saw a dog by the creek.” Your heart jumps. Dad is in the garage.',
      ask: 'It is almost dark. What do you do?',
      talk: 'What helps when you are waiting for news? How can praying and doing your part go together?',
      choices: {
        dad: { label: 'Run to Dad, show him the text, and ask to look together',
          impact: 'Dad can drive, bring a flashlight, and keep you both safe by the creek. You are praying and doing your part too. Even if it is not Biscuit, you checked the safe way.',
          next: 'Say a short prayer out loud with Dad on the way. If it isn’t Biscuit, ask what to try tomorrow, like posters.',
          close: 'Pray, then take the next safe step.' },
        creek: { label: 'Grab a flashlight and go to the creek alone right now',
          impact: 'You love Biscuit, and waiting is so hard. But a dark creek is not safe alone. If you fell, no one would know where you are.',
          next: 'Take thirty seconds to get Dad first. A grown-up, a car and a flashlight give Biscuit a better chance too.',
          close: 'Being brave means being safe too.' },
        window: { label: 'Stay at the window and pray harder that Biscuit comes home',
          impact: 'Praying is a good thing to do when you are worried. It is safer than running out alone, too. But Mirae’s text is a real clue, and Dad has not seen it.',
          next: 'Keep praying, and take the text to Dad right now. You can pray and act at the same time.',
          close: 'Hope can pray and also get up and help.' }
      }
    },
    early: {
      text: 'Your dog Biscuit ran off three days ago. You pray each day. Your neighbor Mirae texts, “I saw a dog by the creek!” Dad is in the garage.',
      ask: 'It’s almost dark. What do you do?',
      talk: 'When waiting is hard, what helps? Can you pray and help too?',
      choices: {
        dad: { label: 'Show Dad the text and go look together',
          impact: 'Dad can drive and bring a light. He keeps you safe by the creek. You pray and you help.',
          next: 'Pray out loud with Dad as you go. If it is not Biscuit, try again tomorrow.',
          close: 'Pray. Then do the next safe thing.' },
        creek: { label: 'Go to the creek alone with a flashlight',
          impact: 'You love Biscuit so much. But the creek is not safe in the dark. No one would know where you are.',
          next: 'Get Dad first. It is fast. Dad can help find Biscuit.',
          close: 'You can be brave and safe.' },
        window: { label: 'Stay at the window and pray harder',
          impact: 'Praying is good. It is safe here too. But Dad has not seen the text. The text can help find Biscuit.',
          next: 'Keep praying. And take the text to Dad right now.',
          close: 'Pray, and get up to help.' }
      }
    }
  },

  pointless: {
    upper: {
      text: 'At lunch you say that you prayed for your sick cousin. Felix shrugs. “Praying doesn’t do anything,” he says. “You’re just talking to the ceiling.” He is not being mean, but your face gets warm.',
      ask: 'Felix waits for your answer. What do you say?',
      talk: 'How can you share what you believe without putting someone down?',
      choices: {
        argue: { label: 'Snap, “That’s a dumb thing to say. You don’t know anything!”',
          impact: 'It stings when someone shrugs at something you care about. But snapping turns it into a fight. Felix will stop listening, and lunch gets tense for everyone.',
          next: 'Try a calmer line: “We see it differently. It matters to me, though.” You don’t have to win.',
          close: 'You can keep your belief and still be kind.' },
        laugh: { label: 'Laugh and say, “Yeah, probably,” then talk about something else',
          impact: 'Laughing keeps lunch easy, and you don’t have to argue with anyone. But you said something you don’t believe, and that can ache a little. Felix never learns it matters to you.',
          next: 'Next time, try one honest sentence: “It actually helps me.” Then you can change the subject.',
          close: 'You can keep the peace and still be you.' },
        steady: { label: 'Say, “It matters to me. We can disagree and still be friends”',
          impact: 'You were honest about what you believe, and you did not make Felix agree. A calm answer often earns respect. He may ask real questions later.',
          next: 'If his words keep bugging you, ask a parent or youth leader. Wondering about prayer is welcome, not wrong.',
          close: 'You can be honest and kind in one sentence.' }
      }
    },
    early: {
      text: 'At lunch you say, “I prayed for my sick cousin.” Felix says, “Praying does nothing.” He is not being mean. Your face feels hot.',
      ask: 'What do you say to Felix?',
      talk: 'How can you say what you believe and still be kind?',
      choices: {
        argue: { label: 'Snap, “That’s dumb! You don’t know anything!”',
          impact: 'His words hurt. But mean words start a fight. Now Felix will not listen. Lunch feels bad.',
          next: 'Try calm words: “I like to pray.” You don’t have to win.',
          close: 'You can believe and still be kind.' },
        laugh: { label: 'Laugh and say, “Yeah, maybe you’re right”',
          impact: 'Lunch stays calm. But you don’t believe what you said. That feels bad. Felix doesn’t know you care.',
          next: 'Next time say one true thing: “Praying helps me.”',
          close: 'You can be calm and still be you.' },
        steady: { label: 'Say, “I like to pray. We’re still friends”',
          impact: 'You told the truth in a kind way. Felix does not have to agree. You are still friends.',
          next: 'Still thinking about it? Ask a parent or church leader. It is okay to wonder.',
          close: 'Honest and kind can go together.' }
      }
    }
  },

  toobusy: {
    upper: {
      text: 'Last week your youth leader, Mr. Bello, asked everyone to pray for five minutes a day. You meant to. Then homework, practice and videos got in the way. Now Hyun-woo says he prayed all seven days. It is your turn to share.',
      ask: 'Everyone looks at you. What do you say?',
      talk: 'What gets in the way when you mean to pray? What is one small way to start again?',
      choices: {
        bigplan: { label: 'Say, “I forgot,” then promise yourself thirty minutes every day',
          impact: 'You were honest, and wanting to do better is good. But a giant promise is hard to keep. When you miss a day, it can feel like failing again.',
          next: 'Go smaller, not bigger. Try one minute at the same time each day, like right before breakfast.',
          close: 'Prayer is not a debt to pay. You can just start again.' },
        honest: { label: 'Say, “I kept forgetting. Can you help me get started?”',
          impact: 'Telling the truth takes the pressure off. You are probably not the only one who forgot. Mr. Bello can help you make a small plan that works.',
          next: 'Add one short prayer to something you already do, like brushing your teeth. Tell Mr. Bello how it goes.',
          close: 'A small, honest start is better than a perfect plan.' },
        fake: { label: 'Say, “Yep, every day,” so you look as good as Hyun-woo',
          impact: 'The awkward moment ends fast. But now you must keep the story going, and Mr. Bello can’t help you. Praying starts to feel like a show, not something real.',
          next: 'You can fix it after group. Say, “I said I did it, but I didn’t. I want to try again.”',
          close: 'You don’t have to look perfect. Real is better.' }
      }
    },
    early: {
      text: 'At church, Mr. Bello asked you to pray each day. You forgot. Hyun-woo says he prayed every day. Now it is your turn to talk.',
      ask: 'What do you say?',
      talk: 'What makes it hard to remember to pray? What could help?',
      choices: {
        bigplan: { label: 'Say, “I forgot,” then promise super long prayers',
          impact: 'You told the truth. Good! But a huge promise is hard to keep. Then you may feel bad again.',
          next: 'Start small. Say one short prayer before breakfast.',
          close: 'You can just start again.' },
        honest: { label: 'Say, “I kept forgetting. Can you help me?”',
          impact: 'You told the truth. Maybe other kids forgot too. Mr. Bello can help you start small.',
          next: 'Pray when you brush your teeth. Tell Mr. Bello how it goes.',
          close: 'A small true start is a good start.' },
        fake: { label: 'Say, “Yep, every day,” like Hyun-woo',
          impact: 'It feels easy right now. But it is not true. Now Mr. Bello can’t help you start.',
          next: 'Tell Mr. Bello after, “I did not do it. I want to try again.”',
          close: 'You don’t have to look perfect.' }
      }
    }
  },

  /* ───────── Forgiveness and grace ───────── */
  promise: {
    upper: {
      text: 'On Saturday you played in a piano recital. Ibrahim promised to come, but his seat stayed empty. Now he runs up. “I’m really sorry,” he says. “I went to the arcade and forgot.” Your chest feels tight.',
      ask: 'Ibrahim waits for your answer. What do you say?',
      talk: 'Can you forgive someone and still feel hurt? What helps trust grow back?',
      choices: {
        fine: { label: 'Say, “It’s fine,” and change the subject while you’re still angry',
          impact: 'Wanting peace is a good thing. But Ibrahim never learns how much it mattered, and the hurt stays inside you. Forgiving is not the same as pretending.',
          next: 'Be honest and kind together. Try, “It’s not fine yet. I was sad you weren’t there. I want to work it out.”',
          close: 'Real forgiving starts with the truth about what hurt.' },
        truth: { label: 'Say, “That hurt. Thanks for saying sorry. I want to forgive you”',
          impact: 'You told the truth about the hurt and stayed open to him. Ibrahim knows his sorry was heard. Forgiving may take a little time, and that is okay.',
          next: 'Trust grows back in small steps. Let him keep a smaller promise this week. If you still feel sad, talk with your mom. (Ephesians 4:32)',
          close: 'You can choose to forgive before you feel like it.' },
        never: { label: 'Say, “Forget it. I’ll never trust you again,” and walk away',
          impact: 'Your anger makes sense, because he broke a promise. But “never” shuts out a friend who is trying to fix it. Holding this alone will feel heavy.',
          next: 'If you are too upset to talk, say so: “I’m still mad. I need some time.” Come back when you are ready.',
          close: 'You can take time without ending the friendship.' }
      }
    },
    early: {
      text: 'Ibrahim said he would come hear you play piano. He did not come. Now he says, “I’m sorry. I went to the arcade and forgot.” You feel hurt.',
      ask: 'What do you say to Ibrahim?',
      talk: 'Can you forgive a friend and still feel sad?',
      choices: {
        fine: { label: 'Say, “It’s fine,” but stay mad inside',
          impact: 'You want peace. That is good. But Ibrahim does not know it hurt. The hurt stays inside you.',
          next: 'Say, “I was sad you did not come. I still want to be friends.”',
          close: 'Forgiving is not the same as pretending.' },
        truth: { label: 'Say, “That hurt. I want to forgive you”',
          impact: 'You told the truth and you were kind. Ibrahim knows you heard his sorry. Forgiving can take time.',
          next: 'Let him keep a small promise this week. Still sad? Tell your mom. (Ephesians 4:32)',
          close: 'You can choose to forgive.' },
        never: { label: 'Say, “I’ll never trust you again,” and leave',
          impact: 'It is okay to be mad. He broke a promise. But “never” pushes away a friend who said sorry.',
          next: 'Say, “I’m still mad. I need some time.” Talk again later.',
          close: 'You can take time and stay friends.' }
      }
    }
  },

  spilled: {
    upper: {
      text: 'You worked for three days on a drawing for the art fair. Your little sister Mei reaches for the markers and knocks juice all over it. She starts to cry. “I didn’t mean to!” Your hands shake.',
      ask: 'Your drawing is soaked. What do you do?',
      talk: 'Is it harder to forgive an accident? What helps you cool down before you talk?',
      choices: {
        payback: { label: 'Grab Mei’s favorite coloring book and scribble all over it',
          impact: 'Getting even might feel fair for a second. But now two things are ruined, and Mei is hurt on purpose. Your angry feeling gets bigger, not smaller.',
          next: 'Step away from the moment. Say, “I’m too mad to talk,” and go find Mom so she can help you both.',
          close: 'Payback makes two messes. It never fixes the first one.' },
        door: { label: 'Go to your room and refuse to talk to her all weekend',
          impact: 'Walking away keeps you from doing something you would regret. That part is wise. But a whole weekend of silence leaves Mei scared that you hate her.',
          next: 'Take a break, then come back. You could say, “I’m still sad about my drawing. I know it was an accident.”',
          close: 'Cooling off is a pause, not the end.' },
        minute: { label: 'Say, “I’m upset. I need a minute,” then come back and talk',
          impact: 'You were honest about your anger without aiming it at Mei. A minute lets your body calm down. Then you can both listen to each other.',
          next: 'Forgiving can come with a plan. Ask Mom for a high shelf where your projects stay safe.',
          close: 'You can forgive an accident and still keep your things safe.' }
      }
    },
    early: {
      text: 'You made a drawing for the art fair. It took three days. Your little sister Mei spills juice on it. She cries, “I didn’t mean to!”',
      ask: 'What do you do next?',
      talk: 'What helps you calm down when you are mad?',
      choices: {
        payback: { label: 'Grab her coloring book and scribble on it',
          impact: 'You feel so mad. But now two things are ruined. Mei is sad, and you are still mad.',
          next: 'Say, “I’m too mad to talk.” Go get Mom.',
          close: 'Hurting back makes two messes.' },
        door: { label: 'Shut your door and not talk all weekend',
          impact: 'Walking away was smart. But a long quiet time scares Mei. She may think you hate her.',
          next: 'Rest a bit. Then tell Mei, “I’m sad. I know it was an accident.”',
          close: 'Take a break. Then come back.' },
        minute: { label: 'Say, “I need a minute,” then come back',
          impact: 'You said how you feel. You did not hurt Mei. A minute helps you calm down.',
          next: 'Ask Mom for a high shelf. Your art can stay safe there.',
          close: 'You can forgive and keep things safe.' }
      }
    }
  },

  sorryagain: {
    upper: {
      text: 'Bronwyn shoves you hard off the end of the bench. Your elbow stings. “Sorry, just kidding,” she says. It is the third time this month. Someone whispers, “You’re supposed to forgive her.”',
      ask: 'Your elbow still hurts. What do you do?',
      talk: 'How is forgiving different from letting someone keep hurting you? Who could you tell?',
      choices: {
        leader: { label: 'Say, “Stop shoving me,” and tell your youth leader what keeps happening',
          impact: 'You set a clear limit and got help from an adult. Forgiving Bronwyn does not mean letting her keep hurting you. A leader can make the shoving stop.',
          next: 'Tell your leader how many times it has happened. You can forgive her in your heart and still keep your distance.',
          close: 'You can forgive and still say, “Stop.”' },
        faraway: { label: 'Tell yourself you forgive her and quietly sit across the room',
          impact: 'Moving away keeps you safer, and wanting to forgive is good. But no adult knows about the shoving. Bronwyn may do it again to you or someone smaller.',
          next: 'Keep your distance and add one step. Tell your youth leader or a parent, “She has shoved me three times. I need help.”',
          close: 'Forgiving never means you must handle it alone.' },
        shove: { label: 'Shove her back harder so she knows how it feels',
          impact: 'You are right to be angry, because being shoved hurts. But shoving back can get someone really hurt. It may also look like you started it.',
          next: 'Step away from her and go straight to your youth leader. Say what happened and that it is the third time.',
          close: 'Your anger is telling the truth. Let a trusted adult help.' }
      }
    },
    early: {
      text: 'Bronwyn pushes you off the bench. Your elbow hurts. “Sorry, just kidding,” she says. She has done this three times. A kid says, “You have to forgive her.”',
      ask: 'Your elbow hurts. What do you do?',
      talk: 'Does forgiving mean letting someone hurt you? Who can you tell?',
      choices: {
        leader: { label: 'Say, “Stop pushing me,” and tell your leader',
          impact: 'You said stop. You got help from a grown-up. Forgiving does not mean she can keep hurting you.',
          next: 'Tell your leader it happened three times. You can forgive her and still stay away.',
          close: 'You can forgive and still say, “Stop.”' },
        faraway: { label: 'Forgive her inside and sit far away',
          impact: 'Moving away keeps you safe. Wanting to forgive is good. But no grown-up knows. She may push again.',
          next: 'Tell a leader or parent, “She pushed me three times. I need help.”',
          close: 'You do not have to fix this alone.' },
        shove: { label: 'Push her back even harder',
          impact: 'It is okay to be mad. Being pushed hurts. But pushing back can hurt someone. You could get in trouble too.',
          next: 'Walk away. Go tell your church leader what happened. Say it is the third time.',
          close: 'Being mad makes sense. A grown-up can help.' }
      }
    }
  },

  replay: {
    upper: {
      text: 'Today you yelled, “You ruin everything!” at your little brother Tavita. You said sorry at dinner, and he hugged you. Now it is late, and the words keep playing in your head. Your stomach feels heavy.',
      ask: 'You can’t stop thinking about it. What do you do?',
      talk: 'Why can it be hard to forgive yourself? What would you tell a friend who felt this way?',
      choices: {
        perfect: { label: 'Promise yourself you will never, ever get angry like that again',
          impact: 'Wanting to do better shows you care about Tavita. But nobody can keep a promise to be perfect. The next slip will feel even worse.',
          next: 'Swap “never again” for one small plan. Next time you feel angry, say, “I need a minute,” and step away.',
          close: 'The goal is growing, not being perfect.' },
        badkid: { label: 'Keep thinking about it and tell yourself you are a bad person',
          impact: 'Feeling sorry is healthy, and it helped you say sorry. But calling yourself bad is shame, and shame does not help Tavita. It mostly keeps you awake.',
          next: 'Say what is true: “I did a wrong thing. I made it right. I am still loved.” If it keeps going, tell Dad.',
          close: 'You made a mistake. You are not a mistake.' },
        accept: { label: 'Pray, “God, I’m sorry. Thanks for forgiving me,” and let today end',
          impact: 'You already did the brave part when you said sorry. Tavita forgave you, and God forgives you. Holding on to the guilt does not make your sorry more true.',
          next: 'Tomorrow, do one kind thing for Tavita, just because you love him. If the heavy feeling stays, talk with Dad.',
          close: 'Forgiven means you can put it down.' }
      }
    },
    early: {
      text: 'Today you yelled at your little brother Tavita. You said sorry, and he hugged you. Now it is bedtime. You still feel bad.',
      ask: 'What do you do now?',
      talk: 'What would you tell a friend who felt this way?',
      choices: {
        perfect: { label: 'Promise you will never get mad again',
          impact: 'You want to do better. That is good! But no one is perfect. Next time you would feel worse.',
          next: 'Make a small plan. When you feel mad, say, “I need a minute.”',
          close: 'You are still learning. That is okay.' },
        badkid: { label: 'Keep thinking, “I am a bad kid”',
          impact: 'Feeling sorry helped you say sorry. But you are not bad. Thinking so just keeps you awake.',
          next: 'Say, “I did wrong. I said sorry. I am loved.” Or go tell Dad.',
          close: 'You made a mistake. You are not bad.' },
        accept: { label: 'Pray, “I’m sorry, God. Thanks for forgiving me”',
          impact: 'You said sorry. Tavita forgave you. God forgives you too. It is okay to rest now.',
          next: 'Tomorrow, do one kind thing for Tavita. Still feel bad? Talk to Dad.',
          close: 'You are forgiven. You can rest.' }
      }
    }
  },

  /* ───────── Identity, purpose, and doing what is right ───────── */
  churchkid: {
    upper: {
      text: 'You say that you went to church yesterday. Declan laughs so loudly that the whole table looks up. “Wait, you really believe that stuff? That’s so weird.” Your ears feel hot.',
      ask: 'The whole table is waiting. What do you say?',
      talk: 'When is it hard to be yourself? What helps you stay calm when someone laughs?',
      choices: {
        fireback: { label: 'Snap, “At least I’m not a jerk like you!”',
          impact: 'Being laughed at stings, and wanting to sting back is normal. But an insult turns the table against you. It does not show what your faith is really like.',
          next: 'You don’t have to win. A calm line works better: “It matters to me. You don’t have to agree.”',
          close: 'You don’t need to hurt someone to stand up for your faith.' },
        steady: { label: 'Say, “Yeah, I do. It matters to me,” and keep eating',
          impact: 'A short, calm answer shows that a laugh cannot shake you. You did not hide, and you did not attack. Teasing often fades when there is nothing to push against.',
          next: 'If Declan is curious later, you can share more. If the teasing keeps going, tell a teacher or your youth leader.',
          close: 'Who you are does not depend on who laughs.' },
        shrug: { label: 'Laugh along and say, “My parents make me go. It’s so boring”',
          impact: 'Laughing it off ends the moment fast, and wanting to fit in is normal. But you said something you don’t believe. That can leave a sour feeling.',
          next: 'You can take it back, even quietly. Try, “Actually, I like going. It’s just hard to say out loud.”',
          close: 'Fitting in feels good. Being the real you feels better.' }
      }
    },
    early: {
      text: 'You say, “I went to church.” Declan laughs very loud. “You believe that? That’s weird!” Everyone looks. Your face feels hot.',
      ask: 'What do you say to Declan?',
      talk: 'What helps you feel brave when someone laughs at you?',
      choices: {
        fireback: { label: 'Yell, “At least I’m not a jerk!”',
          impact: 'Being laughed at hurts. But mean words make it a fight. They do not show what you believe.',
          next: 'Use calm words: “I like church. You don’t have to.”',
          close: 'You can be brave without being mean.' },
        steady: { label: 'Say, “Yes, I believe it,” and keep eating',
          impact: 'You stayed calm. You did not hide or get mean. Teasing often stops when you stay calm.',
          next: 'If the teasing goes on, tell a teacher. Tell your church leader too.',
          close: 'A laugh can’t change who you are.' },
        shrug: { label: 'Laugh and say, “My parents make me go”',
          impact: 'You want to fit in. Everyone does. But you said a thing you don’t believe. That feels bad inside.',
          next: 'You can fix it. Say, “I really do like going.”',
          close: 'Being the real you feels best.' }
      }
    }
  },

  lapcount: {
    upper: {
      text: 'Today everyone counts their own laps. Twenty laps gets your name on the gym wall. You ran eighteen, and your legs are shaking. Coach Rivera lifts the clipboard. “How many?” Nobody else counted yours.',
      ask: 'Coach waits for your number. What do you say?',
      talk: 'Why does the truth matter when nobody can check? Who are you when no one is watching?',
      choices: {
        eighteen: { label: 'Say, “Eighteen. I was two laps short,” even though it hurts',
          impact: 'You miss the wall this time, and that is a real loss. But you earned every one of those eighteen laps. Coach learns your number can be trusted.',
          next: 'Ask Coach when you can try again. You can train for two more laps. Your worth was never on that wall. (Luke 16:10)',
          close: 'An honest eighteen is worth more than a pretend twenty.' },
        twenty: { label: 'Say, “Twenty!” with a big smile, since nobody can check',
          impact: 'You were so close, and wanting your name up there is not wrong. But each time you pass that wall, you will know the truth. The name will feel smaller.',
          next: 'You can fix it today. Tell Coach, “I counted wrong. It was eighteen.” That takes more courage than two more laps.',
          close: 'When nobody is watching, your choices are most your own.' },
        makeup: { label: 'Say, “Twenty,” and plan to run two extra laps at recess',
          impact: 'Wanting to make it true shows you care about earning it. But the number was not true when you said it. Your name would go up before you earned it.',
          next: 'Switch the order. Tell Coach the real number first. Then ask, “Can I run two more at recess and try again?”',
          close: 'Truth first. Then the extra laps.' }
      }
    },
    early: {
      text: 'You count your own laps today. Twenty laps puts your name on the wall. You ran eighteen. Coach Rivera asks, “How many?” No one else counted.',
      ask: 'What number do you say?',
      talk: 'Why tell the truth when no one can check?',
      choices: {
        eighteen: { label: 'Say, “Eighteen. I was two short”',
          impact: 'Your name is not on the wall. That is sad. But you earned eighteen. Coach can trust you.',
          next: 'Ask Coach, “When can I try again?” You can practice two more laps. (Luke 16:10)',
          close: 'A true eighteen beats a fake twenty.' },
        twenty: { label: 'Smile and say, “Twenty!”',
          impact: 'You were so close! But it is not true. You would know that each time you see the wall.',
          next: 'Go back to Coach. Say, “I counted wrong. It was eighteen.” That is brave.',
          close: 'Tell the truth, even when no one checks.' },
        makeup: { label: 'Say, “Twenty,” and run two more at recess',
          impact: 'You want to earn it. That is good. But twenty was not true when you said it.',
          next: 'Tell Coach the true number first. Then ask to run two more.',
          close: 'Truth first. Then two more laps.' }
      }
    }
  },

  nogift: {
    upper: {
      text: 'The talent night sign-up sheet is filling up. Sena will sing. Kofi will play drums. You hold the pencil, but you can’t think of one thing you are good at. Your throat gets tight.',
      ask: 'The pencil is in your hand. What do you do?',
      talk: 'What do you do that helps other people, even off a stage? Who sees it?',
      choices: {
        copy: { label: 'Sign up to sing like Sena, though singing makes you feel awful',
          impact: 'Signing up takes courage, and trying new things is good. But you picked singing only because Sena did. You may spend the night worried instead of having fun.',
          next: 'Ask yourself what you really like to do, even if it seems small. Talent night also needs helpers and people who cheer.',
          close: 'You were not made to be a copy of anyone.' },
        askleader: { label: 'Tell your youth leader, “I don’t know my gift. Can you help?”',
          impact: 'Saying it out loud takes away the lonely part. People who know you often see gifts you can’t see yet, like listening well. Not every gift fits on a stage.',
          next: 'Ask two people who love you what they see in you. Write it down and keep it where you can see it.',
          close: 'You were made on purpose and loved before you do anything.' },
        skipit: { label: 'Put down the pencil, decide you have no gifts, and skip it',
          impact: 'Feeling small next to a list of talents is common, and it hurts. But “I have nothing” is a guess, not a fact. Skipping means missing your friends.',
          next: 'You don’t need an act to belong there. Go and cheer, and tell your youth leader or a parent how you felt.',
          close: 'Not knowing your gift yet is not the same as having none.' }
      }
    },
    early: {
      text: 'Kids sign up for talent night at church. Sena will sing. Kofi will play drums. You hold the pencil. You can’t think what you are good at.',
      ask: 'What do you do?',
      talk: 'What do you do that helps others? Who sees it?',
      choices: {
        copy: { label: 'Sign up to sing like Sena does',
          impact: 'Signing up is brave. But you do not like to sing. You picked it only because Sena did.',
          next: 'Think of what you like to do. You can help or cheer too.',
          close: 'You were made to be you.' },
        askleader: { label: 'Ask your leader, “What am I good at?”',
          impact: 'Now you are not alone. People who know you see good things in you. Some gifts are not for a stage.',
          next: 'Ask two people who love you, “What am I good at?”',
          close: 'You were made on purpose. You are loved.' },
        skipit: { label: 'Put the pencil down and skip talent night',
          impact: 'Feeling small hurts. But “I have no gifts” is not true. If you skip, you miss your friends.',
          next: 'Go and cheer. Tell your leader or a parent how you feel.',
          close: 'You have gifts you can’t see yet.' }
      }
    }
  },

  labpartner: {
    upper: {
      text: 'Mr. Bello says, “Find a partner.” Your best friend Hana waves you over. You have waited all week for this. Then you see Wendell, the new kid. He stands alone and stares at the floor.',
      ask: 'Hana is waving. Wendell is alone. What do you do?',
      talk: 'When has being kind cost you something? How could you include someone without leaving a friend out?',
      choices: {
        lookaway: { label: 'Rush over to Hana and act like you didn’t see Wendell',
          impact: 'Wanting to work with your best friend is not wrong. But Wendell probably saw you look away. He learns that new kids stand alone in this class.',
          next: 'You can still turn around. Ask Mr. Bello, “Can we be a group of three?” Or tell Hana, “Let’s get Wendell.”',
          close: 'You already saw him. Now you choose what to do next.' },
        wait: { label: 'Wait to see if someone else picks Wendell first',
          impact: 'You noticed him, and that matters. But while everyone waits for someone else, Wendell stands there longer. Each second alone can feel like a minute.',
          next: 'When you notice, that is often your sign to act. Try going first: “Hey Wendell, want to work with us?”',
          close: 'You saw him. Maybe you are the someone.' },
        invite: { label: 'Tell Hana, “One sec,” then ask Wendell, “Want to be my partner?”',
          impact: 'It costs you the partner day you were looking forward to. That is what makes it real kindness. Wendell’s first week gets easier, and Hana sees what kind of friend you are.',
          next: 'Tell Hana you still want to pair up next time. Or ask Mr. Bello if three can work together.',
          close: 'People remember kindness that costs you something.' }
      }
    },
    early: {
      text: 'Mr. Bello says, “Find a partner.” Your best friend Hana waves at you. Then you see Wendell. He is new. He stands alone and looks down.',
      ask: 'Wendell is alone. What do you do?',
      talk: 'How can you help a new kid and keep your friend?',
      choices: {
        lookaway: { label: 'Run to Hana and pretend not to see',
          impact: 'You want to be with Hana. That is okay. But Wendell may have seen you look away. He feels more alone.',
          next: 'Turn back. Ask Mr. Bello, “Can we be three?”',
          close: 'You saw him. You can still be kind.' },
        wait: { label: 'Wait for someone else to pick Wendell',
          impact: 'You saw him. That is good. But now Wendell stands alone even longer. That feels bad.',
          next: 'Go first. Say, “Hi Wendell, want to work with us?”',
          close: 'You saw him. You can be the one.' },
        invite: { label: 'Ask Wendell, “Want to be my partner?”',
          impact: 'You gave up your day with Hana. That is real kindness. Wendell feels welcome now. Hana sees you are kind.',
          next: 'Tell Hana, “Let’s be partners next time.” Or ask to be three.',
          close: 'People remember when you are kind.' }
      }
    }
  }
});
