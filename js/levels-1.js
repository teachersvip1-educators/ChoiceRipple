/* ChoiceLabs — grade-level wording, part 1: bullying, conflict, friendship.
   For each scenario: `upper` = Grades 3–5, `early` = K–2. Middle school uses the wording in data.js. */
CRData.addLevels({
  heated: {
    upper: {
      text: 'Dev bumps your shoulder at the lockers. He laughs and says, “You’re so dramatic.” A few kids turn to watch. Your face gets hot, and you feel really mad.',
      ask: 'Kids are watching. What do you do?',
      talk: 'What does your body feel like right before you get mad? What helps you slow down?',
      choices: {
        snap: {
          label: 'Yell back so he knows you’re not scared',
          impact: 'Yelling back in front of everyone makes the moment bigger. Dev gets a crowd to show off for, and you might both say things you regret.',
          next: 'Take one slow breath. Say, “Not doing this here,” and keep walking. You can work it out later.',
          close: 'It’s okay to feel angry. You choose what you do with it.'
        },
        walk: {
          label: 'Take a breath, say “Not cool,” and keep walking',
          impact: 'A short, calm line shows Dev he can’t push you around. When you walk on, nobody is left to show off for, so it fizzles out.',
          next: 'If Dev keeps doing it, talk to him alone later. Or tell a teacher it keeps happening.',
          close: 'Staying in charge of yourself is real strength.'
        },
        stew: {
          label: 'Say nothing and stay mad all day',
          impact: 'Staying quiet keeps things from blowing up, and that’s good. But the mad feeling stays inside. It can spill out later on someone who did nothing wrong.',
          next: 'Let the feeling out safely. Tell a friend, write it down, or tell Dev alone, “That bothered me.”',
          close: 'Your feelings need a way out that doesn’t hurt you.'
        }
      }
    },
    early: {
      text: 'Dev bumps you at the lockers. He laughs at you. Kids turn and look. Your face feels hot.',
      ask: 'Kids are looking. What do you do?',
      talk: 'How does your body feel when you get mad?',
      choices: {
        snap: {
          label: 'Yell back at Dev',
          impact: 'Yelling makes it bigger. Now Dev has kids to show off for. You both may say mean things.',
          next: 'Take one slow breath. Say, “Stop.” Then walk away.',
          close: 'Mad is okay. You pick what you do.'
        },
        walk: {
          label: 'Breathe, say “Not cool,” and walk away',
          impact: 'You stay calm. You walk away, so the kids stop looking. Dev stops too.',
          next: 'If Dev does it again, tell a teacher.',
          close: 'Staying calm is strong.'
        },
        stew: {
          label: 'Say nothing and stay mad all day',
          impact: 'No one yells, and that is good. But the mad stays inside you. It can pop out later.',
          next: 'Let the mad out. Tell a friend or a grown-up how you feel.',
          close: 'Your mad feeling needs a safe way out.'
        }
      }
    }
  },

  blamed: {
    upper: {
      text: 'Your team just lost by one goal. Kenji stomps over and points at you. He shouts, “You ruined it for everyone!” Your eyes sting. The other players are listening.',
      ask: 'Kenji is still glaring. What do you say?',
      talk: 'When someone blames you and it’s not fair, what do you wish they knew?',
      choices: {
        yell: {
          label: 'Yell back, “You missed shots too!”',
          impact: 'Blaming him back feels fair right now. But now one loss has turned into a fight, and the team starts picking sides.',
          next: 'Say how you feel without blaming: “I’m upset too. Let’s talk when we both calm down.”',
          close: 'A loss lasts one game. Being a good teammate lasts all season.'
        },
        avoid: {
          label: 'Walk off without a word and stay away from him all week',
          impact: 'Walking off stops the fight, and that beats shouting. But staying away all week leaves the hurt unfixed. Practice feels tense for everyone.',
          next: 'When you feel calm, tell him one true thing: “What you said hurt. I want to fix this.”',
          close: 'Taking space helps most when you come back.'
        },
        cool: {
          label: 'Say, “I’m upset too. Can we talk after we cool down?”',
          impact: 'You showed Kenji you care about the game too, without fighting. Waiting gives you both time to calm down and really listen.',
          next: 'Later, say, “That was a rough game. What can we both work on?” If he keeps blaming you, tell the coach.',
          close: 'Cooling down first isn’t giving up. It helps you really talk.'
        }
      }
    },
    early: {
      text: 'Your team lost the game. Kenji points at you. He shouts, “You ruined it!” Your eyes sting.',
      ask: 'What do you say to Kenji?',
      talk: 'How does it feel when someone blames you?',
      choices: {
        yell: {
          label: 'Yell, “You missed shots too!”',
          impact: 'Now you are both yelling. One lost game turns into a fight. Your team feels worse.',
          next: 'Try, “I’m sad too. Let’s talk later.”',
          close: 'Games end. You are still a team.'
        },
        avoid: {
          label: 'Walk off and stay away all week',
          impact: 'Walking off stops the yelling. That is good. But you both still feel hurt all week.',
          next: 'When you feel calm, tell Kenji, “That hurt. Can we fix it?”',
          close: 'Take a break. Then come back.'
        },
        cool: {
          label: 'Say, “I’m upset too. Can we talk later?”',
          impact: 'Kenji sees you care about the game too. You both get time to calm down. Then you can talk.',
          next: 'Later, ask, “What can we both practice?” If he keeps blaming you, tell your coach.',
          close: 'Calm down first. Then talk.'
        }
      }
    }
  },

  quiet: {
    upper: {
      text: 'Yesterday you sat with a different group at lunch. Today Aaliyah won’t answer your messages. When you look over at her, she crosses her arms and looks away. You feel worried.',
      ask: 'Aaliyah still hasn’t answered. What do you do?',
      talk: 'How can you tell if a friend needs space or is upset with you?',
      choices: {
        ask: {
          label: 'Go over and say, “Did I upset you? Can we talk?”',
          impact: 'Asking gives Aaliyah a chance to tell you what’s wrong, so nobody has to guess. Even if she needs a minute, she knows you care.',
          next: 'Listen first, even if you don’t agree. Then tell your side: “I like sitting with you. I wanted to meet new kids too.”',
          close: 'A short, honest talk beats days of silence.'
        },
        ignore: {
          label: 'Ignore her back until she says sorry first',
          impact: 'Now you are both waiting, and a small hurt gets bigger. Every day it goes on, it gets harder to talk first.',
          next: 'Start with one easy line: “Hey, something feels off. Can we talk?”',
          close: 'Somebody has to go first. It can be you.'
        },
        others: {
          label: 'Ask your other friends what her problem is',
          impact: 'It makes sense to want to know what’s wrong. But asking around can turn into gossip fast. Aaliyah may hear a mixed-up story of what you said.',
          next: 'Ask her yourself: “I’d rather hear it from you. Did I do something?”',
          close: 'Go to the person, not around them.'
        }
      }
    },
    early: {
      text: 'Yesterday you ate lunch with other kids. Today you send Aaliyah a message. She does not answer. She folds her arms and looks away.',
      ask: 'Aaliyah looks away. What do you do?',
      talk: 'How can you tell when a friend is upset?',
      choices: {
        ask: {
          label: 'Go ask, “Are you mad at me?”',
          impact: 'Now Aaliyah can tell you what is wrong. No one has to guess. She knows you care.',
          next: 'Listen first. Then say, “I like sitting with you too.”',
          close: 'A little talk can fix a lot.'
        },
        ignore: {
          label: 'Don’t talk to her until she says sorry',
          impact: 'Now no one is talking. The small hurt grows. Each day it gets harder to start.',
          next: 'Go first. Say, “Hey, can we talk?”',
          close: 'You can be the one to go first.'
        },
        others: {
          label: 'Ask other friends why she is mad',
          impact: 'You want to know what is wrong. That makes sense. But the story can get mixed up. Aaliyah may feel worse.',
          next: 'Ask Aaliyah, not other kids: “Did I do something?”',
          close: 'Talk to her, not about her.'
        }
      }
    }
  },

  apology: {
    upper: {
      text: 'Tomás was only trying to help with your project. You snapped, “I don’t need your help!” Now he is staring at his book. He hasn’t said a word, and you feel bad.',
      ask: 'It’s very quiet now. What do you do?',
      talk: 'What makes a sorry feel real? What makes it feel fake?',
      choices: {
        normal: {
          label: 'Act normal and hope he forgets about it',
          impact: 'Acting normal might make things feel okay on the outside. But Tomás may wonder if you even know you hurt him. That little hurt can stay.',
          next: 'It’s not too late. Try, “About before, I shouldn’t have snapped at you.”',
          close: 'Pretending it didn’t happen is not the same as fixing it.'
        },
        sorry: {
          label: 'Say, “I’m sorry I snapped. You were trying to help.”',
          impact: 'A real sorry says what you did and makes no excuses. Tomás hears that his help mattered, so it’s easier for him to forgive.',
          next: 'Add what you’ll do next time: “I was stressed. Next time I’ll say I need a minute.”',
          close: 'Saying sorry takes ten seconds and can save a friendship.'
        },
        but: {
          label: 'Say, “Sorry you got upset, but you were being annoying.”',
          impact: 'This sounds like a sorry, but it puts the blame on Tomás. He will likely feel worse, because now he’s been hurt twice.',
          next: 'Leave out the “but.” Try, “I’m sorry I snapped. That wasn’t fair to you.”',
          close: 'A real sorry has no “but” in it.'
        }
      }
    },
    early: {
      text: 'Tomás tried to help you. You got grumpy and said, “I don’t need your help!” Now Tomás looks down. He is very quiet.',
      ask: 'Tomás is quiet. What do you do?',
      talk: 'What makes a sorry feel real?',
      choices: {
        normal: {
          label: 'Act like nothing happened',
          impact: 'Things may look okay. But Tomás still feels hurt. He does not know you are sorry.',
          next: 'It’s not too late. Say, “I’m sorry I was grumpy.”',
          close: 'Hiding a hurt does not fix it.'
        },
        sorry: {
          label: 'Say, “I’m sorry. You were trying to help.”',
          impact: 'You say what you did wrong. Tomás knows his help was kind. Now he can feel better.',
          next: 'Next time say, “I need a minute, please.”',
          close: 'A real sorry helps friends stay friends.'
        },
        but: {
          label: 'Say, “Sorry, but you were bugging me.”',
          impact: 'This sounds like sorry. But it blames Tomás. Now he feels hurt two times.',
          next: 'Leave out the “but.” Just say, “I’m sorry I was grumpy.”',
          close: 'A real sorry has no “but.”'
        }
      }
    }
  },

  vape: {
    upper: {
      text: 'An older kid named Brooks holds out a vape. “It’s only one time,” he says. “Everybody does it.” Your stomach feels tight. You know vapes are not safe, and you don’t want it.',
      ask: 'Brooks is waiting. What do you do?',
      talk: 'What could you say if someone offered you something that isn’t safe?',
      choices: {
        take: {
          label: 'Take one puff so he stops asking',
          impact: 'Giving in doesn’t stop the asking. Now Brooks knows pushing works, so next time he may ask for more. Vapes also have things in them your body doesn’t need.',
          next: 'Say a calm “No thanks, I’m good” and keep walking. You don’t have to give him a reason.',
          close: 'You never have to trade your health to be liked.'
        },
        no: {
          label: 'Say, “No thanks, I’m good,” and go back to your friends',
          impact: 'A short no is hard to argue with. Walking to your friends ends the talk and puts you where you feel like yourself.',
          next: 'If he keeps pushing you or younger kids, tell an adult you trust. That’s looking out for people, not tattling.',
          close: '“No” is a full answer.'
        },
        later: {
          label: 'Laugh and say, “Maybe later”',
          impact: '“Maybe later” gets you away without a fuss, and that’s something. But it tells Brooks you might say yes someday, so he will likely ask again.',
          next: 'Next time, make it clear: “Nah, that’s not my thing.” Then talk about something else or leave.',
          close: 'A clear no now saves you from ten more asks.'
        }
      }
    },
    early: {
      text: 'A big kid named Brooks holds out a vape. A vape is not safe for kids. “Just one time,” he says. You do not want it.',
      ask: 'Brooks waits. What do you do?',
      talk: 'What can you say when something is not safe?',
      choices: {
        take: {
          label: 'Try it so he stops asking',
          impact: 'A vape is not good for your body. Now Brooks knows asking works. He may ask again.',
          next: 'Say, “No thanks.” Then walk away. You do not have to say why.',
          close: 'Keeping your body safe comes first.'
        },
        no: {
          label: 'Say, “No thanks,” and go to your friends',
          impact: 'A short “No” works well. You walk to your friends. Now you feel safe.',
          next: 'If he asks again, tell a grown-up you trust. That is not tattling.',
          close: 'You can just say “No.”'
        },
        later: {
          label: 'Laugh and say, “Maybe later”',
          impact: 'You get away, and that is good. But Brooks thinks you may say yes. He will ask again.',
          next: 'Next time say, “No. I don’t want that.” Then walk away.',
          close: 'A clear “No” stops the asking.'
        }
      }
    }
  },

  dare: {
    upper: {
      text: 'Milo and Jaylen wave you over to the open school gate. “We’re sneaking out to the corner store. Don’t be boring!” Leaving school is against the rules. No adult would know where you are.',
      ask: 'They’re waving you over. What do you do?',
      talk: 'Is it harder to say no to a friend or a kid you want to impress? Why?',
      choices: {
        excuse: {
          label: 'Make up an excuse: “I have to see a teacher.”',
          impact: 'The excuse keeps you safe today, and that matters. But it hides your real answer. They will likely ask again tomorrow, and you’ll need a new excuse.',
          next: 'Next time, try the honest answer: “That’s not for me.” You only have to say it once.',
          close: 'Your real answer is good enough.'
        },
        go: {
          label: 'Go along so you’re not the boring one',
          impact: 'You stay with the group for now. But you’d be out where no adult knows where you are. If anything goes wrong, a small dare turns into a big problem.',
          next: 'You can stay friends and skip the dare: “I’m out, but save me a seat at lunch.”',
          close: 'Real friends still like you when you say no.'
        },
        offer: {
          label: 'Say, “I’m not into that. Want to shoot hoops instead?”',
          impact: 'You said no without starting a fight, and you gave them something else to do. That makes it easier for someone else to say no too.',
          next: 'If they go anyway, you don’t have to chase them or cover for them. Just do your own thing.',
          close: 'You can say no and still be fun.'
        }
      }
    },
    early: {
      text: 'Milo and Jaylen wave at the open gate. “Come to the store! Don’t be boring!” Kids must stay at school. No grown-up would know where you went.',
      ask: 'They wave. What do you do?',
      talk: 'Is it hard to say no to a friend?',
      choices: {
        excuse: {
          label: 'Pretend you have to see a teacher',
          impact: 'You stay safe today. That is good. But it was not your real answer. They may ask again.',
          next: 'Next time, tell the truth: “No, I don’t want to.”',
          close: 'Your real “No” is good enough.'
        },
        go: {
          label: 'Go with them so you’re not boring',
          impact: 'Now you are away from school. No grown-up knows where you are. A small dare can become a big problem.',
          next: 'You can say, “I’m staying here. Save me a seat!”',
          close: 'A real friend is okay with “No.”'
        },
        offer: {
          label: 'Say, “No. Want to play basketball?”',
          impact: 'You say no in a kind way. You give them a fun thing to do. Others can say no too.',
          next: 'If they go, you stay. Go play your own game.',
          close: 'You can say no and still be fun.'
        }
      }
    }
  },

  joke: {
    upper: {
      text: 'At lunch, Carter starts copying the way Ben talks. The whole table laughs. “Nobody wants you here,” Carter adds. Ben stares at his tray and stops eating. He looks close to tears.',
      ask: 'Will you laugh too? What do you do?',
      talk: 'Why is it hard to be the one kid who doesn’t laugh?',
      choices: {
        join: {
          label: 'Join in on the joke',
          impact: 'Joining in tells the table that making fun of Ben is okay. It tells Ben he is all alone, and the joke may come back tomorrow.',
          next: 'Don’t add to it. Say, “That’s enough,” then check on Ben after. If it keeps happening, tell an adult you trust.',
          close: 'You can’t take a laugh back. You can choose better next time.'
        },
        speak: {
          label: 'Say, “Not funny, Carter,” and ask Ben to sit with you',
          impact: 'Carter loses the crowd he was showing off for. Ben gets a way out, and a friend to sit with. Other kids who felt bad may speak up too.',
          next: 'Check on Ben later, and tell an adult what is happening. Making fun of someone again and again is bullying.',
          close: 'One voice can change a whole table.'
        },
        silent: {
          label: 'Stay quiet and keep eating',
          impact: 'You didn’t laugh, and that matters. But to Ben, a quiet table can feel like everyone agrees with Carter. Carter may think it’s okay to keep going.',
          next: 'Add one small thing. Sit by Ben, change the subject, or tell him later, “That wasn’t okay.”',
          close: 'Small kind acts count. Staying silent usually doesn’t.'
        }
      }
    },
    early: {
      text: 'At lunch, Carter copies how Ben talks. The kids laugh. Carter says, “No one wants you here.” Ben looks down. He stops eating.',
      ask: 'Kids laugh. What do you do?',
      talk: 'Why is it hard to not laugh along?',
      choices: {
        join: {
          label: 'Laugh at the joke too',
          impact: 'Your laugh tells Ben he is alone. It tells Carter the joke is okay. Ben feels worse.',
          next: 'Don’t laugh. Say, “That’s not nice.” Later, ask Ben if he is okay.',
          close: 'Next time, you can choose not to laugh.'
        },
        speak: {
          label: 'Say, “Not funny.” Ask Ben to join you',
          impact: 'Carter has no one to show off for. Ben has a friend now. Other kids may be kind too.',
          next: 'Tell a grown-up what Carter did. Ask Ben if he is okay.',
          close: 'One kind kid can change lunch.'
        },
        silent: {
          label: 'Stay quiet and keep eating',
          impact: 'You did not laugh. That is good. But Ben may think you agree. He still feels alone.',
          next: 'Do one small thing. Sit by Ben. Or say, “That was not okay.”',
          close: 'A small kind thing helps a lot.'
        }
      }
    }
  },

  leftout: {
    upper: {
      text: 'Your group decided that nobody will talk to Imani this week. Now she walks up to you with a small wave and says, “Hey.” Behind her, two of your friends watch and whisper.',
      ask: 'Imani is waiting. What do you do?',
      talk: 'Have you ever gone along with a group rule you didn’t like? Why was it hard to stop?',
      choices: {
        whisper: {
          label: 'Whisper, “I can’t talk right now,” and hurry off',
          impact: 'You let her know it isn’t about her, and that’s something. But she is still left standing alone. To her, the group’s rule seems to matter more than she does.',
          next: 'Find her later, away from the group. Say, “I’m sorry. That wasn’t right. I’m done ignoring you.”',
          close: 'Halfway kind is a start. Keep going.'
        },
        hi: {
          label: 'Say hi back and talk to her like normal',
          impact: 'One normal chat breaks the no-talking rule. Imani knows she isn’t invisible, and your friends see that not everyone is going along.',
          next: 'If friends push back, say, “I’m not ignoring her.” If it keeps going, tell an adult. Leaving someone out on purpose is bullying.',
          close: 'Being kind when it’s hard is what counts.'
        },
        pretend: {
          label: 'Pretend you didn’t hear her and look at your phone',
          impact: 'Being ignored hurts more than most mean words. Imani feels like even you won’t see her. Your friends learn that leaving her out is working.',
          next: 'It costs very little to say “Hey” back. You don’t need the group’s okay to be kind.',
          close: 'Ignoring someone is still doing something to them.'
        }
      }
    },
    early: {
      text: 'Your friends say, “Don’t talk to Imani.” Imani waves at you and says, “Hey.” Two friends watch and whisper.',
      ask: 'Imani waits. What do you do?',
      talk: 'How does it feel to be left out?',
      choices: {
        whisper: {
          label: 'Whisper, “I can’t talk,” and hurry away',
          impact: 'You were a little kind. But Imani is still alone. She feels left out.',
          next: 'Find Imani later. Say, “I’m sorry. I will talk to you.”',
          close: 'A little kind is a start. Keep going.'
        },
        hi: {
          label: 'Say hi and talk to her',
          impact: 'Imani knows you see her. She is not alone now. Your friends see you being kind.',
          next: 'If friends say stop, say, “I’m being kind.” If it keeps on, tell a grown-up.',
          close: 'Be kind, even when it is hard.'
        },
        pretend: {
          label: 'Pretend not to hear. Look at your phone',
          impact: 'Imani feels like no one sees her. That hurts a lot. Your friends keep leaving her out.',
          next: 'Just say, “Hey” back. You can be kind all on your own.',
          close: 'Leaving a kid out still hurts them.'
        }
      }
    }
  },

  takeover: {
    upper: {
      text: 'Your group has a project to show the class on Friday. Zoe scoops up all the papers. “I’ll just do it all. You two are too slow,” she says. Your other teammate looks at the floor.',
      ask: 'Zoe walks off with the work. What do you do?',
      talk: 'What does a good group leader do that a bossy one doesn’t?',
      choices: {
        let: {
          label: 'Let her. Less work for you',
          impact: 'It’s less work today. But your name goes on a project you didn’t help make. On Friday you won’t know what to say, and Zoe may feel stressed and upset.',
          next: 'Offer to share it: “Let’s each take a part. Which one do you want most?”',
          close: 'Easy now can mean hard on Friday.'
        },
        argue: {
          label: 'Tell her she’s not the boss and argue about who’s in charge',
          impact: 'Now the fight is about who’s boss, not the project. You lose time, Zoe holds on tighter, and your other teammate gets even quieter.',
          next: 'Talk about the work, not about Zoe: “I want to do my share. Can we split this three ways?”',
          close: 'Fight for the project, not to be the boss.'
        },
        split: {
          label: 'Say, “We each need a part. Which part do you want most?”',
          impact: 'You spoke up without being mean. Giving Zoe first pick shows you know she cares. It also brings your quiet teammate back in.',
          next: 'Write down who does what and when you’ll check in. Clear jobs stop the next argument.',
          close: 'Good leaders make room for others. You just led.'
        }
      }
    },
    early: {
      text: 'Your group has a project. Zoe grabs all the papers. “I’ll do it all,” she says. “You two are too slow.” The other kid looks down.',
      ask: 'Zoe walks off. What do you do?',
      talk: 'What does a kind leader do?',
      choices: {
        let: {
          label: 'Let Zoe do all the work',
          impact: 'You get less work today. But it is not your project now. Zoe may get tired and grumpy.',
          next: 'Say, “Let’s each do a part. Which part do you want?”',
          close: 'Easy today can be hard later.'
        },
        argue: {
          label: 'Say, “You’re not the boss!” and argue',
          impact: 'Now you fight about who is boss. No one works on the project. Zoe holds the papers tighter.',
          next: 'Talk about the work. Say, “I want to do my part.”',
          close: 'Work on the project, not the fight.'
        },
        split: {
          label: 'Say, “Let’s share. Which part do you want?”',
          impact: 'You speak up and stay kind. Zoe gets to pick first. The quiet kid gets a part too.',
          next: 'Write down who does each part.',
          close: 'Good leaders share. You just did.'
        }
      }
    }
  },

  missingpart: {
    upper: {
      text: 'Your group presents tomorrow, and Andre’s slides are still blank. He holds his head and stares at his laptop. Lena crosses her arms and says, “Seriously? You had all week.”',
      ask: 'Andre is stuck. Lena is mad. What do you do?',
      talk: 'When a teammate lets you down, what do you want to know before you get mad?',
      choices: {
        pileon: {
          label: 'Agree with Lena: “Yeah, you’re going to make us fail.”',
          impact: 'It might feel honest, but making someone feel bad doesn’t help them work faster. Andre was already stuck. Now he feels embarrassed too, and it’s harder to think.',
          next: 'Trade the blame for a plan: “What’s getting in the way? What can we help with?”',
          close: 'Blame makes a stuck teammate freeze even more.'
        },
        ask: {
          label: 'Ask, “What’s getting in the way? What can you finish tonight?”',
          impact: 'You treated it as a problem to fix, not a person to blame. Andre gets a way forward, and you find out why he is stuck.',
          next: 'Split what’s left into small jobs, and check in once tonight. If the work wasn’t shared fairly, tell the teacher.',
          close: 'The best teammates ask before they judge.'
        },
        doit: {
          label: 'Quietly do his slides yourself tonight',
          impact: 'The project gets done, and that’s kind of you. But Andre never learns what went wrong. You end up tired, and he may count on you next time.',
          next: 'If you help, do it with him, not for him: “I’ll do two slides if you do two. Deal?”',
          close: 'Doing it all for him isn’t teamwork.'
        }
      }
    },
    early: {
      text: 'Your group shows its project tomorrow. Andre’s part is not done. He holds his head. Lena folds her arms. “You had all week!” she says.',
      ask: 'Andre is stuck. What do you do?',
      talk: 'What can you ask a friend who is stuck?',
      choices: {
        pileon: {
          label: 'Say, “Yeah, Andre! You’ll make us fail!”',
          impact: 'Andre already feels bad. Now he feels worse. It is hard to work when you feel bad.',
          next: 'Help him plan. Ask, “What part is hard? How can we help?”',
          close: 'Blame does not get work done.'
        },
        ask: {
          label: 'Ask, “What is hard? What can you finish?”',
          impact: 'You try to fix it. You do not blame Andre. Now he knows what to do next.',
          next: 'Make small jobs. Check on Andre one time tonight.',
          close: 'Good teammates ask first.'
        },
        doit: {
          label: 'Do Andre’s part by yourself tonight',
          impact: 'The project gets done. That is kind. But you get tired, and Andre does not learn.',
          next: 'Help with him, not for him: “You do two. I do two.”',
          close: 'A team does the work together.'
        }
      }
    }
  },

  name: {
    upper: {
      text: 'It’s the first week of school. A classmate squints at Oluwaseun’s name tag and laughs. “That’s way too hard. I’ll just call you Sam.” Oluwaseun stops smiling and looks down.',
      ask: 'The classmate grins at you. What do you do?',
      talk: 'What does your name mean to you? How does it feel when someone says it wrong on purpose?',
      choices: {
        later: {
          label: 'Say nothing now, but tell Oluwaseun later that it wasn’t okay',
          impact: 'Checking in later helps, because he knows someone noticed. But right then he stood there alone. The classmate never heard that anyone disagreed.',
          next: 'Next time, try a quick “Actually, it’s Oluwaseun” right away. Even that does a lot.',
          close: 'Help means the most when it comes right away.'
        },
        say: {
          label: 'Say, “It’s Oluwaseun. Can you say it again so we learn it?”',
          impact: 'You showed that his name is worth learning. You made it normal to ask, not rename. Oluwaseun sees that someone respects who he is.',
          next: 'Use his name when you talk to him today. Hearing it said right means more than a big speech.',
          close: 'Saying a name right is a small way to show respect.'
        },
        laugh: {
          label: 'Laugh along and move on',
          impact: 'Laughing tells Oluwaseun that his real name is a joke here. A name comes from family. Swapping it says, “You’re too much trouble to learn.”',
          next: 'The fix is small. Say his name out loud, and ask him to help you get it right.',
          close: 'Learning a name takes a minute. Being renamed can sting for years.'
        }
      }
    },
    early: {
      text: 'A kid looks at Oluwaseun’s name tag and laughs. “Too hard! I’ll call you Sam.” Oluwaseun stops smiling. He looks down.',
      ask: 'The kid grins at you. What now?',
      talk: 'How do you feel when someone says your name wrong?',
      choices: {
        later: {
          label: 'Wait, then tell Oluwaseun it wasn’t okay',
          impact: 'Telling him later helps. He knows you care. But he felt alone when it happened.',
          next: 'Next time, say it right then: “His name is Oluwaseun.”',
          close: 'Help is best right away.'
        },
        say: {
          label: 'Say, “It’s Oluwaseun. Can you say it again?”',
          impact: 'You show his name matters. You want to say it right. Oluwaseun knows you care.',
          next: 'Say his name when you talk to him today.',
          close: 'Saying a name right is kind.'
        },
        laugh: {
          label: 'Laugh too and move on',
          impact: 'Laughing says his name is a joke. His family gave him that name. He feels hurt.',
          next: 'Say his real name out loud. Ask him to help you.',
          close: 'A name takes a minute to learn.'
        }
      }
    }
  },

  food: {
    upper: {
      text: 'Linh opens her lunch from home. The kid across from her pinches his nose. “Ew, what is that? It smells weird.” Linh’s face turns red, and she starts to close the lid.',
      ask: 'Linh is putting her lunch away. What do you do?',
      talk: 'What food or tradition from our family would you want friends to ask about?',
      choices: {
        scoot: {
          label: 'Scoot away a little so nobody teases you too',
          impact: 'Moving away keeps you safe for a moment. But to Linh, it looks like you agree. Now she has the mean words and an empty seat beside her.',
          next: 'Stay where you are. Just sitting next to her says something. Even better, ask about her lunch.',
          close: 'Where you sit can say more than words.'
        },
        ask: {
          label: 'Say, “It looks good to me. What is it, Linh?”',
          impact: 'Your question turns “weird” into “interesting.” Linh gets to tell about her food with pride, not hide it. The mean words lose their power.',
          next: 'If the teasing keeps coming, say, “Don’t make fun of people’s food.” Tell an adult if it keeps happening.',
          close: 'Being curious is one of the kindest things you can do.'
        },
        stay: {
          label: 'Say nothing, but stay sitting right next to her',
          impact: 'Staying close matters, because Linh isn’t alone at the table. But nobody answered the mean words, and she may still put her lunch away.',
          next: 'Add a few words: “Don’t listen to him. That looks good.”',
          close: 'Staying is good. Staying and speaking up is better.'
        }
      }
    },
    early: {
      text: 'Linh opens her lunch from home. A boy holds his nose. “Ew! It smells weird,” he says. Linh’s face turns red. She starts to shut the lid.',
      ask: 'Linh looks sad. What do you do?',
      talk: 'What food from home do you love?',
      choices: {
        scoot: {
          label: 'Scoot away so no one teases you',
          impact: 'You feel safe for now. But Linh thinks you agree with the boy. Now she sits alone.',
          next: 'Stay by Linh. Ask her, “What is your lunch?”',
          close: 'Sitting close says, “I’m your friend.”'
        },
        ask: {
          label: 'Say, “It looks good! What is it, Linh?”',
          impact: 'Now her lunch is not weird. It is something fun to tell about. Linh feels proud.',
          next: 'If the boy teases again, say, “Stop.” Then tell a grown-up.',
          close: 'Kind questions make friends feel good.'
        },
        stay: {
          label: 'Say nothing, but stay next to her',
          impact: 'You stay close, so Linh is not alone. That is good. But the mean words still hurt.',
          next: 'Add kind words: “Your lunch looks good.”',
          close: 'Staying is good. Kind words help more.'
        }
      }
    }
  }
});
