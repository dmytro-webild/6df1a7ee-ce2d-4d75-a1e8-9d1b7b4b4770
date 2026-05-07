"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Award, Clock, Globe, LayoutDashboard, ShieldCheck, Timer, TrendingUp, User, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Support",
          id: "contact",
        },
      ]}
      brandName="QuizMaster"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "plain",
      }}
      title="Master Your Knowledge with QuizMaster"
      description="Engage in competitive quizzing with real-time timers, global leaderboards, and diverse categories. The ultimate platform for testing your skills."
      testimonials={[
        {
          name: "Sarah Jenkins",
          handle: "@sjenkins",
          testimonial: "QuizMaster changed how we run internal company training!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-smiling-middle-aged-business-leader_1262-4845.jpg",
        },
        {
          name: "Mark Evans",
          handle: "@mevans",
          testimonial: "The leaderboard feature is addictive. Love it!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg",
        },
        {
          name: "Lucy Chen",
          handle: "@lchen",
          testimonial: "Intuitive interface and reliable performance. Top tier.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-content-pretty-businesswoman-glasses_1262-1740.jpg",
        },
        {
          name: "David Wu",
          handle: "@dwu",
          testimonial: "Perfect for keeping students engaged in remote learning.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pensive-person-alone-corridor-serious_1262-1042.jpg",
        },
        {
          name: "Elena Rodriguez",
          handle: "@erod",
          testimonial: "Easy to set up, highly professional feel.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/financial-program-user-interface-pc-screen-home-office-desk_482257-118861.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-view-black-woman-smile-camera_197531-33139.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-teacher_23-2148635365.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/selfie-portrait-videocall_23-2149186128.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-businesswoman-prepared-meeting_1098-2188.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1665.jpg",
          alt: "User 5",
        },
      ]}
      avatarText="Trusted by 10,000+ educators"
      marqueeItems={[
        {
          type: "text",
          text: "Real-time Scoring",
        },
        {
          type: "text",
          text: "Global Leaderboards",
        },
        {
          type: "text",
          text: "Adaptive Difficulty",
        },
        {
          type: "text",
          text: "LMS Integration",
        },
        {
          type: "text",
          text: "Multi-category Support",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <AboutMetric
      useInvertedBackground={false}
      title="Built for Scale"
      metrics={[
        {
          icon: Clock,
          label: "Quizzes Taken",
          value: "1.2M+",
        },
        {
          icon: User,
          label: "Active Users",
          value: "500k+",
        },
        {
          icon: Globe,
          label: "Countries",
          value: "120+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Timer,
          title: "Precision Timer",
          description: "Strict time controls for competitive environments.",
        },
        {
          icon: TrendingUp,
          title: "Leaderboard Analytics",
          description: "Track ranking in real-time across various segments.",
        },
        {
          icon: LayoutDashboard,
          title: "Multiple Categories",
          description: "Organized quiz pools across hundreds of topics.",
        },
      ]}
      title="Comprehensive Quiz Tools"
      description="Everything you need to host, take, and manage quizzes seamlessly."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          name: "Basic",
          price: "$0",
          features: [
            "10 Quizzes/mo",
            "Community Support",
            "Basic Leaderboard",
          ],
          buttons: [
            {
              text: "Get Started",
            },
          ],
        },
        {
          id: "pro",
          name: "Pro",
          price: "$29",
          features: [
            "Unlimited Quizzes",
            "Priority Support",
            "Advanced Analytics",
            "Custom branding",
          ],
          buttons: [
            {
              text: "Upgrade",
            },
          ],
          badge: "Popular",
        },
        {
          id: "enterprise",
          name: "Enterprise",
          price: "Custom",
          features: [
            "API Access",
            "SSO Login",
            "Dedicated Account Manager",
          ],
          buttons: [
            {
              text: "Contact Us",
            },
          ],
        },
      ]}
      title="Flexible Pricing Plans"
      description="Choose the perfect plan for your classroom or team."
    />
  </div>

  <div id="metrics-details" data-section="metrics-details">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: Award,
          title: "Highest Score",
          value: "98.5%",
        },
        {
          id: "m2",
          icon: Zap,
          title: "Avg Speed",
          value: "12s",
        },
        {
          id: "m3",
          icon: ShieldCheck,
          title: "Completion Rate",
          value: "99.2%",
        },
      ]}
      title="Key Engagement Stats"
      description="Evidence-based metrics showcasing user performance and growth."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alice Miller",
          role: "Professor",
          company: "Tech University",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-black-suit_23-2148401442.jpg",
        },
        {
          id: "t2",
          name: "Bob Smith",
          role: "Principal",
          company: "Global High",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-entrepreneur-woman_23-2148898746.jpg",
        },
        {
          id: "t3",
          name: "Charlie Day",
          role: "Headmaster",
          company: "Creative Academy",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-smiling-businessman_1163-3880.jpg",
        },
        {
          id: "t4",
          name: "Dana White",
          role: "Lead Tutor",
          company: "Online Edu",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-asian-businessman-businesswoman-meeting-brainstorming-some-new-ideas-about-project_7861-2781.jpg",
        },
        {
          id: "t5",
          name: "Eve Adams",
          role: "Instructor",
          company: "Code Lab",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-attractive-businesswoman-crossing-arms_1262-4724.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "4.9/5",
          label: "Avg Rating",
        },
        {
          value: "95%",
          label: "Satisfaction",
        },
        {
          value: "100+",
          label: "Universities",
        },
      ]}
      title="What Educators Say"
      description="Trusted by teachers and team leads around the world."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do I create a quiz?",
          content: "Simply use our drag-and-drop editor.",
        },
        {
          id: "f2",
          title: "Can I integrate with my LMS?",
          content: "Yes, we support all major LMS platforms via LTI.",
        },
        {
          id: "f3",
          title: "Is there a free tier?",
          content: "Absolutely, our Basic plan is forever free.",
        },
      ]}
      sideTitle="Questions? We've Got Answers"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Stay Updated"
      title="Ready to Start Quizzing?"
      description="Join thousands of satisfied educators. Sign up now and elevate your classroom experience."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/group-asia-businessman-businesswoman-using-computer-presentation-communication-meeting-brainstorming-ideas_7861-3141.jpg"
      logoText="QuizMaster"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Help Center",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
