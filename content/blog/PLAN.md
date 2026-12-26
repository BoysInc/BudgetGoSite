# BudgetGo blog: content plan and workflow

## Workflow

1. **Draft.** Write the post to `content/blog/<slug>.html` with `status: draft`,
   then run `python3 scripts/build_blog.py`. Drafts build to `blog/<slug>.html`
   with `noindex` and are left out of the blog index, categories, feed, sitemap
   and llms.txt.
2. **Review.** Preview at `http://127.0.0.1:4174/blog/<slug>.html`
   (start the server with `start-preview.command` or `python3 dev_server.py`).
3. **Publish (only after approval).** Set `status: published`, set `published`
   (and `updated`) to the publish date, run the build again, then commit with
   `feat(blog): publish <short title>` and push.

Never commit or push a draft. Mark the topic below as done (`[x]`) with its slug once published.

## Standards (what top budgeting-app blogs do)

- **Pick topics from live search demand.** Before each post, check what people are searching
  right now: Google autocomplete for budgeting seed terms (e.g. "how to budget", "how much to spend on",
  "budgeting app", "how to save money on"), seasonal and news-driven money searches, and what ranks on
  page one. Prefer a timely, high-intent keyword the backlog doesn't cover yet; otherwise use the backlog.
  Note the target keyword and the evidence for it when sending a draft for review.
- **Tune for the keywords people actually type.** Put the primary keyword in the H1, SEO title, description
  and first paragraph. Work 3–6 related long-tail phrases from autocomplete and "People also ask" into
  H2s and FAQ questions in natural wording (e.g. "how much to spend on X per month", "X for beginners",
  "X with the math"). No keyword stuffing, and no outside statistics without a linked reputable source.
- **Daily cadence.** One new draft per day, chosen from that day's search demand, never published
  without approval. The draft report lists the keyword, the search evidence and the preview URL.
- **Search intent first.** One clear target keyword per post, in the H1, the SEO title,
  the description and the first paragraph. Titles promise something concrete:
  "(With the Math)", "(With a 2026 Example)", "Explained", "Step by Step".
- **Answer early.** A "Key takeaways" box at the top, short sections under clear H2s,
  and a 2–4 question FAQ at the end. Aim for 900–1,600 words.
- **Show the product.** Use BudgetGo phone mockups from `src/images/app-live/mockup-*.webp`
  in `<figure class="article-figure">` blocks. Competitors rarely show their app.
- **Cover images: free licence, premium look.** Every cover must match the post's topic and season (a
  Christmas post gets gifts or a festive scene, not a generic shopping shot). Use only photos that are free
  for commercial use with no attribution required: Pexels, Unsplash (not Unsplash+), or Pixabay.
  Check the licence on the photo's own page before downloading, and never use Unsplash+, Shutterstock
  or Getty previews.
  - *Search:* use specific phrases ("wrapped christmas gifts warm table", "budget planner notebook coffee",
    "grocery receipt kitchen counter") and sort by most downloaded or newest.
  - *Pick:* landscape orientation, at least 1600px wide, one clear subject, natural light, soft muted or
    warm colours, space around the subject so it crops well to a wide cover. Skip logos, readable brand
    names, "SALE" signs, watermarks, stock-looking smiles at cameras, and cluttered scenes.
  - *Save:* compress to about 150-300 KB (JPG or WebP, around 1600px wide) into `src/images/life/editorial/`,
    use a descriptive filename, and add an entry (file, photographer, source URL, licence) to
    `src/images/life/editorial/credits.json`.
  - *Front matter:* set `cover` and write a plain, specific `cover_alt` that describes the photo.
- **Link internally.** Link each post to 2+ other posts, plus the relevant guide or homepage section.
- **One `<!-- cta -->`** after the second or third H2. The template adds the end CTA, author box and related posts.
- **Accurate claims only.** Check every product claim against `llms.txt`, `index.html` and `AGENTS.md`.
  BudgetGo supports one active budget at a time, or tracking with no budget. No invented
  statistics, testimonials or ratings. Cite a reputable source for any outside figure.
- **Voice.** Plain, friendly, confident. Short sentences. No hype.
- **Never say "iPhone".** Don't describe BudgetGo as an iPhone app or write "on iPhone" anywhere in posts, titles, descriptions or alt text.

## Categories

`inside-budgetgo`, `budgeting`, `spending`, `saving`

## Topic backlog (work top to bottom)

