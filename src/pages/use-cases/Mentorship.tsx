import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  TrendingUp, 
  Lightbulb, 
  Users, 
  Star,
  MessageCircle,
  ArrowRight,
  Target
} from "lucide-react";
import FloatingBlobs from "@/components/landing/FloatingBlobs";
import GlassmorphismHeader from "@/components/landing/GlassmorphismHeader";
import Footer from "@/components/landing/Footer";

const Mentorship = () => {
  const mentorTypes = [
    {
      type: "Academic Mentors",
      description: "Connect with upperclassmen who've aced the courses you're taking",
      icon: GraduationCap,
      examples: ["Senior CS student for CPSC help", "Grad student in your research area", "TA who knows the prof's style"]
    },
    {
      type: "Career Mentors", 
      description: "Meet students with internships or industry connections in your field",
      icon: TrendingUp,
      examples: ["Engineering student with Suncor internship", "Business student who landed at Big 4", "Pre-med with research experience"]
    },
    {
      type: "Life Mentors",
      description: "Find older students who can guide you through university challenges",
      icon: Lightbulb,
      examples: ["International student adjustment", "Balancing work and studies", "Overcoming imposter syndrome"]
    }
  ];

  const successStories = [
    {
      mentee: "Sarah (1st year Engineering)",
      mentor: "Mike (4th year)",
      outcome: "Improved MATH 249 grade from C+ to A-",
      connection: "Study techniques and exam strategies",
      timeframe: "3 months"
    },
    {
      mentee: "Alex (2nd year Business)", 
      mentor: "Jordan (Recent grad)",
      outcome: "Landed competitive summer internship",
      connection: "Resume reviews and interview prep",
      timeframe: "2 months"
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
                Find Your{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Perfect Mentor
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Connect with upperclassmen, grad students, and recent alumni who've been exactly where you are. 
                Get guidance that actually matters for your goals.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Users className="mr-2 h-4 w-4" />
                Find a Mentor
              </Button>
              <Button size="lg" variant="outline">
                <Star className="mr-2 h-4 w-4" />
                Become a Mentor
              </Button>
            </motion.div>

            {/* Quick Success Story */}
            <motion.div 
              className="glass-card p-6 rounded-3xl max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="text-left">
                <h3 className="font-bold mb-2">Latest Success Story</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  "I was failing CPSC 233 and about to switch majors. Orbit connected me with Maria, 
                  a 4th-year who had the same prof. She showed me her study method and I ended up with a B+!"
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">— Jamie, 2nd year Computer Science</span>
                  <Badge variant="outline">3 weeks ago</Badge>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Types of Mentors */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Three Types of Mentorship
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Orbit matches you with the right type of mentor for your specific needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {mentorTypes.map((type, index) => (
                <motion.div
                  key={index}
                  className="glass-card p-8 rounded-3xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <type.icon className="w-12 h-12 text-primary mb-6" />
                  <h3 className="text-xl font-display font-bold mb-4">{type.type}</h3>
                  <p className="text-muted-foreground mb-6">{type.description}</p>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">Perfect for:</p>
                    {type.examples.map((example, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <p className="text-sm text-muted-foreground">{example}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How Matching Works */}
        <section className="py-24 px-4 bg-background/50">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                  Smart Mentor Matching
                </h2>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Orbit considers your courses, goals, personality, and challenges to find mentors 
                  who've successfully navigated your exact situation.
                </p>
                
                <div className="space-y-4">
                  {[
                    "Same major and courses you're struggling with",
                    "Similar career goals and interests", 
                    "Compatible personality and communication style",
                    "Proven track record of helping others",
                    "Available when you need them most"
                  ].map((criteria, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-primary flex-shrink-0" />
                      <p className="text-muted-foreground">{criteria}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="glass-card p-8 rounded-3xl">
                <h3 className="text-xl font-display font-bold mb-6">Sample Mentor Match</h3>
                
                <div className="space-y-4">
                  <div className="bg-background/50 p-4 rounded-2xl border">
                    <h4 className="font-medium mb-2">You're looking for:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">CPSC 233 help</Badge>
                      <Badge variant="secondary">Study strategies</Badge>
                      <Badge variant="secondary">CS career advice</Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-primary" />
                  </div>
                  
                  <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20">
                    <h4 className="font-medium mb-3">Perfect Match: Alex (4th year CS)</h4>
                    <div className="space-y-2 text-sm">
                      <p>• A+ in CPSC 233 with same professor</p>
                      <p>• Internship at Google this summer</p>
                      <p>• Mentored 12 students successfully</p>
                      <p>• Available weekday evenings</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Real Mentorship Success Stories
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                See how Orbit mentorships are changing lives at UCalgary
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {successStories.map((story, index) => (
                <Card key={index} className="glass-card p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{story.mentee}</h3>
                      <p className="text-sm text-muted-foreground">mentored by {story.mentor}</p>
                    </div>
                    <Badge variant="outline">{story.timeframe}</Badge>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-800">
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        🎯 {story.outcome}
                      </p>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      <strong>How they connected:</strong> {story.connection}
                    </p>
                  </div>
                  
                  <Button variant="outline" className="w-full mt-4">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Start Similar Mentorship
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Become a Mentor CTA */}
        <section className="py-24 px-4 bg-gradient-to-r from-primary/10 to-accent-custom/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Ready to Give Back?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              If you've succeeded at UCalgary, become a mentor and help the next generation of students. 
              It takes just 1-2 hours per week and makes a huge difference.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Become a Mentor
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                Learn About Mentoring
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default Mentorship;