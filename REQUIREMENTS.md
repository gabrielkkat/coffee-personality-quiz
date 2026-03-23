# Coffee Personality Quiz - Requirements

## Personality → Coffee Pairings (6 results)

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |
| Health Nut | Oat Milk Americano | "Wellness in every sip" |
| Practical Pragmatist | Large Drip, Whatever's Fresh | "Just make it work" |

## Result Display

**Show all percentages** - Display breakdown of all personality matches with percentages and coffee recommendations. Example: "You're 50% Bold Adventurer, 30% Zen Minimalist, 20% Sweet Enthusiast"

## Visual Style

**Warm & Cozy (Style 4)**
- Earth tones, cream/brown color palette
- Soft gradients, warm backgrounds (#FDF6EC → #F5E6D3)
- Lora serif font for headings, Nunito sans-serif for body
- Rounded cards with subtle shadows
- Coffee-shop vibes, inviting feel
- Progress indicator with dot/bean style

## Images

Each result has a corresponding coffee photo (stored in `public/images/`):
- `bold-adventurer.jpg` - Espresso shot
- `sweet-enthusiast.jpg` - Caramel latte
- `zen-minimalist.jpg` - Black coffee, minimal setting
- `night-owl.jpg` - Dark coffee
- `health-nut.jpg` - Coffee with milk/oat milk
- `practical-pragmatist.jpg` - Simple coffee mug

## Icons

Yes - emoji icons next to each answer option for visual polish.

## Quiz Questions (7 questions, Abstract & Quirky style)

### Q1: You find a mysterious door in your house you've never noticed. What do you do?
- 🚀 Kick it open immediately → Bold Adventurer
- 🍯 Hope there's snacks inside → Sweet Enthusiast
- 🧘 Sit and meditate on what it could mean → Zen Minimalist
- 🌙 Wait until midnight to open it → Night Owl
- 🌿 Check if there's fresh air on the other side → Health Nut
- 📋 Google "mysterious doors" first → Practical Pragmatist

### Q2: You're a colour. Which one?
- 🔴 Red - intense, impossible to ignore → Bold Adventurer
- 🩷 Pink - warm, sweet, a little playful → Sweet Enthusiast
- ⚪ White - clean, calm, complete → Zen Minimalist
- 🟣 Deep purple - mysterious, electric → Night Owl
- 🟢 Green - natural, balanced, alive → Health Nut
- 🔵 Grey - reliable, gets the job done → Practical Pragmatist

### Q3: An alien lands and asks you to explain humanity in one object. You hand them:
- ⚔️ A Swiss Army knife → Bold Adventurer
- 🍰 A birthday cake → Sweet Enthusiast
- 🕯️ A single candle → Zen Minimalist
- 🎧 Headphones playing lo-fi beats → Night Owl
- 🥑 An avocado → Health Nut
- 🔧 A roll of duct tape → Practical Pragmatist

### Q4: You're stuck in a time loop. Same day, forever. What's your move?
- 🪂 Try something terrifying every loop → Bold Adventurer
- 🧁 Perfect the ultimate dessert recipe → Sweet Enthusiast
- 📿 Finally learn to truly be present → Zen Minimalist
- 🦉 Stay up all night exploring the empty city → Night Owl
- 🏃 Train for an ultramarathon → Health Nut
- 📊 Optimize the perfect daily routine → Practical Pragmatist

### Q5: Your dream superpower?
- 💥 Super strength - break through anything → Bold Adventurer
- 🧲 Make anyone instantly like you → Sweet Enthusiast
- 🔮 Perfect inner peace, always → Zen Minimalist
- 👁️ Night vision and never needing sleep → Night Owl
- 🌱 Instant healing and infinite stamina → Health Nut
- ⏱️ Freeze time to get more done → Practical Pragmatist

### Q6: You wake up and discover you're a building. What kind?
- 🏔️ A lighthouse on a cliff → Bold Adventurer
- 🏠 A candy shop on a cobblestone street → Sweet Enthusiast
- ⛩️ A quiet temple in the mountains → Zen Minimalist
- 🏚️ A jazz bar that only opens after midnight → Night Owl
- 🌿 A treehouse with a vegetable garden → Health Nut
- 🏢 A really well-organized IKEA → Practical Pragmatist

### Q7: Pick a way to travel through space:
- 🚀 Warp speed, straight through the asteroid belt → Bold Adventurer
- ✨ A ship made of cotton candy clouds → Sweet Enthusiast
- 🌊 Floating silently through a nebula → Zen Minimalist
- 🌑 Drifting past the dark side of the moon → Night Owl
- 🌍 Solar-powered, zero-emission cruiser → Health Nut
- 🛸 Whatever gets there fastest and cheapest → Practical Pragmatist

## Quiz Logic

- Each answer maps to one personality type
- Tally up which personality was selected most across all 7 questions
- Display results as percentages of all personality types
- Show the top result prominently with its coffee recommendation and image
- Show remaining results below with their percentages and coffee pairings
