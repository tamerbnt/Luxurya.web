import FacilityPage from './FacilityPage';

const aquaServices = [
  { name: 'Hydrotherapy', description: 'Water-based therapeutic treatments' },
  { name: 'Aqua Fitness', description: 'Low-impact water workouts' },
  { name: 'Thermal Experience', description: 'Sauna, steam, and thermal circuits' },
  { name: 'Swimming Coaching', description: 'Technique and endurance training' },
];

export default function Aqua() {
  return (
    <FacilityPage
      titleKey="aqua.title"
      subtitleKey="aqua.subtitle"
      descriptionKey="aqua.description"
      image="/images/aqua-hero.jpg"
      featuresKey="aqua.features"
      services={aquaServices}
      accentColor="#1A6B6B"
      borderColor="border-aqua-accent/30"
    />
  );
}
