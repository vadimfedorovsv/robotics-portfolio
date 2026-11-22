// Short notes in Vadim's own words, from his interview answers (2026-11-18).
// Each one gets its own page at /<slug>/. Only add text Vadim has read and approved.

export type Note = { slug: string; title: string; paragraphs: string[]; list?: string[]; tools?: string[] };

export const notes: Note[] = [
  {
    slug: "beliefs",
    title: "Things I believe",
    paragraphs: [],
    list: [
      "Keep it simple. I tend to start with ambitious builds, but the core has to work before the extra features and small details matter.",
      "In an integrated system, figure out whether it's hardware or software before anything else.",
      "If it works on the first try, be suspicious. There's almost always something to improve.",
      "Make it reliable first, then make it do more.",
      "Good teams talk to each other and keep everyone involved. Group input makes a project better, more creative, and more functional.",
      "Check each other's work, and help each other out.",
    ],
  },
  {
    slug: "simulate-first",
    title: "Simulation",
    paragraphs: [
      "I was working on the Krysalis robotic hand, and before ordering the rev B PCBs, I wanted to do everything I could so that they wouldn't instantly fail on the bench. I ran hours of simulation in a combined test suite that included MuJoCo for the assembly, and KiCad and ngspice for the electrical side. I then used SIL and combined data feeds to recreate the whole system virtually.",
      "I ran the suite over and over, and once it was pretty clean, the last run had no surprises. At that point, 66 of the 71 checks passed, three were known cases I had already accepted, and two failed. One of them was the motor current budget, which was 10 mA over the power cutoff. That's a one-line firmware fix, not a hardware change.",
      "I still don't fully trust the numbers, and I won't truly know how the system will perform until I'm testing it on the bench.",
    ],
    tools: ["ngspice", "MuJoCo", "Python", "zig cc", "arduino-cli", "KiCad"],
  },
  {
    slug: "debugging",
    title: "How I debug",
    paragraphs: [
      "The first thing I do is make sure no component is actually faulty. Otherwise I'm chasing a ghost I can't fix.",
      "Once I trust the parts, I figure out whether the problem is in the hardware, the software, or both. From there I use whatever tools it takes to pinpoint it.",
      "And if something works on the first try, I get suspicious. It usually means there's still something to improve.",
    ],
  },
  {
    slug: "neurotech",
    title: "Why neurotech",
    paragraphs: [
      "I joined the Neurotech Club because it combines hardware and software in a really interesting way, and it lets you interface with human thoughts and the body.",
      "For our prosthetic-leg project, I built the whole classifier and all of the software for it myself, and we got it working live on a small 3D-printed demo.",
    ],
  },
  {
    slug: "now",
    title: "Now",
    paragraphs: [
      "Right now I'm building an automated trading system that goes from research and validation all the way to live trading, and runs on its own. The goal is for it to be profitable.",
      "Along the way I've gotten pretty obsessed with trading, automation, and quant trading.",
    ],
  },
  {
    slug: "ethical-ai",
    title: "Why I wrote about ethical AI",
    paragraphs: [
      "In 2024 I published a paper with Noah T. Curran in the Journal of Student Research about ethical AI in autonomous vehicles. It pulled together things I care about: electrical engineering, autonomous cars, and AI.",
      "I also really enjoy philosophy and talking through moral questions. I think that kind of thinking has to be applied to AI, especially in physical AI such as autonomous vehicles.",
    ],
  },
];
