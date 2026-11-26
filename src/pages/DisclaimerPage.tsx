import Navigation from '../framer/navigation';
import Footer from '../framer/footer';
import Disclaimer from '../framer/disclaimer';
import { fme, ifscaDisclaimer } from '../data/ifscFme';

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF9]">
      <Navigation.Responsive
        style={{ width: '100%' }}
      />
      <main className="max-w-[1440px] mx-auto pt-20 pb-40 px-6 md:px-20">
        <Disclaimer.Responsive
          style={{ width: '100%' }}
        />
        <section className="mt-10 md:mt-14 flex flex-col gap-3">
          <h2
            className="text-[16px] md:text-[24px] font-bold text-[#17231E]"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            IFSCA Disclaimer
          </h2>
          <p
            className="text-[12px] md:text-[20px] font-medium tracking-[0.01em] leading-[150%] text-[rgb(51,65,85)]"
            style={{ fontFamily: '"Satoshi", sans-serif' }}
          >
            {fme.legalName} is registered with the International Financial Services Centres Authority (IFSCA) as a {fme.category} (Registration No. {fme.registrationNumber}). {ifscaDisclaimer}
          </p>
        </section>
      </main>
      <Footer.Responsive
        style={{ width: '100%' }}
      />
    </div>
  );
}
