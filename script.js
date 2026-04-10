const cardData = [
  {
    id: 1,
    title: "Mountain Retreat",
    description: "Experience the tranquility of the high peaks with our guided hiking tours and cozy cabin stays.",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Urban Exploration",
    description: "Discover hidden gems in the heart of the city, from underground art galleries to rooftop cafes.",
    imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Coastal Escape",
    description: "Relax by the turquoise waters and enjoy fresh seafood while watching the sunset over the horizon.",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Forest Sanctuary",
    description: "Reconnect with nature in our eco-friendly lodges nestled deep within ancient pine forests.",
    imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Desert Mirage",
    description: "Unwind under the stars in luxurious desert camps with guided dune safaris and evenings around the fire.",
    imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "River Retreat",
    description: "Float along gentle river currents while enjoying boutique accommodations and riverside dining.",
    imageUrl: "https://images.unsplash.com/photo-1444090542259-0af8fa96557e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    title: "Winter Wonderland",
    description: "Explore snowy forests and cozy cabins with hot cocoa and panoramic mountain views.",
    imageUrl: "https://images.unsplash.com/photo-1519817650390-64a93db511aa?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    title: "Island Hideaway",
    description: "Enjoy private beaches, crystal-clear waters, and island-inspired cuisine in a peaceful retreat.",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    title: "Canyon Vista",
    description: "Feel the thrill of sunrise hikes among towering red-rock canyons and panoramic views.",
    imageUrl: "https://images.unsplash.com/photo-1500530855697-b5d5e3eb8b9f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    title: "Lavender Fields",
    description: "Wander through endless fields of blooming lavender in a romantic countryside escape.",
    imageUrl: "https://images.unsplash.com/photo-1445820131478-1c3b9c88f1f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 11,
    title: "Lakeside Serenity",
    description: "Relax by calm water reflections, private docks, and peaceful evening sunsets.",
    imageUrl: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12,
    title: "Skyscraper Skyline",
    description: "Discover vibrant city lights, rooftop bars, and energetic neighborhoods after dark.",
    imageUrl: "https://images.unsplash.com/photo-1500534314209-1b6c3b9ba32f?auto=format&fit=crop&w=800&q=80"
  }
];

const loadBtn = document.getElementById('load-btn');
const container = document.getElementById('card-container');
const cardsPerPage = 4;
let firstLoad = true;

function getRandomCards() {
  const shuffled = [...cardData];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, cardsPerPage);
}

function renderCards() {
  container.innerHTML = '';
  const nextCards = getRandomCards();

  nextCards.forEach(card => {
    const cardHTML = `
      <div class="card">
        <img src="${card.imageUrl}" alt="${card.title}">
        <div class="card-content">
          <h3>${card.title}</h3>
          <p>${card.description}</p>
        </div>
      </div>
    `;
    container.innerHTML += cardHTML;
  });
}

loadBtn.addEventListener('click', () => {
  renderCards();

  if (firstLoad) {
    loadBtn.textContent = 'Refresh Cards';
    firstLoad = false;
  }
});
