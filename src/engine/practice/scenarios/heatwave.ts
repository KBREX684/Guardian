import type { Scenario } from "@/types/practice"

export const heatwaveScenario: Scenario = {
  id: "heatwave",
  disasterType: "heatwave",
  title: "Extreme Heat Emergency",
  description:
    "A record-breaking heatwave is forecast with 3 consecutive days above 40°C. You have a 6-month-old baby and no air conditioning. Practice keeping your family safe.",
  estimatedMinutes: 2,
  difficulty: "easy",
  startNodeId: "h1",
  nodes: [
    {
      id: "h1",
      scenario: "Heatwave warning issued",
      context: "The national weather service has issued a Red Alert for extreme heat. Temperatures will reach 42°C tomorrow and stay above 40°C for 3 days. You have a 6-month-old baby and only a ceiling fan at home.",
      question: "What's your immediate plan?",
      options: [
        {
          id: "h1a",
          label: "Identify the nearest air-conditioned public space (library, mall, community center) and plan to spend peak hours there",
          isOptimal: true,
          consequence: {
            feedback: "Excellent strategy. Public cooling spaces are life-saving resources during extreme heat events. Plan your route to arrive before noon.",
            riskDelta: -3,
            newFact: "Infants cannot regulate body temperature as effectively as adults — they overheat 3-5x faster.",
          },
          nextNodeId: "h2",
        },
        {
          id: "h1b",
          label: "Keep all windows open and put the fan on maximum — we'll be fine",
          isOptimal: false,
          consequence: {
            feedback: "When outdoor temperatures exceed 35°C, opening windows actually makes it hotter inside. Fans above 37°C can increase dehydration rather than cool you down.",
            riskDelta: +4,
            newFact: "Electric fans become ineffective and potentially harmful when indoor temperatures exceed 35°C — they just blow hot air around.",
          },
          nextNodeId: "h2",
        },
        {
          id: "h1c",
          label: "Take the baby to the beach or pool to cool off",
          isOptimal: false,
          consequence: {
            feedback: "While water helps cool down, UV exposure peaks between 10am–4pm. A 6-month-old's skin burns in under 10 minutes of direct sun.",
            riskDelta: +3,
            newFact: "Sunscreen is not recommended for babies under 6 months — they need physical shade and protective clothing instead.",
          },
          nextNodeId: "h2",
        },
      ],
    },
    {
      id: "h2",
      scenario: "Day 1 of heatwave — 41°C at 2pm",
      context: "You're at home with the baby. It's 2pm and the indoor temperature is already 36°C. The baby seems fussy and their skin feels unusually warm.",
      question: "What do you do?",
      options: [
        {
          id: "h2a",
          label: "Immediately move to a cool location, give the baby small sips of water, and apply cool damp cloths to their neck and forehead",
          isOptimal: true,
          consequence: {
            feedback: "You recognized the early signs of heat stress. Rapid cooling is essential — every minute matters for infants showing heat symptoms.",
            riskDelta: -3,
            newFact: "Signs of heat exhaustion in babies: unusual fussiness, warm/flushed skin, rapid breathing, fewer wet diapers than normal.",
          },
          nextNodeId: "h3",
        },
        {
          id: "h2b",
          label: "Give the baby a cold bath immediately to bring their temperature down",
          isOptimal: false,
          consequence: {
            feedback: "A cold bath can cause shock and make the baby's body temperature drop too quickly. Use cool — not cold — water for gradual cooling.",
            riskDelta: +2,
            newFact: "Rapid temperature changes can trigger shivering, which actually generates MORE body heat and worsens heat stress.",
          },
          nextNodeId: "h3",
        },
      ],
    },
    {
      id: "h3",
      scenario: "Night — still 34°C indoors",
      context: "It's 10pm and the temperature hasn't dropped below 34°C. The baby is having trouble sleeping. Tomorrow's forecast shows 43°C. Power outages are being reported in nearby areas due to grid strain.",
      question: "How do you prepare for the night and tomorrow?",
      options: [
        {
          id: "h3a",
          label: "Sleep in the coolest room with wet sheets hung near windows, prepare a ice-box cooling station, and arrange to be at a cooling center by 10am tomorrow",
          isOptimal: true,
          consequence: {
            feedback: "Smart multi-layered approach. Evaporative cooling (wet sheets) actually works. Having a Plan B for potential power outage is thinking ahead.",
            riskDelta: -2,
            newFact: "During heatwaves, power grids often fail due to overload — having a non-electric backup cooling plan is essential.",
          },
          nextNodeId: "h4",
        },
        {
          id: "h3b",
          label: "Hope for the best — it should cool down overnight, and the fan should be enough",
          isOptimal: false,
          consequence: {
            feedback: "During extreme heatwaves, nighttime temperatures often stay dangerously high — this is called the 'urban heat island' effect. Hope is not a plan.",
            riskDelta: +3,
            newFact: "When nighttime temperatures stay above 30°C, the body cannot recover from daytime heat stress, leading to cumulative health deterioration.",
          },
          nextNodeId: "h4",
        },
      ],
    },
    {
      id: "h4",
      scenario: "After the heatwave",
      context: "The heatwave has passed after 3 days. Your family made it through safely. But meteorologists say these events are becoming 5x more frequent due to climate change.",
      question: "What long-term preparation makes sense?",
      options: [
        {
          id: "h4a",
          label: "Invest in reflective window film, create a 'heat emergency' kit, and join the community heat-response volunteer network",
          isOptimal: true,
          consequence: {
            feedback: "Perfect. Low-cost home modifications + community participation = resilience. Reflective film can reduce indoor temperatures by 5-7°C.",
            riskDelta: -1,
            newFact: "Community heat-response networks reduce heat-related deaths by up to 40% — neighbors checking on vulnerable residents is the most effective intervention.",
          },
          nextNodeId: null,
        },
        {
          id: "h4b",
          label: "Save up for an air conditioner — that will solve everything",
          isOptimal: false,
          consequence: {
            feedback: "AC is helpful but not a complete solution. During blackouts (common in heatwaves), AC is useless. Diversify your cooling strategy.",
            riskDelta: +1,
            newFact: "During the 2021 Pacific Northwest heatwave, many deaths occurred in homes WITH air conditioning — because the power went out.",
          },
          nextNodeId: null,
        },
      ],
    },
  ],
}
