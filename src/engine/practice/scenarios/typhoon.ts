import type { Scenario } from "@/types/practice"

export const typhoonScenario: Scenario = {
  id: "typhoon",
  disasterType: "typhoon",
  title: "Typhoon & Flood Response",
  description:
    "A tropical cyclone is approaching your coastal community. You live on the ground floor with an elderly parent. Practice making critical decisions before, during, and after landfall.",
  estimatedMinutes: 3,
  difficulty: "medium",
  startNodeId: "t1",
  nodes: [
    {
      id: "t1",
      scenario: "Typhoon approaching in 48 hours",
      context: "A Category 3 typhoon is forecast to make landfall near your area in approximately 48 hours. Authorities have issued a storm surge warning for coastal zones.",
      question: "What's your first move?",
      options: [
        {
          id: "t1a",
          label: "Start preparing an emergency kit and review evacuation plan",
          isOptimal: true,
          consequence: {
            feedback: "Good call. Early preparation gives you options. The first 24 hours are when supplies are still available in stores.",
            riskDelta: -2,
            newFact: "During typhoons, 70% of fatalities occur from storm surge and flooding, not wind.",
          },
          nextNodeId: "t2",
        },
        {
          id: "t1b",
          label: "Wait for the next weather update before doing anything",
          isOptimal: false,
          consequence: {
            feedback: "Waiting is risky. Stores empty quickly once panic buying starts. You've lost valuable preparation time.",
            riskDelta: +3,
            newFact: "Emergency supplies often run out within 12 hours of a major weather warning.",
          },
          nextNodeId: "t2",
        },
        {
          id: "t1c",
          label: "I'm inland enough — typhoons never really hit here directly",
          isOptimal: false,
          consequence: {
            feedback: "Overconfidence is dangerous. Typhoon paths shift unpredictably, and inland flooding can be just as deadly as coastal surge.",
            riskDelta: +5,
            newFact: "Inland flooding from typhoons has caused more deaths in the last decade than coastal storm surge in many regions.",
          },
          nextNodeId: "t2",
        },
      ],
    },
    {
      id: "t2",
      scenario: "24 hours before landfall",
      context: "The typhoon has intensified to Category 4. Evacuation orders are now in effect for your zone. Your 72-year-old father lives with you and uses a walker.",
      question: "What do you do about your father?",
      options: [
        {
          id: "t2a",
          label: "Arrange for him to stay with your sister on higher ground — now",
          isOptimal: true,
          consequence: {
            feedback: "Excellent. Moving vulnerable family members early is critical. Waiting until the last minute risks getting trapped in evacuation traffic.",
            riskDelta: -3,
            newFact: "Elderly people with mobility aids need 2-3x more time to evacuate than able-bodied adults.",
          },
          nextNodeId: "t3",
        },
        {
          id: "t2b",
          label: "He can stay here — I'll take care of him during the storm",
          isOptimal: false,
          consequence: {
            feedback: "While well-intentioned, staying on the ground floor during a Category 4 storm surge event puts both of you at extreme risk.",
            riskDelta: +4,
            newFact: "Ground-floor apartments in storm surge zones can flood to ceiling height in under 30 minutes.",
          },
          nextNodeId: "t3",
        },
        {
          id: "t2c",
          label: "Call emergency services and ask them to evacuate him",
          isOptimal: false,
          consequence: {
            feedback: "Emergency services will be overwhelmed. They prioritize life-threatening situations during active disasters — not pre-evacuation transport.",
            riskDelta: +2,
            newFact: "Emergency responders cannot guarantee evacuation assistance — family and community networks are your primary safety net.",
          },
          nextNodeId: "t3",
        },
      ],
    },
    {
      id: "t3",
      scenario: "12 hours before landfall",
      context: "The typhoon is now hours away. You've decided to shelter at a relative's 4th-floor apartment. You take medication for diabetes.",
      question: "What essentials do you pack first?",
      options: [
        {
          id: "t3a",
          label: "Medication, ID documents, water, charged power bank, emergency cash",
          isOptimal: true,
          consequence: {
            feedback: "Perfect priorities. Medication and ID are irreplaceable. Power banks keep you connected when the grid fails.",
            riskDelta: -2,
            newFact: "After major disasters, pharmacies can take 1-2 weeks to reopen. Bring ALL your prescriptions.",
          },
          nextNodeId: "t4",
        },
        {
          id: "t3b",
          label: "Laptop, photo albums, clothes, and some snacks",
          isOptimal: false,
          consequence: {
            feedback: "Sentimental items matter, but they can be replaced. Your health and safety cannot. Repack with essentials first.",
            riskDelta: +2,
            newFact: "Flood water destroys electronics instantly. Prioritize waterproof containers for documents and medication.",
          },
          nextNodeId: "t4",
        },
      ],
    },
    {
      id: "t4",
      scenario: "During the typhoon",
      context: "You are safely on the 4th floor. Outside, winds are howling at 160 km/h. Water is rising on the ground level. Your phone shows one bar of signal.",
      question: "What's the smartest thing to do right now?",
      options: [
        {
          id: "t4a",
          label: "Send a single text to family confirming you're safe, then conserve battery",
          isOptimal: true,
          consequence: {
            feedback: "Correct. One confirmation text prevents others from risking themselves to check on you. Then preserve your lifeline.",
            riskDelta: -1,
            newFact: "Text messages use less bandwidth than calls and are more likely to go through on weak signals.",
          },
          nextNodeId: "t5",
        },
        {
          id: "t4b",
          label: "Go outside briefly to check if my ground-floor apartment is okay",
          isOptimal: false,
          consequence: {
            feedback: "Never go outside during a typhoon. Flying debris at 160 km/h can be fatal. Your apartment can be replaced — you cannot.",
            riskDelta: +5,
            newFact: "Most typhoon injuries occur from flying debris and falling structures during the storm, not from flooding.",
          },
          nextNodeId: "t5",
        },
        {
          id: "t4c",
          label: "Call everyone I know to let them know I'm fine",
          isOptimal: false,
          consequence: {
            feedback: "Making multiple calls drains your battery fast. With one bar of signal, each call attempt uses significant power.",
            riskDelta: +1,
            newFact: "A smartphone on 10% battery in power-saving mode can last 24+ hours if used only for essential texts.",
          },
          nextNodeId: "t5",
        },
      ],
    },
    {
      id: "t5",
      scenario: "After the typhoon passes",
      context: "The storm has passed. Streets are flooded with murky water. You hear that the power will be out for 3-5 days. Your medication supply is running low.",
      question: "What's your most important post-disaster action?",
      options: [
        {
          id: "t5a",
          label: "Visit the designated relief center for medication refill and check if neighbors need help",
          isOptimal: true,
          consequence: {
            feedback: "Outstanding. Securing medication is priority one. Checking on neighbors builds community resilience — and they may have resources you need too.",
            riskDelta: -1,
            newFact: "Community mutual aid networks are the most effective disaster response system — more reliable than waiting for external help.",
          },
          nextNodeId: null,
        },
        {
          id: "t5b",
          label: "Wade through flood water immediately to go home and assess damage",
          isOptimal: false,
          consequence: {
            feedback: "Flood water is extremely dangerous — it contains sewage, chemicals, and hidden hazards like open manholes and live electrical wires.",
            riskDelta: +3,
            newFact: "Post-disaster flood water causes more infections and injuries than the initial flooding event.",
          },
          nextNodeId: null,
        },
        {
          id: "t5c",
          label: "Stay put and wait for rescue services to reach me",
          isOptimal: false,
          consequence: {
            feedback: "After major disasters, rescue services prioritize life-threatening emergencies. If you can safely reach a relief center, you should.",
            riskDelta: +2,
            newFact: "In widespread disasters, 80% of rescues are performed by neighbors and volunteers — not official emergency services.",
          },
          nextNodeId: null,
        },
      ],
    },
  ],
}
