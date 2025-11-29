export interface Memory {
  id: string;
  laneId: string;
  title: string;
  description: string;
  timestamp: string;
  images: string[];
}

export const mockMemories: Memory[] = [
  // Summer in Whistler (laneId: 1)
  {
    id: "m1",
    laneId: "1",
    title: "Arriving at the cabin",
    description:
      "Finally made it after a long drive. The views from the balcony are absolutely breathtaking.",
    timestamp: "2024-08-15T14:30:00",
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=90",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=90",
    ],
  },
  {
    id: "m2",
    laneId: "1",
    title: "Morning hike to Garibaldi Lake",
    description:
      "Woke up early to catch the sunrise. The turquoise water was even more stunning in person.",
    timestamp: "2024-08-16T06:00:00",
    images: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=90",
    ],
  },
  {
    id: "m3",
    laneId: "1",
    title: "Sunset at Whistler Village",
    description:
      "Explored the village and found this amazing spot to watch the sunset over the mountains.",
    timestamp: "2024-08-16T19:45:00",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=90",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=90",
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200&q=90",
    ],
  },
  {
    id: "m4",
    laneId: "1",
    title: "Mountain biking adventure",
    description: "Rented bikes and hit the trails. Such an adrenaline rush!",
    timestamp: "2024-08-17T10:00:00",
    images: [
      "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=1200&q=90",
    ],
  },

  // Sarah & Tom's Wedding (laneId: 2)
  {
    id: "m5",
    laneId: "2",
    title: "Getting ready",
    description:
      "The excitement in the air was palpable. Sarah looked absolutely radiant.",
    timestamp: "2024-06-22T10:00:00",
    images: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=90",
    ],
  },
  {
    id: "m6",
    laneId: "2",
    title: "The ceremony",
    description:
      "Not a dry eye in the house. Their vows were so heartfelt and beautiful.",
    timestamp: "2024-06-22T15:00:00",
    images: [
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=90",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&q=90",
    ],
  },
  {
    id: "m7",
    laneId: "2",
    title: "First dance",
    description: "They danced like nobody was watching. Pure magic.",
    timestamp: "2024-06-22T20:30:00",
    images: [
      "https://images.unsplash.com/photo-1529636798458-92182e662485?w=1200&q=90",
    ],
  },

  // Tokyo Adventures (laneId: 3)
  {
    id: "m8",
    laneId: "3",
    title: "Shibuya Crossing",
    description:
      "Standing in the middle of the world's busiest intersection. An overwhelming yet exhilarating experience.",
    timestamp: "2024-03-10T18:00:00",
    images: [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=90",
    ],
  },
  {
    id: "m9",
    laneId: "3",
    title: "Tsukiji Fish Market",
    description:
      "The freshest sushi I've ever had. Woke up at 5am and it was totally worth it.",
    timestamp: "2024-03-11T06:30:00",
    images: [
      "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200&q=90",
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=90",
    ],
  },
  {
    id: "m10",
    laneId: "3",
    title: "Cherry blossoms at Ueno Park",
    description: "We got lucky with the timing. The sakura were in full bloom.",
    timestamp: "2024-03-12T14:00:00",
    images: [
      "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1200&q=90",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=90",
    ],
  },

  // Emma's First Year (laneId: 4)
  {
    id: "m11",
    laneId: "4",
    title: "Welcome to the world",
    description:
      "The moment we first held her. Nothing could have prepared us for this love.",
    timestamp: "2024-02-04T08:23:00",
    images: [
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1200&q=90",
    ],
  },
  {
    id: "m12",
    laneId: "4",
    title: "First smile",
    description: "She smiled at us for the first time today. My heart melted.",
    timestamp: "2024-04-15T16:00:00",
    images: [
      "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=1200&q=90",
    ],
  },
  {
    id: "m13",
    laneId: "4",
    title: "First steps",
    description:
      "She took her first wobbly steps today! So proud of our little one.",
    timestamp: "2024-11-20T11:30:00",
    images: [
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=90",
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&q=90",
    ],
  },

  // Emma's Second Year (laneId: 5)
  {
    id: "m14",
    laneId: "5",
    title: "Second birthday party",
    description:
      "A magical unicorn-themed party. She loved every minute of it!",
    timestamp: "2024-02-03T15:00:00",
    images: [
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&q=90",
      "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=1200&q=90",
    ],
  },
];

export function getMemoriesByLaneId(laneId: string): Memory[] {
  return mockMemories
    .filter((m) => m.laneId === laneId)
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
}
