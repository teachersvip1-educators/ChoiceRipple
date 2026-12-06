/* ChoiceLabs — Guarding your heart (Faith and Spiritual Growth): 10 scenarios.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js heart */
CRData.pack({
 "topic": "heart",
 "scenarios": [
  {
   "id": "heart-sleepover",
   "title": "The sleepover movie",
   "place": "Priya’s living room · sleepover night",
   "verse": {
    "ref": "Philippians 4:8",
    "usfm": "PHP.4.8"
   },
   "text": "It’s late at Priya’s sleepover. Ezinne scrolls to a movie with a creepy doll on the poster. “Everyone in our grade has seen it,” Priya says. Your shoulders tighten. Scary scenes tend to replay in your head for nights.",
   "ask": "Priya is about to press play. What do you do?",
   "alt": "In a living room at night, one friend happily points at the screen while another friend looks over at you.",
   "talk": "What kinds of shows or movies stay with you after they end? How do you decide what to say yes to?",
   "scene": {
    "bg": "home",
    "me": [
     "uneasy",
     "hug"
    ],
    "them": [
     [
      "k10",
      "happy",
      "point"
     ],
     [
      "k1",
      "curious",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "kitchen",
     "kind": "mixed",
     "act": "walk",
     "label": "Say you’re getting more snacks and stay in the kitchen until the movie ends",
     "impact": "Stepping out keeps those scenes out of your head, and that matters. But hiding in the kitchen for two hours is lonely, and your friends may think you’re upset with them. Nobody learns that you’d happily watch something else.",
     "next": "Go back and say it plainly: “That one’s too scary for me. Can we pick a different one?” Your friends can’t say yes to something they haven’t heard.",
     "close": "You can protect your mind and still stay with your friends."
    },
    {
     "id": "swap",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “That one gives me nightmares. Can we watch something funny instead? I’ll make more popcorn”",
     "impact": "Saying it simply, with no lecture, makes it easy for your friends to switch. Offering something back keeps the night fun. Even if they still choose the scary one, you’ve been honest, and you can sit it out without sneaking off.",
     "next": "If they still want it, say, “No problem, I’ll read in the other room and come back for the next one.” Then really come back.",
     "close": "God cares about what goes into your mind, and so can you."
    },
    {
     "id": "stay",
     "kind": "risky",
     "act": "giveIn",
     "label": "Watch it anyway so nobody thinks you’re a baby",
     "impact": "Not wanting to be the only one who says no makes sense. But those scenes may follow you home and keep you awake for nights. And once you go along, it usually gets harder to speak up the next time.",
     "next": "It isn’t too late. Say, “This one’s not for me,” and step out. If the pictures stick later, tell Mom or Dad and pray about it together.",
     "close": "Brave can mean being the first to say “not for me.”"
    }
   ],
   "levels": {
    "upper": {
     "text": "It’s late at Priya’s sleepover. Ezinne picks a movie with a creepy doll on the cover. “Everybody’s seen it,” Priya says. Your shoulders get tight. Scary scenes usually stay in your head for days.",
     "ask": "Priya is about to press play. What do you do?",
     "talk": "What shows or movies stick in your head after they end? What helps you say no to one?",
     "choices": {
      "kitchen": {
       "label": "Say you’re getting snacks and stay in the kitchen until it ends",
       "impact": "Leaving keeps the scary parts out of your head, and that part is good. But you are alone for the whole movie, and your friends may think you’re mad at them.",
       "next": "Go back and say, “That one is too scary for me. Can we pick another one?”",
       "close": "You can protect your mind and still stay with friends."
      },
      "swap": {
       "label": "Say, “That one gives me bad dreams. Can we watch a funny one instead?”",
       "impact": "Saying it simply makes it easy for your friends to switch. If they still pick the scary one, you were honest. Now you can step out without sneaking.",
       "next": "If they still want it, say, “That’s okay. I’ll read in the other room and come back for the next one.”",
       "close": "God cares about what goes into your mind."
      },
      "stay": {
       "label": "Watch it anyway so nobody calls you a baby",
       "impact": "Not wanting to be the only one makes sense. But the scary parts may keep you awake for nights. Going along also makes it harder to speak up next time.",
       "next": "It isn’t too late. Say, “This one isn’t for me,” and step out. Tell Mom if the pictures stick.",
       "close": "Brave can mean being the first to say no."
      }
     }
    },
    "early": {
     "text": "You are at a sleepover at Priya’s house. Ezinne picks a movie with a scary doll. Your tummy feels tight. Scary movies give you bad dreams.",
     "ask": "The movie is about to start. What do you do?",
     "talk": "What shows give you bad dreams? Who can you tell?",
     "choices": {
      "kitchen": {
       "label": "Go sit in the kitchen the whole time",
       "impact": "The scary movie stays out of your head. That is good. But you are all alone. Your friends may think you are mad.",
       "next": "Go back and say, “That one is too scary. Can we pick a new one?”",
       "close": "You can say no and still stay with friends."
      },
      "swap": {
       "label": "Say, “Too scary for me. Can we pick another?”",
       "impact": "You said it in a kind way. Now your friends can help. Everyone can laugh at a funny movie.",
       "next": "If they still want it, play in another room. Come back after.",
       "close": "God cares about what you watch."
      },
      "stay": {
       "label": "Watch it so no one calls you a baby",
       "impact": "You want to fit in. That makes sense. But scary pictures may give you bad dreams for many nights.",
       "next": "Say, “This one is not for me.” Tell Mom if you get scared.",
       "close": "Brave kids can say no."
      }
     }
    },
    "high": {
     "text": "It’s almost midnight at Priya’s after the game. Ezinne pulls up a horror movie that everyone calls “seriously disturbing.” Priya is passing out blankets. You know yourself. Images like that tend to replay for weeks, and your chest is already tight.",
     "ask": "Priya reaches for the remote. What do you do?",
     "talk": "What have you watched that stayed with you longer than you wanted? How do you decide what is worth letting in?",
     "choices": {
      "kitchen": {
       "label": "Say you’re grabbing snacks and quietly spend the whole movie scrolling in the kitchen",
       "impact": "Stepping out keeps those images out of your head, and that is a real win. But disappearing for two hours can look like a bad mood, and nobody learns you’d happily watch something else. You protect your mind but lose the night with your friends.",
       "next": "Walk back in and say it plainly: “That one sticks with me for weeks. Mind if we find something else?” Most friends will meet a simple request.",
       "close": "Guarding your mind doesn’t require leaving your friends."
      },
      "swap": {
       "label": "Say, “Horror sticks with me for weeks. Could we do something funny? I’ll make the popcorn”",
       "impact": "A plain reason with no lecture gives your friends an easy way to switch, and offering something back keeps the night light. If they still choose it, you’ve been honest and can step out without sneaking. Paul urged believers to fill their minds with what is good.",
       "next": "If the group still wants it, say, “All good, I’ll catch the next one,” and actually come back. Your no is about you, not them.",
       "close": "What you let into your mind is yours to guard."
      },
      "stay": {
       "label": "Stay and watch it, because saying no feels like announcing you’re the sensitive one",
       "impact": "Not wanting to stand out makes sense with people you like. But those images may follow you home and steal some sleep. And every time you override your own limit, the next no gets a little harder to say.",
       "next": "It isn’t too late. Partway through, say, “This one’s not for me,” and step out. If it lingers later, tell someone you trust and pray about it.",
       "close": "It is never too late to stop watching."
      }
     }
    },
    "adult": {
     "title": "Friday movie night",
     "place": "Priya’s living room · Friday night",
     "text": "Your small group friends are at Priya’s for movie night. Ezinne suggests a brutal thriller everyone at work is talking about, and Priya is already dimming the lights. You know from experience that violent scenes stay with you for days and leave you jumpy and short with your family. Your shoulders tighten.",
     "ask": "Priya picks up the remote. What do you do?",
     "talk": "What have you watched or read that stayed with you longer than you wanted? How do you decide what is worth letting in?",
     "choices": {
      "kitchen": {
       "label": "Offer to do the dishes and stay in Priya’s kitchen until the credits roll",
       "impact": "Stepping out keeps those scenes out of your head, and the dishes are a kind gift. But slipping away for two hours can look like disapproval, and nobody learns that you’d gladly watch something else. You guard your mind but miss the evening with your friends.",
       "next": "Go back in and say it simply: “Violent stuff stays with me for days. Would anyone mind something lighter?” Friends usually welcome an honest request.",
       "close": "Guarding your mind doesn’t require leaving your friends."
      },
      "swap": {
       "label": "Say, “That kind of movie stays with me for days. Could we do a comedy? I’ll make popcorn”",
       "impact": "A plain reason with no lecture lets your friends switch easily, and offering something back keeps the evening warm. If they still choose it, you’ve been honest and can bow out without sneaking. Paul urged believers to dwell on what is good, and this is one ordinary way to practice it.",
       "next": "If the group still wants it, say, “No problem, I’ll catch up with you after,” and rejoin them. Your limit is about you, not a verdict on them.",
       "close": "What you let into your mind is yours to guard."
      },
      "stay": {
       "label": "Watch it anyway, since you’re an adult and it seems silly to make a fuss",
       "impact": "Not wanting to seem fragile among friends is understandable. But those scenes may follow you home and show up as poor sleep and a short temper. Overriding your own limit also makes it easier to override it again.",
       "next": "It isn’t too late. Partway in, say, “This one isn’t for me,” and step out. If it lingers, name it to God and to someone you trust.",
       "close": "It is never too late to stop watching."
      }
     }
    }
   }
  },
  {
   "id": "heart-earbud",
   "title": "One earbud each",
   "place": "School bus · ride home",
   "verse": {
    "ref": "Psalm 19:14",
    "usfm": "PSA.19.14"
   },
   "text": "Mateo slides in beside you and hands you one earbud. It’s the song everyone has hummed all week, and the beat is great. Then you notice the words. They make fun of people and call them names. Mateo is mouthing along, grinning at you.",
   "ask": "The chorus is coming around again. What do you do?",
   "alt": "On a school bus, a friend happily talks to you while you sit with your hand on your chin, thinking.",
   "talk": "Is there a song you love that has words you’d never say? What do you do with songs like that?",
   "scene": {
    "bg": "bus",
    "me": [
     "thinking",
     "chin"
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
     "id": "other",
     "kind": "strong",
     "act": "ask",
     "label": "Listen for a second, then ask, “The beat’s great, but the words are kind of mean. Got another one?”",
     "impact": "You didn’t lecture Mateo or make him feel judged. You said what you noticed and asked for something else. Songs replay in your head all day, and a psalm asks that even our quiet thoughts would please God.",
     "next": "If he asks why, keep it short: “It gets stuck in my head, and I don’t want those words in there.” Then play him a song you like.",
     "close": "The songs you replay become the thoughts you replay."
    },
    {
     "id": "sing",
     "kind": "risky",
     "act": "giveIn",
     "label": "Sing along with Mateo, mean words and all",
     "impact": "It’s catchy, and singing with a friend feels good. But songs stick, and words you sing on repeat can start to shape how you think about people. Singing them out loud also makes them feel normal to say.",
     "next": "Next time the song comes on, skip it and say, “Not this one, it gets stuck in my head.” You can still enjoy the ride together.",
     "close": "What you sing on repeat starts to sound true."
    },
    {
     "id": "handback",
     "kind": "mixed",
     "act": "ignore",
     "label": "Hand the earbud back without a word and look out the window",
     "impact": "You stepped away from words you didn’t want in your head, and that took thought. But Mateo may wonder if he did something wrong, and the ride turns quiet and awkward. A short, friendly reason would help him understand.",
     "next": "Turn back and say, “Sorry, that song’s not for me. Want to hear the one I’ve been playing?”",
     "close": "You can say no to a song without saying no to a friend."
    }
   ],
   "levels": {
    "upper": {
     "text": "Mateo sits by you on the bus and hands you one earbud. It’s the song everyone hums at recess, and the beat is great. Then you hear the words. They make fun of people and call them names. Mateo grins and sings along.",
     "ask": "The chorus is coming again. What do you do?",
     "talk": "Is there a song you like with words you would never say? What could you do about it?",
     "choices": {
      "other": {
       "label": "Ask, “The beat’s cool, but the words are mean. Do you have another one?”",
       "impact": "You didn’t make Mateo feel bad. You just said what you noticed. Songs play in your head all day, so it helps to pick ones with good words.",
       "next": "If he asks why, say, “It gets stuck in my head.” Then play him a song you like.",
       "close": "The songs you replay become the thoughts you replay."
      },
      "sing": {
       "label": "Sing along with Mateo, mean words and all",
       "impact": "It’s catchy, and singing with a friend is fun. But songs stick. The mean words can start to sound normal in your head and come out of your mouth.",
       "next": "Next time, skip that song and say, “Not this one. It gets stuck in my head.”",
       "close": "What you sing a lot starts to sound true."
      },
      "handback": {
       "label": "Hand back the earbud without a word and look out the window",
       "impact": "You kept the mean words out, and that was a good choice. But Mateo may think he did something wrong. The ride gets quiet and strange.",
       "next": "Turn back and say, “That song’s not for me. Want to hear one I like?”",
       "close": "You can say no to a song and still be a friend."
      }
     }
    },
    "early": {
     "title": "The new bus song",
     "text": "You sit by Mateo on the bus. He sings a new song. The song has mean words. It calls people names. Mateo wants you to sing it too.",
     "ask": "Mateo starts the song again. What do you do?",
     "talk": "Do you know a song with mean words? What can you do?",
     "choices": {
      "other": {
       "label": "Say, “The words are mean. Let’s sing a different song”",
       "impact": "You were kind to Mateo. You picked good words. Now you both can sing and have fun.",
       "next": "Pick a song you both know. Sing it together.",
       "close": "Good songs help your heart."
      },
      "sing": {
       "label": "Sing the mean song with Mateo",
       "impact": "Singing with a friend is fun. But the mean words stay in your head. Then they may come out of your mouth.",
       "next": "Next time, say, “Not that one. Let’s sing a nice one.”",
       "close": "The words you sing stick."
      },
      "handback": {
       "label": "Turn away and say nothing",
       "impact": "You did not sing the mean words. That is good. But Mateo feels sad. He does not know why you turned away.",
       "next": "Say, “I don’t like those words. Can we sing a new song?”",
       "close": "You can say no and still be a friend."
      }
     }
    },
    "high": {
     "place": "Team bus · away game",
     "text": "On the bus to the away game, Mateo drops into the seat beside you and offers an earbud. It’s the track the whole team has been blasting all week, and the beat is great. The lyrics, though, are a string of put-downs about people. Mateo is already nodding along.",
     "ask": "The chorus is coming back around. What do you do?",
     "talk": "Is there music you love with lyrics you’d never say out loud? How do you decide what stays on your playlist?",
     "choices": {
      "other": {
       "label": "Listen a moment, then say, “Beat’s great, but those lyrics are rough. What else do you have?”",
       "impact": "You didn’t preach or make Mateo feel judged. You named what you noticed and asked for something else, which keeps the moment easy. Lyrics loop in your head long after the song ends, and Psalm 19 asks that even the heart’s quiet thoughts would please God.",
       "next": "If he pushes, keep it light and honest: “It gets stuck in my head, and I don’t love where it takes me.” Then trade him one of your songs.",
       "close": "The songs you replay become the thoughts you replay."
      },
      "sing": {
       "label": "Nod along and sing the chorus with Mateo, put-downs included",
       "impact": "It’s catchy, the team loves it, and singing along is the easy kind of belonging. But lyrics you repeat can start to shape the way you size people up, sometimes without you noticing. Saying the words out loud also makes them feel normal.",
       "next": "Next time it comes on, skip it with a simple “Not this one, it gets in my head.” You can still share the ride and the rest of the playlist.",
       "close": "What you sing on repeat starts to sound true."
      },
      "handback": {
       "label": "Pass the earbud back without explanation and put your hood up",
       "impact": "You chose not to let those lyrics in, and that took some self-awareness. But a silent handback can read as a brush-off, and Mateo may assume you’re annoyed with him. A short, friendly reason would keep the ride easy between you.",
       "next": "Turn back and say, “Sorry, that one’s not for me. Want to hear what I’ve been playing?”",
       "close": "You can turn down a song without turning down a friend."
      }
     }
    },
    "adult": {
     "title": "The commute playlist",
     "place": "City bus · morning commute",
     "text": "On the morning bus, your coworker Mateo sits beside you and offers an earbud. “You have to hear this,” he says. The beat is great, and the song is everywhere right now. The lyrics, though, are a string of put-downs about people the singer looks down on. Mateo is grinning, waiting for your reaction.",
     "ask": "Mateo is waiting to see if you like it. What do you do?",
     "talk": "Is there music you enjoy with words you would never say? What do you notice it does to your mood or your thoughts?",
     "choices": {
      "other": {
       "label": "Listen a moment, then say, “Great beat, but the lyrics are rough for me. What else are you into?”",
       "impact": "You didn’t preach or make Mateo feel judged. You named your reaction and turned toward him, which keeps the friendship easy. Lyrics loop in your head long after the song ends, and Psalm 19 asks that even the heart’s quiet thoughts would please God.",
       "next": "If he asks, keep it light and honest: “That stuff gets stuck in my head, and I don’t love where it takes me.” Then share a song you like.",
       "close": "The songs you replay become the thoughts you replay."
      },
      "sing": {
       "label": "Laugh, nod along, and ask Mateo to send you the song",
       "impact": "It’s catchy, Mateo is a friend, and enjoying it together is easy. But lyrics you replay can quietly shape how you size people up, and a commute is when your mind is most open. Adding it to your playlist means hearing it again and again.",
       "next": "Next time it comes up, say, “Great beat, but it’s not one for me,” and suggest something else. You can enjoy his company without the soundtrack.",
       "close": "What you listen to on repeat starts to sound true."
      },
      "handback": {
       "label": "Hand the earbud back with a polite smile and put in your own",
       "impact": "You kept those lyrics out of your morning, and that took some self-awareness. But Mateo may read the quiet handback as a judgment on his taste, or on him. A brief, friendly reason would keep the commute easy between you.",
       "next": "Turn back and say, “Not quite my thing. Want to hear what I’ve been listening to?”",
       "close": "You can turn down a song without turning down a friend."
      }
     }
    }
   }
  },
  {
   "id": "heart-waterbreak",
   "title": "Laughs at the water break",
   "place": "Soccer field · water break",
   "verse": {
    "ref": "Ephesians 5:4",
    "usfm": "EPH.5.4"
   },
   "text": "At the water break, Callum leans into the circle and tells a crude joke he heard from his older brother. Kwame almost spits out his water, and everyone cracks up. Then they all glance at you. Your face gets warm. It’s the kind of joke you’d never repeat at home.",
   "ask": "Everyone is waiting for your laugh. What do you do?",
   "alt": "On a sports field, one teammate grins and talks while another teammate laughs hard, and you rub the back of your neck.",
   "talk": "Which jokes make you laugh, and which ones leave a bad feeling after? How can you change the subject without making someone feel small?",
   "scene": {
    "bg": "field",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k12",
      "cheeky",
      "half"
     ],
     [
      "k9",
      "laugh",
      "down"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "laugh",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh the loudest and tell a gross joke of your own",
     "impact": "Wanting to fit in with your team makes sense, and laughing is the quickest way. But adding your own joke keeps the gross stuff going, and those jokes tend to stick in your head. It may also become what the team expects from you.",
     "next": "Next break, start something different: “Okay, worst fall you’ve ever had in a game. Go.” Funny stories can fill the space just as well.",
     "close": "A team can laugh hard without the gross jokes."
    },
    {
     "id": "fake",
     "kind": "mixed",
     "act": "silent",
     "label": "Give a small fake laugh, then go quiet and stare at your cleats",
     "impact": "You didn’t join in, and that counts. But the fake laugh tells Callum the joke worked, and staring at your cleats leaves you feeling stuck and alone in the middle of your own team.",
     "next": "Next time, skip the fake laugh. A shrug and “Not my kind of joke” is enough. Then ask about something else.",
     "close": "You don’t have to laugh at what doesn’t sit right with you."
    },
    {
     "id": "switch",
     "kind": "strong",
     "act": "kind",
     "label": "Don’t laugh, but smile at Callum and say, “Hey, show me that spin move you did earlier”",
     "impact": "You didn’t act shocked or give a speech, so nobody feels judged. You just didn’t feed the joke and gave everyone something else to talk about. Paul wrote that crude joking doesn’t fit but thankfulness does, and cheering a teammate fits well.",
     "next": "If someone teases you for not laughing, keep it light: “Just not my kind of joke.” Then get back to practice like normal.",
     "close": "You can skip the joke without skipping the team."
    }
   ],
   "levels": {
    "upper": {
     "text": "At the water break, Callum tells a gross, rude joke he heard from his big brother. Kwame almost spits out his water, and everyone laughs. Then they all look at you. Your face gets warm. You would never tell that joke at home.",
     "ask": "Everyone is waiting for you to laugh. What do you do?",
     "talk": "Which jokes make you laugh, and which ones leave a yucky feeling? How can you change the subject kindly?",
     "choices": {
      "laugh": {
       "label": "Laugh the loudest and tell a gross joke of your own",
       "impact": "Wanting to fit in makes sense. But adding a joke keeps the gross stuff going. Those jokes can stick in your head, and your team may expect more of them.",
       "next": "Next break, try a funny story instead: “What’s the silliest fall you’ve ever had?”",
       "close": "A team can laugh hard without gross jokes."
      },
      "fake": {
       "label": "Give a small fake laugh, then stare at your cleats",
       "impact": "You didn’t join in, and that counts. But the fake laugh tells Callum the joke worked. Then you feel stuck and alone in the circle.",
       "next": "Next time, skip the fake laugh. Just shrug and say, “Not my kind of joke.”",
       "close": "You don’t have to laugh at something that feels wrong."
      },
      "switch": {
       "label": "Don’t laugh. Smile and say, “Callum, show me that spin move again”",
       "impact": "You didn’t act shocked, so nobody feels judged. You just gave everyone something new to talk about. The Bible says thankful words fit better than crude jokes.",
       "next": "If someone teases you, smile and say, “Just not my kind of joke.” Then go back to practice.",
       "close": "You can skip the joke and still be on the team."
      }
     }
    },
    "early": {
     "text": "It is water time at soccer. Callum tells a rude joke. Kwame laughs and laughs. Now they all look at you. Your face feels hot.",
     "ask": "They want you to laugh. What do you do?",
     "talk": "What jokes make you feel yucky? What can you say?",
     "choices": {
      "laugh": {
       "label": "Laugh big and tell a rude joke too",
       "impact": "You want to fit in. That makes sense. But rude jokes stick in your head. Then more come out.",
       "next": "Next time, tell a silly joke instead. Try a knock-knock joke.",
       "close": "Funny can be kind too."
      },
      "fake": {
       "label": "Laugh a little, then look down",
       "impact": "You did not tell a rude joke. That is good. But Callum thinks you liked it. And you feel alone.",
       "next": "Next time, just say, “I don’t like that joke.”",
       "close": "You don’t have to laugh."
      },
      "switch": {
       "label": "Say, “Callum, show me your cool kick”",
       "impact": "You did not laugh at the rude joke. You did not make Callum feel bad. Now everyone plays again.",
       "next": "If kids tease you, say, “Not my kind of joke.” Then go play.",
       "close": "God likes kind and happy words."
      }
     }
    },
    "high": {
     "place": "Practice field · water break",
     "text": "At the water break, Callum leans into the circle with a crude joke he heard at his job, the kind that gets cruder as it goes. Kwame nearly chokes on his water, and the whole group loses it. Then a few heads turn your way. Your face warms. You’re one of the captains this season.",
     "ask": "Everyone is waiting on your reaction. What do you do?",
     "talk": "What kind of humor leaves you feeling worse afterward? How do you redirect a group without being the one who ruins the mood?",
     "choices": {
      "laugh": {
       "label": "Laugh the hardest and top it with a cruder joke of your own",
       "impact": "Wanting to belong on your own team is real, especially as a captain. But topping the joke sets the tone for everyone, including the younger players watching you. Crude humor also tends to lodge in your head and come out at worse times.",
       "next": "Next break, start something else: “Worst wipeout you’ve ever had in a game. Go.” Funny stories can carry a team just as well.",
       "close": "The humor you laugh at is the humor you set."
      },
      "fake": {
       "label": "Force a short laugh so it isn’t awkward, then go quiet and retie your cleats",
       "impact": "You didn’t add to it, and that matters. But the courtesy laugh tells Callum the joke landed, and going silent leaves you oddly isolated in the middle of your own team. The same thing is likely to happen next break.",
       "next": "Drop the courtesy laugh next time. A shrug and “Not really my humor” is honest, and then you can steer to something else.",
       "close": "You don’t owe anyone a laugh."
      },
      "switch": {
       "label": "Skip the laugh, grin at Callum, and say, “Okay, but how did you pull off that spin move?”",
       "impact": "No shock and no sermon, so nobody feels judged. You simply didn’t feed it and gave the group somewhere else to go, which is what a captain does. Ephesians says crude joking doesn’t fit and gratitude does, and praising a teammate fits that.",
       "next": "If someone calls you out for not laughing, keep it easy: “Just not my humor.” Then get back to the drill like normal.",
       "close": "You can skip the joke without stepping off the team."
      }
     }
    },
    "adult": {
     "title": "Between innings",
     "place": "Rec league field · between innings",
     "text": "Between innings at your rec softball league, Callum leans in and tells a crude joke that gets cruder as it goes. Kwame doubles over, and a few teammates glance your way to see how you’ll react. Your face warms. You joined this team to get to know your coworkers.",
     "ask": "A few people are waiting on your reaction. What do you do?",
     "talk": "What kind of humor leaves you feeling worse afterward? How do you redirect a group without seeming superior?",
     "choices": {
      "laugh": {
       "label": "Laugh along and add a crude joke of your own to show you’re easygoing",
       "impact": "Wanting to fit in with new coworkers is understandable, and humor is the fastest way in. But topping the joke sets the tone and quietly makes crude the norm whenever you’re around. Jokes like that also tend to replay later, at worse moments.",
       "next": "Next inning, start something else: “Okay, most embarrassing play of your life. Go.” Funny stories build a team just as fast.",
       "close": "The humor you join is the humor you help set."
      },
      "fake": {
       "label": "Give a polite chuckle so it isn’t awkward, then go quiet and check your glove",
       "impact": "You didn’t add to it, and that matters. But the polite laugh tells Callum the joke landed, and going silent leaves you oddly apart from the people you came to know. The same thing is likely to happen next week.",
       "next": "Skip the courtesy laugh next time. A relaxed shrug and “Not really my humor” is honest, and then you can steer elsewhere.",
       "close": "You don’t owe anyone a laugh."
      },
      "switch": {
       "label": "Skip the laugh, smile at Callum, and ask, “Hey, where did you learn to hit like that?”",
       "impact": "No shock and no sermon, so nobody feels judged. You simply didn’t feed it and gave the group somewhere better to go. Ephesians says crude joking is out of place and thanksgiving fits, and real praise for a teammate fits that well.",
       "next": "If someone teases you about it, keep it easy: “Just not my humor.” Then keep showing up and being good company.",
       "close": "You can skip the joke without stepping off the team."
      }
     }
    }
   }
  },
  {
   "id": "heart-nextdoor",
   "title": "The neighbor’s new game",
   "place": "Bram’s basement · Saturday afternoon",
   "verse": {
    "ref": "Proverbs 4:23",
    "usfm": "PRO.4.23"
   },
   "text": "You’re at Bram’s house next door. He’s fourteen and has a new game rated for older teens, full of fighting and bad language. Your parents already said that one is a no for you. “Just one level,” Bram says. “Nobody will know.” Your stomach flips.",
   "ask": "Bram is holding out the controller. What do you do?",
   "alt": "In a basement, an older neighbor smiles and holds out a game controller while you stand tense.",
   "talk": "What helps you remember a family rule when nobody would find out? What do you want filling your mind?",
   "scene": {
    "bg": "plain",
    "me": [
     "nervous",
     "tense"
    ],
    "them": [
     [
      "k2",
      "cheeky",
      "offer",
      "controller"
     ]
    ]
   },
   "choices": [
    {
     "id": "onelevel",
     "kind": "risky",
     "act": "giveIn",
     "label": "Take the controller and play just one level",
     "impact": "Bram is older and fun, and one level sounds small. But one level is usually enough for the loud, harsh parts to stick in your head. Keeping it secret from your parents can also leave a heavy feeling for days.",
     "next": "Put the controller down and say, “I’m stopping here.” Tonight, tell Mom or Dad what happened. It will feel lighter once they know.",
     "close": "A secret level still follows you home."
    },
    {
     "id": "racing",
     "kind": "strong",
     "act": "refuse",
     "label": "Say, “My parents said no to that one. Want to play the racing game instead?”",
     "impact": "You kept your family’s rule without making Bram feel bad for playing it. Offering another game keeps the afternoon fun. Proverbs says to guard your heart, because what you let in shapes everything you do.",
     "next": "If Bram pushes, say it again with a smile: “Not that one. Your pick of anything else.” Tell your parents later that you held to it.",
     "close": "Guarding your heart can sound as simple as “not that one.”"
    },
    {
     "id": "watch",
     "kind": "mixed",
     "act": "silent",
     "label": "Say no to playing, but stay on the couch and watch Bram play it",
     "impact": "You kept the rule, and that took courage. But the fighting and yelling still fill the room, so they get into your head anyway. And the afternoon turns into the two of you not really hanging out.",
     "next": "Say, “I’m going to head home, but I’m up for something else tomorrow.” Or ask if you can play outside instead.",
     "close": "Not playing is good. Not watching is even better."
    }
   ],
   "levels": {
    "upper": {
     "text": "You are at Bram’s house next door. He’s fourteen and has a new game for older teens, full of fighting and bad words. Your parents said no to that game. “Just one level,” Bram says. “Nobody will know.” Your stomach flips.",
     "ask": "Bram holds out the controller. What do you do?",
     "talk": "What helps you keep a family rule when nobody would find out? What do you want in your mind?",
     "choices": {
      "onelevel": {
       "label": "Take the controller and play just one level",
       "impact": "Bram is older and fun, and one level seems small. But one level is enough for the loud, harsh parts to stick. Keeping a secret from your parents also feels heavy.",
       "next": "Put it down and say, “I’m done.” Tonight, tell Mom or Dad. It will feel lighter.",
       "close": "A secret level still follows you home."
      },
      "racing": {
       "label": "Say, “My parents said no to that one. Want to play the racing game?”",
       "impact": "You kept your family’s rule and didn’t make Bram feel bad. Now you can still have fun together. The Bible says to guard your heart, because it shapes what you do.",
       "next": "If Bram asks again, smile and say, “Not that one. You pick anything else.”",
       "close": "Guarding your heart can be as simple as “not that one.”"
      },
      "watch": {
       "label": "Say no to playing, but sit and watch Bram play it",
       "impact": "You kept the rule, and that took courage. But the fighting and yelling still fill the room. They get into your head anyway.",
       "next": "Say, “I’m going home now, but let’s play something else tomorrow.”",
       "close": "Not playing is good. Not watching is even better."
      }
     }
    },
    "early": {
     "title": "The big kid’s game",
     "place": "Bram’s house · afternoon",
     "text": "You are at Bram’s house next door. Bram is a big kid. He has a game with lots of fighting. Mom said that game is not for you. Bram says, “Just play one time.”",
     "ask": "Bram holds out the controller. What do you do?",
     "talk": "What games are for big kids? What can you say?",
     "choices": {
      "onelevel": {
       "label": "Play it just one time",
       "impact": "Bram is fun, and one time seems small. But the fighting sticks in your head. Then you feel bad inside.",
       "next": "Put it down. Say, “I’m done.” Tell Mom what happened.",
       "close": "Tell Mom. You will feel better."
      },
      "racing": {
       "label": "Say, “Mom said no. Can we play a car game?”",
       "impact": "You kept Mom’s rule. You were nice to Bram too. Now you can have fun together.",
       "next": "If Bram asks again, say, “Not that one. You pick another.”",
       "close": "God helps you guard your heart."
      },
      "watch": {
       "label": "Say no, but sit and watch Bram play",
       "impact": "You did not play. That is good. But you still see the fighting. It gets in your head.",
       "next": "Say, “I’m going home now. Let’s play tomorrow.”",
       "close": "Not watching helps too."
      }
     }
    },
    "high": {
     "place": "Bram’s basement · Saturday night",
     "text": "You’re at Bram’s, and he just bought a new game known for brutal, graphic fights. Your parents leave most game choices up to you now, but you know this kind of thing makes you edgy and short-tempered for days. “Just one mission,” Bram says, holding out a controller. “You’ll love it.”",
     "ask": "Bram is holding out the controller. What do you do?",
     "talk": "Now that more choices are yours, how do you decide what to let in? What do you notice in yourself after certain games or shows?",
     "choices": {
      "onelevel": {
       "label": "Take the controller for just one mission, since it’s your call now anyway",
       "impact": "It is your call now, and Bram is a good friend, so one mission feels harmless. But you already know how this kind of content lands in you, and one mission tends to become the whole night. Being free to choose is not the same as having a reason to.",
       "next": "Hand it back when the mission ends: “That one’s not good for me.” Then suggest something you can both enjoy for the rest of the night.",
       "close": "Freedom is choosing what is good for you."
      },
      "racing": {
       "label": "Say, “That one leaves me wound up for days. Want to run the racing one instead?”",
       "impact": "You set your own limit without commenting on Bram’s choice, which keeps the friendship easy. Offering an alternative keeps the night going. Proverbs puts guarding your heart above everything else, because everything you do flows out of it.",
       "next": "If he teases you, keep it light: “Not that one. Anything else is fair game.” Later, notice how your mood compares.",
       "close": "Guarding your heart is how you look after everything else."
      },
      "watch": {
       "label": "Pass on playing, but stay on the couch and watch Bram play it all night",
       "impact": "Setting a limit took self-awareness. But watching hours of it lets the same images in, just from the couch. And the night becomes the two of you side by side, not really together.",
       "next": "After a while, suggest a switch: “Want to play something two-player?” Or call it a night and make other plans.",
       "close": "Not playing is good. Not watching is even better."
      }
     }
    },
    "adult": {
     "title": "The game night offer",
     "place": "Bram’s den · Friday night",
     "text": "Your friend Bram has been raving about a new game known for brutal, graphic fights, and tonight at his place he hands you a controller. You know this kind of content stays with you. After a night of it, you sleep badly and snap at the people you love. “Just one mission,” he says. “Trust me.”",
     "ask": "Bram is holding out the controller. What do you do?",
     "talk": "How do you decide what to let into your mind when nobody else is deciding for you? What do you notice in yourself after certain games or shows?",
     "choices": {
      "onelevel": {
       "label": "Take the controller for one mission, since you’re an adult and it’s just a game",
       "impact": "You are an adult, and Bram is a friend you want to spend time with, so one mission feels harmless. But you already know how this content lands in you, and one mission easily becomes the evening. The people at home may feel it tomorrow more than you do.",
       "next": "Hand it back when the mission ends: “I’ll stop there. That kind of thing stays with me.” Then suggest something you can both enjoy.",
       "close": "Freedom is choosing what is good for you."
      },
      "racing": {
       "label": "Say, “That kind of game stays with me for days. Want to play the racing one instead?”",
       "impact": "You set your own limit without passing judgment on Bram’s taste, which keeps the friendship easy. Offering an alternative keeps the evening fun. Proverbs puts guarding your heart above all else, because everything you do flows from it, including how you treat people at home.",
       "next": "If he teases you, keep it light: “Not that one, anything else.” Then notice how you feel the next morning.",
       "close": "Guarding your heart is how you look after everything else."
      },
      "watch": {
       "label": "Pass on playing, but settle onto the couch and watch Bram play for hours",
       "impact": "Naming your limit took self-awareness. But watching for hours lets much of the same content in, just secondhand. And the evening turns into sitting side by side rather than really spending time together.",
       "next": "After a while, suggest a switch: “Want to play something two-player?” Or head home early and plan another night.",
       "close": "Not playing is good. Not watching is even better."
      }
     }
    }
   }
  },
  {
   "id": "heart-replay",
   "title": "Replaying her words",
   "place": "Backyard swing · evening",
   "verse": {
    "ref": "Hebrews 12:15",
    "usfm": "HEB.12.15"
   },
   "text": "At lunch, Leilani laughed and said your drawing looked “like a baby made it.” Now, on the backyard swing, you replay it for the hundredth time. Each replay stings a little more, and comebacks keep popping into your head.",
   "ask": "The sun is going down. What do you do with this?",
   "alt": "In a backyard at evening, you sit alone hugging your arms under a stormy cloud.",
   "talk": "Is there something someone said that you keep replaying? What helps you set it down?",
   "scene": {
    "bg": "dusk",
    "me": [
     "hurt",
     "hug"
    ],
    "them": [],
    "extra": "storm"
   },
   "choices": [
    {
     "id": "letgo",
     "kind": "strong",
     "act": "pray",
     "label": "Tell God how much it hurt, ask for help to let it go, and plan what to say to Leilani tomorrow",
     "impact": "Naming the hurt to God stops it from spinning around alone in your head. Planning a calm talk gives the feelings somewhere to go. Hebrews warns that a bitter root can grow from hurts we keep watering, and this stops the watering.",
     "next": "Tomorrow, try: “When you said that about my drawing, it really stung.” Then let her answer. If the thoughts loop again tonight, pray the same short prayer.",
     "close": "You can feel the hurt without feeding it."
    },
    {
     "id": "comeback",
     "kind": "risky",
     "act": "worry",
     "label": "Keep replaying it and plan the perfect comeback for tomorrow",
     "impact": "Wanting to stand up for yourself makes sense, because it really hurt. But every replay digs the sting in deeper, and a planned comeback usually starts a bigger fight. You could lose a whole evening and still feel worse.",
     "next": "Stop and name it: “I’m stuck on this.” Then tell God or someone at home what happened, and swap the comeback for one honest sentence.",
     "close": "Replaying a hurt makes it bigger, not smaller."
    },
    {
     "id": "book",
     "kind": "mixed",
     "act": "read",
     "label": "Go inside, bury yourself in a book, and tell yourself it doesn’t matter",
     "impact": "Choosing something good to think about is a real help, and a book gives your mind a rest. But telling yourself it doesn’t matter isn’t true, so the hurt may come back at bedtime. It still needs to be named somewhere.",
     "next": "After a chapter, tell Mom or God the real thing: “What Leilani said hurt.” Then go back to your book.",
     "close": "A break from a hurt is good. Naming it is better."
    }
   ],
   "levels": {
    "upper": {
     "text": "At lunch, Leilani laughed and said your drawing looked “like a baby made it.” Now you’re on the backyard swing, and you keep replaying it. Each time it stings more, and mean comebacks pop into your head.",
     "ask": "The sun is going down. What do you do?",
     "talk": "Do you ever replay something mean someone said? What helps you let it go?",
     "choices": {
      "letgo": {
       "label": "Tell God how much it hurt, ask for help, and plan what to say to Leilani",
       "impact": "Telling God stops the hurt from spinning in your head. Making a calm plan gives your feelings somewhere to go. That way the hurt doesn’t keep growing.",
       "next": "Tomorrow, say, “When you said that about my drawing, it hurt.” Then listen to her answer.",
       "close": "You can feel a hurt without feeding it."
      },
      "comeback": {
       "label": "Keep replaying it and plan a mean comeback for tomorrow",
       "impact": "It really hurt, so wanting to fight back makes sense. But each replay makes it sting more. A mean comeback might start a bigger fight.",
       "next": "Stop and say, “I’m stuck on this.” Then tell God or someone at home what happened.",
       "close": "Replaying a hurt makes it bigger."
      },
      "book": {
       "label": "Go read a book and tell yourself it doesn’t matter",
       "impact": "A book gives your mind a good rest. But it does matter, so the hurt may come back at bedtime. It still needs to be talked about.",
       "next": "After a chapter, tell Mom or God, “What Leilani said hurt.” Then keep reading.",
       "close": "A break is good. Talking about it is better."
      }
     }
    },
    "early": {
     "text": "At school, Leilani said your picture looks like a baby made it. Now you are on the swing at home. You keep thinking about it. You feel sad and mad.",
     "ask": "What do you do with the sad feeling?",
     "talk": "Has someone said something that hurt you? Who can you tell?",
     "choices": {
      "letgo": {
       "label": "Tell God it hurt and plan to talk to Leilani",
       "impact": "God hears you. Your sad feeling gets smaller. Now you know what to say tomorrow.",
       "next": "Tomorrow, say, “That hurt my feelings.”",
       "close": "You can tell God when you are hurt."
      },
      "comeback": {
       "label": "Keep thinking of mean things to say back",
       "impact": "You are hurt, so you want to get back at her. But thinking about it makes you feel worse. Mean words make a bigger fight.",
       "next": "Stop and tell someone at home, “Leilani hurt my feelings.”",
       "close": "Thinking about it a lot makes it bigger."
      },
      "book": {
       "label": "Go read a book and try to forget",
       "impact": "A book is a nice break. But the sad feeling may come back at bedtime. You still need to tell someone.",
       "next": "Read one story. Then tell Mom, “Leilani made me sad.”",
       "close": "Tell someone how you feel."
      }
     }
    },
    "high": {
     "title": "Replaying it",
     "place": "Back steps · evening",
     "text": "At lunch, Leilani joked in front of everyone that your art portfolio looked “like a middle school project.” People laughed, and you laughed too. Hours later, alone on the back steps, you’re still running it on a loop, each time adding a sharper comeback and a deeper sting.",
     "ask": "It’s getting dark. What do you do with this?",
     "talk": "Is there a comment you keep replaying long after it was said? What actually helps you put something like that down?",
     "choices": {
      "letgo": {
       "label": "Tell God exactly how much it stung, ask for help releasing it, and plan an honest word with Leilani",
       "impact": "Bringing the hurt to God gets it out of the closed loop in your head, and planning a calm conversation gives it somewhere real to go. Hebrews warns that a bitter root can grow from hurts we keep tending. This is how you stop tending it.",
       "next": "Tomorrow, try: “That comment about my portfolio stung more than I let on.” Then really listen. If the loop restarts tonight, pray the same short prayer.",
       "close": "You can feel a hurt without feeding it."
      },
      "comeback": {
       "label": "Keep replaying it and draft the sharp reply you’ll deliver tomorrow",
       "impact": "Wanting to defend yourself makes sense, because it was a real hit in front of people. But each replay drives the sting deeper, and a rehearsed comeback tends to escalate things. You could spend the whole evening on it and still feel worse.",
       "next": "Name what’s happening: “I’m looping.” Then tell God or someone you trust what was said, and trade the comeback for one honest sentence.",
       "close": "Rehearsing a hurt makes it bigger, not smaller."
      },
      "book": {
       "label": "Go inside, lose yourself in a novel, and tell yourself it’s not a big deal",
       "impact": "Giving your mind something good is a real help, and a story can break the loop. But insisting it’s not a big deal isn’t quite true, so the sting may come back at midnight. It still needs to be named somewhere.",
       "next": "After a chapter, say the real thing to God or a friend: “What Leilani said hurt.” Then go back to the book.",
       "close": "A break from a hurt is good. Naming it is better."
      }
     }
    },
    "adult": {
     "title": "Still stinging tonight",
     "place": "Back porch · evening",
     "text": "In today’s team meeting, your coworker Leilani called your proposal “cute, for a first try,” and a few people chuckled. Hours later, alone on the back porch, you’re still replaying it and drafting sharper replies each time. Your jaw has been tight all evening, and part of you is embarrassed it bothers you this much.",
     "ask": "The evening is slipping away. What do you do with this?",
     "talk": "Is there a remark you replay long after it was said? What actually helps you put something like that down?",
     "choices": {
      "letgo": {
       "label": "Tell God exactly how much it stung, ask for help releasing it, and plan a calm word with Leilani",
       "impact": "Bringing the hurt to God gets it out of the closed loop in your head, and planning a calm conversation gives it somewhere real to go. Hebrews warns that a bitter root can grow from hurts we keep tending. This is how you stop tending it.",
       "next": "Tomorrow, try: “That comment about my proposal landed harder than you may have meant.” Then listen. If the loop restarts tonight, pray the same short prayer.",
       "close": "You can feel a hurt without feeding it."
      },
      "comeback": {
       "label": "Keep replaying it and draft the pointed email you’ll send first thing in the morning",
       "impact": "Wanting to defend your work makes sense, since it was a real hit in front of colleagues. But each replay drives the sting deeper, and a reply written in this mood tends to escalate things. You could lose the whole evening and still feel worse.",
       "next": "Name what’s happening: “I’m looping.” Tell God or someone you trust what was said, and trade the email for one honest sentence in person.",
       "close": "Rehearsing a hurt makes it bigger, not smaller."
      },
      "book": {
       "label": "Go inside, lose yourself in a novel, and tell yourself it’s not worth thinking about",
       "impact": "Giving your mind something good is a real help, and a story can break the loop. But insisting it doesn’t matter isn’t quite true, so the sting may come back in the middle of the night. It still needs to be named somewhere.",
       "next": "After a chapter, say the real thing to God or a friend: “What Leilani said hurt.” Then go back to the book.",
       "close": "A break from a hurt is good. Naming it is better."
      }
     }
    }
   }
  },
  {
   "id": "heart-houserules",
   "title": "Different house rules",
   "place": "Cafeteria · lunch",
   "verse": {
    "ref": "Romans 14:13",
    "usfm": "ROM.14.13"
   },
   "text": "At lunch, Aisha is excitedly describing last night’s episode of a show your family decided to skip. She turns to you. “Wait, you’ve never watched it? Do your parents think it’s bad?” A couple of kids look up from their trays. Your ears get hot.",
   "ask": "Aisha is waiting for your answer. What do you do?",
   "alt": "In a cafeteria, a friend leans across the table with a curious look while you rub the back of your neck.",
   "talk": "How do you explain your family’s choices without making anyone feel judged? When has someone respected a choice of yours?",
   "scene": {
    "bg": "cafe",
    "me": [
     "embarrassed",
     "neck"
    ],
    "them": [
     [
      "k6",
      "curious",
      "half"
     ]
    ],
    "extra": "table"
   },
   "choices": [
    {
     "id": "junk",
     "kind": "risky",
     "act": "refuse",
     "label": "Say, “Yeah, it’s kind of trash. My family doesn’t watch stuff like that”",
     "impact": "Wanting to stand by your family makes sense, and you didn’t hide your choice. But calling it trash tells Aisha that she and her family are doing something wrong. She may feel judged and stop sharing things with you.",
     "next": "Try again: “Sorry, that came out wrong. It’s just not one we watch. What do you like about it?” A family choice doesn’t have to be a verdict on anyone.",
     "close": "You can hold your choice without putting down someone else’s."
    },
    {
     "id": "shrug",
     "kind": "mixed",
     "act": "ignore",
     "label": "Shrug, say “I don’t know,” and quickly change the subject",
     "impact": "Dodging the question avoids an awkward moment, and you didn’t put anyone down. But it hides something true about you, and Aisha may keep wondering. Next time it comes up, it may feel even harder to explain.",
     "next": "Come back to it: “Actually, my family just skips that one. It’s not about you.” Short and honest is enough.",
     "close": "Your family’s choices are nothing to hide."
    },
    {
     "id": "ours",
     "kind": "strong",
     "act": "honest",
     "label": "Say, “My family just skips that one. It’s not a judgment on you. What do you like about it?”",
     "impact": "You were honest about your family’s choice and clear that it isn’t a verdict on her. Asking what she likes shows real interest in Aisha. Romans tells believers to stop judging one another, and that includes over shows.",
     "next": "If someone teases you, smile and say, “Every family has its own rules.” Then keep the friendship the same as before.",
     "close": "Choosing differently is not the same as thinking you’re better."
    }
   ],
   "levels": {
    "upper": {
     "text": "At lunch, Aisha is talking about a show your family doesn’t watch. She turns to you. “You’ve never seen it? Do your parents think it’s bad?” Two other kids look up from their trays. Your ears get hot.",
     "ask": "Aisha is waiting for you to answer. What do you do?",
     "talk": "How can you share your family’s choices without making others feel bad?",
     "choices": {
      "junk": {
       "label": "Say, “It’s kind of trash. My family doesn’t watch stuff like that”",
       "impact": "You didn’t hide your choice. But calling it trash tells Aisha she is doing something wrong. She may feel judged and stop sharing things with you.",
       "next": "Try again: “Sorry, that came out wrong. We just don’t watch that one. What do you like about it?”",
       "close": "You can keep your choice without putting others down."
      },
      "shrug": {
       "label": "Shrug, say “I don’t know,” and change the subject",
       "impact": "Dodging avoids an awkward moment, and you didn’t put anyone down. But you hid something true about you. It may feel harder to explain next time.",
       "next": "Come back to it: “My family just skips that one. It’s not about you.”",
       "close": "Your family’s choices are nothing to hide."
      },
      "ours": {
       "label": "Say, “We just skip that one. It’s not about you. What do you like about it?”",
       "impact": "You were honest and kind at the same time. Aisha knows you are not judging her. The Bible says to stop judging each other.",
       "next": "If someone teases you, smile and say, “Every family has its own rules.”",
       "close": "Choosing differently does not make you better."
      }
     }
    },
    "early": {
     "text": "At lunch, Aisha talks about a show. Your family does not watch it. Aisha asks, “Does your mom think it is bad?” Your face feels hot.",
     "ask": "Aisha wants an answer. What do you do?",
     "talk": "What rules does your family have? How can you be kind about it?",
     "choices": {
      "junk": {
       "label": "Say, “That show is bad. We don’t watch bad stuff”",
       "impact": "You told the truth about your family. But now Aisha feels bad. She thinks you don’t like her.",
       "next": "Say sorry. Then say, “We just don’t watch it. What do you like?”",
       "close": "Be kind about other families."
      },
      "shrug": {
       "label": "Say, “I don’t know,” and talk about something else",
       "impact": "You were not mean. That is good. But you did not say the true thing. Aisha still wonders.",
       "next": "Say, “My family just doesn’t watch that one.”",
       "close": "You can tell the truth kindly."
      },
      "ours": {
       "label": "Say, “We don’t watch it. What do you like?”",
       "impact": "You told the truth. You were kind to Aisha. Now she knows you still like her.",
       "next": "If kids ask more, say, “Every family has rules.”",
       "close": "God wants us to be kind, not judge."
      }
     }
    },
    "high": {
     "text": "At lunch, Aisha is recapping the latest episode of a show half the school is watching, one your family decided to skip. She turns to you, half joking: “Wait, you’ve never seen it? Do you think we’re all corrupted or something?” A few people at the table look up, curious. Your ears heat up.",
     "ask": "The whole table is waiting. What do you do?",
     "talk": "How do you explain your convictions without implying anything about other people? When has someone respected a choice of yours they didn’t share?",
     "choices": {
      "junk": {
       "label": "Say, “Honestly, it’s kind of trash. I don’t get why people watch it”",
       "impact": "Standing by your choice instead of hiding it took some nerve. But calling it trash turns your conviction into a verdict on everyone at the table, Aisha included. People may hear judgment, and it can quietly cost you their trust.",
       "next": "Walk it back: “That came out wrong. It’s just not one I watch. What do you like about it?” A conviction doesn’t need to be a ruling on anyone.",
       "close": "You can hold your conviction without putting anyone down."
      },
      "shrug": {
       "label": "Laugh it off, say “I just never got around to it,” and steer the conversation elsewhere",
       "impact": "Deflecting avoids an awkward moment, and nobody feels judged. But it isn’t quite true, and it hides something real about you. The next time it comes up, explaining may feel even harder.",
       "next": "Find a quiet moment: “Actually, my family skips that one. It’s not about you at all.” Short and honest is enough.",
       "close": "Your convictions are nothing to hide."
      },
      "ours": {
       "label": "Say, “My family skips that one. It’s our call, not a judgment on anyone. What hooked you?”",
       "impact": "You were honest about your choice and clear that it isn’t a verdict on anyone, and asking what hooked her shows real interest. Romans urges believers to stop passing judgment on one another, and that applies to shows as much as anything.",
       "next": "If someone keeps pushing, keep it light: “Every family draws lines in different places.” Then let the conversation move on.",
       "close": "Choosing differently is not the same as thinking you’re better."
      }
     }
    },
    "adult": {
     "title": "Not on our list",
     "place": "Break room · lunch",
     "text": "In the break room, Aisha is recapping last night’s episode of a series the whole office is watching, one your household decided to skip. She turns to you, half teasing: “You’re not watching? Do you think we’re all corrupting ourselves?” A few coworkers look up, curious. Your face warms.",
     "ask": "The room is waiting for your answer. What do you do?",
     "talk": "How do you explain your convictions without implying anything about other people? When has someone respected a choice of yours they didn’t share?",
     "choices": {
      "junk": {
       "label": "Say, “Honestly, it’s kind of trash. I don’t know how people watch it”",
       "impact": "Owning your choice instead of hiding it takes some nerve. But calling it trash turns your conviction into a verdict on the room, Aisha included. Coworkers may hear judgment, and it can quietly cost you their trust and openness.",
       "next": "Walk it back: “That came out wrong. It’s just not for me. What do you like about it?” A conviction doesn’t need to be a ruling on anyone.",
       "close": "You can hold your conviction without putting anyone down."
      },
      "shrug": {
       "label": "Laugh, say “I just haven’t gotten to it yet,” and change the subject",
       "impact": "Deflecting avoids an awkward moment, and nobody feels judged. But it isn’t quite true, and it hides something real about you. The next time it comes up, explaining may feel even harder.",
       "next": "Find a quiet moment: “Actually, we skip that one at home. It’s not about anyone else.” Short and honest is enough.",
       "close": "Your convictions are nothing to hide."
      },
      "ours": {
       "label": "Say, “We just skip that one at home. It’s our call, not a judgment. What do you like about it?”",
       "impact": "You were honest about your choice and clear that it isn’t a verdict on anyone, and asking what she enjoys shows real interest in Aisha. Romans urges believers to stop passing judgment on one another, and that applies to entertainment as much as anything.",
       "next": "If someone keeps pushing, keep it light: “Every household draws lines in different places.” Then let the conversation move on.",
       "close": "Choosing differently is not the same as thinking you’re better."
      }
     }
    }
   }
  },
  {
   "id": "heart-roast",
   "title": "You sound like him",
   "place": "Kitchen · after school",
   "verse": {
    "ref": "Luke 6:45",
    "usfm": "LUK.6.45"
   },
   "text": "You’ve been bingeing videos from a host who roasts everyone. When your little sister Mei shows you her new cartwheel, you hear yourself say in his exact voice, “Bold choice. Wrong, but bold.” Mei’s smile drops. “You sound like that guy,” she says.",
   "ask": "Mei is standing there, waiting. What do you do?",
   "alt": "In a kitchen, your little sister stands looking hurt while you cover your mouth with your hand.",
   "talk": "Who or what have you been listening to a lot lately? Have you noticed it showing up in how you talk?",
   "scene": {
    "bg": "home",
    "me": [
     "regret",
     "mouthCover"
    ],
    "them": [
     [
      "k3",
      "hurt",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "relax",
     "kind": "risky",
     "act": "joke",
     "label": "Laugh and say, “Relax, it’s a joke. That’s just how he talks”",
     "impact": "You really were just copying, and it felt like a joke to you. But Mei only hears that her older sibling thinks her cartwheel is silly. And the more you watch, the more his voice may slip out of you.",
     "next": "Try again: “Sorry, that was mean. Show me one more time?” Then notice how much of his channel you’re watching.",
     "close": "What you watch most is what comes out most."
    },
    {
     "id": "sorry",
     "kind": "strong",
     "act": "kind",
     "label": "Say, “You’re right, that was mean. Sorry. Show me again?” Then take a break from his videos",
     "impact": "Owning it right away helps Mei feel safe with you again. Taking a break from the channel deals with where the words came from. Jesus said the mouth speaks what fills the heart, so changing what fills it really helps.",
     "next": "Watch Mei’s cartwheel and say one true, kind thing about it. For a week, swap his videos for something that makes you laugh without a target.",
     "close": "Change what goes in, and what comes out changes too."
    },
    {
     "id": "mumble",
     "kind": "mixed",
     "act": "phone",
     "label": "Mumble “sorry,” then go back to watching his videos in your room",
     "impact": "Saying sorry matters, and Mei heard it. But a mumble is hard to believe, and going right back to the same videos means the same voice will likely pop out again soon.",
     "next": "Go back and say it clearly, then watch her cartwheel. Ask yourself, “How do I talk after an hour of his videos?”",
     "close": "A sorry goes further when something changes."
    }
   ],
   "levels": {
    "upper": {
     "text": "You’ve been watching a funny host who makes fun of everyone. Your little sister Mei shows you her new cartwheel. You say, in his exact voice, “Bold choice. Wrong, but bold.” Mei’s smile drops. “You sound like that guy,” she says.",
     "ask": "Mei is waiting. What do you do?",
     "talk": "What have you been watching a lot lately? Does it show up in how you talk?",
     "choices": {
      "relax": {
       "label": "Laugh and say, “Relax, it’s a joke. That’s just how he talks”",
       "impact": "It felt like a joke to you. But Mei only heard that you think her cartwheel is silly. The more you watch, the more his words may slip out.",
       "next": "Say, “Sorry, that was mean. Show me again?” Then think about how much of his channel you watch.",
       "close": "What you watch most is what comes out most."
      },
      "sorry": {
       "label": "Say, “You’re right, that was mean. Sorry.” Then take a break from his videos",
       "impact": "Saying sorry right away helps Mei feel safe with you. Taking a break fixes where the words came from. Jesus said our mouths speak what fills our hearts.",
       "next": "Watch Mei’s cartwheel and say one kind, true thing. For a week, watch funny things that aren’t mean.",
       "close": "Change what goes in, and what comes out changes."
      },
      "mumble": {
       "label": "Mumble “sorry,” then go back to his videos in your room",
       "impact": "Saying sorry matters. But a mumble is hard to believe. And the same videos mean the same mean words may come out again.",
       "next": "Go back and say sorry clearly. Then watch her cartwheel and cheer for her.",
       "close": "A sorry means more when something changes."
      }
     }
    },
    "early": {
     "text": "You watch a funny show. The man on it says mean things. Your sister Mei shows you her cartwheel. You say, “That was silly,” just like him. Mei looks sad.",
     "ask": "Mei looks sad. What do you do?",
     "talk": "What shows do you watch a lot? Do they change how you talk?",
     "choices": {
      "relax": {
       "label": "Laugh and say, “It’s just a joke”",
       "impact": "It felt funny to you. But Mei feels sad. Mean words from a show hurt real people.",
       "next": "Say, “Sorry, Mei. Show me again?”",
       "close": "What you watch comes out in what you say."
      },
      "sorry": {
       "label": "Say sorry and pick a kinder show",
       "impact": "Mei feels better. You stop the mean words where they start. Your heart fills with good things.",
       "next": "Watch her cartwheel. Say, “You worked hard on that.”",
       "close": "Good things in, good things out."
      },
      "mumble": {
       "label": "Say a quick sorry and keep watching the show",
       "impact": "Saying sorry is good. But the mean show keeps going. More mean words may come out.",
       "next": "Say sorry slowly. Then pick a kind show to watch.",
       "close": "Kind shows help you talk kind."
      }
     }
    },
    "high": {
     "text": "For weeks a podcast host whose whole style is roasting people has been in your ears. When your younger sister Mei shows you the routine she’s practicing for a gymnastics showcase, you hear yourself say in his exact tone, “Bold choice. Wrong, but bold.” Her face falls. “You sound just like him.”",
     "ask": "Mei is still standing there. What do you do?",
     "talk": "Whose voice is in your ears most these days? Have you noticed it shaping how you talk, or how you see people?",
     "choices": {
      "relax": {
       "label": "Laugh and say, “Relax, it’s a bit. That’s just his humor”",
       "impact": "It really was a bit to you, and the host is genuinely funny. But Mei only hears what her older sibling thinks of something she worked hard on. And the more of him you take in, the more naturally his contempt may come out of you.",
       "next": "Reset: “Sorry, that was a cheap shot. Run it again for me?” Then take an honest look at how many hours of him you hear each week.",
       "close": "Whatever you listen to most ends up talking through you."
      },
      "sorry": {
       "label": "Say, “You’re right, that was mean. Sorry. Show me again?” Then take a real break from the podcast",
       "impact": "Owning it immediately helps Mei trust you again. Stepping away from the podcast deals with the source, not just the symptom. Jesus said the mouth speaks out of what fills the heart, so changing what fills it is real change.",
       "next": "Watch the routine and name one specific thing she does well. For a couple of weeks, swap the podcast for something funny without a target.",
       "close": "Change what goes in, and what comes out changes too."
      },
      "mumble": {
       "label": "Mutter a quick “sorry,” then put your earbuds back in and head upstairs",
       "impact": "Apologizing matters, and Mei heard it. But a muttered sorry is hard to trust, and going straight back to the same voice means the same tone will likely slip out again soon.",
       "next": "Go back and say it clearly, then watch her routine. Ask yourself honestly, “How do I talk after an hour of him?”",
       "close": "A sorry carries more weight when something changes."
      }
     }
    },
    "adult": {
     "title": "Sounding like the host",
     "place": "Kitchen · after work",
     "text": "On your commute you’ve been listening to a comedy podcast whose host roasts everyone. Tonight your daughter Mei shows you a cartwheel she’s practiced all week, and you hear yourself say in his exact tone, “Bold choice. Wrong, but bold.” Her face falls. “You sound like your podcast guy,” she says.",
     "ask": "Mei is still standing there. What do you do?",
     "talk": "Whose voice is in your ears most these days? Have you noticed it shaping how you talk to the people closest to you?",
     "choices": {
      "relax": {
       "label": "Laugh and say, “Relax, sweetheart, it’s a joke. That’s just how he talks”",
       "impact": "It really was a joke to you, and the host is genuinely funny. But Mei only hears what her parent thinks of something she worked hard on. And the more of him you take in, the more naturally his contempt may come out at home.",
       "next": "Reset: “Sorry, that was unkind. Show me again?” Then take an honest look at how many hours of him you hear each week.",
       "close": "Whatever you listen to most ends up talking through you."
      },
      "sorry": {
       "label": "Say, “You’re right, that was unkind. I’m sorry. Show me again?” Then take a break from the podcast",
       "impact": "Owning it immediately shows Mei that grown-ups repair too, and helps her trust you again. Stepping away from the podcast deals with the source, not just the symptom. Jesus said the mouth speaks out of what fills the heart, so changing what fills it is real change.",
       "next": "Watch the cartwheel and name one specific thing she does well. For a few weeks, swap the podcast for something funny without a target.",
       "close": "Change what goes in, and what comes out changes too."
      },
      "mumble": {
       "label": "Say a quick “sorry,” then go back to finishing the episode while you cook",
       "impact": "Apologizing matters, and Mei heard it. But a quick sorry is easy to doubt, and going straight back to the same voice means the same tone will likely slip out again. Children notice what changes and what doesn’t.",
       "next": "Turn it off, say sorry clearly, and watch her cartwheel. Ask yourself honestly, “How do I talk after an hour of him?”",
       "close": "A sorry carries more weight when something changes."
      }
     }
    }
   }
  },
  {
   "id": "heart-campfire",
   "title": "The campfire story",
   "place": "Grandma’s guest room · late night",
   "verse": {
    "ref": "Psalm 4:8",
    "usfm": "PSA.4.8"
   },
   "text": "At Grandma’s campfire tonight, your cousin Tariq told a creepy story about a face at the window. Now it’s late, the house is quiet, and you can’t stop picturing it. Every creak makes your heart jump. You can hear Grandma still up in the kitchen.",
   "ask": "It’s almost midnight. What do you do?",
   "alt": "In a dark bedroom, you hug your arms looking scared while your grandma stands nearby with a caring face.",
   "talk": "What do you do when a scary picture gets stuck in your head? Who helps you think about something else?",
   "adult": "grandma",
   "scene": {
    "bg": "room",
    "me": [
     "scared",
     "hug"
    ],
    "them": [
     [
      "grandma",
      "caring",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "replay",
     "kind": "risky",
     "act": "worry",
     "label": "Keep replaying the scariest part to prove to yourself it isn’t real",
     "impact": "Trying to face it alone makes sense, and you want to feel brave. But replaying a scary picture usually makes it sharper, not smaller. You could stay awake for hours with your heart pounding.",
     "next": "Stop and get up. Find Grandma and say, “I can’t stop thinking about Tariq’s story.” Saying it out loud often shrinks it.",
     "close": "Scary pictures grow in the dark and shrink when shared."
    },
    {
     "id": "blanket",
     "kind": "mixed",
     "act": "hide",
     "label": "Pull the blanket over your head and try hard not to think about it",
     "impact": "Hiding under the blanket feels safer, and trying not to think about it is a real effort. But telling your brain “don’t think about the face” often makes it think about the face more. You’re still alone with it.",
     "next": "Instead of pushing it away, put something good in its place. Pray a short prayer, or picture your favorite place. If it’s still there, go find Grandma.",
     "close": "It’s easier to replace a thought than to push it away."
    },
    {
     "id": "grandma",
     "kind": "strong",
     "act": "tell",
     "label": "Go find Grandma, tell her about the story, and ask her to pray with you",
     "impact": "Telling Grandma takes the story out of your head and into the light. She can remind you it was only a story and help you pick better thoughts. A psalm talks about lying down in peace because God keeps you safe.",
     "next": "Ask Grandma to help you name three good things from today. Next time a scary story starts, you can say, “Can we tell a funny one instead?”",
     "close": "You can lie down in peace because God is with you."
    }
   ],
   "levels": {
    "upper": {
     "text": "At Grandma’s campfire, your cousin Tariq told a creepy story about a face at the window. Now it’s late, and you can’t stop picturing it. Every creak makes you jump. You can hear Grandma in the kitchen.",
     "ask": "It’s almost midnight. What do you do?",
     "talk": "What do you do when a scary picture gets stuck in your head? Who helps you?",
     "choices": {
      "replay": {
       "label": "Keep replaying the scary part to prove it isn’t real",
       "impact": "Wanting to be brave makes sense. But replaying a scary picture makes it bigger, not smaller. You could stay awake for hours.",
       "next": "Get up and tell Grandma, “I can’t stop thinking about Tariq’s story.”",
       "close": "Scary pictures shrink when you share them."
      },
      "blanket": {
       "label": "Pull the blanket over your head and try not to think about it",
       "impact": "The blanket feels safer, and you are really trying. But telling your brain not to think about something can make it think about it more.",
       "next": "Put a good thought in its place. Pray, or picture your favorite place. Then find Grandma if you need her.",
       "close": "It’s easier to swap a thought than to push it away."
      },
      "grandma": {
       "label": "Find Grandma, tell her about the story, and ask her to pray with you",
       "impact": "Telling Grandma gets the story out of your head. She can help you think of better things. The Bible says you can lie down in peace because God keeps you safe.",
       "next": "Ask Grandma to help you name three good things from today. Then try to sleep.",
       "close": "You can rest in peace because God is with you."
      }
     }
    },
    "early": {
     "title": "The scary story",
     "place": "Grandma’s house · bedtime",
     "text": "At Grandma’s house, your cousin Tariq told a scary story. Now it is bedtime. You keep seeing the scary picture in your head. Grandma is in the kitchen.",
     "ask": "You can’t sleep. What do you do?",
     "talk": "What do you do when you feel scared at night?",
     "choices": {
      "replay": {
       "label": "Keep thinking about the scary part",
       "impact": "You want to be brave. But thinking about it makes it bigger. Now you can’t sleep.",
       "next": "Get up and tell Grandma, “I keep thinking about the story.”",
       "close": "Scary thoughts get smaller when you tell."
      },
      "blanket": {
       "label": "Hide under the blanket and try to forget",
       "impact": "The blanket feels safe. But the scary picture is still there. You are alone with it.",
       "next": "Think of a happy thing, like a puppy. Then go find Grandma.",
       "close": "Swap a scary thought for a happy one."
      },
      "grandma": {
       "label": "Go tell Grandma and pray together",
       "impact": "Grandma hugs you. You tell God about it together. The scary feeling gets smaller.",
       "next": "Ask Grandma to tell a happy story. Then go back to bed.",
       "close": "God is with you all night long."
      }
     }
    },
    "high": {
     "title": "The video after the bonfire",
     "text": "After the bonfire at Grandma’s, your cousin Tariq showed everyone an eerie video of a face appearing in a window, swearing it was real. Hours later you’re wide awake in the guest room, and your brain keeps playing it back. Every creak lands in your chest. Grandma is still up. You can hear her kettle.",
     "ask": "It’s past midnight. What do you do?",
     "talk": "What do you do when something you saw keeps replaying at night? Who do you let in on it, and what helps you turn your mind elsewhere?",
     "choices": {
      "replay": {
       "label": "Lie there analyzing every detail of it to convince yourself it’s fake",
       "impact": "Wanting to reason your way out of fear makes sense, and you may even be right that it’s fake. But running the images again keeps them sharp, and at night your mind rarely wins that argument. You could still be awake at three.",
       "next": "Stop the analysis. Get up and tell Grandma plainly, “That video got under my skin.” Saying it out loud often takes the charge out of it.",
       "close": "Fear grows in the dark and shrinks when shared."
      },
      "blanket": {
       "label": "Pull the covers up, put on white noise, and try to force your mind blank",
       "impact": "Shutting things out feels safer, and trying to calm yourself is a real effort. But forcing your mind blank usually backfires, because pushing a thought away keeps you thinking about it. You’re still alone with it.",
       "next": "Replace instead of resisting. Pray a short honest prayer, or walk through a favorite memory in detail. If it won’t let go, go find Grandma.",
       "close": "It’s easier to replace a thought than to push it away."
      },
      "grandma": {
       "label": "Go find Grandma, tell her the video rattled you, and ask her to pray with you",
       "impact": "Telling Grandma brings it out of your head and into a lit kitchen with someone who loves you. She can help you see it for what it is and steer your mind elsewhere. Psalm 4 speaks of lying down in peace because God keeps you safe.",
       "next": "Sit with her for ten minutes and talk about something good from the day. Next time, it’s fine to say, “I’m going to skip that video.”",
       "close": "You can lie down in peace because God is with you."
      }
     }
    },
    "adult": {
     "title": "Up too late reading",
     "text": "You’re staying a few nights at Grandma’s. After she went to bed, you spent two hours reading a long thread of eerie stories online. Now it’s past midnight, the old house creaks, and you can’t shake the images. Your heart jumps at every sound. You hear Grandma get up to make tea.",
     "ask": "It’s past midnight. What do you do?",
     "talk": "What do you do when something you read or watched keeps replaying at night? Who do you let in on it?",
     "choices": {
      "replay": {
       "label": "Lie awake going over the stories, trying to reason your way out of them",
       "impact": "Wanting to think your way out of fear makes sense, and the stories probably were made up. But reviewing them keeps the images sharp, and at midnight the mind rarely wins that argument. You could still be awake at three.",
       "next": "Stop the review. Go to the kitchen and tell Grandma plainly, “I read something that got under my skin.” Saying it aloud often takes the charge out of it.",
       "close": "Fear grows in the dark and shrinks when shared."
      },
      "blanket": {
       "label": "Pull the covers up, put on white noise, and try to force your mind blank",
       "impact": "Shutting things out feels safer, and trying to calm yourself is a real effort. But forcing your mind blank usually backfires, because pushing a thought away keeps you thinking about it. You’re still alone with it.",
       "next": "Replace instead of resisting. Pray a short honest prayer, or walk through a favorite memory in detail. If it won’t let go, join Grandma.",
       "close": "It’s easier to replace a thought than to push it away."
      },
      "grandma": {
       "label": "Join Grandma in the kitchen, admit what you read, and ask her to pray with you",
       "impact": "It may feel odd for an adult to admit this, but naming it to someone who loves you brings it into the light. Grandma has known plenty of sleepless nights and can steer your mind elsewhere. Psalm 4 speaks of lying down in peace because God keeps you safe.",
       "next": "Sit with her over tea and talk about something good. Tomorrow night, choose what you read before bed with your sleep in mind.",
       "close": "You can lie down in peace because God is with you."
      }
     }
    }
   }
  },
  {
   "id": "heart-tworows",
   "title": "Two rows ahead",
   "place": "Church · Sunday sermon",
   "verse": {
    "ref": "Matthew 7:3–5",
    "usfm": "MAT.7.3-5"
   },
   "text": "During the sermon, Oskar, two rows ahead, is scrolling on his phone. You start keeping score in your head: three yawns, zero looks at the pastor. Your friend Wren follows your gaze and smirks. Then it hits you that you haven’t heard a word of the sermon either.",
   "ask": "Wren leans over to whisper. What do you do?",
   "alt": "In a church, a teen looks down at his phone while a friend beside you glances over curiously and you sit with your arms crossed.",
   "talk": "When have you caught yourself judging someone while missing something yourself? What helps you turn your attention back?",
   "scene": {
    "bg": "church",
    "me": [
     "annoyed",
     "crossed"
    ],
    "them": [
     [
      "k11",
      "neutral",
      "phone",
      "phone"
     ],
     [
      "k8",
      "curious",
      "down"
     ]
    ]
   },
   "choices": [
    {
     "id": "plank",
     "kind": "strong",
     "act": "pray",
     "label": "Silently pray, “God, help me listen, and bless Oskar,” then turn back to the sermon",
     "impact": "Jesus talked about spotting a speck in someone’s eye while missing the plank in your own, and you just caught yourself doing that. Praying for Oskar turns a score sheet into care, and listening again means you get something from the morning too.",
     "next": "After church, say hi to Oskar like you would anyone. If Wren brings it up, try, “I was distracted too, honestly.”",
     "close": "Watch your own heart before you grade someone else’s."
    },
    {
     "id": "eyes",
     "kind": "mixed",
     "act": "ignore",
     "label": "Stop looking at Oskar and stare at your bulletin for the rest of the service",
     "impact": "Looking away stops the score keeping, and that is a real step. But the judging thoughts are still running underneath, and staring at the bulletin isn’t really listening either. Wren is still waiting to share the joke.",
     "next": "Name it to God in one line: “I was judging him. Help me listen now.” Then listen for one thing from the sermon to remember.",
     "close": "Looking away is a start. Turning your heart is the rest."
    },
    {
     "id": "whisper",
     "kind": "risky",
     "act": "joke",
     "label": "Whisper to Wren, “Some people come to church just to check their phones”",
     "impact": "It’s easy to notice someone else slipping, and a whispered joke feels harmless. But it turns Oskar into a punchline, and now you and Wren are missing the sermon too. You don’t know what Oskar’s week has been like.",
     "next": "Whisper instead, “Actually, I wasn’t listening either.” Then pray for Oskar and listen for one thing to take home.",
     "close": "Judging someone is easy. Seeing your own stuff is harder."
    }
   ],
   "levels": {
    "upper": {
     "text": "During church, Oskar, two rows ahead, is on his phone. You start counting in your head: three yawns, and he never looks up. Your friend Wren sees you watching and smirks. Then you notice you haven’t heard the sermon either.",
     "ask": "Wren leans over to whisper. What do you do?",
     "talk": "Have you ever judged someone and then noticed you were doing the same thing?",
     "choices": {
      "plank": {
       "label": "Pray, “God, help me listen, and bless Oskar,” then listen again",
       "impact": "Jesus said to see the log in your own eye before the speck in someone else’s. Praying for Oskar turns judging into caring. Now you can listen too.",
       "next": "After church, say hi to Oskar. If Wren brings it up, say, “I wasn’t listening either.”",
       "close": "Check your own heart before you judge someone else."
      },
      "eyes": {
       "label": "Stop looking at Oskar and stare at your bulletin",
       "impact": "Looking away stops the counting, and that is a good start. But the judging thoughts are still there. And staring at the bulletin isn’t listening either.",
       "next": "Tell God, “I was judging him. Help me listen now.” Then find one thing to remember.",
       "close": "Looking away is a start. A kind heart is the rest."
      },
      "whisper": {
       "label": "Whisper to Wren, “Some people just come to play on their phones”",
       "impact": "Noticing someone else is easy, and a whisper feels small. But it makes fun of Oskar, and you and Wren miss the sermon too. You don’t know about his week.",
       "next": "Whisper, “Actually, I wasn’t listening either.” Then pray for Oskar.",
       "close": "It is easy to judge and hard to see yourself."
      }
     }
    },
    "early": {
     "text": "At church, a big kid named Oskar plays on his phone. You think, “He should be listening.” Your friend Wren giggles. But you are not listening either.",
     "ask": "Wren wants to whisper. What do you do?",
     "talk": "Have you ever said someone was wrong, then did it too?",
     "choices": {
      "plank": {
       "label": "Pray for Oskar, then listen again",
       "impact": "You stop judging Oskar. You pray for him instead. Now you can hear about God too.",
       "next": "After church, say hi to Oskar. Smile at him.",
       "close": "Look at your own heart first."
      },
      "eyes": {
       "label": "Look away and count the windows",
       "impact": "You stop looking at Oskar. That is good. But you still are not listening.",
       "next": "Tell God, “Help me listen.” Then listen for one thing.",
       "close": "Listening is part of church."
      },
      "whisper": {
       "label": "Whisper, “Oskar isn’t even listening”",
       "impact": "It is easy to see what others do. But whispering makes fun of Oskar. And you miss church too.",
       "next": "Say, “I wasn’t listening either.” Then pray for Oskar.",
       "close": "Jesus says look at your own heart first."
      }
     }
    },
    "high": {
     "place": "Church · Sunday service",
     "text": "Two rows ahead, Oskar from youth group has been scrolling through the whole sermon. You’ve been building a quiet case against him: never sings, always leaves early, always on that phone. Wren catches you staring and smirks. Then it dawns on you that you can’t name a single point the pastor made.",
     "ask": "Wren leans over to whisper. What do you do?",
     "talk": "When have you caught yourself building a case against someone while missing something yourself? What turns your attention back?",
     "choices": {
      "plank": {
       "label": "Silently pray, “God, I’ve been judging instead of listening. Bless Oskar,” and tune back in",
       "impact": "Jesus’ picture of the speck and the plank fits exactly: you were grading Oskar’s attention while yours was gone. Praying for him turns a case file into care. You don’t know what his week looks like, and tuning back in means the morning isn’t lost for you either.",
       "next": "After the service, greet Oskar like you would anyone. If Wren brings it up, try, “Honestly, I wasn’t listening either.”",
       "close": "Watch your own heart before you grade someone else’s."
      },
      "eyes": {
       "label": "Stop watching Oskar and fix your eyes on the bulletin for the rest of the service",
       "impact": "Looking away ends the score keeping, and that is a real step. But the verdict is still running underneath, and staring at the bulletin isn’t listening either. Wren is still waiting to share the joke.",
       "next": "Name it to God in one line: “I’ve been judging him. Help me hear something now.” Then listen for one point you can repeat later.",
       "close": "Looking away is a start. Turning your heart is the rest."
      },
      "whisper": {
       "label": "Whisper to Wren, “Some people really just come to check their phones”",
       "impact": "Someone else’s distraction is easy to spot, and a whispered aside feels harmless. But it makes Oskar the punchline, and now two of you have missed the sermon. You also have no idea what he might be carrying this week.",
       "next": "Whisper instead, “Actually, I haven’t heard a word either.” Then pray for Oskar and listen for one thing to take home.",
       "close": "Judging someone is easy. Seeing your own stuff is harder."
      }
     }
    },
    "adult": {
     "title": "The row ahead",
     "place": "Church · Sunday service",
     "text": "Two rows ahead, a teenager named Oskar has been scrolling through the whole sermon. You’ve been quietly composing thoughts about young people today: no focus, always on that phone. Your friend Wren follows your gaze and raises an eyebrow. Then it dawns on you that you couldn’t name a single point the pastor has made.",
     "ask": "Wren leans over to whisper. What do you do?",
     "talk": "When have you caught yourself judging someone while missing something yourself? What turns your attention back?",
     "choices": {
      "plank": {
       "label": "Silently pray, “Lord, I’ve been judging instead of listening. Bless Oskar,” and tune back in",
       "impact": "Jesus’ picture of the speck and the plank fits: you were grading a teenager’s attention while yours was elsewhere. Praying for him turns a verdict into care. You don’t know what his week has held, and tuning back in means the morning isn’t lost for you either.",
       "next": "After the service, greet Oskar warmly, the way you’d hope an adult greeted you at his age. If Wren brings it up, try, “Honestly, I wasn’t listening either.”",
       "close": "Watch your own heart before you grade someone else’s."
      },
      "eyes": {
       "label": "Stop watching Oskar and keep your eyes on the bulletin for the rest of the service",
       "impact": "Looking away ends the score keeping, and that is a real step. But the verdict is still running underneath, and reading the bulletin isn’t listening either. Wren is still waiting to share the joke.",
       "next": "Name it to God in one line: “I’ve been judging him. Help me hear something now.” Then listen for one point you can carry into the week.",
       "close": "Looking away is a start. Turning your heart is the rest."
      },
      "whisper": {
       "label": "Lean over and murmur to Wren, “That’s the trouble with kids these days”",
       "impact": "Someone else’s distraction is easy to spot, and a murmured aside feels harmless between friends. But it makes a teenager the punchline, and now two adults have missed the sermon. You also have no idea what he might be carrying this week.",
       "next": "Murmur instead, “Actually, I haven’t heard a word either.” Then pray for Oskar and listen for one thing to take home.",
       "close": "Judging someone is easy. Seeing your own stuff is harder."
      }
     }
    }
   }
  },
  {
   "id": "heart-backseat",
   "title": "The clip in the back seat",
   "place": "Back seat of Mom’s car · Saturday",
   "verse": {
    "ref": "Genesis 1:27",
    "usfm": "GEN.1.27"
   },
   "text": "In the back seat, your cousin Amara is showing you funny clips on her phone. The next one is a guy mocking the way some people stutter, and Amara is cracking up. Your friend Rafael stutters. Your stomach drops, even though part of you wants to laugh too.",
   "ask": "Amara hits replay. What do you do?",
   "alt": "In the back seat of a car, your cousin laughs hard at her phone while you sit tense beside her.",
   "talk": "Have you ever laughed at something and later felt bad about it? What makes a joke fun for everyone?",
   "scene": {
    "bg": "plain",
    "me": [
     "uneasy",
     "tense"
    ],
    "them": [
     [
      "k7",
      "laugh",
      "phone",
      "phone"
     ]
    ],
    "extra": "ha"
   },
   "choices": [
    {
     "id": "quiet",
     "kind": "mixed",
     "act": "silent",
     "label": "Don’t laugh, but say nothing and look out the window until it’s over",
     "impact": "Not laughing is a real choice, and it took some self-control. But Amara doesn’t know why you went quiet, so she may line up more clips like it. The picture of Rafael being laughed at stays in your head too.",
     "next": "Say something short: “That one’s not funny to me. My friend talks like that.” Then ask for her funniest animal clip.",
     "close": "Not laughing is good. Saying why helps even more."
    },
    {
     "id": "laugh",
     "kind": "risky",
     "act": "giveIn",
     "label": "Laugh along with Amara and ask her to send it to you",
     "impact": "Amara is fun, and laughing with her feels good. But clips like that teach your brain to see people like Rafael as a joke. Sending it on spreads the laugh to people who might use it on him.",
     "next": "Don’t send it. Say, “Actually, I don’t want that one. Rafael talks like that.” If it already went, delete it.",
     "close": "Every person you laugh at was made by God."
    },
    {
     "id": "skip",
     "kind": "strong",
     "act": "calm",
     "label": "Say, “Can we skip that one? My friend Rafael stutters, and he’s funnier than that guy”",
     "impact": "You said it calmly, without making Amara feel like a bad person. Mentioning Rafael turns a joke into a real person she can picture. Genesis says every person is made in God’s image, and that includes people who talk differently.",
     "next": "Hand the phone back with a smile: “Show me your best animal one.” The fun keeps going, just without a target.",
     "close": "Every person is made in God’s image, so nobody is a punchline."
    }
   ],
   "levels": {
    "upper": {
     "text": "In the back seat, your cousin Amara shows you funny clips on her phone. In the next one, a man makes fun of how some people stutter. Amara laughs hard. Your friend Rafael stutters. Your stomach drops, but part of you wants to laugh too.",
     "ask": "Amara plays it again. What do you do?",
     "talk": "Have you ever laughed at something and felt bad later? What makes a joke fun for everyone?",
     "choices": {
      "quiet": {
       "label": "Don’t laugh, but say nothing and look out the window",
       "impact": "Not laughing took self-control. But Amara doesn’t know why you went quiet. She may show you more clips like it.",
       "next": "Say, “That one isn’t funny to me. My friend talks like that.” Then ask for an animal clip.",
       "close": "Not laughing is good. Saying why is even better."
      },
      "laugh": {
       "label": "Laugh along with Amara and ask her to send it to you",
       "impact": "Laughing with Amara feels good. But clips like that teach your brain to see people like Rafael as a joke. Sending it could spread it to kids who tease him.",
       "next": "Don’t send it. Say, “I don’t want that one. Rafael talks like that.”",
       "close": "Every person you laugh at was made by God."
      },
      "skip": {
       "label": "Say, “Can we skip that one? My friend Rafael stutters”",
       "impact": "You said it calmly and didn’t make Amara feel bad. Now she pictures a real person. The Bible says every person is made in God’s image.",
       "next": "Smile and say, “Show me your best animal one.” The fun can keep going.",
       "close": "People made by God are never a joke."
      }
     }
    },
    "early": {
     "text": "Your cousin Amara shows you a video in the car. A man in it makes fun of how some people talk. Amara laughs. Your friend Rafael talks like that.",
     "ask": "Amara plays it again. What do you do?",
     "talk": "Have you seen a video that made fun of someone? What did you do?",
     "choices": {
      "quiet": {
       "label": "Don’t laugh, and look out the window",
       "impact": "You did not laugh. That is good. But Amara does not know why. She may show more like it.",
       "next": "Say, “That is not funny to me. My friend talks like that.”",
       "close": "You can tell why you don’t laugh."
      },
      "laugh": {
       "label": "Laugh with Amara and watch it again",
       "impact": "Laughing with Amara is fun. But the video makes fun of kids like Rafael. That is not kind.",
       "next": "Say, “Let’s stop. My friend Rafael talks like that.”",
       "close": "God made every person. Nobody is a joke."
      },
      "skip": {
       "label": "Say, “Please skip it. My friend talks like that”",
       "impact": "You were kind and calm. Now Amara thinks about Rafael. God made every person, and God loves them.",
       "next": "Say, “Show me a funny animal one.” Then laugh together.",
       "close": "God made every person special."
      }
     }
    },
    "high": {
     "place": "Back seat · drive home",
     "text": "On the drive home, your cousin Amara is showing you clips in the back seat. The next is a comedian doing an exaggerated impression of someone who stutters, and Amara is wheezing with laughter. Your friend Rafael stutters. Your stomach tightens, even as a laugh rises in your throat.",
     "ask": "Amara hits replay. What do you do?",
     "talk": "What have you laughed at that you later wished you hadn’t? What makes humor work without a target?",
     "choices": {
      "quiet": {
       "label": "Hold back the laugh, say nothing, and stare out the window until it ends",
       "impact": "Not laughing took real self-control. But silence gives Amara nothing to go on, so she may line up more clips like it. And the picture of Rafael as the punchline still lands in your head.",
       "next": "Say it briefly: “That one isn’t funny to me. A good friend of mine stutters.” Then ask for something else she loves.",
       "close": "Not laughing is good. Saying why helps even more."
      },
      "laugh": {
       "label": "Laugh along and ask Amara to send it to you",
       "impact": "Amara is fun, and the timing really is good. But humor like that trains you to see people like Rafael as material. Forwarding it spreads it to people who may not treat it as harmlessly as you think.",
       "next": "Don’t forward it. Say, “Actually, skip sending that. A friend of mine stutters.” If it already went, delete it.",
       "close": "Every person you laugh at was made by God."
      },
      "skip": {
       "label": "Say, “Can we skip that one? My friend Rafael stutters, and he’s funnier than that guy”",
       "impact": "You said it calmly without making Amara feel like a bad person, and naming Rafael turns a bit into a real person. Genesis says every human being is made in God’s image, including everyone who speaks differently. Humor can stay sharp without aiming there.",
       "next": "Hand the phone back with a grin: “Okay, show me the best thing you’ve got.” The fun keeps going, just without a target.",
       "close": "Every person carries God’s image, so nobody is a punchline."
      }
     }
    },
    "adult": {
     "title": "Waiting in the car",
     "place": "Parked car · Saturday errand",
     "text": "You and your cousin Amara are waiting in the car while Mom runs into the pharmacy. Amara turns her phone toward you: a comedian doing an exaggerated impression of someone who stutters. She’s wheezing with laughter. Your coworker and friend Rafael stutters. Your stomach tightens, even as a laugh rises in your throat.",
     "ask": "Amara hits replay. What do you do?",
     "talk": "What have you laughed at that you later wished you hadn’t? What makes humor work without a target?",
     "choices": {
      "quiet": {
       "label": "Hold back the laugh, say nothing, and look out the window until it ends",
       "impact": "Not laughing took real self-control. But silence gives Amara nothing to go on, so she may line up more clips like it. And the picture of Rafael as the punchline still lands in your head.",
       "next": "Say it briefly: “That one isn’t funny to me. A friend of mine stutters.” Then ask about something else she enjoys.",
       "close": "Not laughing is good. Saying why helps even more."
      },
      "laugh": {
       "label": "Laugh along and ask Amara to send it to you",
       "impact": "Amara is fun, and the timing really is good. But humor like that trains you to see people like Rafael as material. Forwarding it spreads it to people who may not treat it as harmlessly as you think, perhaps even at your workplace.",
       "next": "Don’t forward it. Say, “Actually, skip sending that. A friend of mine stutters.” If it already went, delete it.",
       "close": "Every person you laugh at was made by God."
      },
      "skip": {
       "label": "Say, “Can we skip that one? My friend Rafael stutters, and he’s funnier than that guy”",
       "impact": "You said it calmly without making Amara feel like a bad person, and naming Rafael turns a bit into a real person. Genesis says every human being is made in God’s image, including everyone who speaks differently. Humor can stay sharp without aiming there.",
       "next": "Hand the phone back with a smile: “Okay, show me the best thing you’ve got.” The fun keeps going, just without a target.",
       "close": "Every person carries God’s image, so nobody is a punchline."
      }
     }
    }
   }
  }
 ]
});
