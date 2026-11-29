// HauntPlan — local template generator. No model call, no API key.
// Generic costume styles only: no brands, shops, or invented prices.

const COSTUMES = {
  classic: [
    { name: "Classic Witch", pieces: ["Black pointed hat", "Long black dress or robe", "Black boots", "Broomstick prop"] },
    { name: "Pumpkin Spirit", pieces: ["Orange tunic", "Black leggings", "Orange face paint", "Pumpkin headband"] },
    { name: "Friendly Ghost", pieces: ["White sheet-style robe", "White trousers", "White sneakers", "Ghost face mask"] }
  ],
  cute: [
    { name: "Pumpkin Pal", pieces: ["Orange hooded top", "Black shorts", "Orange sneakers", "Pumpkin tote bag"] },
    { name: "Little Bat", pieces: ["Black cape", "Black top and trousers", "Black shoes", "Bat ear headband"] },
    { name: "Candy Corn", pieces: ["Yellow top", "Orange skirt or shorts", "White shoes", "Candy corn hairband"] }
  ],
  vampire: [
    { name: "Classic Vampire", pieces: ["Black cape with red lining", "White shirt and black trousers", "Black dress shoes", "Plastic fangs"] },
    { name: "Vampire Noble", pieces: ["Dark velvet jacket", "Black waistcoat and trousers", "Black boots", "Medallion necklace"] },
    { name: "Modern Vampire", pieces: ["Black leather-style jacket", "Dark jeans", "Black boots", "Red contact-lens-free eye makeup"] }
  ],
  witch: [
    { name: "Forest Witch", pieces: ["Green cloak", "Brown dress", "Boots", "Herb pouch"] },
    { name: "City Witch", pieces: ["Black pointed hat", "Black midi dress", "Ankle boots", "Star pendant"] },
    { name: "Kitchen Witch", pieces: ["Apron over a black dress", "Headscarf", "Comfortable shoes", "Wooden spoon prop"] }
  ],
  zombie: [
    { name: "Classic Zombie", pieces: ["Torn shirt", "Torn trousers", "Old shoes", "Grey-green face paint"] },
    { name: "Zombie Chef", pieces: ["Stained chef jacket", "Torn apron", "Old shoes", "Chef hat"] },
    { name: "Zombie Student", pieces: ["Torn school-style top", "Torn jeans", "Old sneakers", "Backpack prop"] }
  ],
  ghost: [
    { name: "Sheet Ghost", pieces: ["White robe", "White trousers", "White shoes", "White face paint"] },
    { name: "Victorian Ghost", pieces: ["White lace-style dress or shirt", "White trousers or skirt", "White shoes", "White veil"] },
    { name: "Glow Ghost", pieces: ["White hooded top", "White trousers", "White sneakers", "Glow-stick necklace"] }
  ]
};

function venueNotes(venue) {
  return {
    home: "Indoors: keep walkways clear, use battery candles.",
    garden: "Outdoors: have a rain backup, light the paths.",
    hall: "Rented hall: confirm setup time and noise rules with the venue.",
    office: "Office: keep it work-friendly, check the dress code."
  }[venue] || "";
}

function generate() {
  const guests = Math.max(1, parseInt(document.getElementById("guests").value, 10) || 1);
  const budget = Math.max(0, parseFloat(document.getElementById("budget").value) || 0);
  const venue = document.getElementById("venue").value;
  const theme = document.getElementById("theme").value;

  const costumes = COSTUMES[theme] || COSTUMES.classic;
  document.getElementById("costumes").innerHTML = costumes.map(c =>
    `<div class="outfit"><b>${c.name}</b><ul>${c.pieces.map(p => `<li>${p}</li>`).join("")}</ul></div>`
  ).join("");

  const timeline = [
    `Setup (2 hours before): decorate, lay out food table, test music. ${venueNotes(venue)}`,
    `Welcome (first 30 min): guests arrive, hand out name tags, start background music.`,
    `Games (30 min): pumpkin carving or a Halloween quiz, in teams of ${Math.min(guests, 5)} or so.`,
    `Costume contest (30 min): each guest shows their look, everyone votes for best costume.`,
    `Food and music (1 hour): serve the food list below, keep a playlist running.`,
    `Closing (30 min): announce the costume winner, hand out small treats, tidy up.`
  ];
  document.getElementById("timeline").innerHTML = timeline.map(t => `<li>${t}</li>`).join("");

  const foodPerGuest = guests;
  document.getElementById("checklist").innerHTML =
    `<h4>Decor</h4><ul><li>Pumpkins / jack-o'-lanterns</li><li>Fake cobwebs and bats</li><li>Orange and black bunting</li></ul>` +
    `<h4>Music</h4><ul><li>Halloween playlist (spooky classics + party songs)</li><li>Speaker and a backup playlist</li></ul>` +
    `<h4>Food (for about ${foodPerGuest} guests)</h4><ul><li>Finger food and snacks</li><li>Pumpkin soup or a warm main dish</li><li>Drinks and water</li><li>A cake or cupcakes</li></ul>`;

  const share = (pct) => budget > 0 ? `${pct}% — about ${(budget * pct / 100).toFixed(2)} of your budget` : `${pct}% of your budget`;
  document.getElementById("budgetOut").innerHTML = [
    ["Costumes and props", 30], ["Food and drinks", 35],
    ["Decor", 20], ["Music and extras", 15]
  ].map(([label, pct]) => `<li>${label}: ${share(pct)}</li>`).join("");

  document.getElementById("output").hidden = false;
}

document.getElementById("generate").addEventListener("click", generate);
