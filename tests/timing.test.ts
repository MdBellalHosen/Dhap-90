import { describe, expect, it } from "vitest";

import { clock, recordingAt, secondsAllowed } from "@/features/tests/timing";

describe("time limits", () => {
  const audio = (seconds: number | null) => ({ audioSeconds: seconds });

  it("gives an hour for a whole Reading paper and 20 minutes for one passage", () => {
    expect(secondsAllowed("reading", "test", [audio(null), audio(null), audio(null)])).toBe(3600);
    expect(secondsAllowed("reading", "test", [audio(null)])).toBe(1200);
  });

  it("gives Listening the recording and two minutes", () => {
    expect(secondsAllowed("listening", "test", [300, 290.5, 310, 299].map(audio))).toBe(1200 + 120);
  });

  it("has no clock in practice", () => {
    expect(secondsAllowed("reading", "practice", [audio(null)])).toBeNull();
    expect(secondsAllowed("drill", "practice", [audio(60)])).toBeNull();
  });
});

describe("recordingAt", () => {
  const lengths = [300, 200];
  it("finds the part and the place in it", () => {
    expect(recordingAt(lengths, 0)).toEqual({ part: 0, offset: 0 });
    expect(recordingAt(lengths, 299.5)).toEqual({ part: 0, offset: 299.5 });
    expect(recordingAt(lengths, 300)).toEqual({ part: 1, offset: 0 });
    expect(recordingAt(lengths, 450)).toEqual({ part: 1, offset: 150 });
  });
  it("is over after the last part", () => expect(recordingAt(lengths, 500)).toBeNull());
  it("does not go before the start", () => expect(recordingAt(lengths, -2)).toEqual({ part: 0, offset: 0 }));
});

describe("clock", () => {
  it("shows minutes and seconds", () => {
    expect([0, 5, 65, 600, 3600, -4, 59.2].map(clock)).toEqual(["0:00", "0:05", "1:05", "10:00", "60:00", "0:00", "1:00"]);
  });
});
