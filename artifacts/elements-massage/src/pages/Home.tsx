import { useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  Flower2, Activity, Flame, Baby, Dumbbell, Users, 
  Award, Settings2, CalendarCheck, Heart, Star, Send, MapPin, Phone, Clock
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useToast } from "@/hooks/use-toast";
import { useSubmitContact } from "@/hooks/use-contact";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Home() {
  const { toast } = useToast();
  const { submit, isPending } = useSubmitContact();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormValues) => {
    await submit(data);
    reset();
  };

  const handleBookClick = () => {
    toast({
      title: "Booking Portal",
      description: "Redirecting to our secure scheduling system...",
    });
  };

  const handleJoinClick = () => {
    toast({
      title: "Wellness Program",
      description: "Opening membership enrollment...",
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
          {/* background image - tranquil spa scene */}
          <div className="absolute inset-0 z-0">
            {/* beautiful spa setting with massage stones and oils */}
            <img 
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop"
              alt="Relaxing spa setting" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
          </div>

          <div className="container relative z-10 mx-auto px-4 md:px-6 text-center max-w-4xl pt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-primary font-medium tracking-widest uppercase text-sm md:text-base mb-4">
                Elements Massage Frisco-Stonebriar
              </h2>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white mb-6 leading-tight drop-shadow-lg">
                Rediscover Your <br/><span className="text-primary italic">Well-Being</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                Experience the healing power of personalized, therapeutic massage in a deeply calming environment designed entirely around you.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" onClick={handleBookClick} className="w-full sm:w-auto text-lg h-14 px-8">
                  Book Your Session
                </Button>
                <Button size="lg" variant="outline" onClick={handleJoinClick} className="w-full sm:w-auto text-lg h-14 px-8 bg-black/20 backdrop-blur-sm border-white/20 text-white hover:bg-white/10 hover:border-white/40">
                  View Memberships
                </Button>
              </div>
            </motion.div>
          </div>
          
          {/* Scroll indicator */}
          <motion.div 
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
          </motion.div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-24 md:py-32 relative">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div 
              className="text-center mb-16 md:mb-24"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
            >
              <h2 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">Therapeutic Modalities</h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Our licensed therapists customize every session to address your specific needs using a variety of modalities.
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
            >
              {[
                { icon: Flower2, title: "Swedish Massage", desc: "Long, flowing strokes designed to promote deep relaxation, improve circulation, and relieve muscle tension." },
                { icon: Activity, title: "Deep Tissue", desc: "Targeted pressure to relieve chronic muscle tension, focusing on the deepest layers of muscle tissue, tendons and fascia." },
                { icon: Flame, title: "Hot Stone", desc: "Smooth, heated stones are placed on specific points and used during massage to warm and loosen tight muscles." },
                { icon: Baby, title: "Prenatal", desc: "A nurturing massage tailored to the needs of expecting mothers to reduce stress, decrease swelling, and relieve aches." },
                { icon: Dumbbell, title: "Sports Massage", desc: "Ideal for active individuals, utilizing techniques to prevent injury, improve flexibility, and enhance athletic performance." },
                { icon: Users, title: "Couples Massage", desc: "Share a relaxing therapeutic experience with a loved one in our dedicated couples room with side-by-side tables." }
              ].map((service, i) => (
                <motion.div key={i} variants={fadeInUp} className="group cursor-pointer">
                  <div className="bg-card h-full p-8 rounded-2xl border border-border/50 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-all duration-500" />
                    
                    <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-white" />
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-3 text-foreground group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* WHY CHOOSE US SECTION */}
        <section id="why-us" className="py-24 bg-card relative border-y border-border/50">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(var(--primary) / 0.1) 0%, transparent 50%)' }} />
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <motion.div 
                className="w-full lg:w-1/2"
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              >
                {/* massage therapist hands close up */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1974&auto=format&fit=crop" 
                    alt="Therapist hands" 
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-background rounded-full flex items-center justify-center border-4 border-card z-20">
                    <div className="text-center">
                      <span className="block text-3xl font-serif text-primary">5★</span>
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">Rated</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="w-full lg:w-1/2"
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
              >
                <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif mb-6 text-foreground">The Elements Way®</motion.h2>
                <motion.p variants={fadeInUp} className="text-muted-foreground text-lg mb-10">
                  We believe that massage is not a luxury—it is an essential part of your wellness routine. That's why we do one thing, and we do it better than anyone else.
                </motion.p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { icon: Award, title: "Expert Therapists", text: "State-licensed professionals passionate about healing." },
                    { icon: Settings2, title: "Truly Custom", text: "Every session is tailored to your specific pressure needs." },
                    { icon: CalendarCheck, title: "Flexible Times", text: "Open 7 days a week with evening appointments available." },
                    { icon: Heart, title: "The Elements Promise™", text: "If your massage doesn't meet your expectations, the next one is on us." }
                  ].map((feature, i) => (
                    <motion.div key={i} variants={fadeInUp} className="flex gap-4">
                      <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
                        <feature.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-1">{feature.title}</h4>
                        <p className="text-sm text-muted-foreground">{feature.text}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* MEMBERSHIPS SECTION */}
        <section id="memberships" className="py-24 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div 
              className="text-center mb-16"
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            >
              <h2 className="text-3xl md:text-5xl font-serif mb-6">Elements Wellness Program™</h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Prioritize your health with our month-to-month membership. No long-term contracts, just the healing benefits of regular massage.
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            >
              {/* 60 Min */}
              <motion.div variants={fadeInUp} className="bg-card rounded-3xl p-8 border border-border shadow-xl hover:border-primary/50 transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-primary/10 transition-all" />
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">1-Hour Session</h3>
                <p className="text-muted-foreground mb-6">Perfect for focused relief and regular maintenance.</p>
                <div className="mb-8">
                  <span className="text-5xl font-serif text-primary font-bold">$69</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                
                <ul className="space-y-4 mb-10">
                  {["One 1-hour massage session per month", "Unused sessions roll over", "Save up to $40 on additional sessions", "Share membership with an associate member", "Month-to-month, cancel anytime"].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-foreground/90 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" size="lg" onClick={handleJoinClick}>Join Today</Button>
              </motion.div>

              {/* 90 Min */}
              <motion.div variants={fadeInUp} className="bg-gradient-to-b from-primary/10 to-card rounded-3xl p-8 border border-primary/30 shadow-2xl relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">1.5-Hour Session</h3>
                <p className="text-muted-foreground mb-6">The ideal length for deep, full-body relaxation.</p>
                <div className="mb-8">
                  <span className="text-5xl font-serif text-primary font-bold">$99</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                
                <ul className="space-y-4 mb-10">
                  {["One 1.5-hour massage session per month", "Extra time for specific problem areas", "Unused sessions roll over", "Save up to $50 on additional sessions", "Includes all standard membership benefits"].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-foreground/90 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full shadow-lg shadow-primary/25" size="lg" onClick={handleJoinClick}>Join Today</Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="py-24 bg-background relative border-t border-border">
          <div className="container mx-auto px-4 md:px-6">
            <motion.h2 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="text-3xl md:text-4xl font-serif text-center mb-16"
            >
              Words from Our Clients
            </motion.h2>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            >
              {[
                { name: "Sarah M.", text: "The atmosphere is incredibly calming from the moment you walk in. My therapist listened to my concerns and the deep tissue work completely relieved my back pain. Best massage in Frisco!" },
                { name: "James T.", text: "I've been a member for over a year. The consistency and quality are unmatched. The front desk staff is always welcoming and the therapists are true professionals." },
                { name: "Emily R.", text: "Tried the hot stone massage and it was life-changing. The facility is spotless, dark, and quiet. Exactly what I needed after a stressful work week." }
              ].map((review, i) => (
                <motion.div key={i} variants={fadeInUp} className="bg-card p-8 rounded-2xl border border-border">
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-primary text-primary" />)}
                  </div>
                  <p className="text-muted-foreground italic font-serif text-lg leading-relaxed mb-6">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-bold">
                      {review.name.charAt(0)}
                    </div>
                    <span className="font-medium text-foreground">{review.name}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CONTACT & LOCATION */}
        <section id="contact" className="py-24 bg-card border-t border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* Info & Map */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <h2 className="text-3xl md:text-5xl font-serif mb-6">Visit Our Studio</h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  Conveniently located in Frisco, we provide an oasis of calm away from the hustle of daily life.
                </p>
                
                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-lg">Location</h4>
                      <p className="text-muted-foreground">6101 Preston Rd Suite 800<br/>Frisco, TX 75034</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-lg">Phone</h4>
                      <p className="text-muted-foreground">(972) 377-9900</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-lg">Hours</h4>
                      <p className="text-muted-foreground">Mon - Fri: 9:00 AM - 9:00 PM<br/>Sat - Sun: 9:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="w-full h-64 bg-background rounded-2xl border border-border overflow-hidden relative group">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-30 grayscale mix-blend-luminosity group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 flex items-center justify-center backdrop-blur-[2px]">
                    <Button variant="secondary" className="shadow-xl" onClick={() => window.open('https://maps.google.com', '_blank')}>
                      <MapPin className="w-4 h-4 mr-2 text-primary" /> View on Map
                    </Button>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="bg-background rounded-3xl p-8 md:p-10 border border-border shadow-2xl"
              >
                <h3 className="text-2xl font-serif font-bold mb-6">Send us a message</h3>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                    <input 
                      {...register("name")}
                      className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="Jane Doe"
                    />
                    {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <input 
                      {...register("email")}
                      type="email"
                      className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="jane@example.com"
                    />
                    {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">How can we help?</label>
                    <textarea 
                      {...register("message")}
                      rows={4}
                      className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                      placeholder="I'd like to ask about..."
                    />
                    {errors.message && <p className="text-destructive text-sm mt-1">{errors.message.message}</p>}
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isPending}>
                    {isPending ? "Sending..." : (
                      <>
                        Send Message <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
