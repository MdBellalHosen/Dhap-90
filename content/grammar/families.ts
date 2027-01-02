/* verb | noun | adjective | adverb | Bangla. A dash where English has no common word. */

export type Family = { verb: string; noun: string; adjective: string; adverb: string; bn: string };

export const FAMILIES: Family[] = `
achieve | achievement | achievable | - | অর্জন করা
act | action | active | actively | কাজ করা
analyse | analysis | analytical | analytically | বিশ্লেষণ করা
attract | attraction | attractive | attractively | আকর্ষণ করা
believe | belief | believable | believably | বিশ্বাস করা
benefit | benefit | beneficial | beneficially | উপকার হওয়া
care | care | careful | carefully | যত্ন নেওয়া
communicate | communication | communicative | - | যোগাযোগ করা
compete | competition | competitive | competitively | প্রতিযোগিতা করা
conclude | conclusion | conclusive | conclusively | সিদ্ধান্তে আসা
consider | consideration | considerable | considerably | বিবেচনা করা
continue | continuation | continuous | continuously | চালিয়ে যাওয়া
create | creation | creative | creatively | সৃষ্টি করা
decide | decision | decisive | decisively | ঠিক করা
depend | dependence | dependent | - | নির্ভর করা
destroy | destruction | destructive | destructively | ধ্বংস করা
develop | development | developmental | - | উন্নয়ন করা
differ | difference | different | differently | আলাদা হওয়া
economise | economy | economical | economically | সাশ্রয় করা
educate | education | educational | educationally | শিক্ষা দেওয়া
enable | ability | able | ably | সক্ষম করা
enthuse | enthusiasm | enthusiastic | enthusiastically | উৎসাহ দেখানো
exclude | exclusion | exclusive | exclusively | বাদ দেওয়া
expect | expectation | expected | expectedly | আশা করা
explain | explanation | explanatory | - | ব্যাখ্যা করা
harm | harm | harmful | harmfully | ক্ষতি করা
imagine | imagination | imaginative | imaginatively | কল্পনা করা
impress | impression | impressive | impressively | মুগ্ধ করা
inform | information | informative | informatively | জানানো
invent | invention | inventive | inventively | উদ্ভাবন করা
lengthen | length | long | - | লম্বা করা
maintain | maintenance | maintainable | - | বজায় রাখা
modernise | modernity | modern | - | আধুনিক করা
persuade | persuasion | persuasive | persuasively | রাজি করানো
please | pleasure | pleasant | pleasantly | খুশি করা
pollute | pollution | polluted | - | দূষিত করা
prefer | preference | preferable | preferably | বেশি পছন্দ করা
produce | production | productive | productively | উৎপাদন করা
protect | protection | protective | protectively | রক্ষা করা
prove | proof | provable | provably | প্রমাণ করা
rely | reliability | reliable | reliably | ভরসা করা
respond | response | responsive | responsively | সাড়া দেওয়া
satisfy | satisfaction | satisfactory | satisfactorily | সন্তুষ্ট করা
simplify | simplicity | simple | simply | সহজ করা
strengthen | strength | strong | strongly | শক্তিশালী করা
succeed | success | successful | successfully | সফল হওয়া
suggest | suggestion | suggestive | suggestively | পরামর্শ দেওয়া
sustain | sustainability | sustainable | sustainably | টিকিয়ে রাখা
think | thought | thoughtful | thoughtfully | ভাবা
threaten | threat | threatening | threateningly | হুমকি দেওয়া
value | value | valuable | - | মূল্য দেওয়া
vary | variety | various | variously | নানা রকম হওয়া
widen | width | wide | widely | চওড়া করা
worsen | - | bad | badly | আরও খারাপ করা
`
  .trim()
  .split("\n")
  .map((line) => {
    const [verb, noun, adjective, adverb, bn] = line.split(" | ") as [string, string, string, string, string];
    return { verb, noun, adjective, adverb, bn };
  });
