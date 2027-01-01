/** What the examiner says between the questions. The order is the order in the recording. */
export const EXAMINER_LINES = {
  hello: "Good morning. My name is George, and I am your examiner today. In this first part, I would like to ask you some questions about yourself.",
  card: "Now I am going to give you a topic, and I would like you to talk about it for one to two minutes. First, you have one minute to think about what you want to say. You can make some notes.",
  begin: "All right? Please start speaking now.",
  thanks: "Thank you.",
  more: "We have been talking about a topic from your own life. Now I would like to ask you some more general questions about it.",
  end: "Thank you very much. That is the end of the speaking test.",
} as const;

export const EXAMINER_AUDIO = "speaking/examiner";
export const EXAMINER_VOICE = "bm_george";
