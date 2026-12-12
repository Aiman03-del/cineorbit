/**
 * Original CineOrbit Journal articles. All text is written for this site —
 * nothing is copied from elsewhere, and no streaming availability is
 * claimed for any specific title: availability varies by country and
 * changes often, so the advice stays general.
 */

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  minutes: number;
  intro: string[];
  sections: ArticleSection[];
  outro: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "how-to-pick-a-movie-when-you-cant-decide",
    title: "How to Pick a Movie When You Can't Decide",
    excerpt:
      "You have two hours free, a hundred options, and somehow you spend forty minutes choosing. Here is a simple way to decide faster — and enjoy the film more.",
    date: "December 6, 2026",
    minutes: 4,
    intro: [
      "Everyone knows the feeling. You sit down to watch something, open a streaming app, and start scrolling. Half an hour later you have seen a hundred posters, read a dozen descriptions, and watched nothing at all. The evening is half gone before the film even starts.",
      "The problem is rarely a lack of good films. The problem is too many choices and no clear way to narrow them down. A few small rules can fix that — and they make the film you do pick feel better, because you chose it on purpose instead of by accident.",
    ],
    sections: [
      {
        heading: "Set a time limit before you start",
        paragraphs: [
          "Give yourself ten minutes to choose, and no more. Set a timer on your phone if it helps. When the timer ends, you watch whatever is at the top of your shortlist. A deadline sounds harsh for a relaxing evening, but it works: most of the stress of choosing comes from the feeling that the search could go on forever. A limit ends it.",
        ],
      },
      {
        heading: "Pick the mood first, not the title",
        paragraphs: [
          "Ask one simple question before you look at any title: how do I want to feel after this film? Light and cheerful? Thrilled? Moved? Curious? A mood is much easier to name than a title, and it cuts the list down fast. If you want something light, every heavy drama leaves the list at once. If you want a good cry, the comedies go. Start with the feeling and the title follows.",
        ],
      },
      {
        heading: "Use the ten-minute rule",
        paragraphs: [
          "Still stuck between two or three options? Watch the first ten minutes of each. Not the trailer — the actual film. Trailers are adverts; they can make a dull film look exciting and an exciting film look dull. Ten real minutes tells you far more: the pace, the tone, the acting, whether you actually care what happens next. Keep the one that pulls you in and stop second-guessing the rest.",
        ],
      },
      {
        heading: "Let someone else choose sometimes",
        paragraphs: [
          "When it is your turn to pick every time, choosing becomes a chore. Take turns with the people you watch with, or let a friend recommend one film and commit to it without checking reviews first. A recommendation from someone who knows your taste is worth more than a hundred anonymous ratings. And if the film is not great, you still shared an evening — which was the point anyway.",
        ],
        bullets: [
          "Keep a shared list: when anyone hears about a good film, add it on the spot.",
          "One person picks, the others agree not to veto — no re-opening the debate.",
          "If a film does not work after twenty minutes, stop it. Life is too short for a film nobody enjoys.",
        ],
      },
    ],
    outro:
      "Choosing a film should take minutes, not the whole evening. Pick a mood, set a limit, trust the first ten minutes — and remember that a good enough film watched with the right people beats the perfect film you never started.",
  },
  {
    slug: "5-ways-to-make-movie-night-better",
    title: "5 Ways to Make Movie Night Better",
    excerpt:
      "A great movie night is not about a bigger TV. It is about the small things — light, sound, snacks, and the people next to you. Five simple upgrades that cost almost nothing.",
    date: "December 6, 2026",
    minutes: 4,
    intro: [
      "Two people can watch the same film in the same room and have completely different evenings. One of them is checking their phone, the room is bright, the sound is tinny, and nobody really settles in. The other has made the room dark, the snacks ready, and the phones away — and the film feels twice as good.",
      "Movie night is a small ritual, and rituals work because of the details. Here are five simple things that make a real difference, none of which need new equipment.",
    ],
    sections: [
      {
        heading: "1. Make the room dark",
        paragraphs: [
          "This is the cheapest upgrade there is. Turn off the overhead lights, close the curtains, and let the screen be the brightest thing in the room. A dark room does two things: it makes the picture look better, and it tells your brain that this is an event, not background noise. Even a lamp in the corner is enough to flatten the image and break the spell.",
        ],
      },
      {
        heading: "2. Put the phones away — all of them",
        paragraphs: [
          "One glowing screen in a dark room pulls every eye in it. Agree on a simple rule before the film starts: phones face down, on silent, in another spot in the room. Checking a message can wait two hours. The film cannot wait — every scene you half-watch is a scene you will have to ask about later, and that ruins it for everyone else too.",
        ],
      },
      {
        heading: "3. Get the sound right",
        paragraphs: [
          "You do not need a home cinema. You need the volume set before the film starts and the dialogue clear. If you are watching on a laptop or a small TV, sit closer and use headphones or a small speaker if you have one. Bad sound makes people lose the thread of the story long before bad picture does — if you cannot hear what was said, you stop caring what happens next.",
        ],
      },
      {
        heading: "4. Prepare the snacks before you press play",
        paragraphs: [
          "Nothing breaks a good scene like someone getting up to make popcorn in the middle of it. Get everything ready first: drinks poured, snacks in bowls, everything within reach. It takes five minutes and it means nobody has to pause, nobody misses anything, and the film runs from start to finish the way it was meant to.",
        ],
      },
      {
        heading: "5. Leave ten minutes to talk after",
        paragraphs: [
          "The film does not end when the credits roll. Some of the best parts of movie night are the ten minutes after: the favourite scene, the part nobody understood, the argument about the ending. Do not rush to the next thing. A short chat turns a film you watched into a film you remember — and it is usually what makes people want to do it again next week.",
        ],
      },
    ],
    outro:
      "None of this costs money. It costs a little attention before the film starts — and it pays back with an evening that actually feels like an evening, instead of two hours that slipped past.",
  },
  {
    slug: "new-to-anime-where-to-start",
    title: "New to Anime? Where to Start",
    excerpt:
      "Anime is not one genre — it is a whole medium, from quiet dramas to space epics. If you have never watched any, here is a friendly way in that does not overwhelm you.",
    date: "December 6, 2026",
    minutes: 5,
    intro: [
      "If you have never watched anime, the sheer amount of it can feel intimidating. Thousands of series, films, strange titles, and fans who all insist you start with their favourite. So here is the good news: you do not need to know any of that. You only need one good first experience.",
      "The biggest misunderstanding about anime is that it is a single genre. It is not. Anime is a way of making films and shows, and inside it there is almost every kind of story: romance, mystery, science fiction, history, sport, horror, and quiet films about everyday life. The trick is to start with the kind of story you already like.",
    ],
    sections: [
      {
        heading: "Start with a film, not a series",
        paragraphs: [
          "A series asks for hours of your time before you know whether you like it. A film asks for two. Start with a single, self-contained film and you will know by the end of the evening whether anime is for you. The films of Studio Ghibli are the classic starting point for a reason: stories like Spirited Away or My Neighbor Totoro are gentle, beautiful, and easy to follow even if you have never seen anime before. If you prefer romance and a touch of fantasy, Your Name is another widely loved first film.",
          "One good film gives you a taste of what the medium can do. After that, you can decide what to explore next — instead of drowning in a list of a hundred series.",
        ],
      },
      {
        heading: "Match it to what you already enjoy",
        paragraphs: [
          "Like thrillers and mysteries? There are anime built entirely around a clever puzzle. Like sports? There are beloved series about volleyball, football, and boxing that treat the game seriously. Like science fiction? Anime has some of the most ambitious science-fiction stories ever drawn. The point is simple: do not start with whatever is most popular. Start with the genre you already love, in a new form.",
        ],
      },
      {
        heading: "Subtitles or dub? Try both",
        paragraphs: [
          "Most anime is made in Japanese, so you will choose between subtitles and an English dub. Neither choice is wrong. Subtitles keep the original voices and the acting exactly as the creators intended. A good dub lets you watch the picture without reading. Try ten minutes of each for your first film and pick whichever feels more comfortable — the story matters more than the method.",
        ],
      },
      {
        heading: "Watch it legally",
        paragraphs: [
          "Anime is easy to find on official platforms now, and the catalogues keep growing. Legal streaming supports the studios and the artists who make the work, the picture quality is far better than a random upload, and you do not have to worry about what else might be hiding in a shady download. If a title is not available where you live, check back later — licences change, and new seasons bring older titles with them.",
        ],
        bullets: [
          "One film first — then a short series of twelve or thirteen episodes.",
          "Ask a friend who watches anime for one recommendation, not ten.",
          "Give a series three episodes before you judge it; the first episode is often just the setup.",
        ],
      },
    ],
    outro:
      "You do not need to become an anime fan overnight. Watch one good film, see how it feels, and let your taste lead from there. The medium is huge — but your first step only has to be one evening long.",
  },
  {
    slug: "how-to-watch-movies-legally-online",
    title: "How to Watch Movies Legally Online",
    excerpt:
      "Between subscriptions, rentals, and free services, there are more legal ways to watch films than ever. Here is how the options work — and how to avoid the sites that are not worth the risk.",
    date: "December 6, 2026",
    minutes: 5,
    intro: [
      "Ten years ago, watching a film online legally usually meant one thing: a single subscription. Today the picture is much richer — subscriptions, pay-per-film rentals, free services supported by adverts, and even public libraries. But with more choice comes more confusion: which service has the film you want, and how much will it cost?",
      "This guide explains the main legal ways to watch films online, in plain terms, so you can pick the option that fits your budget instead of paying for five services you barely use.",
    ],
    sections: [
      {
        heading: "Subscriptions: pay monthly, watch a lot",
        paragraphs: [
          "A subscription gives you unlimited access to a service's catalogue for a monthly fee. It is the best deal if you watch several films or series every week — but it only makes sense if the service actually has the things you want to watch. Before paying, browse the catalogue and count how many titles you would genuinely watch. One subscription you use every week is worth more than three you open once a month. And remember: the catalogue is different in every country, so a film your friend watches abroad may not be available where you live.",
        ],
      },
      {
        heading: "Rentals: pay once, watch one film",
        paragraphs: [
          "Renting is the simplest option for a single film. You pay a small fee, usually for a 48-hour viewing window, and you watch it once. It is perfect for new releases and for films that are not on any subscription you have. If you only watch one or two films a month, renting can easily be cheaper than a subscription — do the maths before you sign up for anything.",
        ],
      },
      {
        heading: "Free, ad-supported services",
        paragraphs: [
          "Several legal services offer films for free, supported by adverts. The catalogues are smaller and older than the big subscription services, but they are real and legal, and the price is hard to argue with. Some public broadcasters and libraries also offer free streaming to their members. Check what is available in your own country first — free services vary the most by region.",
        ],
      },
      {
        heading: "Why pirated sites are not worth it",
        paragraphs: [
          "It is tempting to use a site that offers everything for free. But those sites come with real costs of their own. The video quality is often poor, the subtitles are wrong, and the pages are full of aggressive adverts and pop-ups. Worse, pirated sites are one of the most common ways people pick up malware — a fake play button can install something nasty on your device before the film even starts. And the people who made the film get nothing, which means fewer films like it get made.",
          "If a film is not available legally where you live, the honest answer is to wait. Licences change, films move between services, and a title that is missing today often appears somewhere legitimate within a few months.",
        ],
        bullets: [
          "Check where a film is streaming before you pay for a new subscription.",
          "One subscription at a time: finish what you want there, then switch if needed.",
          "Never download a film from a site you do not recognise — if it looks too good to be true, it is.",
        ],
      },
    ],
    outro:
      "Legal watching is not about spending more money. It is about spending it on the right option for how you actually watch — and knowing that the film you are enjoying is the real film, in good quality, supporting the people who made it.",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
