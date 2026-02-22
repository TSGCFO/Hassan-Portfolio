export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Chen",
    role: "CTO",
    company: "LogiFlow Solutions",
    quote: "Hassan transformed our billing chaos into a streamlined system. The platform he built reduced our processing time by 70% and virtually eliminated billing errors. He's not just a developer — he's a true technical partner."
  },
  {
    name: "Michael Torres",
    role: "VP of Operations",
    company: "TSG Commerce",
    quote: "Working with Hassan was a game-changer. He understood our fulfillment challenges deeply and built a solution that scaled with our growth from 2,000 to 10,000+ monthly orders seamlessly."
  },
  {
    name: "Priya Patel",
    role: "Founder",
    company: "TalentBridge HR",
    quote: "Hassan didn't just build our recruitment platform — he helped us rethink our entire hiring workflow. His technical expertise combined with genuine business understanding is rare and incredibly valuable."
  }
];
