"use client";

import Image from "next/image";
import { useState } from "react";

type PersonalityKey =
  | "bold-adventurer"
  | "sweet-enthusiast"
  | "zen-minimalist"
  | "night-owl"
  | "health-nut"
  | "practical-pragmatist";

interface Personality {
  name: string;
  coffee: string;
  tagline: string;
  image: string;
}

const personalities: Record<PersonalityKey, Personality> = {
  "bold-adventurer": {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "/images/bold-adventurer.jpg",
  },
  "sweet-enthusiast": {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    image: "/images/sweet-enthusiast.jpg",
  },
  "zen-minimalist": {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    image: "/images/zen-minimalist.jpg",
  },
  "night-owl": {
    name: "Night Owl",
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional",
    image: "/images/night-owl.jpg",
  },
  "health-nut": {
    name: "Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    image: "/images/health-nut.jpg",
  },
  "practical-pragmatist": {
    name: "Practical Pragmatist",
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    image: "/images/practical-pragmatist.jpg",
  },
};

interface Question {
  text: string;
  subtitle: string;
  options: { emoji: string; text: string; personality: PersonalityKey }[];
}

const questions: Question[] = [
  {
    text: "You find a mysterious door in your house you've never noticed. What do you do?",
    subtitle: "Go with your gut feeling",
    options: [
      { emoji: "🚀", text: "Kick it open immediately", personality: "bold-adventurer" },
      { emoji: "🍯", text: "Hope there's snacks inside", personality: "sweet-enthusiast" },
      { emoji: "🧘", text: "Sit and meditate on what it could mean", personality: "zen-minimalist" },
      { emoji: "🌙", text: "Wait until midnight to open it", personality: "night-owl" },
      { emoji: "🌿", text: "Check if there's fresh air on the other side", personality: "health-nut" },
      { emoji: "📋", text: 'Google "mysterious doors" first', personality: "practical-pragmatist" },
    ],
  },
  {
    text: "You're a colour. Which one?",
    subtitle: "Feel the vibe",
    options: [
      { emoji: "🔴", text: "Red - intense, impossible to ignore", personality: "bold-adventurer" },
      { emoji: "🩷", text: "Pink - warm, sweet, a little playful", personality: "sweet-enthusiast" },
      { emoji: "⚪", text: "White - clean, calm, complete", personality: "zen-minimalist" },
      { emoji: "🟣", text: "Deep purple - mysterious, electric", personality: "night-owl" },
      { emoji: "🟢", text: "Green - natural, balanced, alive", personality: "health-nut" },
      { emoji: "🔵", text: "Grey - reliable, gets the job done", personality: "practical-pragmatist" },
    ],
  },
  {
    text: "An alien lands and asks you to explain humanity in one object. You hand them:",
    subtitle: "Choose wisely",
    options: [
      { emoji: "⚔️", text: "A Swiss Army knife", personality: "bold-adventurer" },
      { emoji: "🍰", text: "A birthday cake", personality: "sweet-enthusiast" },
      { emoji: "🕯️", text: "A single candle", personality: "zen-minimalist" },
      { emoji: "🎧", text: "Headphones playing lo-fi beats", personality: "night-owl" },
      { emoji: "🥑", text: "An avocado", personality: "health-nut" },
      { emoji: "🔧", text: "A roll of duct tape", personality: "practical-pragmatist" },
    ],
  },
  {
    text: "You're stuck in a time loop. Same day, forever. What's your move?",
    subtitle: "No wrong answers... or are there?",
    options: [
      { emoji: "🪂", text: "Try something terrifying every loop", personality: "bold-adventurer" },
      { emoji: "🧁", text: "Perfect the ultimate dessert recipe", personality: "sweet-enthusiast" },
      { emoji: "📿", text: "Finally learn to truly be present", personality: "zen-minimalist" },
      { emoji: "🦉", text: "Stay up all night exploring the empty city", personality: "night-owl" },
      { emoji: "🏃", text: "Train for an ultramarathon", personality: "health-nut" },
      { emoji: "📊", text: "Optimize the perfect daily routine", personality: "practical-pragmatist" },
    ],
  },
  {
    text: "Your dream superpower?",
    subtitle: "Be honest with yourself",
    options: [
      { emoji: "💥", text: "Super strength - break through anything", personality: "bold-adventurer" },
      { emoji: "🧲", text: "Make anyone instantly like you", personality: "sweet-enthusiast" },
      { emoji: "🔮", text: "Perfect inner peace, always", personality: "zen-minimalist" },
      { emoji: "👁️", text: "Night vision and never needing sleep", personality: "night-owl" },
      { emoji: "🌱", text: "Instant healing and infinite stamina", personality: "health-nut" },
      { emoji: "⏱️", text: "Freeze time to get more done", personality: "practical-pragmatist" },
    ],
  },
  {
    text: "You wake up and discover you're a building. What kind?",
    subtitle: "Think about it...",
    options: [
      { emoji: "🏔️", text: "A lighthouse on a cliff", personality: "bold-adventurer" },
      { emoji: "🏠", text: "A candy shop on a cobblestone street", personality: "sweet-enthusiast" },
      { emoji: "⛩️", text: "A quiet temple in the mountains", personality: "zen-minimalist" },
      { emoji: "🏚️", text: "A jazz bar that only opens after midnight", personality: "night-owl" },
      { emoji: "🌿", text: "A treehouse with a vegetable garden", personality: "health-nut" },
      { emoji: "🏢", text: "A really well-organized IKEA", personality: "practical-pragmatist" },
    ],
  },
  {
    text: "Pick a way to travel through space:",
    subtitle: "The final frontier awaits",
    options: [
      { emoji: "🚀", text: "Warp speed, straight through the asteroid belt", personality: "bold-adventurer" },
      { emoji: "✨", text: "A ship made of cotton candy clouds", personality: "sweet-enthusiast" },
      { emoji: "🌊", text: "Floating silently through a nebula", personality: "zen-minimalist" },
      { emoji: "🌑", text: "Drifting past the dark side of the moon", personality: "night-owl" },
      { emoji: "🌍", text: "Solar-powered, zero-emission cruiser", personality: "health-nut" },
      { emoji: "🛸", text: "Whatever gets there fastest and cheapest", personality: "practical-pragmatist" },
    ],
  },
];

