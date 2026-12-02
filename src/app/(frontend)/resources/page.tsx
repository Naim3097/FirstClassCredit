import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import FAQTabs from "@/components/FAQTabs";
import { faqsToItems } from "@/components/faqItems";
import { getFAQs, getBlogPosts } from "@/lib/content";
import { smartphoneResourcesFAQ } from "@/data/smartphoneFAQ";
import { motorcycleResourcesFAQ } from "@/data/motorcycleResourcesFAQ";
import { blogPosts } from "./blog/posts";
import { blogPostCards } from "./blog/cards";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/resources",
    locale: "en",
    title: "Resources | First Class Credit",
    description:
      "Your complete guide to understanding hire purchase financing, improving your credit profile, and making smart decisions for your motorcycle or smartphone.",
  });
}

export default async function Resources() {
  const [faqMoto, faqPhone, cmsPosts] = await Promise.all([
    getFAQs("en", "resources-motorcycle"),
    getFAQs("en", "resources-smartphone"),
    getBlogPosts("en"),
  ]);
  const motorcycleFAQItems =
    faqMoto.length > 0 ? faqsToItems(faqMoto) : motorcycleResourcesFAQ;
  const smartphoneFAQItems =
    faqPhone.length > 0 ? faqsToItems(faqPhone) : smartphoneResourcesFAQ;
  const posts = cmsPosts.length > 0 ? blogPostCards(cmsPosts) : blogPosts;

  return (
    <>
      {/* ===== HERO ===== */}
      <PageBanner
        eyebrow="Resources"
        title="Learn & Explore"
        body="Your complete guide to understanding hire purchase financing, improving your credit profile, and making smart decisions for your motorcycle or smartphone upgrade."
        image="/woman-hold-phone-about-us-2.jpg"
      >
        <a
          href="/apply"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 md:px-7 py-3 md:py-3.5 bg-[#EE4720] text-white text-[14px] md:text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33]"
        >
          Apply Now
        </a>
        <Link
          href="#faq"
          className="inline-flex items-center gap-1.5 text-white text-[13px] md:text-[14px] font-semibold hover:text-[#47A7DD] transition-colors"
        >
          View FAQs
        </Link>
      </PageBanner>

      <section className="py-14 md:py-20 lg:py-[100px] bg-[#f7f4ef]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="mb-7 md:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[2px] text-blue mb-3">
              Blog
            </p>
            <h2 className="text-[28px] md:text-[40px] font-semibold leading-tight text-deep-blue">
              Latest Articles
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/resources/blog/${post.slug}`}
                className="block bg-white border border-[var(--border-color)] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_8px_32px_rgba(39,42,51,0.08)] hover:-translate-y-0.5 group"
              >
                <div className="relative aspect-[16/9] bg-[var(--bg-primary)]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-5 sm:p-6 md:p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#2C76BB] mb-2">
                    {post.readingTime}
                  </p>
                  <h3 className="text-lg md:text-xl font-semibold text-dark-blue mb-3 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-[15px] leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span className="text-blue font-semibold text-[15px] inline-flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200">
                    Read More
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-14 md:py-20 lg:py-[100px] bg-white">
        <div className="max-w-[800px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="text-center mb-7 md:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[2px] text-blue mb-3">
              Frequently Asked Questions
            </p>
            <h2 className="text-[28px] md:text-[40px] font-semibold leading-tight text-deep-blue">
              Everything You Need to Know
            </h2>
          </div>
          <FAQTabs
            stickyTabs
            motorcycleItems={motorcycleFAQItems}
            smartphoneItems={smartphoneFAQItems}
          />
        </div>
      </section>

      <section className="py-14 md:py-20 lg:py-24" style={{ background: "linear-gradient(135deg, #0d2461 0%, #1a3a7c 40%, #2C76BB 100%)" }}>
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16 text-center">
          <h2 className="text-2xl md:text-[2rem] font-semibold text-white mb-8">
            Still Have Questions?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 bg-orange text-white font-semibold rounded-lg transition-all duration-300 hover:bg-tangerine hover:scale-[1.02]"
            >
              Contact Us
            </Link>
            <a
              href="/apply"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-[14px] border-2 border-white/30 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white/10"
            >
              Apply Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
