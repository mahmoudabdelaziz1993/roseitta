import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { OrderForm } from "@/components/OrderForm";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

// Import static JSON content
import siteContent from "@/content/site.json";
import servicesContent from "@/content/services.json";
import galleryContent from "@/content/gallery.json";
import testimonialsContent from "@/content/testimonials.json";

export default function Home() {
  return (
    <main>
      <Navbar
        logo={siteContent.navigation.logo}
        links={siteContent.navigation.links}
        cta={siteContent.navigation.cta}
      />

      <Hero
        tagline={siteContent.hero.tagline}
        title={siteContent.hero.title}
        titleAccent={siteContent.hero.titleAccent}
        titleEnd={siteContent.hero.titleEnd}
        description={siteContent.hero.description}
        primaryCta={siteContent.hero.primaryCta}
        secondaryCta={siteContent.hero.secondaryCta}
      />

      <About
        subtitle={siteContent.about.subtitle}
        title={siteContent.about.title}
        paragraphs={siteContent.about.paragraphs}
        signature={siteContent.about.signature}
        image={siteContent.about.image}
      />

      <Services
        subtitle={servicesContent.subtitle}
        title={servicesContent.title}
        items={servicesContent.items}
      />

      <Gallery
        subtitle={galleryContent.subtitle}
        title={galleryContent.title}
        items={galleryContent.items}
      />

      <OrderForm />

      <Testimonials
        subtitle={testimonialsContent.subtitle}
        title={testimonialsContent.title}
        items={testimonialsContent.items}
      />

      <Footer
        logo={siteContent.navigation.logo}
        tagline={siteContent.footer.tagline}
        explore={siteContent.footer.explore}
        support={siteContent.footer.support}
        newsletter={siteContent.footer.newsletter}
        copyright={siteContent.footer.copyright}
      />
    </main>
  );
}
