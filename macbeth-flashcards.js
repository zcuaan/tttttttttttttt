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
  "unseamed": {
    context: "Before Macbeth appears, a wounded Captain tells King Duncan how Macbeth killed the rebel Macdonwald in battle.",
    anchors: [
      ["unseamed", "A body described like clothing", "To unseam something is to open it along a seam. The Captain makes a man’s body sound like a piece of cloth Macbeth can cut open."],
      ["nave to th’ chops", "The detail that earns praise", "“Nave” means navel and “chops” means jaws. The Captain describes the whole cut, and Duncan responds by calling Macbeth a “worthy gentleman”."],
    ],
    essayUse: "Pair Duncan’s praise here with Malcolm’s “butcher”. Both men hear about brutal violence. Their judgement changes with who Macbeth is fighting for.",
  },
  "minds-construction": {
    context: "Duncan has just heard that the old Thane of Cawdor admitted betraying him. He says he cannot tell what someone is thinking by looking at their face.",
    anchors: [
      ["no art", "Duncan thinks the problem is unsolvable", "“Art” means a skill. Duncan admits that even a king has no skill that lets him read a person’s thoughts."],
      ["mind’s construction", "The thoughts he cannot see", "“Construction” means how something is put together. Duncan once felt “absolute trust” in Cawdor even though he could not see what was going on in his mind."],
      ["face", "The next Thane walks in", "Macbeth enters with Cawdor’s old title. The audience has heard him imagine murder and now watches Duncan praise him.", "At the end of Act 1, Macbeth says a “false face” must hide his plan. He deliberately uses the gap Duncan has just described."],
    ],
    essayUse: "Link Duncan’s “face” with Macbeth’s “false face”. Duncan explains why appearances can fool him. Macbeth shows how he plans to make use of that.",
  },
  "stars-hide": {
    context: "Duncan names his son Malcolm as his heir. Macbeth sees Malcolm as an obstacle to the crown and speaks his thoughts aside, where the audience can hear him.",
    anchors: [
      ["hide your fires", "He asks the stars to go dark", "The command “hide” shows Macbeth wants to control what can be seen. He has just heard that Malcolm stands between him and the crown."],
      ["light see", "Light becomes a witness", "Macbeth speaks as if light itself could see what he wants. He already feels he has something to conceal."],
      ["black and deep desires", "He recognises the danger in what he wants", "“Black” makes his desire sound shameful. “Deep” makes it sound buried inside him.", "In “false face”, he later decides how to hide those thoughts from the people around him."],
    ],
    essayUse: "Put “hide your fires” beside “false face must hide”. In the first scene he wants darkness to conceal what he wants. By the second he has decided what he will show people instead.",
  },
  "milk-kindness": {
    context: "Lady Macbeth has read Macbeth’s letter about the Witches’ prediction. She worries he is too kind to take the quickest route to the crown.",
    anchors: [
      ["too full", "She makes kindness sound excessive", "“Too” makes a good quality sound like a problem. She thinks Macbeth has plenty of ambition and too much kindness to kill for it."],
      ["milk", "Care becomes something she wants to remove", "Milk suggests feeding and caring for a child. Later she asks the spirits to take her “milk for gall”, a bitter liquid."],
      ["human kindness", "What she has to push past", "“Human” makes kindness sound like a normal part of being a person. Lady Macbeth treats it as an obstacle because she is judging Macbeth by how quickly he can become king."],
    ],
    essayUse: "Pair “milk of human kindness” with “milk for gall”. Lady Macbeth treats care as a weakness in Macbeth, then asks the spirits to replace it in herself.",
  },
  "false-face": {
    context: "Macbeth has agreed to kill Duncan. Earlier Lady Macbeth told him to look like an innocent flower. Now Macbeth says how he will put that advice into practice.",
    anchors: [
      ["False face", "The disguise is now Macbeth’s idea too", "The repeated f sound connects “false face” and “false heart”. He puts deception in his outward expression and in the intention it covers."],
      ["must hide", "He makes concealment part of the plan", "“Must” gives the disguise the force of a rule. Once he chooses murder, he sees a welcoming face as something the plan depends on."],
      ["false heart", "The audience knows the intention", "Earlier Duncan said he cannot read the mind in the “face”. Now Macbeth tells the audience exactly what Duncan will fail to see."],
    ],
    essayUse: "Set “false face” alongside “innocent flower”. Lady Macbeth first explains the disguise. Macbeth now puts the same plan into his own words.",
  },
  "dagger-vision": {
    context: "Alone on his way to kill Duncan, Macbeth thinks he sees a dagger in front of him. He reaches for it and finds he cannot touch it.",
    anchors: [
      ["Is this a dagger", "He doubts his own eyes", "Macbeth asks a question instead of telling the audience what he sees. We have to share his uncertainty."],
      ["before me", "The vision seems to lead him", "The dagger points him along the route he was already going to take. He also calls it a “dagger of the mind”, so it might come from his own thoughts."],
      ["handle toward my hand", "The choice is still his", "The handle is facing him as if the weapon is being offered. He cannot take it, then draws his own dagger onstage."],
    ],
    essayUse: "Use this after “vaulting ambition”. First Macbeth names what is pushing him towards murder. Then Shakespeare shows what that pressure feels like while he still has to draw the real weapon himself.",
  },
  "safely-thus": {
    context: "Macbeth has already become king. Speaking alone, he says the crown means nothing unless he can hold on to it. He fears the Witches’ prediction that Banquo’s family will produce kings.",
    anchors: [
      ["To be thus", "The goal he has already reached", "“Thus” means being king. Macbeth has what he wanted, yet he speaks of it as just a position he is in."],
      ["nothing", "The crown loses its value", "“Nothing” makes the title sound worthless unless he can feel secure. Getting the crown has changed what Macbeth wants."],
      ["safely thus", "One word sets a new condition", "The second “thus” is the same position. “Safely” is the condition Macbeth now adds, and it helps explain why he orders Banquo’s murder.", "Banquo’s ghost later frightens him in front of his guests, so the murder makes his grasp on power look weaker."],
    ],
    essayUse: "Put “safely thus” beside “blood will have blood”. Macbeth orders a murder to feel secure, then the consequences make his insecurity visible to others.",
  },
  "stepped-in-blood": {
    context: "After Banquo’s ghost disrupts the banquet, Macbeth tells Lady Macbeth he feels so deep in violence that turning back would be as hard as going on.",
    anchors: [
      ["in blood", "A stain has become a place to stand", "After killing Duncan, Macbeth wanted to wash blood from his hand. Now he imagines so much blood that he is standing in it."],
      ["wade no more", "Stopping still appears possible", "“Wade” makes moving through the blood sound slow and hard. “Stepped” reminds us that Macbeth got there by taking steps himself."],
      ["as tedious", "He weighs effort instead of right and wrong", "Macbeth says going back would be as hard as carrying on. He uses the effort of stopping to make more violence sound like a reasonable choice."],
    ],
    essayUse: "Start with the blood on “my hand” and move to “I am in blood”. Macbeth first wants to get the blood off. Later he uses how far he has gone to explain why he will keep going.",
  },
  "perfumes-arabia": {
    context: "Lady Macbeth is sleepwalking. She thinks she can still smell blood on her hand even though the Doctor and Gentlewoman see no blood.",
    anchors: [
      ["All the perfumes", "A scale as large as Macbeth’s ocean", "“All” makes her imagine the biggest supply she can. Earlier she thought “a little water” would do. Now she sounds like Macbeth asking for Neptune’s whole ocean."],
      ["sweeten", "The blood has become a smell she cannot shake", "In her sleep she tries to remove a smell even though the watchers see no blood. Her guilt has outlasted the physical stain."],
      ["little hand", "The word “little” changes sides", "Earlier “little” described the water that could clean their hands. Now it describes the hand that even all the perfume cannot help."],
    ],
    essayUse: "Put “a little water” beside “all the perfumes” and “this little hand”. The repeated word “little” shows how completely her confidence about washing away the blood has changed.",
  },
  "charmed-life": {
    context: "During the final fight, Macbeth tells Macduff that a spell protects him. He is relying on the prophecy that nobody “of woman born” can harm him.",
    anchors: [
      ["I bear", "He speaks as if he carries protection into battle", "“Bear” means carry. Macbeth talks as though the prophecy gives him protection he can bring with him. He tells Macduff to use his sword on someone else."],
      ["charmed life", "His certainty lasts until Macduff replies", "“Charmed” means magically protected. Macduff replies “Despair thy charm” and explains that he was cut from his mother’s womb.", "Macbeth calls the Witches “juggling fiends”. What sounded like protection now looks like a trick."],
    ],
    essayUse: "Start with “none of woman born” and end with Macduff’s “Despair thy charm”. The change shows how quickly Macbeth’s confidence collapses when someone makes him read the prophecy differently.",
  },
};
