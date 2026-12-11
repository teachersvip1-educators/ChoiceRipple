/* ChoiceLabs — Digital choices and social media (Everyday Life): more scenarios. The first four are in js/data.js.
   Each scenario is written for middle school, and carries its `levels`: the wording for the other grade levels.
   Plain JSON inside the brackets. After changing anything here, run: node tools/check-packs.js digital */
CRData.pack({
 "topic": "digital",
 "scenarios": [
  {
   "id": "digital-coins",
   "title": "Free coins, just log in",
   "place": "Home · gaming after dinner",
   "text": "A message pops up in your game: “Congrats! You’ve been picked for 10,000 free coins! Log in on this page in the next 10 minutes to claim them.” The page looks just like the game. It asks for your password and a parent’s card “to confirm your age.”",
   "ask": "The timer is counting down. What do you do?",
   "alt": "At home, you hold a game controller and stare at the screen, confused, while a bright warning mark flashes beside you.",
   "talk": "What are some signs a message is trying to trick you? Why do tricks like this so often use a timer?",
   "adult": "dad",
   "scene": {
    "bg": "home",
    "me": [
     "confused",
     "hold",
     "controller"
    ],
    "extra": "!"
   },
   "choices": [
    {
     "id": "login",
     "kind": "risky",
     "act": "giveIn",
     "label": "Type in your password quickly before the timer runs out",
     "impact": "Free coins and a ticking clock are exactly how scams work. They rush you so you don’t stop to think. Once someone has your password, they can take your account and your items, and maybe a parent’s card.",
     "next": "If you already typed it, tell a parent right away. Change your password together and let them check the card.",
     "close": "When a message rushes you, that’s your signal to slow down."
    },
    {
     "id": "tell",
     "kind": "strong",
     "act": "tell",
     "label": "Don’t click anything. Show a parent the message and report it in the game",
     "impact": "Real games never ask for your password or a card on a pop-up page. Showing a parent means a grown-up can check it, report it, and help you lock down your account. You only lose a fake offer.",
     "next": "Together, turn on extra login protection if your game has it. Make a family rule: no passwords on pop-ups, ever.",
     "close": "Nothing that’s really free needs your password."
    },
    {
     "id": "shut",
     "kind": "mixed",
     "act": "ignore",
     "label": "Close the page and keep playing without telling anyone",
     "impact": "Closing it was smart, and your account is safe for now. But scams often come back in new forms, and friends playing the same game might fall for it. A grown-up can help you report it.",
     "next": "Tell a parent what popped up, and use the game’s report button so it gets taken down.",
     "close": "Spotting a trick is great. Telling someone helps stop it."
    }
   ],
   "levels": {
    "upper": {
     "text": "A message pops up in your game. “You won 10,000 free coins! Log in here in the next 10 minutes to get them!” The page looks just like the game. It asks for your password and a parent’s card number.",
     "ask": "A timer is counting down. What do you do?",
     "talk": "What are some signs that a message is a trick? Why do tricks use a timer?",
     "choices": {
      "login": {
       "label": "Type in your password fast before time runs out",
       "impact": "Free stuff and a timer are how tricks work. They rush you so you don’t think. Someone with your password can take your account and your stuff.",
       "next": "If you typed it, tell a parent right away. Change your password together.",
       "close": "When a message rushes you, slow down."
      },
      "tell": {
       "label": "Don’t click. Show a parent and report the message",
       "impact": "Real games don’t ask for your password on a pop-up. A parent can check it and help you report it. You only lose a fake prize.",
       "next": "With your parent, make a rule: never type a password into a pop-up.",
       "close": "Real free stuff doesn’t need your password."
      },
      "shut": {
       "label": "Close it and keep playing without telling anyone",
       "impact": "Closing it was smart, and your account is safe. But the trick may pop up again, and your friends might fall for it.",
       "next": "Tell a parent what you saw. Use the game’s report button.",
       "close": "Spotting a trick is great. Telling helps stop it."
      }
     }
    },
    "early": {
     "text": "You are playing a game. A box pops up. It says, “You won free coins! Type your password now!” A clock is counting down.",
     "ask": "The clock is ticking. What do you do?",
     "talk": "Who can you ask when something online seems strange?",
     "choices": {
      "login": {
       "label": "Type your password fast",
       "impact": "This is a trick. Now someone else can get into your game. They can take your stuff.",
       "next": "Tell your grown-up right away. They can help fix it.",
       "close": "Never share your password."
      },
      "tell": {
       "label": "Stop and show your grown-up",
       "impact": "Great choice. Your grown-up can tell it is a trick. Your game is safe.",
       "next": "Your grown-up can help you report it.",
       "close": "Ask a grown-up before you click."
      },
      "shut": {
       "label": "Close it and keep playing",
       "impact": "Good job not clicking. But the trick may come back. A grown-up should know.",
       "next": "Tell your grown-up what popped up.",
       "close": "Telling a grown-up keeps everyone safe."
      }
     }
    }
   }
  },
  {
   "id": "digital-code",
   "title": "Send me the code",
   "place": "Your room · Saturday morning",
   "text": "A message comes from Maya’s account: “Hey!! I got locked out. I accidentally sent a code to your phone. Can you send it back? Super quick pls.” A second later, a text with a six-digit code arrives. Maya never types like that.",
   "ask": "The message says to hurry. What do you do?",
   "alt": "In your bedroom, you hold your phone and frown at the screen, unsure, while a chat bubble pops up beside you.",
   "talk": "How can you check if a message really comes from your friend? What would you do if a friend’s account got taken?",
   "adult": "mom",
   "scene": {
    "bg": "room",
    "me": [
     "uneasy",
     "phone",
     "phone"
    ],
    "extra": "chat"
   },
   "choices": [
    {
     "id": "ignore",
     "kind": "mixed",
     "act": "ignore",
     "label": "Ignore the message and delete the code",
     "impact": "Not sending the code kept your account safe, and that’s the most important part. But if someone really took Maya’s account, they may try the same trick on your other friends next.",
     "next": "Let Maya know in person or with a call: “Your account sent me something weird.” Then tell a parent.",
     "close": "Keeping yourself safe is step one. Warning others is step two."
    },
    {
     "id": "send",
     "kind": "risky",
     "act": "phone",
     "label": "Send the code. Maya’s your friend, and she needs help",
     "impact": "Wanting to help a friend is kind. But a code sent to your phone is a key to your own account. Whoever is using Maya’s account can now get into yours and send all your friends the same trick.",
     "next": "Tell a parent right away and change your password together. Let Maya know her account may have been taken.",
     "close": "Codes sent to you are only for you, even if a friend asks."
    },
    {
     "id": "check",
     "kind": "strong",
     "act": "ask",
     "label": "Don’t send it. Call or text Maya another way to check, and show a parent",
     "impact": "Checking another way catches the trick, because the real Maya can tell you if her account was taken. Your account stays yours, and a parent can help you report the fake messages.",
     "next": "If Maya’s account was taken, help her tell a parent and report it. Warn your friends not to send any codes.",
     "close": "When something feels off, check another way before you act."
    }
   ],
   "levels": {
    "upper": {
     "text": "A message comes from Maya’s account. “Hey!! I got locked out. I sent a code to your phone by mistake. Can u send it back? Quick pls.” Then a text with a code shows up. Maya never writes like that.",
     "ask": "The message says to hurry. What do you do?",
     "talk": "How can you check if a message is really from your friend?",
     "choices": {
      "ignore": {
       "label": "Ignore the message and delete the code",
       "impact": "Not sending the code kept your account safe. That is the most important part. But if someone took Maya’s account, they may trick other friends next.",
       "next": "Tell Maya in person or on a call that her account sent something weird. Then tell a parent.",
       "close": "Keep yourself safe, then help warn others."
      },
      "send": {
       "label": "Send the code. Maya is your friend",
       "impact": "Wanting to help a friend is kind. But a code sent to your phone is like a key to your account. Whoever has Maya’s account can now get into yours.",
       "next": "Tell a parent right away. Change your password together. Tell Maya her account was taken.",
       "close": "A code sent to you is only for you."
      },
      "check": {
       "label": "Don’t send it. Call Maya to check, and show a parent",
       "impact": "Calling Maya helps you find out the truth. Your account stays safe. A parent can help you report the fake messages.",
       "next": "If someone took Maya’s account, help her tell a parent. Tell your friends not to send any codes.",
       "close": "When something feels wrong, check another way."
      }
     }
    },
    "early": {
     "text": "You get a message from Maya’s game account. It says, “Send me the secret code on your screen. Hurry!” Maya does not talk like that.",
     "ask": "The message says hurry. What do you do?",
     "talk": "What can you do when a message feels strange?",
     "choices": {
      "ignore": {
       "label": "Do not answer the message",
       "impact": "Good job. Your secret code is safe. But Maya might need help too.",
       "next": "Tell your grown-up about the strange message.",
       "close": "Tell a grown-up about strange messages."
      },
      "send": {
       "label": "Send the code to help Maya",
       "impact": "You wanted to help. But it might not be Maya. Now someone could get into your account.",
       "next": "Tell your grown-up right away. They can help fix it.",
       "close": "Secret codes are only for you."
      },
      "check": {
       "label": "Show your grown-up the message",
       "impact": "Great choice. Your grown-up can check with Maya. Your code stays safe.",
       "next": "Your grown-up can help Maya’s family know too.",
       "close": "When it feels strange, ask a grown-up."
      }
     }
    }
   }
  }
 ]
});
