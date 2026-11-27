export const CONTACT = {
  email: "rex@getclientaccess.com",
  phone: "209-914-5021",
  tel: "tel:+12099145021",
  mailto: "mailto:rex@getclientaccess.com?subject=Sales%20conversation%20with%20Rex",
};

export const services = [
  { id: "assessment", title: "Sales assessment", line: "Find the real cause before fixing anything.", body: "Rex interviews your managers and salespeople about strategy, obstacles, recruiting, planning, coaching, training, feedback, metrics, resources and motivation. Where their answers don't match is usually where the problem is.", out: ["A clear diagnosis", "Whether it's the people or the conditions", "A short list of what to fix first"] },
  { id: "training", title: "Custom sales training", line: "Built around how your customers buy.", body: "Training follows your buyers' steps, the actions that move each step forward and the few skills that matter most. Rex uses your examples and role-plays and teaches alongside your experienced people.", out: ["Reps buy in because it's their world", "Skills tied to real buying steps", "No borrowed scripts"] },
  { id: "coaching", title: "Strategic and in-field coaching", line: "Work on live deals and real calls.", body: "Strategic coaching works through an account or deal using a buying and selling roadmap. Tactical coaching means Rex sits in on live calls, in person or virtual, then debriefs and role-plays the one skill to change next time.", out: ["Help when managers are stretched thin", "Feedback from calls Rex observed", "A model your managers keep using"] },
  { id: "smos", title: "Lean Sales Management Operating System", line: "Routines that keep a team organized.", body: "A short set of weekly, quarterly and annual routines for planning, coaching, pipeline, performance and hiring. Rex builds it with the people who will run it and ties it to revenue.", out: ["Clear expectations for reps and managers", "Only what's essential", "A direct line to revenue"] },
  { id: "forecasting", title: "Buyer-aligned forecasting and pipeline", line: "Forecast on what buyers have actually done.", body: "Rex maps how your customers buy, lines up your sales steps with it and sets milestones based on buyer actions. Your pipeline then shows the count and dollar value at each step, and conversion rates get sharper over time.", out: ["Milestones based on buyer action", "Honest pipeline reviews", "Forecasts that improve with history"] },
];

export const approach = [
  { k: "Assess", d: "Interviews, call observation and a look at how your customers buy. You and Rex agree on what's holding results back." },
  { k: "Plan", d: "Pick one or two changes that matter most, are simple to do and will pay off fastest. Not twelve at once." },
  { k: "Develop", d: "Rex builds the training, coaching and routines with your people, using your deals and your buyers." },
  { k: "Reinforce", d: "Observed calls, debriefs and manager routines keep the new habits going after the workshop ends." },
];

// Used for absolute social-preview and sitemap URLs. Set NEXT_PUBLIC_SITE_URL at build time if the live domain differs.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://getclientaccess.com";

// Preview deployments (Vercel previews, Render pull request previews) and builds with NEXT_PUBLIC_STAGING=1 get noindex on every page and a robots.txt that blocks crawlers.
export const IS_STAGING = process.env.NEXT_PUBLIC_STAGING === "1" || process.env.VERCEL_ENV === "preview" || process.env.IS_PULL_REQUEST === "true";

// Social preview for one page. Next replaces openGraph wholesale on child pages, so the image goes in every time.
export const pageOg = (title, description, url) => ({
  openGraph: { siteName: "Get Client Access", type: "website", locale: "en_US", title, description, url, images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
});
