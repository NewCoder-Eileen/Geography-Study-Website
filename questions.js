const QUIZ_DATA = {
  examDate: new Date('2026-06-18T08:30:00'),
  units: [
    {
      id: 1,
      title: "Geographic Thinking Concepts",
      description: "Interrelationships, geographic perspectives, and stakeholders",
      icon: "🌐",
      color: "#1565c0",
      lightColor: "#dbeafe",
      keyConcepts: [
        {
          title: "🔗 Interrelationship Types — H & N Abbreviations Explained",
          items: [
            "⬥ What H and N Mean",
            "<strong>H = Human</strong> — people, societies, governments, communities, and human-made systems",
            "<strong>N = Nature</strong> — natural environment, ecosystems, weather, geological processes, wildlife",
            "🧠 <em>MEMORY TRICK: First letter = who/what is ACTING → Second letter = who/what is AFFECTED</em>",
            "---",
            "⬥ H-H (Human → Human)",
            "People or human systems acting on or interacting with other people/human systems. No nature involved.",
            "Examples: International trade agreements (e.g. CUSMA/NAFTA), immigration between countries, wars and alliances, cultural exchange, government policies, Canada sending aid to a disaster-struck nation, social media connecting communities across the globe",
            "---",
            "⬥ N-N (Nature → Nature)",
            "Natural processes interacting with other natural processes — NO humans involved at all.",
            "Examples: Ocean currents carrying warm water northward and affecting fish habitats, volcanic ash fertilizing nearby soil, forest fires creating new open habitat for pioneer species, predator-prey cycles (wolves and elk), El Niño warming Pacific waters and altering rainfall patterns worldwide, glaciers eroding valleys over thousands of years",
            "---",
            "⬥ N-H (Nature → Human)",
            "Nature is the one ACTING; humans are the ones being AFFECTED.",
            "Examples: Earthquake destroying a city (Japan 2011), flood washing away crops and displacing farming families, drought causing food shortages in the Prairies, fertile glacial soil attracting agricultural settlement in Southern Ontario, cold Arctic climate forcing Inuit communities to adapt traditional shelter and clothing technologies",
            "---",
            "⬥ H-N (Human → Nature)",
            "Humans are the ones ACTING; the natural environment is being AFFECTED.",
            "Examples: Deforestation clearing boreal forest for farmland, industrial effluent polluting rivers, oil spills harming marine life, burning fossil fuels raising atmospheric CO₂ and driving climate change, mining operations stripping hillsides and fragmenting habitats, building hydroelectric dams flooding entire river valley ecosystems",
            "---",
            "⚠️ EXAM TIP: These types can CHAIN together. E.g.: factory chemicals (H-N) → river becomes toxic → downstream flooding worsens (N-H) → community must relocate (N-H) → governments negotiate resettlement (H-H)"
          ]
        },
        {
          title: "🔍 Geographic Perspectives — The 5 Lenses",
          items: [
            "Perspectives are analytical LENSES for examining geographic issues. Exam tip: apply MULTIPLE perspectives to any single issue for a stronger, more complete answer.",
            "---",
            "⬥ SPATIAL — Where and Why There?",
            "Focuses on WHERE things are located and WHY they are distributed in that specific pattern. Identifies geographic clusters, gaps, and distributions.",
            "Ask: Where is this happening? Is it clustered or spread out? Why there and not somewhere else?",
            "Example: Why do 90% of Canadians live within 150km of the US border? (warmer climate, fertile soils, access to US markets, historical European settlement patterns along southern waterways)",
            "---",
            "⬥ ECOLOGICAL — Living Things and Their Environment",
            "Examines relationships between living organisms and their natural environment. Focuses on ecosystems, biodiversity, and how human and natural systems interact.",
            "Ask: How does this issue affect local ecosystems, wildlife, or biodiversity? What ecological relationships are at risk?",
            "Example: How does clear-cutting a boreal forest affect soil stability, local water cycles, carbon storage, and the species that depend on those trees for food and shelter?",
            "---",
            "⬥ TEMPORAL — Change Over Time",
            "Analyzes how geographic issues, places, and patterns CHANGE OVER TIME — examining the past, interpreting the present, and projecting into the future.",
            "Ask: How has this changed historically? What trends are visible? What might happen if these trends continue unchanged?",
            "Example: Canada's immigration source regions shifted from primarily European (1900s) to primarily Asian, Middle Eastern, and Latin American (present). That temporal shift reflects changing global circumstances.",
            "---",
            "⬥ SYSTEMIC — Interconnected Systems",
            "Views geography as a web of interconnected systems, where a change in one element creates ripple effects throughout the entire system.",
            "Ask: What larger systems are at play? If one part changes, how does that cascade through the whole?",
            "Example: Removing wolves from Yellowstone (changing one system element) triggered a trophic cascade affecting elk, vegetation, rivers, beavers, fish, and songbirds — that's systemic thinking",
            "---",
            "⬥ CULTURAL — Different Groups, Different Views",
            "Recognizes that different cultures and communities have different values, knowledge systems, and relationships with the same geographic place or issue.",
            "Ask: Who is affected? How do different communities see this differently? Whose perspective and knowledge should be included?",
            "Example: Indigenous land stewardship treats land as a living relationship to be cared for across generations; resource corporations view the same land as an economic commodity. Same land, fundamentally different cultural perspectives — both are geographically relevant."
          ]
        },
        {
          title: "👥 Stakeholders — Social, Economic, Political, Environmental",
          items: [
            "📖 DEFINITION: A <strong>stakeholder</strong> is any person, group, or organization that is AFFECTED BY or has a DIRECT INTEREST IN a particular issue, decision, or project",
            "---",
            "⬥ SOCIAL Stakeholders — People affected in their lives, health, community, or culture",
            "Examples: Indigenous peoples whose traditional territory is impacted by a resource project, local residents living near a proposed factory or pipeline, farmers whose crops or water supply are threatened, youth groups who will live longest with the consequences of today's decisions",
            "---",
            "⬥ ECONOMIC Stakeholders — Groups with financial interests at stake (profits, jobs, costs)",
            "Examples: Mining and oil corporations seeking resource profits, factory and resource workers who need those jobs, tourism operators whose revenue depends on natural beauty, investors and shareholders, municipalities that depend on corporate tax revenue to fund services",
            "---",
            "⬥ POLITICAL Stakeholders — Groups with governmental power or accountability to voters",
            "Examples: Federal and provincial governments balancing economy with environment, city councils managing land-use decisions, Members of Parliament, international organizations (United Nations), and foreign governments with trade or treaty relationships",
            "---",
            "⬥ ENVIRONMENTAL Stakeholders — Concerned with protecting ecosystems and the natural world",
            "Examples: Conservation non-profits (WWF Canada, Ducks Unlimited, Greenpeace), environmental scientists and researchers, ecological advocacy groups — and critically, <strong>FUTURE GENERATIONS</strong>, who will inherit the environment we leave behind and have no current voice in decisions",
            "---",
            "⚠️ KEY EXAM POINT: Stakeholders almost always have CONFLICTING interests — that conflict IS the geographic issue.",
            "Example — pipeline through northern Canada: Oil company (Economic: profits, jobs) ↔ First Nations (Social: land rights, clean water, cultural heritage) ↔ Environmentalists (Environmental: ecosystem and climate protection) ↔ Federal government (Political: energy security, tax revenue, international agreements)",
            "In an exam: Don't just LIST who the stakeholders are — explain WHY their interests conflict and what OUTCOME each group is pushing for"
          ]
        }
      ],
      questions: [
        {
          text: "Which type of interrelationship best describes humans extracting timber from a forest?",
          context: "Use the diagram below to help identify the correct interrelationship type. The letter order shows the DIRECTION: first letter = who is ACTING, second = what is being AFFECTED.",
          image: `<svg viewBox="0 0 440 148" xmlns="http://www.w3.org/2000/svg"><rect width="440" height="148" fill="#f8faff" rx="8"/><text x="220" y="14" text-anchor="middle" font-family="system-ui" font-size="10.5" font-weight="700" fill="#374151">Four Types of Geographic Interrelationships</text><rect x="5" y="20" width="210" height="58" fill="#dbeafe" rx="6" stroke="#93c5fd" stroke-width="1.5"/><text x="110" y="38" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="700" fill="#1e3a8a">H—H  Human-Human</text><text x="110" y="53" text-anchor="middle" font-family="system-ui" font-size="10" fill="#1d4ed8">👤 ↔ 👤</text><text x="110" y="68" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#3b82f6">Trade, migration, conflict, cooperation</text><rect x="225" y="20" width="210" height="58" fill="#dcfce7" rx="6" stroke="#86efac" stroke-width="1.5"/><text x="330" y="38" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="700" fill="#14532d">N—N  Nature-Nature</text><text x="330" y="53" text-anchor="middle" font-family="system-ui" font-size="10" fill="#15803d">🌊 ↔ 🌿</text><text x="330" y="68" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#16a34a">Ocean currents, ecosystems, weather</text><rect x="5" y="85" width="210" height="58" fill="#fef9c3" rx="6" stroke="#fde047" stroke-width="1.5"/><text x="110" y="103" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="700" fill="#713f12">N—H  Nature-Human</text><text x="110" y="118" text-anchor="middle" font-family="system-ui" font-size="10" fill="#92400e">🌊 → 🏚️</text><text x="110" y="133" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#b45309">Floods, earthquakes, storms affecting people</text><rect x="225" y="85" width="210" height="58" fill="#fce7f3" rx="6" stroke="#f9a8d4" stroke-width="1.5"/><text x="330" y="103" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="700" fill="#831843">H—N  Human-Nature</text><text x="330" y="118" text-anchor="middle" font-family="system-ui" font-size="10" fill="#9d174d">🧑 → 🌲</text><text x="330" y="133" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#be185d">Logging, pollution, deforestation, mining</text></svg>`,
          options: [
            "H-H (Human-Human)",
            "N-N (Nature-Nature)",
            "H-N (Human-Nature)",
            "N-H (Nature-Human)"
          ],
          correct: 2,
          explanation: "H-N (Human-Nature) describes humans affecting the natural environment. Timber extraction is humans taking from nature — a Human-to-Nature interaction. Compare with N-H (Nature-Human) which is nature affecting humans, like a flood destroying a town."
        },
        {
          text: "What does the SPATIAL perspective in geography primarily focus on?",
          options: [
            "How geographic features change over time",
            "Where things are located and why they are distributed that way",
            "How living things relate to their surrounding environment",
            "How different cultures view and interact with their environment"
          ],
          correct: 1,
          explanation: "The spatial perspective focuses on WHERE things are located and WHY they're distributed that way. It helps identify patterns and relationships across space. Example: Why do most Canadians live within 150km of the US border? That's spatial thinking."
        },
        {
          text: "A flood destroying crops and displacing farmers is an example of which interrelationship?",
          options: [
            "H-H (Human-Human)",
            "H-N (Human-Nature)",
            "N-N (Nature-Nature)",
            "N-H (Nature-Human)"
          ],
          correct: 3,
          explanation: "N-H (Nature-Human) describes natural systems affecting humans. A flood (nature) destroying human crops and displacing settlements is a classic Nature-to-Human interaction. The direction matters: nature is acting on humans."
        },
        {
          text: "To understand how deforestation has changed OVER THE PAST CENTURY, which geographic perspective would you primarily use?",
          options: [
            "Spatial perspective",
            "Cultural perspective",
            "Temporal perspective",
            "Ecological perspective"
          ],
          correct: 2,
          explanation: "The temporal perspective considers how things CHANGE OVER TIME. Analyzing a century of deforestation requires looking at historical context and trends — that's temporal thinking. It helps understand historical context and predict future trends."
        },
        {
          text: "Ocean currents distributing heat and affecting marine ecosystems is an example of which interrelationship?",
          options: [
            "H-N (Human-Nature)",
            "N-H (Nature-Human)",
            "N-N (Nature-Nature)",
            "H-H (Human-Human)"
          ],
          correct: 2,
          explanation: "N-N (Nature-Nature) describes interactions WITHIN the natural environment. Ocean currents affecting marine ecosystems involves only natural systems interacting with each other — no human element is present in this interaction."
        },
        {
          text: "An Indigenous community opposing a mining project on their traditional land is an example of which type of stakeholder?",
          options: [
            "Economic stakeholder",
            "Political stakeholder",
            "Environmental stakeholder",
            "Social stakeholder"
          ],
          correct: 3,
          explanation: "Social stakeholders are people or groups directly affected socially by decisions. An Indigenous community whose land, culture, livelihood, and way of life are impacted by a mining project is a social stakeholder. Note: they could also be environmental stakeholders — many geographic questions accept multiple answers if justified."
        },
        {
          text: "Which geographic perspective views geography as interconnected systems where changes in one area affect others?",
          options: [
            "Spatial perspective",
            "Temporal perspective",
            "Systemic perspective",
            "Cultural perspective"
          ],
          correct: 2,
          explanation: "The systemic perspective views geography as interconnected systems, helping us see the 'big picture' of how complex issues cascade through multiple systems. Example: Climate change affects ecosystems, which affects food supplies, which affects economies and migration — that's systemic thinking."
        },
        {
          text: "A corporation lobbying against environmental regulations to protect its profits is an example of which type of stakeholder?",
          options: [
            "Social stakeholder",
            "Economic stakeholder",
            "Political stakeholder",
            "Environmental stakeholder"
          ],
          correct: 1,
          explanation: "Businesses and corporations are ECONOMIC stakeholders — they have financial interests in resource decisions and policy outcomes. Their primary concern is economic impact (profits, costs, market access). They may also try to influence politics, but their stake is fundamentally economic."
        },
        {
          text: "Trade agreements and immigration policies between Canada and other countries are examples of which interrelationship type?",
          options: [
            "N-N (Nature-Nature)",
            "H-N (Human-Nature)",
            "N-H (Nature-Human)",
            "H-H (Human-Human)"
          ],
          correct: 3,
          explanation: "H-H (Human-Human) describes interactions BETWEEN people and human societies. International trade agreements and immigration policies are forms of human-to-human cooperation, competition, and communication — entirely within the human sphere."
        },
        {
          text: "When analyzing why different Indigenous and non-Indigenous communities respond differently to the same climate change policy, which perspective is most useful?",
          options: [
            "Spatial perspective",
            "Ecological perspective",
            "Systemic perspective",
            "Cultural perspective"
          ],
          correct: 3,
          explanation: "The cultural perspective recognizes how DIFFERENT CULTURES view and interact with their environment in distinct ways. Understanding why different communities respond differently to the same issue requires understanding their cultural values, traditions, and worldviews. This makes cultural perspective most appropriate here."
        }
      ]
    },
    {
      id: 2,
      title: "Sustainability",
      description: "Ecological footprint, linear economy, water use, and SDGs",
      icon: "🌱",
      color: "#166534",
      lightColor: "#dcfce7",
      keyConcepts: [
        {
          title: "♻️ Sustainability — Definition and Three Pillars",
          items: [
            "📖 EXACT DEFINITION: Sustainability means meeting the needs of the <strong>PRESENT</strong> without compromising the ability of <strong>FUTURE GENERATIONS</strong> to meet their own needs.",
            "---",
            "⬥ THREE PILLARS — must balance ALL three (cannot sacrifice one for the others)",
            "<strong>Environmental Pillar:</strong> Protecting natural resources, ecosystems, biodiversity, and the planet's life-support systems for the long-term",
            "<strong>Economic Pillar:</strong> Creating financially viable activities and industries that generate prosperity without depleting the resource base",
            "<strong>Social Pillar:</strong> Ensuring equity, health, justice, and well-being for ALL people — including marginalized and future communities",
            "---",
            "A practice is sustainable only if it can be continued INDEFINITELY without degrading the systems it depends on.",
            "Alternative to the linear economy: <strong>CIRCULAR ECONOMY</strong> — design products for durability, repair, reuse, and recycling so that waste from one process becomes the input for another ('close the loop')"
          ]
        },
        {
          title: "👣 Ecological Footprint — Canada's Problem",
          items: [
            "📖 DEFINITION: A measure of how much land and water area is required to support a person's lifestyle AND absorb all the waste that lifestyle produces",
            "<strong>gha = global hectares</strong> — the unit used to measure ecological footprint (1 hectare = 10,000 m², about 1.5 soccer fields)",
            "---",
            "⬥ Canada's Status",
            "Canada has one of the <strong>LARGEST ecological footprints per capita</strong> in the world",
            "The Canadian footprint is roughly <strong>2–3 times larger</strong> than what is globally sustainable",
            "If everyone on Earth lived like Canadians, we would need approximately <strong>3 Earths</strong> to sustain it",
            "---",
            "⬥ Why Canada's Footprint Is So Large",
            "High energy use for heating (cold winters, poorly insulated older homes)",
            "Car-dependent transportation (large country, suburban sprawl, limited rural transit)",
            "Large homes requiring more energy, water, and construction materials",
            "High beef and meat consumption",
            "Resource extraction economy (oil sands, mining, logging, natural gas)",
            "High consumer spending and a 'throwaway' culture (fast fashion, electronics waste)"
          ]
        },
        {
          title: "🌱 How to Reduce Your Ecological Footprint",
          items: [
            "⬥ FOOD — Biggest Single Impact Area",
            "Reduce or eliminate beef — beef has the highest environmental cost of any common food",
            "Choose chicken, fish, eggs, or plant proteins (beans, lentils, chickpeas, tofu) instead of beef",
            "Buy LOCAL and SEASONAL produce — less transportation = less fuel burned",
            "Reduce food waste — only buy what you'll actually eat; compost scraps instead of landfilling them",
            "---",
            "⬥ TRANSPORTATION",
            "Walk, cycle, or use public transit instead of driving alone",
            "Carpool when driving is necessary; consider fuel-efficient or electric vehicles",
            "Reduce air travel — one transatlantic flight produces more emissions than months of driving",
            "---",
            "⬥ ENERGY AND HOME",
            "Use LED lighting and energy-efficient appliances (look for ENERGY STAR ratings)",
            "Improve home insulation — reduces heating and cooling needs dramatically",
            "Turn off electronics and unplug chargers when not in use (vampire power drain)",
            "Choose renewable energy providers or install solar panels if possible",
            "---",
            "⬥ CONSUMPTION",
            "Buy secondhand or thrifted clothing and goods instead of always buying new",
            "Repair items rather than throwing them away (repair cafés, YouTube tutorials)",
            "Avoid single-use plastics: reusable bags, water bottles, containers",
            "Choose products with minimal packaging; avoid impulse purchases",
            "---",
            "⬥ WATER",
            "Take shorter showers; fix leaks promptly (a dripping tap wastes thousands of litres/year)",
            "Collect rainwater for garden irrigation",
            "Avoid over-watering lawns, especially during dry summer months"
          ]
        },
        {
          title: "📦 Linear Economy — Take-Make-Waste (Story of Stuff)",
          items: [
            "📖 DEFINITION: A 'take-make-waste' economic model in which raw materials are extracted from nature, manufactured into products, sold to consumers, and then discarded — a one-way flow with no recycling of materials",
            "---",
            "⬥ The 5 Stages (in order)",
            "<strong>Stage 1 — EXTRACTION:</strong> Raw materials harvested DIRECTLY from nature (mining copper, logging trees, drilling for oil, quarrying stone). This is ALWAYS the first stage. Every product begins here.",
            "<strong>Stage 2 — PRODUCTION:</strong> Raw materials transformed into consumer goods in factories. Uses enormous energy, water, and chemicals; generates air and water pollution.",
            "<strong>Stage 3 — DISTRIBUTION:</strong> Finished products transported from factories → warehouses → retail stores. Generates significant transportation emissions (ships, planes, trucks).",
            "<strong>Stage 4 — CONSUMPTION:</strong> People buy and use products — often for a surprisingly short time. Products are often designed with 'planned obsolescence' (break or go out of style quickly to drive more sales).",
            "<strong>Stage 5 — DISPOSAL:</strong> Products discarded into landfills or incinerated. Landfills produce toxic leachate and greenhouse gases (methane). This is the END of the line — materials are lost.",
            "---",
            "⬥ Why It Is Unsustainable",
            "Resources are <strong>FINITE</strong> — we extract faster than nature can regenerate",
            "Creates <strong>MASSIVE WASTE</strong> — most products reach landfill within a year of purchase",
            "Generates <strong>POLLUTION</strong> at every single stage (air, water, soil)",
            "Contributes to <strong>CLIMATE CHANGE</strong> through energy use and methane from landfills",
            "The system simply <strong>CANNOT CONTINUE</strong> indefinitely on a planet with limited resources"
          ]
        },
        {
          title: "📚 The Lorax — Characters and Core Message",
          items: [
            "⬥ THE LORAX represents...",
            "The natural environment itself — the forests, waterways, and air",
            "Indigenous peoples and their spiritual and cultural connection to the land",
            "The 'voice for the voiceless' — speaks for trees, fish, and animals that cannot speak for themselves in corporate or political decision-making",
            "Environmental advocates, conservation organizations, and scientists",
            "---",
            "⬥ THE ONCELER represents...",
            "Capitalism, corporations, and industries that prioritize PROFIT over environmental protection",
            "The idea that unlimited economic growth WITHOUT environmental limits is inherently destructive",
            "Someone who starts with seemingly good intentions but is gradually corrupted by greed and business pressure",
            "The failure of self-regulation — the Onceler knew harm was being done but refused to stop",
            "---",
            "⬥ Core Message and Famous Quote",
            "'<em>Unless someone like YOU cares a whole awful lot, nothing is going to get better. It's not.</em>'",
            "→ Individuals have the power AND responsibility to make different choices",
            "→ Economic growth should not come at the cost of destroying the natural world",
            "→ Once an ecosystem is destroyed, restoration is very hard and takes generations"
          ]
        },
        {
          title: "💧 Water Use — Sustainable vs. Unsustainable",
          items: [
            "⬥ SUSTAINABLE Water Practices",
            "Rainwater harvesting — collecting rain from rooftops for garden irrigation or toilet flushing",
            "Drip irrigation — delivers water directly to plant roots, minimizing evaporation and runoff",
            "Protecting watersheds — forested areas act as natural sponges that filter and regulate water flow into rivers",
            "Wastewater treatment and reuse — treating sewage for agricultural irrigation or industrial cooling",
            "Water-efficient appliances — low-flow toilets, short-cycle dishwashers, front-load washing machines",
            "Restoring wetlands — wetlands act as natural water filters AND flood buffers",
            "---",
            "⬥ UNSUSTAINABLE Water Practices",
            "<strong>Draining aquifers faster than they refill</strong> — underground aquifers (e.g. Ogallala Aquifer under US Great Plains) took thousands of years to fill; once depleted, communities lose critical water supplies",
            "Industrial and agricultural chemical runoff polluting rivers, lakes, and groundwater",
            "Dams disrupting river ecosystems, blocking fish migration, flooding valleys",
            "Fracking — each well requires millions of gallons of water per injection, and wastewater is often too contaminated to reuse",
            "Overwatering lawns and golf courses in drought-prone regions",
            "Virtual water trade — importing water-intensive crops (beef, cotton, avocados) effectively imports the water of another country without accounting for it"
          ]
        },
        {
          title: "🐄 Beef and the Environment — Being More Sustainable with Meat",
          items: [
            "⬥ Why Beef Is the Most Environmentally Harmful Common Food",
            "🌲 <strong>LAND USE:</strong> Cattle ranching is the single largest driver of deforestation — approximately 80% of Amazon deforestation is for cattle ranching and the soy grown to feed cattle",
            "💨 <strong>GREENHOUSE GASES:</strong> Cattle produce <strong>METHANE (CH₄)</strong> through digestion (enteric fermentation). Methane is <strong>25–28 times more potent</strong> than CO₂ as a greenhouse gas over a 100-year period",
            "💧 <strong>WATER:</strong> Producing 1 kg of beef requires approximately <strong>15,000 litres of water</strong> — for drinking, cleaning, and irrigating the grain crops fed to cattle",
            "🌾 <strong>FEED CONVERSION RATIO:</strong> Approximately <strong>25 kg of grain/feed</strong> is required to produce just 1 kg of beef — extremely inefficient compared to eating grain directly",
            "☠️ <strong>POLLUTION:</strong> Cattle manure runoff creates excessive nutrients in waterways, causing algal blooms that deplete oxygen and create 'dead zones' where aquatic life cannot survive",
            "---",
            "⬥ How to Be More Sustainable with Meat",
            "Eat <strong>LESS meat overall</strong> — even cutting consumption by 50% has a significant environmental benefit",
            "Choose <strong>CHICKEN or FISH over beef</strong> — chicken produces roughly 5–10x less GHG per kg than beef; fish (wild-caught) is even lower",
            "Choose <strong>LOCAL and GRASS-FED</strong> beef when you do eat it — reduces transport emissions and the feed-conversion problem; grass-fed cattle can also benefit soil health",
            "Choose <strong>ORGANIC</strong> products — avoids synthetic pesticides, artificial fertilizers, and growth hormones",
            "Try <strong>PLANT-BASED PROTEINS</strong>: lentils, black beans, chickpeas, tofu, tempeh, edamame — all deliver protein with a fraction of the environmental cost",
            "Use <strong>ALL parts of the animal</strong> ('nose to tail' eating) — reducing meat waste honours the resource more fully",
            "Look for <strong>MSC (Marine Stewardship Council) certification</strong> on fish and seafood — indicates sustainable, well-managed fisheries"
          ]
        },
        {
          title: "🌍 Sustainable Development Goals (SDGs) — All 17 Explained",
          items: [
            "📖 The SDGs = <strong>Sustainable Development Goals</strong>, adopted by all 193 UN member nations in 2015, with a target deadline of <strong>2030</strong>. There are <strong>17 goals</strong> covering social, economic, and environmental challenges.",
            "---",
            "⬥ Social SDGs",
            "<strong>SDG 1 — No Poverty:</strong> End extreme poverty everywhere. Poverty drives deforestation, overuse of resources, and mass migration.",
            "<strong>SDG 2 — Zero Hunger:</strong> Achieve food security, improve nutrition, and promote sustainable agriculture.",
            "<strong>SDG 3 — Good Health and Well-Being:</strong> Ensure healthy lives for all ages; reduce maternal/infant mortality; impacts birth rates and life expectancy (demographic indicators).",
            "<strong>SDG 4 — Quality Education:</strong> Inclusive and equitable quality education for all; girls' education is strongly linked to lower birth rates.",
            "<strong>SDG 5 — Gender Equality:</strong> Achieve full gender equality and empower women. Women's education and reproductive rights directly affect demographic trends and birth rates.",
            "<strong>SDG 10 — Reduced Inequalities:</strong> Reduce inequality within and between countries. Economic inequality between countries is a primary driver of migration.",
            "---",
            "⬥ Economic SDGs",
            "<strong>SDG 7 — Affordable and Clean Energy:</strong> Ensure universal access to reliable, sustainable, and modern energy. Central to reducing carbon emissions.",
            "<strong>SDG 8 — Decent Work and Economic Growth:</strong> Promote sustained, inclusive economic growth with full employment and decent work for all.",
            "<strong>SDG 12 — Responsible Consumption and Production:</strong> Reduce waste, adopt sustainable practices, address the linear 'take-make-waste' economy.",
            "---",
            "⬥ Environmental SDGs",
            "<strong>SDG 13 — Climate Action:</strong> Take URGENT action to combat climate change. Considered foundational — unchecked climate change undermines every other goal.",
            "<strong>SDG 14 — Life Below Water:</strong> Conserve and sustainably use oceans and marine resources. Addresses overfishing, ocean acidification, and plastic pollution.",
            "<strong>SDG 15 — Life on Land:</strong> Protect, restore, and promote sustainable use of terrestrial ecosystems; halt deforestation and biodiversity loss.",
            "---",
            "⬥ Urban and Community SDGs",
            "<strong>SDG 11 — Sustainable Cities and Communities:</strong> Make cities safe, resilient, and sustainable. Directly connected to SMART Growth principles and liveable community design.",
            "---",
            "⚠️ EXAM TIP: When asked to choose 3 SDGs to prioritize, pick INTERCONNECTED and FOUNDATIONAL goals. SDG 13 (Climate Action) is foundational — climate change threatens food security (SDG 2), health (SDG 3), coastal communities (SDG 11), and marine/land ecosystems (SDGs 14 & 15) all at once."
          ]
        }
      ],
      questions: [
        {
          text: "What is the correct definition of sustainability?",
          options: [
            "Using all available resources as efficiently as possible for current economic growth",
            "Meeting present needs without compromising future generations' ability to meet their needs",
            "Protecting the natural environment at all economic costs",
            "Maintaining exactly the same level of consumption indefinitely"
          ],
          correct: 1,
          explanation: "Sustainability means meeting the needs of the PRESENT without compromising FUTURE GENERATIONS' ability to meet their own needs. It balances three pillars: Environmental (protecting ecosystems), Economic (viable activities), and Social (equity and well-being)."
        },
        {
          text: "How does Canada's ecological footprint compare to the global average?",
          options: [
            "Canada is below the global average — one of the most sustainable countries",
            "Canada is exactly at the global average",
            "Canada's footprint is roughly 2-3 times larger than what is globally sustainable",
            "Canada has recently reduced its footprint to sustainable levels"
          ],
          correct: 2,
          explanation: "Canada has one of the LARGEST ecological footprints per capita in the world, roughly 2-3 times larger than what is globally sustainable. High energy use (cold climate), large homes, resource extraction industries, and consumer habits all contribute to this outsized footprint."
        },
        {
          text: "What is the FIRST stage of the linear economy as described in 'The Story of Stuff'?",
          context: "The linear economy is a 'take-make-waste' model. Study the flowchart below — which stage starts the entire process?",
          image: `<svg viewBox="0 0 500 108" xmlns="http://www.w3.org/2000/svg"><rect width="500" height="108" fill="#f8faff" rx="8"/><text x="250" y="14" text-anchor="middle" font-family="system-ui" font-size="10.5" font-weight="700" fill="#374151">The Linear Economy — 'Take-Make-Waste'</text><rect x="5" y="22" width="82" height="50" fill="#fde8d8" rx="6" stroke="#f97316" stroke-width="1.5"/><text x="46" y="44" text-anchor="middle" font-family="system-ui" font-size="11">⛏️</text><text x="46" y="57" text-anchor="middle" font-family="system-ui" font-size="9.5" font-weight="700" fill="#c2410c">EXTRACT</text><text x="46" y="68" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#9a3412">Mining, logging</text><text x="95" y="51" text-anchor="middle" font-family="system-ui" font-size="18" fill="#9ca3af">→</text><rect x="105" y="22" width="82" height="50" fill="#fef3c7" rx="6" stroke="#f59e0b" stroke-width="1.5"/><text x="146" y="44" text-anchor="middle" font-family="system-ui" font-size="11">🏭</text><text x="146" y="57" text-anchor="middle" font-family="system-ui" font-size="9.5" font-weight="700" fill="#92400e">PRODUCE</text><text x="146" y="68" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#78350f">Manufacturing</text><text x="195" y="51" text-anchor="middle" font-family="system-ui" font-size="18" fill="#9ca3af">→</text><rect x="205" y="22" width="82" height="50" fill="#d1fae5" rx="6" stroke="#34d399" stroke-width="1.5"/><text x="246" y="44" text-anchor="middle" font-family="system-ui" font-size="11">🚚</text><text x="246" y="57" text-anchor="middle" font-family="system-ui" font-size="9.5" font-weight="700" fill="#065f46">DISTRIBUTE</text><text x="246" y="68" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#064e3b">Transport to stores</text><text x="295" y="51" text-anchor="middle" font-family="system-ui" font-size="18" fill="#9ca3af">→</text><rect x="305" y="22" width="82" height="50" fill="#dbeafe" rx="6" stroke="#60a5fa" stroke-width="1.5"/><text x="346" y="44" text-anchor="middle" font-family="system-ui" font-size="11">🛒</text><text x="346" y="57" text-anchor="middle" font-family="system-ui" font-size="9.5" font-weight="700" fill="#1e3a8a">CONSUME</text><text x="346" y="68" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#1e40af">Buy and use briefly</text><text x="395" y="51" text-anchor="middle" font-family="system-ui" font-size="18" fill="#9ca3af">→</text><rect x="405" y="22" width="88" height="50" fill="#fce7f3" rx="6" stroke="#f472b6" stroke-width="1.5"/><text x="449" y="44" text-anchor="middle" font-family="system-ui" font-size="11">🗑️</text><text x="449" y="57" text-anchor="middle" font-family="system-ui" font-size="9.5" font-weight="700" fill="#831843">DISPOSE</text><text x="449" y="68" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#9d174d">Landfill / incinerate</text><text x="250" y="96" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#dc2626" font-weight="600">⚠ UNSUSTAINABLE: extracts finite resources → massive waste at every stage</text></svg>`,
          options: [
            "Consumption — people buying products",
            "Production — manufacturing goods",
            "Distribution — transporting to stores",
            "Extraction — harvesting raw materials from nature"
          ],
          correct: 3,
          explanation: "The linear economy stages are: EXTRACTION → Production → Distribution → Consumption → Disposal. Extraction — harvesting raw materials from nature through mining, logging, and drilling — is always the first stage. Every product starts with taking something from the Earth."
        },
        {
          text: "In 'The Lorax', who does the ONCELER represent?",
          options: [
            "Indigenous peoples protecting natural resources",
            "Government environmental regulators failing to act",
            "Scientists studying ecosystem destruction",
            "Capitalism and corporations that prioritize profit over environmental protection"
          ],
          correct: 3,
          explanation: "The Onceler represents CAPITALISM, GREED, and corporations that prioritize profit over environmental protection. He starts with seemingly good intentions but gradually becomes consumed by economic growth, destroying all the Truffula trees in the process. The Lorax represents nature and the voiceless natural world."
        },
        {
          text: "Which of the following is the MOST effective action for reducing your individual ecological footprint?",
          options: [
            "Recycling all plastic and paper products",
            "Reducing or eliminating meat consumption, especially beef",
            "Turning off lights when leaving rooms",
            "Taking shorter showers"
          ],
          correct: 1,
          explanation: "Reducing BEEF consumption has the LARGEST individual impact on ecological footprint. Beef requires ~25kg of feed per 1kg of meat, produces methane, causes deforestation, and uses massive water — its combined environmental impact far outweighs most other individual lifestyle choices."
        },
        {
          text: "Which of the following is an example of UNSUSTAINABLE water use?",
          options: [
            "Drip irrigation systems that deliver water directly to plant roots",
            "Rainwater harvesting and using it for garden irrigation",
            "Draining underground aquifers faster than they can naturally refill",
            "Protecting watershed areas from industrial development"
          ],
          correct: 2,
          explanation: "Draining aquifers faster than they refill is UNSUSTAINABLE. Underground aquifers can take thousands of years to replenish naturally. Once depleted, communities lose critical drinking water and irrigation supplies — a perfect example of violating the sustainability principle of meeting needs without compromising the future."
        },
        {
          text: "Why is the linear economy described as UNSUSTAINABLE?",
          options: [
            "Because it relies too heavily on renewable energy sources",
            "Because it extracts finite resources, creates massive waste, and generates pollution at every stage",
            "Because it does not generate enough economic growth for modern societies",
            "Because it requires too much labour at each production stage"
          ],
          correct: 1,
          explanation: "The linear economy is unsustainable because it EXTRACTS finite resources (faster than they replenish), CREATES massive waste (landfills), and GENERATES pollution through extraction, production, and disposal. The 'take-make-waste' model is fundamentally incompatible with a planet of finite resources."
        },
        {
          text: "What are the THREE pillars of sustainability?",
          options: [
            "Economic, Political, Cultural",
            "Environmental, Technological, Social",
            "Environmental, Economic, Social",
            "Political, Environmental, Historical"
          ],
          correct: 2,
          explanation: "Sustainability balances THREE PILLARS: Environmental (protecting natural resources and ecosystems), Economic (creating viable and profitable activities), and Social (ensuring equity, health, and well-being for all people). A truly sustainable solution must satisfy all three — not just one."
        },
        {
          text: "Which UN Sustainable Development Goal directly addresses taking urgent action on climate change?",
          options: [
            "SDG 7 — Affordable and Clean Energy",
            "SDG 12 — Responsible Consumption and Production",
            "SDG 13 — Climate Action",
            "SDG 15 — Life on Land"
          ],
          correct: 2,
          explanation: "SDG 13 — CLIMATE ACTION specifically calls for urgent action to combat climate change and its impacts. Many argue this is the most foundational SDG because unaddressed climate change undermines food security (SDG 2), health (SDG 3), clean water (SDG 6), and virtually every other goal."
        },
        {
          text: "Why is beef production particularly harmful to the environment compared to other protein sources?",
          options: [
            "Beef requires more packaging and refrigeration than any other food product",
            "Beef produces methane, requires massive land and water use, and has a very poor feed conversion ratio",
            "Beef is harmful only when transported long distances to markets",
            "Beef farms use more pesticides than any other agricultural operation"
          ],
          correct: 1,
          explanation: "Beef is uniquely harmful for multiple reasons: cattle produce METHANE (a greenhouse gas 25x more potent than CO₂), require ENORMOUS LAND causing deforestation, consume MASSIVE WATER (feed crops + drinking), and have a terrible FEED CONVERSION RATIO (~25kg feed per 1kg meat). No other common food combines all these impacts at the same scale."
        }
      ]
    },
    {
      id: 3,
      title: "Physical Geography",
      description: "Plate tectonics, climate factors, vegetation zones, and Canada's landforms",
      icon: "⛰️",
      color: "#7c3aed",
      lightColor: "#ede9fe",
      keyConcepts: [
        {
          title: "🌋 Plate Tectonics",
          items: [
            "CONVERGENT (plates COLLIDE): Creates mountains and deep ocean trenches; subduction zones produce the LARGEST earthquakes and can trigger tsunamis",
            "DIVERGENT (plates MOVE APART): Creates new crust as magma rises; forms mid-ocean ridges and rift valleys — e.g., Mid-Atlantic Ridge",
            "TRANSFORM (plates SLIDE PAST each other): Creates earthquakes; no new crust formed — e.g., San Andreas Fault in California",
            "Mid-Atlantic Ridge: DIVERGENT boundary; North American & Eurasian plates separating; new crust created continuously",
            "PANGEA: Supercontinent ~300-200 million years ago when all land was joined",
            "ALFRED WEGENER (1880-1930): German meteorologist; proposed continental drift in 1912; used matching fossils, rocks, and coastlines as evidence; initially rejected but later proven correct",
            "Canadian plates: North American Plate (most of Canada), Pacific Plate & Juan de Fuca Plate (western coast — causes BC earthquakes and mountains)"
          ]
        },
        {
          title: "🪨 Types of Rocks",
          items: [
            "IGNEOUS: Formed from cooling magma. Intrusive (cools slowly underground) = large crystals, e.g. granite. Extrusive (cools quickly on surface) = small crystals or glass, e.g. basalt, obsidian",
            "SEDIMENTARY: Compressed layers of sediment (sand, silt, clay, shells). Contain FOSSILS. Softer and layered. Examples: sandstone, shale, limestone",
            "METAMORPHIC: Existing rocks transformed by INTENSE HEAT AND PRESSURE deep underground. Show banding/foliation. Examples: marble (from limestone), slate, schist",
            "ROCK CYCLE: All three types can transform into each other through geological processes"
          ]
        },
        {
          title: "🗺️ Canada's Landform Regions",
          items: [
            "Canadian Shield: LARGEST region (~50% of Canada); ancient exposed bedrock; rocky, hilly; lakes, boreal forest; RICH MINERAL DEPOSITS",
            "Appalachian Region: Older, eroded mountains in Atlantic Canada; rounded peaks; minerals and coal",
            "Great Plains / Interior Lowlands: Flat prairie; fertile soils; grasslands and agriculture; oil and gas reserves",
            "Rocky Mountains: YOUNG, dramatic peaks in BC and Alberta; alpine vegetation; created by plate tectonics",
            "Interior Plateaus (BC): Raised plateaus between Rockies and Coast; semi-arid in parts",
            "Coastal Ranges (BC): Along Pacific; heavily forested; TEMPERATE RAINFOREST",
            "Hudson Bay Lowlands: Flat, marshy; permafrost in parts; sparse vegetation"
          ]
        },
        {
          title: "🌍 Layers of the Earth",
          items: [
            "CRUST (outermost): Thin solid rock (5-70km); where we live; continental and oceanic crust",
            "MANTLE: Thick layer (~2,900km); hot, slowly flowing solid rock; CONVECTION CURRENTS move tectonic plates",
            "OUTER CORE: LIQUID iron and nickel; responsible for Earth's MAGNETIC FIELD (4,000–5,200°C)",
            "INNER CORE: SOLID iron and nickel; solid despite extreme heat because of immense pressure; ~5,200°C; radius ~1,220km",
            "Temperature and density BOTH INCREASE toward the center"
          ]
        },
        {
          title: "🌡️ LOWERN Climate Factors",
          items: [
            "L — LATITUDE: Distance from equator. Equator = direct sun = HOT. Poles = angled sun = COLD",
            "O — OCEAN CURRENTS: Warm currents (Gulf Stream) transport heat toward poles; cold currents cool coastlines. Affect temperature AND precipitation",
            "W — WIND PATTERNS: Trade winds, westerlies, polar easterlies, jet streams distribute heat and moisture globally",
            "E — ELEVATION (Altitude): Higher = cooler (~1°C per 100m). Mountains force air to rise and cool (OROGRAPHIC EFFECT), creating RAIN SHADOWS",
            "R — RELIEF (Topography): Mountain ranges block or channel wind and moisture; valleys concentrate cold air",
            "N — NEARNESS TO WATER: Coastal areas = MARITIME (mild winters, cool summers, small range). Interior = CONTINENTAL (extreme cold winters, hot summers, LARGE temperature range)"
          ]
        },
        {
          title: "🌲 Vegetation Zones (South → North in Canada)",
          items: [
            "1. DECIDUOUS/MIXED FOREST (S. Ontario): Maple, oak, birch — shed leaves in fall; temperate climate with 4 seasons",
            "2. BOREAL FOREST / TAIGA: Spruce, pine, fir (conifers) — keep needles year-round; cold winters, short summers",
            "3. TUNDRA (Far North): Arctic shrubs, lichens, mosses, grasses — NO TREES; extreme cold; PERMAFROST prevents deep roots",
            "Pacific Coast SPECIAL CASE: TEMPERATE RAINFOREST (coastal BC) — mild year-round, 3,500mm+ annual rainfall, old-growth cedar/spruce/hemlock",
            "TREE LINE: Boundary where trees can no longer grow due to climate conditions",
            "Deciduous trees: Broad flat leaves, lose them in fall. Coniferous: Needle-like leaves, kept year-round (evergreen)"
          ]
        },
        {
          title: "📊 Climate Graphs & Ice Age",
          items: [
            "BLUE BARS = Monthly PRECIPITATION in millimeters (mm) — taller bar = more rain/snow",
            "RED LINE = Average monthly TEMPERATURE in degrees Celsius — higher = warmer month",
            "LAST ICE AGE ended ~10,000-12,000 years ago (Pleistocene glaciation)",
            "Ice age effects on Canada: Created Great Lakes (meltwater), Canadian Shield (polished bedrock), fertile soils (glacial deposits), current drainage patterns",
            "Massive ice sheets reached 2+ km thick and covered most of Canada"
          ]
        }
      ],
      questions: [
        {
          text: "Which type of tectonic plate boundary produces the MOST powerful earthquakes?",
          image: `<svg viewBox="0 0 600 172" xmlns="http://www.w3.org/2000/svg"><rect width="600" height="172" fill="#f0f4ff" rx="10"/><text x="300" y="14" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1e293b">Three Types of Tectonic Plate Boundaries</text><rect x="6" y="20" width="186" height="148" fill="#fff" rx="8" stroke="#818cf8" stroke-width="1.5"/><text x="99" y="38" text-anchor="middle" font-family="system-ui" font-size="11.5" font-weight="700" fill="#3730a3">CONVERGENT</text><text x="99" y="51" text-anchor="middle" font-family="system-ui" font-size="9" fill="#6366f1">plates collide</text><rect x="16" y="62" width="65" height="26" fill="#d4a96a" rx="3"/><text x="48" y="79" text-anchor="middle" font-family="system-ui" font-size="8" fill="#4a2f0a">Plate A</text><rect x="113" y="62" width="68" height="26" fill="#c09850" rx="3"/><text x="147" y="79" text-anchor="middle" font-family="system-ui" font-size="8" fill="#4a2f0a">Plate B</text><polygon points="75,62 99,38 123,62" fill="#7c6030"/><text x="70" y="79" text-anchor="end" font-family="sans-serif" font-size="15" fill="#dc2626">→</text><text x="113" y="79" font-family="sans-serif" font-size="15" fill="#dc2626">←</text><text x="99" y="105" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#dc2626" font-weight="700">⚠ STRONGEST earthquakes!</text><text x="99" y="118" text-anchor="middle" font-family="system-ui" font-size="8" fill="#555">Creates mountains and trenches</text><text x="99" y="130" text-anchor="middle" font-family="system-ui" font-size="8" fill="#555">Subduction zones</text><text x="99" y="143" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#666" font-style="italic">e.g. Pacific Ring of Fire,</text><text x="99" y="154" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#666" font-style="italic">Juan de Fuca + N.American plates</text><rect x="207" y="20" width="186" height="148" fill="#fff" rx="8" stroke="#4ade80" stroke-width="1.5"/><text x="300" y="38" text-anchor="middle" font-family="system-ui" font-size="11.5" font-weight="700" fill="#14532d">DIVERGENT</text><text x="300" y="51" text-anchor="middle" font-family="system-ui" font-size="9" fill="#16a34a">plates move apart</text><rect x="217" y="62" width="63" height="26" fill="#d4a96a" rx="3"/><text x="248" y="79" text-anchor="middle" font-family="system-ui" font-size="8" fill="#4a2f0a">Plate A</text><rect x="320" y="62" width="63" height="26" fill="#c09850" rx="3"/><text x="351" y="79" text-anchor="middle" font-family="system-ui" font-size="8" fill="#4a2f0a">Plate B</text><rect x="283" y="54" width="18" height="40" fill="#ef4444" rx="3" opacity="0.8"/><text x="292" y="76" text-anchor="middle" font-family="system-ui" font-size="10">🌋</text><text x="213" y="79" text-anchor="end" font-family="sans-serif" font-size="15" fill="#16a34a">←</text><text x="321" y="79" font-family="sans-serif" font-size="15" fill="#16a34a">→</text><text x="300" y="105" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#16a34a" font-weight="700">Creates NEW oceanic crust</text><text x="300" y="118" text-anchor="middle" font-family="system-ui" font-size="8" fill="#555">Mid-ocean ridges and rift valleys</text><text x="300" y="130" text-anchor="middle" font-family="system-ui" font-size="8" fill="#555">Seafloor spreading</text><text x="300" y="143" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#666" font-style="italic">e.g. Mid-Atlantic Ridge</text><text x="300" y="154" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#666" font-style="italic">N.American + Eurasian plates</text><rect x="408" y="20" width="186" height="148" fill="#fff" rx="8" stroke="#fbbf24" stroke-width="1.5"/><text x="501" y="38" text-anchor="middle" font-family="system-ui" font-size="11.5" font-weight="700" fill="#713f12">TRANSFORM</text><text x="501" y="51" text-anchor="middle" font-family="system-ui" font-size="9" fill="#ca8a04">plates slide past each other</text><rect x="418" y="55" width="168" height="22" fill="#d4a96a" rx="3"/><text x="501" y="70" text-anchor="middle" font-family="system-ui" font-size="8" fill="#4a2f0a">Plate A →</text><line x1="418" y1="80" x2="586" y2="80" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/><rect x="418" y="83" width="168" height="22" fill="#b08040" rx="3"/><text x="501" y="98" text-anchor="middle" font-family="system-ui" font-size="8" fill="#fef3c7">← Plate B</text><text x="501" y="118" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#ca8a04" font-weight="700">No crust created or destroyed</text><text x="501" y="130" text-anchor="middle" font-family="system-ui" font-size="8" fill="#555">Causes major earthquakes</text><text x="501" y="142" text-anchor="middle" font-family="system-ui" font-size="8" fill="#555">Horizontal shearing motion</text><text x="501" y="154" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#666" font-style="italic">e.g. San Andreas Fault, CA</text></svg>`,
          options: [
            "Divergent boundaries where plates move apart and new crust forms",
            "Transform boundaries where plates slide horizontally past each other",
            "Convergent/subduction zone boundaries where one plate sinks under another",
            "All plate boundaries produce earthquakes of equal strength"
          ],
          correct: 2,
          explanation: "CONVERGENT/SUBDUCTION zones produce the LARGEST earthquakes. Plates build up enormous pressure before suddenly releasing, potentially shifting 10+ meters and releasing catastrophic energy that triggers tsunamis. The 2004 Indian Ocean earthquake (9.1 magnitude) and 1964 Alaska earthquake (9.2) were both subduction zone events."
        },
        {
          text: "Who proposed the theory of continental drift and first provided evidence that Pangea once existed?",
          options: [
            "Charles Darwin",
            "Albert Einstein",
            "Isaac Newton",
            "Alfred Wegener"
          ],
          correct: 3,
          explanation: "ALFRED WEGENER (1880-1930), a German meteorologist, proposed continental drift in 1912. He noticed continents fit together like puzzle pieces, and found matching fossils and rock formations on continents now separated by oceans. Though initially rejected, his theory was eventually proven correct with the discovery of plate tectonics."
        },
        {
          text: "What type of plate boundary is the Mid-Atlantic Ridge, and what process occurs there?",
          options: [
            "Convergent boundary — where the Atlantic oceanic plate sinks under continental plates",
            "Transform boundary — where North American and Eurasian plates slide horizontally past each other",
            "Subduction zone — where old oceanic crust is destroyed and melted",
            "Divergent boundary — where plates move apart and new oceanic crust is created from rising magma"
          ],
          correct: 3,
          explanation: "The Mid-Atlantic Ridge is a DIVERGENT BOUNDARY where the North American and Eurasian plates (north) and South American and African plates (south) are moving APART. As they separate, hot magma rises from the mantle to fill the gap, creating NEW OCEANIC CRUST. This process of seafloor spreading is continuous and caused the Atlantic Ocean to widen over millions of years."
        },
        {
          text: "Which type of rock contains FOSSILS and is formed from compressed layers of sediment?",
          options: [
            "Igneous rock — formed from cooling magma underground",
            "Metamorphic rock — formed from intense heat and pressure",
            "Sedimentary rock — formed from compressed layers of sediment",
            "Basalt — formed when lava cools quickly on the Earth's surface"
          ],
          correct: 2,
          explanation: "SEDIMENTARY rocks form from compressed and cemented sediment (sand, silt, clay, shells). They have VISIBLE LAYERS and often contain FOSSILS because organic material gets trapped in the sediment layers as they accumulate over time. Examples include sandstone, shale, and limestone."
        },
        {
          text: "In the LOWERN acronym for climate factors, what does 'E' represent and how does it affect climate?",
          options: [
            "Equator — the sun's angle is more direct at the equator",
            "Evaporation — water evaporating from oceans moderates nearby temperatures",
            "Elevation (Altitude) — higher elevations are cooler and can create rain shadows",
            "Easterlies — polar easterly winds bring cold arctic air southward"
          ],
          correct: 2,
          explanation: "E stands for ELEVATION (ALTITUDE). Temperature drops approximately 1°C per 100m of altitude, which is why mountain peaks are snow-capped even near the equator. Mountains also force air to rise and cool (orographic effect), causing rain on the windward side and creating DRY RAIN SHADOWS on the leeward side."
        },
        {
          text: "Approximately when did the last ice age (Pleistocene) end, and what did retreating glaciers create in Canada?",
          options: [
            "100,000 years ago — created the Rocky Mountains through glacial uplift",
            "50,000 years ago — created the Appalachian Mountains through glacial compression",
            "10,000-12,000 years ago — created the Great Lakes, shaped the Canadian Shield, and deposited fertile glacial soils",
            "1,000 years ago — had minimal impact because it was a 'mini ice age'"
          ],
          correct: 2,
          explanation: "The last ice age ended ~10,000-12,000 years ago. Retreating glaciers shaped Canada profoundly: meltwater created the GREAT LAKES, massive ice sheets polished the CANADIAN SHIELD bedrock, glacial deposits formed FERTILE SOILS in prairie regions, and ice carved out the valleys and lake systems we see today."
        },
        {
          text: "Where is Canada's ONLY temperate rainforest located?",
          options: [
            "Northern Ontario, along the shores of Hudson Bay",
            "Atlantic coast of Nova Scotia and New Brunswick",
            "Pacific coast of British Columbia, including Vancouver Island",
            "Southern Quebec along the St. Lawrence River valley"
          ],
          correct: 2,
          explanation: "Canada's ONLY temperate rainforest is on the PACIFIC COAST OF BRITISH COLUMBIA, especially Vancouver Island and the coastal mainland. It receives over 3,500mm of rain per year, has mild winters that rarely freeze, and features old-growth cedar, spruce, and hemlock forests with thick moss and a dense understory. It is one of the only temperate rainforests in North America."
        },
        {
          text: "On a standard climate graph, what do the BLUE BARS and RED LINE represent respectively?",
          context: "Study the sample climate graph below carefully — look at both the left y-axis and the right y-axis. What does each data type measure?",
          image: `<svg viewBox="0 0 430 215" xmlns="http://www.w3.org/2000/svg"><rect width="430" height="215" fill="#fff" rx="8" stroke="#e5e7eb" stroke-width="1"/><text x="215" y="14" text-anchor="middle" font-family="system-ui" font-size="10.5" font-weight="700" fill="#1f2937">Sample Climate Graph — Temperate Continental City</text><text x="8" y="100" text-anchor="middle" font-family="system-ui" font-size="8" fill="#1d4ed8" transform="rotate(-90,8,100)">Precipitation (mm)</text><text x="422" y="100" text-anchor="middle" font-family="system-ui" font-size="8" fill="#dc2626" transform="rotate(90,422,100)">Temperature (°C)</text><text x="38" y="23" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#1d4ed8">100</text><text x="38" y="59" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#1d4ed8">75</text><text x="38" y="95" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#1d4ed8">50</text><text x="38" y="131" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#1d4ed8">25</text><text x="38" y="167" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#1d4ed8">0</text><text x="395" y="23" font-family="system-ui" font-size="7.5" fill="#dc2626">30°C</text><text x="395" y="59" font-family="system-ui" font-size="7.5" fill="#dc2626">20°C</text><text x="395" y="95" font-family="system-ui" font-size="7.5" fill="#dc2626">10°C</text><text x="395" y="131" font-family="system-ui" font-size="7.5" fill="#dc2626">0°C</text><text x="395" y="167" font-family="system-ui" font-size="7.5" fill="#dc2626">-10°C</text><line x1="42" y1="20" x2="392" y2="20" stroke="#f3f4f6" stroke-width="1"/><line x1="42" y1="56" x2="392" y2="56" stroke="#f3f4f6" stroke-width="1"/><line x1="42" y1="92" x2="392" y2="92" stroke="#f3f4f6" stroke-width="1"/><line x1="42" y1="128" x2="392" y2="128" stroke="#e5e7eb" stroke-width="1"/><line x1="42" y1="164" x2="392" y2="164" stroke="#d1d5db" stroke-width="1.5"/><rect x="42" y="20" width="350" height="145" fill="none" stroke="#9ca3af" stroke-width="1"/><rect x="49" y="107" width="22" height="57" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="78" y="115" width="22" height="49" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="107" y="100" width="22" height="64" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="136" y="93" width="22" height="71" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="165" y="71" width="22" height="93" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="194" y="57" width="22" height="107" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="223" y="49" width="22" height="115" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="252" y="61" width="22" height="103" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="281" y="78" width="22" height="86" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="310" y="90" width="22" height="74" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="339" y="95" width="22" height="69" fill="#3b82f6" opacity="0.82" rx="1"/><rect x="368" y="103" width="22" height="61" fill="#3b82f6" opacity="0.82" rx="1"/><polyline points="60,157 89,150 118,124 147,96 176,70 205,52 234,42 263,46 292,67 321,92 350,121 379,146" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="157" r="3" fill="#dc2626"/><circle cx="89" cy="150" r="3" fill="#dc2626"/><circle cx="118" cy="124" r="3" fill="#dc2626"/><circle cx="147" cy="96" r="3" fill="#dc2626"/><circle cx="176" cy="70" r="3" fill="#dc2626"/><circle cx="205" cy="52" r="3" fill="#dc2626"/><circle cx="234" cy="42" r="3" fill="#dc2626"/><circle cx="263" cy="46" r="3" fill="#dc2626"/><circle cx="292" cy="67" r="3" fill="#dc2626"/><circle cx="321" cy="92" r="3" fill="#dc2626"/><circle cx="350" cy="121" r="3" fill="#dc2626"/><circle cx="379" cy="146" r="3" fill="#dc2626"/><text x="60" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">J</text><text x="89" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">F</text><text x="118" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">M</text><text x="147" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">A</text><text x="176" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">M</text><text x="205" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">J</text><text x="234" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">J</text><text x="263" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">A</text><text x="292" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">S</text><text x="321" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">O</text><text x="350" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">N</text><text x="379" y="178" text-anchor="middle" font-family="system-ui" font-size="7.5" fill="#555">D</text><rect x="80" y="186" width="12" height="10" fill="#3b82f6" rx="1" opacity="0.82"/><text x="96" y="196" font-family="system-ui" font-size="9" fill="#1d4ed8" font-weight="600">Blue bars = ???</text><line x1="200" y1="192" x2="220" y2="192" stroke="#dc2626" stroke-width="2.5"/><circle cx="210" cy="192" r="3" fill="#dc2626"/><text x="225" y="196" font-family="system-ui" font-size="9" fill="#dc2626" font-weight="600">Red line = ???</text><text x="215" y="210" text-anchor="middle" font-family="system-ui" font-size="8" fill="#6b7280" font-style="italic">Which axis tells you what each element measures?</text></svg>`,
          options: [
            "Blue bars = average wind speed; Red line = average temperature",
            "Blue bars = monthly precipitation in mm; Red line = average monthly temperature in °C",
            "Blue bars = average humidity percentage; Red line = total annual rainfall",
            "Blue bars = average temperature in °C; Red line = monthly precipitation in mm"
          ],
          correct: 1,
          explanation: "On a climate graph: BLUE BARS = monthly PRECIPITATION (rainfall and snowfall) measured in millimeters — taller bars mean wetter months. RED LINE = average monthly TEMPERATURE in degrees Celsius — higher points on the line mean warmer months. Together they show you the climate pattern throughout the year."
        },
        {
          text: "Which Canadian landform region covers approximately 50% of the country and is characterized by ancient exposed bedrock?",
          context: "Canada's landform regions: Canadian Shield (ancient rock, lakes, minerals), Great Plains (flat prairie, oil/gas), Rocky Mountains (young peaks in BC/AB), Appalachians (old eroded Atlantic mountains), Coastal Ranges (Pacific, temperate rainforest), Hudson Bay Lowlands (flat, marshy), Interior Plateaus (BC).",
          options: [
            "Great Plains / Interior Lowlands — flat prairie with fertile agricultural soils",
            "Appalachian Region — older eroded mountains in Atlantic Canada",
            "Rocky Mountains — young dramatic peaks in BC and Alberta",
            "Canadian Shield — ancient exposed bedrock covering about half of Canada"
          ],
          correct: 3,
          explanation: "The CANADIAN SHIELD is Canada's largest landform region, covering ~50% of the country. It consists of ancient, heavily eroded bedrock exposed at the surface, creating rocky and hilly terrain with thousands of lakes and boreal forest. It is rich in MINERAL DEPOSITS (gold, nickel, copper) and spans multiple provinces."
        },
        {
          text: "Compare the climate of Vancouver, BC to Winnipeg, Manitoba — what explains the difference?",
          options: [
            "Vancouver is colder due to the elevation of the nearby Coast Mountains",
            "Vancouver has a mild maritime climate (ocean moderates temperature); Winnipeg has an extreme continental climate (far from any ocean)",
            "Both cities have similar climates because they are both in Canada at similar latitudes",
            "Winnipeg has a maritime climate because it borders Lake Winnipeg; Vancouver has a continental climate"
          ],
          correct: 1,
          explanation: "Vancouver has a MARITIME CLIMATE — proximity to the Pacific Ocean moderates temperature, producing mild winters, cool summers, and relatively small temperature variation. Winnipeg has a CONTINENTAL CLIMATE — located deep in the interior, far from any ocean, producing EXTREME winters (below -30°C) and hot summers (above 30°C), with temperature swings exceeding 50°C between seasons. The LOWERN factor 'N — Nearness to Water' explains this difference."
        }
      ]
    },
    {
      id: 4,
      title: "Resources",
      description: "Industry sectors, fishing, forestry, fracking, and resource sustainability",
      icon: "🌲",
      color: "#b45309",
      lightColor: "#fef3c7",
      keyConcepts: [
        {
          title: "🏭 Industry Sectors (Primary → Quaternary)",
          items: [
            "PRIMARY: Extract raw materials DIRECTLY from nature — fishing, logging, mining, farming, oil/gas drilling",
            "SECONDARY: MANUFACTURE or PROCESS raw materials into finished products — factories, construction, food processing, vehicle assembly",
            "TERTIARY: SERVICE sector — healthcare, education, retail, banking, entertainment, hospitality, transportation",
            "QUATERNARY: KNOWLEDGE-based work — research, IT, consulting, finance, design, management",
            "Canada's LARGEST employer: TERTIARY sector (70%+ of workforce) — reflects developed nation status",
            "Example jobs: PRIMARY = miner/farmer; SECONDARY = factory worker/carpenter; TERTIARY = teacher/nurse; QUATERNARY = software engineer/scientist"
          ]
        },
        {
          title: "♻️ Renewable vs Non-Renewable Resources",
          items: [
            "RENEWABLE: Can be replenished naturally within a reasonable HUMAN TIMEFRAME if managed properly",
            "Renewable examples: Forests (if replanted), solar energy, wind energy, fish populations (if not overfished), water",
            "NON-RENEWABLE: Take MILLIONS OF YEARS to form — cannot be regenerated on a human timescale",
            "Non-renewable examples: Oil, coal, natural gas, metals (iron, copper, gold), diamonds",
            "KEY DIFFERENCE: TIME to regenerate — renewable = years/decades; non-renewable = millions of years",
            "Even renewable resources become UNSUSTAINABLE if overused (overfishing, deforestation)"
          ]
        },
        {
          title: "💧 Fracking (Hydraulic Fracturing)",
          items: [
            "Process: Inject HIGH-PRESSURE FLUID (water + sand + chemicals) into shale rock to fracture it and release trapped oil/gas",
            "Why it's used: Increased energy demand; access to previously inaccessible reserves; reduces foreign energy dependence",
            "HARM 1 — Water Pollution: Chemicals contaminate groundwater; methane escapes into drinking water wells",
            "HARM 2 — Water Consumption: Requires millions of gallons per well; depletes local water supplies",
            "HARM 3 — Earthquakes: Wastewater injection triggers seismic activity (caused earthquakes in Alberta and Oklahoma)",
            "HARM 4 — Greenhouse Gases: Methane escapes during extraction; methane is 25-28x more potent than CO₂",
            "HARM 5 — Habitat Damage: Well pads, roads, and pipelines fragment ecosystems"
          ]
        },
        {
          title: "🐟 Fishing: Sustainable vs. Harmful",
          items: [
            "SUSTAINABLE: Hook and line (low bycatch), pole and line, selective fishing, locally managed fisheries, seasonal restrictions",
            "HARMFUL — Bottom Trawling: Drags massive nets along the SEAFLOOR, destroying habitat, coral reefs, and causing enormous bycatch",
            "HARMFUL — Dynamite/Blast Fishing: Kills all fish indiscriminately; destroys coral reefs",
            "HARMFUL — Poison/Cyanide Fishing: Stuns fish with poison; destroys entire ecosystem",
            "HARMFUL — Ghost Fishing: Abandoned nets continue catching and killing fish",
            "HARMFUL — Overfishing: Depletes populations faster than they can reproduce",
            "AQUACULTURE: Farming aquatic organisms in controlled environments. Pros: reduces wild pressure, high yield. Cons: disease spread, water pollution, escaped fish interbreed with wild populations"
          ]
        },
        {
          title: "🌊 Trophic Cascade",
          items: [
            "Definition: Series of ecological changes triggered by REMOVING or ADDING a top predator — ripple effect through ALL food chain levels",
            "YELLOWSTONE EXAMPLE: Wolves removed → Elk exploded → Elk overgrazed vegetation → Beavers lost habitat → Beavers declined → River channels changed (no dams) → Fish declined → Birds declined → Ecosystem collapsed",
            "Wolves reintroduced → All reversed → Ecosystem recovered (even RIVERS CHANGED COURSE through restored vegetation)",
            "Key lesson: Ecosystems are HIGHLY INTERCONNECTED; removing one species can have cascading far-reaching consequences"
          ]
        },
        {
          title: "🌳 Types of Deforestation",
          items: [
            "CLEAR-CUTTING: Remove ALL trees at once. PROS: Economically efficient, replanting possible. CONS: Severe habitat destruction, soil erosion, water runoff, destroys biodiversity",
            "SELECTIVE LOGGING: Remove only certain trees, leave others. PROS: Maintains some habitat, forest can regenerate. CONS: More expensive, can damage remaining trees",
            "SHELTERWOOD SYSTEM: Remove trees gradually in phases over years. PROS: Allows natural regeneration, minimal erosion, sustainable if managed. CONS: Slower, less economically efficient short-term",
            "Forests are ESSENTIAL to Canada: carbon storage, oxygen production, water cycle regulation, soil protection, biodiversity habitat, Indigenous cultural significance, economic value (timber, tourism)"
          ]
        }
      ],
      questions: [
        {
          text: "A commercial fisherman catching wild salmon from the Pacific Ocean works in which industry sector?",
          options: [
            "Secondary — they are processing a natural product",
            "Tertiary — fishing provides a service to consumers",
            "Primary — they are extracting a raw material directly from nature",
            "Quaternary — fishing requires specialized knowledge"
          ],
          correct: 2,
          explanation: "The PRIMARY sector involves extracting raw materials DIRECTLY FROM NATURE. Wild fishing (catching fish from the ocean), along with farming, logging, and mining, are all primary sector activities. The fisherman takes a natural resource directly — that's the defining feature of primary industry."
        },
        {
          text: "What is FRACKING (hydraulic fracturing) and what is one major environmental harm it causes?",
          options: [
            "A sustainable fishing technique; its main harm is reducing fish populations near drilling sites",
            "A forest management method; its main harm is removing old-growth trees that store carbon",
            "Injecting high-pressure fluid into shale to release oil/gas; it can contaminate groundwater and trigger earthquakes",
            "A soil testing technique; its main harm is disturbing agricultural land"
          ],
          correct: 2,
          explanation: "FRACKING involves injecting high-pressure fluid (water, sand, and chemicals) into shale rock to fracture it and release trapped oil and gas. Environmental harms include: GROUNDWATER CONTAMINATION (chemicals seep into drinking water), EARTHQUAKES (wastewater injection triggers seismic activity), METHANE LEAKS (25-28x more potent than CO₂), and MASSIVE WATER CONSUMPTION."
        },
        {
          text: "What is a TROPHIC CASCADE and what does it demonstrate about ecosystems?",
          context: "The diagram below shows the famous Yellowstone National Park example. Wolves were hunted to extinction in the 1920s — trace what happened next through the food chain.",
          image: `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg"><rect width="420" height="260" fill="#f8faff" rx="8"/><text x="210" y="14" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1f2937">Trophic Cascade: Yellowstone (wolves removed)</text><rect x="20" y="20" width="185" height="32" fill="#fee2e2" rx="6" stroke="#fca5a5" stroke-width="1.5"/><text x="112" y="40" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#991b1b">1. 🐺 Wolves removed (hunted out)</text><line x1="112" y1="52" x2="112" y2="58" stroke="#6b7280" stroke-width="1.5"/><polygon points="107,58 112,65 117,58" fill="#6b7280"/><rect x="20" y="65" width="185" height="32" fill="#ffedd5" rx="6" stroke="#fdba74" stroke-width="1.5"/><text x="112" y="85" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#9a3412">2. 🦌 Elk population explodes</text><line x1="112" y1="97" x2="112" y2="103" stroke="#6b7280" stroke-width="1.5"/><polygon points="107,103 112,110 117,103" fill="#6b7280"/><rect x="20" y="110" width="185" height="32" fill="#fef9c3" rx="6" stroke="#fde047" stroke-width="1.5"/><text x="112" y="130" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#713f12">3. 🌿 Elk overgraze — plants vanish</text><line x1="112" y1="142" x2="112" y2="148" stroke="#6b7280" stroke-width="1.5"/><polygon points="107,148 112,155 117,148" fill="#6b7280"/><rect x="20" y="155" width="185" height="32" fill="#fef3c7" rx="6" stroke="#fcd34d" stroke-width="1.5"/><text x="112" y="175" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#92400e">4. 🦫 Beavers lose habitat, decline</text><line x1="215" y1="171" x2="235" y2="171" stroke="#6b7280" stroke-width="1.5"/><polygon points="235,166 242,171 235,176" fill="#6b7280"/><rect x="242" y="20" width="160" height="32" fill="#dbeafe" rx="6" stroke="#93c5fd" stroke-width="1.5"/><text x="322" y="40" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#1e3a8a">5. 🌊 River channels degrade</text><line x1="322" y1="52" x2="322" y2="58" stroke="#6b7280" stroke-width="1.5"/><polygon points="317,58 322,65 327,58" fill="#6b7280"/><rect x="242" y="65" width="160" height="32" fill="#ede9fe" rx="6" stroke="#a78bfa" stroke-width="1.5"/><text x="322" y="85" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#4c1d95">6. 🐟 Fish and birds decline</text><line x1="322" y1="97" x2="322" y2="103" stroke="#6b7280" stroke-width="1.5"/><polygon points="317,103 322,110 327,103" fill="#6b7280"/><rect x="230" y="110" width="180" height="36" fill="#1f2937" rx="6"/><text x="320" y="130" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#fff">💀 ENTIRE ECOSYSTEM COLLAPSES</text><rect x="5" y="208" width="410" height="48" fill="#dcfce7" rx="8" stroke="#86efac" stroke-width="1.5"/><text x="210" y="224" text-anchor="middle" font-family="system-ui" font-size="9.5" font-weight="700" fill="#14532d">💡 REVERSAL: When wolves were reintroduced (1995)...</text><text x="210" y="238" text-anchor="middle" font-family="system-ui" font-size="9" fill="#166534">Elk controlled → plants recovered → beavers returned → rivers restored → ecosystem rebuilt!</text><text x="210" y="251" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#15803d">This shows: ecosystems are deeply interconnected — one species affects everything.</text></svg>`,
          options: [
            "A waterfall-like movement of nutrients from land into river systems during rainfall",
            "A series of ecological changes triggered by the removal or addition of a top predator, rippling through the whole food chain",
            "The seasonal movement of nutrients from the soil surface down through rock layers",
            "The process by which energy is lost at each level of a food chain"
          ],
          correct: 1,
          explanation: "A TROPHIC CASCADE is a ripple effect through ALL food chain levels caused by removing or adding a top predator. In Yellowstone: removing wolves → elk population exploded → elk overgrazed → vegetation collapsed → beavers declined → rivers changed → fish declined → ecosystem collapsed. When wolves were REINTRODUCED, the entire system recovered — even rivers changed course as vegetation returned. This demonstrates that ecosystems are DEEPLY INTERCONNECTED."
        },
        {
          text: "Which industry sector employs the MOST people in Canada, and approximately what percentage of the workforce does it represent?",
          options: [
            "Primary sector — resource extraction employs about 40% of Canadians",
            "Secondary sector — manufacturing employs about 50% of Canadians",
            "Quaternary sector — knowledge work employs about 60% of Canadians",
            "Tertiary sector — services employ over 70% of Canadians"
          ],
          correct: 3,
          explanation: "The TERTIARY (service) sector employs over 70% of Canada's workforce, including healthcare, education, retail, government, banking, hospitality, and transportation. This reflects Canada's status as a highly developed nation where most jobs are service-based rather than resource-extraction or manufacturing-based."
        },
        {
          text: "Which fishing method is considered MOST destructive to marine ecosystems and why?",
          options: [
            "Hook and line fishing — catches too many large trophy fish selectively",
            "Pole and line fishing — removes fish faster than any other technique",
            "Bottom trawling — drags massive nets along the seafloor, destroying habitat and causing enormous bycatch",
            "Aquaculture — farmed fish escape and compete with wild fish populations"
          ],
          correct: 2,
          explanation: "BOTTOM TRAWLING drags massive weighted nets along the seafloor, physically destroying coral reefs, seafloor habitats, and benthic (bottom-dwelling) ecosystems. It also causes enormous BYCATCH — killing unintended species including endangered marine life. It is considered one of the most environmentally destructive fishing practices because it devastates entire ecosystems, not just target fish populations."
        },
        {
          text: "What is the KEY difference between renewable and non-renewable resources?",
          options: [
            "Renewable resources are always found at the surface; non-renewable resources are always underground",
            "Non-renewable resources are always more economically valuable than renewable resources",
            "Renewable resources replenish within a human timeframe if managed sustainably; non-renewable resources take millions of years to form",
            "Renewable resources are only found in oceans; non-renewable resources are only found on land"
          ],
          correct: 2,
          explanation: "The KEY difference is TIME TO REGENERATE. Renewable resources (forests if managed, fish stocks if not overfished, solar energy, wind energy) regenerate within years or decades on a human timescale. Non-renewable resources (oil, coal, natural gas, metals) took MILLIONS OF YEARS to form through geological processes — once used, they are effectively gone forever."
        },
        {
          text: "Which type of logging is considered most ENVIRONMENTALLY DAMAGING because it removes all trees at once?",
          options: [
            "Selective logging — only certain trees are removed",
            "Shelterwood system — trees are removed in stages over years",
            "Clear-cutting — ALL trees are removed from an area at once",
            "Sustainable forestry — trees are managed for long-term yield"
          ],
          correct: 2,
          explanation: "CLEAR-CUTTING removes ALL trees from an area simultaneously. While economically efficient and allowing for replanting, it causes: SEVERE HABITAT DESTRUCTION (animals lose shelter and food), SOIL EROSION (no roots to hold soil), WATER RUNOFF (no tree canopy to absorb rain), complete BIODIVERSITY LOSS, and contributes to CLIMATE CHANGE by releasing stored carbon. Replanting occurs, but it takes decades to restore ecosystem function."
        },
        {
          text: "What is AQUACULTURE?",
          options: [
            "The scientific study of underwater archaeological sites and ancient civilizations",
            "A method for purifying contaminated water through natural filtration processes",
            "The farming and breeding of aquatic organisms (fish, shellfish, seaweed) in controlled environments",
            "The process of mapping and monitoring ocean current systems"
          ],
          correct: 2,
          explanation: "AQUACULTURE is the farming and breeding of aquatic organisms (fish, shellfish, seaweed) in controlled environments like ponds, tanks, or enclosed ocean nets. ADVANTAGES: reduces pressure on wild fish stocks, produces high yields, creates employment. DISADVANTAGES: disease can spread to wild populations, water pollution from feed and waste, escaped fish can interbreed with wild populations."
        },
        {
          text: "Why are Canadian forests considered ESSENTIAL to environmental health — beyond just their timber value?",
          options: [
            "Forests are primarily valuable for their timber and economic contribution to provincial GDP",
            "Forests mainly provide habitat for megafauna like bears, moose, and wolves",
            "Forests regulate water cycles, store carbon, prevent erosion, support biodiversity, purify air and water, and are sacred to Indigenous cultures",
            "Forests are only environmentally important in high-rainfall regions like coastal BC"
          ],
          correct: 2,
          explanation: "Canadian forests are essential for MULTIPLE critical reasons: CARBON STORAGE (absorb CO₂, combat climate change), WATER CYCLE REGULATION (absorb rain, release it slowly, prevent flooding), SOIL PROTECTION (roots prevent erosion), BIODIVERSITY HABITAT (support countless species), AIR PURIFICATION (remove pollutants), WATER FILTRATION (clean water through soil), ECONOMIC VALUE (timber, tourism, medicine), and INDIGENOUS CULTURAL SIGNIFICANCE (sacred and spiritually important)."
        },
        {
          text: "A software engineer developing AI systems to predict climate patterns works in which industry sector?",
          options: [
            "Primary sector — they work with raw environmental data from nature",
            "Secondary sector — they are building/manufacturing software products",
            "Tertiary sector — they provide a technical service to clients",
            "Quaternary sector — they do knowledge-based research and technology innovation"
          ],
          correct: 3,
          explanation: "The QUATERNARY sector is knowledge-based and includes research, development, IT, consulting, finance, and design. Developing AI and technology is innovation and research work, placing it firmly in the quaternary sector. Compare to a SECONDARY worker who assembles computer hardware (manufacturing), or a TERTIARY worker who provides IT support as a service (service sector)."
        }
      ]
    },
    {
      id: 5,
      title: "Demography & Liveable Communities",
      description: "Population trends, immigration types, SMART Growth, and SDGs",
      icon: "🏙️",
      color: "#0f766e",
      lightColor: "#ccfbf1",
      keyConcepts: [
        {
          title: "📊 Key Demographic Terms",
          items: [
            "BIRTH RATE: Number of LIVE BIRTHS per 1,000 people per year — higher in developing countries",
            "DEATH RATE: Number of DEATHS per 1,000 people per year — higher in aging/less-developed populations",
            "POPULATION GROWTH RATE: (Birth Rate − Death Rate + Net Migration) / 10 = % growth per year",
            "IMMIGRATION RATE: Number of people moving INTO a country per 1,000 residents per year",
            "EMIGRATION RATE: Number of people moving OUT OF a country per 1,000 residents per year",
            "NET MIGRATION RATE: Immigration rate MINUS emigration rate (positive = more coming than leaving)",
            "DOUBLING TIME: Time for population to double at current growth rate; developed countries = very long; some developing = 20-30 years",
            "DEPENDENCY RATIO: (Young + Elderly population) / Working-age population × 100 — HIGHER = more strain on working population and economy"
          ]
        },
        {
          title: "📐 Population Pyramids",
          items: [
            "YOUNG population (developing country): WIDE BASE (many children), narrow top, true triangle/pyramid shape — high birth rates, e.g., Nigeria",
            "AGING population (developed country): NARROW BASE (few children), WIDE TOP (many elderly), rectangular or inverted shape — low birth rates, e.g., Canada, Japan",
            "Pyramids show: Age structure, sex ratio, birth trends over time, life expectancy, future population projections",
            "CANADA'S pyramid: Narrow base (low birth rate), large 'baby boomer' bulge in middle-to-upper age groups, growing elderly cohort"
          ]
        },
        {
          title: "🌍 Developing vs Developed Countries",
          items: [
            "DEVELOPING: Higher birth rate, lower life expectancy, large PRIMARY sector (agriculture/resources), higher infant mortality, less infrastructure, lower per capita income, limited technology access",
            "DEVELOPED: Low birth rate, high life expectancy, large TERTIARY/QUATERNARY sector, low infant mortality, extensive infrastructure, high per capita income, advanced technology",
            "CANADA = Developed: Low birth rate, aging population, high income, strong healthcare and education systems, large tertiary sector"
          ]
        },
        {
          title: "✈️ Types of Immigrants to Canada",
          items: [
            "1. ECONOMIC IMMIGRANTS (LARGEST ~55-60%): Skilled workers, entrepreneurs, investors — selected via points system; come for economic opportunity and work",
            "2. FAMILY REUNIFICATION (~25-30%): Spouses, parents, children joining relatives already in Canada",
            "3. REFUGEES AND ASYLUM SEEKERS (~10-15%): Fleeing persecution, war, or violence; protected under international law; e.g., Syrian refugees, Afghan evacuees",
            "4. INTERNATIONAL STUDENTS: Growing category; often transition to permanent residency after graduation",
            "5. TEMPORARY FOREIGN WORKERS: Work permits for specific jobs; usually temporary",
            "Geographic origins: Increasingly from Asia (India, Philippines, China), Middle East, and Latin America"
          ]
        },
        {
          title: "🏗️ SMART Growth Principles",
          items: [
            "Definition: Approach to SUSTAINABLE URBAN DEVELOPMENT that reduces sprawl and car dependency",
            "MIXED-USE DEVELOPMENT: Combine residential, commercial, office, and recreational spaces in one area — reduces need to travel far for services",
            "WALKABILITY & TRANSIT-ORIENTED DESIGN: Design neighborhoods for pedestrians and cyclists; locate development near public transit",
            "HIGHER-DENSITY DEVELOPMENT: Build UP not OUT — preserves greenspace and farmland, reduces infrastructure costs, creates vibrant neighborhoods",
            "Other principles: Diverse housing options, environmental protection, quality design, strong communities, greenspace preservation",
            "Canadian examples: Toronto and Vancouver transit-oriented condo development; expanding bike lane networks"
          ]
        },
        {
          title: "📅 Population Change Factors & Historical Examples",
          items: [
            "BLACK DEATH (1347-1353): Killed 75-200 million people; European population declined 30-60%; took 200+ years to recover",
            "INDUSTRIAL REVOLUTION (1750s-1800s): Better food production, sanitation, healthcare → population explosion and urbanization",
            "GREAT FAMINE IN IRELAND (1845-1852): ~1 million died; ~1 million emigrated (mostly to Canada and USA); radically changed Irish demographics",
            "POST-WWII BABY BOOM (1945-1965): High birth rates in Canada and other developed countries",
            "1970s-PRESENT CANADA: Declining birth rate due to women's education, careers, and access to contraception",
            "OTHER FACTORS: Wars, pandemics, economic crises, government policies (family planning), environmental disasters (droughts, famines)"
          ]
        },
        {
          title: "🌱 SDGs Related to Demography",
          items: [
            "SDG 3 — GOOD HEALTH AND WELL-BEING: Mortality rates and life expectancy are demographic indicators; aging populations increase healthcare demands; healthcare access affects birth/death rates",
            "SDG 5 — GENDER EQUALITY: Women's education and rights directly correlate with lower birth rates and healthier family sizes; reproductive rights affect demographic trends",
            "SDG 10 — REDUCED INEQUALITIES: Population growth varies by income level; migration often driven by economic inequality between countries; unequal aging across regions creates social challenges",
            "SDG 11 — SUSTAINABLE CITIES AND COMMUNITIES: Liveable community design, transit-oriented development, reducing urban sprawl are SMART Growth principles"
          ]
        }
      ],
      questions: [
        {
          text: "What does a WIDE BASE on a population pyramid indicate about a country's population?",
          context: "Compare the two population pyramids below. The width of each horizontal bar represents the size of that age group. What does the overall SHAPE of each pyramid tell you?",
          image: `<svg viewBox="0 0 420 185" xmlns="http://www.w3.org/2000/svg"><rect width="420" height="185" fill="#f8faff" rx="8"/><text x="210" y="13" text-anchor="middle" font-family="system-ui" font-size="10.5" font-weight="700" fill="#1f2937">Population Pyramid Comparison</text><text x="105" y="27" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#1d4ed8">YOUNG POPULATION</text><text x="105" y="39" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#3b82f6">e.g. Nigeria, Pakistan</text><rect x="45" y="42" width="120" height="17" fill="#3b82f6" opacity="0.85" rx="1"/><rect x="60" y="61" width="90" height="17" fill="#3b82f6" opacity="0.8" rx="1"/><rect x="69" y="80" width="72" height="17" fill="#3b82f6" opacity="0.75" rx="1"/><rect x="78" y="99" width="54" height="17" fill="#3b82f6" opacity="0.7" rx="1"/><rect x="87" y="118" width="36" height="17" fill="#3b82f6" opacity="0.65" rx="1"/><rect x="95" y="137" width="20" height="17" fill="#3b82f6" opacity="0.6" rx="1"/><text x="9" y="53" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#374151">0–14</text><text x="9" y="72" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#374151">15–29</text><text x="9" y="91" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#374151">30–44</text><text x="9" y="110" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#374151">45–59</text><text x="9" y="129" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#374151">60–74</text><text x="9" y="148" text-anchor="end" font-family="system-ui" font-size="7.5" fill="#374151">75+</text><text x="105" y="167" text-anchor="middle" font-family="system-ui" font-size="8" fill="#dc2626" font-weight="600">▲ Wide base = HIGH birth rate</text><text x="105" y="178" text-anchor="middle" font-family="system-ui" font-size="8" fill="#dc2626">True pyramid / triangle shape</text><text x="315" y="27" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#166534">AGING POPULATION</text><text x="315" y="39" text-anchor="middle" font-family="system-ui" font-size="8.5" fill="#16a34a">e.g. Canada, Japan, Germany</text><rect x="279" y="42" width="72" height="17" fill="#16a34a" opacity="0.85" rx="1"/><rect x="264" y="61" width="102" height="17" fill="#16a34a" opacity="0.8" rx="1"/><rect x="256" y="80" width="118" height="17" fill="#16a34a" opacity="0.75" rx="1"/><rect x="258" y="99" width="114" height="17" fill="#16a34a" opacity="0.7" rx="1"/><rect x="261" y="118" width="108" height="17" fill="#16a34a" opacity="0.65" rx="1"/><rect x="269" y="137" width="92" height="17" fill="#16a34a" opacity="0.6" rx="1"/><text x="315" y="167" text-anchor="middle" font-family="system-ui" font-size="8" fill="#166534" font-weight="600">▲ Narrow base = LOW birth rate</text><text x="315" y="178" text-anchor="middle" font-family="system-ui" font-size="8" fill="#166534">Rectangle / inverted shape</text><line x1="210" y1="20" x2="210" y2="160" stroke="#e5e7eb" stroke-width="1.5" stroke-dasharray="4,3"/></svg>`,
          options: [
            "An aging population with a large proportion of elderly dependents",
            "A population experiencing very high emigration rates among young adults",
            "A young population with high birth rates and many children (ages 0-15)",
            "A balanced population with equal proportions of young, middle-aged, and elderly people"
          ],
          correct: 2,
          explanation: "A WIDE BASE on a population pyramid indicates a LARGE PROPORTION OF CHILDREN (ages 0-15), suggesting HIGH BIRTH RATES and a young, rapidly growing population. This true 'pyramid' shape is typical of DEVELOPING COUNTRIES like Nigeria and Pakistan where many children are born but life expectancy is shorter. Contrast with Canada's narrower-base pyramid reflecting low birth rates."
        },
        {
          text: "What is the DEPENDENCY RATIO (Dependency Load) and why does it matter?",
          options: [
            "The ratio of immigrants to natural-born citizens — shows how dependent a country is on immigration",
            "The percentage of GDP spent on social services for vulnerable populations",
            "The ratio of people too young or old to work compared to the working-age population — shows economic strain",
            "The number of people currently receiving social assistance divided by total taxpayers"
          ],
          correct: 2,
          explanation: "The dependency ratio measures the proportion of the population TOO YOUNG (<15) or TOO OLD (>65) to work, relative to the WORKING-AGE POPULATION. A HIGHER ratio means MORE people depend on fewer workers, creating economic strain (funding healthcare, pensions, education with fewer tax dollars). Canada's aging Baby Boomer population is increasing our dependency ratio, which is partly why Canada increases immigration to maintain a working-age population."
        },
        {
          text: "Which type of immigrant makes up the LARGEST percentage coming to Canada?",
          context: "Canada accepts immigrants through multiple streams: Economic (points-based system/Express Entry), Family Reunification, Refugees/Asylum Seekers, and International Students. Geographic origins are increasingly from India, Philippines, China, and the Middle East.",
          options: [
            "Refugees and asylum seekers fleeing war and persecution",
            "International students pursuing post-secondary education",
            "Family reunification immigrants joining relatives already in Canada",
            "Economic immigrants — skilled workers and entrepreneurs"
          ],
          correct: 3,
          explanation: "ECONOMIC IMMIGRANTS (skilled workers, entrepreneurs, investors) make up the LARGEST share (~55-60%) of Canadian immigration. Canada's points-based system (Express Entry) prioritizes those who can contribute economically — filling labour shortages and supporting growth. This is why Canada recruits heavily in fields like healthcare, technology, and skilled trades."
        },
        {
          text: "Which description BEST captures the principles of SMART Growth in urban planning?",
          options: [
            "Rapid economic growth through industrial expansion and suburban development",
            "Spreading development across large suburban areas to give residents more space and lower costs",
            "Sustainable urban development emphasizing mixed land use, walkability, density, and transit-oriented design",
            "Government technology investment programs in major urban centres"
          ],
          correct: 2,
          explanation: "SMART Growth is an approach to sustainable urban planning emphasizing: MIXED-USE DEVELOPMENT (homes + shops + offices together), WALKABILITY (pedestrian-friendly streets), TRANSIT-ORIENTED DESIGN (development near public transit), and HIGHER DENSITY (build up, not out). It reduces urban SPRAWL, car dependency, and infrastructure costs while creating vibrant, liveable communities."
        },
        {
          text: "What is the NET MIGRATION RATE and what does a positive vs. negative value tell us?",
          options: [
            "The total number of people who have ever migrated to Canada throughout its history",
            "The immigration rate minus the emigration rate; positive = more arriving than leaving, negative = more leaving than arriving",
            "The rate at which new immigrants find gainful employment within their first year",
            "The total annual change in population size from all causes"
          ],
          correct: 1,
          explanation: "NET MIGRATION RATE = IMMIGRATION RATE minus EMIGRATION RATE. A POSITIVE net migration (like Canada's) means more people are ARRIVING than leaving. A NEGATIVE net migration signals more people are leaving than arriving, which can indicate economic problems, political instability, or 'brain drain' — when educated professionals leave for better opportunities elsewhere."
        },
        {
          text: "Which historical event caused European population to DECLINE BY 30-60% in the 14th century?",
          options: [
            "The Hundred Years' War between England and France",
            "The first wave of the Industrial Revolution causing urban overcrowding",
            "The Black Death (bubonic plague) killing 75-200 million people",
            "The Great Irish Famine causing massive emigration across Europe"
          ],
          correct: 2,
          explanation: "The BLACK DEATH (1347-1353) — bubonic plague — killed an estimated 75-200 million people, causing European populations to decline by 30-60%. Population recovery took over 200 YEARS. The resulting labour shortages dramatically changed European economic structures (workers gained bargaining power) and led to long-term social changes. It remains one of history's most devastating demographic events."
        },
        {
          text: "What exactly does BIRTH RATE measure and how does it differ between developed and developing countries?",
          options: [
            "The total number of babies born in a country each year, regardless of population size",
            "The average number of children per woman (total fertility rate)",
            "The number of live births per 1,000 people per year — typically higher in developing countries",
            "The percentage of population growth attributable to natural increase rather than immigration"
          ],
          correct: 2,
          explanation: "Birth rate = number of LIVE BIRTHS per 1,000 people per year. DEVELOPING COUNTRIES tend to have HIGHER birth rates (limited access to family planning, cultural values favouring large families, children as economic assets). DEVELOPED COUNTRIES have LOWER birth rates (access to contraception, women pursuing education and careers, high cost of raising children). Canada's low birth rate (below replacement level) is why immigration is crucial for population growth."
        },
        {
          text: "Which combination of characteristics is MOST typical of a DEVELOPING country?",
          options: [
            "Low birth rate, high life expectancy, large tertiary sector, advanced healthcare and infrastructure",
            "High birth rate, lower life expectancy, large primary sector (agriculture), higher infant mortality",
            "Small dependency ratio, high per capita income, low infant mortality, strong knowledge economy",
            "Aging population, declining birth rate, population decline, strong social safety net"
          ],
          correct: 1,
          explanation: "DEVELOPING countries typically have: HIGH BIRTH RATES (limited family planning), LOWER LIFE EXPECTANCY (limited healthcare), LARGE PRIMARY SECTOR (subsistence agriculture, resource extraction), and HIGHER INFANT MORTALITY (limited healthcare access). They also have lower per capita income, less infrastructure, higher poverty rates, and lower technology access. Canada is the OPPOSITE — developed: low birth rate, high life expectancy, large tertiary sector, low infant mortality."
        },
        {
          text: "Which SDG connects MOST directly to demography through healthcare access, life expectancy, and aging population challenges?",
          options: [
            "SDG 1 — No Poverty",
            "SDG 3 — Good Health and Well-being",
            "SDG 7 — Affordable and Clean Energy",
            "SDG 9 — Industry, Innovation and Infrastructure"
          ],
          correct: 1,
          explanation: "SDG 3 — GOOD HEALTH AND WELL-BEING connects most directly to demography. MORTALITY RATES and LIFE EXPECTANCY are fundamental demographic indicators. HEALTHCARE ACCESS affects birth and death rates, influencing population growth. Canada's aging Baby Boomer population is INCREASING healthcare demands — a direct demographic-health intersection. Improving health also reduces birth rates in developing countries as child survival improves."
        },
        {
          text: "What is DOUBLING TIME in demography and what does it tell us about a country's population trajectory?",
          options: [
            "The time it takes for a country's GDP to double, indicating economic growth rate",
            "The interval between national censuses when population data is officially updated",
            "The time it takes for a population to double based on its current growth rate — shorter = faster population growth",
            "The number of years before immigration must double to maintain population levels"
          ],
          correct: 2,
          explanation: "DOUBLING TIME is the number of years it takes for a population to DOUBLE based on its current growth rate. DEVELOPED COUNTRIES like Canada have very LONG doubling times (100+ years) due to very low growth rates. Some DEVELOPING COUNTRIES have doubling times of just 20-30 years, raising serious sustainability concerns about resource availability, food security, and infrastructure capacity. Short doubling times signal rapid, potentially unsustainable population growth."
        }
      ]
    }
  ]
};
