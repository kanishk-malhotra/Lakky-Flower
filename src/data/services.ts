export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  items: string[];
  images: string[];
}

export const services: Service[] = [
  {
    id: 'wedding',
    title: 'Wedding Decoration',
    icon: 'Heart',
    description: 'Create unforgettable wedding memories with stunning floral arrangements.',
    items: [
      'Stage & Mandap Decoration',
      'Entry Gate Decoration',
      'Floral Theme Wedding Setup',
      'Reception Hall Decoration'
    ],
    images: [
      'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg',
      'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg',
      'https://images.pexels.com/photos/2306277/pexels-photo-2306277.jpeg',
      
      
      'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg'
    ]
  },
  {
    id: 'car',
    title: 'Car Decoration',
    icon: 'Car',
    description: 'Make your special ride even more special with beautiful car decoration services.',
    items: [
      'Wedding Car Decoration',
      'Anniversary & Surprise Decoration',
      'Artificial & Fresh Flower Car Decor'
    ],
    images: [
      'https://images.pexels.com/photos/14745477/pexels-photo-14745477.jpeg',
      'https://images.pexels.com/photos/19894151/pexels-photo-19894151.jpeg',
      'https://images.pexels.com/photos/23997981/pexels-photo-23997981.jpeg',
      'https://images.pexels.com/photos/17540373/pexels-photo-17540373.jpeg'
    ]
  },
  {
    id: 'birthday',
    title: 'Birthday & Party Decoration',
    icon: 'Cake',
    description: 'Celebrate birthdays and parties with vibrant decorations that bring joy and excitement.',
    items: [
      'Balloon & Flower Decoration',
      'Theme-Based Decoration',
      'Kids & Adult Birthday Decor'
    ],
    images: [
      'https://images.pexels.com/photos/19481253/pexels-photo-19481253.jpeg',
      'https://images.pexels.com/photos/14457430/pexels-photo-14457430.jpeg',
      'https://images.pexels.com/photos/14457436/pexels-photo-14457436.jpeg',
      'https://images.pexels.com/photos/14187989/pexels-photo-14187989.jpeg',
      'https://images.pexels.com/photos/796606/pexels-photo-796606.jpeg'
    ]
  },
  {
    id: 'home',
    title: 'Home & Office Decoration',
    icon: 'Home',
    description: 'Transform your home or office space with elegant floral arrangements.',
    items: [
      'House Warming Decoration',
      'Office Opening Decoration',
      'Festive & Seasonal Decor'
    ],
    images: [
      'https://images.pexels.com/photos/1475938/pexels-photo-1475938.jpeg',
      'https://images.pexels.com/photos/15954483/pexels-photo-15954483.jpeg',
      'https://images.pexels.com/photos/32579240/pexels-photo-32579240.jpeg',
      'https://images.pexels.com/photos/7688081/pexels-photo-7688081.jpeg'
    ]
  },
  {
    id: 'religious',
    title: 'Religious & Festival Decoration',
    icon: 'Flame',
    description: 'Celebrate religious occasions and festivals with traditional and contemporary decoration styles.',
    items: [
      'Temple Decoration',
      'Pooja & Function Decoration',
      'Festival Flower Arrangements'
    ],
    images: [
      'https://images.pexels.com/photos/23953042/pexels-photo-23953042.jpeg',
      'https://images.pexels.com/photos/28489434/pexels-photo-28489434.jpeg',
      'https://images.pexels.com/photos/20379973/pexels-photo-20379973.jpeg',
      'https://images.pexels.com/photos/13725452/pexels-photo-13725452.jpeg'
    ]
  }
];
