import type { Prompt } from "@/features/prompts/types";

import { letter } from "./format";

/* General Training Task 1. The first lines are the situation, the last one leads to the three points. */

export const LETTERS: Prompt[] = [
  letter(
    "hotel-noise",
    "formal",
    "world",
    ["A noisy hotel", "কোলাহলের hotel"],
    [
      "You stayed at a hotel last week, and you could not sleep because of building work next to your room.\nWrite a letter to the manager of the hotel. In your letter",
      "গত সপ্তাহে একটা hotel-এ ছিলেন, পাশের ঘরে নির্মাণকাজের জন্য ঘুমাতে পারেননি। Hotel-এর manager-কে চিঠি লিখুন।",
    ],
    ["say when you stayed and which room you had", "explain how the noise affected your stay", "say what you would like the hotel to do"],
    "Dear Sir or Madam,",
    [
      [
        8,
        `Dear Sir or Madam,

I am writing to complain about my stay at the Lakeview Hotel from 10 to 13 November, when I was given Room 214 on the second floor.

On my first morning I was woken at half past six by drilling in the next room. It went on until the early evening and was repeated on both of the following days. I had chosen your hotel because I was giving a presentation at a conference and needed somewhere quiet to prepare. Instead, I had to work in a café, and I arrived at the conference tired and poorly prepared. When I asked at the front desk for another room, I was told that the hotel was full. Nobody had mentioned the building work when I booked.

I believe that guests should be informed of such work in advance. I would therefore like you to refund at least half of the £240 that I paid. I would also suggest putting a notice on your website until the repairs are finished.

I look forward to hearing from you within two weeks.

Yours faithfully,
Farhana Karim`,
        "Every point has its own paragraph and is extended with facts. The tone stays firm and polite, and the request is exact: half of £240.",
        "প্রতিটা কথার নিজের paragraph, তথ্য দিয়ে বাড়ানো। সুর শুরু থেকে শেষ দৃঢ় কিন্তু ভদ্র, আর দাবি স্পষ্ট: £240-এর অর্ধেক।",
      ],
      [
        6,
        `Dear Sir or Madam,

I am writing because I have a problem with your hotel. I stayed there last week from Monday to Thursday and my room number was 214.

In the morning there was a lot of noise because workers was building something near my room. They started very early, I think at 6.30, and I could not sleep. It was also noisy in the afternoon, so I could not rest. I was very tired every day and my holiday was not good. I told the man in the reception but he said there is no other room. This is not right because I paid a lot of money for the room.

I would like that you give me some money back, because the service was bad. Also you should tell the guests about the noise before they come. Then they can choose another hotel if they want.

Please write me soon and tell me what you will do about this problem. I am waiting for your answer.

Yours faithfully,
Farhana Karim`,
        "All three points are there and the purpose is clear, but \"some money back\" is vague. There are several slips: \"workers was\", \"I would like that you give\", \"write me\".",
        "তিনটা কথাই আছে, উদ্দেশ্যও পরিষ্কার, কিন্তু \"some money back\" অস্পষ্ট। কয়েকটা ভুল: \"workers was\", \"I would like that you give\", \"write me\"।",
      ],
    ],
  ),
  letter(
    "wrong-laptop",
    "formal",
    "business",
    ["The wrong order", "ভুল জিনিস এসেছে"],
    [
      "You ordered a laptop from an online shop. When it arrived, it was not the one that you had paid for.\nWrite a letter to the customer service department. In your letter",
      "Online দোকান থেকে laptop order করেছিলেন। এসেছে অন্যটা। Customer service-এ চিঠি লিখুন।",
    ],
    ["give details of your order", "describe what was wrong with the laptop that you received", "say how you want the shop to solve the problem"],
    "Dear Sir or Madam,",
  ),
  letter(
    "evening-course",
    "formal",
    "education",
    ["Asking about a course", "Course সম্পর্কে জানতে চাওয়া"],
    [
      "You would like to take an evening course at a local college, but you need more information first.\nWrite a letter to the college. In your letter",
      "স্থানীয় college-এ একটা সান্ধ্য course করতে চান, আগে কিছু জানা দরকার। College-কে চিঠি লিখুন।",
    ],
    ["say which course you are interested in and why", "describe your experience in this subject", "ask for the information that you need"],
    "Dear Sir or Madam,",
    [
      [
        8,
        `Dear Sir or Madam,

I am writing to ask about your evening course in web design, which begins in March according to your website. I work in a small family business that sells furniture, and I would like to build an online shop for it myself instead of paying a company to do so.

I am not a complete beginner. Two years ago I followed a free course on the internet, and since then I have looked after a simple website for my local cricket club. However, I have never learnt how to take payments online or how to make a page work well on a phone, and I understand that both are part of your course.

Before I apply, there are three things I would like to know. Could you tell me how many hours of homework are expected each week? Is it possible to miss a lesson when I am travelling for work, and to watch it later? Finally, do you offer the option of paying the fee in two parts?

Thank you for your help. I look forward to your reply.

Yours faithfully,
Imran Hossain`,
        "The purpose is clear in the first sentence. Each point has a paragraph, and the questions are exact and polite.",
        "প্রথম sentence-এই উদ্দেশ্য পরিষ্কার। প্রতিটা কথার একটা paragraph, প্রশ্নগুলো নির্দিষ্ট আর ভদ্র।",
      ],
    ],
  ),
  letter(
    "bus-route",
    "formal",
    "transport",
    ["A bus that will stop running", "বন্ধ হতে যাওয়া bus"],
    [
      "You have read that the bus service in your area will end next month.\nWrite a letter to the town council. In your letter",
      "পড়েছেন, আগামী মাসে আপনার এলাকার bus বন্ধ হবে। শহর council-কে চিঠি লিখুন।",
    ],
    ["explain how you use the bus", "describe how the change will affect people in the area", "suggest what the council could do instead"],
    "Dear Sir or Madam,",
  ),
  letter(
    "lost-bag-train",
    "formal",
    "transport",
    ["A bag left on a train", "Train-এ ফেলে আসা ব্যাগ"],
    [
      "You left a bag on a train yesterday evening.\nWrite a letter to the lost property office of the railway company. In your letter",
      "গতকাল সন্ধ্যায় train-এ ব্যাগ ফেলে এসেছেন। রেল company-র হারানো জিনিসের অফিসে চিঠি লিখুন।",
    ],
    ["give details of your journey", "describe the bag and what was in it", "say how the office can return it to you"],
    "Dear Sir or Madam,",
  ),
  letter(
    "sports-centre",
    "formal",
    "free_time",
    ["Problems at a sports centre", "Sports centre-এর সমস্যা"],
    [
      "You are a member of a sports centre, and you are not happy with some changes there.\nWrite a letter to the manager. In your letter",
      "আপনি একটা sports centre-এর সদস্য, সেখানকার কিছু পরিবর্তনে খুশি নন। Manager-কে চিঠি লিখুন।",
    ],
    ["say how long you have been a member and what you do there", "explain which changes you do not like and why", "suggest how the centre could improve things"],
    "Dear Sir or Madam,",
  ),
  letter(
    "landlord-heating",
    "semi_formal",
    "home",
    ["A broken heater", "নষ্ট heater"],
    [
      "You live in a rented flat. The heating has stopped working, and it is winter.\nWrite a letter to your landlord, Mr Collins. In your letter",
      "ভাড়া flat-এ থাকেন। শীতে heating নষ্ট হয়ে গেছে। বাড়িওয়ালা Mr Collins-কে চিঠি লিখুন।",
    ],
    ["describe the problem and say when it began", "explain how it affects you and the people you live with", "ask for what you want Mr Collins to do"],
    "Dear Mr Collins,",
    [
      [
        8,
        `Dear Mr Collins,

I hope you are well. I am writing to let you know that the heating in the flat at 18 Mill Road has not been working since last Friday. The radiators stay cold even when I turn the control up to the highest setting, and the boiler makes a loud knocking noise every few minutes.

As you can imagine, this is making life rather difficult. The temperature in the living room was only twelve degrees this morning. My mother, who is seventy-four, is staying with us until the end of the month, and I am worried about her health. We have borrowed a small electric heater from a neighbour, but it can only warm one room, and it will make our electricity bill much higher.

Could you please send somebody to look at the boiler, if possible before the weekend? I work from home on Thursdays and Fridays, so I can let the engineer in at any time. If the repair is going to take longer, I would be grateful if you could lend us two more heaters in the meantime.

Many thanks for your help.

Yours sincerely,
Rafiq Ahmed`,
        "Friendly but respectful, which is right for a landlord. Every point is extended with exact details, and the request says what, when and how.",
        "বন্ধুসুলভ কিন্তু সম্মানজনক, বাড়িওয়ালার জন্য ঠিক সুর। প্রতিটা কথা নির্দিষ্ট তথ্যে বাড়ানো, আর অনুরোধে আছে কী, কখন, কীভাবে।",
      ],
    ],
  ),
  letter(
    "manager-training",
    "semi_formal",
    "work",
    ["Time off for a course", "Course-এর জন্য ছুটি"],
    [
      "You would like to take a two-week training course that could help you in your job.\nWrite a letter to your manager, Mrs Lee. In your letter",
      "কাজে লাগবে এমন দুই সপ্তাহের একটা training নিতে চান। Manager Mrs Lee-কে চিঠি লিখুন।",
    ],
    ["describe the course", "explain how it would help you and the company", "say how your work could be done while you are away"],
    "Dear Mrs Lee,",
  ),
  letter(
    "neighbour-party",
    "semi_formal",
    "people",
    ["A party next door", "পাশের বাসায় party"],
    [
      "You are planning a family party at home next month, and it may be noisy.\nWrite a letter to your neighbour, Mr Grant, whom you do not know well. In your letter",
      "আগামী মাসে বাসায় পারিবারিক অনুষ্ঠান, শব্দ হতে পারে। তেমন চেনা নন এমন প্রতিবেশী Mr Grant-কে চিঠি লিখুন।",
    ],
    ["tell him about the party and when it will be", "explain what you will do to keep the noise down", "invite him to come"],
    "Dear Mr Grant,",
  ),
  letter(
    "teacher-thanks",
    "semi_formal",
    "education",
    ["Thanking a teacher", "শিক্ষককে ধন্যবাদ"],
    [
      "You have just got a job, and a former teacher helped you to get it.\nWrite a letter to your teacher, Ms Rahman. In your letter",
      "সদ্য চাকরি পেয়েছেন, পুরোনো এক শিক্ষক সাহায্য করেছিলেন। শিক্ষক Ms Rahman-কে চিঠি লিখুন।",
    ],
    ["thank her for her help", "describe your new job", "offer to do something for her students"],
    "Dear Ms Rahman,",
  ),
  letter(
    "friend-visit",
    "personal",
    "world",
    ["A friend who is coming to stay", "বেড়াতে আসছে এমন বন্ধু"],
    [
      "A friend from another country is going to visit you for the first time next month.\nWrite a letter to your friend. In your letter",
      "অন্য দেশের এক বন্ধু আগামী মাসে প্রথমবার আপনার কাছে আসছে। বন্ধুকে চিঠি লিখুন।",
    ],
    ["say how happy you are about the visit", "tell your friend what the weather will be like and what to bring", "suggest some things that you could do together"],
    "Dear Anna,",
    [
      [
        8,
        `Dear Anna,

I nearly jumped off my chair when I read your message! I can't believe you're finally coming to Dhaka, after all those years of promises. Mum has already started planning the meals, so I hope you'll arrive hungry.

November is a great time to visit. It's sunny and dry, about 28 degrees during the day, and the evenings are pleasantly cool. You won't need much: light cotton clothes, a thin jacket for the evenings, and really comfortable shoes, because we're going to walk a lot. Don't forget something for mosquito bites. And please bring a few pictures of your family. Everyone here wants to see them.

I've got lots of ideas for the two weeks. First we could spend a couple of days in the old town and eat far too much street food. After that, how about taking the night boat to the south? You sleep on the river and wake up in a completely different world. If there's time, I'd love to show you the tea gardens as well.

Let me know your flight number, and I'll be at the airport.

Lots of love,
Sadia`,
        "It sounds like a real friend: short forms, jokes, questions. All three points are there, each with lively details.",
        "সত্যিকারের বন্ধুর মতো শোনায়: সংক্ষিপ্ত রূপ, মজা, প্রশ্ন। তিনটা কথাই আছে, প্রতিটায় প্রাণবন্ত তথ্য।",
      ],
    ],
  ),
  letter(
    "sorry-wedding",
    "personal",
    "people",
    ["Missing a wedding", "বিয়েতে যেতে না পারা"],
    [
      "A close friend has invited you to a wedding, but you cannot go.\nWrite a letter to your friend. In your letter",
      "কাছের বন্ধু বিয়েতে দাওয়াত দিয়েছে, কিন্তু যেতে পারছেন না। বন্ধুকে চিঠি লিখুন।",
    ],
    ["thank your friend and say sorry", "explain why you cannot be there", "suggest another way to celebrate together"],
    "Dear Nabil,",
  ),
  letter(
    "moving-advice",
    "personal",
    "home",
    ["A friend moves to your town", "বন্ধু আপনার শহরে আসছে"],
    [
      "A friend is going to move to your town for work and has asked for your advice.\nWrite a letter to your friend. In your letter",
      "কাজের জন্য এক বন্ধু আপনার শহরে আসছে, পরামর্শ চেয়েছে। বন্ধুকে চিঠি লিখুন।",
    ],
    ["recommend an area to live in and say why", "describe what life in the town is like", "offer to help with the move"],
    "Dear Tom,",
  ),
  letter(
    "borrowed-camera",
    "personal",
    "people",
    ["A borrowed camera", "ধার নেওয়া camera"],
    [
      "You borrowed a camera from a friend, and something happened to it.\nWrite a letter to your friend. In your letter",
      "বন্ধুর কাছ থেকে camera ধার নিয়েছিলেন, সেটার কিছু একটা হয়েছে। বন্ধুকে চিঠি লিখুন।",
    ],
    ["thank your friend for the camera", "explain what happened", "say what you are going to do about it"],
    "Dear Sara,",
  ),
  // These belong to tests: see content/index.ts.
  letter(
    "library-hours",
    "formal",
    "education",
    ["Shorter library hours", "Library-র কম সময়"],
    [
      "Your local library has decided to close at 5 p.m. instead of 8 p.m.\nWrite a letter to the head of the library. In your letter",
      "স্থানীয় library রাত ৮টার বদলে বিকেল ৫টায় বন্ধ করার সিদ্ধান্ত নিয়েছে। Library-র প্রধানকে চিঠি লিখুন।",
    ],
    ["say how you use the library", "explain why the new hours are a problem", "suggest another way to save money"],
    "Dear Sir or Madam,",
  ),
  letter(
    "restaurant-thanks",
    "formal",
    "food",
    ["Praise for a restaurant", "Restaurant-এর প্রশংসা"],
    [
      "You recently had a family celebration in a restaurant, and one of the waiters was especially helpful.\nWrite a letter to the owner of the restaurant. In your letter",
      "সম্প্রতি একটা restaurant-এ পারিবারিক অনুষ্ঠান করেছেন, এক waiter বিশেষ সাহায্য করেছেন। মালিককে চিঠি লিখুন।",
    ],
    ["say when you were there and what you were celebrating", "describe what the waiter did", "suggest how the restaurant could reward him"],
    "Dear Sir or Madam,",
  ),
  letter(
    "work-experience",
    "semi_formal",
    "work",
    ["A week in a company", "Company-তে এক সপ্তাহ"],
    [
      "Your cousin would like to spend a week in the company where you work, to see what the job is like.\nWrite a letter to your manager, Mr Ortega. In your letter",
      "চাচাতো ভাই আপনার company-তে এক সপ্তাহ কাটিয়ে কাজটা দেখতে চায়। Manager Mr Ortega-কে চিঠি লিখুন।",
    ],
    ["introduce your cousin", "explain why your cousin is interested in the company", "suggest what your cousin could do during the week"],
    "Dear Mr Ortega,",
  ),
  letter(
    "street-trees",
    "formal",
    "environment",
    ["Trees in the street", "রাস্তার গাছ"],
    [
      "The town council is planning to cut down the trees in your street to make more parking places.\nWrite a letter to the council. In your letter",
      "Parking-এর জায়গা বাড়াতে council আপনার রাস্তার গাছ কাটতে চায়। Council-কে চিঠি লিখুন।",
    ],
    ["say how you heard about the plan", "explain why the trees are important to the people who live there", "suggest another solution for the parking"],
    "Dear Sir or Madam,",
  ),
  letter(
    "gym-friend",
    "personal",
    "free_time",
    ["Starting something new with a friend", "বন্ধুর সাথে নতুন কিছু শুরু"],
    [
      "You want to begin a new hobby and you would like a friend to join you.\nWrite a letter to your friend. In your letter",
      "নতুন একটা শখ শুরু করতে চান, বন্ধুকেও সাথে চান। বন্ধুকে চিঠি লিখুন।",
    ],
    ["tell your friend about the hobby", "explain why you think your friend would enjoy it", "suggest when and where you could begin"],
    "Dear Maya,",
  ),
  letter(
    "airline-delay",
    "formal",
    "transport",
    ["A delayed flight", "দেরি হওয়া flight"],
    [
      "Your flight was delayed for nine hours last month, and you missed an important event.\nWrite a letter to the airline. In your letter",
      "গত মাসে আপনার flight নয় ঘণ্টা দেরি করে, একটা জরুরি অনুষ্ঠান মিস হয়। Airline-কে চিঠি লিখুন।",
    ],
    ["give details of the flight", "explain what you missed because of the delay", "say what you expect the airline to do"],
    "Dear Sir or Madam,",
  ),
];
