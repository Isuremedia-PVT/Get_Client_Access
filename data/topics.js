export const categories = ["Selling skills", "Value & differentiation", "Management systems", "Team & leadership"];

export const topics = [
  {
    slug: "close-rates",
    n: 1,
    short: "Close rates",
    question: "Do your salespeople have a problem closing?",
    category: "Selling skills",
    symptom: "Reps present early, proposals go out and deals stall.",
    issue: [
      { kind: "p", text: "If close rates feel too low, the cause is often upstream of the close. Many salespeople ask a few qualifying questions and then jump in with a solution. How are they supposed to know when it is time to present?" },
    ],
    principle: [
      { kind: "p", text: "Don't present until the prospect has done two things:" },
      { kind: "ol", items: ["Recognized there is a serious need.", "Stated that they are ready to make a change."] },
    ],
    practice: [
      { kind: "h", text: "Run a focused close-rate meeting" },
      { kind: "ol", items: [
        "Open with a specific, measurable objective, for example: \"As a result of today's meeting, we want to move our close rate from X% to Y%.\"",
        "Ask the team what prevents them from closing more deals. Write every answer down.",
        "Offer one more possibility: \"Sometimes we don't close because we don't qualify well enough and we jump in with solutions too soon. Has that happened to any of you?\"",
        "Explain the two conditions above, and tell them today is about practicing the questions that earn the right to present.",
        "Pair people up: one salesperson, one prospect. Give the salesperson 5 to 10 minutes to ask questions.",
        "If they start presenting too soon, stop the role-play and ask: \"What do you not have yet? Has your prospect acknowledged a serious need? Have they said they're ready to change?\"",
        "Rotate pairs so everyone practices.",
      ] },
      { kind: "p", text: "Then check it in the real world by observing calls, in person or virtual. When reps follow this process consistently, close rates move." },
    ],
    service: "Observed in-field coaching",
  },
  {
    slug: "urgency-to-buy",
    n: 2,
    short: "Urgency to buy",
    question: "Can your salespeople establish prospect urgency to buy?",
    category: "Selling skills",
    symptom: "Prospects agree it's a good idea, then do nothing.",
    issue: [
      { kind: "p", text: "Salespeople often say customers have too many options and no reason to buy now. HubSpot research found 42% of salespeople name this as a concern." },
    ],
    principle: [
      { kind: "p", text: "Urgency doesn't come from discounts, promotions or campaigns. It comes from the questions salespeople ask." },
      { kind: "p", text: "People buy for logical and emotional reasons, but in the end they have to feel that something needs to change. Most prospects lack urgency because they haven't worked through how serious it is to stay with the status quo. Good questions help them do that work themselves." },
    ],
    practice: [
      { kind: "ol", items: [
        "Ask your team: why do people buy, logic or emotion?",
        "Acknowledge that logic plays a part, but people have to feel how serious their issues are before they will act.",
        "Ask how they can help prospects judge whether an issue is serious enough to change. Watch for answers about telling instead of asking. Would you want someone telling you how serious your problems are, or helping you explore them?",
        "Brainstorm questions together. Teach the pattern: first find an area of concern, then go deeper until the prospect decides for themselves whether it's serious enough to act on.",
      ] },
    ],
    service: "Custom sales training",
  },
  {
    slug: "commodity-trap",
    n: 3,
    short: "Commodity trap",
    question: "Do your customers think you're a commodity?",
    category: "Value & differentiation",
    symptom: "Every conversation ends up being about price.",
    issue: [
      { kind: "p", text: "Customers say what you offer is about the same as your competitors, and use that to push on price." },
    ],
    principle: [
      { kind: "p", text: "Sometimes buyers treat you as a commodity on purpose. Often they simply don't understand the value you create, and sometimes your own salespeople can't explain how you're different. Fix that with a Signature Program: a short, practiced description of the value you bring." },
    ],
    practice: [
      { kind: "ol", items: [
        "Hold a brainstorming session with your salespeople.",
        "Define your ideal customer in demographic and psychographic terms.",
        "List every problem you solve for that customer.",
        "List every product and service that solves those problems.",
        "Group your solutions into the four or five areas they naturally fall into.",
        "Wordsmith a short paragraph describing the value you bring. That's your Signature Program.",
        "Role-play until everyone can describe it naturally in 20 to 25 seconds.",
      ] },
    ],
    service: "Custom sales training",
  },
  {
    slug: "roi-case",
    n: 4,
    short: "Making the ROI case",
    question: "Can your salespeople make an effective ROI case virtually?",
    category: "Value & differentiation",
    symptom: "Reps explain features well, finances poorly.",
    issue: [
      { kind: "p", text: "In a large RAIN Group buyer survey, only 16% of buyers said sellers are very effective at making the ROI case when selling virtually." },
    ],
    principle: [
      { kind: "p", text: "Salespeople are usually good at explaining what a product does. Fewer can explain how it affects the customer financially, often because nobody taught them, or because they think in terms of functionality." },
    ],
    practice: [
      { kind: "p", text: "This works well as a virtual team session. Build a four-column worksheet:" },
      { kind: "table", head: ["Increase revenue", "Decrease costs", "Accelerate cash flow", "Reduce risk"], rows: [["How do we help customers sell more?", "Where do we take cost out?", "How do we speed up cash?", "What exposure do we lower?"]] },
      { kind: "ol", items: [
        "Brainstorm three or four ways you help customers in each column.",
        "Quantify each example wherever you can.",
        "Discuss when and how to use each example in a conversation.",
        "Role-play sales conversations where each salesperson uses one example from every column.",
      ] },
    ],
    service: "Custom sales training",
  },
  {
    slug: "disorganized-salespeople",
    n: 5,
    short: "Disorganized salespeople",
    question: "Are your salespeople disorganized?",
    category: "Management systems",
    symptom: "Good in front of customers, chaotic everywhere else.",
    issue: [
      { kind: "p", text: "Some salespeople are strong in front of a client but move from one thing to the next without a plan. Deals get lost because there's no systematic way to follow up, prioritize or decide the next step." },
    ],
    principle: [
      { kind: "p", text: "A Sales Management Operating System changes that. It's a custom, systematic process made up of the routine activities, tools and management disciplines you use to execute your sales strategy." },
    ],
    practice: [
      { kind: "h", text: "What the system can cover" },
      { kind: "ul", items: ["Sales planning", "Coaching", "Forecasting and pipeline management", "Performance management", "Recruiting and selection"] },
      { kind: "h", text: "What it should define" },
      { kind: "ul", items: [
        "What sales managers do weekly, quarterly and annually in each area.",
        "What salespeople are expected to do, for example how they keep the pipeline full and the forecast accurate.",
      ] },
      { kind: "h", text: "Guidelines" },
      { kind: "ul", items: [
        "Keep it lean. Only include what is essential. Too few items beats too many; add more as needs appear.",
        "Build it with the people who will run it, including senior salespeople who can help sell it to the team.",
        "Give everything a line of sight to more revenue for salespeople and managers, so it never feels like paperwork for senior management.",
      ] },
      { kind: "p", text: "It takes more than one session to build, and it's worth it. Expect more organized salespeople working a plan, current and accurate forecasts, better hires and managers who coach better." },
    ],
    service: "Sales Management Operating Systems",
  },
  {
    slug: "referrals",
    n: 6,
    short: "Referrals",
    question: "Do your salespeople struggle to get referrals?",
    category: "Selling skills",
    symptom: "Everyone agrees referrals work. Nobody has a system.",
    issue: [
      { kind: "p", text: "Referrals are the most effective way to build a business, yet most salespeople don't know how to ask for them and have no program for finding them." },
    ],
    principle: [
      { kind: "p", text: "Give every salesperson a simple, repeatable tool: the 20/30 Networking List." },
    ],
    practice: [
      { kind: "table", head: ["20 target companies", "Decision-makers there", "Where the information came from"], rows: [["Companies you want access to", "Names from websites, search and company resources", "The contact or source for each"]] },
      { kind: "p", text: "Below the table, list 30 people you know: business contacts, coworkers, your doctor, your attorney, anyone. Take the list to each of them and ask:" },
      { kind: "ol", items: [
        "Do you know any of the people on this list?",
        "Do you know anyone who works at these companies?",
        "Do you know anyone in this industry?",
        "Do you know anyone who might know someone on this list?",
        "How could you help me make contact with this person?",
      ] },
    ],
    service: "Strategic coaching",
  },
  {
    slug: "right-salespeople",
    n: 7,
    short: "The right people",
    question: "Do you have the right salespeople?",
    category: "Team & leadership",
    symptom: "Months spent trying to save someone who still leaves.",
    issue: [
      { kind: "p", text: "Do some salespeople look frustrated doing a job they aren't suited for? Have you spent months trying to rescue someone, only to let them go anyway?" },
    ],
    principle: [
      { kind: "p", text: "A Sales Assessment shows whether you have the right people, or the right people in the wrong conditions." },
    ],
    practice: [
      { kind: "p", text: "Interview both management and salespeople, asking similar questions of each, so you can see where their views differ. Cover:" },
      { kind: "ul", items: [
        "Strategic drivers and priorities",
        "Barriers, obstacles and opportunities",
        "Sales management standards: recruiting, selection and job assignment, sales planning, management and coaching, training and development, feedback systems, goal setting and performance metrics, resources and motivation",
      ] },
      { kind: "p", text: "The gaps tell you which situation you're in:" },
      { kind: "ul", items: [
        "The right people, not adequately trained.",
        "The right people, with the wrong expectations about the job.",
        "The right people, not being coached.",
        "Expectations, resources, coaching and help are all in place, and they still aren't succeeding. Now it's time to make changes.",
      ] },
    ],
    service: "Sales assessment",
  },
  {
    slug: "virtual-needs-discovery",
    n: 8,
    short: "Virtual needs discovery",
    question: "What prevents your salespeople from leading a thorough needs discovery virtually?",
    category: "Selling skills",
    symptom: "Video calls stay on the surface.",
    issue: [
      { kind: "p", text: "RAIN Group reported that only 26% of buyers believe sellers are skilled at leading a thorough needs discovery virtually." },
    ],
    principle: [
      { kind: "p", text: "Needs fall into two categories: emotional and logical. Even in B2B, buying involves both. Are your salespeople asking questions that reach the customer's complete concerns?" },
    ],
    practice: [
      { kind: "p", text: "Coach the deeper question. First find an area of concern, then ask how it affects the business overall, how it's measured, what happens if it isn't resolved and how it affects the prospect personally." },
      { kind: "p", text: "Don't jump to a solution at the first need. As with close rates, nothing gets presented until the prospect has recognized a serious need and said they're ready to change." },
      { kind: "p", text: "Then build a discovery model around the three or four areas where you solve problems, brainstorm questions for each and practice them in role-plays:" },
      { kind: "table", head: ["Prospect concern", "Questions to ask", "How we add value", "Demonstration", "Information needed"], rows: [["1.", "", "", "", ""], ["2.", "", "", "", ""], ["3.", "", "", "", ""], ["4.", "", "", "", ""]] },
    ],
    service: "Custom sales training",
  },
  {
    slug: "forecast-accuracy",
    n: 9,
    short: "Forecast accuracy",
    question: "Trouble with forecasts?",
    category: "Management systems",
    symptom: "The forecast reflects hope more than buyer action.",
    issue: [
      { kind: "p", text: "Most heads of sales struggle to get accurate forecasts." },
    ],
    principle: [
      { kind: "p", text: "Forecasts are usually built on where we think we are in our sales process. It's more accurate to count how many deals are at each step of the customer's buying process." },
    ],
    practice: [
      { kind: "ol", items: [
        "Map the steps most of your buyers go through when they purchase, even for long relationships with multiple buying opportunities.",
        "Build sales steps that align with how customers buy: who is involved, what they need to do, what resources they have.",
        "Set a milestone for each buying step that represents an action taken by the buyer.",
        "Use those milestones as your forecast. Report how many customers sit at each step and the dollar volume at each.",
      ] },
      { kind: "p", text: "Over time you'll learn how often customers move from one step to the next, and your forecast becomes far more accurate." },
    ],
    service: "Buyer-aligned forecasting",
  },
  {
    slug: "call-objectives",
    n: 10,
    short: "Call objectives",
    question: "Do your salespeople set good call objectives?",
    category: "Selling skills",
    symptom: "Calls end pleasantly, with nothing decided.",
    issue: [
      { kind: "quote", text: "Alice asks the Cheshire Cat which road to take. The cat asks, \"Where do you want to go?\" Alice says, \"I don't know.\" The cat responds, \"Then it really doesn't matter which road you take, does it?\"" },
      { kind: "p", text: "Many salespeople struggle because they don't know where they want a call to go." },
    ],
    principle: [
      { kind: "p", text: "Use SMART objectives, modified for selling. Every call, including planning and project calls, needs a sales objective." },
    ],
    practice: [
      { kind: "ul", items: [
        "Specific: is it crystal clear what should happen?",
        "Measurable: how will we know we achieved it?",
        "Action-oriented for the customer: what do we want to see the prospect do or hear them say?",
        "Realistic: is this the highest objective that is still realistic?",
        "Time-bound: will it happen on this call or later?",
      ] },
      { kind: "p", text: "Expect them to struggle with the first item, is it Specific? They'll naturally describe what they will do. Practice together until every objective describes what the prospect will do or say." },
    ],
    service: "Strategic coaching",
  },
  {
    slug: "manager-coaching",
    n: 11,
    short: "Manager coaching",
    question: "Do your sales managers struggle to coach effectively?",
    category: "Team & leadership",
    symptom: "Coaching happens when there's time, which is rarely.",
    issue: [
      { kind: "p", text: "Industry research links coaching with lower rep attrition (ExecVision), higher win rates (CSO Insights) and reps who consistently exceed quota (Forbes). Yet many managers don't have a reliable way to do it." },
    ],
    principle: [
      { kind: "p", text: "Decide what type of coaching is needed, then use a consistent model." },
    ],
    practice: [
      { kind: "h", text: "Strategic coaching" },
      { kind: "p", text: "Coaching a rep on an account or a deal. It can happen by phone, video or in person, and it's about winning the account. A consistent deal form and a buying/selling roadmap make each activity needed to win visible." },
      { kind: "h", text: "Tactical coaching" },
      { kind: "p", text: "Coaching selling skills. It can only be done by observing a real call. How did they open? What did they ask? Did they find a real need or a surface need? Did they present too soon? Did they close for the next step?" },
      { kind: "h", text: "After the observed call" },
      { kind: "ol", items: [
        "Ask the rep what went well.",
        "Tell them what you saw them do well.",
        "Ask what they would do differently next time.",
        "Offer your suggestions.",
        "Role-play the call, focused on the one skill to improve.",
      ] },
    ],
    service: "Strategic and tactical coaching",
  },
  {
    slug: "organizational-change",
    n: 12,
    short: "Making change stick",
    question: "Why is organizational change so hard?",
    category: "Team & leadership",
    symptom: "New initiatives fade within a quarter.",
    issue: [
      { kind: "p", text: "Organizational change takes a long time and is hard to sustain." },
    ],
    principle: [
      { kind: "p", text: "Focus. Focus. Focus." },
    ],
    practice: [
      { kind: "ul", items: [
        "Change one or two things, not everything. But really change them: set expectations, communicate, reinforce and hold people accountable. Then take on the next one or two.",
        "Involve the right people. As one leader put it to a room of managers each defending their own program: the best programs are developed by those who have to implement them.",
        "Choose the right things: usually a mix of what's quickest to cash, simplest to do, possible soonest and most important to the organization.",
      ] },
    ],
    service: "Reinforcement",
  },
  {
    slug: "bad-attitudes",
    n: 13,
    short: "Attitude problems",
    question: "Do some of your salespeople have bad attitudes?",
    category: "Team & leadership",
    symptom: "You can't tell if it's the person, the job or something else.",
    issue: [
      { kind: "p", text: "Addressing a bad attitude is tricky. Is it really attitude? Is something in the workplace causing it? Is it something at home?" },
    ],
    principle: [
      { kind: "p", text: "Use a consistent diagnostic model to think the problem through before you act." },
    ],
    practice: [
      { kind: "ol", items: [
        "Set clear expectations about the job: what must be accomplished and how. They exist no matter who holds the role.",
        "Ask whether the salesperson understands the expectations and is on board. Keep giving and getting feedback, including how well you're supporting them.",
        "Make sure they have every resource they need.",
        "Train them, based on observing them in real sales situations.",
        "Only then decide whether they're in the right role. If not, consider a different responsibility.",
      ] },
      { kind: "p", text: "Many attitude problems are coaching problems and respond to these steps. Some are deeper issues a manager can't and shouldn't try to solve; those may call for professional counseling rather than coaching." },
    ],
    service: "Sales assessment",
  },
  {
    slug: "off-the-shelf-training",
    n: 14,
    short: "Off-the-shelf training",
    question: "Is off-the-shelf sales training not working?",
    category: "Value & differentiation",
    symptom: "The course was fine. Nothing changed.",
    issue: [
      { kind: "p", text: "Packaged training often isn't quite right for your situation, or your salespeople never really accept it." },
    ],
    principle: [
      { kind: "p", text: "Custom training fits your needs, reflects how your customers actually buy and earns greater acceptance from your team." },
    ],
    practice: [
      { kind: "ol", items: [
        "List the steps your buyers go through: where they start, what comes next, who they involve at each stage.",
        "Define the ideal salesperson action for each buyer step, the action that moves the buyer to the next stage.",
        "Identify the skills needed to carry out each action well.",
        "Pick the few most important skills and build training around them with examples, role-plays and experiential exercises. Let seasoned salespeople teach and supply the examples.",
      ] },
    ],
    service: "Custom sales training",
  },
  {
    slug: "calling-too-low",
    n: 15,
    short: "Calling too low",
    question: "Are your salespeople stuck calling too low?",
    category: "Value & differentiation",
    symptom: "Reps are liked by users, unknown to executives.",
    issue: [
      { kind: "p", text: "Some salespeople get stuck at a low level in a prospect company because they don't know how to talk at a higher level." },
    ],
    principle: [
      { kind: "p", text: "Use a model that addresses different levels of customer need, so they can move up the conversation." },
    ],
    practice: [
      { kind: "table", head: ["Level", "What the conversation is about"], rows: [
        ["Financial", "How your offer improves the customer's financial outcomes."],
        ["Process", "How it improves the customer's operations and processes."],
        ["Application", "What the product or service is, does and how it functions."],
        ["Product knowledge", "Truly understanding what you sell. Not every salesperson does."],
      ] },
      { kind: "p", text: "Meet with your salespeople and ask them to describe each level in the specific words they would use with a customer. The gaps show you where to coach." },
    ],
    service: "Strategic coaching",
  },
];

export const getTopic = (slug) => topics.find((t) => t.slug === slug);
