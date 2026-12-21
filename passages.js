/* Grade 7-10: 5 passages per grade, 3 comprehension questions each. */
const passages = [
  {
    "id": "G7-E01",
    "grade": 7,
    "level": "Easy",
    "title": "The Lost Pencil",
    "text": "During English class, Liza noticed that her pencil was missing. She looked under her desk and inside her bag. Her classmate Ben saw a pencil beside the window and gave it to her. Liza thanked Ben and returned to her writing activity. Before going home, she placed her school supplies in a small pouch. She learned that keeping things organized could save time.",
    "questions": [
      {
        "level": "Easy",
        "question": "What was Liza looking for?",
        "choices": [
          "A notebook",
          "A pencil",
          "A ruler",
          "A bag"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why did Liza use a pouch afterward?",
        "choices": [
          "To hide her work",
          "To share her lunch",
          "To organize supplies",
          "To decorate her desk"
        ],
        "answer": 2
      },
      {
        "level": "Difficult",
        "question": "What is the best lesson from the story?",
        "choices": [
          "Keep belongings organized",
          "Always buy new pencils",
          "Avoid asking for help",
          "Leave things on windows"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "G7-E02",
    "grade": 7,
    "level": "Easy",
    "title": "A Rainy Morning",
    "text": "Dark clouds covered the sky as Carlo prepared for school. His mother reminded him to bring an umbrella. On the way, rain began to fall. Carlo opened the umbrella and walked carefully along the sidewalk. At school, he wiped his shoes before entering the classroom. Some classmates arrived wet because they had forgotten their umbrellas. Carlo was glad he had listened to the reminder and prepared for the weather.",
    "questions": [
      {
        "level": "Easy",
        "question": "What did Carlo bring to school?",
        "choices": [
          "A jacket",
          "A hat",
          "An umbrella",
          "A flashlight"
        ],
        "answer": 2
      },
      {
        "level": "Average",
        "question": "Why did Carlo arrive relatively dry?",
        "choices": [
          "He rode a boat",
          "He prepared for rain",
          "He stayed at home",
          "He ran through puddles"
        ],
        "answer": 1
      },
      {
        "level": "Difficult",
        "question": "What should students do when rain is expected?",
        "choices": [
          "Ignore the forecast",
          "Wear wet shoes",
          "Wait for a storm",
          "Prepare suitable protection"
        ],
        "answer": 3
      }
    ]
  },
  {
    "id": "G7-A01",
    "grade": 7,
    "level": "Average",
    "title": "The Library Corner",
    "text": "Our school opened a reading corner near the library. Learners donated books they had already finished. A group of volunteers arranged the books by topic and made simple borrowing cards. At first, only a few students visited. Then the volunteers began recommending interesting stories during break time. More learners started borrowing books, and the corner became a quiet place for reading. The project showed how small efforts can encourage a reading habit.",
    "questions": [
      {
        "level": "Easy",
        "question": "What did learners donate?",
        "choices": [
          "Old uniforms",
          "Finished books",
          "Sports equipment",
          "Art materials"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why did visits increase?",
        "choices": [
          "The corner closed early",
          "Books became expensive",
          "Volunteers recommended stories",
          "Borrowing cards were removed"
        ],
        "answer": 2
      },
      {
        "level": "Difficult",
        "question": "Which action would best sustain the project?",
        "choices": [
          "Maintain books and borrowing records",
          "Stop accepting donated books",
          "Remove the reading schedule",
          "Keep the books locked away"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": "G7-A02",
    "grade": 7,
    "level": "Average",
    "title": "The Community Garden",
    "text": "Residents of Barangay Malipayon turned an empty lot into a vegetable garden. They cleared rubbish, prepared the soil, and planted pechay and tomatoes. Each family agreed to water a small section. After several weeks, some plants grew well while others became weak. The group noticed that the weak plants received less sunlight. They adjusted the planting arrangement and continued caring for the garden. At harvest time, the families shared vegetables and discussed what they had learned.",
    "questions": [
      {
        "level": "Easy",
        "question": "Which vegetables were planted?",
        "choices": [
          "Corn and carrots",
          "Pechay and tomatoes",
          "Onions and potatoes",
          "Beans and squash"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why were some plants weak?",
        "choices": [
          "They had too much space",
          "They were harvested early",
          "They received less sunlight",
          "They were watered daily"
        ],
        "answer": 2
      },
      {
        "level": "Difficult",
        "question": "What best explains the residents’ success?",
        "choices": [
          "They ignored plant problems",
          "They worked and adjusted together",
          "They planted without planning",
          "They stopped after one week"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "G7-D01",
    "grade": 7,
    "level": "Difficult",
    "title": "A Choice at the River",
    "text": "After heavy rain, a group of learners noticed plastic waste blocking a drainage canal near their community. One learner suggested removing the rubbish immediately. Another warned that the water was moving quickly and could be dangerous. The group decided not to enter the canal. Instead, they informed a barangay official and prepared posters about proper waste disposal. When trained workers cleared the blockage, the learners helped organize a community information campaign. They realized that responsible action requires both concern and careful judgment.",
    "questions": [
      {
        "level": "Easy",
        "question": "What was blocking the drainage canal?",
        "choices": [
          "Fallen branches",
          "Plastic waste",
          "Large stones",
          "Fishing nets"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why did the learners avoid entering the canal?",
        "choices": [
          "They disliked cleaning",
          "The water was dangerous",
          "They forgot their posters",
          "The official stopped the rain"
        ],
        "answer": 1
      },
      {
        "level": "Difficult",
        "question": "Which principle best guided their final decision?",
        "choices": [
          "Act quickly without planning",
          "Avoid every community problem",
          "Balance initiative with safety",
          "Leave all responsibility to others"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "G8-E01",
    "grade": 8,
    "level": "Easy",
    "title": "The School News Board",
    "text": "Every Monday, the journalism club updates the school news board. Members post announcements about club meetings, sports events, and important reminders. Before posting, they check names, dates, and locations. They also use clear headings so students can find information quickly. One week, a meeting date was incorrect. The club corrected it and added a note explaining the change. The experience reminded the members that accurate information matters to the whole school.",
    "questions": [
      {
        "level": "Easy",
        "question": "Who updates the news board?",
        "choices": [
          "The science club",
          "The journalism club",
          "The school guards",
          "The sports team"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why do members check dates and names?",
        "choices": [
          "To make posters longer",
          "To avoid incorrect information",
          "To hide announcements",
          "To reduce club meetings"
        ],
        "answer": 1
      },
      {
        "level": "Difficult",
        "question": "What should the club do after discovering an error?",
        "choices": [
          "Ignore it completely",
          "Remove the whole board",
          "Correct it transparently",
          "Blame the readers"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "G8-E02",
    "grade": 8,
    "level": "Easy",
    "title": "Saving Water at Home",
    "text": "Mika noticed that the faucet in their kitchen was dripping. She placed a container beneath it and told her father about the problem. He repaired the faucet that afternoon. Mika also began turning off the tap while brushing her teeth. Her younger brother followed her example. At the end of the month, the family discussed other ways to conserve water. They learned that small daily habits can help protect an important resource.",
    "questions": [
      {
        "level": "Easy",
        "question": "What problem did Mika notice?",
        "choices": [
          "A broken light",
          "A dripping faucet",
          "A missing bucket",
          "A blocked door"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why did her brother change his habit?",
        "choices": [
          "He copied Mika’s example",
          "He wanted a new faucet",
          "He disliked brushing",
          "He was asked to leave"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "Which action best supports water conservation?",
        "choices": [
          "Leave taps running",
          "Repair leaks promptly",
          "Wash sidewalks daily",
          "Ignore dripping pipes"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "G8-A01",
    "grade": 8,
    "level": "Average",
    "title": "Reading Between the Headlines",
    "text": "Two online posts described the same school sports event. The first headline announced that the team had won after a close match. The second claimed that the team had dominated every part of the game. When Ana read both articles, she noticed that the final score was only one point apart. She checked the official game record before sharing either post. Ana understood that headlines may emphasize different details, so readers should examine the evidence behind them.",
    "questions": [
      {
        "level": "Easy",
        "question": "What did the two posts describe?",
        "choices": [
          "A science fair",
          "A sports event",
          "A class election",
          "A school concert"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why did Ana check the official record?",
        "choices": [
          "To verify the claims",
          "To change the score",
          "To choose a favorite writer",
          "To avoid reading articles"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "Which headline practice is most responsible?",
        "choices": [
          "Use dramatic words regardless of facts",
          "Present claims supported by evidence",
          "Hide the final score from readers",
          "Copy another post without checking"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "G8-A02",
    "grade": 8,
    "level": "Average",
    "title": "The Recycling Proposal",
    "text": "A Grade 8 class proposed placing separate bins for paper, plastic, and food waste around the campus. The principal asked them to explain how the plan would work. The learners surveyed classmates and found that many students wanted clearer labels on bins. They revised their proposal to include posters, a collection schedule, and a short orientation. After the first month, the class reviewed the amount of mixed waste and suggested further improvements. Their project showed the value of gathering evidence before making decisions.",
    "questions": [
      {
        "level": "Easy",
        "question": "What did the class propose?",
        "choices": [
          "More classrooms",
          "Separate waste bins",
          "Longer lunch breaks",
          "New sports equipment"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "How did the survey influence the plan?",
        "choices": [
          "It led to clearer labels",
          "It canceled all collections",
          "It removed the posters",
          "It replaced the principal"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "What is the strongest reason to review the first month’s results?",
        "choices": [
          "To prove the plan cannot fail",
          "To identify improvements using evidence",
          "To avoid future surveys",
          "To stop student participation"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "G8-D01",
    "grade": 8,
    "level": "Difficult",
    "title": "When a Photo Misleads",
    "text": "A photograph circulated online showing a crowded school hallway. The caption claimed that students had ignored safety rules during an emergency drill. Before reacting, Noel checked when the image was taken. He discovered that the photo came from an ordinary dismissal day months earlier. The crowded scene was real, but the caption gave it a misleading meaning. Noel shared the correction with classmates and reminded them to check dates, sources, and context before reposting images.",
    "questions": [
      {
        "level": "Easy",
        "question": "What did the photo show?",
        "choices": [
          "An empty classroom",
          "A crowded hallway",
          "A damaged playground",
          "A flooded library"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why was the caption misleading?",
        "choices": [
          "The photo was drawn",
          "The image was from another occasion",
          "The school did not exist",
          "The hallway was outside"
        ],
        "answer": 1
      },
      {
        "level": "Difficult",
        "question": "Which conclusion best reflects Noel’s approach?",
        "choices": [
          "Images always explain themselves",
          "A true image can support a false claim",
          "Captions should never be questioned",
          "Older photographs are always useless"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "G9-E01",
    "grade": 9,
    "level": "Easy",
    "title": "The Debate Practice",
    "text": "A Grade 9 class practiced a debate about reducing single-use plastics. Each team prepared arguments and examples. During the practice, the teacher reminded learners to listen respectfully and respond to ideas rather than attack people. One student changed an argument after hearing stronger evidence from the other team. The class learned that a good debate is not only about speaking confidently but also about reasoning carefully and respecting different views.",
    "questions": [
      {
        "level": "Easy",
        "question": "What topic did the class debate?",
        "choices": [
          "School uniforms",
          "Single-use plastics",
          "Public transport fares",
          "Weekend homework"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why did one student change an argument?",
        "choices": [
          "Stronger evidence was presented",
          "The debate ended early",
          "The teacher banned opinions",
          "The class voted silently"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "What behavior best demonstrates constructive debate?",
        "choices": [
          "Interrupt every speaker",
          "Attack the opposing team",
          "Respond to evidence respectfully",
          "Repeat claims without listening"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "G9-E02",
    "grade": 9,
    "level": "Easy",
    "title": "The Volunteer Tutor",
    "text": "Every Wednesday, Paolo helps younger learners practice reading after class. He prepares short passages and asks simple questions to check understanding. When a learner struggles with a word, he models the pronunciation and allows another attempt. Paolo does not rush the activity because he knows that confidence grows with practice. Over time, the learners become more willing to read aloud. The experience also helps Paolo develop patience and communication skills.",
    "questions": [
      {
        "level": "Easy",
        "question": "When does Paolo tutor learners?",
        "choices": [
          "Every Monday",
          "Every Wednesday",
          "Every Friday",
          "Every Sunday"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why does Paolo allow another attempt?",
        "choices": [
          "To embarrass learners",
          "To encourage practice",
          "To shorten the session",
          "To avoid questions"
        ],
        "answer": 1
      },
      {
        "level": "Difficult",
        "question": "Which quality is most important in Paolo’s approach?",
        "choices": [
          "Impatience",
          "Competition",
          "Patience",
          "Indifference"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "G9-A01",
    "grade": 9,
    "level": "Average",
    "title": "Choosing Reliable Evidence",
    "text": "For a class report on air pollution, Janelle found a social media post claiming that one plant could completely clean the air in a classroom. The post included no source. She then read a research summary explaining that plants may offer benefits but cannot replace proper ventilation. Janelle compared the claims and revised her report. She included the research findings, explained their limitations, and avoided promising a simple solution to a complex problem.",
    "questions": [
      {
        "level": "Easy",
        "question": "What was Janelle researching?",
        "choices": [
          "Air pollution",
          "Ocean currents",
          "Earthquakes",
          "Food prices"
        ],
        "answer": 0
      },
      {
        "level": "Average",
        "question": "Why did she revise her report?",
        "choices": [
          "The post lacked support and research added context",
          "Her teacher banned plants",
          "She lost the assignment",
          "The report needed more pictures"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "Which evidence practice did she demonstrate?",
        "choices": [
          "Accept the first online claim",
          "Ignore research limitations",
          "Compare sources and qualify conclusions",
          "Use only the most exciting claim"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "G9-A02",
    "grade": 9,
    "level": "Average",
    "title": "The School Transport Survey",
    "text": "Students at a secondary school noticed that many classmates arrived late during rainy mornings. Rather than assuming everyone woke up late, a student council committee conducted a short survey. Responses showed that some learners traveled from distant barangays and experienced delays when roads flooded. The committee presented the findings to school leaders and proposed flexible arrival procedures during severe weather. The discussion emphasized the importance of understanding circumstances before judging behavior.",
    "questions": [
      {
        "level": "Easy",
        "question": "What issue prompted the survey?",
        "choices": [
          "Late arrivals during rain",
          "Missing library books",
          "Low sports attendance",
          "Broken classroom lights"
        ],
        "answer": 0
      },
      {
        "level": "Average",
        "question": "What did the survey reveal?",
        "choices": [
          "All learners overslept",
          "Flooded roads delayed some learners",
          "No one traveled far",
          "Classes began too early"
        ],
        "answer": 1
      },
      {
        "level": "Difficult",
        "question": "Which decision-making principle is illustrated?",
        "choices": [
          "Judge behavior without context",
          "Use evidence to understand causes",
          "Punish all learners equally",
          "Avoid listening to students"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "G9-D01",
    "grade": 9,
    "level": "Difficult",
    "title": "A Responsible Editorial",
    "text": "The school paper planned an editorial about reducing food waste in the canteen. The writer initially blamed students for throwing away meals. After interviewing canteen staff and classmates, she learned that portion sizes, food preferences, and limited break time also contributed to the problem. She rewrote the editorial to recommend smaller optional portions, clearer feedback channels, and student awareness activities. Her final argument was stronger because it considered several causes and offered practical solutions.",
    "questions": [
      {
        "level": "Easy",
        "question": "What issue did the editorial address?",
        "choices": [
          "Food waste",
          "Library hours",
          "School transport",
          "Sports funding"
        ],
        "answer": 0
      },
      {
        "level": "Average",
        "question": "Why did the writer revise her position?",
        "choices": [
          "Interviews revealed several causes",
          "She disliked the canteen",
          "The paper needed fewer words",
          "Students refused to read"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "What made the final editorial more persuasive?",
        "choices": [
          "It blamed one group completely",
          "It avoided recommendations",
          "It combined evidence with feasible solutions",
          "It used stronger insults"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "G10-E01",
    "grade": 10,
    "level": "Easy",
    "title": "Preparing for Work Immersion",
    "text": "A Grade 10 learner named Bea prepared for a work immersion orientation. She reviewed the schedule, checked the required documents, and practiced introducing herself politely. Her adviser reminded the class that punctuality and respectful communication are important in any workplace. On orientation day, Bea arrived early and listened carefully to the instructions. She understood that preparation helps learners make a positive impression and respond confidently to new responsibilities.",
    "questions": [
      {
        "level": "Easy",
        "question": "What event was Bea preparing for?",
        "choices": [
          "A sports festival",
          "Work immersion orientation",
          "A school election",
          "A science competition"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why did Bea review the schedule?",
        "choices": [
          "To prepare for the event",
          "To change the venue",
          "To skip the orientation",
          "To shorten the instructions"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "Which behavior best shows workplace readiness?",
        "choices": [
          "Arriving late without notice",
          "Ignoring instructions",
          "Preparing documents and being punctual",
          "Avoiding communication"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": "G10-E02",
    "grade": 10,
    "level": "Easy",
    "title": "A Digital Portfolio",
    "text": "For a performance task, Luis created a digital portfolio containing essays, presentations, and reflections. He organized the files by subject and added short descriptions of what he learned from each activity. Before sharing the portfolio, he checked that no private information about classmates appeared in the files. His teacher praised the clear organization and responsible use of digital tools. Luis realized that a portfolio can show growth when it includes thoughtful reflection.",
    "questions": [
      {
        "level": "Easy",
        "question": "What did Luis create?",
        "choices": [
          "A digital portfolio",
          "A sports schedule",
          "A school map",
          "A printed newspaper"
        ],
        "answer": 0
      },
      {
        "level": "Average",
        "question": "Why did he check for private information?",
        "choices": [
          "To protect classmates’ privacy",
          "To make the files larger",
          "To remove all reflections",
          "To avoid organizing work"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "What makes a portfolio meaningful?",
        "choices": [
          "Only colorful designs",
          "Evidence of work and reflection",
          "Unlabeled files",
          "Copied descriptions"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "G10-A01",
    "grade": 10,
    "level": "Average",
    "title": "The Community Risk Map",
    "text": "After a series of heavy rains, a Grade 10 class worked with local volunteers to create a community risk map. They identified areas where water often collected, marked safer routes, and interviewed residents about previous flooding. Their first map contained several assumptions, so the class returned to verify uncertain locations. The final map was shared with community leaders for review. The learners discovered that useful information requires both local knowledge and careful checking.",
    "questions": [
      {
        "level": "Easy",
        "question": "What did the class create?",
        "choices": [
          "A tourism brochure",
          "A community risk map",
          "A shopping guide",
          "A school timetable"
        ],
        "answer": 1
      },
      {
        "level": "Average",
        "question": "Why did they revisit uncertain locations?",
        "choices": [
          "To verify assumptions",
          "To collect decorations",
          "To avoid residents",
          "To change the weather"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "Which practice most improves the map’s reliability?",
        "choices": [
          "Rely on one memory",
          "Verify locations with multiple sources",
          "Ignore local experience",
          "Publish without review"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "G10-A02",
    "grade": 10,
    "level": "Average",
    "title": "Balancing Opportunity and Responsibility",
    "text": "Nina received an invitation to join an online competition during examination week. The event could help her develop communication skills, but preparation would take several evenings. She listed her school deadlines, spoke with her adviser, and created a realistic study schedule. She decided to participate only after confirming that she could complete her required work. Nina learned that opportunities are valuable when they are balanced with existing responsibilities.",
    "questions": [
      {
        "level": "Easy",
        "question": "What opportunity did Nina receive?",
        "choices": [
          "An online competition",
          "A new school uniform",
          "A weekend vacation",
          "A part-time job"
        ],
        "answer": 0
      },
      {
        "level": "Average",
        "question": "Why did she consult her adviser?",
        "choices": [
          "To avoid making a decision",
          "To plan around school responsibilities",
          "To cancel examinations",
          "To transfer schools"
        ],
        "answer": 1
      },
      {
        "level": "Difficult",
        "question": "Which principle best describes Nina’s choice?",
        "choices": [
          "Accept every opportunity immediately",
          "Balance benefits with obligations",
          "Ignore deadlines for recognition",
          "Avoid all new challenges"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "G10-D01",
    "grade": 10,
    "level": "Difficult",
    "title": "Evaluating a Community Proposal",
    "text": "A youth council proposed installing additional streetlights along a road used by students after evening activities. Supporters argued that better lighting could improve visibility, while others raised concerns about electricity costs and maintenance. A Grade 10 research group examined accident reports, interviewed residents, and compared solar-powered and grid-connected options. Their report recommended a pilot installation with clear maintenance responsibilities and a review after six months. The proposal illustrated how public decisions improve when evidence, costs, and long-term needs are considered together.",
    "questions": [
      {
        "level": "Easy",
        "question": "What did the youth council propose?",
        "choices": [
          "More streetlights",
          "A new library",
          "A bus terminal",
          "A sports complex"
        ],
        "answer": 0
      },
      {
        "level": "Average",
        "question": "Why did the group compare lighting options?",
        "choices": [
          "To assess cost and maintenance trade-offs",
          "To avoid speaking with residents",
          "To delay every decision",
          "To replace accident reports"
        ],
        "answer": 0
      },
      {
        "level": "Difficult",
        "question": "Which feature makes the recommendation most responsible?",
        "choices": [
          "It promises zero cost",
          "It ignores maintenance",
          "It includes a pilot and later evaluation",
          "It rejects all concerns"
        ],
        "answer": 2
      }
    ]
  }
];
