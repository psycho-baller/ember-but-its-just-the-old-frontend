import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Users, Zap, Heart, ArrowRight } from "lucide-react";
import FloatingBlobs from "@/components/landing/FloatingBlobs";
import GlassmorphismHeader from "@/components/landing/GlassmorphismHeader";
import Footer from "@/components/landing/Footer";

const UniversityWaitlist = () => {
  const [email, setEmail] = useState("");
  const [university, setUniversity] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // TODO: Add waitlist submission logic
    setTimeout(() => setIsSubmitted(false), 2000);
  };

  const features = [
    {
      icon: Users,
      title: "Find Your People",
      description: "Whether you're looking for study partners, roommates, or lifelong friends"
    },
    {
      icon: Zap,
      title: "Instant Connections",
      description: "AI-powered matching gets you connected with the right people in minutes"
    },
    {
      icon: Heart,
      title: "Meaningful Relationships",
      description: "Build genuine connections that enhance your university experience"
    }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      <FloatingBlobs />
      <GlassmorphismHeader />
      
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-4">
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
                Your AI Superconnector{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Coming to Your Campus
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Join thousands of students waiting for Orbit to launch at their university. 
                Find friends, study partners, mentors, and more through AI-powered connections.
              </p>
            </motion.div>

            <motion.div 
              className="glass-card p-8 rounded-3xl max-w-lg mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  type="email"
                  placeholder="your.email@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background/50 border-border/50"
                  required
                />
                <Input
                  type="text"
                  placeholder="Your University"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="bg-background/50 border-border/50"
                  required
                />
                <Button
                  type="submit"
                  disabled={isSubmitted}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {isSubmitted ? "Added to Waitlist!" : "Join University Waitlist"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
              <p className="text-xs text-muted-foreground mt-4 text-center">
                Be the first to know when Orbit launches at your university
              </p>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Why Students Love Orbit
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                University is about more than classes—it's about the connections you make
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="glass-card p-8 text-center">
                  <feature.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Universities Section */}
        <section className="py-24 px-4 bg-background/50">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Launching at Universities Everywhere
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
              We're working with universities across the country to bring Orbit to every campus. 
              Don't see your school? Join the waitlist and we'll prioritize based on interest.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                "University of Toronto", "McGill University", "University of British Columbia",
                "University of Waterloo", "York University", "Queen's University"
              ].map((uni, index) => (
                <div key={index} className="glass-card p-4 rounded-2xl">
                  <p className="font-medium">{uni}</p>
                  <p className="text-sm text-muted-foreground">Coming Soon</p>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Request Your University
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default UniversityWaitlist;