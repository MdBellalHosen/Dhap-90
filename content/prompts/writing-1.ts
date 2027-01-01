import { task1 } from "./format";

/* Task 1. The numbers are invented for practice: no real survey stands behind them. */

export const TASK_1 = [
  task1("commute", "bar", "transport", ["Getting to work", "কাজে যাওয়ার উপায়"],
    ["The bar chart below shows how people in one city travelled to work in 2005 and 2025.", "নিচের bar chart-এ দেখা যায় এক শহরের মানুষ 2005 আর 2025 সালে কীভাবে কাজে যেতেন।"],
    [{ kind: "bar", title: "How people travelled to work", unit: "% of workers", x: ["Car", "Bus", "Train", "Bicycle", "On foot"], series: [{ name: "2005", values: [52, 24, 10, 4, 10] }, { name: "2025", values: [35, 20, 21, 16, 8] }] }],
    ["The car stayed the most common way to travel but lost a lot of ground, while trains and especially bicycles became much more popular. Buses and walking changed little.", "গাড়ি সবচেয়ে বেশি থাকলেও অনেক কমেছে, আর train ও বিশেষ করে bicycle অনেক বেড়েছে। Bus আর হাঁটা প্রায় একই থেকেছে।"],
    [
      [6, `The bar chart shows how people travelled to work in one city in 2005 and 2025. There are five kinds of transport: car, bus, train, bicycle and on foot.

Overall, the car was the most popular in both years, but it decreased. The train and the bicycle increased.

In 2005, 52% of workers used the car to go to work. In 2025 this number went down to 35%. The bus also decreased, from 24% to 20%. The people who walked to work were 10% in 2005 and 8% in 2025, so it was a small change.

On the other hand, the train was used by 10% of workers in 2005 and it increased to 21% in 2025. The bicycle had the biggest growth. In 2005 only 4% of people used the bicycle, but in 2025 it was 16%, which is four times more.

In 2025 the train was a little more popular than the bus, but in 2005 the bus was much more popular than the train.`,
        "There is an overview and the numbers are right. But it reports one number after another, and the words repeat (increased, decreased, used).",
        "Overview আছে, সংখ্যাও ঠিক। কিন্তু একের পর এক সংখ্যা বলা, আর একই শব্দ ফিরে আসে (increased, decreased, used)।"],
      [7, `The chart compares the ways in which people in one city got to work in 2005 and in 2025.

Overall, driving remained the most common choice, but its lead shrank considerably. Over the same period, trains and bicycles became far more popular, while the figures for buses and walking fell only slightly.

In 2005, just over half of all workers (52%) travelled by car, more than twice as many as took the bus, which was in second place with 24%. Twenty years later, the share of drivers had dropped to 35%. Bus use also declined, although by only four percentage points, and the proportion of people who walked went from 10% to 8%.

By contrast, the percentage of train passengers more than doubled, from 10% to 21%, so that by 2025 trains were slightly ahead of buses. The most striking change was in cycling. Only 4% of workers had gone by bicycle in 2005, but this figure quadrupled to 16%, which meant that bicycles were twice as common as walking at the end of the period.`,
        "A clear overview without numbers, grouped details and real comparisons. Some phrases are still a little heavy.",
        "সংখ্যা ছাড়া পরিষ্কার overview, তথ্য দলে ভাগ করা, সত্যিকারের তুলনা। কিছু বাক্যাংশ এখনও একটু ভারী।"],
      [8, `The bar chart illustrates how workers in one city commuted in 2005 and again twenty years later.

The overall picture is of a city moving away from the car. Although driving was still the leading option in 2025, it had lost about a third of its share, most of it to trains and bicycles. Bus travel and walking, meanwhile, barely changed.

In 2005 the car was dominant: 52% of people drove, a figure greater than that for all other forms of transport combined. The bus came a distant second at 24%, while trains and walking accounted for 10% each. Cycling was almost negligible at 4%.

By 2025 the pattern was far more even. The proportion of drivers had fallen to 35%, whereas rail travel had roughly doubled to 21%, overtaking the bus, which slipped to 20%. The sharpest rise was seen in cycling, which quadrupled to 16% and thus went from being the least common option to being twice as popular as walking, at just 8%.`,
        "The overview tells a story, and every detail supports it. Exact, economical language (a distant second, slipped to, overtaking).",
        "Overview একটা গল্প বলে, আর প্রতিটা তথ্য সেটাকে সমর্থন করে। নিখুঁত, মিতব্যয়ী ভাষা (a distant second, slipped to, overtaking)।"],
    ]),
  task1("water-use", "bar", "environment", ["Water at home", "ঘরে পানির ব্যবহার"],
    ["The bar chart below shows how much water one person uses at home each day in a dry region and in a wet region.", "নিচের bar chart-এ দেখা যায় শুষ্ক আর বৃষ্টিবহুল অঞ্চলে একজন মানুষ দিনে ঘরে কতটা পানি ব্যবহার করেন।"],
    [{ kind: "bar", title: "Water used at home by one person in a day", unit: "litres", x: ["Washing and showers", "Toilet", "Laundry", "Cooking and drinking", "Garden"], series: [{ name: "Dry region", values: [38, 24, 15, 11, 42] }, { name: "Wet region", values: [56, 40, 24, 12, 8] }] }],
    ["People in the wet region use more water for everything inside the home, but the garden is the largest use in the dry region and the smallest in the wet one. Cooking and drinking hardly differ.", "ঘরের ভেতরের সব কাজে বৃষ্টিবহুল অঞ্চলে পানি বেশি লাগে, কিন্তু শুষ্ক অঞ্চলে বাগানেই সবচেয়ে বেশি, অন্যটায় সবচেয়ে কম। রান্না ও খাওয়ার পানি প্রায় সমান।"]),
  task1("library", "bar", "education", ["Books from the library", "Library-র বই"],
    ["The bar chart below shows how many books three age groups borrowed from a town library in four different years.", "নিচের bar chart-এ দেখা যায় চারটা আলাদা বছরে তিন বয়সের মানুষ শহরের library থেকে কত বই নিয়েছেন।"],
    [{ kind: "bar", title: "Books borrowed from the town library", unit: "thousands", x: ["1995", "2005", "2015", "2025"], series: [{ name: "Under 18", values: [40, 34, 28, 45] }, { name: "18 to 60", values: [62, 50, 31, 24] }, { name: "Over 60", values: [20, 26, 35, 38] }] }],
    ["Borrowing by adults of working age fell in every period, while older people borrowed more and more. The under-18s borrowed less until 2015 and then became the largest group.", "কর্মজীবীদের বই নেওয়া প্রতিবারই কমেছে, বয়স্কদের বেড়েছে। ১৮-র কমবয়সীরা 2015 পর্যন্ত কম নিয়েছে, তারপর সবচেয়ে বড় দল হয়েছে।"]),
  task1("new-jobs", "bar", "work", ["New workers in five fields", "পাঁচ ক্ষেত্রে নতুন কর্মী"],
    ["The bar chart below shows the number of men and women who started work in five fields in one country in 2024.", "নিচের bar chart-এ দেখা যায় 2024 সালে এক দেশে পাঁচটা ক্ষেত্রে কতজন পুরুষ ও নারী কাজ শুরু করেছেন।"],
    [{ kind: "bar", title: "People who started work in 2024", unit: "thousands", x: ["Health care", "Building", "Teaching", "Computing", "Farming"], series: [{ name: "Men", values: [18, 46, 14, 33, 12] }, { name: "Women", values: [52, 5, 37, 21, 11] }] }],
    ["Health care and teaching attracted far more women, while building and, to a lesser degree, computing attracted more men. Farming was the smallest field and nearly equal.", "স্বাস্থ্যসেবা আর শিক্ষকতায় নারী অনেক বেশি, নির্মাণে আর কিছুটা computing-এ পুরুষ বেশি। কৃষি সবচেয়ে ছোট, আর প্রায় সমান।"]),

  task1("underground", "line", "transport", ["Three underground lines", "তিনটা পাতাল রেল"],
    ["The line graph below shows how many passengers used three underground lines in a city between 1990 and 2020.", "নিচের line graph-এ দেখা যায় 1990 থেকে 2020 পর্যন্ত এক শহরের তিনটা পাতাল রেলে কত যাত্রী উঠেছেন।"],
    [{ kind: "line", title: "Passengers on three underground lines", unit: "millions a year", x: ["1990", "1995", "2000", "2005", "2010", "2015", "2020"], series: [{ name: "Red line", values: [80, 84, 88, 86, 90, 92, 94] }, { name: "Blue line", values: [60, 52, 45, 41, 38, 36, 35] }, { name: "Green line", values: [10, 18, 30, 48, 66, 85, 104] }] }],
    ["The Green line grew more than tenfold and ended as the busiest, the Red line rose slowly, and the Blue line lost almost half of its passengers.", "Green line দশ গুণের বেশি বেড়ে সবচেয়ে ব্যস্ত হয়েছে, Red line ধীরে বেড়েছে, আর Blue line প্রায় অর্ধেক যাত্রী হারিয়েছে।"],
    [[8, `The line graph shows how many people travelled on three underground lines in one city over a period of thirty years.

Overall, the three lines developed in very different ways. The Green line, which had hardly been used at first, became the busiest of all, whereas the Blue line steadily lost passengers. The Red line was the most stable, with only modest growth.

In 1990 the Red line was clearly in first place with 80 million passengers a year, followed by the Blue line with 60 million. While traffic on the former crept up to 94 million by 2020, apart from a slight dip in 2005, the latter declined in every period. The fall was steepest in the first ten years, and by 2020 the figure stood at just 35 million.

The Green line followed the opposite course. Starting from only 10 million, it overtook the Blue line around 2005, when it carried 48 million people, and kept rising at a similar pace. It finally passed the Red line between 2015 and 2020 to reach 104 million, more than ten times its original number.`,
      "The lines are grouped by what they did, not described one after another. Crossing points are noticed.",
      "একটার পর একটা line নয়, কোনটা কী করেছে সেভাবে সাজানো। কোথায় এক line আরেকটাকে ছাড়িয়েছে তা-ও ধরা হয়েছে।"]]),
  task1("electricity", "line", "environment", ["Where electricity came from", "বিদ্যুৎ এসেছে কোথা থেকে"],
    ["The line graph below shows the share of electricity that one country produced from four sources between 2000 and 2025.", "নিচের line graph-এ দেখা যায় 2000 থেকে 2025 পর্যন্ত এক দেশ চারটা উৎস থেকে কত ভাগ বিদ্যুৎ তৈরি করেছে।"],
    [{ kind: "line", title: "Electricity by source", unit: "% of the total", x: ["2000", "2005", "2010", "2015", "2020", "2025"], series: [{ name: "Coal", values: [48, 46, 40, 30, 19, 10] }, { name: "Gas", values: [30, 32, 35, 36, 33, 28] }, { name: "Wind and sun", values: [2, 3, 7, 16, 31, 46] }, { name: "Water", values: [20, 19, 18, 18, 17, 16] }] }],
    ["Coal went from the main source to the smallest, while wind and sun moved from almost nothing to first place. Gas rose and then fell back, and water changed least.", "কয়লা প্রধান উৎস থেকে সবচেয়ে ছোট হয়েছে, আর বাতাস ও সূর্য প্রায় শূন্য থেকে প্রথম হয়েছে। Gas বেড়ে আবার কমেছে, পানি সবচেয়ে কম বদলেছে।"]),
  task1("meat-fish", "line", "food", ["What people ate", "মানুষ কী খেয়েছে"],
    ["The line graph below shows how much of three foods the average person in one country ate each week between 1985 and 2025.", "নিচের line graph-এ দেখা যায় 1985 থেকে 2025 পর্যন্ত এক দেশের একজন মানুষ সপ্তাহে তিন ধরনের খাবার কতটা খেয়েছেন।"],
    [{ kind: "line", title: "Food eaten by one person in a week", unit: "grams", x: ["1985", "1995", "2005", "2015", "2025"], series: [{ name: "Beef", values: [240, 210, 160, 130, 105] }, { name: "Chicken", values: [110, 150, 200, 245, 260] }, { name: "Fish", values: [70, 72, 68, 74, 71] }] }],
    ["Chicken replaced beef as the food people ate most, while the amount of fish stayed almost the same and was always the lowest.", "মুরগি গরুর মাংসকে ছাড়িয়ে সবচেয়ে বেশি খাওয়া খাবার হয়েছে, আর মাছ প্রায় একই থেকেছে, সবসময় সবচেয়ে কম।"]),
  task1("museums", "line", "culture", ["Three museums in one year", "এক বছরে তিন জাদুঘর"],
    ["The line graph below shows how many people visited three museums in one year.", "নিচের line graph-এ দেখা যায় এক বছরে তিনটা জাদুঘরে কত মানুষ গেছেন।"],
    [{ kind: "line", title: "Visitors to three museums", unit: "thousands", x: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"], series: [{ name: "History Museum", values: [20, 24, 30, 46, 32, 22] }, { name: "Science Museum", values: [34, 38, 36, 25, 37, 40] }, { name: "Boat Museum", values: [2, 8, 21, 39, 18, 4] }] }],
    ["The History and Boat Museums were busiest in July, while the Science Museum had its quietest month then and was the most popular in winter.", "History আর Boat Museum জুলাইয়ে সবচেয়ে ব্যস্ত, কিন্তু Science Museum তখনই সবচেয়ে ফাঁকা, আর শীতে সবচেয়ে জনপ্রিয়।"]),

  task1("spending", "pie", "business", ["What families spend money on", "পরিবারের খরচ"],
    ["The pie charts below show what an average family in one country spent its money on in 1985 and in 2025.", "নিচের pie chart দুটোতে দেখা যায় 1985 আর 2025 সালে এক দেশের সাধারণ পরিবার কীসে টাকা খরচ করেছে।"],
    [{ kind: "pie", title: "What an average family spent its money on", labels: ["Food", "Housing", "Transport", "Clothes", "Other"], pies: [{ name: "1985", values: [38, 20, 10, 14, 18] }, { name: "2025", values: [17, 36, 18, 6, 23] }] }],
    ["Food and housing changed places: food was the largest cost in 1985 and housing in 2025. Transport took a larger share, and clothes a much smaller one.", "খাবার আর বাসস্থান জায়গা বদল করেছে: 1985-তে খাবারে সবচেয়ে বেশি, 2025-এ বাসস্থানে। যাতায়াতের ভাগ বেড়েছে, কাপড়ের অনেক কমেছে।"],
    [[8, `The pie charts compare the spending of an average family in one country in 1985 and forty years later.

The most noticeable change is that food and housing swapped places. While food had been by far the largest expense in 1985, housing took over this position by 2025. Spending on transport and other items also grew in importance, whereas clothes became a minor cost.

In 1985, families devoted 38% of their money to food, almost twice as much as they paid for housing, which stood at 20%. By 2025 the share of food had fallen by more than half to 17%, and housing had risen to 36%, so that it now accounted for over a third of the budget.

Changes in the remaining categories were smaller but still clear. Transport went up from a tenth of all spending to 18%, which put it slightly ahead of food, and the figure for other goods and services climbed from 18% to 23%. Clothes moved in the opposite direction: their share dropped from 14% to only 6%, the lowest of the five.`,
      "Starts with the biggest change, compares inside each year and between the years, and uses fractions as well as per cent.",
      "সবচেয়ে বড় পরিবর্তন দিয়ে শুরু, বছরের ভেতরে আর দুই বছরের মাঝে তুলনা, শতকরার সাথে ভগ্নাংশও ব্যবহার করা।"]]),
  task1("land", "pie", "environment", ["How land is used", "জমির ব্যবহার"],
    ["The pie charts below show how the land is used in a coastal region and in a mountain region.", "নিচের pie chart দুটোতে দেখা যায় উপকূলীয় আর পাহাড়ি অঞ্চলে জমি কীভাবে ব্যবহার হয়।"],
    [{ kind: "pie", title: "Use of land in two regions", labels: ["Farms", "Forest", "Towns and roads", "Water", "Bare land"], pies: [{ name: "Coastal region", values: [44, 12, 25, 16, 3] }, { name: "Mountain region", values: [15, 51, 5, 6, 23] }] }],
    ["Farms cover the largest part of the coastal region, while forest covers about half of the mountain region. Towns are important on the coast, and bare land in the mountains.", "উপকূলে সবচেয়ে বেশি জমি খামারে, আর পাহাড়ে প্রায় অর্ধেক বন। উপকূলে শহর গুরুত্বপূর্ণ, পাহাড়ে খালি জমি।"]),
  task1("moving", "pie", "people", ["Why people moved", "মানুষ কেন বাসা বদলেছেন"],
    ["The pie charts below show the main reasons why people of two age groups moved to a new town.", "নিচের pie chart দুটোতে দেখা যায় দুই বয়সের মানুষ কী কারণে নতুন শহরে গেছেন।"],
    [{ kind: "pie", title: "Main reason for moving to a new town", labels: ["Work", "Family", "Cheaper home", "Better health care", "Quiet life"], pies: [{ name: "Aged 20 to 40", values: [49, 17, 24, 3, 7] }, { name: "Over 60", values: [4, 38, 14, 21, 23] }] }],
    ["Work was the main reason for younger people and hardly mattered for older ones, who moved mostly for family, a quiet life and health care.", "কমবয়সীদের প্রধান কারণ কাজ, বয়স্কদের কাছে যা প্রায় কিছুই নয়। তাঁরা গেছেন মূলত পরিবার, শান্ত জীবন আর চিকিৎসার জন্য।"]),

  task1("hotels", "table", "world", ["What hotel guests thought", "Hotel-এর অতিথিদের মত"],
    ["The table below shows the percentage of guests who were happy with five things in three hotels.", "নিচের table-এ দেখা যায় তিনটা hotel-এ পাঁচটা বিষয় নিয়ে শতকরা কতজন অতিথি খুশি ছিলেন।"],
    [{ kind: "table", title: "Guests who said they were happy (%)", head: ["", "Park Hotel", "River Hotel", "City Hotel"], rows: [["Rooms", "91", "78", "64"], ["Food", "85", "62", "70"], ["Staff", "94", "90", "55"], ["Price", "41", "73", "88"], ["Internet", "76", "48", "92"]] }],
    ["The Park Hotel did best for rooms, food and staff but worst for price. The City Hotel was the opposite: guests liked its price and internet, not its staff. The River Hotel was in between.", "ঘর, খাবার আর কর্মীদের জন্য Park Hotel সেরা, কিন্তু দামে সবচেয়ে খারাপ। City Hotel উল্টো: দাম আর internet ভালো, কর্মী নয়। River Hotel মাঝামাঝি।"],
    [[7, `The table gives information about how satisfied guests were with five aspects of three hotels.

Overall, the Park Hotel received the best results for comfort and service, but its guests were the least happy with the price. The City Hotel showed the opposite pattern, while the River Hotel was usually somewhere in the middle.

More than 90% of guests were pleased with the rooms and the staff at the Park Hotel, and 85% liked the food. However, only 41% thought that the price was fair, which is less than half of the figure for the City Hotel (88%).

The City Hotel was also the strongest for internet, with 92%. On the other hand, just 55% of its guests were satisfied with the staff, the lowest figure in this category by a wide margin, and it came last for rooms as well, at 64%.

At the River Hotel, the staff were almost as popular as at the Park Hotel (90%), and nearly three quarters of guests accepted the price. Its weak points were the food and especially the internet, which fewer than half of the visitors liked.`,
      "Good grouping, hotel by hotel, with comparisons between them. The link between price and quality is shown but not guessed at.",
      "Hotel ধরে ভালো ভাগ, মাঝে মাঝে তুলনা। দাম আর মানের সম্পর্ক দেখানো হয়েছে, কিন্তু কারণ আন্দাজ করা হয়নি।"]]),
  task1("crops", "table", "environment", ["Four crops in two years", "দুই বছরে চার ফসল"],
    ["The table below shows how much land was used for four crops in one district, and how much was harvested, in 2000 and 2025.", "নিচের table-এ দেখা যায় 2000 আর 2025 সালে এক জেলায় চারটা ফসলের জন্য কতটা জমি লেগেছে আর কতটা ফসল উঠেছে।"],
    [{ kind: "table", title: "Land and harvest of four crops", head: ["", "Land 2000 (ha)", "Land 2025 (ha)", "Harvest 2000 (tonnes)", "Harvest 2025 (tonnes)"], rows: [["Rice", "5,200", "4,100", "15,600", "20,500"], ["Jute", "2,400", "900", "4,800", "2,100"], ["Vegetables", "600", "1,900", "7,200", "26,600"], ["Maize", "300", "1,500", "900", "9,000"]] }],
    ["Less land was used for rice, yet more rice was harvested. Vegetables and maize grew strongly in both land and harvest, while jute fell in both.", "ধানের জমি কমেছে, তবু ফলন বেড়েছে। সবজি আর ভুট্টার জমি ও ফলন দুটোই অনেক বেড়েছে, পাটের দুটোই কমেছে।"]),
  task1("courses", "table", "education", ["Four college courses", "চারটা college course"],
    ["The table below compares four courses at a college: their length, their price, and what happened to the students afterwards.", "নিচের table-এ এক college-এর চারটা course-এর তুলনা: সময়, দাম, আর পরে শিক্ষার্থীদের কী হয়েছে।"],
    [{ kind: "table", title: "Four courses at one college", head: ["", "Length (months)", "Price ($)", "Finished (%)", "Found a job in 6 months (%)"], rows: [["Nursing", "36", "9,000", "88", "96"], ["Web design", "9", "4,200", "61", "72"], ["Cooking", "12", "3,500", "79", "81"], ["Photography", "6", "2,800", "90", "34"]] }],
    ["The longest and most expensive course, Nursing, led to work most often. Photography was the shortest and cheapest and nearly everybody finished it, but few found a job.", "সবচেয়ে লম্বা আর দামি Nursing থেকেই সবচেয়ে বেশি চাকরি। Photography সবচেয়ে ছোট আর সস্তা, প্রায় সবাই শেষ করেছে, কিন্তু চাকরি পেয়েছে কম।"]),

  task1("tea", "mixed", "business", ["Tea from one country", "এক দেশের চা"],
    ["The graph and the chart below show how much tea a country sold abroad between 2000 and 2025, and who bought it in 2025.", "নিচের graph আর chart-এ দেখা যায় 2000 থেকে 2025 পর্যন্ত এক দেশ কত চা বিদেশে বিক্রি করেছে, আর 2025-এ কারা কিনেছে।"],
    [{ kind: "line", title: "Tea sold abroad", unit: "thousand tonnes", x: ["2000", "2005", "2010", "2015", "2020", "2025"], series: [{ name: "Tea", values: [18, 24, 31, 29, 42, 55] }] },
      { kind: "pie", title: "Buyers in 2025", labels: ["Middle East", "Europe", "South Asia", "North America", "Other"], pies: [{ name: "2025", values: [41, 27, 16, 9, 7] }] }],
    ["Sales of tea roughly tripled, with one short fall around 2015. In 2025 the Middle East and Europe together bought about two thirds of it.", "চা বিক্রি প্রায় তিন গুণ হয়েছে, 2015-র দিকে একবার একটু কমেছে। 2025-এ মধ্যপ্রাচ্য আর Europe মিলে প্রায় দুই-তৃতীয়াংশ কিনেছে।"],
    [[8, `The line graph shows the quantity of tea that one country exported between 2000 and 2025, and the pie chart gives a breakdown of its customers in the final year.

Overall, exports roughly tripled over the period in spite of a brief setback, and by 2025 the country depended heavily on two markets, the Middle East and Europe.

Exports started at 18,000 tonnes in 2000 and grew steadily to 31,000 tonnes ten years later. After slipping to 29,000 in 2015, they recovered strongly, adding 13,000 tonnes in each of the next two five-year periods to reach a peak of 55,000 tonnes in 2025.

In that year, the Middle East alone took 41% of the tea, which corresponds to more than the country's total exports in 2000. Europe was the second largest customer with just over a quarter, so that the two regions together were responsible for about two thirds of all sales. South Asia bought a further 16%, while North America and the rest of the world played only a minor role, with 9% and 7% respectively.`,
      "One overview covers both pictures, and the last paragraph connects them: 41% of 55,000 is more than everything sold in 2000.",
      "এক overview-এ দুটো ছবিই আছে, আর শেষ paragraph দুটোকে জোড়া দেয়: 55,000-এর 41% মানে 2000 সালের পুরো বিক্রির চেয়ে বেশি।"]]),
  task1("park", "mixed", "free_time", ["Visitors to a park", "Park-এর দর্শনার্থী"],
    ["The chart and the table below show when people visited a national park and why they came.", "নিচের chart আর table-এ দেখা যায় মানুষ কখন এক জাতীয় park-এ গেছেন আর কেন।"],
    [{ kind: "bar", title: "Visitors to the park by season", unit: "thousands", x: ["Spring", "Summer", "Autumn", "Winter"], series: [{ name: "From this country", values: [32, 58, 40, 12] }, { name: "From abroad", values: [14, 46, 9, 21] }] },
      { kind: "table", title: "Main reason for the visit (%)", head: ["", "From this country", "From abroad"], rows: [["Walking", "48", "22"], ["Wildlife", "15", "45"], ["Camping with family", "29", "6"], ["Photography", "8", "27"]] }],
    ["Summer was the busiest season for both groups, but winter was the only season with more foreign than local visitors. Local people came mainly to walk or camp, foreigners for wildlife and photography.", "গ্রীষ্মে দুই দলই সবচেয়ে বেশি এসেছে, কিন্তু শুধু শীতে বিদেশি বেশি। স্থানীয়রা মূলত হাঁটতে বা camping করতে, বিদেশিরা বন্যপ্রাণী আর ছবির জন্য এসেছেন।"]),

  task1("paper", "process", "environment", ["How old paper becomes new", "পুরোনো কাগজ থেকে নতুন"],
    ["The diagram below shows how used paper is turned into new paper.", "নিচের ছবিতে দেখা যায় ব্যবহার করা কাগজ কীভাবে নতুন কাগজ হয়।"],
    [{ kind: "process", title: "Recycling paper", cycle: true, steps: ["Used paper is collected from homes and offices", "Paper is sorted by hand; plastic is removed", "Lorries take it to the factory", "Paper is mixed with warm water to make pulp", "Ink is washed out with soap and air", "Pulp is pressed flat and dried by hot rollers", "Paper is cut and packed", "Paper is sold and used"] }],
    ["Paper goes round in a circle of eight stages, which fall into three parts: collecting and sorting, cleaning the pulp, and making new sheets.", "কাগজ আট ধাপের একটা চক্রে ঘোরে, যার তিন ভাগ: জমা ও বাছাই, pulp পরিষ্কার, আর নতুন পাতা তৈরি।"],
    [[8, `The diagram illustrates the stages by which used paper is made into new paper.

Overall, this is a continuous cycle with eight steps. They can be divided into three main phases: gathering and sorting the waste, turning it into clean pulp, and finally producing new sheets, which will sooner or later enter the cycle again.

To begin with, used paper is collected from homes and offices. Before it goes any further, it is sorted by hand so that plastic and other unwanted materials can be removed. It is then transported to a factory by lorry.

At the factory, the paper is mixed with warm water until it breaks down into a soft pulp. This still contains ink, which is washed out with the help of soap and air. Once it is clean, the pulp is pressed flat and passed over hot rollers, where it dries.

In the last phase, the finished paper is cut to size and packed. It is subsequently sold to customers, and after it has been used, the whole process can start from the beginning.`,
      "The overview counts the stages and groups them. Passive verbs are right, and the links show time: before, once, subsequently.",
      "Overview-এ ধাপ গোনা আর ভাগ করা। Passive ঠিক আছে, আর জোড়া লাগানো শব্দে সময় বোঝা যায়: before, once, subsequently।"]]),
  task1("jute-bag", "process", "business", ["From jute plant to bag", "পাট গাছ থেকে ব্যাগ"],
    ["The diagram below shows how bags are made from the jute plant.", "নিচের ছবিতে দেখা যায় পাট গাছ থেকে কীভাবে ব্যাগ তৈরি হয়।"],
    [{ kind: "process", title: "Making jute bags", steps: ["Plants are cut after about 120 days", "Stems lie in slow water for two to three weeks", "Fibres are pulled off by hand", "Fibres are washed and hung in the sun", "Dry fibres are spun into thread", "Thread is woven into cloth on machines", "Cloth is cut and sewn into bags", "Bags are printed and sent to shops"] }],
    ["There are eight stages from the field to the shop. The first half is done by hand on the farm, and the second half by machines in a factory.", "মাঠ থেকে দোকান পর্যন্ত আটটা ধাপ। প্রথম অর্ধেক খামারে হাতে, দ্বিতীয় অর্ধেক কারখানায় machine-এ।"]),
  task1("solar-water", "process", "science", ["Drinking water from the sea", "সমুদ্র থেকে খাবার পানি"],
    ["The diagram below shows how a small plant uses the sun to make drinking water from sea water.", "নিচের ছবিতে দেখা যায় ছোট একটা plant সূর্যের তাপে সমুদ্রের পানি থেকে কীভাবে খাবার পানি বানায়।"],
    [{ kind: "process", title: "A solar water plant", steps: ["Sea water is pumped into a tank", "Sand and dirt sink to the bottom", "Water flows into a black pool under a glass roof", "The sun heats the water and it turns into steam", "Steam touches the cool glass and becomes drops", "Drops run down the glass into a pipe", "Minerals are added to the fresh water", "Water is stored and sent to homes"] }],
    ["The process has eight steps and depends on the heat of the sun: the water is cleaned, turned into steam and back into water, and then prepared for drinking.", "আটটা ধাপ, মূল শক্তি সূর্যের তাপ: পানি পরিষ্কার করা, বাষ্প হয়ে আবার পানি হওয়া, তারপর খাওয়ার উপযোগী করা।"]),

  task1("village", "map", "transport", ["A village then and now", "গ্রাম, তখন আর এখন"],
    ["The maps below show the village of Borchester in 1995 and today.", "নিচের map দুটোতে Borchester গ্রাম 1995 সালে আর এখন কেমন তা দেখা যায়।"],
    [{ kind: "map", title: "The village of Borchester", plans: [
      { name: "1995", items: [
        { label: "Forest", tone: "green", at: [3, 3, 34, 20] }, { label: "Farmland", tone: "open", at: [58, 4, 30, 24] }, { label: "Main road", tone: "road", at: [0, 32, 100, 7] }, { label: "School", tone: "building", at: [8, 44, 17, 11] }, { label: "Houses", tone: "building", at: [34, 44, 22, 11] }, { label: "Shop", tone: "building", at: [64, 44, 13, 11] }, { label: "River", tone: "water", at: [0, 60, 100, 8] }] },
      { name: "Today", items: [
        { label: "Forest", tone: "green", at: [3, 3, 16, 20] }, { label: "Car park", tone: "open", at: [22, 8, 16, 15] }, { label: "New houses", tone: "building", at: [58, 4, 30, 24] }, { label: "Main road", tone: "road", at: [0, 32, 100, 7] }, { label: "School", tone: "building", at: [6, 44, 22, 13] }, { label: "Houses", tone: "building", at: [34, 44, 22, 11] }, { label: "Supermarket", tone: "building", at: [62, 42, 24, 15] }, { label: "River", tone: "water", at: [0, 60, 100, 8] }] }] }],
    ["The village has become larger and more modern: houses have replaced the farmland, half of the forest has gone, and the shop has become a supermarket. The road and the river are where they were.", "গ্রাম বড় আর আধুনিক হয়েছে: খামারের জমিতে বাড়ি, বনের অর্ধেক নেই, দোকানের জায়গায় supermarket। রাস্তা আর নদী আগের জায়গাতেই।"],
    [[8, `The two maps show how the village of Borchester has changed since 1995.

Overall, Borchester has grown from a quiet farming village into a more built-up place. Most of the changes have taken place north of the main road, where natural and agricultural land has given way to houses and parking, while the south has kept its original layout.

In 1995, the area north of the road was largely green, with a forest in the north-west and farmland in the north-east. Since then, all of the farmland has been used for a new housing estate. Roughly half of the forest has also been cut down, and a car park now stands beside what is left of it.

South of the road, the buildings are in the same positions as before, but two of them have been enlarged. The school in the south-west is now somewhat bigger, and the small shop to the east of the houses has been replaced by a supermarket. The houses themselves, the main road and the river along the southern edge have not been altered.`,
      "Groups the changes by place, uses directions, and mixes the present perfect with the passive. What stayed the same is mentioned too.",
      "জায়গা ধরে পরিবর্তন ভাগ করা, দিক বলা, present perfect আর passive মেশানো। যা বদলায়নি তা-ও বলা হয়েছে।"]]),
  task1("college", "map", "education", ["Plans for a college", "College-এর নকশা"],
    ["The plans below show a college now and how it will look after building work next year.", "নিচের নকশায় একটা college এখন কেমন আর আগামী বছর কাজ শেষে কেমন হবে তা দেখা যায়।"],
    [{ kind: "map", title: "Milford College", plans: [
      { name: "Now", items: [
        { label: "Classrooms", tone: "building", at: [5, 5, 40, 16] }, { label: "Library", tone: "building", at: [55, 5, 20, 16] }, { label: "Garden", tone: "green", at: [5, 28, 40, 20] }, { label: "Car park", tone: "open", at: [55, 28, 36, 30] }, { label: "Entrance", tone: "road", at: [38, 60, 22, 9] }, { label: "Office", tone: "building", at: [8, 54, 20, 12] }] },
      { name: "Next year", items: [
        { label: "Classrooms", tone: "building", at: [5, 5, 40, 16] }, { label: "Library and computer room", tone: "building", at: [55, 5, 32, 18] }, { label: "Garden", tone: "green", at: [5, 28, 20, 20] }, { label: "Café", tone: "building", at: [28, 28, 17, 20] }, { label: "Sports hall", tone: "building", at: [55, 28, 36, 16] }, { label: "Bicycle parking", tone: "open", at: [64, 48, 27, 12] }, { label: "Entrance", tone: "road", at: [38, 60, 22, 9] }, { label: "Office", tone: "building", at: [8, 54, 20, 12] }] }] }],
    ["The college will offer more for students outside the classroom. The car park will disappear, a sports hall and a café will be added, and the library will be extended. The classrooms, office and entrance will stay as they are.", "Classroom-এর বাইরে শিক্ষার্থীদের জন্য আরও কিছু থাকবে। গাড়ি রাখার জায়গা যাবে, sports hall আর café হবে, library বড় হবে। Classroom, office আর entrance আগের মতোই।"]),
  task1("harbour", "map", "world", ["A fishing harbour", "মাছ ধরার বন্দর"],
    ["The maps below show a small harbour in 1980 and in 2020.", "নিচের map দুটোতে একটা ছোট বন্দর 1980 আর 2020 সালে কেমন ছিল তা দেখা যায়।"],
    [{ kind: "map", title: "Port Lina", plans: [
      { name: "1980", items: [
        { label: "Sea", tone: "water", at: [0, 48, 100, 22] }, { label: "Fish market", tone: "building", at: [8, 32, 22, 12] }, { label: "Boat repair", tone: "building", at: [38, 32, 20, 12] }, { label: "Beach", tone: "open", at: [66, 36, 28, 11] }, { label: "Road", tone: "road", at: [0, 22, 100, 6] }, { label: "Fishermen's houses", tone: "building", at: [20, 5, 40, 13] }, { label: "Trees", tone: "green", at: [68, 4, 20, 15] }] },
      { name: "2020", items: [
        { label: "Sea", tone: "water", at: [0, 48, 100, 22] }, { label: "Restaurants", tone: "building", at: [8, 32, 22, 12] }, { label: "Boat repair", tone: "building", at: [38, 32, 20, 12] }, { label: "Beach", tone: "open", at: [66, 36, 28, 11] }, { label: "Pier", tone: "road", at: [44, 46, 8, 18] }, { label: "Road", tone: "road", at: [0, 22, 100, 6] }, { label: "Holiday flats", tone: "building", at: [20, 5, 40, 13] }, { label: "Hotel", tone: "building", at: [68, 4, 20, 15] }] }] }],
    ["The harbour changed from a place for fishing into a place for tourists. Restaurants, holiday flats and a hotel replaced the market, the houses and the trees, and a pier was built. Only the boat repair, the beach and the road stayed.", "বন্দরটা মাছ ধরার জায়গা থেকে পর্যটনের জায়গা হয়েছে। বাজার, বাড়ি আর গাছের জায়গায় restaurant, ছুটির flat আর hotel, সাথে একটা pier। শুধু boat repair, সৈকত আর রাস্তা আগের মতো।"]),
];
