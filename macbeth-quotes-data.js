/* Shared content from the current Macbeth Quote Constellation. */
const characters = [
  {
    id: 'lady', title: 'Lady Macbeth',
    traits: 'Ambitious · Persuasive · Commanding · Guilt-ridden',
    bio: 'Lady Macbeth is Macbeth’s wife and the driving force behind their plan to kill Duncan. As Macbeth takes power into his own hands, she grows isolated and is overwhelmed by guilt.',
    relationships: [['macbeth', 'She pushes him to kill Duncan. Once king, he plans Banquo’s murder without her.'], ['duncan', 'She welcomes him as a guest while plotting his murder.'], ['doctor', 'He witnesses the guilt that she had kept private.']],
    story: [
      ['1.5', 'She reads Macbeth’s letter and prepares for Duncan’s visit.'],
      ['2.2', 'She returns the daggers to Duncan’s chamber and tells Macbeth to wash his hands.'],
      ['3.2', 'Macbeth keeps his plan to kill Banquo from her.'],
      ['3.4', 'She tries to explain Macbeth’s behaviour at the banquet.'],
      ['5.1', 'The Doctor and Gentlewoman watch her sleepwalk.'],
    ],
  },
  {
    id: 'macbeth', title: 'Macbeth',
    traits: 'Brave · Ambitious · Insecure · Ruthless',
    bio: 'Macbeth is a Scottish general whose ambition leads him to murder King Duncan and take the throne. Fear of losing the crown drives him to further violence.',
    relationships: [['lady', 'His wife helps plan Duncan’s murder. He later shuts her out.'], ['banquo', 'A fellow soldier whose heirs Macbeth comes to fear.'], ['witches', 'Their predictions shape what he expects and how he acts.'], ['duncan', 'He betrays the king who rewarded his service.'], ['macduff', 'He attacks Macduff’s family and eventually faces him in battle.']],
    story: [["1.3", "Hears that he will be king."], ["1.7", "Weighs the consequences of murdering Duncan."], ["2.2", "Kills Duncan and returns shaken."], ["3.4", "Sees Banquo’s ghost at the banquet."], ["4.1", "Seeks out the Witches and trusts the promises he hears."], ["5.5", "Learns of Lady Macbeth’s death and Birnam Wood’s advance."], ["5.8", "Faces Macduff and is killed."]],
  },
  {
    id: 'banquo', title: 'Banquo', traits: 'Observant · Cautious · Hopeful',
    bio: 'Banquo is a Scottish general and Macbeth’s fellow soldier. The Witches promise that his descendants will be kings, making him a threat in Macbeth’s eyes.',
    relationships: [['macbeth', 'Their responses to prophecy diverge.'], ['witches', 'He questions their motives even when their predictions favour his family.'], ['fleance', 'He tells his son to escape the ambush that kills him.']],
    story: [["1.3", "Hears that his heirs will be kings and cautions Macbeth about the Witches."], ["3.1", "Suspects Macbeth of playing foully to win the crown."], ["3.3", "Is murdered, but tells Fleance to flee."], ["3.4", "His ghost appears at the banquet."]],
  },
  {
    id: 'duncan', title: 'Duncan', traits: 'Generous · Trusting',
    bio: 'Duncan is the King of Scotland and rewards Macbeth for his loyalty in battle. He trusts Macbeth enough to stay at his castle, where Macbeth murders him.',
    relationships: [['macbeth', 'Duncan rewards his service and trusts him too readily.'], ['lady', 'He is welcomed into her home as a guest.'], ['malcolm', 'He names his eldest son as heir.']],
    story: [["1.4", "Reflects on the former Thane of Cawdor’s betrayal, rewards Macbeth and names Malcolm heir."], ["1.6", "Arrives at Macbeth’s castle as a guest."], ["2.3", "Macduff discovers his body."]],
  },
  {
    id: 'witches', title: 'The Witches', traits: 'Cryptic · Mischievous · Manipulative',
    bio: 'The Witches give Macbeth and Banquo predictions about their futures. Macbeth returns to them for reassurance, and their ambiguous promises encourage his overconfidence.',
    relationships: [['macbeth', 'He seeks them out again when he wants certainty.'], ['banquo', 'Their predictions give him hope, but he remains wary.']],
    story: [['1.1', 'Agree to meet Macbeth after the battle.'], ['4.1', 'Summon the apparitions.']],
  },
  {
    id: 'macduff', title: 'Macduff', traits: 'Loyal · Grieving · Resolute',
    bio: 'Macduff is the Thane of Fife and one of Macbeth’s strongest opponents. After Macbeth has his family killed, he joins Malcolm’s campaign to reclaim Scotland.',
    relationships: [['macbeth', 'He opposes Macbeth’s rule and kills him in battle.'], ['lady-macduff', 'His flight leaves his wife and children unprotected.'], ['malcolm', 'He joins Duncan’s son in the fight to free Scotland.'], ['ross', 'Ross brings him news of the killings.']],
    story: [["2.3", "Discovers Duncan’s body and raises the alarm."], ["4.3", "Learns that his family has been murdered and resolves to confront Macbeth."], ["5.8", "Reveals how he was born and kills Macbeth."]],
  },
  {
    "id": "malcolm",
    "title": "Malcolm",
    "traits": "Cautious · Principled · Resolute",
    "bio": "Malcolm is Duncan’s eldest son and named heir. He flees after Duncan’s murder, then returns with an army and restores order in Scotland.",
    "relationships": [
      [
        "duncan",
        "His father names him Prince of Cumberland, making him the next in line."
      ],
      [
        "macduff",
        "He tests Macduff’s loyalty before trusting him to help free Scotland."
      ]
    ],
    "story": [
      [
        "1.4",
        "Duncan names him his heir."
      ],
      [
        "2.3",
        "He flees to England after Duncan is murdered."
      ],
      [
        "4.3",
        "He lists the virtues a king needs and tests Macduff’s loyalty."
      ],
      [
        "5.9",
        "He is hailed as king and promises to recall those driven into exile."
      ]
    ]
  },
  {
    "id": "lady-macduff",
    "title": "Lady Macduff",
    "traits": "Protective · Outspoken · Vulnerable",
    "bio": "Lady Macduff questions why her husband has left his family to go to England. The attack on her household shows the cost of Macbeth’s rule to people outside the struggle for the crown.",
    "relationships": [
      [
        "macduff",
        "His flight leaves her feeling abandoned and forces her to protect the family alone."
      ],
      [
        "son",
        "Their playful exchange shows affection before the murderers arrive."
      ],
      [
        "ross",
        "She tells him she sees Macduff’s flight as a failure to protect them."
      ]
    ],
    "story": [
      [
        "4.2",
        "She compares a parent’s duty to a wren defending its young. Macbeth’s men attack her household."
      ]
    ]
  },
  {
    "id": "son",
    "title": "Macduff’s son",
    "traits": "Quick-witted · Loyal · Defenceless",
    "bio": "Macduff’s son jokes with his mother and defends his father against the murderers. His courage makes the attack on the family more brutal.",
    "relationships": [
      [
        "lady-macduff",
        "He argues playfully with his mother and tells her to run after he is stabbed."
      ],
      [
        "macduff",
        "He challenges the murderer who calls his father a traitor."
      ]
    ],
    "story": [
      [
        "4.2",
        "His conversation with his mother is interrupted by Macbeth’s murderers, who kill him."
      ]
    ],
    "evidence": [
      "wren",
      "feel"
    ]
  },
  {
    "id": "ross",
    "title": "Ross",
    "traits": "Diplomatic · Cautious · Compassionate",
    "bio": "Ross is a Scottish nobleman who brings news at several turning points. His report of the attack on Macduff’s family gives the effects of tyranny a personal cost.",
    "relationships": [
      [
        "lady-macduff",
        "He tries to reassure her about her husband, then leaves."
      ],
      [
        "macduff",
        "He breaks the news of the family’s murder to him in England."
      ]
    ],
    "story": [
      [
        "1.3",
        "He tells Macbeth that Duncan has made him Thane of Cawdor."
      ],
      [
        "4.2",
        "He visits Lady Macduff as she questions her husband’s flight."
      ],
      [
        "4.3",
        "He tells Macduff what happened to his family."
      ]
    ],
    "evidence": [
      "wren",
      "feel",
      "bleed"
    ]
  },
  {
    "id": "fleance",
    "title": "Fleance",
    "traits": "Young · Vulnerable · A threat to Macbeth",
    "bio": "Fleance is Banquo’s son. His escape keeps open the possibility that Banquo’s descendants will inherit the crown.",
    "relationships": [
      [
        "banquo",
        "Banquo tells him to flee as the murderers attack."
      ],
      [
        "macbeth",
        "Macbeth sees him as a threat because of the Witches’ prediction."
      ]
    ],
    "story": [
      [
        "2.1",
        "He accompanies Banquo at Macbeth’s castle before Duncan’s murder."
      ],
      [
        "3.3",
        "He escapes the ambush that kills his father."
      ]
    ],
    "evidence": [
      "darkness",
      "fears"
    ]
  },
  {
    "id": "porter",
    "title": "The Porter",
    "traits": "Comic · Irreverent · Observant",
    "bio": "The Porter answers the knocking after Duncan’s murder. His joke about guarding hell’s gate makes Macbeth’s castle feel like a place of damnation just before Macduff discovers the body.",
    "relationships": [
      [
        "macduff",
        "He lets Macduff and Lennox into the castle on the morning of the discovery."
      ]
    ],
    "story": [
      [
        "2.3",
        "He pretends to admit sinners into hell before opening the gate to Macduff and Lennox."
      ]
    ],
    "evidence": [
      "sleep",
      "spot"
    ]
  },
  {
    "id": "captain",
    "title": "The Captain",
    "traits": "Wounded · Admiring · Loyal",
    "bio": "The wounded Captain reports the opening battle to Duncan. His praise establishes Macbeth as a national hero before the audience sees him onstage.",
    "relationships": [
      [
        "duncan",
        "He gives the king a report from the battlefield."
      ],
      [
        "macbeth",
        "He praises Macbeth’s fierce fighting in Duncan’s service."
      ]
    ],
    "story": [
      [
        "1.2",
        "He describes Macbeth defeating the rebel Macdonwald."
      ]
    ]
  },
  {
    "id": "apparition",
    "title": "Second Apparition",
    "traits": "Cryptic · Reassuring · Misleading",
    "bio": "The Second Apparition appears as a bloody child and offers Macbeth a promise he takes to mean he cannot be killed. Macduff’s birth exposes the limits of that promise.",
    "relationships": [
      [
        "witches",
        "They summon the apparition when Macbeth demands answers."
      ],
      [
        "macbeth",
        "He turns its precise wording into a much broader guarantee."
      ],
      [
        "macduff",
        "His birth makes him the exception Macbeth fails to imagine."
      ]
    ],
    "story": [
      [
        "4.1",
        "It tells Macbeth that none of woman born will harm him."
      ],
      [
        "5.8",
        "Macduff reveals how he was born, exposing Macbeth’s mistake."
      ]
    ]
  },
  {
    "id": "doctor",
    "title": "The Doctor",
    "traits": "Observant · Uneasy · Powerless",
    "bio": "The Doctor observes Lady Macbeth’s sleepwalking. What he sees places the effects of the murder beyond the help he can offer.",
    "relationships": [
      [
        "lady",
        "He sees her repeat the gestures and words that give away her guilt."
      ],
      [
        "gentlewoman",
        "She reports Lady Macbeth’s behaviour and helps him witness it."
      ]
    ],
    "story": [
      [
        "5.1",
        "He watches Lady Macbeth try to wash her hands in her sleep."
      ],
      [
        "5.3",
        "Macbeth asks him to cure her distress."
      ]
    ],
    "evidence": [
      "spot",
      "sleep"
    ]
  },
  {
    "id": "gentlewoman",
    "title": "The Gentlewoman",
    "traits": "Watchful · Discreet · Concerned",
    "bio": "The Gentlewoman attends Lady Macbeth and tells the Doctor about her sleepwalking. Her caution makes the queen’s disclosures feel dangerous even in private.",
    "relationships": [
      [
        "lady",
        "She observes her sleepwalking and refuses to repeat what she heard without a witness."
      ],
      [
        "doctor",
        "They watch the sleepwalking scene together."
      ]
    ],
    "story": [
      [
        "5.1",
        "She explains Lady Macbeth’s strange behaviour and then the pair see it for themselves."
      ]
    ],
    "evidence": [
      "spot"
    ]
  },
  { id: 'old-man', title: 'Old Man' },
  { id: 'hecate', title: 'Hecate' },
];
const themes = [
  { id: 'guilt', title: 'Guilt', description: 'The Macbeths’ responses to Duncan’s murder diverge, then converge as its consequences catch up with them.' },
  { id: 'control', title: 'Loss of control', description: 'Lady Macbeth’s early certainty gives way to isolation and sleepwalking.' },
  { id: 'blood', title: 'Blood imagery', description: 'Blood shifts from physical evidence of violence to an image of guilt.' },
  { id: 'ambition', title: 'Ambition', description: 'The pursuit of the crown changes what Macbeth and Lady Macbeth are prepared to do.' },
  { id: 'gender', title: 'Masculinity', description: 'Lady Macbeth links manhood to violence. Macduff makes room for grief alongside action.' },
  { id: 'prophecy', title: 'The supernatural', description: 'The Witches’ predictions invite Macbeth and Banquo to respond in different ways.' },
  { id: 'kingship', title: 'Kingship', description: 'Duncan’s trust and Macbeth’s tyranny offer different ways to think about what makes a good king.' },
  {
    "id": "deception",
    "title": "Appearance and reality",
    "description": "Characters hide their intentions, and the Witches make dangerous promises sound safe."
  },
  {
    "id": "violence",
    "title": "Violence and disorder",
    "description": "Violence wins Macbeth praise in battle, then spreads fear and grief once he turns it against Scotland."
  },
  {
    "id": "fear",
    "title": "Fear and insecurity",
    "description": "Macbeth gains the crown and becomes more afraid of losing it. The promises he relies on make that insecurity worse."
  },
  {
    "id": "loyalty",
    "title": "Loyalty and betrayal",
    "description": "Macbeth’s rise depends on betraying the people who trusted him. Other characters show what loyalty costs."
  },
  {
    "id": "sympathy",
    "title": "Pity and sympathy",
    "description": "Shakespeare gives the audience reasons to pity victims and glimpses of suffering in the people who cause it."
  },
  {
    "id": "death",
    "title": "Death and loss",
    "description": "Deaths change the course of the struggle for power and reveal what different characters value."
  },
];
const quotes = [
  {
    "recallPrompt": "What does Lady Macbeth cry as she tries to remove imagined blood from her hand in her sleep?",
    id: 'spot', title: 'Out, damned spot!', label: '“Out, damned spot!”',
    speaker: 'lady', scene: '5.1', tags: ['guilt', 'control', 'blood', 'sympathy'], related: ['water', 'neptune', 'unsex', 'sleep', 'butcher'],
    analysisPoints: [
      ['“Out” = a command', [
        'The spot won’t disappear. She can’t control her own mind.',
        'Earlier, her commands pushed Macbeth to act. Now they have no power.',
      ]],
      ['“Damned” = condemned', [
        'She curses the stain, but the word can also suggest that she feels condemned herself.',
      ]],
      ['“Spot” = imagined blood', [
        'Earlier, “a little water” seemed enough. Now even a tiny spot won’t go.',
        'Onstage, her handwashing makes private guilt visible to the audience.',
      ]],
    ],
  },
  {
    "recallPrompt": "What does Lady Macbeth say will clear them of their deed after Duncan’s murder?",
    id: 'water', title: 'A little water clears us of this deed', label: '“A little water…”', speaker: 'lady', scene: '2.2', tags: ['guilt', 'blood'], related: ['spot', 'neptune', 'sleep'],
    analysisPoints: [
      ["“Little” = minimises the problem", ["She treats murder as something a quick wash can fix.", "Macbeth imagines a whole ocean and still thinks it won’t be enough."]],
      ["“Clears us” = washing sounds like innocence", ["She talks as if removing the evidence removes their guilt.", "In Act 5, she tries to wash away blood only she can see."]],
      ["“This deed” = avoids naming the murder", ["She keeps her language practical and helps Macbeth focus on what to do next."]],
    ],
  },
  {
    "recallPrompt": "What question does Macbeth ask about a sea god’s ocean and the blood on his hand?",
    id: 'neptune', title: 'Will all great Neptune’s ocean wash this blood / Clean from my hand?', label: '“Neptune’s ocean”', speaker: 'macbeth', scene: '2.2', tags: ['guilt', 'blood', 'fear'], related: ['water', 'spot', 'blood-blood'],
    analysisPoints: [
      ["“All great Neptune’s ocean” = exaggerated scale", ["Even a god’s whole ocean seems too small to wash away Macbeth’s guilt.", "Lady Macbeth’s “little water” makes his fear sound even greater."]],
      ["The question = he already doubts he can be clean", ["Nobody has exposed him yet. His own conscience is already judging him."]],
      ["“My hand” = personal responsibility", ["The hand that did the killing now carries its evidence.", "He goes on to imagine his hand turning the ocean red. The blood changes the water."]],
    ],
  },
  {
    "recallPrompt": "What does Lady Macbeth say Macbeth was when he dared to go ahead with the plan to kill Duncan?",
    id: 'man', title: 'When you durst do it, then you were a man', label: '“When you durst…”', speaker: 'lady', scene: '1.7', tags: ['gender', 'ambition', 'control'], related: ['feel', 'vault', 'unsex'],
    analysisPoints: [
      ["“When … then” = a condition", ["Lady Macbeth makes his claim to manhood depend on his willingness to kill Duncan."]],
      ["“Durst” = dared", ["She treats murder as proof of courage and makes moral hesitation sound like cowardice."]],
      ["“A man” = an idea the play challenges", ["Macbeth has just argued that a man should know where to stop.", "Later, Macduff insists that a man can grieve as well as fight."]],
    ],
  },
  {
    "recallPrompt": "How does Macduff respond when Malcolm tells him to face the loss of his family like a man?",
    id: 'feel', title: 'I must also feel it as a man', label: '“Feel it as a man”', speaker: 'macduff', scene: '4.3', tags: ['gender', 'sympathy', 'death', 'loyalty'], related: ['man', 'wren', 'bleed'],
    analysisPoints: [
      ["“Must” = he insists", ["Macduff refuses to rush past grief when Malcolm urges him to fight back."]],
      ["“Also” = room for both", ["He can feel the loss of his family and still act against Macbeth."]],
      ["“As a man” = a different kind of courage", ["Lady Macbeth uses manhood to pressure Macbeth into killing. Macduff uses it to defend the right to grieve."]],
    ],
  },
  {
    "recallPrompt": "How does Macbeth describe his only motive for killing Duncan through the image of a leap?",
    id: 'vault', title: 'Vaulting ambition', label: '“Vaulting ambition”', speaker: 'macbeth', scene: '1.7', tags: ['ambition', 'fear', 'sympathy'], related: ['man', 'darkness', 'shadow', 'fears'],
    analysisPoints: [
      ["“Vaulting” = a leap that goes too far", ["The image turns ambition into a kind of overreaching. The leap already contains the risk of a fall."]],
      ["“Ambition” = his only motive", ["Macbeth has just listed reasons to protect Duncan. He can find no good reason to kill him."]],
      ["The soliloquy = he knows the risk", ["The audience hears him predict the danger before he chooses to act. The Witches give him a possibility, and he makes the decision."]],
    ],
  },
  {
    "recallPrompt": "What does Banquo call the Witches when he warns Macbeth that true predictions can lead people into harm?",
    id: 'darkness', title: 'Instruments of darkness', label: '“Instruments of darkness”', speaker: 'banquo', scene: '1.3', tags: ['prophecy', 'ambition', 'deception'], related: ['fair', 'vault', 'apparition-line', 'fears'],
    analysisPoints: [
      ["“Instruments” = tools", ["Banquo sees the Witches as agents of harm, even when they tell the truth."]],
      ["“Darkness” = evil and hidden motives", ["An offer can sound generous while hiding what it will cost."]],
      ["The warning = Banquo reads the prophecy differently", ["Both men stand to gain. Banquo warns that the Witches might use a small truth to lure them into harm. Macbeth starts imagining murder."]],
    ],
  },
  {
    "recallPrompt": "What reversal do the Witches chant after agreeing to meet Macbeth?",
    id: 'fair', title: 'Fair is foul, and foul is fair', label: '“Fair is foul”', speaker: 'witches', scene: '1.1', tags: ['prophecy', 'deception'], related: ['darkness', 'flower', 'apparition-line'],
    analysisPoints: [
      ["“Fair” and “foul” = opposites", ["The Witches swap them round, making goodness and evil hard to tell apart."]],
      ["The reversal = a warning about appearances", ["The promises sound favourable. Trusting what they seem to mean helps lead Macbeth to his death."]],
      ["Macbeth echoes them = a link from the start", ["He repeats “foul” and “fair” before he meets them. The echo makes him sound connected to their world before he knows it."]],
    ],
  },
  {
    "recallPrompt": "How does Duncan describe the trust he put in the former Thane of Cawdor?",
    id: 'trust', title: 'An absolute trust', label: '“An absolute trust”', speaker: 'duncan', scene: '1.4', tags: ['kingship', 'loyalty', 'deception'], related: ['vault', 'flower', 'butcher'],
    analysisPoints: [
      ["“Absolute” = complete", ["Duncan admits how completely he trusted the former Thane of Cawdor."]],
      ["The timing = dramatic irony", ["Macbeth enters straight after this admission. Duncan welcomes the man who will betray him in the same way."]],
      ["Trust = a strength with a danger", ["Duncan values loyalty and rewards it. His mistake is assuming he can recognise it in the people closest to him."]],
    ],
  },
  {
    "recallPrompt": "What praise does the wounded Captain attach to Macbeth’s name when he describes the defeat of the rebel Macdonwald?",
    "id": "brave",
    "searchText": "Sergeant",
    "title": "brave Macbeth",
    "label": "“brave Macbeth”",
    "speaker": "captain",
    "scene": "1.2",
    "tags": [
      "violence",
      "loyalty",
      "kingship"
    ],
    "related": [
      "butcher",
      "bleed"
    ],
    "analysisPoints": [
      [
        "“Brave” = public praise",
        [
          "The audience hears Macbeth celebrated before he appears onstage. He fights in defence of Duncan."
        ]
      ],
      [
        "The context = honour through violence",
        [
          "The battle report makes his capacity for killing useful to Scotland. That same capacity later makes him dangerous to it."
        ]
      ],
      [
        "Compare “butcher”",
        [
          "Malcolm’s final label strips away the honour the Captain attached to Macbeth’s violence."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What brief command does Lady Macbeth give the spirits to ask them to change her before Duncan arrives?",
    "id": "unsex",
    "title": "unsex me here",
    "label": "“unsex me here”",
    "speaker": "lady",
    "scene": "1.5",
    "tags": [
      "gender",
      "ambition",
      "prophecy",
      "control"
    ],
    "related": [
      "man",
      "spot",
      "flower"
    ],
    "analysisPoints": [
      [
        "“Unsex” = take away the qualities she associates with being a woman",
        [
          "She thinks she must shut out pity to go through with murder. This tells us how she understands gender."
        ]
      ],
      [
        "The command = she asks for power",
        [
          "She sounds forceful, yet she needs the spirits to change her. The request exposes a limit to her control."
        ]
      ],
      [
        "“Here” = urgency",
        [
          "She wants the change now, before Duncan arrives. Her later sleepwalking shows feelings she could never fully suppress."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "Which two images does Lady Macbeth use to tell Macbeth how to welcome Duncan while hiding the murder plot?",
    "id": "flower",
    "title": "look like th’ innocent flower, / But be the serpent under’t",
    "label": "“the innocent flower … the serpent”",
    "speaker": "lady",
    "scene": "1.5",
    "tags": [
      "deception",
      "loyalty",
      "ambition"
    ],
    "related": [
      "fair",
      "trust",
      "unsex"
    ],
    "analysisPoints": [
      [
        "“Look” and “be” = appearance versus intent",
        [
          "The two commands turn hospitality into a performance. Macbeth must welcome the man he plans to kill."
        ]
      ],
      [
        "“Innocent flower” = something harmless",
        [
          "The image creates a reassuring surface for Duncan. The audience already knows what it hides."
        ]
      ],
      [
        "“Serpent” = a hidden threat",
        [
          "The serpent can recall the temptation in Eden, giving the advice a religious edge. The danger is concealed “under” the flower."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What accusation does Macbeth think he hears about what he has done to sleep after killing Duncan?",
    "id": "sleep",
    "title": "Macbeth does murder sleep",
    "label": "“Macbeth does murder sleep”",
    "speaker": "macbeth",
    "scene": "2.2",
    "tags": [
      "guilt",
      "fear",
      "death"
    ],
    "related": [
      "spot",
      "neptune",
      "shadow"
    ],
    "analysisPoints": [
      [
        "“Murder sleep” = the crime destroys rest",
        [
          "Macbeth has killed Duncan in his sleep. He now fears he has lost his own ability to rest."
        ]
      ],
      [
        "The voice = guilt makes itself heard",
        [
          "Macbeth reports hearing the words. Shakespeare leaves room for us to read the voice as his conscience."
        ]
      ],
      [
        "Compare the sleepwalking scene",
        [
          "Macbeth fears losing sleep. Lady Macbeth later sleeps, but the murder still intrudes on her mind."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What does Macbeth say about how deeply his worries about Banquo trouble him once he is king?",
    "id": "fears",
    "title": "Our fears in Banquo stick deep",
    "label": "“Our fears in Banquo stick deep”",
    "speaker": "macbeth",
    "scene": "3.1",
    "tags": [
      "fear",
      "ambition",
      "loyalty",
      "kingship"
    ],
    "related": [
      "darkness",
      "scorpions",
      "apparition-line"
    ],
    "analysisPoints": [
      [
        "“Stick deep” = a fear he can’t shake",
        [
          "The physical image makes Banquo feel like a threat lodged inside Macbeth."
        ]
      ],
      [
        "“Our” = the voice of a king",
        [
          "Macbeth speaks as a ruler, but the soliloquy exposes how unsafe he feels on the throne."
        ]
      ],
      [
        "Banquo = an ally turned target",
        [
          "The promise to Banquo’s descendants makes friendship look like a danger to Macbeth’s future."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What creatures does Macbeth say fill his mind while he is worrying about Banquo and Fleance?",
    "id": "scorpions",
    "title": "full of scorpions is my mind",
    "label": "“full of scorpions is my mind”",
    "speaker": "macbeth",
    "scene": "3.2",
    "tags": [
      "fear",
      "control",
      "ambition",
      "sympathy"
    ],
    "related": [
      "fears",
      "spot",
      "shadow"
    ],
    "analysisPoints": [
      [
        "“Scorpions” = venomous thoughts",
        [
          "The threat is inside Macbeth’s mind. Becoming king has given him fresh fears instead of peace."
        ]
      ],
      [
        "“Full” = fear crowds out everything else",
        [
          "His thoughts keep returning to Banquo and Fleance. Their survival makes the crown feel insecure."
        ]
      ],
      [
        "The conversation = growing distance",
        [
          "He admits his distress to Lady Macbeth but keeps his plan to kill Banquo from her."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What saying about blood does Macbeth repeat to Lady Macbeth after Banquo’s ghost disrupts the banquet?",
    "id": "blood-blood",
    "title": "It will have blood, they say; blood will have blood",
    "label": "“blood will have blood”",
    "speaker": "macbeth",
    "scene": "3.4",
    "tags": [
      "blood",
      "violence",
      "guilt",
      "death"
    ],
    "related": [
      "neptune",
      "bleed",
      "butcher"
    ],
    "analysisPoints": [
      [
        "Repeated “blood” = violence returns",
        [
          "The blood already spilled seems to demand more blood. Banquo’s ghost makes that idea visible."
        ]
      ],
      [
        "“Will” = consequence feels inevitable",
        [
          "Macbeth sounds as if he is stating a rule that he can no longer escape."
        ]
      ],
      [
        "From private guilt to public crisis",
        [
          "The ghost disturbs the royal banquet. Macbeth’s subjects see a king who can no longer control the room."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What words does the bloody child use to describe the people who supposedly cannot harm Macbeth?",
    "id": "apparition-line",
    "title": "none of woman born",
    "label": "“none of woman born”",
    "speaker": "apparition",
    "scene": "4.1",
    "tags": [
      "prophecy",
      "deception",
      "fear"
    ],
    "related": [
      "fair",
      "fears",
      "shadow"
    ],
    "analysisPoints": [
      [
        "“None” = sounds absolute",
        [
          "Macbeth hears the promise as a guarantee, so he feels free to take greater risks."
        ]
      ],
      [
        "“Born” = wording with a loophole",
        [
          "Macduff was cut from his mother’s womb. The prediction answers a narrower question than Macbeth assumes."
        ]
      ],
      [
        "Prophecy and choice",
        [
          "The apparition gives him words to interpret. Macbeth chooses the reading that makes him feel safest."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What bird does Lady Macduff use as an example of a parent that fights to defend its young?",
    "id": "wren",
    "title": "the poor wren",
    "label": "“the poor wren”",
    "speaker": "lady-macduff",
    "scene": "4.2",
    "tags": [
      "sympathy",
      "violence",
      "loyalty",
      "death"
    ],
    "related": [
      "feel",
      "bleed",
      "butcher"
    ],
    "analysisPoints": [
      [
        "“Poor wren” = a small, vulnerable bird",
        [
          "It still fights to defend its young. Lady Macduff uses it to challenge her husband’s decision to leave."
        ]
      ],
      [
        "The comparison = courage as care",
        [
          "Courage here means protecting someone weaker. That gives the play another measure of what makes an action brave."
        ]
      ],
      [
        "The attack = sympathy for the family",
        [
          "What begins as an argument about protection becomes immediate danger when the murderers arrive."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What repeated cry does Macduff address to Scotland when he and Malcolm discuss Macbeth’s rule?",
    "id": "bleed",
    "title": "Bleed, bleed, poor country!",
    "label": "“Bleed, bleed, poor country!”",
    "speaker": "macduff",
    "scene": "4.3",
    "tags": [
      "blood",
      "kingship",
      "violence",
      "loyalty",
      "sympathy"
    ],
    "related": [
      "blood-blood",
      "wren",
      "butcher"
    ],
    "analysisPoints": [
      [
        "“Bleed” = Scotland is like a wounded body",
        [
          "The violence that began with Duncan’s murder has become a national injury."
        ]
      ],
      [
        "Repetition = pain that keeps going",
        [
          "Macduff’s words make the crisis sound ongoing, rather than confined to one murder."
        ]
      ],
      [
        "“Poor country” = loyalty to Scotland",
        [
          "Macduff thinks of the people suffering under Macbeth. That gives students a way to contrast their priorities."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What insubstantial image does Macbeth use for life after he hears of Lady Macbeth’s death?",
    "id": "shadow",
    "title": "Life’s but a walking shadow",
    "label": "“Life’s but a walking shadow”",
    "speaker": "macbeth",
    "scene": "5.5",
    "tags": [
      "death",
      "sympathy",
      "ambition",
      "fear"
    ],
    "related": [
      "vault",
      "sleep",
      "butcher"
    ],
    "analysisPoints": [
      [
        "“Shadow” = a shape with no substance",
        [
          "Macbeth sees life as empty after hearing of Lady Macbeth’s death."
        ]
      ],
      [
        "“Walking” = motion without purpose",
        [
          "He once strained towards a future crown. Now moving forward means little to him."
        ]
      ],
      [
        "Pity and judgement",
        [
          "The speech lets the audience hear his despair. Malcolm’s final judgement later reminds us what his pursuit of power has cost others."
        ]
      ]
    ]
  },
  {
    "recallPrompt": "What two labels does Malcolm give Macbeth and Lady Macbeth in his final speech?",
    "id": "butcher",
    "title": "this dead butcher and his fiend-like queen",
    "label": "“this dead butcher and his fiend-like queen”",
    "speaker": "malcolm",
    "scene": "5.9",
    "tags": [
      "kingship",
      "violence",
      "death",
      "sympathy",
      "loyalty"
    ],
    "related": [
      "brave",
      "spot",
      "shadow",
      "bleed"
    ],
    "analysisPoints": [
      [
        "“Butcher” = killing stripped of honour",
        [
          "Set it beside “brave Macbeth”. The play opens with a soldier praised for fighting and ends with a tyrant condemned for it."
        ]
      ],
      [
        "“Fiend-like” = a comparison to evil",
        [
          "Malcolm gives Lady Macbeth a harsh public label. The sleepwalking scene has already shown the audience the guilt hidden from him."
        ]
      ],
      [
        "The final speech = a public verdict",
        [
          "Malcolm signals a break with Macbeth’s rule. The audience can compare his verdict with what it has seen in private."
        ]
      ]
    ]
  },
  {
    id: "cannons", title: "As cannons overcharged with double cracks",
    "searchText": "Sergeant",
    speaker: "captain", scene: "1.2",
    tags: ["violence", "loyalty"], related: ["brave", "butcher"],
    recallPrompt: "What does the wounded Captain compare Macbeth and Banquo to when he describes their renewed attack?",
    analysisPoints: [
      ["“cannons”", ["A cannon is a powerful weapon. The Captain says both soldiers strike with that kind of force."]],
      ["“overcharged”", ["The cannons are loaded with an extra charge, suggesting the men fight with unusual force."]],
      ["“double cracks”", ["The ‘cracks’ are the sounds of cannon fire. ‘Double’ makes the attack sound even fiercer."]],
    ],
  },
  {
    id: "milk-kindness", title: "Too full o’ th’ milk of human kindness",
    speaker: "lady", scene: "1.5",
    tags: ["ambition", "gender", "control"], related: ["unsex", "man", "feel"],
    searchText: "too full of the milk of human kindness",
    recallPrompt: "How does Lady Macbeth describe the quality she fears will keep Macbeth from taking the quickest route to the crown?",
    analysisPoints: [
      ["“Too full”", ["Lady Macbeth thinks Macbeth has more kindness than he can afford if he wants the crown quickly."]],
      ["“milk”", ["The image of ‘milk’ suggests feeding and caring for someone."]],
      ["“human kindness”", ["‘Human kindness’ is the ordinary compassion she expects Macbeth to feel."]],
    ],
  },
  {
    id: "boneless-gums", title: "I would, while it was smiling in my face, / Have plucked my nipple from his boneless gums / And dashed the brains out",
    speaker: "lady", scene: "1.7",
    tags: ["violence", "gender", "control"], related: ["man", "milk-kindness", "wren"],
    recallPrompt: "What imagined action does Lady Macbeth use to shame Macbeth for backing away from killing Duncan?",
    analysisPoints: [
      ["“I would”", ["She describes something she says she would do to keep a promise."]],
      ["“smiling in my face”", ["The baby looks at her and smiles. It trusts the person holding it."]],
      ["“boneless gums”", ["The detail shows how young and defenceless the baby is."]],
    ],
  },
  {
    id: "dagger-vision", title: "Is this a dagger which I see before me, / The handle toward my hand?",
    speaker: "macbeth", scene: "2.1",
    tags: ["fear", "prophecy", "violence"], related: ["vault", "amen-throat", "banquet-look"],
    recallPrompt: "What question does Macbeth ask when he thinks he sees a weapon before going to Duncan’s room?",
    analysisPoints: [
      ["“Is this”", ["Macbeth asks whether the object he sees is real."]],
      ["“a dagger”", ["He sees the kind of weapon he is about to use against Duncan."]],
      ["“I see before me”", ["Macbeth can see the dagger but finds that he cannot hold it."]],
    ],
  },
  {
    id: "amen-throat", title: "But wherefore could not I pronounce ‘Amen’? / I had most need of blessing, and ‘Amen’ / Stuck in my throat",
    speaker: "macbeth", scene: "2.2",
    tags: ["guilt", "fear", "death"], related: ["sleep", "water", "neptune"],
    recallPrompt: "What religious word does Macbeth say he could not pronounce after killing Duncan, and how does he describe the experience?",
    analysisPoints: [
      ["“wherefore”", ["‘Wherefore’ means ‘why’. Macbeth is disturbed that he could not join in the prayer."]],
      ["“most need of blessing”", ["He feels he needs God’s protection or forgiveness now that he has killed Duncan."]],
      ["“Stuck in my throat”", ["Macbeth makes the word sound as if it is physically trapped in his throat."]],
    ],
  },
  {
    id: "mousing-owl", title: "A falcon, towering in her pride of place, / Was by a mousing owl hawked at and killed",
    speaker: "old-man", scene: "2.4",
    tags: ["kingship", "violence", "prophecy"], related: ["brave", "bleed", "butcher"],
    recallPrompt: "Which two birds does the Old Man describe after Duncan’s murder, and what unexpected thing happens?",
    analysisPoints: [
      ["“towering in her pride of place”", ["The falcon was flying high. Its height makes the attack unexpected."]],
      ["“mousing owl”", ["The owl normally hunts mice, so a falcon is surprising prey."]],
      ["“hawked at and killed”", ["The owl attacks and kills the falcon. The ordinary roles have been overturned."]],
    ],
  },
  {
    id: "rugged-looks", title: "Sleek o’er your rugged looks. / Be bright and jovial among your guests tonight",
    speaker: "lady", scene: "3.2",
    tags: ["deception", "control", "kingship", "fear"], related: ["flower", "scorpions", "banquet-look"],
    recallPrompt: "What does Lady Macbeth tell Macbeth to do with his worried expression before the banquet?",
    analysisPoints: [
      ["“Sleek o’er”", ["Lady Macbeth tells him to smooth over his troubled expression."]],
      ["“rugged looks”", ["His face is showing the worry he feels."]],
      ["“bright and jovial”", ["She wants him to look cheerful and welcoming."]],
    ],
  },
  {
    id: "cabined-cribbed", title: "Whole as the marble, founded as the rock … / But now I am cabined, cribbed, confined",
    speaker: "macbeth", scene: "3.4",
    tags: ["fear", "control", "kingship"], related: ["fears", "scorpions", "fled-worm"],
    recallPrompt: "How does Macbeth contrast the security he imagined with how he feels when he learns Fleance has escaped?",
    analysisPoints: [
      ["“Whole as the marble”", ["Macbeth imagines feeling as solid and unbroken as marble."]],
      ["“founded as the rock”", ["A foundation is the solid base that holds a building up."]],
      ["“cabined, cribbed, confined”", ["All three words suggest that Macbeth feels shut in."]],
    ],
  },
  {
    id: "fled-worm", title: "There the grown serpent lies. The worm that’s fled / Hath nature that in time will venom breed",
    speaker: "macbeth", scene: "3.4",
    tags: ["fear", "prophecy", "violence", "kingship"], related: ["fears", "cabined-cribbed", "flower"],
    recallPrompt: "What two creatures does Macbeth use for Banquo and Fleance when the murderer tells him Fleance escaped?",
    analysisPoints: [
      ["“grown serpent”", ["Macbeth calls the dead Banquo a full-grown snake."]],
      ["“worm that’s fled”", ["The ‘worm’ is Fleance, pictured as a smaller snake that has escaped."]],
      ["“in time will venom breed”", ["Macbeth thinks Fleance will become dangerous when he is older."]],
    ],
  },
  {
    id: "banquet-look", title: "Prithee, see there! Behold! Look! Lo! How say you? / Why, what care I?",
    speaker: "macbeth", scene: "3.4",
    tags: ["fear", "guilt", "control", "prophecy"], related: ["dagger-vision", "rugged-looks", "blood-blood"],
    recallPrompt: "What string of commands and questions does Macbeth use when he tries to point out Banquo’s ghost?",
    analysisPoints: [
      ["“Prithee, see there”", ["‘Prithee’ means ‘please’. Macbeth wants Lady Macbeth to see what he sees."]],
      ["“Behold! Look! Lo!”", ["Macbeth keeps telling her to look. The short bursts make him sound frightened."]],
      ["“what care I?”", ["Macbeth asks as if the ghost does not bother him, even though his reaction shows fear."]],
    ],
  },
  {
    id: "fatal-end", title: "This night I’ll spend / Unto a dismal and a fatal end",
    speaker: "hecate", scene: "3.5",
    tags: ["prophecy", "control", "fear"], related: ["darkness", "apparition-line", "mind-heart"],
    recallPrompt: "What kind of ending does Hecate say she will spend the night preparing?",
    analysisPoints: [
      ["“This night I’ll spend”", ["Hecate says she will use the night to prepare her plan."]],
      ["“dismal and a fatal end”", ["She expects a grim outcome that will end in death."]],
    ],
  },
  {
    id: "witch-cauldron", title: "Finger of birth-strangled babe / Ditch-delivered by a drab",
    speaker: "witches", speakerName: "Third Witch", scene: "4.1",
    tags: ["prophecy", "violence", "death"], related: ["fair", "wren", "apparition-line"],
    recallPrompt: "What disturbing ingredient involving a child does the Third Witch name in the cauldron scene?",
    analysisPoints: [
      ["“Finger”", ["A small part of the baby’s body is treated as an ingredient."]],
      ["“birth-strangled babe”", ["‘Birth’ should mark the start of a life. Here the baby dies as it begins."]],
      ["“Ditch-delivered by a drab”", ["The child is born in a ditch. The Witch calls the mother a ‘drab’, a derogatory word for a prostitute."]],
    ],
  },
  {
    id: "untie-winds", title: "Though you untie the winds and let them fight / Against the churches",
    speaker: "macbeth", scene: "4.1",
    tags: ["prophecy", "ambition", "control", "kingship"], related: ["apparition-line", "double-sure", "mousing-owl"],
    recallPrompt: "What does Macbeth say he is willing to let the Witches unleash while demanding answers from them?",
    analysisPoints: [
      ["“Though”", ["Macbeth is saying he wants an answer even if the things he describes happen."]],
      ["“untie the winds”", ["The metaphor pictures winds as if they can be held down and let loose."]],
      ["“Against the churches”", ["The wind is imagined attacking religious buildings like an enemy."]],
    ],
  },
  {
    id: "double-sure", title: "Then live, Macduff. What need I fear of thee? / But yet I’ll make assurance double sure, / And take a bond of fate. Thou shalt not live",
    speaker: "macbeth", scene: "4.1",
    tags: ["prophecy", "fear", "control", "violence"], related: ["apparition-line", "fears", "family-slaughtered"],
    recallPrompt: "How does Macbeth reverse himself about Macduff after the bloody child’s prophecy?",
    analysisPoints: [
      ["“Then live, Macduff”", ["Macbeth first decides he can let Macduff live because the prophecy makes him feel safe."]],
      ["“assurance double sure”", ["He wants an extra guarantee that he will be safe."]],
      ["“Thou shalt not live”", ["Macbeth reverses his earlier decision and now says Macduff must die."]],
    ],
  },
  {
    id: "family-slaughtered", title: "Your wife and babes / Savagely slaughtered",
    speaker: "ross", scene: "4.3",
    tags: ["violence", "death", "sympathy", "kingship"], related: ["wren", "bleed", "feel"],
    recallPrompt: "What brief words does Ross finally use to tell Macduff what happened to his family?",
    analysisPoints: [
      ["“Your wife and babes”", ["Ross names the closest members of Macduff’s family. ‘Babes’ stresses how young the children are."]],
      ["“Savagely slaughtered”", ["Both words make the deaths sound cruel and brutal."]],
    ],
  },
  {
    id: "grief-anger", title: "Let grief / Convert to anger. Blunt not the heart, enrage it",
    speaker: "malcolm", scene: "4.3",
    tags: ["gender", "violence", "sympathy", "loyalty"], related: ["feel", "family-slaughtered", "voice-sword"],
    recallPrompt: "What does Malcolm tell Macduff to turn his grief into after Ross brings the news?",
    analysisPoints: [
      ["“Let grief”", ["Malcolm recognises that Macduff is grieving and tells him what to do with that feeling."]],
      ["“Convert to anger”", ["Malcolm wants the grief to change into anger that will help Macduff fight."]],
      ["“Blunt not the heart”", ["‘Blunt’ means make less sharp. Malcolm thinks anger will strengthen Macduff’s resolve."]],
    ],
  },
  {
    id: "mind-heart", title: "The mind I sway by, and the heart I bear, / Shall never sag with doubt nor shake with fear",
    speaker: "macbeth", scene: "5.3",
    tags: ["fear", "prophecy", "kingship", "control"], related: ["apparition-line", "double-sure", "shadow"],
    recallPrompt: "What does Macbeth claim his mind and heart will never do as the enemy army approaches?",
    analysisPoints: [
      ["“mind I sway by”", ["Macbeth says he rules through his own judgement. ‘Sway’ refers to holding power."]],
      ["“Shall never”", ["Macbeth promises that his courage and judgement will hold."]],
      ["“sag with doubt nor shake with fear”", ["‘Sag’ and ‘shake’ give doubt and fear visible effects on the body."]],
    ],
  },
  {
    id: "poor-player", title: "A poor player / That struts and frets his hour upon the stage",
    speaker: "macbeth", scene: "5.5",
    tags: ["death", "control", "sympathy", "kingship"], related: ["shadow", "rugged-looks", "brave"],
    recallPrompt: "What kind of performer does Macbeth compare life to after he hears of Lady Macbeth’s death?",
    analysisPoints: [
      ["“poor player”", ["A ‘player’ is an actor. ‘Poor’ makes him sound pitiful or unimpressive."]],
      ["“struts and frets”", ["The actor walks proudly and worries. The two verbs give him confidence and anxiety at once."]],
      ["“his hour upon the stage”", ["‘Hour’ gives the actor a short time before he has to leave."]],
    ],
  },
  {
    id: "voice-sword", title: "I have no words. / My voice is in my sword",
    speaker: "macduff", scene: "5.8",
    tags: ["violence", "loyalty", "death", "kingship"], related: ["feel", "grief-anger", "butcher"],
    recallPrompt: "What does Macduff say will speak for him when he confronts Macbeth?",
    analysisPoints: [
      ["“I have no words”", ["Macduff says he has nothing more to say to Macbeth. He challenges him to fight."]],
      ["“My voice”", ["Macduff makes ‘voice’ stand for what he wants to communicate through his action."]],
      ["“in my sword”", ["The sword will express what words cannot settle between the two men."]],
    ],
  },
];

const themeConnections = {
  "guilt": [
    [
      "Contrast after Duncan’s murder",
      "water",
      "neptune",
      "Lady Macbeth thinks water is enough. Macbeth thinks even an ocean can’t clean his hands."
    ],
    [
      "Reversal across the play",
      "water",
      "spot",
      "Lady Macbeth goes from dismissing the blood to trying to wash away an imagined stain."
    ],
    [
      "Guilt follows them into sleep",
      "sleep",
      "spot",
      "Macbeth fears he has lost his rest. Lady Macbeth later sleeps, but the murder still intrudes on her mind."
    ]
  ],
  "control": [
    [
      "Power in the marriage",
      "man",
      "scorpions",
      "Lady Macbeth first steers his choices by questioning his courage. Once king, Macbeth shares his distress but keeps his plans from her."
    ],
    [
      "Commands lose their force",
      "unsex",
      "spot",
      "Lady Macbeth calls on spirits to change her. By Act 5, she can’t even make the imagined stain disappear."
    ]
  ],
  "blood": [
    [
      "From private guilt to public harm",
      "neptune",
      "bleed",
      "Macbeth imagines blood on his own hands. Macduff pictures the whole of Scotland as wounded."
    ],
    [
      "Blood that returns",
      "blood-blood",
      "spot",
      "Macbeth expects bloodshed to bring more bloodshed. Lady Macbeth finds that its memory keeps returning too."
    ]
  ],
  "ambition": [
    [
      "The crown promises more than it gives",
      "vault",
      "shadow",
      "Macbeth foresees that ambition could make him fall. By Act 5, what he wanted so badly has left him seeing life as empty."
    ],
    [
      "Ambition turns into insecurity",
      "vault",
      "fears",
      "Before the murder Macbeth wants the crown. Once he has it, he fears Banquo will undo what he has gained."
    ]
  ],
  "gender": [
    [
      "Two ideas of manhood",
      "man",
      "feel",
      "Lady Macbeth uses manhood to pressure Macbeth into killing. Macduff insists that a man must be able to grieve."
    ],
    [
      "Gender as pressure",
      "unsex",
      "man",
      "Lady Macbeth asks the spirits to remove qualities she associates with femininity, then uses Macbeth’s idea of masculinity against him."
    ]
  ],
  "prophecy": [
    [
      "Caution versus certainty",
      "darkness",
      "apparition-line",
      "Banquo warns that truthful words can lead people into harm. Macbeth later trusts a promise because he likes what he thinks it means."
    ],
    [
      "Words that sound safe",
      "fair",
      "apparition-line",
      "The Witches blur the difference between fair and foul. The prediction sounds fair to Macbeth until its wording turns against him."
    ]
  ],
  "kingship": [
    [
      "From service to tyranny",
      "brave",
      "butcher",
      "Macbeth earns praise fighting for Duncan. Malcolm’s final verdict shows what Macbeth’s violence has become."
    ],
    [
      "A king’s priorities",
      "fears",
      "bleed",
      "Macbeth fears losing his position. Macduff sees the people who are suffering because of the way he rules."
    ]
  ],
  "deception": [
    [
      "Deceptive appearances",
      "fair",
      "flower",
      "The Witches blur the line between good and evil. Lady Macbeth turns that confusion into practical advice on how to deceive Duncan."
    ],
    [
      "The cost of misplaced trust",
      "trust",
      "flower",
      "Duncan knows from experience how hard it is to read a face. The Macbeths rely on that difficulty to hide their intentions."
    ]
  ],
  "violence": [
    [
      "Same soldier, different cause",
      "brave",
      "butcher",
      "Macbeth’s early violence defends Scotland. Malcolm’s final label condemns violence used to seize and keep power."
    ],
    [
      "A family and a country under attack",
      "wren",
      "bleed",
      "The wren image shows one family’s vulnerability. Macduff’s image of a bleeding country extends the damage across Scotland."
    ]
  ],
  "fear": [
    [
      "Fear survives the crown",
      "vault",
      "fears",
      "Macbeth hesitates before killing Duncan. Once crowned, he has new reasons to fear the future."
    ],
    [
      "The mind becomes a threat",
      "sleep",
      "scorpions",
      "After Duncan’s murder, Macbeth fears losing rest. As king, he pictures his own mind full of venomous creatures."
    ]
  ],
  "loyalty": [
    [
      "Trust makes betrayal possible",
      "trust",
      "flower",
      "Duncan trusts those who seem loyal. Lady Macbeth tells her husband to act the part of a welcoming host."
    ],
    [
      "Loyalty at different scales",
      "wren",
      "bleed",
      "Lady Macduff measures loyalty through a parent’s duty to protect. Macduff speaks of his duty to a wounded Scotland."
    ]
  ],
  "sympathy": [
    [
      "Private suffering and public judgement",
      "spot",
      "butcher",
      "The audience sees Lady Macbeth’s distress in private. Malcolm’s public verdict judges her through the harm she helped cause."
    ],
    [
      "From vulnerability to grief",
      "wren",
      "feel",
      "Lady Macduff’s image makes the family’s vulnerability clear. Macduff’s reaction lets the audience hear the grief the killings leave behind."
    ]
  ],
  "death": [
    [
      "Killing leaves consequences",
      "sleep",
      "blood-blood",
      "After Duncan’s death Macbeth fears losing rest. After Banquo’s, he fears that one murder will demand another."
    ],
    [
      "Two responses to loss",
      "feel",
      "shadow",
      "Macduff insists on feeling his grief and then acts. After hearing of Lady Macbeth’s death, Macbeth speaks as though life has lost its meaning."
    ]
  ]
};

const quoteArguments = {
  "spot": [
    [
      "Trace the reversal",
      "In Act 2 Lady Macbeth says “a little water” will clear them. In Act 5 she repeats the act of washing, but there is no visible blood. Shakespeare lets the same action change from practical cover-up into a sign of guilt."
    ],
    [
      "Hold two judgements together",
      "“Damned” still sounds forceful, while the sleepwalking makes her vulnerable. The audience can pity her suffering and remember the choices that helped cause it."
    ]
  ],
  "water": [
    [
      "Look at the pronoun",
      "“Us” treats the murder as a shared problem she can manage. By Act 3 Macbeth plans Banquo’s death alone. Her certainty here makes the later breakdown of the partnership clearer."
    ],
    [
      "Compare the scale",
      "Place “little water” beside “all great Neptune’s ocean”. Both speak about washing, but the huge difference in scale shows that Macbeth grasps a moral consequence his wife initially tries to contain."
    ]
  ],
  "neptune": [
    [
      "Notice the reversal in the image",
      "Macbeth goes on to imagine his hand turning the seas red. The thing meant to clean him would itself become stained. Guilt feels capable of spreading beyond the murderer."
    ],
    [
      "Read the moment in the play",
      "Macbeth imagines that stain before the murder has been discovered. Shakespeare presents a punishment that begins inside him, before the public consequences arrive."
    ]
  ],
  "man": [
    [
      "Set three ideas of manhood beside each other",
      "Macbeth initially says he dares do what “may become a man”; Lady Macbeth makes murder its test; Macduff later insists that he must also “feel it as a man”. The play makes masculinity a contested idea."
    ],
    [
      "Follow the power in the dialogue",
      "The force of “then” lets Lady Macbeth decide whether Macbeth counts as a man. Her pressure matters, and his earlier soliloquy shows he already wants the crown and still has a choice."
    ]
  ],
  "feel": [
    [
      "Hear the reply",
      "Malcolm says “Dispute it like a man”. Macduff accepts the need to act and insists on feeling the loss first. The exchange makes their ideas of manhood more complex than a simple split between feeling and fighting."
    ],
    [
      "Compare the cost of violence",
      "Lady Macbeth uses manhood to invite violence in Act 1. In Act 4 Macduff uses it to make room for grief over violence already done. This gives the audience a way to judge how each character uses the idea."
    ]
  ],
  "vault": [
    [
      "Read the soliloquy as a decision",
      "Macbeth weighs hospitality, loyalty and Duncan’s virtues before naming ambition. His private speech gives the audience evidence that he foresees the moral cost and can still choose."
    ],
    [
      "Track the image to the ending",
      "The metaphor makes the leap itself capable of causing the fall. Set it beside “walking shadow” to trace the distance between the future Macbeth wants and the empty future he ends up facing."
    ]
  ],
  "darkness": [
    [
      "Follow the partial truths",
      "Banquo’s warning gains force because the title of Cawdor really does come true. What sounds like good evidence becomes the reason Macbeth trusts predictions he cannot fully understand."
    ],
    [
      "Use Banquo as a foil",
      "Banquo also has reason to hope for a royal future for his family. His concern about the source of the promise leaves Macbeth’s eagerness looking like a choice."
    ]
  ],
  "fair": [
    [
      "Connect opening and entrance",
      "Macbeth’s first words echo “foul” and “fair” before he speaks to the Witches. Shakespeare links his victory, won through slaughter, with their unsettling language. The echo invites comparison without proving they control him."
    ],
    [
      "Track how the pattern works",
      "The promise that no man “of woman born” can harm him sounds favourable and helps bring him to his defeat. The opening line prepares the audience for language that can work both ways."
    ]
  ],
  "trust": [
    [
      "Explain the irony",
      "Duncan says he could not read the old Cawdor’s face just before Macbeth enters. The audience has already heard Macbeth imagine murder, so Duncan’s trust feels dangerous even though his judgement sounds reflective."
    ],
    [
      "Compare rulers",
      "Duncan rewards service and gives trust. Malcolm later tests Macduff before trusting him. That contrast makes room to argue that a good king needs generosity and discernment."
    ]
  ],
  "brave": [
    [
      "Watch the public reputation change",
      "The Captain introduces Macbeth through another man’s praise. Malcolm closes the play with another public label, “butcher”. The framing makes us reconsider whom the violence served at each point."
    ],
    [
      "Keep the opening complicated",
      "The same battle report describes Macbeth cutting a man open. Shakespeare makes the violence disturbing even while Scotland celebrates it, so the capacity that makes him a threat is visible from the start."
    ]
  ],
  "unsex": [
    [
      "Read the invocation as a request",
      "The imperatives make Lady Macbeth sound commanding, but she asks spirits to supply the cruelty she thinks she needs. Her confidence contains an admission that she cannot simply summon this quality herself."
    ],
    [
      "Test her idea of gender against the play",
      "Her appeal assumes that pity would prevent effective action. Macduff later feels grief and still acts. That contrast helps show how the play questions the link between hardness and strength."
    ]
  ],
  "flower": [
    [
      "Use the host relationship",
      "Duncan arrives as a guest. The polite welcome in Act 1, Scene 6 makes the flower visible onstage while the audience knows the danger beneath it. Shakespeare lets spectators watch the deception take effect."
    ],
    [
      "Compare the Witches",
      "Like “fair is foul”, the image puts good and evil side by side. Lady Macbeth consciously uses that uncertainty as a tactic, which keeps human choices central to the tragedy."
    ]
  ],
  "sleep": [
    [
      "Look at who speaks",
      "Macbeth reports the voice, so the audience can read its accusation as his imagination or as a judgement he experiences as coming from outside himself. Either reading makes Duncan’s death impossible for him to leave behind."
    ],
    [
      "Follow sleep across the play",
      "Duncan is killed asleep, Macbeth expects to lose sleep, and Lady Macbeth finally relives the deed while asleep. A state associated with safety and rest becomes a way the crime returns."
    ]
  ],
  "fears": [
    [
      "Use the soliloquy",
      "Macbeth speaks privately after becoming king. The gap between his public status and private fear shows why the crown has failed to give him what he wanted."
    ],
    [
      "Follow the target",
      "Banquo was a fellow defender of Scotland. Macbeth begins to see Banquo’s virtues and future family as threats, showing how the pursuit of security can destroy loyalty."
    ]
  ],
  "scorpions": [
    [
      "Compare voice and action",
      "Macbeth confides the state of his mind but conceals his plan for Banquo. Shakespeare gives the marriage a turning point inside the same conversation."
    ],
    [
      "Track the consequences of power",
      "Once he has the crown, Macbeth imagines danger inside his own mind. The image shows how rule by suspicion can feed the violence that is supposed to make him safe."
    ]
  ],
  "blood-blood": [
    [
      "Look at the banquet",
      "The ghost sits in Macbeth’s place. A murder meant to secure his throne disrupts his ability to perform kingship in front of his guests."
    ],
    [
      "Hear a rule or an excuse",
      "The statement can recognise that violence brings consequences. It can also sound like Macbeth treats retaliation as inevitable while he continues choosing violence himself."
    ]
  ],
  "apparition-line": [
    [
      "Look at the stage image",
      "The promise comes from a bloody child, an image the audience can connect to birth and injury. Macduff’s revelation in Act 5 makes that clue legible after Macbeth has trusted the words."
    ],
    [
      "Separate promise from inference",
      "Macbeth hears a condition and assumes it covers everyone he will face. His eagerness for certainty matters as much as the Witches’ double meanings."
    ]
  ],
  "wren": [
    [
      "Notice the switch of scale",
      "Shakespeare moves from the king and his predictions in Act 4, Scene 1 to a small bird and its young in the next scene. The new scale shows what tyranny costs a household."
    ],
    [
      "Keep the judgement open",
      "Lady Macduff judges her husband by the duty to protect his family. His effort to help Scotland gives him another duty. The audience can recognise both and still see why she feels abandoned."
    ]
  ],
  "bleed": [
    [
      "Trace the blood motif",
      "In Act 2 blood marks the Macbeths’ hands. Here a patriot imagines a whole country bleeding. Shakespeare expands the harm from a guilty household to a wounded nation."
    ],
    [
      "Compare ideas of loyalty",
      "Macduff speaks for a “poor country”, while Macbeth fears losing his position. Their different language helps define public duty and private insecurity."
    ]
  ],
  "shadow": [
    [
      "Read the scene around it",
      "The speech follows news of the queen’s death and precedes the report that Birnam Wood is moving. Personal loss and the collapse of Macbeth’s confidence arrive together."
    ],
    [
      "Use the next image",
      "Macbeth calls life a “poor player” who briefly struts onstage. In a play about performing loyalty and kingship, the actor image makes worldly power sound temporary."
    ]
  ],
  "butcher": [
    [
      "Read a public verdict alongside private suffering",
      "Malcolm speaks as the incoming king. The audience has heard Macbeth’s despair and watched Lady Macbeth sleepwalk, so his summary can feel politically decisive and personally incomplete."
    ],
    [
      "Compare the opening report",
      "The Captain calls Macbeth “brave” for cutting down a rebel. Malcolm calls him a “butcher”. The bookend invites a judgement about what a leader’s violence is for, as well as what it does."
    ]
  ]
};

const characterArguments = {
  "lady": [
    [
      "Power in the marriage",
      "In Act 1, Scene 7, she makes murder a test of being “a man”. In Act 3, Scene 2, Macbeth keeps Banquo’s murder from her. The change in who gives instructions shows her loss of influence.",
      [
        "man",
        "scorpions"
      ]
    ],
    [
      "Guilt she can’t control",
      "Compare “little water” with “damned spot”. She tries to wash in both scenes. The gesture changes from hiding a crime to showing a conscience she can no longer silence.",
      [
        "water",
        "spot"
      ]
    ],
    [
      "Pity and judgement",
      "The audience sees her distress in private. Malcolm calls her “fiend-like” in public. That gap lets a response acknowledge her responsibility and explain why the play still invites pity.",
      [
        "spot",
        "butcher"
      ]
    ]
  ],
  "macbeth": [
    [
      "A hero and a tyrant use the same violence",
      "The Captain’s “brave Macbeth” and Malcolm’s “butcher” frame his rise and fall. Ask whom his violence serves at the start and whom it harms once he rules.",
      [
        "brave",
        "butcher"
      ]
    ],
    [
      "He recognises the risks",
      "In the Act 1 soliloquy Macbeth calls his motive “vaulting ambition”. He sees the reasons to protect Duncan, so prophecy and pressure help explain his choice without removing his responsibility.",
      [
        "vault",
        "apparition-line"
      ]
    ],
    [
      "Power makes him more fearful",
      "“Fears in Banquo” shows that being king hasn’t made him secure. His final “walking shadow” is the endpoint of a pursuit that promised fulfilment and delivered isolation.",
      [
        "fears",
        "shadow"
      ]
    ]
  ],
  "banquo": [
    [
      "A foil to Macbeth",
      "Banquo calls the Witches “instruments of darkness” after Cawdor’s title comes true. He sees why a true prediction could be bait. Macbeth finds the same event a reason to keep believing.",
      [
        "darkness",
        "fears"
      ]
    ],
    [
      "Caution coexists with hope",
      "In Act 3, Scene 1, Banquo suspects Macbeth played “foully” for the crown but hopes the Witches spoke truly about his own descendants. His hope makes his earlier warning more thoughtful.",
      [
        "darkness"
      ]
    ],
    [
      "His influence survives his death",
      "Fleance escapes, so the prophecy remains open. At the banquet Banquo’s ghost takes Macbeth’s place. An effort to secure the throne turns into a public display of its instability.",
      [
        "fears",
        "blood-blood"
      ]
    ]
  ],
  "duncan": [
    [
      "Generosity establishes a model of rule",
      "Duncan rewards Macbeth’s service and names an heir. That orderly succession gives the audience a standard against which to judge Macbeth’s seizure of the throne.",
      [
        "brave",
        "butcher"
      ]
    ],
    [
      "Trust is the source of the irony",
      "After recalling his “absolute trust” in the former Cawdor, he welcomes Macbeth. The repeated betrayal makes the audience see vulnerability in a quality that also makes Duncan generous.",
      [
        "trust",
        "flower"
      ]
    ],
    [
      "His murder reaches beyond the household",
      "Macbeth knows Duncan is his king and his guest. Their double bond makes the murder both a betrayal of hospitality and a disruption of Scotland’s rule.",
      [
        "vault",
        "bleed"
      ]
    ]
  ],
  "witches": [
    [
      "Their words make sense in more than one way",
      "The reversal in “Fair is foul” prepares the audience for their later promises. “None of woman born” sounds universal until Macduff exposes its narrow meaning.",
      [
        "fair",
        "apparition-line"
      ]
    ],
    [
      "The same prophecy permits different responses",
      "Banquo calls them “instruments of darkness”. Macbeth trusts what seems to confirm his hopes. The contrast helps students argue how much responsibility Macbeth retains.",
      [
        "darkness",
        "vault"
      ]
    ],
    [
      "Their entrances shape the audience’s expectations",
      "They open the play before the battle is reported, and Macbeth later seeks them out himself. That change shows him moving from hearing their words to depending on them.",
      [
        "fair",
        "apparition-line"
      ]
    ]
  ],
  "macduff": [
    [
      "His loyalty is to a wounded country",
      "“Bleed, bleed, poor country!” pictures Scotland as a wounded body. Compare Macbeth’s “fears in Banquo”: one thinks of Scotland’s injury, the other of a threat to his crown.",
      [
        "bleed",
        "fears"
      ]
    ],
    [
      "The family complicates his heroism",
      "Lady Macduff’s “poor wren” compares protection to a parent’s duty. His decision to leave can help Scotland and still leave his family dangerously exposed.",
      [
        "wren",
        "bleed"
      ]
    ],
    [
      "Feeling and action belong together",
      "“Also” in “I must also feel it as a man” makes grief part of manhood. He later fights Macbeth, showing that recognising pain needn’t weaken action.",
      [
        "feel",
        "man"
      ]
    ]
  ],
  "malcolm": [
    [
      "He learns to test loyalty",
      "In Act 4, Scene 3, Malcolm pretends he would make a terrible king to test Macduff. Compare Duncan’s “absolute trust”. The difference suggests that rightful rule also requires judgement.",
      [
        "trust",
        "bleed"
      ]
    ],
    [
      "He sets a standard for kingship",
      "His list of “king-becoming graces” includes justice and temperance. That list makes monarchy a set of duties, which helps explain why having the crown doesn’t make Macbeth a good king.",
      [
        "fears",
        "butcher"
      ]
    ],
    [
      "His last speech restores order and gives a verdict",
      "“Butcher” is powerful public shorthand. The audience can accept that Scotland needs a new ruler and still remember the private remorse and despair his verdict compresses.",
      [
        "butcher",
        "spot",
        "shadow"
      ]
    ]
  ],
  "lady-macduff": [
    [
      "Care is a form of courage",
      "Even the “poor wren” fights for its young. A small bird becomes her answer to a warrior’s decision to leave, making courage a question of whom you protect.",
      [
        "wren",
        "brave"
      ]
    ],
    [
      "The scene complicates loyalty",
      "The audience can see Macduff’s effort to save Scotland and still feel sympathy for the family he leaves. Shakespeare gives the cost of a public duty a voice of its own.",
      [
        "wren",
        "bleed"
      ]
    ],
    [
      "Her household makes tyranny visible",
      "The scene moves from teasing conversation to murder. The change makes the violence an attack on a family the audience has had time to recognise as people.",
      [
        "wren",
        "feel"
      ]
    ]
  ],
  "son": [
    [
      "His wit makes him a person before he is a victim",
      "When his mother asks how he will live, he answers “as birds do”. The humour and bird image make his voice distinctive and pick up her earlier comparison to a wren.",
      [
        "wren"
      ]
    ],
    [
      "His courage has a cost",
      "He calls the attacker a liar when Macduff is accused of treachery. The insult lets a child speak the loyalty that Macbeth’s rule punishes.",
      [
        "wren",
        "bleed"
      ]
    ],
    [
      "The loss changes Macduff’s idea of action",
      "The audience sees the child’s bond with his mother before Macduff hears what happened. His later refusal to rush past grief has a specific human cost behind it.",
      [
        "feel"
      ]
    ]
  ],
  "ross": [
    [
      "He carries public news that changes private lives",
      "Ross brings Macbeth the title of Cawdor, helping to make prophecy credible. Later he brings Macduff news of the murder. One report encourages hope, the other forces Scotland’s violence into the open.",
      [
        "darkness",
        "feel"
      ]
    ],
    [
      "His hesitation creates tension",
      "In Act 4, Scene 3, Ross initially says Macduff’s family were “well at peace” when he left them. The careful wording delays the truth and makes the later disclosure feel more painful.",
      [
        "feel"
      ]
    ],
    [
      "He shows the difficulty of speech under tyranny",
      "Ross tells Lady Macduff that people fear rumours and hardly know what they fear. His caution turns Macduff’s picture of a bleeding country into an everyday experience.",
      [
        "wren",
        "bleed"
      ]
    ]
  ],
  "fleance": [
    [
      "His future drives the present action",
      "The Witches predict kings descended from Banquo. Macbeth sees the child’s survival as a danger to his own dynasty, showing how a possible future can control a ruler’s choices.",
      [
        "darkness",
        "fears"
      ]
    ],
    [
      "A brief action undoes the plan",
      "Fleance escapes in Act 3, Scene 3. Shakespeare lets the audience know that the ambush has only partly succeeded, so Macbeth’s position remains insecure.",
      [
        "fears",
        "blood-blood"
      ]
    ],
    [
      "He provides a different kind of power",
      "Fleance has no army or crown. His importance comes from surviving, which Macbeth cannot command even after ordering Banquo’s murder.",
      [
        "fears"
      ]
    ]
  ],
  "porter": [
    [
      "Comedy changes the pace",
      "The knocking carries on after Duncan’s murder, but the Porter slows down the opening of the door. The delay leaves the audience waiting for the discovery while laughter and dread sit together.",
      [
        "sleep"
      ]
    ],
    [
      "Hell-gate changes the meaning of the castle",
      "The Porter imagines himself as “porter of hell-gate”. The house that appeared welcoming to Duncan becomes the entrance to hell in the joke.",
      [
        "flower",
        "spot"
      ]
    ],
    [
      "Equivocation joins language to guilt",
      "He jokes about an “equivocator” who cannot talk his way into heaven. The joke links deceptive speech to judgement and gives a way into the Witches’ later double meanings.",
      [
        "fair",
        "apparition-line"
      ]
    ]
  ],
  "captain": [
    [
      "He builds Macbeth’s reputation before we see him",
      "The Captain names “brave Macbeth” in a report to Duncan. His viewpoint makes the audience meet a public hero before it hears that hero’s private desires.",
      [
        "brave",
        "vault"
      ]
    ],
    [
      "His praise carries violent detail",
      "The description of Macbeth cutting Macdonwald open makes his courage impressive and disturbing at once. Later murders use a capacity the opening already showed.",
      [
        "brave",
        "blood-blood"
      ]
    ],
    [
      "Compare this public voice with Malcolm’s",
      "“Brave” and “butcher” come from two speakers judging what Macbeth has done to Scotland. The change in label helps make violence a question of allegiance and power.",
      [
        "brave",
        "butcher"
      ]
    ]
  ],
  "apparition": [
    [
      "Its form is a clue",
      "The Second Apparition is a bloody child. Its image makes birth and blood part of the staging before Macbeth learns how Macduff was born.",
      [
        "apparition-line"
      ]
    ],
    [
      "Its reassurance makes Macbeth careless",
      "Macbeth hears “none” as total protection. The promise sounds precise, but his inference is broader than the words can justify.",
      [
        "apparition-line",
        "fair"
      ]
    ],
    [
      "It tests the question of free will",
      "Macbeth sought out the Witches and chooses what to do with what he hears. Revisit the scene alongside Banquo’s caution to argue how prophecy and choice interact.",
      [
        "darkness",
        "apparition-line"
      ]
    ]
  ],
  "doctor": [
    [
      "An outsider lets the audience see private guilt",
      "The Doctor watches the handwashing and knows that treating an ordinary illness won’t answer it. His position makes the audience think about what kind of suffering it is seeing.",
      [
        "spot"
      ]
    ],
    [
      "His language points towards conscience",
      "“More needs she the divine than the physician” separates bodily treatment from spiritual help. This makes the possibility of judgement in “damned” more specific.",
      [
        "spot",
        "sleep"
      ]
    ],
    [
      "The king can’t order a cure",
      "In Act 5, Scene 3, Macbeth asks the Doctor to treat a “mind diseased”. The scene exposes the limits of royal command, just as Lady Macbeth’s command to the spot fails.",
      [
        "spot",
        "scorpions"
      ]
    ]
  ],
  "gentlewoman": [
    [
      "Her caution shows the risk of speaking",
      "She tells the Doctor she will not repeat Lady Macbeth’s words without a witness. In a court shaped by fear, telling the truth about the queen has consequences.",
      [
        "fears",
        "spot"
      ]
    ],
    [
      "Her observation makes guilt visible",
      "She draws attention to Lady Macbeth’s repeated handwashing. Shakespeare uses an ordinary attendant to notice the action that exposes the queen’s private distress.",
      [
        "water",
        "spot"
      ]
    ],
    [
      "The witnesses change the power dynamic",
      "Lady Macbeth once told her husband what to do and what to hide. The Gentlewoman and Doctor now watch her speak and act without knowing she is being observed.",
      [
        "man",
        "spot"
      ]
    ]
  ]
};

