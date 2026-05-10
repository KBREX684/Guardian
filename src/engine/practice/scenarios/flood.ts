import type { Scenario } from "@/types/practice"

export const floodScenario: Scenario = {
  id: "flood",
  disasterType: "flood",
  title: "Flash Flood Emergency",
  description:
    "A flash flood warning is in effect. Heavy rain has turned streets into rivers. You live on the ground floor with limited mobility. Navigate the critical first 4 hours.",
  estimatedMinutes: 3,
  difficulty: "hard",
  startNodeId: "f1",
  nodes: [
    {
      id: "f1",
      scenario: "Flash flood warning issued — 2 hours until peak",
      context: "The national weather service has issued a flash flood warning for your area. Radar shows intense rainfall upstream. Streets are already pooling with water. You live on the ground floor and use a cane for walking.",
      question: "What's your immediate priority?",
      options: [
        {
          id: "f1a",
          label: "Move critical items to upper shelves and prepare to evacuate to higher ground",
          isOptimal: true,
          consequence: {
            feedback: "Excellent. Ground-floor residents have only a narrow window before water enters. Moving valuables and preparing evacuation is the right first step.",
            riskDelta: -3,
            newFact: "Flash floods can rise 3 meters in just 15 minutes in urban areas with poor drainage.",
          },
          nextNodeId: "f2",
        },
        {
          id: "f1b",
          label: "Wait and see if the water actually enters your home before doing anything",
          isOptimal: false,
          consequence: {
            feedback: "Waiting is dangerous. Once water enters, evacuation becomes exponentially harder — especially with limited mobility. The warning exists for a reason.",
            riskDelta: +4,
            newFact: "Most flood drownings occur when people try to evacuate AFTER water has already entered their home.",
          },
          nextNodeId: "f2",
        },
        {
          id: "f1c",
          label: "Go outside to check how bad the street flooding is",
          isOptimal: false,
          consequence: {
            feedback: "Going outside during active flooding is extremely dangerous. Just 15cm of moving water can knock an adult down. With a cane, your risk is even higher.",
            riskDelta: +5,
            newFact: "Six inches (15cm) of fast-flowing water is enough to knock over an adult. Two feet (60cm) can sweep away a car.",
          },
          nextNodeId: "f2",
        },
      ],
    },
    {
      id: "f2",
      scenario: "Water is entering the ground floor — 30 minutes since warning",
      context: "Water has started seeping under your front door. It's ankle-deep and rising. The power is still on. Your elderly neighbor lives next door and you haven't heard from them.",
      question: "What do you do now?",
      options: [
        {
          id: "f2a",
          label: "Turn off main electricity and move to the second floor or roof immediately",
          isOptimal: true,
          consequence: {
            feedback: "Critical correct action. Water + electricity is lethal. Moving vertically is your best option when horizontal evacuation is no longer safe.",
            riskDelta: -3,
            newFact: "Electrocution is the second-leading cause of flood deaths, after drowning. Never enter flood water when power is active.",
          },
          nextNodeId: "f3",
        },
        {
          id: "f2b",
          label: "Try to push water back out with a broom and towels",
          isOptimal: false,
          consequence: {
            feedback: "Impossible against flash flood volumes. You're wasting precious evacuation time on a futile effort. Flash flood water enters faster than any household defense can stop.",
            riskDelta: +4,
            newFact: "A typical flash flood moves at 9 feet per second (2.7 m/s) — faster than most people can run.",
          },
          nextNodeId: "f3",
        },
        {
          id: "f2c",
          label: "Call your neighbor to check on them before leaving",
          isOptimal: false,
          consequence: {
            feedback: "While community care is important, calling costs time when water is rising in YOUR home. Alert emergency services about your neighbor instead — they have resources you don't.",
            riskDelta: +2,
            newFact: "Emergency dispatch can add welfare checks to their response list. Individual rescue attempts during flooding often create MORE victims.",
          },
          nextNodeId: "f3",
        },
      ],
    },
    {
      id: "f3",
      scenario: "Trapped on upper floor — water has reached the first-floor ceiling",
      context: "You're now on the second floor. The water below is 2.5 meters deep and still rising. Your phone has one bar of signal. Outside you can hear rescue boats but they haven't reached your building yet.",
      question: "How do you maximize your chances of rescue?",
      options: [
        {
          id: "f3a",
          label: "Signal rescuers from a visible window with a flashlight or bright cloth, stay on the phone with emergency services",
          isOptimal: true,
          consequence: {
            feedback: "Perfect. Visibility + communication = faster rescue. Staying on the line with emergency services means they have your exact location and status.",
            riskDelta: -2,
            newFact: "Rescue teams prioritize visible, confirmed-occupied buildings. Making yourself seen and heard can cut rescue time by 50%.",
          },
          nextNodeId: "f4",
        },
        {
          id: "f3b",
          label: "Try to swim to a neighboring building that looks safer",
          isOptimal: false,
          consequence: {
            feedback: "Swimming in flood water is deadly. The water contains sewage, chemicals, debris, and hidden currents. You cannot see what's beneath the surface.",
            riskDelta: +5,
            newFact: "Flood water often contains sharp debris, electrical currents from downed lines, and toxic chemicals. Swimming in it is like swimming in a toxic blender.",
          },
          nextNodeId: "f4",
        },
        {
          id: "f3c",
          label: "Wait quietly and hope rescuers notice you",
          isOptimal: false,
          consequence: {
            feedback: "Passive waiting reduces your rescue priority. Rescue teams have limited capacity and prioritize confirmed survivors. You must actively signal your presence.",
            riskDelta: +3,
            newFact: "In major floods, rescue teams may pass buildings that show no signs of life. Active signaling is essential.",
          },
          nextNodeId: "f4",
        },
      ],
    },
    {
      id: "f4",
      scenario: "After rescue — now what?",
      context: "You've been rescued by boat and taken to a temporary shelter. You have your phone but no charger. The shelter has basic supplies. Officials say it will be 3-5 days before you can return home.",
      question: "What is your most important next step?",
      options: [
        {
          id: "f4a",
          label: "Register at the shelter, charge your phone, and contact family to confirm you're safe",
          isOptimal: true,
          consequence: {
            feedback: "Registration gets you access to aid, charging preserves your communication lifeline, and confirming safety prevents loved ones from attempting dangerous searches.",
            riskDelta: -1,
            newFact: "After Hurricane Katrina, 70% of search-and-rescue missions were for people whose families didn't know they had already evacuated safely.",
          },
          nextNodeId: "f5",
        },
        {
          id: "f4b",
          label: "Go back home immediately to check damage and salvage belongings",
          isOptimal: false,
          consequence: {
            feedback: "Returning to a flooded home before official clearance is dangerous. Structural damage may be hidden, contaminated water poses health risks, and emergency access routes may still be compromised.",
            riskDelta: +4,
            newFact: "Flood-damaged buildings can collapse without warning. Mold begins growing within 24-48 hours, and floodwater contamination includes E. coli, salmonella, and industrial chemicals.",
          },
          nextNodeId: "f5",
        },
      ],
    },
    {
      id: "f5",
      scenario: "Planning for the next flood",
      context: "Three days later, water has receded. Your home has 1.2 meters of water damage. You're starting to think about the future.",
      question: "What long-term preparation makes sense?",
      options: [
        {
          id: "f5a",
          label: "Create a flood-specific emergency kit, install flood sensors, and join a community early-warning network",
          isOptimal: true,
          consequence: {
            feedback: "Excellent forward thinking. Flood sensors can give you 15-30 minutes of extra warning. Community networks multiply everyone's safety.",
            riskDelta: -1,
            newFact: "Community-based flood early warning systems have been shown to reduce flood deaths by up to 60% in vulnerable regions.",
          },
          nextNodeId: null,
        },
        {
          id: "f5b",
          label: "Move to a higher-floor apartment or a different neighborhood",
          isOptimal: false,
          consequence: {
            feedback: "Moving is a valid option if financially feasible, but it's not the only solution. Even on higher floors, flood preparation is essential for power outages and supply disruptions.",
            riskDelta: +1,
            newFact: "Building flood resilience (elevation, barriers, early warning) is often more cost-effective than relocation, especially in dense urban areas.",
          },
          nextNodeId: null,
        },
      ],
    },
  ],
}
