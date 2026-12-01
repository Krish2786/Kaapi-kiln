import StoryBooklet from '@/components/story/StoryBooklet';
import RoastToCupJourney from '@/components/story/RoastToCupJourney';

export const metadata = {
  title: 'Our Story | Kaapi & Kiln',
  description:
    'Bridging South Indian filter coffee heritage with modern third-wave specialty roasting in terracotta-lined drums.',
};

export default function OurStoryPage() {
  return (
    <div className="bg-canvas text-espresso">
      <h1 className="sr-only">Our Story — Kaapi &amp; Kiln</h1>
      <StoryBooklet />

      <div className="mx-auto max-w-5xl px-4 py-14 pb-28 lg:px-8">
        <RoastToCupJourney />
      </div>
    </div>
  );
}
