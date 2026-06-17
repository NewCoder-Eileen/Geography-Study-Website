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
          title: "🔗 Types of Interrelationships (H-H, N-N, N-H, H-N)",
          items: [
            "H-H (Human-Human): Interactions between people — trade, migration, communication, conflict, cooperation",
            "N-N (Nature-Nature): Interactions within the natural environment — ecosystems, weather patterns, ocean currents, geological processes",
            "N-H (Nature-Human): Natural systems affecting humans — earthquakes destroying settlements, floods damaging crops, weather impacting daily life",
            "H-N (Human-Nature): Humans affecting the natural environment — deforestation, pollution, climate change, resource extraction",
            "All four types are interconnected and create the complex geographies we study"
          ]
        },
        {
          title: "🔍 Geographic Perspectives",
          items: [
            "Spatial: WHERE things are located and WHY they're distributed that way — identifies patterns across space",
            "Ecological: Relationships between living things and their environment — how humans interact with ecosystems",
            "Temporal: How things CHANGE OVER TIME — historical context and future trends",
            "Systemic: Views geography as interconnected systems — the 'big picture' of complex issues",
            "Cultural: How DIFFERENT CULTURES view and interact with their environment — diverse approaches to challenges",
            "Apply MULTIPLE perspectives when analyzing any geographic issue"
          ]
        },
        {
          title: "👥 Stakeholders",
          items: [
            "Definition: Any person or group AFFECTED BY or with an INTEREST IN a particular issue or decision",
            "Social: Indigenous peoples, local communities, youth groups",
            "Economic: Businesses, corporations, workers, investors, shareholders, consumers",
            "Political: Government agencies, political parties, policy makers, international organizations",
            "Environmental: Conservation organizations, scientists and researchers, agricultural producers, future generations",
            "Key point: Different stakeholders often have CONFLICTING INTERESTS — a mining company, environmental group, and local community may all have different views on the same project"
          ]
        }
      ],
      questions: [
        {
          text: "Which type of interrelationship best describes humans extracting timber from a forest?",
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
          title: "♻️ Definition of Sustainability",
          items: [
            "Meeting the needs of the PRESENT without compromising FUTURE GENERATIONS' ability to meet their needs",
            "THREE PILLARS: Environmental (protect ecosystems), Economic (viable activities), Social (equity and well-being for all)",
            "Sustainable practices can be continued INDEFINITELY without depleting resources or causing harm",
            "Balance is key — cannot sacrifice one pillar for the others"
          ]
        },
        {
          title: "👣 Ecological Footprint",
          items: [
            "Definition: Measure of how much land and water area is needed to support a person's lifestyle and absorb their waste",
            "Measured in GLOBAL HECTARES (gha)",
            "Canada: One of the LARGEST ecological footprints per capita in the world",
            "Canadian footprint is roughly 2-3x LARGER than what is globally sustainable",
            "Causes: High energy use (cold climate heating), large homes, resource extraction industry, consumer habits",
            "Reducing footprint: Public transit, less meat, buy less, buy secondhand, reduce food waste, compost"
          ]
        },
        {
          title: "📦 Linear Economy — 'The Story of Stuff'",
          items: [
            "Model: 'TAKE-MAKE-WASTE'",
            "Stage 1 — Extraction: Raw materials harvested from nature (mining, logging, drilling)",
            "Stage 2 — Production: Materials manufactured into consumer goods",
            "Stage 3 — Distribution: Products transported to retailers",
            "Stage 4 — Consumption: People buy and use products (often very briefly)",
            "Stage 5 — Disposal: Products thrown into landfills or incinerated",
            "UNSUSTAINABLE because: depletes finite resources, creates massive waste, pollutes at every stage",
            "Alternative: CIRCULAR ECONOMY — design for durability, repair, and recycling"
          ]
        },
        {
          title: "📚 The Lorax",
          items: [
            "THE LORAX represents: Nature, the environment, and Indigenous peoples' connection to land — voice for the voiceless natural world",
            "THE ONCELER represents: Capitalism, greed, and corporations prioritizing profit over environmental protection — starts with good intentions, becomes corrupt",
            "Core message: Unchecked consumption and resource extraction destroys environments",
            "Individual power: 'Unless someone like you cares a whole awful lot, nothing is going to get better. It's not.'",
            "Economic growth should NOT come at the cost of environmental destruction"
          ]
        },
        {
          title: "💧 Water Use",
          items: [
            "SUSTAINABLE: Rainwater harvesting, drip irrigation, protecting watersheds, wastewater treatment and reuse, efficient appliances, restoring wetlands",
            "UNSUSTAINABLE: Draining aquifers faster than they refill, polluting water sources (industrial/agricultural runoff), long showers, over-watering lawns, dams destroying ecosystems",
            "Beef production uses ENORMOUS amounts of water (feed crops + drinking water)"
          ]
        },
        {
          title: "🐄 Beef & The Environment",
          items: [
            "LAND USE: Requires enormous land, causing massive deforestation",
            "GREENHOUSE GASES: Cattle produce methane (a GHG 25-28x more potent than CO₂)",
            "WATER: Massive water consumption for drinking and feed crop irrigation",
            "FEED CONVERSION: ~25kg of feed needed to produce just 1kg of beef (highly inefficient)",
            "POLLUTION: Manure runoff pollutes waterways and soil",
            "To be more sustainable: Eat less meat, choose chicken/fish over beef, buy local and organic, reduce food waste, consider plant-based proteins"
          ]
        },
        {
          title: "🌍 Key Sustainable Development Goals (SDGs)",
          items: [
            "SDG 1: No Poverty",
            "SDG 3: Good Health and Well-being",
            "SDG 5: Gender Equality",
            "SDG 7: Affordable and Clean Energy",
            "SDG 12: Responsible Consumption and Production",
            "SDG 13: Climate Action",
            "SDG 14: Life Below Water",
            "SDG 15: Life on Land"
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
