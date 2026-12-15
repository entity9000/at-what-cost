// Source numbers in each chapter refer to that article’s sources array.
const articles = [
    {
        "id": 1,
        "views": 2847,
        "title": "Ontario shifts more student aid into loans",
        "category": "Tuition & Education Costs",
        "byline": "Policy news · December 14, 2026",
        "summary": "A grant cap changes how much of the provincial award students may have to repay. The program start date matters.",
        "image": "Assets/news/pexels-34447036.jpg",
        "imageAlt": "The Ontario Legislative Building in Toronto.",
        "photoCredit": {
            "author": "Nilo Junior",
            "url": "https://www.pexels.com/photo/ontario-legislative-building-in-toronto-canada-34447036/",
            "license": "https://www.pexels.com/license/"
        },
        "sections": [
            [
                "Which funding changed?",
                "For programs starting on or after August 1, 2026, Ontario capped the grant share of provincial OSAP funding at 25 per cent for students at publicly assisted colleges and universities. At least 75 per cent of that provincial funding comes as a loan. At career colleges the provincial portion is entirely loans. OSAP also delivers federal aid, so applying the 25 per cent figure to the whole award can give a student the wrong number."
            ],
            [
                "What the cap looks like on paper",
                "Suppose a student at a public college receives $4,000 in provincial aid. At the cap, $1,000 would be a grant and $3,000 a loan. A smaller grant is possible. This example leaves federal funding out of the calculation. A student comparing two offers can do the same arithmetic using the Ontario amounts on each assessment."
            ],
            [
                "Why students and the province see different costs",
                "Ontario presented the shift as a way to sustain the program alongside new funding for colleges and universities. The Ontario Undergraduate Student Alliance welcomed the investment in institutions and called for a review of aid eligibility. Its concern was about who carries the cost after graduation. Two offers can put the same amount toward tuition today and leave a student with very different balances when school ends."
            ]
        ],
        "sectionSources": [
            [
                1,
                2
            ],
            [
                2,
                3
            ],
            [
                2,
                4
            ]
        ],
        "sources": [
            {
                "publisher": "Government of Ontario",
                "title": "Learn about OSAP",
                "url": "https://www.ontario.ca/page/learn-about-osap"
            },
            {
                "publisher": "Ontario Newsroom",
                "title": "February 12, 2026 postsecondary funding announcement",
                "url": "https://news.ontario.ca/en/release/1007034/ontario-investing-64-billion-to-support-postsecondary-sectors-long-term-success-and-sustainability"
            },
            {
                "publisher": "Centennial College",
                "title": "OSAP changes for 2026-27",
                "url": "https://www.centennialcollege.ca/financial-aid/frequently-asked-questions/osap-changes-2026-27"
            },
            {
                "publisher": "Ontario Undergraduate Student Alliance",
                "title": "Response to Ontario's February 12 funding announcement",
                "url": "https://www.ousa.ca/pr_ousa_responds_feb_2026_announcement"
            }
        ],
        "comments": [
            {
                "author": "Jules",
                "message": "Same tuition bill, bigger debt when I leave. I want the grant cap scrapped. I’d show up at Queen’s Park for that."
            },
            {
                "author": "Dev",
                "message": "I'd still take the loan. It gets me into the lab this year. But please show me the amount I’ll owe in the same size type as the amount I’m getting."
            },
            {
                "author": "Mina",
                "message": "That $4,000 example finally clicked for me. I’d been applying the percentage to the federal money too."
            },
            {
                "author": "Rowan",
                "message": "I'd ask our student union to put one question to every local MPP at an open meeting. Would you vote to restore the grants? Let us hear the answer ourselves."
            }
        ]
    },
    {
        "id": 2,
        "views": 2196,
        "title": "Toronto's two-bedroom rent gap was $490 a month",
        "category": "Living Costs",
        "byline": "Housing data · December 14, 2026",
        "summary": "New listings and existing leases tell different stories about what it costs to move for school.",
        "image": "Assets/news/pexels-16816523.jpg",
        "imageAlt": "A Toronto apartment tower seen from below against a blue sky.",
        "photoCredit": {
            "author": "alex ohan",
            "url": "https://www.pexels.com/photo/low-angle-shot-of-a-modernist-block-of-flats-16816523/",
            "license": "https://www.pexels.com/license/"
        },
        "sections": [
            [
                "Two prices for the same apartment size",
                "In the second quarter of 2026, a two-bedroom apartment in the Toronto metropolitan area was advertised for an average of $2,650 a month. Existing tenants paid an average of $2,160, according to Statistics Canada. That $490 gap helps explain why a classmate who has stayed in the same place for several years might give a newcomer a surprisingly low budget estimate."
            ],
            [
                "What a roommate split would buy",
                "At the average asking price, two people dividing the rent equally would each need $1,325 a month. Four months would come to $5,300 each before any extra charges. This is an illustration using the regional figure. A room near Progress Campus, a basement suite shared by three people and a two-bedroom downtown are three different searches."
            ],
            [
                "Reading a listing against a term budget",
                "Statistics Canada draws its asking prices from rental listings. The mix of buildings, neighbourhoods and included services can differ from the homes existing renters occupy. To compare two listings, write down what each landlord includes, how many months the lease covers and the transit fare for a week of classes. A September-to-April school budget can hide four months of rent on a twelve-month lease."
            ]
        ],
        "sectionSources": [
            [
                1
            ],
            [
                1
            ],
            [
                1
            ]
        ],
        "sources": [
            {
                "publisher": "Statistics Canada",
                "title": "Quarterly rent statistics, second quarter 2026",
                "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/260909/dq260909c-eng.htm"
            }
        ],
        "comments": [
            {
                "author": "Bea",
                "message": "My roommate wants to move closer to campus. I want her to see this before we give up our lease. The apartment we’re leaving is the one price we actually know."
            },
            {
                "author": "Ellis",
                "message": "At $1,325 for my half, what exactly am I supposed to cut? I already pack lunch. I want the college talking about housing at the next budget meeting."
            },
            {
                "author": "Noor",
                "message": "We have two listings saved. One includes heat and a bus straight to class. The cheaper one needs two buses. I’m going to try that trip before we decide."
            },
            {
                "author": "Ash",
                "message": "Four months of rent looks almost doable on paper. It’s the July rent on an empty room that would wipe out my summer earnings."
            }
        ]
    },
    {
        "id": 3,
        "views": 1826,
        "title": "When a student loan payment no longer fits",
        "category": "Financial Stress",
        "byline": "Repayment guide · December 14, 2026",
        "summary": "Borrowers can ask for a smaller payment through the Repayment Assistance Plan. Approval covers six months at a time.",
        "image": "Assets/news/pexels-33175651.jpg",
        "imageAlt": "A hand uses a calculator beside a pen and financial documents.",
        "photoCredit": {
            "author": "Bia Limova",
            "url": "https://www.pexels.com/photo/financial-analysis-with-calculator-and-documents-33175651/",
            "license": "https://www.pexels.com/license/"
        },
        "sections": [
            [
                "When work hours change",
                "A graduate who loses shifts can have a repayment schedule based on a budget that no longer exists. Canada’s Repayment Assistance Plan (RAP) lets eligible borrowers apply for lower monthly payments, including a possible zero payment. Family income and family size help determine the result. A smaller paycheque alone does not tell a borrower the amount they will owe."
            ],
            [
                "Changing the term or asking for assistance",
                "The National Student Loans Service Centre offers two different routes. A borrower can change the term of a full-time loan to spread payments over more months. For a Canada–Ontario integrated loan, extending the term can increase the interest paid. RAP involves an assessment of ability to pay. Someone considering either route can compare the monthly figure, the end date and the interest over the life of the loan."
            ],
            [
                "The date worth putting on a calendar",
                "Applications go through the National Student Loans Service Centre. One federal eligibility condition is that payments are up to date, so someone expecting to miss a payment has a reason to get in touch early. An approved RAP period lasts six months. Keep the decision and its expiry date together. If the income shortfall continues, submit a new application for the next period."
            ]
        ],
        "sectionSources": [
            [
                1
            ],
            [
                2
            ],
            [
                1,
                2
            ]
        ],
        "sources": [
            {
                "publisher": "Government of Canada",
                "title": "Repayment Assistance Plan",
                "url": "https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/repay/assistance/rap.html"
            },
            {
                "publisher": "National Student Loans Service Centre",
                "title": "Loan repayment options",
                "url": "https://www.csnpe-nslsc.canada.ca/en/repaying-your-loan/loan-repayment-options"
            }
        ],
        "comments": [
            {
                "author": "Kit",
                "message": "Six months goes fast when your shifts change every Friday. I’d like a renewal reminder that lands before the week I have to choose which bill gets paid."
            },
            {
                "author": "Leo",
                "message": "I was about to stretch the loan over more years just to shrink next month’s payment. Now I have two questions for the service centre: what happens next month, and what will it cost me overall?"
            },
            {
                "author": "Rae",
                "message": "Honestly, I'm angry that graduating into a bad job market means more paperwork for the person with the fewest hours. I’d back a repayment plan that adjusts automatically when earnings fall."
            },
            {
                "author": "Max",
                "message": "I'm the first one in my family to repay a student loan. Knowing the name of the plan makes that phone call a little less intimidating."
            }
        ]
    },
    {
        "id": 4,
        "views": 1439,
        "title": "Dropping one course can change an OSAP assessment",
        "category": "Changes in Educational Plans",
        "byline": "Enrolment guide · December 14, 2026",
        "summary": "Before changing a timetable, check the course-load percentage for that term. UTSC and Centennial show it in different ways.",
        "image": "Assets/news/pexels-37627838.jpg",
        "imageAlt": "An open notebook and coloured pens on a desk.",
        "photoCredit": {
            "author": "Pavel Mudarra",
            "url": "https://www.pexels.com/photo/student-taking-notes-with-colorful-pens-on-desk-37627838/",
            "license": "https://www.pexels.com/license/"
        },
        "sections": [
            [
                "Count the credits in each term",
                "At U of T, the usual undergraduate threshold for full-time OSAP is 1.5 credits per term, equivalent to 60 per cent of a full load. A student with a permanent, persistent or prolonged disability may elect full-time consideration at 40 per cent. U of T checks fall and winter separately. Carrying extra credits in fall cannot make up a shortfall in winter for this calculation."
            ],
            [
                "One half-credit can cross the line",
                "Imagine a UTSC undergraduate registered for three half-credit winter courses under the usual threshold. Dropping one leaves 1.0 credit. The student might still attend class several days each week, but the change can affect the aid already assessed. A course on a waiting list does not count. Bring the proposed timetable to the registrar before counting on a place in a replacement class."
            ],
            [
                "Where to check at Centennial",
                "At Centennial, sign into myCentennial and open Financial Services. The college directs students to Net Cost View under Registration Information for the current semester’s load. Bring that percentage, the proposed course change and the date funding was issued to Student Financial Services. At U of T, the registrar also gives different instructions for switching to part-time funding depending on whether full-time funds have already been released."
            ]
        ],
        "sectionSources": [
            [
                1
            ],
            [
                1
            ],
            [
                2,
                1
            ]
        ],
        "sources": [
            {
                "publisher": "University of Toronto Registrar",
                "title": "Understanding OSAP",
                "url": "https://www.registrar.utoronto.ca/financial-aid-awards/osap/applying-for-osap/"
            },
            {
                "publisher": "Centennial College",
                "title": "OSAP changes for 2026-27",
                "url": "https://www.centennialcollege.ca/financial-aid/frequently-asked-questions/osap-changes-2026-27"
            }
        ],
        "comments": [
            {
                "author": "Sol",
                "message": "The course I'd drop is the one I like. It’s also the only afternoon my manager can give me a shift. I wish that choice showed up somewhere on the timetable."
            },
            {
                "author": "Tess",
                "message": "Give me a warning before I hit Drop that says what happens to my course-load percentage. Finding out after I click is too late."
            },
            {
                "author": "Kai",
                "message": "I thought taking an extra course in fall bought me some room in winter. I’m glad I checked before giving up my spot."
            },
            {
                "author": "Drew",
                "message": "I'd take a lighter term even if it pushed graduation back. What I need from advising is a side-by-side estimate so I can decide what I can live with."
            }
        ]
    },
    {
        "id": 5,
        "views": 1258,
        "title": "How Ontario's grant policy changed after 2017",
        "category": "Tuition & Education Costs",
        "byline": "Policy history · December 14, 2026",
        "summary": "Three policy decisions help explain why students who attended the same college a few years apart remember OSAP differently.",
        "image": "Assets/news/pexels-33843533.jpg",
        "imageAlt": "Black-and-white photograph of a historic university building in Toronto.",
        "photoCredit": {
            "author": "Max Vyolsen",
            "url": "https://www.pexels.com/photo/historic-university-building-in-toronto-33843533/",
            "license": "https://www.pexels.com/license/"
        },
        "sections": [
            [
                "2017-18 brought grants forward",
                "Ontario combined several grants into a larger up-front award. The ministry said eligible students with financial need from families earning under $50,000 could receive grants worth more than average tuition. The benchmark mattered. An award measured against average tuition could still leave a student paying for a more expensive program, rent, books or travel."
            ],
            [
                "In 2019 the province changed both sides of the bill",
                "Ontario tightened income eligibility for grants and introduced a provincial loan component for some lower-income students. It also cut tuition in eligible programs by 10 per cent. A family comparing years therefore had two moving numbers to track: the price charged by the school and the amount of that price covered by a grant."
            ],
            [
                "What the spending record shows",
                "Ontario's Financial Accountability Office put inflation-adjusted student assistance spending at $3,379 per domestic student in 2018–19 and $1,125 in 2020–21. The series excludes OSAP loans and averages spending across domestic students. The office also identifies lower tuition and greater federal support during the pandemic as contributors to the decline. In 2026 the province changed the mix again by setting a ceiling on provincial grants. These measures track public spending and borrowing rules. Determining how many students changed programs because of them would require enrolment evidence as well."
            ]
        ],
        "sectionSources": [
            [
                1
            ],
            [
                2,
                3
            ],
            [
                3,
                4
            ]
        ],
        "sources": [
            {
                "publisher": "Government of Ontario",
                "title": "2017-18 ministry plans for student assistance",
                "url": "https://www.ontario.ca/page/published-plans-and-annual-reports-2017-2018-ministry-advanced-education-and-skills-development"
            },
            {
                "publisher": "Ontario Newsroom",
                "title": "Affordability of Postsecondary Education in Ontario",
                "url": "https://news.ontario.ca/m/50952"
            },
            {
                "publisher": "Financial Accountability Office of Ontario",
                "title": "Government spending trends, chapter 7 and figure 7.5",
                "url": "https://fao-on.org/en/report/governmentspendingtrends/"
            },
            {
                "publisher": "Ontario Newsroom",
                "title": "February 12, 2026 postsecondary funding announcement",
                "url": "https://news.ontario.ca/en/release/1007034/ontario-investing-64-billion-to-support-postsecondary-sectors-long-term-success-and-sustainability"
            }
        ],
        "comments": [
            {
                "author": "Frankie",
                "message": "My older sister and I keep arguing about whether OSAP covered tuition. We went to college in different years. I’m sending her the timeline."
            },
            {
                "author": "Val",
                "message": "If a government cuts tuition and cuts my grant too, I want both numbers on the announcement. Let me see what’s actually left on my bill."
            },
            {
                "author": "Ren",
                "message": "I'd like to see that spending chart beside enrolment data for students whose parents didn’t go to college. That’s the question my family would ask."
            },
            {
                "author": "Ivy",
                "message": "Bring back up-front grants. Borrowing enough to register only puts off the day I have to come up with the money."
            }
        ]
    },
    {
        "id": 6,
        "views": 987,
        "title": "When a TTC student pass beats paying by the trip",
        "category": "Living Costs",
        "byline": "Transit guide · December 14, 2026",
        "summary": "The TTC introduced a monthly fare cap in September. For students paying adult fares, the break-even point for a student pass comes earlier.",
        "image": "Assets/news/pexels-12118004.jpg",
        "imageAlt": "Pedestrians and a red streetcar on a Toronto street.",
        "photoCredit": {
            "author": "Ahnaf Piash",
            "url": "https://www.pexels.com/photo/people-walking-near-red-tram-12118004/",
            "license": "https://www.pexels.com/license/"
        },
        "sections": [
            [
                "The 39th paid trip",
                "At the TTC's September 2026 prices, an adult PRESTO fare costs $3.30 and the post-secondary monthly pass costs $128.15. At 38 paid trips the total is $125.40. At 39 it is $128.70. For an eligible student who already holds the required TTC post-secondary photo ID, the pass becomes cheaper on that 39th trip. The comparison assumes adult pay-as-you-go fares and leaves out the cost of obtaining the ID."
            ],
            [
                "A bus and subway can be one paid trip",
                "The TTC introduced monthly fare capping on September 1. With the same eligible card or device, rides after 47 paid trips in a calendar month are free. A tap within the two-hour transfer window does not start another paid trip. Using a physical bank card on Monday and the phone version on Tuesday splits the count even when both draw on the same account."
            ],
            [
                "Try the calculation for your timetable",
                "Three campus days a week for four weeks gives 24 paid trips if each journey home starts a new fare. At the adult rate that is $79.20. Five days a week on the same assumptions gives 40 trips and $132. Count placement days, work shifts and reading week before buying a pass. Students who qualify for a youth fare should use their own fare in this calculation."
            ]
        ],
        "sectionSources": [
            [
                1
            ],
            [
                2
            ],
            [
                1,
                2
            ]
        ],
        "sources": [
            {
                "publisher": "Toronto Transit Commission",
                "title": "Back to school on the TTC, September 4, 2026",
                "url": "https://www.ttc.ca/news/2026/September/Back-to-school-on-the-TTC"
            },
            {
                "publisher": "Toronto Transit Commission",
                "title": "Monthly fare capping and how transfers count",
                "url": "https://www.ttc.ca/riding-the-ttc/Updates/TTC-monthly-fare-capping"
            }
        ],
        "comments": [
            {
                "author": "Ari",
                "message": "My Monday trip has a bus, a subway and another bus. I just counted it as three fares in my spreadsheet. Time to redo that whole column."
            },
            {
                "author": "Nico",
                "message": "The pass works for me during placement. In a month with reading week I’d rather keep the cash for groceries and pay as I ride."
            },
            {
                "author": "Lou",
                "message": "I want fare-free transit for students. I’d take that demand to a TTC board meeting. Getting to a required placement is part of getting an education."
            },
            {
                "author": "Dani",
                "message": "I tap my watch on the way in and my card on the way home. That little detail about the cap is the bit I needed."
            }
        ]
    },
    {
        "id": 7,
        "views": 756,
        "title": "At Centennial, one questionnaire opens the search for bursaries",
        "category": "Financial Stress",
        "byline": "Campus guide · December 14, 2026",
        "summary": "The college's award finder matches registered students with opportunities. There is a second step when an award opens.",
        "image": "Assets/news/pexels-34655393.jpg",
        "imageAlt": "A student writes notes at a library table.",
        "photoCredit": {
            "author": "Murad Khan",
            "url": "https://www.pexels.com/photo/student-writing-notes-in-a-library-setting-34655393/",
            "license": "https://www.pexels.com/license/"
        },
        "sections": [
            [
                "Start with the expense you need to cover",
                "A required piece of equipment can be affordable over a semester and still be out of reach the week a course starts. Centennial lists bursaries for educational and living costs during study. It also offers scholarships tied to achievements such as academic or extracurricular work. Both forms of support can reduce what a student needs to borrow. Each award carries its own conditions."
            ],
            [
                "How the college finds a match",
                "Registered students can complete the Scholarships and Bursaries Finder through Financial Services in myCentennial. The college asks students to complete the questionnaire at least once each academic year. It uses those answers to identify eligible opportunities and sends notices to the student’s myCentennial email address. Someone waiting for news in a personal inbox could miss the invitation."
            ],
            [
                "Turn the match into an application",
                "When an email arrives, open the award listing and check its requirements and closing date. The questionnaire gives access to opportunities. An application for the individual award still has to be submitted when it opens. For an expense due this week, bring the invoice and due date to Financial Aid and ask about timing before counting a potential award toward the bill."
            ]
        ],
        "sectionSources": [
            [
                1
            ],
            [
                1
            ],
            [
                1
            ]
        ],
        "sources": [
            {
                "publisher": "Centennial College",
                "title": "Scholarship and bursary frequently asked questions",
                "url": "https://www.centennialcollege.ca/financial-aid/frequently-asked-questions"
            }
        ],
        "comments": [
            {
                "author": "Mo",
                "message": "My kit is due in week one. The first thing I want on a bursary listing is the day the money could actually reach me."
            },
            {
                "author": "Pip",
                "message": "I was watching my personal email. Guess which inbox has about forty unread campus messages."
            },
            {
                "author": "Zee",
                "message": "I'm tired of writing a better hardship story than the next student. I’d rather see a basic equipment grant for everyone in a program that requires a kit."
            },
            {
                "author": "Cam",
                "message": "I'd keep a hardship fund too. Two people can need the same kit and have very different amounts left after rent."
            }
        ]
    },
    {
        "id": 8,
        "views": 632,
        "title": "A winter funding date for U of T Scarborough students",
        "category": "Changes in Educational Plans",
        "byline": "Campus funding calendar · December 14, 2026",
        "summary": "For eligible Ontario students, February 18 is the final winter 2027 UTAPS application date. A separate UTSC grant has its own calendar.",
        "image": "Assets/news/pexels-6281016.jpg",
        "imageAlt": "Two students work together at a library table with a laptop and books.",
        "photoCredit": {
            "author": "Yaroslav Shuraev",
            "url": "https://www.pexels.com/photo/students-studying-at-the-library-6281016/",
            "license": "https://www.pexels.com/license/"
        },
        "sections": [
            [
                "What happens when aid leaves a gap?",
                "A student may have enough money to register and still be short by the time winter classes start. The University of Toronto Advanced Planning for Students program (UTAPS) compares allowable study and living costs with the resources the university expects a student to have. Eligible students with a remaining gap may receive a grant. The university makes its own assessment, so a student’s budget estimate is a starting point."
            ],
            [
                "Two dates for Ontario applicants",
                "For 2026-27, Ontario students enrolled only in winter can apply through Need Navigator. U of T recommends January 26, 2027 for eligible applicants seeking an early-February payment. February 18 is the final date and corresponds to an early-March payment if approved. The registrar also lists those winter dates for Ontario students enrolled in both fall and winter. Applicants funded by another province or territory should check their separate schedule."
            ],
            [
                "A second application at UTSC",
                "UTSC also accepts applications for its own U of T Grant. Its registrar lists January 11 to March 26, 2027 for winter-only applications, and says a UTAPS application is required before the campus grant can be assessed. If rent is due February 1, a possible March payment belongs in a different column of the budget. Take both dates to a financial aid appointment and explain when the cash shortfall begins."
            ]
        ],
        "sectionSources": [
            [
                1
            ],
            [
                1
            ],
            [
                2,
                1
            ]
        ],
        "sources": [
            {
                "publisher": "University of Toronto Registrar",
                "title": "UTAPS eligibility, assessment and deadlines",
                "url": "https://www.registrar.utoronto.ca/financial-aid-awards/utaps/"
            },
            {
                "publisher": "UTSC Office of the Registrar",
                "title": "U of T bursaries and grants",
                "url": "https://utsc.utoronto.ca/registrar/u-t-bursary-grants"
            }
        ],
        "comments": [
            {
                "author": "Jo",
                "message": "February 1 is the date on my rent transfer. An early-March payment could keep me in school and I’d still need a plan for February."
            },
            {
                "author": "Mel",
                "message": "Could we get both grant calendars in the same email? I nearly wrote down the campus grant deadline for the UTAPS application."
            },
            {
                "author": "Sal",
                "message": "I'd rather our student union push for bridge funding than run another budgeting workshop. I know exactly how much I’m short and for how long."
            },
            {
                "author": "Remy",
                "message": "I was about to give up my winter place. I’m taking those two dates to financial aid first. I want to know what happens if the decision comes after my fee is due."
            }
        ]
    }
];
