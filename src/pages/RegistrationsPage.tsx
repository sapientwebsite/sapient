import Navigation from '../framer/navigation';
import Footer from '../framer/footer';
import {
  ownRegistrations,
  amcRegistrations,
  providerRegistrations,
  type Registration,
} from '../data/registrations';

const PRODUCT_ORDER = ['PMS', 'AIF', 'RIA'];
const rank = (p: string) => {
  const i = PRODUCT_ORDER.indexOf(p);
  return i === -1 ? PRODUCT_ORDER.length : i;
};
const providers = [...providerRegistrations].sort(
  (a, b) => rank(a.product!) - rank(b.product!) || a.product!.localeCompare(b.product!),
);

function Table({
  title,
  nameLabel,
  rows,
  showProduct = false,
}: {
  title: string;
  nameLabel: string;
  rows: Registration[];
  showProduct?: boolean;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2
        className="text-[18px] md:text-[24px] font-bold text-[#17231E]"
        style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
      >
        {title}
      </h2>
      <div className="overflow-x-auto rounded-xl border border-[#17231E]/10 bg-white">
        <table
          className="w-full text-left text-[13px] md:text-[16px] text-[rgb(51,65,85)]"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          <thead className="bg-[#A4CF6B]/20 text-[#17231E]">
            <tr>
              <th className="px-4 py-3">Sr. No.</th>
              <th className="px-4 py-3">{nameLabel}</th>
              {showProduct && <th className="px-4 py-3">Product</th>}
              <th className="px-4 py-3">Registration No.</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={`${row.name}-${row.product ?? ''}`} className="border-t border-[#17231E]/10">
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3">{row.name}</td>
                {showProduct && <td className="px-4 py-3">{row.product}</td>}
                <td className="px-4 py-3">{row.number || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function RegistrationsPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF9]">
      <Navigation.Responsive style={{ width: '100%' }} />
      <main className="max-w-[1440px] mx-auto pt-20 pb-40 px-6 md:px-20 flex flex-col gap-12">
        <h1
          className="text-[28px] md:text-[44px] font-bold text-[#17231E]"
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
        >
          Registration Details
        </h1>
        <Table title="Our Registrations" nameLabel="Particulars" rows={ownRegistrations} />
        <Table title="Mutual Fund AMCs" nameLabel="AMC Name" rows={amcRegistrations} />
        <Table title="Other Product Providers" nameLabel="Name" rows={providers} showProduct />
      </main>
      <Footer.Responsive style={{ width: '100%' }} />
    </div>
  );
}
