const travelData = [
   {
  id: 1,
  title: "Hidden Beaches of Bali",
  description: "Beyond the famous shores lies a quieter Bali — secret coves, turquoise waters and untouched sands waiting to be explored.",
  image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  author: "Esai",
  date: "Feb 10, 2026",
  category: "travel"
},
  {
    id: 2,
    title: "Mountain Escape Adventure",
    description: "A breathtaking mountain journey.",
    image:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  author: "Esai",
    content:
      "Detailed mountain experience article content...",
    author: "John Doe",
    date: "Feb 22, 2026",
  },
  {
  id: 3,
  title: "Hidden Beaches of Bali",
  description: "Beyond the famous shores lies a quieter Bali — secret coves, turquoise waters and untouched sands waiting to be explored.",
  image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  author: "Esai",
  date: "Feb 10, 2026",
  category: "travel"
},
{
  id: 4,
  title: "A Weekend in Paris",
  description: "From sunrise at Montmartre to midnight walks near the Seine, Paris is romance woven into every street corner.",
  image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a",
  author: "Esai",
  date: "Feb 8, 2026",
  category: "travel"
},
{
  id: 5,
  title: "Safari Adventure in Kenya",
  description: "Witness the Great Migration and experience wildlife like never before across the golden savannahs of Kenya.",
  image: "https://images.unsplash.com/photo-1516426122078-c23e76319801",
  author: "Esai",
  date: "Feb 6, 2026",
  category: "travel"
},
{
  id: 6,
  title: "Exploring Tokyo at Night",
  description: "Neon lights, ramen stalls and futuristic vibes — Tokyo after dark feels like stepping into another world.",
  image: "https://images.unsplash.com/photo-1505069446780-4ef442b5207f",
  author: "Esai",
  date: "Feb 5, 2026",
  category: "travel"
},
{
  id: 7,
  title: "Iceland’s Northern Lights",
  description: "Chasing the Aurora Borealis across frozen landscapes is a magical experience beyond imagination.",
  image: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66",
  author: "Esai",
  date: "Feb 3, 2026",
  category: "travel"
},
{
  id: 8,
  title: "Road Trip Across California",
  description: "From Big Sur cliffs to Los Angeles sunsets, California’s highways tell unforgettable stories.",
  image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  author: "Esai",
  date: "Feb 1, 2026",
  category: "travel"
},
{
  id: 9,
  title: "The Magic of Cappadocia",
  description: "Hot air balloons floating over fairy chimneys create one of the most surreal views on Earth.",
  image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  author: "Esai",
  date: "Jan 29, 2026",
  category: "travel"
},
{
  id: 10,
  title: "Discovering Dubai’s Desert",
  description: "Golden dunes, camel rides and Arabian sunsets redefine luxury adventure in Dubai.",
  image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
  author: "Esai",
  date: "Jan 28, 2026",
  category: "travel"
},
{
  id: 11,
  title: "Backpacking Through Thailand",
  description: "Island hopping, street food and vibrant markets make Thailand a backpacker’s paradise.",
  image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  author: "Esai",
  date: "Jan 25, 2026",
  category: "travel"
},
{
  id: 12,
  title: "The Beauty of Switzerland",
  description: "Snow-capped peaks, peaceful villages and scenic train rides define Swiss perfection.",
  image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  author: "Esai",
  date: "Jan 22, 2026",
  category: "travel"
},
{
  id: 13,
  title: "Exploring Rome’s History",
  description: "Walk through ancient ruins and timeless architecture in the Eternal City.",
  image: "https://images.unsplash.com/photo-1526481280690-7b8f6f9d1f3b",
  author: "Esai",
  date: "Jan 20, 2026",
  category: "travel"
},
{
  id: 14,
  title: "Santorini Sunsets",
  description: "White domes and golden skies make Santorini’s sunsets unforgettable.",
  image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  author: "Esai",
  date: "Jan 18, 2026",
  category: "travel"
},
{
  id: 15,
  title: "Adventure in Patagonia",
  description: "Glaciers, rugged mountains and wild landscapes make Patagonia a dream for explorers.",
  image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  author: "Esai",
  date: "Jan 15, 2026",
  category: "travel"
},
{
  id: 16,
  title: "Venice Canal Cruise",
  description: "Drifting through Venice’s canals reveals romance in every ripple of water.",
  image: "https://images.unsplash.com/photo-1526481280690-7b8f6f9d1f3b",
  author: "Esai",
  date: "Jan 12, 2026",
  category: "travel"
},
{
  id: 17,
  title: "New York City Vibes",
  description: "Skyscrapers, Broadway lights and endless energy define NYC.",
  image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59",
  author: "Esai",
  date: "Jan 10, 2026",
  category: "travel"
},
{
  id: 18,
  title: "Exploring the Himalayas",
  description: "Trekking through the Himalayas is a spiritual and physical journey combined.",
  image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  author: "Esai",
  date: "Jan 8, 2026",
  category: "travel"
},
{
  id: 19,
  title: "Maldives Island Escape",
  description: "Crystal-clear lagoons and overwater villas create paradise on Earth.",
  image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  author: "Esai",
  date: "Jan 6, 2026",
  category: "travel"
},
{
  id: 20,
  title: "Canadian Rockies Journey",
  description: "Turquoise lakes and dramatic peaks make the Rockies breathtaking.",
  image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  author: "Esai",
  date: "Jan 4, 2026",
  category: "travel"
},
{
  id: 21,
  title: "Barcelona Cultural Tour",
  description: "Gaudí architecture and Mediterranean vibes blend perfectly in Barcelona.",
  image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
  author: "Esai",
  date: "Jan 2, 2026",
  category: "travel"
},
{
  id: 22,
  title: "Machu Picchu Expedition",
  description: "Ancient ruins high in the Andes tell stories of the Inca civilization.",
  image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
  author: "Esai",
  date: "Dec 30, 2025",
  category: "travel"
},
{
  id: 23,
  title: "Exploring Istanbul",
  description: "Where East meets West — Istanbul offers history, culture and flavor.",
  image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
  author: "Esai",
  date: "Dec 28, 2025",
  category: "travel"
},
{
  id: 24,
  title: "Great Wall of China Walk",
  description: "Walking along the Great Wall feels like stepping through history.",
  image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  author: "Esai",
  date: "Dec 26, 2025",
  category: "travel"
},
{
  id: 25,
  title: "Sydney Harbour Views",
  description: "Opera House views and coastal walks define Sydney’s beauty.",
  image: "https://images.unsplash.com/photo-1506976785307-8732e854ad89",
  author: "Esai",
  date: "Dec 24, 2025",
  category: "travel"
},
{
  id: 26,
  title: "Petra’s Ancient Wonders",
  description: "Carved into red sandstone cliffs, Petra feels like a hidden kingdom.",
  image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  author: "Esai",
  date: "Dec 22, 2025",
  category: "travel"
},
{
  id: 27,
  title: "Amazon Rainforest Adventure",
  description: "Explore biodiversity and vibrant ecosystems deep in the Amazon.",
  image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  author: "Esai",
  date: "Dec 20, 2025",
  category: "travel"
},
{
  id: 28,
  title: "Dubai Marina Nights",
  description: "Luxury yachts and glowing skyscrapers light up Dubai Marina.",
  image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
  author: "Esai",
  date: "Dec 18, 2025",
  category: "travel"
},
{
  id: 29,
  title: "Prague Old Town Walk",
  description: "Cobblestone streets and medieval charm define Prague’s magic.",
  image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  author: "Esai",
  date: "Dec 16, 2025",
  category: "travel"
},
{
  id: 30,
  title: "Exploring Seoul",
  description: "Modern skyscrapers meet ancient palaces in vibrant Seoul.",
  image: "https://images.unsplash.com/photo-1505069446780-4ef442b5207f",
  author: "Esai",
  date: "Dec 14, 2025",
  category: "travel"
},
{
  id: 31,
  title: "Moroccan Desert Camp",
  description: "Spend a night under the stars in the Sahara’s golden dunes.",
  image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
  author: "Esai",
  date: "Dec 12, 2025",
  category: "travel"
},
{
  id: 32,
  title: "Norway Fjord Cruise",
  description: "Sail through dramatic fjords surrounded by towering cliffs.",
  image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  author: "Esai",
  date: "Dec 10, 2025",
  category: "travel"
}
];

export default travelData;