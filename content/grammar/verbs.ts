/* base past past-participle | Bangla. Two forms that are both right stand as one/other. */

export type IrregularVerb = { base: string; past: string[]; participle: string[]; bn: string };
export type VerbGroup = { id: string; name: { en: string; bn: string }; verbs: IrregularVerb[] };

const group = (id: string, en: string, bn: string, lines: string): VerbGroup => ({
  id,
  name: { en, bn },
  verbs: lines
    .trim()
    .split("\n")
    .map((line) => {
      const [forms, meaning] = line.split(" | ") as [string, string];
      const [base, past, participle] = forms.split(" ") as [string, string, string];
      return { base: base!, past: past!.split("/"), participle: participle!.split("/"), bn: meaning };
    }),
});

/** Put together by how they change, because a pattern is easier to keep than a list. */
export const VERBS: VerbGroup[] = [
  group("same", "All three the same", "তিনটাই এক", `
cost cost cost | দাম হওয়া
cut cut cut | কাটা
hit hit hit | আঘাত করা
hurt hurt hurt | ব্যথা দেওয়া
let let let | দেওয়া, অনুমতি দেওয়া
put put put | রাখা
set set set | স্থাপন করা
shut shut shut | বন্ধ করা
spread spread spread | ছড়ানো
quit quit quit | ছেড়ে দেওয়া`),
  group("ought", "-ought and -aught", "-ought আর -aught", `
bring brought brought | আনা
buy bought bought | কেনা
catch caught caught | ধরা
fight fought fought | লড়াই করা
seek sought sought | খোঁজা
teach taught taught | শেখানো
think thought thought | ভাবা`),
  group("t", "The end becomes -t", "শেষে -t", `
bend bent bent | বাঁকানো
build built built | বানানো
deal dealt dealt | সামলানো
feel felt felt | অনুভব করা
keep kept kept | রাখা
leave left left | ছেড়ে যাওয়া
lend lent lent | ধার দেওয়া
lose lost lost | হারানো
mean meant meant | মানে হওয়া
meet met met | দেখা করা
send sent sent | পাঠানো
sleep slept slept | ঘুমানো
spend spent spent | খরচ করা
sweep swept swept | ঝাড়ু দেওয়া`),
  group("d", "Past and participle the same", "দ্বিতীয় আর তৃতীয়টা এক", `
feed fed fed | খাওয়ানো
find found found | খুঁজে পাওয়া
have had had | থাকা
hear heard heard | শোনা
hold held held | ধরে রাখা
lay laid laid | বিছানো, ডিম পাড়া
lead led led | নেতৃত্ব দেওয়া
make made made | তৈরি করা
pay paid paid | টাকা দেওয়া
read read read | পড়া (past-এর উচ্চারণ "red")
say said said | বলা
sell sold sold | বিক্রি করা
sit sat sat | বসা
stand stood stood | দাঁড়ানো
tell told told | বলা (কাউকে)
understand understood understood | বোঝা
win won won | জেতা`),
  group("i-a-u", "i, a, u", "i, a, u", `
begin began begun | শুরু করা
drink drank drunk | পান করা
ring rang rung | বাজা
shrink shrank shrunk | সঙ্কুচিত হওয়া
sing sang sung | গান গাওয়া
sink sank sunk | ডোবা
swim swam swum | সাঁতার কাটা
run ran run | দৌড়ানো
come came come | আসা
become became become | হওয়া`),
  group("en", "The participle ends in -en or -n", "তৃতীয়টার শেষে -en বা -n", `
be was/were been | হওয়া
beat beat beaten | হারানো, পেটানো
bite bit bitten | কামড়ানো
break broke broken | ভাঙা
choose chose chosen | বাছাই করা
do did done | করা
draw drew drawn | আঁকা
drive drove driven | গাড়ি চালানো
eat ate eaten | খাওয়া
fall fell fallen | পড়ে যাওয়া
fly flew flown | ওড়া
forget forgot forgotten | ভুলে যাওয়া
forgive forgave forgiven | ক্ষমা করা
freeze froze frozen | জমে যাওয়া
get got got/gotten | পাওয়া
give gave given | দেওয়া
go went gone | যাওয়া
grow grew grown | বাড়া
hide hid hidden | লুকানো
know knew known | জানা
lie lay lain | শোয়া
ride rode ridden | চড়া
rise rose risen | ওঠা, বাড়া
see saw seen | দেখা
shake shook shaken | কাঁপানো
show showed shown | দেখানো
speak spoke spoken | কথা বলা
steal stole stolen | চুরি করা
take took taken | নেওয়া
tear tore torn | ছেঁড়া
throw threw thrown | ছুড়ে ফেলা
wake woke woken | জাগা
wear wore worn | পরা
write wrote written | লেখা`),
  group("new", "For essays and passages", "Essay আর passage-এর জন্য", `
arise arose arisen | দেখা দেওয়া
bind bound bound | বাঁধা
breed bred bred | বংশবিস্তার করা
dig dug dug | খোঁড়া
flee fled fled | পালানো
forecast forecast forecast | পূর্বাভাস দেওয়া
overcome overcame overcome | কাটিয়ে ওঠা
overtake overtook overtaken | ছাড়িয়ে যাওয়া
shoot shot shot | গুলি করা
strike struck struck | আঘাত হানা
undergo underwent undergone | ভেতর দিয়ে যাওয়া
undertake undertook undertaken | হাতে নেওয়া
withdraw withdrew withdrawn | প্রত্যাহার করা`),
];
