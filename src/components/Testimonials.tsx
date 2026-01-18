import { Quote, Star, Linkedin } from 'lucide-react';
import { memo } from 'react';
import ScrollReveal from './ScrollReveal';
import Tilt3D from './Tilt3D';
import OptimizedImage from './OptimizedImage';

const testimonials = [
  {
    id: 1,
    name: 'Dr. Maria Santos',
    role: 'Professor, Computer Science',
    company: 'DLSU-D',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    quote: 'John consistently demonstrated exceptional problem-solving skills and technical expertise throughout his academic career. His capstone project showcased professional-grade development practices.',
    rating: 5,
    linkedin: 'https://linkedin.com'
  },
  {
    id: 2,
    name: 'Robert Chen',
    role: 'Senior Software Engineer',
    company: 'Tech Solutions Inc.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    quote: 'Working with John during his internship was a pleasure. He quickly adapted to our tech stack and contributed meaningful code improvements that are still in production today.',
    rating: 5,
    linkedin: 'https://linkedin.com'
  },
  {
    id: 3,
    name: 'Sarah Mitchell',
    role: 'Project Manager',
    company: 'Digital Ventures',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    quote: 'John\'s ability to understand client requirements and translate them into functional, elegant solutions is remarkable. He communicates effectively and delivers on time.',
    rating: 5,
    linkedin: 'https://linkedin.com'
  }
];

const TestimonialCard = memo(({ testimonial, index }: { testimonial: typeof testimonials[0], index: number }) => {
  return (
    <ScrollReveal delay={index * 150}>
      <Tilt3D maxTilt={5} scale={1.02} className="h-full">
        <div className="glass-premium rounded-2xl p-6 md:p-8 h-full flex flex-col relative group hover:shadow-colored transition-all duration-500">
        {/* Quote Icon */}
        <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
          <Quote className="w-16 h-16 text-accent" />
        </div>

        {/* Rating */}
        <div className="flex gap-1 mb-4">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-accent text-accent" />
          ))}
        </div>

        {/* Quote */}
        <p className="text-muted-foreground leading-relaxed mb-6 flex-grow relative z-10">
          "{testimonial.quote}"
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          <OptimizedImage
            src={testimonial.image}
            alt={testimonial.name}
            className="w-14 h-14 rounded-full object-cover ring-2 ring-accent/20"
            width={56}
            height={56}
          />
          <div className="flex-grow">
            <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            <p className="text-xs text-accent">{testimonial.company}</p>
          </div>
          <a 
            href={testimonial.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-accent/10 transition-colors"
            aria-label={`${testimonial.name}'s LinkedIn profile`}
          >
            <Linkedin className="w-5 h-5 text-accent" />
          </a>
        </div>
      </div>
      </Tilt3D>
    </ScrollReveal>
  );
});

TestimonialCard.displayName = 'TestimonialCard';

const Testimonials = memo(() => {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden section-divider">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-mesh-bg opacity-20 -z-10" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse -z-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="section-title">
              What People <span className="text-gradient">Say</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Testimonials from professors, mentors, and colleagues I've worked with
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
});

Testimonials.displayName = 'Testimonials';

export default Testimonials;
