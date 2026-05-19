import FacilityPage from './FacilityPage';

const salonServices = [
  { name: 'Hair Artistry', description: 'Cut, color, and styling by masters' },
  { name: 'Skin Rejuvenation', description: 'Advanced facial treatments' },
  { name: 'Body Contouring', description: 'Sculpting and toning therapies' },
  { name: 'Bridal Packages', description: 'Complete wedding day preparation' },
];

export default function Salon() {
  return (
    <FacilityPage
      titleKey="salon.title"
      subtitleKey="salon.subtitle"
      descriptionKey="salon.description"
      image="/images/salon-hero.jpg"
      featuresKey="salon.features"
      services={salonServices}
      accentColor="#C49090"
      borderColor="border-rose-accent/30"
    />
  );
}