type Phase = "welcome" | "questions" | "results";

interface Result {
  key: PersonalityKey;
  count: number;
  percentage: number;
}

function calculateResults(answers: PersonalityKey[]): Result[] {
  const tally: Partial<Record<PersonalityKey, number>> = {};
  for (const answer of answers) {
    tally[answer] = (tally[answer] || 0) + 1;
  }

  const results: Result[] = Object.entries(tally).map(([key, count]) => ({
    key: key as PersonalityKey,
    count: count!,
    percentage: Math.round((count! / answers.length) * 100),
  }));

  results.sort((a, b) => b.count - a.count);
  return results;
}

export default function Home() {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  function handleStart() {
    setPhase("questions");
    setCurrentQuestion(0);
    setAnswers([]);
  }

  function handleAnswer(personality: PersonalityKey) {
    const newAnswers = [...answers, personality];
    setIsTransitioning(true);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setAnswers(newAnswers);
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setAnswers(newAnswers);
        setPhase("results");
      }
      setIsTransitioning(false);
    }, 300);
  }

  function handleRetake() {
    setPhase("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
  }

  const results = phase === "results" ? calculateResults(answers) : [];
  const topResult = results[0];

  return (
    <div className="flex flex-1 items-center justify-center p-5">
      {phase === "welcome" && (
        <div
          className="w-full max-w-[560px] rounded-[20px] p-12 text-center"
          style={{
            background: "#FFFBF5",
            border: "1px solid #E8D5BE",
            boxShadow: "0 8px 32px rgba(139, 109, 71, 0.08)",
          }}
        >
          <div className="text-6xl mb-6">☕</div>
          <h1
            className="font-serif text-3xl font-semibold mb-3"
            style={{ color: "#4A3728" }}
          >
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-base mb-8" style={{ color: "#8B7355" }}>
            Answer 7 quirky questions to discover which coffee matches your soul.
          </p>
          <button
            onClick={handleStart}
            className="px-8 py-3 rounded-full text-white font-semibold text-base cursor-pointer transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #C4956A, #8B6D47)",
              boxShadow: "0 4px 12px rgba(139, 109, 71, 0.2)",
              border: "none",
            }}
          >
            Start Quiz
          </button>
        </div>
      )}

      {phase === "questions" && (
        <div
          className={`w-full max-w-[560px] rounded-[20px] p-12 transition-opacity duration-300 ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
          style={{
            background: "#FFFBF5",
            border: "1px solid #E8D5BE",
            boxShadow: "0 8px 32px rgba(139, 109, 71, 0.08)",
          }}
        >
          <p
            className="font-serif text-sm font-medium mb-5"
            style={{ color: "#B8956A" }}
          >
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <h1
            className="font-serif text-2xl font-semibold mb-3 leading-snug"
            style={{ color: "#4A3728" }}
          >
            {questions[currentQuestion].text}
          </h1>
          <p className="text-[15px] mb-8" style={{ color: "#8B7355" }}>
            {questions[currentQuestion].subtitle}
          </p>

          <div className="flex flex-col gap-3">
            {questions[currentQuestion].options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(option.personality)}
                className="flex items-center gap-3.5 rounded-[14px] px-6 py-[18px] text-base text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: "#FFF8F0",
                  border: "2px solid #E8D5BE",
                  color: "#5D4537",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#C4956A";
                  e.currentTarget.style.background = "#FDF0E0";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(139, 109, 71, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#E8D5BE";
                  e.currentTarget.style.background = "#FFF8F0";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-lg shrink-0"
                  style={{ background: "#F5E6D3" }}
                >
                  {option.emoji}
                </span>
                {option.text}
              </button>
            ))}
          </div>

          {/* Progress beans */}
          <div className="flex gap-1.5 justify-center mt-8">
            {questions.map((_, i) => (
              <div
                key={i}
                className="w-3.5 h-3.5 rounded-full"
                style={{
                  background:
                    i < currentQuestion
                      ? "#C4956A"
                      : i === currentQuestion
                      ? "#8B6D47"
                      : "#E8D5BE",
                  boxShadow:
                    i === currentQuestion
                      ? "0 0 0 3px rgba(139, 109, 71, 0.2)"
                      : "none",
                }}
              />
            ))}
          </div>
        </div>
      )}

      {phase === "results" && topResult && (
        <div
          className="w-full max-w-[560px] rounded-[20px] p-12"
          style={{
            background: "#FFFBF5",
            border: "1px solid #E8D5BE",
            boxShadow: "0 8px 32px rgba(139, 109, 71, 0.08)",
          }}
        >
          <p
            className="font-serif text-sm font-medium mb-5 text-center tracking-widest uppercase"
            style={{ color: "#B8956A" }}
          >
            Your Result
          </p>

          {/* Top result image */}
          <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-6">
            <Image
              src={personalities[topResult.key].image}
              alt={personalities[topResult.key].name}
              fill
              className="object-cover"
            />
          </div>

          <h1
            className="font-serif text-2xl font-semibold mb-1 text-center"
            style={{ color: "#4A3728" }}
          >
            {personalities[topResult.key].name}
          </h1>
          <p
            className="text-center text-base italic mb-1"
            style={{ color: "#8B7355" }}
          >
            &ldquo;{personalities[topResult.key].tagline}&rdquo;
          </p>
          <p
            className="text-center text-sm font-semibold mb-6"
            style={{ color: "#C4956A" }}
          >
            Your coffee: {personalities[topResult.key].coffee}
          </p>

          {/* All results breakdown */}
          <div
            className="rounded-2xl p-6 mb-6"
            style={{ background: "#FFF8F0", border: "1px solid #E8D5BE" }}
          >
            <p
              className="font-serif text-sm font-medium mb-4"
              style={{ color: "#8B7355" }}
            >
              Your Full Breakdown
            </p>
            <div className="flex flex-col gap-4">
              {results.map((result) => (
                <div key={result.key}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-semibold" style={{ color: "#5D4537" }}>
                      {personalities[result.key].name}
                    </span>
                    <span className="text-sm font-semibold" style={{ color: "#C4956A" }}>
                      {result.percentage}%
                    </span>
                  </div>
                  <div
                    className="h-2.5 rounded-full overflow-hidden"
                    style={{ background: "#E8D5BE" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${result.percentage}%`,
                        background: "linear-gradient(90deg, #C4956A, #8B6D47)",
                      }}
                    />
                  </div>
                  <p className="text-xs mt-1" style={{ color: "#B8956A" }}>
                    {personalities[result.key].coffee}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleRetake}
              className="px-8 py-3 rounded-full text-white font-semibold text-base cursor-pointer transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #C4956A, #8B6D47)",
                boxShadow: "0 4px 12px rgba(139, 109, 71, 0.2)",
                border: "none",
              }}
            >
              Retake Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
