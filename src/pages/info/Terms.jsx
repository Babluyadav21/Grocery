import PageHeader from '../../components/ui/PageHeader';

const SECTIONS = [
  {
    title: '1. Using our service',
    body: 'By placing an order through Harvest & Co., you confirm that the information you provide is accurate and that you are authorized to use the payment method selected at checkout.',
  },
  {
    title: '2. Orders & availability',
    body: 'Product availability, pricing, and delivery windows shown in the app are estimates and may change based on stock levels at our fulfillment hubs. We will notify you of any substitutions or delays.',
  },
  {
    title: '3. Delivery',
    body: 'Delivery times are estimates, not guarantees. Free delivery applies automatically to qualifying orders as described on our Delivery Info page.',
  },
  {
    title: '4. Returns & refunds',
    body: 'Refunds and replacements for damaged, spoiled, missing, or incorrect items are handled per our Returns policy. Requests should be submitted within the timeframes listed there.',
  },
  {
    title: '5. Account responsibility',
    body: 'You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.',
  },
  {
    title: '6. Changes to these terms',
    body: 'We may update these terms from time to time. Continued use of the app after changes are posted constitutes acceptance of the updated terms.',
  },
];

export default function Terms() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Terms of Service" description="Last updated: January 2026" />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        {SECTIONS.map((s) => (
          <div key={s.title}>
            <h2 className="font-display text-lg font-semibold">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-cream/70">{s.body}</p>
          </div>
        ))}
        <p className="text-xs text-ink/50 dark:text-cream/50">
          This is placeholder legal text for demonstration purposes and does not constitute an actual binding agreement.
        </p>
      </div>
    </div>
  );
}
