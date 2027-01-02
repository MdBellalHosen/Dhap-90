/* Say it without the word: a word, three words that are not allowed, and one way to do it. */

export type DescribeWord = { word: string; bn: string; not: [string, string, string]; model: string };

const w = (word: string, bn: string, not: [string, string, string], model: string): DescribeWord => ({ word, bn, not, model });

export const DESCRIBE: DescribeWord[] = [
  w("umbrella", "ছাতা", ["rain", "wet", "water"], "It's a thing you carry when the sky looks dark. You open it above your head, and it has a long handle."),
  w("bottle opener", "বোতল খোলার যন্ত্র", ["bottle", "open", "metal"], "It's a small tool you need when you buy a glass drink with a cap on it. You use it to take the cap off."),
  w("traffic jam", "যানজট", ["car", "road", "slow"], "It's what happens in Dhaka every evening: everyone wants to go home at the same time, so nobody can move."),
  w("neighbour", "প্রতিবেশী", ["house", "next", "live"], "It's a person whose door is very close to yours. You may see them every day, even if you don't know their name."),
  w("homesick", "বাড়ির জন্য মন কেমন করা", ["sad", "home", "miss"], "It's how students often feel in their first month abroad. They think about their family and their mother's cooking all the time."),
  w("receipt", "রসিদ", ["paper", "shop", "money"], "It's what the cashier gives you after you pay. You need it if you want to take something back."),
  w("deadline", "জমা দেওয়ার শেষ সময়", ["time", "date", "finish"], "It's the last moment when you can hand something in. If you're late, your teacher may not accept it."),
  w("stubborn", "জেদি", ["mind", "change", "listen"], "You say this about people who never give in. You can explain it ten times, and they'll still do it their own way."),
  w("souvenir", "স্মারক উপহার", ["buy", "trip", "remember"], "It's a little thing that tourists take back with them, like a cup or a key ring with the name of the city on it."),
  w("library", "পাঠাগার", ["books", "read", "borrow"], "It's a quiet building where students go to study. You can take something away for two weeks, and it's free."),
  w("boring", "একঘেয়ে", ["interesting", "sleep", "fun"], "It's how you'd describe a film that makes you look at your watch every five minutes."),
  w("jealous", "ঈর্ষাকাতর", ["want", "envy", "angry"], "It's the feeling you get when your friend has something better than you, and you can't be happy for them."),
  w("recipe", "রান্নার নির্দেশনা", ["cook", "food", "make"], "It's a list of steps. It tells you what you need, how much of it, and how long it should stay in the oven."),
  w("rush hour", "অফিস যাওয়া-আসার ব্যস্ত সময়", ["busy", "traffic", "morning"], "It's the part of the day when everyone is going to work or coming back, so the buses are completely full."),
  w("charger", "চার্জার", ["phone", "battery", "electricity"], "It's a cable with a plug. If you leave it at home, your mobile will be dead by the evening."),
  w("crowded", "ভিড়ে ঠাসা", ["people", "full", "many"], "It describes a place like New Market before Eid, where there's hardly any space to walk."),
  w("apologise", "ক্ষমা চাওয়া", ["sorry", "mistake", "forgive"], "It's what you should do after you've hurt someone. You tell them that you were wrong and that you regret it."),
  w("budget", "বাজেট", ["money", "spend", "plan"], "It's a limit you set at the start of the month, so that your salary doesn't disappear in the first week."),
  w("pedestrian", "পথচারী", ["walk", "road", "foot"], "It's a person in the street who isn't in a vehicle. Drivers have to stop for them at a zebra crossing."),
  w("generous", "উদার", ["give", "money", "share"], "It describes someone like my grandmother. If you admire something in her room, you go home with it."),
  w("elevator", "লিফট", ["lift", "floor", "stairs"], "It's a small box that takes you to the top of a tall building. You step in, press a number and wait."),
  w("blackout", "বিদ্যুৎ চলে যাওয়া", ["electricity", "light", "dark"], "It's when the whole area loses power at once, often during a storm. The fans stop, and everyone looks for a candle."),
  w("bargain", "দরাদরি করা", ["price", "cheap", "seller"], "It's what you do at a market when you think something costs too much. You say a lower number, and then you both argue a little."),
  w("nervous", "ঘাবড়ে যাওয়া", ["afraid", "exam", "worried"], "It's how you feel just before you speak in front of a big audience. Your hands shake and your mouth gets dry."),
  w("colleague", "সহকর্মী", ["work", "office", "job"], "It's someone who has the same boss as you. You see them from nine to five, and maybe you eat lunch together."),
  w("pollution", "দূষণ", ["air", "dirty", "smoke"], "It's what factories and old buses do to a city. Because of it, many people wear a mask and children cough all winter."),
  w("patient", "ধৈর্যশীল", ["wait", "angry", "calm"], "A good teacher has to be like this. Even if you ask the same question five times, they answer it kindly."),
  w("heritage", "ঐতিহ্য", ["old", "history", "culture"], "It's everything that our grandparents left us: buildings, songs and festivals that we want our children to have too."),
  w("volunteer", "স্বেচ্ছাসেবক", ["free", "help", "paid"], "It's a person who gives their time after a flood, for example, and doesn't expect a salary for it."),
  w("compromise", "আপস", ["agree", "both", "middle"], "I want to go to the sea and my brother wants the mountains, so we choose a lake with hills around it. That's one of these."),
];
