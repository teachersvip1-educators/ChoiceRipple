/* ChoiceLabs — grade-level wording, part 2: digital choices, honesty, emotions.
   For each scenario: `upper` = Grades 3–5, `early` = K–2. Middle school uses the wording in data.js. */
CRData.addLevels({

  /* ───────── Digital choices ───────── */
  picture: {
    upper: {
      text: 'Someone posts an embarrassing photo of Kiara in the class group chat. She did not want anyone to see it. Kids add laughing faces. Two people ask you to send it on.',
      ask: 'Everyone is waiting. What do you do?',
      talk: 'If kids were passing around a photo of you, what would you want friends to do?',
      choices: {
        forward: { label: 'Send it on. Everyone has seen it anyway',
          impact: 'Each time it is sent, more people see the photo. Kiara feels embarrassed all over again, and now you helped spread it.',
          next: 'Let it stop with you. Don’t send it, and tell a trusted adult so it can be taken down.',
          close: 'You can be the place where it stops.' },
        emoji: { label: 'Add a laughing face, but don’t send it on',
          impact: 'Not sending it on helps. But a laughing face says the photo is funny, and Kiara can see who laughed.',
          next: 'Skip the laughing face. Message Kiara instead: “That wasn’t okay. Are you all right?”',
          close: 'Even a tiny tap sends a message.' },
        support: { label: 'Don’t share it. Message Kiara: “I won’t pass it on. You okay?”',
          impact: 'The photo stops with you. Kiara finds out that one person is on her side tonight.',
          next: 'Ask Kiara, “Do you want help telling a teacher or your parent?” An adult can get it taken down.',
          close: 'Not sharing is a quiet kind of brave.' }
      }
    },
    early: {
      text: 'Kids are sharing a picture of Kiara on their phones. Kiara does not want them to. They laugh. They ask you to share it too.',
      ask: 'What do you do?',
      talk: 'How would you feel if kids laughed at your picture?',
      choices: {
        forward: { label: 'Send the picture to more kids',
          impact: 'More kids see the picture now. Kiara feels bad again and again. You can’t take it back.',
          next: 'Don’t send it. Tell a grown-up you trust.',
          close: 'You can make it stop with you.' },
        emoji: { label: 'Send a laughing face, but not the picture',
          impact: 'It is good you did not share it. But Kiara can see you laughed. That hurts.',
          next: 'Don’t send the face. Ask Kiara, “Are you okay?”',
          close: 'A laughing face can hurt too.' },
        support: { label: 'Don’t share it. Ask Kiara, “Are you okay?”',
          impact: 'The picture stops with you. Kiara knows she has a friend.',
          next: 'Say, “Let’s tell a teacher.” A grown-up can help.',
          close: 'Not sharing is brave and kind.' }
      }
    }
  },

  password: {
    upper: {
      text: 'You are hanging out in your room. Your best friend Harper holds her hands together and begs. “Best friends share everything,” she says. “Just tell me your password. Don’t you trust me?”',
      ask: 'Harper is waiting. What do you say?',
      talk: 'How is keeping something private different from keeping a secret?',
      choices: {
        keep: { label: 'Say, “I trust you, but my password stays with me.”',
          impact: 'You showed that trusting a friend and sharing a password are two different things. Now Harper knows your no is not about her.',
          next: 'If she keeps asking, stay kind and change the subject. If you ever shared a password, change it and tell a parent.',
          close: 'A good friend can hear “no” and stay your friend.' },
        share: { label: 'Tell her. She’s your best friend',
          impact: 'Harper may not mean any harm. But once you share a password, you can’t control where it goes or who uses it.',
          next: 'You can keep both your friend and your password. Say, “I trust you. I just don’t share my password with anyone.”',
          close: 'You don’t prove trust with a password.' },
        fake: { label: 'Give her a made-up password',
          impact: 'A fake password keeps your real one safe, so the idea makes sense. But when it doesn’t work, Harper will know you tricked her.',
          next: 'Telling the truth is easier in the end. Try, “I don’t share passwords, even with my best friends.”',
          close: 'You don’t need a trick to say no.' }
      }
    },
    early: {
      text: 'Harper is your best friend. She wants to know your secret password. “Please tell me!” she says. “Best friends share.”',
      ask: 'What do you say?',
      talk: 'Who is it okay to tell your password to?',
      choices: {
        keep: { label: 'Say, “I like you. My password stays mine.”',
          impact: 'Your password stays safe. Harper hears you still like her.',
          next: 'If she asks again, kindly say no. Then pick a game to play.',
          close: 'A good friend can hear “no.”' },
        share: { label: 'Tell her your password',
          impact: 'Harper is your friend. But now the password is not secret. Other kids could find out.',
          next: 'Say, “I like you. I just don’t share passwords.”',
          close: 'Passwords are not for sharing.' },
        fake: { label: 'Tell her a made-up password',
          impact: 'Your real password stays safe. But the made-up one won’t work. Harper will feel tricked.',
          next: 'Tell the truth. Say, “I don’t share passwords.”',
          close: 'You can say no without a trick.' }
      }
    }
  },

  pileon: {
    upper: {
      text: 'Ines posted a video of herself singing. Now kids are writing mean comments under it. “My ears hurt,” one says. Your friend Tyrell messages you: “Add something funny!” You hold your phone and think.',
      ask: 'Tyrell is waiting. What do you do?',
      talk: 'Why is it easier to be mean online than face to face?',
      choices: {
        addjoke: { label: 'Add a joke about her singing so Tyrell laughs',
          impact: 'One more joke can feel small. But Ines reads every comment, and yours comes from someone she knows.',
          next: 'Before you post, ask yourself, “Would I say this to her face?” If not, send Ines one kind line instead.',
          close: 'Mean comments pile up one at a time.' },
        closeapp: { label: 'Close the app and stay out of it',
          impact: 'You add nothing mean, and that matters. But Ines still sees all the mean comments and no one on her side.',
          next: 'You don’t have to answer everyone. Send Ines one private message, like “I liked your video.”',
          close: 'Staying out is good. Being there for someone is better.' },
        kindline: { label: 'Post “It took guts to share this” and message Ines',
          impact: 'A kind comment shows Ines she is not alone. It can also make others stop and think before adding another joke.',
          next: 'If the comments get meaner, take a screenshot and show a parent or teacher. Ines can report them too.',
          close: 'One kind comment can be louder than ten mean ones.' }
      }
    },
    early: {
      text: 'Ines shared a video of her singing. Kids are writing mean things about it. Your friend Tyrell says, “You write one too!”',
      ask: 'Tyrell is waiting. What do you do?',
      talk: 'How would you feel if kids wrote mean things about you?',
      choices: {
        addjoke: { label: 'Write a joke about her singing',
          impact: 'It feels like one small joke. But Ines reads it. It hurts her.',
          next: 'Don’t write the joke. Write one kind thing to Ines.',
          close: 'Small mean words still hurt.' },
        closeapp: { label: 'Turn off the phone and say nothing',
          impact: 'You did not add mean words. That is good. But Ines still has no one being kind.',
          next: 'Tell Ines, “I liked your video.”',
          close: 'Staying out is good. Being kind is better.' },
        kindline: { label: 'Write, “You were brave to sing!”',
          impact: 'Ines sees she has a friend. Other kids may stop being mean.',
          next: 'If kids keep being mean, show a grown-up.',
          close: 'One kind word can help a lot.' }
      }
    }
  },

  gamechat: {
    upper: {
      text: 'For weeks you have played an online game with a player called PixelWolf. Today the messages change. “What school do you go to? Send a pic. Don’t tell your parents.” Your stomach feels funny.',
      ask: 'PixelWolf is typing again. What do you do?',
      talk: 'Who would you show a message like this? Why?',
      choices: {
        sayno: { label: 'Type “I don’t share that stuff” and keep playing',
          impact: 'Saying no keeps your information safe, and that is smart. But someone who says “don’t tell your parents” often keeps asking.',
          next: 'Go one step more. Stop answering, block the player, and show the messages to a parent.',
          close: 'A good no is stronger with an adult’s help.' },
        answer: { label: 'Answer the questions. You’ve played together for weeks',
          impact: 'Playing together can feel like knowing someone, but you only know a username. “Don’t tell your parents” is a warning sign, not a friend sign.',
          next: 'It is not too late, even if you shared something. Stop answering and tell a parent or trusted adult today.',
          close: 'Real friends never ask you to keep them secret.' },
        showadult: { label: 'Stop replying, block and report the player, and show a parent',
          impact: 'Blocking ends the chat, and reporting helps keep other kids safe. With an adult, you don’t have to figure this out alone.',
          next: 'Save the messages so your parent can see them. Then check your game’s privacy settings together.',
          close: 'Showing an adult isn’t tattling. It keeps you safe.' }
      }
    },
    early: {
      text: 'You play an online game with PixelWolf. PixelWolf asks, “Where is your school? Send a picture. Don’t tell your mom.” Your tummy feels funny.',
      ask: 'PixelWolf is waiting. What do you do?',
      talk: 'Who are the grown-ups you can tell?',
      choices: {
        sayno: { label: 'Type “No,” and keep playing with PixelWolf',
          impact: 'Saying no is smart. But PixelWolf can still ask you again.',
          next: 'Stop writing back. Show a grown-up what PixelWolf wrote.',
          close: 'A grown-up makes your “no” stronger.' },
        answer: { label: 'Tell PixelWolf your school and send a picture',
          impact: 'You don’t really know PixelWolf. A friend never says, “Don’t tell your mom.”',
          next: 'It’s okay. Stop and tell a grown-up today.',
          close: 'A real friend is never a secret.' },
        showadult: { label: 'Stop writing back and show a grown-up',
          impact: 'Now a grown-up can help. They can make PixelWolf stop. You don’t have to fix this alone.',
          next: 'Keep the messages. Let the grown-up read them.',
          close: 'Telling a grown-up keeps you safe.' }
      }
    }
  },

  /* ───────── Honesty ───────── */
  answers: {
    upper: {
      text: 'You are at your desk and just finished your math homework. It is due tomorrow. Your friend DeShawn texts, “Send me your answers? Nobody will know.” He sounds really worried.',
      ask: 'He is waiting. What do you send?',
      talk: 'When does helping a friend turn into doing the work for them?',
      choices: {
        send: { label: 'Send a photo of your answers. It’s just homework',
          impact: 'DeShawn gets tonight’s homework done, but he still won’t understand the math. If your papers match, you could both get in trouble.',
          next: 'Offer real help instead: “I can’t send answers, but I’ll call and help with number one.”',
          close: 'Helping a friend learn beats helping a friend copy.' },
        read: { label: 'Don’t text back, and deal with it tomorrow',
          impact: 'Not sending keeps your work yours, and that is right. But DeShawn is left stuck and may think you are mad.',
          next: 'A quick, honest text does both jobs: “Can’t send them, sorry. Want help with the first few?”',
          close: 'A clear no is kinder than no answer.' },
        help: { label: 'Text, “I can’t send answers, but I’ll call and help you.”',
          impact: 'You kept your work honest and still helped your friend. Ten minutes on a call helps DeShawn more than a photo to copy.',
          next: 'If he is often this stuck, tell him to ask the teacher. Teachers can only help when they know.',
          close: 'You can be a good friend and an honest one.' }
      }
    },
    early: {
      text: 'You did your math homework. Your friend DeShawn is stuck on his. He sends you a message: “Send me your answers! No one will know.”',
      ask: 'What do you tell DeShawn?',
      talk: 'How can you help a friend learn?',
      choices: {
        send: { label: 'Send DeShawn your answers',
          impact: 'DeShawn gets it done. But he still does not know the math. You could both get in trouble.',
          next: 'Say, “I can’t send them. I can help you.”',
          close: 'Copying does not help him learn.' },
        read: { label: 'Don’t write back tonight',
          impact: 'Your work stays yours. That is good. But DeShawn is still stuck. He may think you are mad.',
          next: 'Write back, “I can’t send them. Want help?”',
          close: 'A kind “no” is better than no answer.' },
        help: { label: 'Say, “I can’t send them. I’ll help you.”',
          impact: 'You told the truth. You helped your friend too. Now DeShawn can learn the math.',
          next: 'If he gets stuck a lot, he can ask the teacher.',
          close: 'You can be honest and a good friend.' }
      }
    }
  },

  broken: {
    upper: {
      text: 'It is cleanup time in the science lab. You are rushing and knock a class tablet off the counter. The screen cracks. You look around. Nobody saw it happen.',
      ask: 'Nobody else is here. What do you do?',
      talk: 'Why can telling the truth feel scarier than it turns out to be?',
      choices: {
        tell: { label: 'Tell the teacher, “I broke this by accident. How can I help?”',
          impact: 'Telling right away shows it was an accident and that you can be trusted. Most adults stay calmer than you expect.',
          next: 'Ask what would help make it right. Maybe you can help report it or be more careful at cleanup.',
          close: 'Telling the truth when nobody saw is real honesty.' },
        note: { label: 'Leave a note with no name saying it’s broken',
          impact: 'The note keeps anyone from using a cracked tablet or getting blamed. But you will still worry, and the teacher can’t see your honesty.',
          next: 'Sign the note. Even better, say it yourself: “That was me. I’m sorry.”',
          close: 'You are almost all the way honest. Take the last step.' },
        hide: { label: 'Put it back on the shelf and say nothing',
          impact: 'It works until the next person picks it up. Then someone else might get blamed, and hiding it looks worse than the accident.',
          next: 'Accidents can be forgiven. Go tell the teacher, “I broke this by accident. How can I help fix it?”',
          close: 'The accident is not the problem. Hiding it would be.' }
      }
    },
    early: {
      text: 'It is cleanup time. You bump a class tablet. It falls. The screen cracks. No one saw.',
      ask: 'No one saw. What do you do?',
      talk: 'Is it scary to tell the truth? Why?',
      choices: {
        tell: { label: 'Tell the teacher, “I broke it by accident.”',
          impact: 'Now your teacher knows it was an accident. Your teacher can trust you.',
          next: 'Ask, “How can I help fix it?”',
          close: 'Telling the truth is brave.' },
        note: { label: 'Leave a note, but don’t write your name',
          impact: 'The note helps. No one else gets blamed. But you still feel worried inside.',
          next: 'Write your name. Or say, “It was me. I’m sorry.”',
          close: 'You are almost there. Say it was you.' },
        hide: { label: 'Put it back and say nothing',
          impact: 'Someone will find it soon. A friend might get blamed. Hiding makes it feel worse.',
          next: 'Accidents happen. Go tell the teacher, “I broke it.”',
          close: 'Accidents are okay. Hiding makes it harder.' }
      }
    }
  },

  change: {
    upper: {
      text: 'You buy a cookie at the bake sale with a five-dollar bill. Malia, the older girl with the cash box, is rushing. She gives you change for a twenty. Nobody notices.',
      ask: 'The line is moving. What do you do?',
      talk: 'If someone else made the mistake, is keeping the money still dishonest?',
      choices: {
        giveback: { label: 'Say, “You gave me too much,” and hand the extra back',
          impact: 'Malia can fix the mistake before the cash box is missing money. She also learns she can trust you with money.',
          next: 'If she looks upset, keep it light: “No worries, it’s busy.” Then enjoy your cookie.',
          close: 'Honesty counts most when nobody would know.' },
        jar: { label: 'Quietly put the extra money in the donation jar',
          impact: 'The money goes back to the bake sale, so you didn’t keep it. But the cash box is still short, and Malia may wonder why.',
          next: 'Add the missing piece. Tell her, “You gave me too much change. I put it in the jar.”',
          close: 'Fixing it quietly is good. Telling her clears it up.' },
        pocket: { label: 'Put the money in your pocket. It was her mistake',
          impact: 'It can feel like luck, not lying. But the cash box will be short, and Malia is the one who has to explain.',
          next: 'You can still turn around. “Hey, I think you gave me too much” works five minutes later too.',
          close: 'Someone else’s mistake doesn’t make it yours to keep.' }
      }
    },
    early: {
      text: 'You buy a cookie at the bake sale. Malia is busy. She gives you back too much money. No one sees.',
      ask: 'What do you do with it?',
      talk: 'Whose money is it? How do you know?',
      choices: {
        giveback: { label: 'Say, “Too much!” and give it back',
          impact: 'Malia can fix it fast. She knows she can trust you.',
          next: 'Smile and say, “It’s okay. It is busy!”',
          close: 'Be honest, even when no one sees.' },
        jar: { label: 'Put the extra money in the giving jar',
          impact: 'The bake sale gets the money back. That is good. But Malia does not know what happened.',
          next: 'Tell Malia, “You gave me too much. It’s in the jar.”',
          close: 'Giving it back is good. Tell her too.' },
        pocket: { label: 'Put the extra money in your pocket',
          impact: 'It feels lucky. But the money is not yours. Malia will have to look for it.',
          next: 'Go back. Say, “You gave me too much.”',
          close: 'Her mistake does not make it yours.' }
      }
    }
  },

  credit: {
    upper: {
      text: 'Your teacher holds up your team’s poster. “This pop-up volcano is great! Whose idea was it?” It was Pavel’s idea. But your teacher is smiling at you, and Pavel is quiet.',
      ask: 'Your teacher is waiting. What do you say?',
      talk: 'How does it feel when someone else gets praised for your idea?',
      choices: {
        claim: { label: 'Say, “Thanks! I thought of it last night.”',
          impact: 'The praise feels great for a minute. But Pavel knows the truth, and it will be harder for him to trust you.',
          next: 'You can still fix it today. Tell your teacher, “The volcano was Pavel’s idea.” Then tell Pavel you’re sorry.',
          close: 'Praise you didn’t earn never feels as good.' },
        namehim: { label: 'Say, “That was Pavel’s idea. I did the lettering.”',
          impact: 'Pavel gets noticed for his idea, and you still get credit for your part. Your teacher learns you tell the truth.',
          next: 'Keep doing it in small moments. Saying “That was her idea” builds trust on a team.',
          close: 'Giving credit away doesn’t make your part smaller.' },
        weboth: { label: 'Say, “We both worked on it,” and stop there',
          impact: 'You both worked hard, so that part is true. But the teacher asked whose idea it was, and Pavel’s part stays hidden.',
          next: 'Say the whole thing: “We both built it, but the pop-up volcano was Pavel’s idea.”',
          close: 'A half-truth can still leave someone out.' }
      }
    },
    early: {
      text: 'Your teacher holds up your team’s poster. “I love this volcano! Who thought of it?” Pavel did. But your teacher smiles at you.',
      ask: 'What do you tell your teacher?',
      talk: 'How does it feel when someone takes your idea?',
      choices: {
        claim: { label: 'Say, “Thanks! It was my idea.”',
          impact: 'It feels good for a bit. But Pavel knows it was his idea. He feels sad.',
          next: 'Fix it now. Say, “It was Pavel’s idea. Sorry, Pavel.”',
          close: 'Kind words feel best when they are true.' },
        namehim: { label: 'Say, “Pavel did. I made the letters.”',
          impact: 'Pavel feels proud. Your teacher sees you tell the truth. You still did your part.',
          next: 'Keep doing it. Say, “That was her idea!”',
          close: 'Say whose idea it was. It’s kind.' },
        weboth: { label: 'Say, “We both made it.”',
          impact: 'That is true. You both made it. But no one knows the idea was Pavel’s.',
          next: 'Add, “The volcano was Pavel’s idea.”',
          close: 'Tell the whole truth, not just part.' }
      }
    }
  },

  /* ───────── Emotions ───────── */
  wronganswer: {
    upper: {
      text: 'In math class, Noor answers a question out loud. Her answer is wrong. A few kids laugh, and one points. Noor’s cheeks turn red, and she looks down at her desk.',
      ask: 'Noor looks very embarrassed. What do you do?',
      talk: 'How does it feel when people laugh at your mistake? What would help?',
      choices: {
        laugh: { label: 'Laugh along. It was kind of funny',
          impact: 'Even a small laugh adds to how bad Noor feels. Next time, she may be afraid to raise her hand.',
          next: 'Stay out of the laughing. Later, tell her, “I thought the same answer.”',
          close: 'A class feels safe when someone makes it safe.' },
        support: { label: 'Say, “I thought that too,” and check on her after class',
          impact: 'Speaking up can stop the laughing and shows Noor she isn’t alone. It also shows that wrong answers are part of learning.',
          next: 'After class, keep it simple: “Don’t worry about it. That one tricked me too.”',
          close: 'One kind sentence can change someone’s whole day.' },
        quiet: { label: 'Stay quiet and look down at your own desk',
          impact: 'Not laughing matters, because you didn’t add to it. But to Noor, quiet can feel like no one is on her side.',
          next: 'Add one small thing. Smile at her, or say after class, “That question was hard.”',
          close: 'Not joining in is good. Reaching out is better.' }
      }
    },
    early: {
      text: 'Noor says an answer in math. It is wrong. Some kids laugh and point. Noor’s face turns red. She looks down.',
      ask: 'Noor feels bad. What do you do?',
      talk: 'How do you feel when kids laugh at you?',
      choices: {
        laugh: { label: 'Laugh with the other kids',
          impact: 'Your laugh makes Noor feel worse. She may be scared to try next time.',
          next: 'Don’t laugh. Later tell her, “I thought that too.”',
          close: 'You can make it safe to try.' },
        support: { label: 'Say, “I thought that too!”',
          impact: 'Now Noor is not alone. The laughing can stop. Wrong answers help us learn.',
          next: 'After class, tell her, “That one was tricky!”',
          close: 'Kind words can make a bad day better.' },
        quiet: { label: 'Stay quiet and look at your desk',
          impact: 'It is good you did not laugh. But Noor still feels all alone.',
          next: 'Smile at Noor. Or say, “That one was hard.”',
          close: 'Not laughing is good. Helping is better.' }
      }
    }
  },

  badgrade: {
    upper: {
      text: 'Your teacher hands back the tests. You got an A. Your lab partner Jun looks at his paper. He drops his head into his hand and goes very quiet.',
      ask: 'Jun hasn’t moved. What do you do?',
      talk: 'When you feel let down, what helps more: advice, or someone who understands?',
      choices: {
        show: { label: 'Hold up your A and ask, “What did you get?”',
          impact: 'You may just be excited. But right now, seeing your A can make Jun feel even worse about his grade.',
          next: 'Put your test away and check on him first: “Rough one? Want to go over it together later?”',
          close: 'Notice how others feel before you share good news.' },
        dismiss: { label: 'Tell him, “It’s just one test. Don’t be upset.”',
          impact: 'You want him to feel better, and that is kind. But “don’t be upset” can sound like his feelings are wrong.',
          next: 'Start with the feeling: “That stinks. I’d be sad too.” Then offer to help.',
          close: 'People need to feel heard before they feel better.' },
        offer: { label: 'Say quietly, “Rough one? Want to go over it together later?”',
          impact: 'You noticed how Jun felt and offered help without making a big deal. Saying it quietly lets him choose without feeling embarrassed.',
          next: 'If he says no, that’s okay. Say, “I’m around if you change your mind.”',
          close: 'Noticing is the first step of caring.' }
      }
    },
    early: {
      text: 'You get your tests back. You got an A! Jun sits next to you. He looks at his test. He puts his head down.',
      ask: 'Jun looks sad. What do you do?',
      talk: 'What helps you when you feel sad?',
      choices: {
        show: { label: 'Hold up your A and ask, “What’s yours?”',
          impact: 'You are happy about your A. But now Jun feels even worse.',
          next: 'Put your test away. Ask, “Are you okay?”',
          close: 'Look at how your friend feels first.' },
        dismiss: { label: 'Say, “It’s just a test. Don’t be sad.”',
          impact: 'You want to help. That is kind. But Jun may think being sad is wrong.',
          next: 'Try, “That is hard. I’d be sad too.”',
          close: 'First listen. Then help.' },
        offer: { label: 'Say softly, “Hard test? Want to look together?”',
          impact: 'You saw Jun was sad. You asked softly, so no one else heard. He can say yes or no.',
          next: 'If he says no, say, “Okay. I’m here.”',
          close: 'Caring starts when you notice.' }
      }
    }
  },

  ragequit: {
    upper: {
      text: 'Your cousin Bashir zooms past you at the finish line. That makes five losses in a row. “Too slow!” he laughs. Your jaw is tight. You want to throw the controller.',
      ask: 'Bashir starts a new race. What do you do?',
      talk: 'Where do you feel anger first in your body? What helps it pass?',
      choices: {
        leave: { label: 'Quit the game and go to your room without a word',
          impact: 'Walking away before you throw something is a real win. But Bashir doesn’t know what happened, and you are still angry.',
          next: 'Add one sentence as you go: “I’m getting too mad. I need a break.” Come back when you feel calmer.',
          close: 'Leaving is okay. Saying why makes it stronger.' },
        throwit: { label: 'Throw the controller and shout, “This game cheats!”',
          impact: 'The anger comes out fast, but it can break things. The controller may crack, and Bashir may not want to play with you.',
          next: 'Next time your jaw gets tight, treat it as a signal. Put the controller down and say, “I need a minute.”',
          close: 'Losing a game is small. What you do next matters more.' },
        pause: { label: 'Put the controller down and say, “I’m mad. I need a minute.”',
          impact: 'Saying the feeling out loud makes it a little smaller. A few minutes and some water help your body cool down.',
          next: 'When you come back, try a different game. Or ask Bashir how he takes that last turn.',
          close: 'It’s okay to be mad. You are still in control.' }
      }
    },
    early: {
      text: 'You race your cousin Bashir in a video game. You lose five times. “Too slow!” he laughs. You feel so mad. You want to throw the controller.',
      ask: 'You feel mad. What do you do?',
      talk: 'What helps you when you feel mad?',
      choices: {
        leave: { label: 'Go to your room and say nothing',
          impact: 'You did not throw anything. That is good! But Bashir does not know why you left.',
          next: 'Say, “I’m too mad. I need a break.”',
          close: 'It is okay to go. Say why.' },
        throwit: { label: 'Throw the controller and yell, “Not fair!”',
          impact: 'The controller could break. Bashir may not want to play. Then the fun is over.',
          next: 'Next time, put it down. Say, “I need a break.”',
          close: 'Losing is small. Throwing makes it big.' },
        pause: { label: 'Put it down. Say, “I need a break.”',
          impact: 'A break helps your body calm down. Bashir sees you can lose and be okay.',
          next: 'Get a drink of water. Then play a new game.',
          close: 'You can be mad and still choose well.' }
      }
    }
  },

  stagefright: {
    upper: {
      text: 'You are next to share your book report. Your hands shake and your mouth is dry. Your heart is beating fast. Your teacher smiles and says, “Whenever you’re ready.”',
      ask: 'The room goes quiet. What do you do?',
      talk: 'What does being nervous feel like in your body? What has helped before?',
      choices: {
        begin: { label: 'Take two slow breaths, plant your feet, and read your first line',
          impact: 'Slow breaths tell your body it is safe, and your heart slows down. Starting is often the hardest part, and it gets easier after that.',
          next: 'Next time, practice your first sentence until you know it by heart. A strong start helps with the shaky part.',
          close: 'Brave means feeling nervous and doing it anyway.' },
        nurse: { label: 'Say you feel sick and ask to go to the nurse',
          impact: 'The fear goes away fast, and that feels good. But the report is still waiting tomorrow, and the fear has all night to grow.',
          next: 'Tell your teacher the true thing: “I’m really nervous.” Teachers hear that a lot and know ways to help.',
          close: 'Nerves shrink when you go through them, not around them.' },
        golast: { label: 'Ask your teacher if you can go last',
          impact: 'Asking for what you need is a good skill, and extra time can help. But waiting can also give your nerves more time to grow.',
          next: 'If you wait, use the time. Breathe slowly, read your first line in your head, and find one friendly face.',
          close: 'Extra time helps most when you use it to get ready.' }
      }
    },
    early: {
      text: 'It is your turn to share your book. Your hands shake. Your heart beats fast. Your teacher smiles and says, “When you are ready.”',
      ask: 'Everyone is quiet. What do you do?',
      talk: 'What helps you when you feel scared?',
      choices: {
        begin: { label: 'Take two slow breaths and start reading',
          impact: 'Slow breaths help your body calm down. The start is the hard part. Then it gets easier.',
          next: 'Next time, say your first line many times at home.',
          close: 'You can be scared and still be brave.' },
        nurse: { label: 'Say you feel sick. Ask for the nurse',
          impact: 'You feel better right now. But you still have to share tomorrow. The scared feeling can grow.',
          next: 'Tell your teacher the truth: “I feel scared.” Your teacher can help.',
          close: 'Scared feelings shrink when you try.' },
        golast: { label: 'Ask your teacher, “Can I go last?”',
          impact: 'It is good to ask for help. But waiting can make the shaky feeling bigger.',
          next: 'While you wait, breathe slowly. Find a friendly face.',
          close: 'Use the wait to get ready.' }
      }
    }
  }

});
