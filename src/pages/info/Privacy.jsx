import PageHeader from '../../components/ui/PageHeader';

const SECTIONS = [
  {
    title: 'Information we collect',
    body: 'We collect information you provide directly, such as your name, email, delivery address, and order history, along with basic usage data like pages visited and items viewed.',
  },
  {
    title: 'How we use your information',
    body: 'We use your information to process orders, personalize your shopping experience, provide customer support, and send order-related updates. Marketing emails are only sent if you opt in via the newsletter form.',
  },
  {
    title: 'Data storage',
    body: 'In this demo application, your cart, wishlist, order history, and saved addresses are stored locally in your browser and are not transmitted to any external server.',
  },
  {
    title: 'Cookies & local storage',
    body: 'We use browser local storage to remember your preferences, such as theme (dark/light mode), cart contents, and login state, so your session persists across visits.',
  },
  {
    title: 'Your choices',
    body: 'You can clear your saved data at any time by clearing your browser\'s local storage, log out from your account menu, or contact support with any privacy-related requests.',
  },
];

export default function Privacy() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Privacy Policy" description="Last updated: January 2026" />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        {SECTIONS.map((s) => (
          <div key={s.title}>
            <h2 className="font-display text-lg font-semibold">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-cream/70">{s.body}</p>
          </div>
        ))}
        <p className="text-xs text-ink/50 dark:text-cream/50">
          This is placeholder policy text for demonstration purposes only.
        </p>
      </div>
    </div>
  );
}
