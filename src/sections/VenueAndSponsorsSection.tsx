
import React from 'react';
import { CinemaReveal } from '../components/CinemaReveal';

interface Sponsor {
  number: string;
  name: string;
  organisation: string;
  designation?: string;
  department?: string;
  batch?: string;
  logo?: string;
  logoAlt?: string;
}

const goldenSponsors: Sponsor[] = [
  {
    number: '01',
    name: 'Mr. Shanthababu Pandian',
    organisation: 'S-Square Dot AI',
    logo: '/assets/sponsors/s-square-dot-ai.webp',
    logoAlt: 'S-Square Dot AI logo',
  },
  {
    number: '02',
    name: 'Mr. Vishall Imayaveeran',
    organisation: 'Shri Vari Agro Mill',
    designation: 'Director',
    department: 'Information Technology',
    batch: '2015',
  },
];

interface SponsorCardProps {
  sponsor: Sponsor;
}

const SponsorCard: React.FC<SponsorCardProps> = ({ sponsor }) => {
  return (
    <div
      className="
        group relative w-full aspect-square min-w-0
        flex flex-col items-center justify-between
        overflow-hidden
        bg-[#090807]
        border border-[#5B0F18]/80
        p-5 sm:p-6 lg:p-7
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#E5A93C]
        hover:shadow-[0_0_28px_rgba(229,169,60,0.18)]
      "
    >
      {/* Inner vintage border */}
      <div className="absolute inset-[7px] border border-[#E5A93C]/15 pointer-events-none" />

      {/* Top gold accent */}
      <div className="absolute top-0 left-0 w-12 h-[3px] bg-[#E5A93C] transition-all duration-500 group-hover:w-full" />

      {/* Header */}
      <div className="relative z-10 w-full flex justify-between items-center">
        <span className="font-typewriter text-xs tracking-widest text-[#A83A45]">
          {sponsor.number}
        </span>

        <span className="font-typewriter text-[10px] tracking-[0.2em] text-[#E5A93C] uppercase">
          GOLD SPONSOR
        </span>
      </div>

      {/* Main sponsor information */}
      <div className="relative z-10 w-full flex flex-col items-center text-center flex-1 justify-center py-5">

        <h4 className="font-cinema-serif font-bold text-xl sm:text-2xl lg:text-[27px] leading-tight uppercase text-[#F2ECE1] max-w-full break-words">
          {sponsor.name}
        </h4>

        <div className="flex items-center justify-center gap-3 my-4 w-full">
          <span className="h-px flex-1 max-w-12 bg-[#8B1E2D]" />
          <span className="text-[#E5A93C] text-xs">✦</span>
          <span className="h-px flex-1 max-w-12 bg-[#8B1E2D]" />
        </div>

        {sponsor.designation && (
          <p className="font-typewriter text-[10px] sm:text-xs tracking-[0.15em] uppercase text-[#C9A15A] mb-2">
            {sponsor.designation}
          </p>
        )}

        <p className="font-editorial-serif text-base sm:text-lg text-[#F2ECE1] font-medium">
          {sponsor.organisation}
        </p>

        {/* Organisation logo */}
        {sponsor.logo && (
          <div className="mt-4 w-32 h-16 sm:w-36 sm:h-[72px] bg-[#F2ECE1] rounded-sm p-2 flex items-center justify-center">
            <img
              src={sponsor.logo}
              alt={sponsor.logoAlt || sponsor.organisation}
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>
        )}

        {/* Alumni details */}
        {sponsor.department && sponsor.batch && (
          <div className="mt-4 pt-3 border-t border-[#E5A93C]/25 w-full">
            <p className="font-typewriter text-[9px] tracking-[0.2em] text-[#C9A15A] uppercase">
              SVCE ALUMNUS
            </p>

            <p className="font-editorial-serif text-sm text-[#F2ECE1] mt-2">
              {sponsor.department}
            </p>

            <p className="font-typewriter text-xs text-[#E5A93C] mt-1">
              BATCH {sponsor.batch}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="relative z-10 w-full flex justify-between items-center border-t border-[#5B0F18]/60 pt-3">
        <span className="font-typewriter text-[9px] tracking-wider text-[#F2ECE1]/40 uppercase">
          HACKIT 5.0
        </span>

        
      </div>
    </div>
  );
};

export const VenueAndSponsorsSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#070605] text-[#F2ECE1] py-16 sm:py-20 lg:py-24 border-b-4 border-[#5B0F18]">

      {/* Background Atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(91,15,24,0.12), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <CinemaReveal variant="pop">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <p className="font-typewriter text-xs tracking-[0.26em] uppercase text-[#E5A93C] mb-4">
              HACKIT 5.0 · WITH GRATITUDE
            </p>

            <h3 className="mahaan-heading text-3xl sm:text-4xl lg:text-5xl uppercase">
              THE PEOPLE BEHIND THE SHOW
            </h3>

            <p className="font-editorial-serif text-sm sm:text-base text-[#F2ECE1]/60 mt-4">
              A special acknowledgement to our Golden Sponsors.
            </p>

            <div className="flex items-center justify-center gap-3 mt-6">
              <span className="h-px w-12 bg-[#5B0F18]" />
              <span className="text-[#E5A93C] text-xs">✦</span>
              <span className="h-px w-12 bg-[#5B0F18]" />
            </div>
          </div>
        </CinemaReveal>

        {/* Golden Sponsors and Director's Chair */}
        <CinemaReveal variant="fade">
          <div
            className="
              grid grid-cols-1
              xl:grid-cols-[1fr_0.9fr_1fr]
              gap-6 xl:gap-5
              items-center
              max-w-[1250px] mx-auto
            "
          >

            {/* LEFT: Shanthababu */}
            <div className="order-2 xl:order-1 w-full max-w-[360px] mx-auto">
              <SponsorCard sponsor={goldenSponsors[0]} />
            </div>

            {/* CENTRE: Director's Chair */}
            <div
              className="
                relative order-1 xl:order-2
                min-h-[260px] sm:min-h-[320px] xl:min-h-[390px]
                overflow-hidden
              "
            >
              <div
                className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage:
                    "url('/assets/backgrounds/sponsor-director-chair.png')",
                }}
                aria-hidden="true"
              />

              <div className="absolute inset-0 bg-black/30 pointer-events-none" />

              <div className="absolute inset-0 bg-gradient-to-r from-[#070605]/35 via-transparent to-[#070605]/35 pointer-events-none" />

              <div className="absolute inset-0 bg-gradient-to-t from-[#070605]/80 via-transparent to-[#070605]/20 pointer-events-none" />

              <div className="absolute inset-x-0 bottom-4 sm:bottom-6 text-center">
                <span className="font-typewriter text-[9px] sm:text-xs tracking-[0.3em] text-[#E5A93C] uppercase">
                  HACKIT 5.0
                </span>

                <div className="flex items-center justify-center gap-3 mt-2">
                  <span className="h-px w-8 bg-[#8B1E2D]" />
                  <span className="text-[#E5A93C] text-xs">✦</span>
                  <span className="h-px w-8 bg-[#8B1E2D]" />
                </div>

                <p className="font-cinema-serif text-xs sm:text-sm tracking-[0.18em] uppercase text-[#F2ECE1] mt-2">
                  Behind Every Great Show
                </p>
              </div>
            </div>

            {/* RIGHT: Vishall */}
            <div className="order-3 w-full max-w-[360px] mx-auto">
              <SponsorCard sponsor={goldenSponsors[1]} />
            </div>

          </div>
        </CinemaReveal>

        {/* Closing Note */}
        <CinemaReveal variant="fade">
          <div className="text-center mt-12 sm:mt-14">
            <p className="font-typewriter text-[9px] sm:text-xs tracking-[0.22em] uppercase text-[#E5A93C]/80">
              A SPECIAL THANK YOU
            </p>

            <p className="font-editorial-serif text-sm text-[#F2ECE1]/50 mt-3">
              To everyone who believes in the next generation of innovators.
            </p>
          </div>
        </CinemaReveal>

      </div>
    </section>
  );
};
