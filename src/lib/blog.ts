import photographySetImg from "@/assets/photography-set.jpg";
import productFilmImg from "@/assets/product-film.jpg";
import droneAerialImg from "@/assets/drone-aerial.jpg";
import heroProductionImg from "@/assets/hero-production.jpg";
import testimonialSetImg from "@/assets/testimonial-set.jpg";
import industrialFilmImg from "@/assets/industrial-film.jpg";

export type BlogBlock =
  { type: "p"; text: string } | { type: "h2"; text: string } | { type: "quote"; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  blocks: BlogBlock[];
}

// Newest first: posts[0] is the featured post on /blog.
export const posts: BlogPost[] = [
  {
    slug: "your-contact-form-is-where-the-job-gets-lost",
    title: "Your Contact Form Is Where the Job Gets Lost",
    date: "2026-11-09",
    dateLabel: "November 9, 2026",
    readTime: "3 min read",
    excerpt:
      "Most small business websites lose leads at the contact form, not the homepage. What to cut, what to say, and a two-minute test you can run today.",
    image: photographySetImg,
    imageAlt: "Photographer shooting a model in a red dress in a studio",
    blocks: [
      {
        type: "p",
        text: "Most small business websites don't lose jobs on the homepage. They lose them one step later, on the contact form, and nobody notices, because a lost lead doesn't show up anywhere.",
      },
      {
        type: "p",
        text: "It's the first thing we look at when we review a site. The pages look fine. The ads bring people in. Then the visitor hits a form with nine fields, a dropdown asking how they heard about you, and a button that says \"Submit.\" Some of them fill it out. Plenty don't, and they call the next business on the list.",
      },
      { type: "h2", text: "Ask for less" },
      {
        type: "p",
        text: "Every field you add is a reason to leave. On a phone, every extra field also means more scrolling and more typing with one thumb. For most service businesses, you need three things to call someone back: a name, a phone number or email, and what they need. Address, budget, timeline, best time to call: ask all of that on the call, once the person already feels heard.",
      },
      {
        type: "p",
        text: "If a field is there because someone wanted it \"for the CRM,\" that's an internal problem showing up on your customer's screen.",
      },
      { type: "h2", text: "Tell them what happens next" },
      {
        type: "p",
        text: "A button that says \"Submit\" tells the visitor nothing. \"Get my quote\" or \"Request a callback\" tells them what they're getting. After they press it, the page should say exactly what happens: who will reach out, how, and roughly when. Then keep that promise. Send a short confirmation email too, from an address someone actually reads. It reassures the customer and gives them an easy way to add a detail they forgot. A form that disappears into silence teaches people not to trust the next one.",
      },
      { type: "h2", text: "Speed beats design" },
      {
        type: "p",
        text: "The best form in the world doesn't help if the reply comes two days later. By then the customer has booked someone else. The businesses that win online are rarely the ones with the fanciest site. They're the ones who answer first.",
      },
      {
        type: "p",
        text: "You don't need new software to fix this. You need one person whose job is to check new inquiries several times a day, and a short reply ready to send. If you can't answer quickly, say so on the confirmation page and give a real time. \"We'll call you by 3 PM\" beats \"We'll be in touch\" every time.",
      },
      { type: "h2", text: "Test it yourself, today" },
      {
        type: "p",
        text: "Open your website on your phone. Find the contact form. Fill it out with your own details and press the button. Then wait and see what happens.",
      },
      {
        type: "p",
        text: "Most owners have never done this. When they do, they often find something broken: a form that sends to an old email address, a confirmation page that never loads, a phone field that rejects dashes. Each one is a job you paid to attract and then turned away at the door.",
      },
      {
        type: "p",
        text: "Fix the form before you spend another dollar sending people to it.",
      },
    ],
  },
  {
    slug: "your-reviews-are-doing-the-selling",
    title: "Your Reviews Are Doing the Selling Before You Ever Pick Up the Phone",
    date: "2026-10-29",
    dateLabel: "October 29, 2026",
    readTime: "3 min read",
    excerpt:
      "Most customers read your reviews before they ever call. A thin or stale review profile loses jobs you never knew about. Four fixes that cost nothing.",
    image: industrialFilmImg,
    imageAlt: "Camera operator filming inside a large industrial facility",
    blocks: [
      {
        type: "p",
        text: "I watch this happen every week. A business owner tells me the phones are slow, and then we look at what a customer sees before calling. Twelve reviews, the newest from eight months ago, and two unanswered complaints sitting right at the top. The customer never calls. The owner never knows they lost the job, because the loss happened silently, on a phone screen, before any conversation.",
      },
      { type: "h2", text: "Ask at the moment it went well" },
      {
        type: "p",
        text: "The best time to ask for a review is right after you delivered, when the customer is happy and the job is fresh. Not next quarter, not in a newsletter. A short personal message with one link beats a printed card every time. Make it one tap, not a scavenger hunt. If a customer has to create an account or figure out which platform you mean, you have already lost them.",
      },
      { type: "h2", text: "Fresh reviews beat a pile of old ones" },
      {
        type: "p",
        text: "A business with 200 reviews from three years ago looks less alive than a business with 40 reviews from the last three months. Search engines and customers both read recency as proof you are still doing good work. A steady trickle, two or three a week, does more for your profile than a one-time push ever will. Put the ask into the normal closeout routine so it happens without anyone remembering to do it.",
      },
      { type: "h2", text: "Answer every review, especially the bad ones" },
      {
        type: "p",
        text: "Your reply is not really for the person who wrote the review. It is for the fifty people reading it afterward. A short, human reply to a complaint does more selling than a page of five-star praise. Own what went wrong, say what you changed, and take the fix offline. Never argue in public, and never post a canned response. Readers can tell the difference in one sentence, and they judge you for it.",
      },
      { type: "h2", text: "Never buy reviews, and never trade for them" },
      {
        type: "p",
        text: "Paid reviews get flagged, removed, and sometimes they take your profile down with them. Incentives that require a positive review break platform rules too. The honest shortcut is simpler: do good work, ask the happy customers, and fix the problems the unhappy ones name. One handled complaint on your profile is worth more than ten perfect reviews nobody quite believes.",
      },
      {
        type: "quote",
        text: "Your reviews are your storefront now. Customers walk past it long before they walk through your door.",
      },
      {
        type: "p",
        text: "Start this week: pick twenty recent customers, send each one a personal ask with a single link, and reply to every review you have not answered yet. That is a full reputation program, and it costs nothing but twenty minutes of follow-through.",
      },
    ],
  },
  {
    slug: "your-email-list-is-your-highest-roi-channel",
    title: "Your Email List Is Your Highest-ROI Channel. You're Treating It Like a Chore.",
    date: "2026-10-15",
    dateLabel: "October 15, 2026",
    readTime: "3 min read",
    excerpt:
      "Email returns more per dollar than any ad channel, yet most businesses mail their list once a quarter and call it done. Four fixes.",
    image: testimonialSetImg,
    imageAlt: "Film crew recording an interview with a business owner in a modern office",
    blocks: [
      {
        type: "p",
        text: "I ask a lot of business owners the same question: how many email addresses do you have from past customers? The usual answers are a shrug, or a spreadsheet nobody has opened since 2022. Then I ask what it costs them to reach those same customers again, and the answer is always the same: they pay Google or Meta for the privilege of renting back attention they already earned once.",
      },
      { type: "h2", text: "Collect emails like rent is due" },
      {
        type: "p",
        text: "Every invoice, every quote, every appointment: that's an email address the business earned and should keep. Add a simple signup on the website and the checkout or intake process, and the list grows on its own. A list of 500 real past customers is worth more than 5,000 followers, because followers belong to the platform and customers belong to you.",
      },
      { type: "h2", text: "Mail monthly at minimum" },
      {
        type: "p",
        text: "The businesses that get value from email send it on a schedule, not when they remember. Once a month, minimum. Not a designed masterpiece: a short note with one useful thing and one offer. Consistency beats production value every time. The list forgets businesses that disappear for six months, and re-welcoming a cold list is twice the work.",
      },
      { type: "h2", text: "Automate the three emails that do the work" },
      {
        type: "p",
        text: "You don't need a drip campaign with 40 steps. You need three automations: a welcome email for new signups, a follow-up for quotes that went quiet, and a check-in for customers who haven't bought in a while. These three run in the background and quietly recover revenue that marketing spend can't touch. I've seen the quote follow-up alone close a quarter of deals that would otherwise die.",
      },
      { type: "h2", text: "Write like a person, not a brand" },
      {
        type: "p",
        text: "Plain text from a real name beats a designed template from a logo. Short subject lines beat clever ones. One clear offer beats five. The inboxes that win are the ones that read like they came from a person who knows what they're talking about, because they did.",
      },
      {
        type: "quote",
        text: "You don't own your followers. You own your list. Treat it like the asset it is.",
      },
      {
        type: "p",
        text: "Start this week: export every customer email you can find into one list, send one useful note, and set up the quote follow-up. That's a marketing channel with zero ad spend, and it's the one your competitors keep ignoring.",
      },
    ],
  },
  {
    slug: "your-homepage-has-8-seconds",
    title: "Your Homepage Has 8 Seconds. Here's What It's Wasting Them On.",
    date: "2026-10-01",
    dateLabel: "October 1, 2026",
    readTime: "3 min read",
    excerpt:
      "Most homepages fail the eight-second test: a visitor can't say what you do, who it's for, or what to do next. Four fixes, in order of impact.",
    image: heroProductionImg,
    imageAlt: "Silhouetted film crew operating a cinema camera with lighting in a modern building",
    blocks: [
      {
        type: "p",
        text: "I look at a lot of small-business homepages. Most of them fail the same test: I land, I give it eight seconds, and I still can't tell you what the business does, who it's for, or what I'm supposed to do next. That is not a design problem. It's a clarity problem, and it costs real calls every week.",
      },
      { type: "h2", text: "Say what you do in one line" },
      {
        type: "p",
        text: "Your headline should finish this sentence: we help ___ do ___. If a stranger can't fill in those blanks from your headline alone, the headline is decoration. Cute doesn't convert. Clear converts. Rewrite it until a twelve-year-old gets it.",
      },
      { type: "h2", text: "One action, not five" },
      {
        type: "p",
        text: "Call now, book a demo, get a quote, read our story, follow us. Every extra button on the page halves the odds a visitor clicks any of them. Pick the one action that makes you money and make it the only loud button on the page. Everything else can live in the footer.",
      },
      { type: "h2", text: "Proof before promises" },
      {
        type: "p",
        text: "Visitors believe your customers before they believe you. Reviews, real numbers, client names: move them up. A homepage that opens with three paragraphs about how great you are is a homepage people leave. Open with proof and they stay for the paragraphs.",
      },
      { type: "h2", text: "Speed is a feature" },
      {
        type: "p",
        text: "Every extra second of load time bleeds visitors. Compress the images, kill the auto-playing slider, drop the widgets nobody uses. This is unglamorous work, and it converts better than a redesign.",
      },
      {
        type: "quote",
        text: "If a stranger can't explain your business after eight seconds on your homepage, your homepage can't either.",
      },
      {
        type: "p",
        text: "Run the test this week. Show your homepage to someone outside the business for eight seconds, then ask them what you do and what they'd click. Their answer is your to-do list.",
      },
    ],
  },
  {
    slug: "local-seo-map-pack",
    title: "Local SEO: the 5 Things That Actually Move You Up the Map Pack",
    date: "2026-10-01",
    dateLabel: "October 1, 2026",
    readTime: "3 min read",
    excerpt:
      "Everyone wants the top of the map pack. Few want to do the unglamorous work that gets you there. Five things, in order of impact.",
    image: droneAerialImg,
    imageAlt: "Aerial view of a town and the surrounding area",
    blocks: [
      {
        type: "p",
        text: "Everyone wants the top of the map pack. Few want to do the unglamorous work that gets you there. Here are the five things that actually move the needle, in order of impact.",
      },
      { type: "h2", text: "1. Complete your Google Business Profile, fully" },
      {
        type: "p",
        text: "Every field. Every service. Real photos, not stock. Hours that are actually correct. Most profiles we audit are 60 percent done. Google rewards the complete ones.",
      },
      { type: "h2", text: "2. Get reviews, and answer every one" },
      {
        type: "p",
        text: "Review count and recency are ranking factors, full stop. Ask every happy customer. Then reply to all of them, good and bad. A business that answers reviews looks alive, and Google notices.",
      },
      { type: "h2", text: "3. Keep your name, address, and phone identical everywhere" },
      {
        type: "p",
        text: "Yelp, Facebook, directories, your own site: the exact same formatting. Inconsistencies confuse Google and cost you positions. This is boring work. It matters.",
      },
      { type: "h2", text: "4. Add local content to your site" },
      {
        type: "p",
        text: "Pages and posts that mention your actual service areas. Not keyword stuffing. Real content about real places you serve. A Berks County business should sound like a Berks County business.",
      },
      { type: "h2", text: "5. Post on your profile weekly" },
      {
        type: "p",
        text: "Google Business posts are free visibility most businesses ignore. An update, an offer, a photo. Weekly. It signals the business is active, and active businesses rank.",
      },
      {
        type: "p",
        text: "None of this is exotic. That is the point. The map pack goes to businesses that do the basics completely, while competitors do them halfway.",
      },
    ],
  },
  {
    slug: "your-ads-are-fine-your-creative-is-the-problem",
    title: "Your Ads Are Fine. Your Creative Is the Problem.",
    date: "2026-10-01",
    dateLabel: "October 1, 2026",
    readTime: "2 min read",
    excerpt:
      "We audit ad accounts every week. Targeting is fine. Budget is fine. The ads themselves are tired. Here is the fix nobody wants to hear.",
    image: productFilmImg,
    imageAlt: "Cinema camera filming a product for an advertising campaign",
    blocks: [
      {
        type: "p",
        text: "We audit ad accounts every week, and the pattern never changes. Targeting is fine. Budget is fine. The ads themselves are tired: same video for four months, same hook, same thumbnail. Then the client asks why ROAS dropped, as if the audience owes them attention forever.",
      },
      { type: "h2", text: "Creative has a shelf life" },
      {
        type: "p",
        text: "On Meta and TikTok, an ad peaks in two to four weeks, then fatigue sets in. Costs climb, click-through drops, and no budget increase fixes it. The only fix is new creative. This is not a theory. It is the most consistent pattern in every account we touch.",
      },
      { type: "h2", text: "Refresh the hook, not just the footage" },
      {
        type: "p",
        text: "A refresh does not mean reshooting everything. A new opening three seconds. A new angle on the same offer. A customer clip cut differently. Small changes, big effect. We keep a running bench of hooks so there is always something fresh ready to test.",
      },
      { type: "h2", text: "Test like you mean it" },
      {
        type: "p",
        text: "Run the new creative against the old. Kill what loses. Scale what wins. Repeat monthly. That loop is the entire job, and most businesses never run it because nobody is making the creative.",
      },
      {
        type: "quote",
        text: "Your targeting did not break. Your audience just got bored.",
      },
      {
        type: "p",
        text: "If your ROAS slid and nothing else changed, start with creative. It is almost always creative.",
      },
    ],
  },
  {
    slug: "what-a-1500-marketing-retainer-should-include",
    title: "What a $1,500/Month Marketing Retainer Should Actually Include",
    date: "2026-10-01",
    dateLabel: "October 1, 2026",
    readTime: "2 min read",
    excerpt:
      "Most $1,500 retainers buy a logo on a slide deck and a monthly report nobody reads. Here is what that money should actually get you.",
    image: photographySetImg,
    imageAlt: "Creative team reviewing campaign work in a studio",
    blocks: [
      {
        type: "p",
        text: "We see the same thing when we take over accounts: a small business paying $1,500 a month, getting a monthly PDF and a prayer. That is not a retainer. That is a subscription to busywork. Here is what $1,500 should actually buy.",
      },
      { type: "h2", text: "A strategy you can point at" },
      {
        type: "p",
        text: "You should get a written 90-day roadmap: what we are doing, why, and what number it is supposed to move. If your agency cannot show you that document, you do not have a strategy. You have a vendor.",
      },
      { type: "h2", text: "Fresh creative every month" },
      {
        type: "p",
        text: "Ads die without new creative. Your retainer should include new hooks, new angles, new formats every month. Not one video in January running until June. We shoot, cut, and refresh creative inside the retainer, because stale creative is the number one reason ROAS slides.",
      },
      { type: "h2", text: "Hands in the accounts, weekly" },
      {
        type: "p",
        text: "Someone should be inside your Meta, Google, TikTok, and LinkedIn accounts every week: watching ROAS, killing losers, scaling winners. Plus a live dashboard so you can see the numbers yourself anytime, without waiting for a report.",
      },
      {
        type: "quote",
        text: "If you cannot see what your retainer bought you last month, it bought you nothing.",
      },
      {
        type: "p",
        text: "That is the bar. One point of contact, a live dashboard, fresh creative monthly, and a plan in writing. Anything less and the $1,500 is a donation.",
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}
