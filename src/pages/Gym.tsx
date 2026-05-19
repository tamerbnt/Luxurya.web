import FacilityPage from './FacilityPage';

const gymServices = [
  { name: 'Personal Training', description: 'One-on-one sessions with elite coaches' },
  { name: 'Group Classes', description: 'HIIT, Yoga, Pilates, Spinning' },
  { name: 'Strength Programming', description: 'Customized progressive overload plans' },
  { name: 'Recovery Sessions', description: 'Foam rolling, stretching, cryotherapy' },
];

export default function Gym() {
  return (
    <FacilityPage
      titleKey="gym.title"
      subtitleKey="gym.subtitle"
      descriptionKey="gym.description"
      image="/images/gym-hero.jpg"
      featuresKey="gym.features"
      services={gymServices}
      accentColor="#D4AF37"
      borderColor="border-gold/30"
    />
  );
}
