import { Scenario } from '@/types'

export const scenarios: Scenario[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. CRUNCH TIME — Self-Management, Easy
  // ─────────────────────────────────────────────────────────────
  {
    id: 'crunch-time',
    title: 'Crunch Time',
    subtitle: 'AP Bio test tomorrow. The group chat will not stop.',
    competency: 'self-management',
    difficulty: 1,
    character: 'Marco',
    setting: 'Sunday, 10 PM',
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        text: "Sunday, 10 PM. AP Bio test tomorrow — cellular respiration, enzyme kinetics, the immune cascade. You've had your notes open for an hour. Your actual progress: four pages. The problem is the group chat. Someone found a BeReal from Maya's party and the takes are unhinged. It's legitimately, objectively funny. And every time you look away, you feel the buzz and look back. You're not studying. You're watching yourself not study.",
        choices: [
          {
            id: 'a',
            text: 'Toss your phone in your closet and set a 25-minute timer',
            consequence: "The first few minutes feel weirdly loud — like you took out your earbuds and suddenly noticed the room. Then your brain actually settles. You get through a full chapter before the timer goes off.",
            nextNodeId: 'mid-a',
          },
          {
            id: 'b',
            text: 'Put on a lo-fi playlist and try to study with your phone on the desk',
            consequence: "The lo-fi is soothing but it doesn't fix anything. Every buzz is magnetic. You're not studying — you're performing studying while also watching the drama at 20%.",
            nextNodeId: 'mid-b',
          },
          {
            id: 'c',
            text: 'Post "STOP I literally have a test rn" in the chat, then try to study',
            consequence: "The solidarity is overwhelming. Someone sends a motivational reel. Someone else sends the parody of that reel. You've been in the chat for another 20 minutes and haven't read a single page.",
            nextNodeId: 'mid-c',
          },
        ],
      },

      'mid-a': {
        id: 'mid-a',
        text: "One chapter done. Your notes have actual new highlights in them. It's 11 PM and you can still hear faint buzzing from the closet — someone is clearly still going off. Two chapters left. You feel the pull — not the chat specifically, just the permission to stop.",
        choices: [
          {
            id: 'a1',
            text: 'Push through — two more chapters, then done',
            consequence: "You finish at 12:30 AM. Tired but not panicked. You fall asleep knowing you actually covered the material and not just vibed near it.",
            nextNodeId: 'end-a1',
          },
          {
            id: 'a2',
            text: '"I deserve five minutes" — grab the phone',
            consequence: "45 minutes later, you're still scrolling. The five-minute reward ate the rest of the session whole.",
            nextNodeId: 'end-a2',
          },
          {
            id: 'a3',
            text: 'Switch to Pomodoro: 25 min focused, 5 min phone break',
            consequence: "It actually works. The breaks feel earned. The study blocks feel doable. You get through 1.5 more chapters — not everything, but structured and real.",
            nextNodeId: 'end-a3',
          },
        ],
      },

      'mid-b': {
        id: 'mid-b',
        text: "It's 11 PM. You've covered maybe half a chapter. The lo-fi is still going. Your phone is still right there. You're behind and tired and lowkey annoyed at yourself.",
        choices: [
          {
            id: 'b1',
            text: 'Turn off all notifications for 90 minutes — full send',
            consequence: "Once the buzzing stops, so does the compulsion. Two chapters before midnight. When you check the chat after, nothing that happened while you were offline actually mattered.",
            nextNodeId: 'end-b1',
          },
          {
            id: 'b2',
            text: 'Close the textbook and set a 6 AM alarm to finish in the morning',
            consequence: "6 AM is brutal. One chapter in a panic with coffee going cold. The test exposes exactly what you didn't get to.",
            nextNodeId: 'end-b2',
          },
          {
            id: 'b3',
            text: 'Text a friend: "Quiz me on cellular respiration at midnight"',
            consequence: "Your friend actually quizzes you. Which means you actually learn the chapter instead of just reading it. The accountability turned passive studying into retrieval practice.",
            nextNodeId: 'end-b3',
          },
        ],
      },

      'mid-c': {
        id: 'mid-c',
        text: "The group chat has now adopted your studying as a group activity. Someone ranked all the AP classes by how much they make you cry. It's 11:15 PM. You have covered zero pages since you posted.",
        choices: [
          {
            id: 'c1',
            text: 'Log out of everything until 11:30 PM',
            consequence: "Clean break. Two chapters down before midnight. When you logged back in, the chat had already moved on — three minutes to catch up on nothing important.",
            nextNodeId: 'end-c1',
          },
          {
            id: 'c2',
            text: 'Stay in the chat — it\'ll be fine probably',
            consequence: "Half a chapter in two hours. The test is rough in exactly the way you predicted it would be.",
            nextNodeId: 'end-c2',
          },
        ],
      },

      'end-a1': {
        id: 'end-a1',
        isEnding: true,
        text: "You walk in the next morning tired but prepared — the good kind of tired. The test goes fine. On the way out, someone who was in the chat all night says they blanked on the enzyme kinetics section. You nod like you understand.",
        outcomeLabel: 'A small friction created a lot of focus',
        competencyInsight: "Self-management rarely comes from trying harder — it usually comes from removing the option to not try. Putting your phone in the closet wasn't discipline. It was design.",
        reflection: [
          'What physical change to your environment most reliably helps you actually focus?',
          'Was the hardest moment putting the phone away, or leaving it there?',
        ],
      },

      'end-a2': {
        id: 'end-a2',
        isEnding: true,
        text: "1:30 AM. Still in the chat. Test in six and a half hours. The five-minute reward was always an optimistic guess about your own impulse control — and it was wrong. You kind of knew it might be.",
        outcomeLabel: 'The break ate the plan',
        competencyInsight: "A break that involves re-engaging with the exact distraction you were managing isn't a break — it's a reset. 'Just five minutes' is a prediction about yourself, and it's usually overconfident.",
        reflection: [
          'What makes some breaks impossible to come back from?',
          'Would a different kind of reward — something that didn\'t involve the phone — have worked better?',
        ],
      },

      'end-a3': {
        id: 'end-a3',
        isEnding: true,
        text: "1.5 chapters by 12:30 AM using timed cycles. Not everything, but structured and real. The breaks felt earned. You fall asleep without the quiet dread of someone who just gave up.",
        outcomeLabel: 'Structure made space for both',
        competencyInsight: "Pomodoro works because it turns breaks from guilt into checkpoints. Knowing the break is coming makes the work period easier to protect — you're not sacrificing the chat, you're scheduling it.",
        reflection: [
          'What is it about time limits that makes both work and rest feel more legitimate?',
          'Would this approach have worked if you were even more behind, or does it require having some margin?',
        ],
      },

      'end-b1': {
        id: 'end-b1',
        isEnding: true,
        text: "Notifications off. Two chapters before midnight. When you checked the chat after, nothing important had happened while you were gone. The pull wasn't really about missing something — it was about the absence feeling uncomfortable.",
        outcomeLabel: 'You protected your attention',
        competencyInsight: "Attention gets depleted by interruptions even when you successfully resist them — the resistance itself costs something. Removing the possibility worked better than resisting the temptation, because you never had to fight.",
        reflection: [
          'What do you actually fear missing when you go offline?',
          'What does it feel like to choose focus over being present, even temporarily?',
        ],
      },

      'end-b2': {
        id: 'end-b2',
        isEnding: true,
        text: "6 AM is merciless. One chapter with coffee going cold. The test lands on the exact material you didn't get to. You knew this was a real possibility when you made the call — that's the part that stays with you.",
        outcomeLabel: 'The plan shifted the anxiety, not the gap',
        competencyInsight: "'I'll do it tomorrow' can be genuine planning or avoidance with better branding. The difference is usually visible by how you feel when 'tomorrow' arrives — fresh start, or facing what you were avoiding.",
        reflection: [
          "When does 'I'll do it later' cross from planning into self-deception?",
          'What would have had to be true for the 6 AM plan to actually work?',
        ],
      },

      'end-b3': {
        id: 'end-b3',
        isEnding: true,
        text: "Your friend quizzed you at midnight. Which meant you had to actually recall the material instead of just rereading it. You got two chapters done and actually retained them. The accountability turned a passive study session into something real.",
        outcomeLabel: 'You turned accountability into method',
        competencyInsight: "Re-reading feels like studying but barely helps. Being quizzed — even by a friend over text — forces retrieval, which is how memory actually forms. Using external accountability to force a better method: that's resourcefulness.",
        reflection: [
          'Is using external accountability a skill or a crutch — or can it be both?',
          "What did the quiz reveal about what you actually knew vs. what you thought you knew?",
        ],
      },

      'end-c1': {
        id: 'end-c1',
        isEnding: true,
        text: "Logged out, locked in. Two chapters before midnight. You came back online at 11:30 and the chat had already moved to something else. Three minutes to catch up on nothing important. You go to sleep not dreading the morning.",
        outcomeLabel: 'Removing access beat relying on willpower',
        competencyInsight: "Every time you successfully resist checking your phone, it costs something. Willpower depletes with use. Removing access sidesteps the battle entirely — you're not resisting temptation, you're restructuring so the temptation has nowhere to stand.",
        reflection: [
          "Why is 'just have more willpower' not a reliable long-term strategy?",
          'What environment helps you actually start, not just intend to start?',
        ],
      },

      'end-c2': {
        id: 'end-c2',
        isEnding: true,
        text: "Half a chapter in two hours. The test is rough in exactly the way you predicted it would be at 11:15 PM. You can trace the outcome directly back to a specific choice, made with full awareness, in your own bedroom.",
        outcomeLabel: 'Divided attention divided results',
        competencyInsight: "The brain doesn't actually multitask — it switches rapidly between things, and every switch costs something. What felt like parallel processing was serial processing with a tax on each transition.",
        reflection: [
          'What does multitasking actually do to how much you retain vs. how much you feel like you retained?',
          'If the chat had been boring, would the outcome have been different — or was the pull more structural than that?',
        ],
      },
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 2. THE FREE RIDER — Relationship Skills, Medium
  // ─────────────────────────────────────────────────────────────
  {
    id: 'the-free-rider',
    title: 'The Free Rider',
    subtitle: 'Group project. One person. Three weeks of nothing.',
    competency: 'relationship-skills',
    difficulty: 2,
    character: 'Sasha',
    setting: 'AP US History group project, week three of four',
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        text: "It's week three of a four-week AP US History multimedia project. You, Priya, and Jonah have carried every part of it — the primary source research, the annotated bibliography, the Canva design, the first draft. Marcus is in your group. He hasn't submitted a single document, skipped every Zoom without texting ahead, and responds to 'where are you at?' with 'on it' or 'almost done.' Nothing ever shows up. The project is 30% of your grade and the deadline is real. The resentment in the group chat is also real.",
        choices: [
          {
            id: 'a',
            text: "Absorb his section — just get it done and don't make it a thing",
            consequence: "You divide his portion three ways and push through. The project ends up being genuinely strong. Marcus contributes nothing and will receive the same grade as everyone else.",
            nextNodeId: 'mid-a',
          },
          {
            id: 'b',
            text: 'Pull Marcus aside: "We need something from you by Thursday"',
            consequence: "He seems caught off guard by the directness. 'I know — I've just been dealing with stuff.' He's vague. He's not hostile. You can't tell if this is the classic excuse or something actually real.",
            nextNodeId: 'mid-b',
          },
          {
            id: 'c',
            text: 'Email the teacher before grades are assigned',
            consequence: "Your teacher responds that day. She can adjust individual grades based on documented contributions — and offers to mediate a group conversation if you want.",
            nextNodeId: 'mid-c',
          },
        ],
      },

      'mid-a': {
        id: 'mid-a',
        text: "Submitted. You get an A-. Marcus gets the same score. You're at your desk looking at the grade in the portal when the slow burn hits — you did his work, he got his credit, and nobody said a word to anyone.",
        choices: [
          {
            id: 'a1',
            text: 'File it away: next time, speak up in week one before it gets here',
            consequence: "In the next group project you open week one with: 'Can we assign clear ownership right now?' It's awkward for about 90 seconds. Then everyone agrees. Nobody free-rides.",
            nextNodeId: 'end-a1',
          },
          {
            id: 'a2',
            text: "Don't process it — just carry the frustration forward",
            consequence: "Second semester: same group project structure, same Marcus. You recognize the pattern forming in week two. You still don't say anything.",
            nextNodeId: 'end-a2',
          },
          {
            id: 'a3',
            text: "Send Marcus a message after grades drop — not accusatory, just honest",
            consequence: "You write it carefully: 'I want you to know what the group had to absorb this month.' He goes quiet. Three days later: 'I know. I'm sorry. That was wrong of me.' You weren't expecting an apology.",
            nextNodeId: 'end-a3',
          },
        ],
      },

      'mid-b': {
        id: 'mid-b',
        text: "Marcus said 'dealing with stuff.' He wasn't dismissive — just vague. You're standing in the hallway and you genuinely cannot tell if this is deflection or if something is actually going on. One week left.",
        choices: [
          {
            id: 'b1',
            text: 'Give him one specific task with a hard deadline: Thursday, noon',
            consequence: "He submits two paragraphs Wednesday night — minimal but real and cited. The group is still annoyed, but the work gets shared and the project lands.",
            nextNodeId: 'end-b1',
          },
          {
            id: 'b2',
            text: '"Is something actually going on with you?"',
            consequence: "He exhales. His mom lost her job five weeks ago. He's been working night shifts at a grocery store to help cover rent — home at 2 AM, school at 7. He's not avoiding the project. He's been running on empty.",
            nextNodeId: 'end-b2',
          },
          {
            id: 'b3',
            text: '"Do you actually understand the primary source stuff? I can walk you through it"',
            consequence: "He admits he hasn't understood the analysis framework since week one. He's been frozen by not knowing where to start. Twenty minutes of explanation later, he submits something real.",
            nextNodeId: 'end-b3',
          },
        ],
      },

      'mid-c': {
        id: 'mid-c',
        text: "Your teacher is taking this seriously. She can adjust individual grades based on the contribution record — or she can mediate a group conversation with everyone present. Marcus doesn't know you've emailed her. You have to decide what resolution you actually want.",
        choices: [
          {
            id: 'c1',
            text: 'Take the mediation — have the conversation with the teacher there',
            consequence: "Marcus shows up braced for consequences. In the conversation, it comes out that he's been completely lost since week one and was too embarrassed to say anything. Nobody had seen that coming.",
            nextNodeId: 'end-c1',
          },
          {
            id: 'c2',
            text: 'Just ask the teacher to adjust grades — skip the conversation',
            consequence: "Marcus sees the grade discrepancy in the portal with no context. He texts the group: 'really?' The project is over. The group chat goes quiet.",
            nextNodeId: 'end-c2',
          },
        ],
      },

      'end-a1': {
        id: 'end-a1',
        isEnding: true,
        text: "Week one of the next project: 'Can we assign clear section ownership now so nobody gets stuck?' Slightly awkward for a moment. Then everyone does it. Nobody free-rides. The resentment from last time turned into something that actually works.",
        outcomeLabel: 'Resentment became a strategy',
        competencyInsight: "Relationships are shaped by the norms we set — or fail to set. Naming expectations early isn't confrontational; it's how collaboration actually functions. The uncomfortable conversation at week one is smaller than absorbing silence for four weeks.",
        reflection: [
          "What does it cost you — and the other person — when you silently absorb someone else's work?",
          'At what point does accommodation become enabling?',
        ],
      },

      'end-a2': {
        id: 'end-a2',
        isEnding: true,
        text: "Second semester. Same dynamic, same Marcus, same slow burn. You recognize it by week two. You still say nothing. The resentment is familiar now — almost comfortable in how predictable it is.",
        outcomeLabel: 'Unaddressed patterns repeat',
        competencyInsight: "Avoiding a hard conversation often feels like keeping the peace. But unspoken resentment is its own kind of conflict — just one that only you carry, and that the other person never has a chance to respond to.",
        reflection: [
          'What would you need to believe — about yourself or about Marcus — to actually say something?',
          "What's the difference between being flexible and being taken advantage of, and who gets to decide which one it is?",
        ],
      },

      'end-a3': {
        id: 'end-a3',
        isEnding: true,
        text: "You sent the message three days after grades posted. Not to punish him — just because you needed him to know. He went quiet. Then: 'I know. I'm sorry. That was wrong.' You weren't expecting an apology. It doesn't fix the grade. It does something else.",
        outcomeLabel: 'Honesty after the fact still mattered',
        competencyInsight: "Closure doesn't always require a do-over. Sometimes it just requires that the truth got said out loud. Speaking up after the fact can't undo what happened — but it can end the silent carrying of something that deserved to be named.",
        reflection: [
          'What did saying it — even after the fact — do for you vs. what it did for Marcus?',
          "Is there a version of this message that would have felt punitive instead of honest? What's the difference?",
        ],
      },

      'end-b1': {
        id: 'end-b1',
        isEnding: true,
        text: "Marcus submitted two paragraphs Wednesday night — minimal but real and cited. The group was still quietly annoyed. But the work got shared, the project landed, and you learned something about the difference between vague asks and specific ones.",
        outcomeLabel: 'Concrete expectations created accountability',
        competencyInsight: "Vague asks ('we need more from you') leave room for vague responses. A specific task with a specific deadline makes accountability visible and removes the ambiguity that lets avoidance hide inside good intentions.",
        reflection: [
          "What's the difference between giving someone a real chance and enabling their avoidance?",
          'How do you hold someone accountable without making it feel like an indictment of who they are?',
        ],
      },

      'end-b2': {
        id: 'end-b2',
        isEnding: true,
        text: "Marcus's mom lost her job five weeks ago. He's been working night shifts — home at 2 AM, school at 7 — to help cover rent. He's not avoiding the project. He has no hours. He didn't say anything because he didn't want it to sound like an excuse.",
        outcomeLabel: 'Curiosity changed the whole picture',
        competencyInsight: "Before attributing someone's behavior to character — lazy, inconsiderate, checked out — it's worth checking what context you might be missing. It doesn't erase the impact on the group, but it changes how you understand it and therefore how you respond.",
        reflection: [
          'How do you hold someone accountable while staying open to what you might not know yet?',
          'What assumption about Marcus did this conversation correct — and how confident were you in that assumption?',
        ],
      },

      'end-b3': {
        id: 'end-b3',
        isEnding: true,
        text: "Twenty minutes walking Marcus through the analysis framework and something unlocked. He submitted a genuine section two days later — argued and cited. He wasn't coasting. He was frozen. The barrier wasn't effort. It was comprehension.",
        outcomeLabel: 'The barrier was understanding, not effort',
        competencyInsight: "People don't always avoid work because they don't care — sometimes they avoid it because they genuinely don't know how to start. Asking whether someone needs help, instead of assuming they're slacking, can change the entire dynamic.",
        reflection: [
          'How do you tell the difference between someone who is stuck and someone who is coasting?',
          'What does it cost you to offer help before assuming the worst?',
        ],
      },

      'end-c1': {
        id: 'end-c1',
        isEnding: true,
        text: "The mediation was uncomfortable for everyone, including you. But Marcus admitted something nobody expected: he'd been completely lost since the primary source briefing in week one and had been too embarrassed to say anything. He'd been waiting for a moment to ask that never came.",
        outcomeLabel: 'Structure created space for the truth',
        competencyInsight: "Sometimes a third party doesn't just keep the peace — they create conditions where the real issue can surface. The goal of the mediation wasn't to assign blame; it became an environment where Marcus felt safe enough to tell the truth.",
        reflection: [
          'When does a neutral third party help a conflict, and when does it feel like escalation?',
          'What would have happened if Marcus had felt safe enough to say he was lost from the beginning?',
        ],
      },

      'end-c2': {
        id: 'end-c2',
        isEnding: true,
        text: "Marcus sees the grade discrepancy in the portal — a C next to everyone else's A, no explanation. He texts the group: 'really?' The project is over. So is the group chat. Nobody explains anything. Nothing gets learned.",
        outcomeLabel: 'Consequence without conversation',
        competencyInsight: "Institutional solutions can deliver outcomes without delivering understanding. Marcus experienced a consequence but not a conversation — which means nothing changes for him, and nothing gets resolved for you.",
        reflection: [
          'What does it do to a relationship when conflict gets resolved through a system instead of through each other?',
          "Was there a version of this where Marcus's grade changed and the relationship stayed intact?",
        ],
      },
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 3. THE WITNESS — Responsible Decision-Making, Hard
  // ─────────────────────────────────────────────────────────────
  {
    id: 'the-witness',
    title: 'The Witness',
    subtitle: 'You see something during the AP Chem midterm.',
    competency: 'responsible-decision-making',
    difficulty: 3,
    character: 'Cam',
    setting: 'AP Chemistry midterm',
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        text: "Twenty minutes into the AP Chem midterm. Silent room. The student directly in front of you — Derek, one of the strongest in class, running a 4.1 GPA because his first-gen scholarship requires it — has his phone flat against his thigh, screen on, notes app open. He's been reading it for at least five minutes. It's not subtle. Your teacher paces the aisles every few minutes. You've known Derek since freshman orientation. You keep your eyes on your paper. Your brain is not on your paper.",
        choices: [
          {
            id: 'a',
            text: "Say nothing — it's not your problem and you don't want the fallout",
            consequence: "Derek finishes early and confidently. You get a B+. A week later, you find out the class is being curved down because of some unusually high scores — and you do the math.",
            nextNodeId: 'mid-a',
          },
          {
            id: 'b',
            text: 'Raise your hand and quietly ask to speak to the teacher',
            consequence: "You whisper what you saw. Your teacher nods and moves casually back to her desk. Thirty seconds later she asks Derek to come to the front. He goes pale. The room goes very quiet.",
            nextNodeId: 'mid-b',
          },
          {
            id: 'c',
            text: "Find Derek after the exam: 'I saw what you were doing'",
            consequence: "He stops walking. 'Are you going to report me?' You don't answer. After a long pause: 'The scholarship. My family. I just — I panicked going in. I shouldn't have done it.'",
            nextNodeId: 'mid-c',
          },
        ],
      },

      'mid-a': {
        id: 'mid-a',
        text: "Your B+ becomes a B after the curve. You understand exactly why. Other students' inflated scores shifted the distribution. You sit with knowing what happened and knowing you didn't say anything.",
        choices: [
          {
            id: 'a1',
            text: 'Report it after the fact — go to your teacher and tell her what you saw',
            consequence: "Your teacher takes it seriously. She investigates. The curve gets reviewed. Your grade adjusts. What you notice: acting late still mattered — but holding it for a week had a weight you underestimated.",
            nextNodeId: 'end-a1',
          },
          {
            id: 'a2',
            text: "Take the B and move on — the system has flaws, this is just one of them",
            consequence: "You take the B. You tell yourself it's fine. Most of it feels fine. There's a small thing that doesn't.",
            nextNodeId: 'end-a2',
          },
          {
            id: 'a3',
            text: "Go to Derek first — give him a chance to come forward himself",
            consequence: "You find him in the library. 'The curve hit the whole class. I think you should know that.' His face changes. The next morning, he walks into the teacher's office on his own.",
            nextNodeId: 'end-a3',
          },
        ],
      },

      'mid-b': {
        id: 'mid-b',
        text: "Derek is at the front of the room. The class has figured out someone reported it — the sequence was obvious. Some people look around. A few are cold toward you. Two give you a different kind of look: the kind that means they noticed too and said nothing.",
        choices: [
          {
            id: 'b1',
            text: "Sit with the discomfort — you did what you thought was right",
            consequence: "Word moves through the class. Reactions are mostly neutral. Derek fails the midterm. His scholarship goes on academic probation. The weight of that is real — and you also didn't manufacture it.",
            nextNodeId: 'end-b1',
          },
          {
            id: 'b2',
            text: "If people ask, say you didn't see anything",
            consequence: "You tell two people: 'I didn't see anything.' The lie is small. But you did the right thing and then spent the next week erasing yourself from it.",
            nextNodeId: 'end-b2',
          },
        ],
      },

      'mid-c': {
        id: 'mid-c',
        text: "Derek's eyes are red. He's not performing this. The scholarship is real — it covers tuition, housing, a living stipend his family has built their budget around. He panicked going in and made a choice in that moment. The choice is real. The context is also real. You're holding both.",
        choices: [
          {
            id: 'c1',
            text: '"I can\'t make this choice for you — but what you did wasn\'t fair to the class"',
            consequence: "Long silence. That afternoon, Derek walks into the teacher's office himself. He fails the midterm. Keeps his scholarship on academic probation. Three days later he texts you: 'I needed someone to say it.'",
            nextNodeId: 'end-c1',
          },
          {
            id: 'c2',
            text: '"I\'m not reporting you — but don\'t do it again"',
            consequence: "He nods, visibly relieved. The secret is now shared. The class curve isn't adjusted. Other students' grades reflect an unfair exam. You carry the knowledge quietly.",
            nextNodeId: 'end-c2',
          },
        ],
      },

      'end-a1': {
        id: 'end-a1',
        isEnding: true,
        text: "You reported it a week late. The investigation adjusted the curve. Your grade moved. What you notice: acting late still mattered — but holding it for a week had a weight you underestimated. The right thing doesn't expire, but the delay costs something.",
        outcomeLabel: 'A delayed report still changed the outcome',
        competencyInsight: "Ethical action doesn't require perfect timing. It can happen before, during, or after. What changes with timing is what it costs you to hold the decision — and whether the delay itself becomes its own kind of compromise.",
        reflection: [
          'What made you wait? What finally made you speak?',
          "Is there a meaningful difference between reporting something and 'telling on' someone? Where does that line live for you?",
        ],
      },

      'end-a2': {
        id: 'end-a2',
        isEnding: true,
        text: "You take the B. You move on. The thing that doesn't fully feel fine isn't the grade — it's the knowing. You saw what happened. You understand exactly how your grade got where it did. That awareness doesn't dissolve just because the course moves on.",
        outcomeLabel: 'Complicit in the consequences of silence',
        competencyInsight: "Inaction is a choice with consequences. When you accept an outcome you know is unfair, you're not neutral — you're participating in the conditions that made it unfair. The acceptance isn't clean; it comes with knowing.",
        reflection: [
          'When does accepting an unfair outcome start to feel like approving of how it happened?',
          'What would you need to tell yourself to feel genuinely okay about this grade?',
        ],
      },

      'end-a3': {
        id: 'end-a3',
        isEnding: true,
        text: "You gave Derek the information and left the decision with him. He used it. He walked into the teacher's office the next morning — before anyone came to him. The outcome was still hard, but it was his choice. You were the witness. You handed him the mirror.",
        outcomeLabel: 'You gave him the chance to make it right',
        competencyInsight: "There's a meaningful difference between reporting someone and giving them the information to report themselves. One removes their agency; the other restores it. Both can lead to the same outcome — but what they mean to the person is different.",
        reflection: [
          'What did giving Derek the choice preserve for him that reporting him directly would not have?',
          'Is this approach available in every situation, or does it depend on something specific about Derek?',
        ],
      },

      'end-b1': {
        id: 'end-b1',
        isEnding: true,
        text: "Derek failed the midterm. His scholarship moved to academic probation. The social response was mixed — mostly neutral, a few cold, two who clearly agreed with you and said nothing during the exam either. You didn't create his situation. He did. Holding that distinction takes longer than expected.",
        outcomeLabel: 'Doing the right thing was not painless',
        competencyInsight: "Ethical action doesn't promise comfort as its reward. Sometimes it generates real downstream consequences — for you and others — that take time to process. The discomfort doesn't mean you were wrong. It means the situation was genuinely hard.",
        reflection: [
          'What do you do with the weight of a consequence that came from your correct action?',
          'Why does witnessing something put you in a different moral position than someone who just looked away?',
        ],
      },

      'end-b2': {
        id: 'end-b2',
        isEnding: true,
        text: "You reported what you saw — which was the right call — and then spent a week telling people you didn't. The outcome stands. The self-erasure also stands. You did something you couldn't fully stand behind afterward. That's its own question.",
        outcomeLabel: 'Action, then retreat',
        competencyInsight: "Integrity isn't just the action — it's willingness to stand behind it. When you do the right thing and then disown it, you're managing social comfort at the cost of something harder to name. The decision was correct. The retreat is a separate one.",
        reflection: [
          'Why is it sometimes harder to own a correct action than an incorrect one?',
          'What would it have meant to actually stand behind what you did, even when it was uncomfortable?',
        ],
      },

      'end-c1': {
        id: 'end-c1',
        isEnding: true,
        text: "Derek walked into the teacher's office that afternoon on his own. He failed the midterm. Kept his scholarship on academic probation — a harder road, but his. Three days later, he texted you: 'I needed someone to say it.' Not immediately, not warmly. But he said it.",
        outcomeLabel: 'You handed the accountability back to him',
        competencyInsight: "Confronting someone and making a choice for them are different acts. You named what you saw and left the decision with him — treating him as someone capable of doing the right thing, not just someone to be corrected.",
        reflection: [
          "What's the difference between confronting someone and making their choice for them?",
          "Would Derek have come forward if you hadn't said anything? Does that change how you feel about your role?",
        ],
      },

      'end-c2': {
        id: 'end-c2',
        isEnding: true,
        text: "Derek nods and walks away relieved. The secret is now shared. The class curve isn't adjusted. The students whose scores were depressed by Derek's inflated one never find out why. You protected Derek. You also became part of what you protected him from.",
        outcomeLabel: 'Complicit compassion',
        competencyInsight: "Compassion gets complicated when protecting one person means absorbing a cost on behalf of others who never agreed to it. The question isn't whether Derek deserved compassion — it's whether the silence was actually about him, or about avoiding the discomfort of the alternative.",
        reflection: [
          'When does protecting someone from consequences become protecting yourself from discomfort?',
          "You felt real compassion for Derek's situation. Did that compassion extend to the other students whose grades shifted because of what he did?",
        ],
      },
    },
  },
]