### Inside BudgetGo (feature deep dives)
- [x] how-budgetgo-insight-stories-work
- [x] how-budgetgo-categorizes-transactions
- [x] ways-to-add-spending-to-budgetgo
- [x] safe-to-spend-and-spending-forecast: "Safe to Spend: How BudgetGo Forecasts the Rest of Your Month"
- [x] track-subscriptions-and-recurring-bills: "How BudgetGo Finds Your Subscriptions and Bills Before They Hit"
- [x] track-apple-pay-spending-automatically: "How to Track Apple Pay Spending Automatically"
- [x] track-spending-from-bank-sms-alerts: "Turn Bank SMS Alerts Into a Spending Tracker (Apple Shortcuts Guide)"
- [x] import-bank-statement-pdf-csv: "How to Import a Bank Statement (PDF, CSV or Excel) Into a Budget App"
- [x] voice-expense-tracking: "Voice Expense Tracking: Log Spending by Just Saying It"
- [x] cash-flow-explained: "Cash Flow, Explained: Money In vs Money Out (With an Example)"
- [x] top-merchants-where-your-money-goes: "Your Top Merchants Say More About Your Budget Than Your Categories"
- [x] end-of-period-budget-review: "The 5-Minute End-of-Month Budget Review"
- [x] budget-or-just-track: "Should You Set a Budget or Just Track Your Spending?"
- [x] budgetgo-privacy-ai: "How BudgetGo Uses AI Without Selling Your Data"

### Budgeting
- [x] 50-30-20-rule
- [x] zero-based-budgeting: "Zero-Based Budgeting, Explained (With a Monthly Example)"
- [x] how-to-make-a-budget: "How to Make a Budget From Scratch in 5 Steps"
- [ ] envelope-budgeting-digital: "Envelope Budgeting, Without the Envelopes"
- [ ] pay-yourself-first: "Pay Yourself First: How It Works and How Much to Save"
- [ ] budget-for-irregular-income: "How to Budget With an Irregular Income"
- [ ] budget-for-couples: "How to Budget as a Couple Without Fighting About Money"
- [ ] monthly-budget-categories: "The Budget Categories You Actually Need (and the Ones You Don't)"
- [x] new-year-budget-2027: "How to Make a New Year Budget for 2027 (With the Math)"
- [x] holiday-budget: "How to Make a Holiday Budget (With an Example)"
- [x] how-much-to-spend-on-christmas: "How Much Should You Spend on Christmas Gifts? (With the Math)"

### Spending
- [x] how-to-track-spending
- [ ] lifestyle-creep: "Lifestyle Creep: What It Is and How to Spot It in Your Spending"
- [x] how-much-to-spend-on-groceries: "How Much Should You Spend on Groceries? (With the Math)"
- [x] how-much-to-spend-on-eating-out: "How Much Should You Spend on Eating Out? (With the Math)"
- [x] impulse-spending: "How to Stop Impulse Spending Without Feeling Deprived (With the Math)"
- [ ] coffee-and-small-purchases: "The Real Cost of Small Daily Purchases"
- [x] how-much-to-spend-on-black-friday: "How Much Should You Spend on Black Friday? (With a Budget Example)"
- [x] how-much-does-thanksgiving-dinner-cost: "How Much Does Thanksgiving Dinner Cost? (Budget Per Person, With the Math)"
- [x] holiday-tipping-guide: "Holiday Tipping Guide: Who to Tip and How Much (With the Math)"
- [x] how-to-avoid-holiday-debt: "How to Avoid Holiday Debt This Year (With a Worked Example)"
- [x] how-to-stop-overspending: "How to Stop Overspending Every Month (With the Math)"
- [ ] weekly-money-check-in: "The Weekly Money Check-In That Takes 5 Minutes"

### Saving
- [x] find-and-cancel-subscriptions
- [ ] emergency-fund-how-much: "How Much Should Be in Your Emergency Fund?"
- [ ] sinking-funds: "Sinking Funds: How to Save for Big Expenses Without Stress"
- [ ] save-money-on-a-tight-budget: "How to Save Money on a Tight Budget: 12 Ideas That Work"
- [ ] how-much-of-paycheck-to-save: "How Much of Your Paycheck Should You Save?"
- [x] how-to-save-money-for-christmas: "How to Save Money for Christmas in 6 Weeks (With the Math)"
- [x] how-to-save-money-on-heating-bill: "How to Save Money on Your Heating Bill This Winter (With the Math)"
- [x] no-spend-challenge: "How to Do a No-Spend Challenge (and Make It Stick)"

### Comparisons (high intent; verify competitor facts on their official sites the same day)
- [ ] best-budgeting-apps: "The Best Budgeting Apps, Compared"
- [ ] budgetgo-vs-ynab: "BudgetGo vs YNAB: Which Budgeting App Fits You?"
- [ ] budgetgo-vs-copilot-money
- [ ] budgetgo-vs-monarch-money
- [ ] budgetgo-vs-rocket-money
