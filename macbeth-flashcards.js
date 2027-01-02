// Each anchor pairs an exact quote fragment with a heading and revision cues.
const macbethFlashcards = {
  "fair": {
    context: "In the opening scene, the Witches agree to meet Macbeth after a battle. They chant this just before they leave.",
    anchors: [
      ["Fair", "Same sound, words reversed", "“Fair” means good and “foul” means bad. The repeated f (alliteration) makes the opposites sound alike.", "The words flip (chiasmus), yet the rhythm and the repeated “is” make both claims sound equally certain."],
      ["foul", "Macbeth can see both sides", "In his first line, Macbeth says “foul and fair”. “And” lets both descriptions fit.", "The Captain has just called him “brave” while describing how he cut down the rebel Macdonwald. The victory earns praise even though the killing is brutal."],
      ["foul is fair", "Macbeth hears the meaning he wants", "A spirit the Witches summon says nobody “of woman born” can harm Macbeth. He takes that to mean he’s safe.", "Macduff reveals he was cut from his mother’s womb. The Witches kept their word to his “ear” and broke it to his “hope”. He heard the words and trusted the meaning he wanted."],
    ],
    essayUse: "Link the opening chant to “foul and fair” and “none of woman born”. Macbeth can see two sides to a battle, then hears only the meaning that makes him feel safe.",
  },
  "brave": {
    context: "A wounded Captain tells King Duncan how Macbeth fought to defend Scotland. The audience hears this before Macbeth appears.",
    anchors: [
      ["brave", "A name earned in public", "The Captain calls Macbeth “brave” in front of King Duncan, before Macbeth appears.", "The Captain praises a brutal killing because Macbeth is defending the king."],
      ["Macbeth", "Compare Malcolm’s last judgement", "After Macbeth dies, Malcolm calls him a “butcher” in public.", "Both speakers judge Macbeth’s violence. Ask who it serves in each scene."],
    ],
    essayUse: "Pair this with Malcolm’s “butcher” to argue that the play judges Macbeth’s violence by who it serves. At first it protects Duncan. Later it protects Macbeth’s own power.",
  },
  "darkness": {
    context: "The Witches have predicted that Macbeth will be king. When he learns he is Thane of Cawdor, just as they predicted, Banquo warns him to be careful.",
    anchors: [
      ["Instruments", "Truth can be used as bait", "“Instruments” means tools. Banquo calls the true predictions “honest trifles”, small truths that can win trust.", "Macbeth has become Thane of Cawdor. Banquo fears that this true prediction will make the promise of a crown easier to believe."],
      ["darkness", "Two men hear the same promise", "“Darkness” suggests a purpose the listener cannot see. Banquo has reason to believe the Witches too, since they predict kings in his family.", "Banquo warns Macbeth. Macbeth starts imagining the murder that could bring him the crown."],
    ],
    essayUse: "Start with Banquo warning Macbeth about small truths, then use “none of woman born” to show Macbeth acting on the very kind of promise Banquo warned him about.",
  },
  "trust": {
    context: "Duncan has just learnt that the former Thane of Cawdor betrayed him. He reflects on trusting him as Macbeth arrives.",
    anchors: [
      ["absolute", "Duncan knows trust has limits", "Duncan has just said that a face cannot tell him what someone is thinking.", "“Absolute” means complete. Duncan’s certainty went further than what he could know."],
      ["trust", "The next Cawdor walks in", "Macbeth enters with the former traitor’s title. The audience has heard him imagine murder.", "Later at Macbeth’s castle, Duncan calls it a “pleasant seat”. The audience knows his hosts plan to kill him, so his confidence has become dangerous again."],
    ],
    essayUse: "Pair this with “innocent flower”. Duncan’s trust explains why a friendly welcome can hide the danger from him.",
  },
  "unsex": {
    context: "King Duncan is coming to stay. Lady Macbeth asks spirits to strip away the qualities she associates with being a woman, so she can help carry out the murder.",
    anchors: [
      ["unsex", "She tries to replace care with cruelty", "“Unsex” is a command. Moments later she asks the spirits to take her “milk for gall”, a bitter liquid.", "She imagines trading the ability to care for the cruelty she thinks she needs."],
      ["me", "The order reveals a dependence", "“Me” makes her the person acted on. She gives the order, yet the strength she wants has to come from the spirits."],
      ["here", "What she shuts out comes back", "“Here” makes her focus on getting through the murder. Much later she rubs her hands in her sleep as if she can still see blood.", "She could demand a change in the moment. The sleepwalking shows how little control she has over what she remembers."],
    ],
    essayUse: "Link “here” to “Out, damned spot!”. Lady Macbeth tries to change how she feels in one moment. Later those feelings return when she has the least control.",
  },
  "flower": {
    context: "Before King Duncan arrives, Lady Macbeth tells Macbeth to welcome him while hiding their plan to kill him.",
    readings: {
      top: [
        ["look", "Two commands, two roles", ["“Look like” tells Macbeth what to show Duncan.", "“Be” tells Macbeth what threat to conceal."]],
        ["like", "Soft l sounds", ["The /l/ in “look like” and “flower” can make the welcome sound inviting."]],
        ["flower", "The audience knows the plan", ["Later, Duncan calls the castle a “pleasant seat”. He feels safe. The audience already knows his hosts plan to kill him."]],
      ],
      bottom: [
        ["but", "The change in sound", ["The sharp b sounds in “But be” break into the softer l sounds as the serpent appears."]],
        ["serpent", "The serpent can recall Eve", ["The biblical serpent tempts Eve. Lady Macbeth urges Macbeth to play the serpent while tempting him to kill Duncan."]],
        ["under", "A host can hide the danger", ["“Under’t” makes the flower a hiding place. Before the murder Macbeth admits that “as his host” he ought to protect Duncan.", "That duty is the very thing that makes his welcome believable."]],
      ],
    },
    essayUse: "Pair this with “an absolute trust”. Duncan’s habit of trusting appearances gives Lady Macbeth’s plan a chance to work.",
  },
  "man": {
    context: "Macbeth has decided against murdering Duncan. Lady Macbeth tries to change his mind by questioning his courage.",
    anchors: [
      ["When", "She makes courage a condition", "“When … then” makes manhood depend on agreeing to kill Duncan. Just before, Macbeth has said a man should know where to stop."],
      ["durst", "She changes the question", "“Durst” means “dared”. It shifts the argument from whether murder is right to whether Macbeth has the nerve to do it.", "Later, Macbeth uses the same pressure when he tells Banquo’s hired killers they are men only “in the catalogue”."],
      ["a man", "Macduff offers a different test", "After his family is killed, Macduff says he must “feel it as a man”.", "Lady Macbeth makes courage a reason to cause harm. Macduff insists courage can include grieving for the people harmed."],
    ],
    essayUse: "Put Lady Macbeth’s “a man” beside Macduff’s “feel it as a man”. One uses courage to pressure someone into killing. The other makes room to grieve for the people killed.",
  },
  "vault": {
    context: "Alone before the murder, Macbeth lists reasons to protect Duncan. He then asks himself what is driving him to kill the king.",
    anchors: [
      ["Vaulting", "The leap contains its own fall", "“Vaulting” suggests a powerful leap. Macbeth says it “o’erleaps itself” and falls, so the force that lifts it also brings it down.", "He sees that danger before he kills Duncan."],
      ["ambition", "Getting there brings a new fear", "Alone, Macbeth names ambition as his only spur. The murder is his choice.", "As king, he calls it a “fruitless crown” because he believes Banquo’s descendants will succeed him. Getting the crown pushes him towards another murder."],
    ],
    essayUse: "Start with the leap in “vaulting ambition” and finish with “walking shadow”. Macbeth once had a clear goal. By the time he has the crown, he can no longer see what he wanted it for.",
  },
  "water": {
    context: "After Macbeth kills Duncan, Lady Macbeth goes back to leave the daggers with Duncan’s guards. When she returns, she says a little water will clean their hands.",
    anchors: [
      ["little", "Two different things to wash away", "Her “little water” answers Macbeth’s fear that even Neptune’s ocean cannot clean his hand.", "She is thinking about a visible stain. He is already thinking about how to live with what he did."],
      ["clears us", "Clean hands sound like freedom from guilt", "“Clears us” makes washing off the blood and being free of guilt sound like the same thing.", "Later, she rubs her hands in her sleep and cries “Out, damned spot!” even though the people watching see no blood."],
      ["this deed", "An easy task becomes endless", "“This deed” lets her speak about the crime as a task they can move past.", "The evidence washes away quickly. Her memory makes the same task feel endless."],
    ],
    essayUse: "Link this to “Out, damned spot!” to show how Shakespeare repeats the action of washing. A task that takes moments after the murder becomes one Lady Macbeth cannot leave behind.",
  },
  "neptune": {
    context: "Just after killing Duncan, Macbeth looks at the blood on his hands and wonders whether he can ever wash it away.",
    anchors: [
      ["all great Neptune’s ocean", "A task too big for a sea god", "Neptune is a sea god. Even his whole ocean seems too small to Macbeth.", "Lady Macbeth answers with “a little water”. She wants to remove the evidence. He is already thinking about guilt."],
      ["wash this blood", "The washing works in reverse", "Macbeth imagines “Making the green one red”. His bloody hand would stain the whole sea.", "The water fails to clean him. Instead his guilt seems to spread."],
      ["my hand", "He judges himself first", "The repeated “my hand” keeps Macbeth’s part in the murder in view as the image grows.", "Duncan’s body has yet to be discovered. Macbeth already sees his own hand as evidence against him."],
    ],
    essayUse: "Follow the blood from “my hand” to “Bleed, bleed, poor country!”. Macbeth first fears what the murder has done to him. Later Macduff shows what his rule has done to Scotland.",
  },
  "sleep": {
    context: "After killing Duncan while the king slept, Macbeth tells Lady Macbeth that he thought he heard a voice accuse him.",
    anchors: [
      ["Macbeth", "He can hear his own conscience", "We learn about the voice through Macbeth’s account. It says his name before anyone else knows he killed Duncan."],
      ["murder", "The punishment echoes the crime", "Macbeth killed Duncan while Duncan slept. The voice uses “murder” for what he has done to his own rest.", "It calls sleep “innocent”, so what Macbeth destroyed sounds harmless and worth protecting."],
      ["sleep", "Later, sleep offers no escape", "Lady Macbeth appears asleep but rubs her hands as if she can still see blood.", "Macbeth fears losing rest. She shows that the murder can come back even when you are asleep."],
    ],
    essayUse: "Pair this with “Out, damned spot!”. Macbeth fears losing sleep after the murder. Lady Macbeth eventually sleeps, and the murder still returns through what she does with her hands.",
  },
  "fears": {
    context: "Now king, Macbeth is alone. He fears Banquo because the Witches said that Banquo’s descendants would inherit the throne.",
    anchors: [
      ["Our", "A king’s voice cannot hide his fear", "Macbeth uses the royal “Our” while he is alone. In the same sentence he admits how deeply afraid he is.", "He has just said being king means nothing unless he can be “safely thus”."],
      ["fears in Banquo", "He acts on a fear about the future", "The Witches predicted kings in Banquo’s family. Macbeth decides to have Banquo killed so he can feel secure."],
      ["stick deep", "The threat is already inside him", "“Stick deep” makes fear sound lodged inside Macbeth, although he names Banquo as the danger.", "After the murder, Banquo’s ghost appears to Macbeth at the banquet. His guests see his reaction. Killing Banquo fails to remove the fear."],
    ],
    essayUse: "Use “stick deep” with “blood will have blood” to show why killing Banquo fails. Macbeth removes the man he fears and then faces the same fear at the banquet.",
  },
  "scorpions": {
    context: "Macbeth is now king. He tells Lady Macbeth he is tormented by thoughts of Banquo and Fleance, while keeping his murder plan from her.",
    anchors: [
      ["full", "Getting the crown brings new fears", "“Full” suggests Macbeth has no room for peace. He used to worry about getting the crown. Now he worries about keeping it."],
      ["scorpions", "The danger is in his mind", "Scorpions sting. Macbeth names Banquo and Fleance, yet the creatures he imagines are inside his own mind.", "His fear hurts him and gives him a reason to arrange another killing."],
      ["my mind", "She hears his fear, but not his plan", "Lady Macbeth helped plan Duncan’s murder. Now Macbeth tells her to be “innocent of the knowledge” about what he has arranged.", "“My mind” is his fear to share. He keeps the decision about how to act on it to himself."],
    ],
    essayUse: "Compare Lady Macbeth directing the welcome in “innocent flower” with Macbeth telling her to be “innocent of the knowledge”. He now decides for himself how to act on his fears.",
  },
  "blood-blood": {
    context: "At the royal banquet, Macbeth sees the ghost of Banquo, whose death he arranged. Afterwards he tells Lady Macbeth that blood will bring more blood.",
    anchors: [
      ["will have blood", "A choice starts to sound inevitable", "“Will” makes another act of violence sound certain. The first “blood” seems to demand the second.", "The audience knows that Macbeth chose to have Banquo killed."],
      ["they say", "His fear becomes a general rule", "“They say” makes his private fear sound like an old warning. He speaks as if violence has a force of its own."],
      ["blood will have blood", "The ghost gives the repetition a shape", "Macbeth had Banquo killed to feel safer. Banquo returns to him as a ghost at the banquet.", "The guests see Macbeth’s frightened reaction. The murder meant to secure his power now weakens his public authority."],
    ],
    essayUse: "Link this to “Our fears in Banquo stick deep”. A private fear leads Macbeth to order a murder, and the murder puts that fear on show in front of his guests.",
  },
  "apparition-line": {
    context: "Macbeth goes back to the Witches for answers. An armed head warns him about Macduff. The next apparition, a bloody child, gives him this promise.",
    anchors: [
      ["none", "Confidence and doubt", "After hearing “none”, Macbeth dismisses the warning about Macduff. Then he decides Macduff must die anyway to make himself “double sure”.", "The need to be doubly sure shows how little peace the guarantee gives him."],
      ["of woman born", "The stage offers a clue", "Macbeth hears “born” as a word that covers everyone. The messenger is a bloody child, which may hint at the unusual birth Macduff later reveals.", "Macbeth listens to the promise of safety and misses what the audience can see onstage."],
    ],
    essayUse: "Pair “none of woman born” with Banquo’s “instruments of darkness”. Banquo looks for the danger hidden in a promise. Macbeth acts on the assurance he wants to hear.",
  },
  "wren": {
    context: "After Macduff leaves for England, Lady Macduff questions why he has left his family behind. She compares their situation to a bird defending its young.",
    anchors: [
      ["poor", "The smaller the bird, the braver the act", "“Poor” and “most diminutive” stress how little chance a wren has against an owl. It still risks itself to protect its young.", "Later in the scene the murderers arrive. The audience sees how much danger the family faces without protection."],
      ["wren", "Judge courage by who it protects", "At the start the Captain calls Macbeth “brave” for fighting for Duncan.", "Lady Macduff measures bravery by the lives a fighter protects. The warrior praised earlier is now the king sending killers to their home."],
    ],
    essayUse: "Compare the wren with “brave Macbeth”. The contrast asks who a show of courage protects, especially once the man praised in battle sends killers to a family’s home.",
  },
  "feel": {
    context: "Macduff learns that Macbeth had his wife and children killed. Malcolm urges him to respond to the news like a man.",
    anchors: [
      ["must", "He treats grief as a duty", "“Must” makes feeling sound like something Macduff owes his family after their murder."],
      ["also", "He makes space for two responses", "Malcolm says to face the news “like a man”. “Also” lets Macduff put grief alongside action."],
      ["as a man", "The pressure to prove himself remains", "Lady Macbeth earlier makes killing Duncan a test of manhood. Even Macduff later calls crying “play the woman”.", "He still feels the pressure to treat tears as feminine. His earlier insistence on feeling the loss shows how hard, and how necessary, it is to make room for grief."],
    ],
    essayUse: "Pair this with “When you durst do it”. Both speakers care what it means to be a man. Macduff makes feeling the loss part of courage.",
  },
  "bleed": {
    context: "In England, Malcolm doubts whether he can trust Macduff. Macduff cries out for Scotland, which is suffering under Macbeth’s rule.",
    anchors: [
      ["Bleed, bleed", "One murder grows into a national wound", "After killing Duncan, Macbeth looks at the blood on “my hand”. He thinks about a stain he carries himself.", "The repeated “Bleed, bleed” gives the whole country a wound that keeps bleeding."],
      ["poor country", "What a loyal man looks at", "“Poor country” shows pity for people living under Macbeth. Later in the conversation Malcolm says a new “gash” is added each day.", "Both men judge rule by what it does to Scotland. Macbeth’s private guilt has become suffering the country has to live through."],
    ],
    essayUse: "Start with Duncan’s blood on “my hand”, then move to Scotland’s new “gash” each day. The damage grows from Macbeth’s personal guilt into a country’s suffering.",
  },
  "spot": {
    context: "Much later in the play, Lady Macbeth walks in her sleep. A Doctor and a Gentlewoman watch her rub her hands as if washing away blood.",
    anchors: [
      ["Out", "The command outlasts her power", "“Out” recalls the orders she gave around Duncan’s murder. Then she could direct Macbeth. Now she cannot make an imagined stain go away."],
      ["damned", "She may feel condemned herself", "“Damned” curses the stain and can suggest her own fear of judgement.", "The Doctor says she needs a “divine”, a clergyman, more than a physician. He sees suffering that he cannot treat as a bodily illness."],
      ["spot", "The smallest stain will not go", "Earlier she says “a little water” can clear them. The Doctor and Gentlewoman now see her washing with no blood to remove.", "The audience can see her guilt in what her hands do. A spot that exists in her memory is harder to remove than a real stain."],
    ],
    essayUse: "Pair “spot” with “little water”. Both make the problem sound small. The repeated washing shows how much harder it is to deal with once the stain is a memory.",
  },
  "shadow": {
    context: "Macbeth is under siege when he hears that Lady Macbeth has died. He pauses to think about the point of living.",
    anchors: [
      ["Life’s but", "A personal loss becomes a judgement about life", "Macbeth has just heard that his wife has died. “Life’s but” means life is only this, as if his despair tells him what all life is worth."],
      ["walking", "The leap becomes a walk", "Before Duncan’s murder, “vaulting” ambition moves Macbeth upwards towards a prize.", "Now “walking” sounds like movement with no aim. He has the crown and cannot see what it is for."],
      ["shadow", "Power lasts as long as a performance", "A “shadow” looks real but has no substance. Macbeth also imagines an actor who “struts and frets”.", "“Struts” suggests pride and “frets” suggests worry. The performance ends when the actor is “heard no more”."],
    ],
    essayUse: "Put “walking” beside “vaulting”. The leap towards the crown becomes a walk with nowhere to go, then the brief performance of a king who will be “heard no more”.",
  },
  "butcher": {
    context: "Macbeth has been killed and Malcolm is about to take the throne. Malcolm gives his public judgement of Macbeth and Lady Macbeth.",
    anchors: [
      ["dead", "Who gets the last word", "“Dead” means Macbeth can no longer answer. Malcolm gets to name him in front of the people who will now follow him.", "The judgement is part of a transfer of power."],
      ["butcher", "Killing loses its honour", "The Captain first calls him “brave Macbeth” for fighting in Duncan’s service. Malcolm’s “butcher” judges the killing Macbeth did to take and keep power.", "Both labels describe a man capable of violence. Who it serves changes how it is judged."],
      ["fiend-like queen", "Compare what Malcolm and the audience know", "Malcolm calls Lady Macbeth “fiend-like”, meaning like an evil spirit. He is judging harm she helped cause.", "The audience has also seen her sleepwalking and trying to wash away imagined blood. Her suffering is part of what the verdict leaves out."],
    ],
    essayUse: "Use “brave Macbeth” to trace how the verdict changes, and “Out, damned spot!” to ask what Malcolm’s final verdict leaves out about Lady Macbeth.",
  },
};
