/* ChoiceLabs — grade-level wording, part 6: Adult level for the Faith and Spiritual Growth scenarios.
   Each scenario is the adult-life version of the same moment; the choices keep their ids, order of
   meaning and kind (see js/data-faith.js), so the pictures and the scoring stay the same. */
CRData.addLevels({

  /* ───────── Fear and trusting God ───────── */
  surgery: {
    adult: {
      title: 'The night before surgery',
      place: 'Your parents’ house · late at night',
      text: 'Your father, Samuel, has heart surgery in the morning. You are staying at your parents’ house so you can drive them to the hospital. The house is quiet, but your chest is tight and your mind keeps running ahead. Down the hall, there is still a light under Mom’s door.',
      ask: 'It’s late and you can’t sleep. What do you do?',
      talk: 'When you are afraid for someone you love, who do you actually tell? What would you want to say to God about it tonight?',
      choices: {
        search: { label: 'Search your phone for everything that can go wrong in heart surgery',
          impact: 'Wanting to be prepared makes sense, especially when you feel responsible for everyone tomorrow. But a late-night search mostly turns up the worst cases, not the facts about your father. You end up with more to picture and less chance of sleep.',
          next: 'Put the phone face down and take your questions to Mom, or write them down for the surgeon in the morning. Those are the people who know your father’s case.',
          close: 'Hard questions are better carried to a person than to a screen.' },
        mom: { label: 'Knock on Mom’s door, say, “I’m scared about Dad,” and ask to pray together',
          impact: 'Saying it out loud lets some of the weight out, and it may free Mom to say that she is frightened too. Praying together reminds you both that tomorrow does not rest on you alone. The fear may not leave, but it is easier to carry when it is shared.',
          next: 'Before you sleep, agree on the plan for the morning and who will update the rest of the family. Then make sure you tell Dad you love him before they take him in.',
          close: 'You can be afraid and still trust that God is with you here.' },
        alone: { label: 'Whisper one quick prayer, then lie there telling yourself you’re fine',
          impact: 'The prayer is real, and it counts. But telling yourself you are fine does not loosen the tightness in your chest, and being the strong one all night is lonely work. Mom may be lying awake down the hall doing exactly the same thing.',
          next: 'Make the prayer more honest: “God, I’m frightened for him.” Then go and knock on Mom’s door. You don’t have to choose between the two.',
          close: 'God can take your honest fear, and so can the people who love you.' }
      }
    }
  },

  newschool: {
    adult: {
      title: 'First day, new job',
      place: 'Front gate · first morning',
      text: 'After months of searching, you moved back to your hometown for a new job. Dad insisted on driving you on the first day, and now his car is stopped at the front gate of a place where you know nobody. Your stomach turns over. Dad asks, “Ready?” Thandiwe, who sat in on your interview, walks past and gives a small wave.',
      ask: 'You are due inside in five minutes. What do you do?',
      talk: 'What helps you take a first step when you feel out of your depth? Where have you sensed God with you in a new place?',
      choices: {
        fine: { label: 'Tell Dad, “I’m fine,” and walk in with your eyes on the ground',
          impact: 'You got out of the car, and after the months you have had, that takes courage. But “I’m fine” leaves Dad guessing, and walking in with your eyes down makes it hard for anyone to greet you. You carry the nerves in by yourself.',
          next: 'Tell Dad one true thing before you close the door, like “I’m more nervous than I look.” Then look up for one friendly face, such as Thandiwe’s.',
          close: 'Brave means going in anyway, and not going in alone.' },
        step: { label: 'Tell Dad you’re nervous, pray briefly together, then wave back at Thandiwe',
          impact: 'Admitting the nerves lets Dad encourage you, which is why he offered to drive. A short prayer reminds you that you are not walking in alone, and that this job is not the measure of your worth. Waving back is small, but it gives the day one friendly beginning.',
          next: 'Set one modest goal for today, like learning two names. Tonight, tell Dad how it went, the good parts and the hard parts.',
          close: 'God goes with you into new places.' },
        sick: { label: 'Tell Dad you feel sick and ask him to drive you home',
          impact: 'Your stomach really is in knots, so this is tempting. But going home does not make the first day disappear. It moves it to tomorrow with more dread and an awkward call to a new employer, and Dad never learns what is actually wrong.',
          next: 'Tell Dad the real reason: “I’m afraid I won’t be good enough for this.” Then ask him to pray with you before you get out.',
          close: 'The first step is usually the hardest one.' }
      }
    }
  },

  storm: {
    adult: {
      title: 'When the lights go out',
      place: 'Your mother’s house · a stormy night',
      text: 'You and your young son Eli are staying at your mother’s house when thunder shakes the windows and the power goes out. A storm warning is still in effect. Eli grabs your arm and whispers, “I’m scared.” Your own heart is pounding, and you are supposed to be the calm one. Mom is in the kitchen.',
      ask: 'It’s dark and Eli is holding on. What now?',
      talk: 'What steadies you when you are frightened and someone is depending on you? How do you help a child feel safe without pretending?',
      choices: {
        grandma: { label: 'Take Eli’s hand, find Mom, and ask her to pray with you both',
          impact: 'Mom knows this house in the dark, where the flashlights are and which room is safest. Being together makes the storm feel smaller for all three of you. Praying aloud gives your fear somewhere to go, and it shows Eli what a grown-up does with fear.',
          next: 'While you wait, say a short line together: “When I am afraid, I will trust you.” (Psalm 56:3) Then agree on a plan in case the storm gets worse.',
          close: 'God is near in the storm, and so are the people who love you.' },
        tough: { label: 'Snap, “Stop it, Eli, it’s only thunder,” and act like you’re fine',
          impact: 'When you are frightened yourself, a child’s fear can feel like one thing too many, and sounding tough hides yours for a moment. But Eli learns that being scared gets him snapped at, so he may stop telling you. And you are still afraid, only more alone with it.',
          next: 'Try the honest version: “I don’t like it either. Let’s go and find Grandma together.”',
          close: 'Saying “me too” is one of the kindest things a parent can do.' },
        blanket: { label: 'Pull a blanket over you both and keep praying for the storm to stop',
          impact: 'Holding Eli close and praying are both good instincts. But the storm may go on for hours, and Mom does not know the two of you are sitting frightened in the dark. Waiting it out without her also means no flashlight and no plan.',
          next: 'Keep praying, and go and find Mom as well. You can ask God for courage for this moment, not only for the storm to end.',
          close: 'Prayer and asking for help belong together.' }
      }
    }
  },

  tryout: {
    adult: {
      title: 'Still nervous after praying',
      place: 'Training field · test day',
      text: 'You need this job. You have prayed all week about today’s physical test for the fire department, and your hands are shaking anyway. Your friend Jaylen, who is testing with you, looks over and says, “You prayed, right? So why are you still nervous?” The instructor calls the next group.',
      ask: 'Your group is next. What do you do?',
      talk: 'Can you trust God and still feel nervous? What would you say to a friend who feels both at once?',
      choices: {
        deal: { label: 'Pray, “Please let me pass,” and decide that settles it',
          impact: 'Asking God for what you hope for is honest, and praying can steady your breathing. But treating a prayer as a guarantee sets up a hard fall. If your name is not on the list, it can feel as though God was not listening, on top of losing the job.',
          next: 'Add one line to the prayer: “Help me give what I have, and hold me steady whatever the result.” Then go and take the test.',
          close: 'Prayer is a conversation, not a contract.' },
        skip: { label: 'Tell the instructor you don’t feel well and sit out the test',
          impact: 'Sitting out makes the shaking stop for now, and that relief is real. But you never find out what you could have done, and the next test date may be months away. The next time the nerves arrive, leaving will feel like the only way out.',
          next: 'Nervous is allowed. Take three slow breaths, tell Jaylen, “Yes, I’m nervous,” and take your turn anyway.',
          close: 'You can do hard things while afraid.' },
        both: { label: 'Say, “I prayed and I’m still nervous. Both are true,” then breathe and go',
          impact: 'You told the truth without apologizing for it. Trusting God does not switch off your nerves. It means you do not face them alone, and one slow breath later you are on the field giving it an honest effort.',
          next: 'Whatever the result, tell someone tonight how it went and how it felt. Thank God for the courage, not only for the outcome.',
          close: 'Courage is showing up with your nerves, not without them.' }
      }
    }
  },

  /* ───────── Prayer and patience ───────── */
  unanswered: {
    adult: {
      title: 'Still no answer',
      place: 'Kitchen table · after dinner',
      text: 'Dad was laid off two months ago, four years short of retirement. You have prayed every night for a new job for him. Tonight, after dinner at your parents’ house, he closes his laptop and sighs again. Your throat tightens. Mom is drying dishes nearby.',
      ask: 'Nothing seems to be changing. What do you do?',
      talk: 'Have you prayed for something that did not change for a long time? What did you do with the disappointment?',
      choices: {
        blame: { label: 'Decide you must be praying wrong and try harder without telling anyone',
          impact: 'It is natural to look for a reason when nothing moves. But a slow answer does not mean your prayers were faulty, and the job market for a man Dad’s age is not yours to fix. Blaming yourself adds a private burden to a hard season, and no one knows you are carrying it.',
          next: 'Say it to Mom tonight: “I keep praying and nothing changes. I’ve started wondering what I’m doing wrong.” Let her answer that.',
          close: 'There is no wrong way to bring an honest heart to God.' },
        stop: { label: 'Quietly stop praying about it and keep your disappointment to yourself',
          impact: 'Stepping back from something that hurts is understandable, and feeling let down is not a failure of faith. But the disappointment stays, and now it has nowhere to go. Your parents cannot share a weight they do not know you are carrying.',
          next: 'You can bring God the tired part too: “I’m worn out with waiting.” Then say the same sentence to Mom.',
          close: 'Frustration is allowed in prayer.' },
        share: { label: 'Tell Mom, “I keep praying for Dad, and I’m getting discouraged”',
          impact: 'Now Mom knows what you have been carrying, and she can tell you how things really stand with money and the search. Being honest about the discouragement, with her and with God, keeps you close to both instead of alone with it.',
          next: 'Ask what would actually help this week, like reading over his applications or covering one bill. Keep praying honestly, including the tired prayers.',
          close: 'Waiting is easier when you don’t wait alone.' }
      }
    }
  },

  waiting: {
    adult: {
      title: 'Waiting for Biscuit',
      place: 'Front window · three days later',
      text: 'Your dog Biscuit slipped out the gate three days ago. You have prayed every morning and checked the shelter twice. Now it is getting dark, and your neighbor Mirae texts, “I think I saw a dog down by the creek.” Your heart jumps. Dad, who lives with you now, is out in the garage.',
      ask: 'It’s almost dark outside. What do you do?',
      talk: 'When you are waiting on news, what helps you get through the hours? How do praying and doing your part work together?',
      choices: {
        dad: { label: 'Go to Dad, show him the text, and ask him to come and look with you',
          impact: 'Two people can search both banks, and one can drive while the other watches and calls. A frightened dog is also easier to catch with help. You are praying and doing your part together, and whether or not it is Biscuit, you followed a real lead sensibly.',
          next: 'On the way, pray one short prayer out loud with Dad. If it is not Biscuit, decide together what to try tomorrow, like posters or another call to the shelter.',
          close: 'Pray, and take the next sensible step.' },
        creek: { label: 'Grab a flashlight and head to the creek alone without telling anyone',
          impact: 'You love Biscuit, and after three days one more minute of waiting feels impossible. But a creek bank in the dark is poor footing, and nobody would know where you are. One person on foot is also likely to send a scared dog running.',
          next: 'Take thirty seconds to get Dad first. A second person, a car and a leash give Biscuit a better chance too.',
          close: 'Love can hurry and still bring someone along.' },
        window: { label: 'Stay at the window and pray harder, hoping Biscuit just comes home',
          impact: 'Praying is a good thing to do with a worried heart, and it is safer than rushing out alone. But Mirae’s text is a real lead, and it helps no one if nobody acts on it. Dad does not even know about it yet.',
          next: 'Keep praying, and carry the phone out to Dad right now. Praying and acting are not opposites.',
          close: 'Hope is allowed to have hands and feet.' }
      }
    }
  },

  pointless: {
    adult: {
      title: 'Talking to the ceiling',
      place: 'Café · lunch with a friend',
      text: 'Over lunch with your old friend Felix, you mention that you have been praying for your sister through her cancer treatment. Felix shrugs and says, “Praying doesn’t do anything. You’re just talking to the ceiling.” He isn’t being cruel, but your face goes warm. Some nights you have wondered the same thing.',
      ask: 'Felix is waiting for you to answer. What do you say?',
      talk: 'How do you speak about what you believe without putting someone down? What would you want a doubtful friend to understand?',
      choices: {
        argue: { label: 'Snap, “That’s an ignorant thing to say. You know nothing about it”',
          impact: 'It stings when someone brushes aside the thing that is holding you up, especially now. But snapping turns a difference into a fight. Felix is more likely to dig in than to listen, and you lose an hour with a friend you need.',
          next: 'Try a calmer line: “We see it differently. It matters to me, though, especially right now.” You don’t have to win.',
          close: 'You can hold your belief without swinging it at anyone.' },
        laugh: { label: 'Laugh and say, “Yeah, probably,” then change the subject',
          impact: 'Laughing it off keeps lunch easy, and you do not owe anyone a debate. But you said something you do not believe, and that can leave a small ache afterward. Felix also never learns how much prayer is carrying you through this.',
          next: 'Next time, try one honest sentence with no argument attached: “It’s actually what gets me through.” Then change the subject if you like.',
          close: 'You can keep the peace and still be yourself.' },
        steady: { label: 'Say, “It matters to me. We can see it differently and still be friends”',
          impact: 'You stayed honest about what you believe without asking Felix to agree. A calm answer like that usually earns respect, and it leaves room for him to ask real questions later. It also keeps a friend at the table during a hard season.',
          next: 'If his words keep nagging at you, take your own questions to a pastor or a friend from church. Doubt is welcome there, not shameful.',
          close: 'Honest and kind can live in the same sentence.' }
      }
    }
  },

  toobusy: {
    adult: {
      title: 'The week got away',
      place: 'Small group · Sunday morning',
      text: 'Last week your small group leader, Mr. Bello, asked everyone to try praying for five minutes a day. You meant to. Then came overtime, school runs and falling asleep on the couch. Now Hyun-woo says he managed all seven days, and it is your turn to share.',
      ask: 'Everyone is looking at you. What do you say?',
      talk: 'What crowds out prayer when you fully mean to pray? What is one small, realistic way to begin again?',
      choices: {
        bigplan: { label: 'Say, “I forgot,” then privately vow thirty minutes every day to make up for it',
          impact: 'You were honest, and wanting to do better is a good instinct. But a large promise made out of guilt is hard to keep in a week that is already full. When day two runs late, missing it can feel like failing all over again.',
          next: 'Go smaller, not bigger. Try one minute at the same time each day, like before your first coffee.',
          close: 'Prayer isn’t a debt to pay back, so you can simply begin again.' },
        honest: { label: 'Say, “Honestly, I kept forgetting. Can you help me find a way to start?”',
          impact: 'Telling the truth takes the pressure off, and you are probably not the only one in the circle who struggled. Mr. Bello can help you find a plan that fits a real week. One honest answer often frees others to be honest too.',
          next: 'Attach one short prayer to something you already do, like the commute or washing up. Tell the group next week how it went.',
          close: 'A small honest start beats a perfect plan.' },
        fake: { label: 'Say, “Yes, every day,” so you don’t look bad next to Hyun-woo',
          impact: 'Nobody enjoys being the one who could not manage five minutes, and the moment does pass quickly. But now you have a story to keep up, and no one can help with a struggle they do not know about. It also turns prayer into a performance for the group.',
          next: 'You can put it right after the meeting: “I said I did it, but I didn’t. I’d like to try again.”',
          close: 'Real serves you better than looking perfect.' }
      }
    }
  },

  /* ───────── Forgiveness and grace ───────── */
  promise: {
    adult: {
      title: 'A promise that broke',
      place: 'Church gate · Sunday morning',
      text: 'Your friend Ibrahim promised to help you move on Saturday. He never came, and you carried boxes alone until dark. Now he hurries up to you at the church gate and says, “I’m so sorry. A friend had tickets to the game and I completely forgot.” Your chest feels tight.',
      ask: 'Ibrahim is waiting for your answer. What do you say?',
      talk: 'Can you forgive someone and still feel hurt? What helps trust grow back after a broken promise?',
      choices: {
        fine: { label: 'Say, “It’s fine,” and change the subject, though you’re still angry',
          impact: 'Saying “it’s fine” keeps the peace, and wanting peace is good. But Ibrahim never learns what Saturday cost you, and the hurt stays tucked away where it can harden. Forgiving is not the same as pretending.',
          next: 'You can be honest and kind together. Try, “It isn’t really fine yet. Saturday was hard without you. I do want to sort it out.”',
          close: 'Real forgiveness starts with the truth about what hurt.' },
        truth: { label: 'Say, “It hurt that you forgot. Thank you for apologizing. I want to forgive you.”',
          impact: 'You told the truth about the hurt and left the door open. Ibrahim knows his apology was heard, and he knows the promise mattered. The feeling of forgiveness may take a while to arrive, and that is all right.',
          next: 'Trust grows back in small steps. Let him keep a smaller promise this month, and if the resentment lingers, talk it through with someone you trust.',
          close: 'Forgiving is a choice you can make before the feeling catches up.' },
        never: { label: 'Say, “Don’t bother. I won’t count on you again,” and walk off',
          impact: 'Your anger makes sense. He chose a game over his word. But “never again” shuts the door on a friend who is trying to make it right, and you will likely carry this into the service and through the week.',
          next: 'If you are too upset to talk, say that instead: “I’m still angry. I need some time.” Then come back to it when you are ready.',
          close: 'You can need time without closing the door for good.' }
      }
    }
  },

  spilled: {
    adult: {
      title: 'The ruined drawing',
      place: 'Living room · Saturday afternoon',
      text: 'You have spent three weeks of evenings on a drawing for your mother’s seventieth birthday. Your young daughter Mei reaches across the table for her markers and knocks juice all over it. She bursts into tears. “I didn’t mean to!” Your hands are shaking.',
      ask: 'The drawing is soaked. What do you do next?',
      talk: 'Is it harder to forgive an accident or something done on purpose? What helps you cool down before you speak to a child?',
      choices: {
        payback: { label: 'Snatch her favorite coloring book and throw it in the trash',
          impact: 'Three weeks of work is gone, and wanting her to feel the loss is a very human flash. But now two things are ruined, and Mei has been hurt on purpose for something she did by accident. The drawing is still wet, and you have this to repair as well.',
          next: 'Put some distance between you and the moment. Say, “I’m too angry to talk right now,” and step into another room until your hands are steady.',
          close: 'Payback doubles the mess and never fixes the first one.' },
        door: { label: 'Go to your room, shut the door, and barely speak to her all weekend',
          impact: 'Walking away keeps you from saying something you would regret, and that part is wise. But a weekend of coldness tells a small child that she has lost you, not only that she made a mistake. It also leaves you alone with the anger.',
          next: 'Take the break, then come back the same day. You could say, “I’m still sad about my drawing. I know it was an accident, and I love you.”',
          close: 'Cooling off is a pause, not the end of the story.' },
        minute: { label: 'Say, “I’m really upset. I need a minute,” then come back and talk',
          impact: 'You were honest about the anger without aiming it at Mei. A minute lets your body settle. When you come back, you can hear that it was an accident, and she can hear that the drawing mattered.',
          next: 'Forgiving her can come with a plan. Choose a shelf or a table that is out of reach, and tell Mei that is where your projects live from now on.',
          close: 'You can forgive an accident and still protect what matters to you.' }
      }
    }
  },

  sorryagain: {
    adult: {
      title: 'Sorry, again',
      place: 'Church hall · before small group',
      text: 'As the chairs go out for small group, Bronwyn says loudly, “Don’t put this one in charge of the budget. Have you seen that car?” A few people laugh. “Sorry, just kidding,” she says. It is the third joke at your expense this month. Someone murmurs, “You’re supposed to forgive her.”',
      ask: 'The sting hasn’t faded. What do you do?',
      talk: 'What is the difference between forgiving someone and letting them keep hurting you? Who could you bring into it?',
      choices: {
        leader: { label: 'Say, “Please stop joking about me,” and tell your group leader it keeps happening',
          impact: 'You set a clear limit and brought in someone with the standing to help. Forgiving Bronwyn does not mean agreeing to be her target. A leader can speak with her privately, which is good for you, for the group, and for her.',
          next: 'Tell your leader plainly how many times it has happened and what was said. You can work on forgiving her and still keep some distance until the jokes stop.',
          close: 'Forgiveness and a boundary can stand side by side.' },
        faraway: { label: 'Tell yourself you forgive her and quietly sit across the room from now on',
          impact: 'Moving away protects you, and wanting to forgive is good. But Bronwyn does not know her jokes land as wounds, and no one who could address it knows either. She may carry on with you, or with someone less able to take it.',
          next: 'Keep the distance and add one step. Tell her or your group leader, “That is the third joke about me this month. I need it to stop.”',
          close: 'Forgiving someone never means you have to handle it alone.' },
        shove: { label: 'Turn on her with a crueler joke so she knows how it feels',
          impact: 'You are right to be angry. Being laughed at over money hurts. But hitting back in front of the group wounds her without stopping her, and it can leave you looking like the unkind one.',
          next: 'Step away from her and go to your group leader after the meeting. Say what happened and that it is the third time.',
          close: 'Your anger is telling the truth, so let someone you trust help you carry it.' }
      }
    }
  },

  replay: {
    adult: {
      title: 'Still feeling awful',
      place: 'Your bedroom · late at night',
      text: 'This afternoon, worn out from a long week, you shouted, “You ruin everything!” at your young son Tavita. You apologized at dinner and he hugged you. Now it is late, the house is asleep, and the words keep replaying. Your stomach feels heavy.',
      ask: 'You can’t stop thinking about it. What do you do?',
      talk: 'Why can it be harder to forgive yourself than someone else? What would you say to a friend who felt this way?',
      choices: {
        perfect: { label: 'Promise yourself you will never lose your temper with him again',
          impact: 'Wanting to do better is a good sign. It shows how much you love Tavita. But no tired parent can keep a promise to be perfect, and the next slip will feel like proof that you have failed him.',
          next: 'Trade “never again” for one small plan. Next time you feel the heat rising, you could say, “I need a minute,” and step out of the room.',
          close: 'Growth is the goal, and perfect was never the deal.' },
        badkid: { label: 'Keep replaying it and tell yourself you are simply a bad parent',
          impact: 'Feeling sorry is healthy. It moved you to apologize. But calling yourself a bad parent goes past sorrow into shame, and shame does nothing for Tavita except leave you sleepless and shorter with him tomorrow.',
          next: 'Say it the true way: “I did wrong. I made it right. I am still loved.” If it keeps turning over, tell your spouse or a trusted friend tomorrow.',
          close: 'You made a mistake, but you are not a mistake.' },
        accept: { label: 'Pray, “God, I’m sorry. Thank you for forgiving me,” and let today be done',
          impact: 'You already did the hard part when you apologized, and now you are letting forgiveness be real for you as well. Tavita forgave you, and God forgives you. Holding on to the guilt does not make the apology any truer.',
          next: 'Tomorrow, give Tavita ten unhurried minutes, not to earn anything, simply because you love him. If the heaviness stays, talk with someone you trust.',
          close: 'Forgiven means you are allowed to put it down.' }
      }
    }
  },

  /* ───────── Identity, purpose, and doing what is right ───────── */
  churchkid: {
    adult: {
      title: 'Laughed at over church',
      place: 'Work cafeteria · Monday lunch',
      text: 'Someone asks about your weekend, and you mention that you went to church. Your coworker Declan laughs so loudly that the whole table looks up. “Wait, you actually believe that stuff? I thought you were smart.” Your ears burn. These are people you work beside every day.',
      ask: 'The table is waiting. What do you say?',
      talk: 'When has it been hard to be yourself in front of colleagues or friends? What keeps you steady when someone laughs?',
      choices: {
        fireback: { label: 'Snap, “At least I’m not an arrogant jerk like you!”',
          impact: 'Being laughed at in front of colleagues stings, and wanting to sting back is normal. But an insult sours the table and follows you back to your desk, and it shows no one what your faith is actually like. Declan gets the fight he was prodding for.',
          next: 'You do not have to win. A calm line serves better: “It matters to me. You don’t have to agree.”',
          close: 'You don’t have to defend your faith by wounding someone.' },
        steady: { label: 'Say, “Yes, I do. It matters to me,” and go back to your lunch',
          impact: 'A short, calm answer shows that a laugh cannot shake who you are. You did not hide and you did not attack. Most teasing fades when there is nothing to push against, and someone at the table may quietly respect it.',
          next: 'If Declan is curious later, you can say more over coffee. If the mocking becomes a habit, speak to him privately, and to a manager if it continues.',
          close: 'Who you are does not depend on who is laughing.' },
        shrug: { label: 'Laugh along and say, “It’s a family thing. I mostly go for the coffee.”',
          impact: 'Laughing it off ends the moment quickly, and wanting to belong at work is very human. But you said something you do not believe, and that can leave a sour feeling. It also makes honesty harder the next time.',
          next: 'You can take it back, even quietly. Try, “Actually, I go because I believe it. It’s just hard to say that at work.”',
          close: 'Fitting in feels good, but being known feels better.' }
      }
    }
  },

  lapcount: {
    adult: {
      title: 'Two short of twenty',
      place: 'Job site · end of the month',
      text: 'Everyone on the crew logs their own completed installs. Twenty in a month earns the bonus, and you were counting on that money. You finished eighteen, and you are worn out. Your supervisor, Rivera, lifts the clipboard. “How many?” Nobody else was counting yours.',
      ask: 'Rivera is waiting for your number. What do you say?',
      talk: 'Why does telling the truth matter when no one could ever check? Who are you when nobody is watching?',
      choices: {
        eighteen: { label: 'Say, “Eighteen. I was two short,” even though it costs you',
          impact: 'It costs you the bonus this month, and that is a real loss. But eighteen is yours, and you earned every one. Rivera learns that your numbers can be trusted, and you never have to wonder whether that money was really yours.',
          next: 'Ask Rivera what would help you reach twenty next month. Your worth was never riding on that bonus.',
          close: 'An honest eighteen is worth more than a borrowed twenty.' },
        twenty: { label: 'Say, “Twenty,” with an easy smile, since nobody can prove otherwise',
          impact: 'You were so close, and needing the money is nothing to be ashamed of. But you will know where that bonus came from every time you think of it. A number that bends once bends more easily the next time, and Rivera’s trust is worth more than one month’s extra.',
          next: 'You can put it right today. Go back to Rivera and say, “I gave you the wrong number. It was eighteen.” That takes more courage than two more installs.',
          close: 'When nobody is watching, your choices are most your own.' },
        makeup: { label: 'Say, “Twenty,” and plan to do two extra next week to make up for it',
          impact: 'Wanting to make it true shows you care about earning it, and that counts. But the number was not true when you said it. Even after the extra work, you would know the bonus was paid on a shortcut.',
          next: 'Reverse the order. Give Rivera the real number first, then ask, “Can I get two more done before you close out the month?”',
          close: 'Truth first, then the extra work.' }
      }
    }
  },

  nogift: {
    adult: {
      title: 'Everyone has a gift',
      place: 'Church lobby · after service',
      text: 'The sign-up sheet for serving teams is filling up. Sena has put her name down for the music team. Kofi is leading the youth class. You hold the pencil and cannot think of one thing you are good at that the church could use. Your throat tightens.',
      ask: 'The pencil is still in your hand. What do you do?',
      talk: 'What do you do that helps other people, even though it would never appear on a stage? Who sees that in you?',
      choices: {
        copy: { label: 'Sign up for the music team like Sena, though singing in public makes you miserable',
          impact: 'Putting your name down takes courage, and being willing to serve is good. But choosing a role only because Sena chose it means measuring yourself with her ruler. You may spend months dreading Sundays instead of giving something that is yours.',
          next: 'Ask yourself what you already do without being asked, even if it seems small. A church also needs people who welcome, cook, fix, visit and listen.',
          close: 'You were not made to be a copy of anyone.' },
        askleader: { label: 'Tell your group leader, “I don’t know what I have to offer. Can you help me see it?”',
          impact: 'Saying it out loud takes the loneliness out of it. People who know you often see gifts you have stopped noticing, like steadiness, hospitality or the way you listen. Not every gift fits on a platform.',
          next: 'Ask two people who know you well what they notice in you. Write down what they say, and try one small role for a month.',
          close: 'You were made on purpose, and you are loved before you do anything.' },
        skipit: { label: 'Put the pencil down, decide you have nothing to offer, and slip out',
          impact: 'Feeling small beside a list of other people’s talents is common at any age, and it hurts. But deciding you have nothing is a guess, not a fact. Slipping out lets the comparison have the last word, and the church goes without whatever you would have brought.',
          next: 'You do not need a role to belong. Stay for coffee, and tell your group leader or a friend how that sign-up sheet made you feel.',
          close: 'Not knowing your gift yet is different from not having one.' }
      }
    }
  },

  labpartner: {
    adult: {
      title: 'The partner nobody picked',
      place: 'Training lab · pair work',
      text: 'At the staff training day, the instructor says, “Find a partner.” Your friend Hana waves you over. You have looked forward all week to working with her. Then you see Wendell, who started on Monday, standing alone and studying the floor.',
      ask: 'Hana is waving. Wendell is alone. What do you do?',
      talk: 'When has kindness cost you something you wanted? How could you include someone without leaving a friend out?',
      choices: {
        lookaway: { label: 'Hurry over to Hana and pretend you didn’t see Wendell',
          impact: 'Wanting to work with your friend is not wrong. But pretending not to see takes effort, and Wendell very likely noticed who looked away. He learns that in this workplace, the new person stands alone.',
          next: 'You can still turn around. Ask the instructor, “Can we work as three?” or say to Hana, “Let’s bring Wendell in.”',
          close: 'You can’t unsee someone, but you can choose what to do next.' },
        wait: { label: 'Wait and see whether someone else pairs up with Wendell before you decide',
          impact: 'You noticed him, and that matters. Plenty of people never look up. But while everyone waits for someone else, Wendell stands there longer, and a few seconds alone in front of new colleagues can feel like minutes.',
          next: 'Noticing is usually your cue. Go first: “Wendell, would you like to work with us?”',
          close: 'If you saw it, perhaps you are the someone.' },
        invite: { label: 'Tell Hana, “One moment,” then ask Wendell, “Would you like to pair up today?”',
          impact: 'It costs you something real, the session you were looking forward to. That is what makes it kindness and not mere politeness. Wendell’s first week gets easier, and Hana sees what kind of colleague you are.',
          next: 'Tell Hana you still want to work together next time, so she knows it is not about her. Or ask the instructor whether three can work together.',
          close: 'Kindness that costs you something is the kind people remember.' }
      }
    }
  }
});
