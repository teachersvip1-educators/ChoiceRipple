/* ChoiceLabs — grade-level wording, part 5: High school (Grades 9–12) for the Faith and Spiritual Growth scenarios.
   Same situations, people and choices as js/data-faith.js; only the wording changes. */
CRData.addLevels({

  /* ───────── Fear and trusting God ───────── */
  surgery: {
    high: {
      text: 'Grandpa Samuel goes in for heart surgery first thing tomorrow. Everyone else is in bed, but your chest is tight and your thoughts keep looping through what could happen. Down the hall, a strip of light shows under Mom’s door.',
      ask: 'It’s past midnight and sleep isn’t coming. What do you do?',
      talk: 'When you’re afraid for someone you love, who do you actually let see it? What would an honest prayer about it sound like?',
      choices: {
        search: { label: 'Search your phone for everything that can go wrong during heart surgery',
          impact: 'Wanting facts is a reasonable way to fight feeling helpless. But late at night a search hands you worst cases and strangers’ stories, and none of them are about Grandpa. You end up with more to picture and less chance of sleep.',
          next: 'Set the phone face down and bring your questions to Mom. She heard what his doctors actually said.',
          close: 'Hard questions go better with a person than with a search bar.' },
        mom: { label: 'Knock on Mom’s door, tell her, “I’m scared about Grandpa,” and ask to pray together',
          impact: 'Putting the fear into words takes some of its pressure off. Mom can share what the doctors told her, and she may be lying awake too. Praying together won’t erase the worry, but it means neither of you is holding it alone.',
          next: 'In the morning, ask Mom when the family expects an update. Writing Grandpa a note for when he wakes gives your care something to do.',
          close: 'Trusting God doesn’t require pretending you aren’t afraid.' },
        alone: { label: 'Pray one quick line under your breath, then lie there insisting you’re fine',
          impact: 'A short prayer still counts, and turning to God first is a good reflex. But repeating that you’re fine is an argument with your own body, and your body usually wins. The fear stays, and you spend the night alone with it.',
          next: 'Let the prayer say what’s true, something like “God, I’m scared for him.” Then go tell Mom as well. You can do both.',
          close: 'God isn’t put off by honesty, and neither is your mom.' }
      }
    }
  },

  newschool: {
    high: {
      text: 'Your family moved over the summer, and today Dad’s car is idling at the gate of a school where nobody knows your name. Your stomach turns over. Dad asks, “Ready?” A girl named Thandiwe glances over on her way in and gives a small wave.',
      ask: 'Five minutes until the first bell. What do you do?',
      talk: 'What gets you through a first step when everything in you wants to stall? Where have you sensed God with you somewhere unfamiliar?',
      choices: {
        fine: { label: 'Tell Dad, “I’m fine,” and walk in with your eyes on the ground',
          impact: 'You got out of the car, and that took nerve. But “I’m fine” gives Dad nothing to work with, and keeping your eyes down tells everyone you’d rather be left alone. The nerves stay entirely yours to carry.',
          next: 'Give Dad one true sentence, such as “I’m more nervous than I look.” Then lift your head and find one friendly face, maybe Thandiwe’s.',
          close: 'Going in scared still counts as brave, and it goes better with backup.' },
        step: { label: 'Admit to Dad that you’re nervous, pray briefly together, then wave back at Thandiwe',
          impact: 'Saying you’re nervous gives Dad the chance to back you up, and a brief prayer is a reminder that you don’t walk in alone. Returning a wave is small, but the day now starts with one person who has already noticed you.',
          next: 'Set one modest goal for today, like learning two names. Tonight, give Dad the real report, including the parts that were hard.',
          close: 'God is already there in every new place.' },
        sick: { label: 'Tell Dad your stomach hurts so that he’ll drive you home',
          impact: 'Your stomach really is in knots, so it barely feels like a lie. But going home only postpones the first day and adds a night of dread to it. Dad also drives away believing the problem is your stomach, not the fear.',
          next: 'Give Dad the real reason: “I’m worried I won’t know a single person.” He can help you plan just the first ten minutes.',
          close: 'A first day you put off is still waiting tomorrow.' }
      }
    }
  },

  storm: {
    high: {
      text: 'Thunder rattles the windows at Grandma’s house, and a second later the power cuts out. Your little brother Eli clamps onto your arm and whispers, “I’m scared.” You’re the older one, and your own heart is hammering. Grandma is somewhere in the kitchen.',
      ask: 'The house is dark and Eli won’t let go. What now?',
      talk: 'When you’re the older one, do you feel you have to hide being afraid? How can you steady someone younger and still be honest?',
      choices: {
        grandma: { label: 'Hold Eli’s hand, go find Grandma, and ask her to pray with the two of you',
          impact: 'Grandma has been through plenty of storms. She knows where the flashlight is and which room is safest. Being together shrinks the dark, and praying gives all three of you something to do with the fear while the thunder moves on.',
          next: 'While you wait it out, say one line together: “When I’m afraid, I will trust you.” (Psalm 56:3) Then ask Grandma what her plan is if the power stays off.',
          close: 'You were never meant to sit through storms alone.' },
        tough: { label: 'Snap, “Stop being a baby, it’s only thunder,” and act unbothered',
          impact: 'Sounding tough covers your own fear for a moment, and that is why it’s tempting. But Eli learns that admitting fear gets him mocked, so next time he may not tell you. You’re still scared too, only now each of you is alone with it.',
          next: 'Try the honest version instead: “It’s getting to me a little too. Come on, we’ll find Grandma together.”',
          close: 'Admitting “me too” takes more strength than acting tough.' },
        blanket: { label: 'Pull a blanket over both of you and keep praying for the storm to end',
          impact: 'Keeping Eli close and praying are both sound instincts. But the storm could last a while, and Grandma has no idea the two of you are frightened in the dark. Riding it out on your own makes the night longer than it needs to be.',
          next: 'Keep praying, and go get Grandma as well. You can ask God for courage right now, not only for the weather to change.',
          close: 'Praying and going for help are not rival plans.' }
      }
    }
  },

  tryout: {
    high: {
      text: 'You’ve prayed about today’s soccer tryout all week, and your hands are shaking anyway. Your friend Jaylen notices and says, “You prayed, right? So why are you still nervous?” It’s a fair question, and you don’t have a neat answer. Coach calls the next group.',
      ask: 'Your group is up next. What do you do?',
      talk: 'Can trust in God and real nerves exist in one person at once? What would you tell a friend who thinks nerves mean weak faith?',
      choices: {
        deal: { label: 'Pray, “Please let me make the team,” and treat that as settling it',
          impact: 'Telling God what you want is honest, and praying can slow your breathing. But a prayer treated as a guarantee sets you up for a hard landing. If your name isn’t on the list, it can look as though God ignored you.',
          next: 'Add a second line to the prayer: “Help me play my best and handle whatever happens.” Then get out there.',
          close: 'Prayer is a relationship, not a transaction.' },
        skip: { label: 'Tell Coach you’re not feeling well and sit the tryout out',
          impact: 'Sitting out stops the shaking almost immediately, which is exactly the appeal. But you never learn what you could have done today, and the next time nerves hit, backing out will seem like the only move you have.',
          next: 'Nerves aren’t a verdict. Take three slow breaths, tell Jaylen, “Yeah, I’m nervous,” and take your turn regardless.',
          close: 'Shaky hands can still play.' },
        both: { label: 'Tell Jaylen, “I prayed, and I’m nervous. Both are true,” then take a breath and go',
          impact: 'You answered honestly without apologizing for it. Trusting God was never a switch that shuts nerves off. It means you don’t face them by yourself. One steady breath later you’re on the field, giving it an honest effort.',
          next: 'However the list turns out, tell a parent or Coach what today was like. Thank God for the nerve it took, not only for the outcome.',
          close: 'Courage is showing up with the nerves still attached.' }
      }
    }
  },

  /* ───────── Prayer and patience ───────── */
  unanswered: {
    high: {
      text: 'It has been two months since Dad lost his job, and you’ve prayed every night that he’d find another. Tonight he shuts his laptop with the same tired sigh. Money has gotten tight. Your throat aches. Mom is drying dishes nearby.',
      ask: 'Two months in, nothing looks different. What do you do?',
      talk: 'Have you prayed for something that stayed the same for a long time? Where did the disappointment go?',
      choices: {
        blame: { label: 'Conclude you must be praying wrong and push harder without telling anyone',
          impact: 'Searching for a cause is a natural response to waiting. But a slow answer is not a grade on your prayers, and Dad’s job search was never yours to solve. Blaming yourself piles a private burden onto a season that is already hard.',
          next: 'Say the thought out loud to Mom: “I pray every night and nothing changes. Am I doing something wrong?” Let her answer it.',
          close: 'God doesn’t grade honest prayers.' },
        stop: { label: 'Quietly give up praying about it and keep the disappointment to yourself',
          impact: 'Stepping back from something that keeps hurting is understandable, and being let down is not a failure of faith. But the disappointment hasn’t left. It just has no outlet now, and your parents can’t respond to something they never hear about.',
          next: 'Bring God the frustrated version too: “I’m worn out from waiting.” Then tell Mom the same sentence.',
          close: 'Prayer has room for frustration.' },
        share: { label: 'Tell Mom, “I keep praying for Dad, and honestly I’m getting frustrated”',
          impact: 'Mom now knows what you’ve been holding, and she can fill you in on how the search is really going. Being straight about the frustration, with her and with God, keeps you close to both when it would be easy to drift.',
          next: 'Ask whether there’s one practical thing you could do for Dad this week, like a note or taking a chore off his list. Keep praying honestly, tired prayers included.',
          close: 'Long waits are lighter when they’re shared.' }
      }
    }
  },

  waiting: {
    high: {
      text: 'Your dog Biscuit got out through the gate three days ago, and you’ve prayed every morning since. Tonight, with the light almost gone, your neighbor Mirae texts, “I think I saw a dog by the creek.” Your pulse jumps. Dad is out in the garage.',
      ask: 'It will be fully dark soon. What do you do?',
      talk: 'When you’re waiting on news, how do you tell patience from doing nothing? How can prayer and action work together?',
      choices: {
        dad: { label: 'Go straight to Dad, show him the text, and ask to search together',
          impact: 'Dad has the car, a proper flashlight, and a second pair of eyes for a creek bank after dark. You’re praying and acting on a real lead at once. Even if the dog turns out not to be Biscuit, you checked it the safe way.',
          next: 'On the drive, pray a short prayer out loud with Dad. If it isn’t Biscuit, ask what to try tomorrow, like posters or a call to the shelter.',
          close: 'Pray, then take the next sensible step.' },
        creek: { label: 'Grab a flashlight and head for the creek alone right now',
          impact: 'You love Biscuit, and after three days every minute of waiting feels unbearable. But a creek bank in the dark is risky on your own, and nobody would know where you went. One slip, and your family is searching for two.',
          next: 'Spend thirty seconds getting Dad first. Another person, a car and a good light improve Biscuit’s odds too.',
          close: 'Brave and careful are on the same side.' },
        window: { label: 'Stay by the window and pray harder, hoping Biscuit simply comes back',
          impact: 'Prayer is a good place to take a worried heart, and it beats running into the dark alone. But Mirae’s text is an actual lead, and a lead does nothing if nobody follows it. Dad hasn’t even heard about it.',
          next: 'Keep praying while you walk the phone out to Dad. Praying and acting were never opposites.',
          close: 'Hope sometimes has to put its shoes on.' }
      }
    }
  },

  pointless: {
    high: {
      text: 'At lunch you mention you’ve been praying for your sick cousin. Felix shrugs and says, “Praying doesn’t do anything. You’re just talking to the ceiling.” He isn’t being cruel. He honestly thinks so. Your face goes warm, and the table goes quiet.',
      ask: 'Felix is waiting to hear what you’ll say. What’s your answer?',
      talk: 'How do you talk about your faith without belittling someone who doesn’t share it? What do you do with the doubts a comment like this stirs up?',
      choices: {
        argue: { label: 'Snap, “That’s a stupid thing to say. You have no idea what you’re talking about”',
          impact: 'It hurts when someone waves off something you care about, especially with your cousin sick. But snapping turns a disagreement into a fight. Felix will defend himself instead of listening, and the whole table has to sit in the tension.',
          next: 'Try something calmer: “We see this differently. It still matters to me.” Winning isn’t the goal.',
          close: 'Conviction doesn’t need a raised voice.' },
        laugh: { label: 'Laugh, say, “Yeah, probably,” and steer the talk somewhere else',
          impact: 'Laughing it off keeps lunch relaxed, and you’re under no obligation to debate anyone. But you just agreed with something you don’t believe, and that tends to nag at you afterward. Felix also walks away with no idea this is important to you.',
          next: 'Next time, offer one honest sentence with no argument attached: “It actually helps me.” After that, change the subject freely.',
          close: 'Keeping the peace shouldn’t cost you your own voice.' },
        steady: { label: 'Say, “It matters to me. We can disagree about it and still be friends”',
          impact: 'You were truthful about your faith without requiring Felix to share it. A calm answer like that tends to earn respect, and it leaves the door open if he ever wants to ask what prayer means to you.',
          next: 'If his comment keeps turning over in your mind, take it to a parent or youth leader. Questions about prayer are welcome, not a sign that something is wrong.',
          close: 'Honesty and kindness fit in one sentence.' }
      }
    }
  },

  toobusy: {
    high: {
      text: 'Last week your youth leader, Mr. Bello, challenged the group to pray for five minutes a day. You fully intended to. Then assignments, practice and your phone filled every gap. Now Hyun-woo has just reported all seven days, and the circle has turned to you.',
      ask: 'The whole group is waiting. What do you say?',
      talk: 'What actually crowds out prayer in your week? What is one small, realistic way to begin again?',
      choices: {
        bigplan: { label: 'Say, “I forgot,” then privately vow thirty minutes every day to make up for it',
          impact: 'You told the truth, and wanting to do better is a good impulse. But a huge vow fueled by guilt rarely survives the week. When day two gets crowded, missing it feels like a second failure stacked on the first.',
          next: 'Shrink the plan. Try one minute at a fixed time each day, such as right before breakfast.',
          close: 'Prayer isn’t a debt, so there’s nothing to repay before you start again.' },
        honest: { label: 'Say, “Honestly, I kept forgetting. Could you help me figure out how to start?”',
          impact: 'Honesty lets the pressure out, and odds are you’re not the only one in the circle who forgot. Mr. Bello can help you build a plan that fits your actual week. An awkward moment becomes a place to restart.',
          next: 'Attach one short prayer to something you already do daily, like brushing your teeth or the ride to school. Next week, tell Mr. Bello how it went.',
          close: 'A small true beginning outlasts an impressive plan.' },
        fake: { label: 'Say, “Yep, every day,” so you don’t look worse than Hyun-woo',
          impact: 'The uncomfortable moment is over in seconds, which is why the lie is tempting. But now the story needs maintaining, and Mr. Bello can’t help with a struggle he’s been told doesn’t exist. Prayer also starts to feel like a performance.',
          next: 'It can still be put right after group: “I said I did it, but I didn’t. I’d like to try again.”',
          close: 'Nobody in that room needs you to be impressive, only real.' }
      }
    }
  },

  /* ───────── Forgiveness and grace ───────── */
  promise: {
    high: {
      text: 'Ibrahim gave his word he’d be at your piano recital on Saturday. You looked for him from the stage, and his seat stayed empty. Now he jogs up to you and says, “I’m really sorry. I went to the arcade and forgot.” Your chest goes tight.',
      ask: 'Ibrahim is standing there waiting. What do you say?',
      talk: 'Is it possible to forgive someone while the hurt is still fresh? What actually rebuilds trust after a broken promise?',
      choices: {
        fine: { label: 'Say, “It’s fine,” and move to another topic while you’re still angry',
          impact: 'Saying “it’s fine” avoids a scene, and wanting peace with a friend is a good desire. But Ibrahim never finds out how much the recital meant, and the hurt just goes underground. Pretending and forgiving are two separate things.',
          next: 'Honest and kind can go together. Try, “It’s not quite fine yet. It hurt that you weren’t there. I do want us to be okay.”',
          close: 'Forgiveness begins by admitting what actually hurt.' },
        truth: { label: 'Say, “It hurt that you forgot. Thank you for apologizing. I want to forgive you.”',
          impact: 'You named the hurt and kept the friendship open in the same breath. Ibrahim knows his apology landed, and he knows the promise mattered to you. The feeling of forgiveness may lag behind the decision, and that is normal.',
          next: 'Trust comes back in small pieces. Give him a smaller promise to keep this week. If the sadness lingers, talk it through with your mom. (Ephesians 4:32)',
          close: 'The decision to forgive can come first, and the feeling can follow.' },
        never: { label: 'Say, “Save it. I will never trust you again,” and walk away',
          impact: 'Your anger is fair. He chose the arcade over a promise. But “never” slams the door on a friend who came to make it right, and the hurt you carry off alone tends to weigh more as the day goes on.',
          next: 'If you’re too upset to talk yet, say exactly that: “I’m still angry. I need some time.” Return to it once you’re ready.',
          close: 'Asking for time is different from ending a friendship.' }
      }
    }
  },

  spilled: {
    high: {
      text: 'You put three days into a drawing for the art fair. Your little sister Mei reaches across for the markers and tips juice straight over it. She bursts into tears. “I didn’t mean to!” The colors are already running, and your hands shake.',
      ask: 'Three days of work is soaked. What do you do next?',
      talk: 'Why can an accident be so hard to forgive when the loss is real? What helps you cool down before you speak?',
      choices: {
        payback: { label: 'Snatch her favorite coloring book and scribble across the pages',
          impact: 'Evening the score can feel like justice for a second or two. But now two things are wrecked, Mei has been hurt deliberately, and your drawing is no drier. Anger that gets acted out usually grows.',
          next: 'Get some distance from the moment. Say, “I’m too angry to talk right now,” and find your mom so she can help you both.',
          close: 'Revenge adds a second loss without undoing the first.' },
        door: { label: 'Go to your room, close the door, and refuse to speak to her all weekend',
          impact: 'Leaving the room stops you from doing something you’d regret, and that part is wise. But a full weekend of silence tells a small child that you hate her, and it leaves you shut in with the anger and nobody to help you with it.',
          next: 'Take the break, and then come back. You might say, “I’m still really sad about the drawing. I know you didn’t do it on purpose.”',
          close: 'A cooling-off break is meant to end.' },
        minute: { label: 'Say, “I’m really upset. Give me a minute,” then come back and talk',
          impact: 'You owned the anger without pointing it at Mei. A minute gives your body time to settle. When you return, you can take in that it was an accident, and she can take in that the drawing mattered.',
          next: 'Forgiveness can include a practical fix. Ask your mom about a shelf or desk where your work stays out of reach from now on.',
          close: 'Forgiving an accident doesn’t mean leaving your work unprotected.' }
      }
    }
  },

  sorryagain: {
    high: {
      text: 'Bronwyn shoves you off the end of the bench, hard enough that your elbow hits the floor. “Sorry, just kidding,” she says with a smirk. That makes three times this month. Behind you someone murmurs, “You’re supposed to forgive her.”',
      ask: 'Your elbow is throbbing. What do you do?',
      talk: 'Where is the line between forgiving someone and allowing them to keep hurting you? Who could you tell about a pattern like this?',
      choices: {
        leader: { label: 'Say, “Stop shoving me,” then go tell your youth leader it keeps happening',
          impact: 'You drew a clear line and involved someone with the authority to hold it. Forgiving Bronwyn never required letting her keep hurting you. A leader can end the shoving, which protects you and is better for her as well.',
          next: 'Give your leader the count and the dates if you remember them. You can work toward forgiving her inwardly and still keep your distance until she’s safe to be near.',
          close: 'You can forgive someone and still tell them to stop.' },
        faraway: { label: 'Tell yourself you’ve forgiven her and quietly sit across the room from now on',
          impact: 'Distance does protect you, and the desire to forgive is a good one. But no adult knows about the shoving. Bronwyn can pick it up again later, with you or with someone smaller who won’t say anything.',
          next: 'Keep your distance and add one step. Tell your youth leader or a parent, “She’s shoved me three times this month. I need help with it.”',
          close: 'Forgiving her was never supposed to mean handling it alone.' },
        shove: { label: 'Shove her back harder so she finds out how it feels',
          impact: 'You have every reason to be angry. Getting shoved hurts, and “just kidding” makes it worse. But shoving back can injure someone, and you may be the one people remember as starting it. The pattern usually just continues.',
          next: 'Step away from her and go directly to your youth leader. Describe what happened and say it’s the third time.',
          close: 'Your anger is right about the problem, and a trusted adult can help you solve it.' }
      }
    }
  },

  replay: {
    high: {
      text: 'This afternoon you shouted, “You ruin everything!” at your little brother Tavita. At dinner you apologized, and he hugged you without hesitating. Now it’s late, and you keep hearing your own voice and seeing his face. Your stomach feels like lead.',
      ask: 'The scene keeps replaying. What do you do?',
      talk: 'Why is forgiving yourself often harder than forgiving someone else? What would you say to a friend in this spot?',
      choices: {
        perfect: { label: 'Swear to yourself that you will never lose your temper again, ever',
          impact: 'The urge to do better is a good sign. It shows how much Tavita matters to you. But a vow of perfection can’t be kept by anyone. The next slip will hit harder, because it will look like proof you failed.',
          next: 'Swap “never again” for one workable plan. When you feel the heat building, say, “I need a minute,” and walk away.',
          close: 'You’re asked to grow, not to be flawless.' },
        badkid: { label: 'Keep replaying it and conclude that you’re simply a bad person',
          impact: 'Remorse is healthy. It’s what moved you to apologize. But deciding you’re bad slides from remorse into shame, and shame does nothing for Tavita. Mostly it costs you sleep and makes tomorrow harder.',
          next: 'Say the accurate version: “I did something wrong. I made it right. I’m still loved.” If it keeps circling, go talk to your dad.',
          close: 'What you did was wrong, and you are still loved.' },
        accept: { label: 'Pray, “God, I’m sorry. Thank you for forgiving me,” and let the day end',
          impact: 'The hard part was the apology, and you’ve done it. Now you’re letting forgiveness apply to you as well. Tavita forgave you, and God forgives you. Clinging to the guilt would not make your apology any more sincere.',
          next: 'Tomorrow, do something kind for Tavita, not as payment, only because you love him. If the heaviness stays, talk with your dad.',
          close: 'Being forgiven means you may set it down.' }
      }
    }
  },

  /* ───────── Identity, purpose, and doing what is right ───────── */
  churchkid: {
    high: {
      text: 'Someone asks about your weekend, and you mention church. Declan’s laugh makes the whole table look up. “Wait, you actually believe that stuff? That’s so weird.” Your ears burn, and everyone waits to see what you’ll do.',
      ask: 'The whole table is watching. What do you say?',
      talk: 'When has being yourself in front of other people felt costly? What keeps you steady when the laugh is aimed at you?',
      choices: {
        fireback: { label: 'Snap back, “At least I’m not a jerk like you!”',
          impact: 'Getting laughed at in front of people stings, and wanting to hit back is a normal reflex. But an insult shifts the table’s sympathy away from you, and it shows nobody what your faith is like. Declan gets the reaction he was fishing for.',
          next: 'There’s nothing here you need to win. A level answer does more: “It matters to me. You’re free to disagree.”',
          close: 'Hurting someone back is not how faith gets defended.' },
        steady: { label: 'Say, “Yeah, I do. It matters to me,” and go on eating your lunch',
          impact: 'A brief, even answer shows that a laugh doesn’t get to decide who you are. You neither hid nor attacked. Teasing tends to die out when it meets no resistance, and somebody at that table may quietly respect what you did.',
          next: 'If Declan turns out to be curious later, tell him more. If the mocking continues, let a teacher know, and your youth leader would want to hear about it too.',
          close: 'Your identity isn’t up for a vote at the lunch table.' },
        shrug: { label: 'Laugh with them and say, “My parents make me go. It’s honestly boring.”',
          impact: 'Joking your way out ends the moment quickly, and wanting to belong is deeply human. But you disowned something you actually value, and that leaves an aftertaste. It also raises the price of being honest the next time.',
          next: 'It can be taken back, even quietly to one person. Try, “Actually, I like going. That’s just hard to say out loud.”',
          close: 'Being accepted is good, but being known is better.' }
      }
    }
  },

  lapcount: {
    high: {
      text: 'Today’s fitness test runs on the honor system, so everyone counts their own laps. Twenty puts your name on the gym wall. You finished eighteen, and your legs are trembling. Coach Rivera raises the clipboard. “How many?” No one else was keeping track of yours.',
      ask: 'Coach is waiting on your number. What do you say?',
      talk: 'Why does honesty matter when there’s no way to get caught? What do your choices look like when nobody is watching?',
      choices: {
        eighteen: { label: 'Say, “Eighteen. I came up two short,” even though it stings',
          impact: 'It costs you the wall for now, and that loss is real. But the eighteen belongs to you, every lap of it. Coach learns that your word holds, and you’ll never look at that wall wondering whether your name should be there.',
          next: 'Ask Coach when the next attempt is. Two more laps is something you can train for, and your worth was never posted on that wall. (Luke 16:10)',
          close: 'An honest eighteen outweighs a twenty you didn’t run.' },
        twenty: { label: 'Say, “Twenty!” with a confident grin, since nobody can prove otherwise',
          impact: 'You came so close, and wanting your name on that wall isn’t wrong. But you’ll walk past it for years knowing what really happened. Recognition you didn’t earn tends to shrink the longer you look at it.',
          next: 'This can be fixed today. Go back to Coach and say, “I miscounted. It was eighteen.” That takes more nerve than two extra laps.',
          close: 'What you do unobserved is the most honest picture of you.' },
        makeup: { label: 'Say, “Twenty,” and plan to run two extra laps after school to make it true',
          impact: 'Planning to make it true shows you care about earning things, and that counts for something. But the number was false at the moment you said it. Even with the extra laps done, you’d know your name went up on credit.',
          next: 'Reverse the order. Give Coach the real number first, then ask, “Could I run two more after school and test again?”',
          close: 'The truth can’t be paid back in laps.' }
      }
    }
  },

  nogift: {
    high: {
      text: 'The sign-up sheet for talent night is nearly full. Sena is singing, and Kofi is on drums. You hold the pencil, scan the names, and can’t think of one thing you’d want anyone to watch you do. Your throat tightens.',
      ask: 'You’re still holding the pencil. What do you do?',
      talk: 'What do you do that helps people but would never belong on a stage? Who in your life notices it?',
      choices: {
        copy: { label: 'Sign up to sing like Sena, even though singing in public makes you miserable',
          impact: 'Writing your name down takes nerve, and stretching yourself is worthwhile. But choosing an act only because Sena chose it means grading yourself on her scale. You could spend the whole evening dreading your turn.',
          next: 'Ask what you genuinely enjoy doing, however minor it seems. Talent night also depends on people who greet, set up, run sound and cheer.',
          close: 'You were made to be yourself, not someone’s echo.' },
        askleader: { label: 'Tell your youth leader, “I don’t know what I’m good at. Could you help me?”',
          impact: 'Admitting it out loud removes the loneliest part. People who know you can often name strengths you overlook, like listening well or making a newcomer feel at ease. Plenty of gifts never go near a stage.',
          next: 'Ask two people who care about you what they see in you. Write their answers down and keep them where you’ll come across them.',
          close: 'You were made deliberately and loved before you accomplished anything.' },
        skipit: { label: 'Set the pencil down, decide you have no gifts, and skip talent night',
          impact: 'Feeling small beside a list of other people’s talents is common, and it does hurt. But “I have nothing” is a conclusion drawn from one sheet of paper, not a fact. Staying home costs you an evening with friends and lets comparison have the final say.',
          next: 'Belonging there doesn’t require an act. Go and cheer, and tell your youth leader or a parent what that sign-up sheet stirred up.',
          close: 'A gift you haven’t found yet is still yours.' }
      }
    }
  },

  labpartner: {
    high: {
      text: 'Mr. Bello says, “Find a partner.” Your best friend Hana is already waving you over, and you’ve looked forward to this all week. Then you notice Wendell, who just transferred in, standing alone and studying the floor as pairs form.',
      ask: 'Hana is waving, and Wendell is on his own. What do you do?',
      talk: 'When has kindness cost you something you wanted? How do you include someone new without sidelining a friend?',
      choices: {
        lookaway: { label: 'Head straight for Hana and act as if you never saw Wendell',
          impact: 'There’s nothing wrong with wanting to work with your best friend. But acting as if you didn’t see him takes effort, and Wendell almost certainly caught who looked away. What he learns is that in this class, the new person stands alone.',
          next: 'Turning around is still possible. Ask Mr. Bello, “Could we work as three?” or say to Hana, “Let’s grab Wendell.”',
          close: 'Once you’ve seen someone, the only open question is what you do about it.' },
        wait: { label: 'Hold back to see whether someone else picks Wendell before you decide',
          impact: 'You noticed him, which is more than most of the room did. But when everyone waits for someone else to move, Wendell just stands there longer, and a few seconds alone in front of a class can feel endless.',
          next: 'Noticing is usually your cue. Try moving first: “Hey Wendell, want to join us?”',
          close: 'The person who notices is often the one meant to act.' },
        invite: { label: 'Tell Hana, “Give me a second,” then ask Wendell, “Want to partner up today?”',
          impact: 'It costs you something real, the lab day you’d been looking forward to. That cost is what separates kindness from simple politeness. Wendell’s first week gets a little easier, and Hana learns something about the friend she has.',
          next: 'Let Hana know you still want to pair up next time, so she doesn’t take it personally. Or ask Mr. Bello whether three can work together.',
          close: 'The kindness people remember usually cost someone something.' }
      }
    }
  }
});
