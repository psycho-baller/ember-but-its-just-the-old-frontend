import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  TrendingUp, 
  Shield, 
  Users, 
  Database, 
  Heart,
  BarChart3,
  MessageSquare,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import FloatingBlobs from "@/components/landing/FloatingBlobs";
import GlassmorphismHeader from "@/components/landing/GlassmorphismHeader";
import Footer from "@/components/landing/Footer";

const UniversityIntegration = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Improved Student Wellbeing",
      description: "Reduce isolation and loneliness by fostering meaningful connections",
      metric: "73% reduction in reported loneliness"
    },
    {
      icon: TrendingUp,
      title: "Higher Retention Rates",
      description: "Students with strong campus connections are more likely to stay and graduate",
      metric: "18% increase in retention"
    },
    {
      icon: BarChart3,
      title: "Enhanced Campus Engagement",
      description: "More students participating in events, clubs, and campus activities",
      metric: "45% boost in event attendance"
    },
    {
      icon: Users,
      title: "Stronger Alumni Network",
      description: "Well-connected students become more engaged alumni and donors",
      metric: "2x more likely to donate"
    }
  ];

  const integrationFeatures = [
    {
      title: "Student Information System Integration",
      description: "Connect with your existing SIS to automatically sync student data, majors, courses, and academic standing",
      icon: Database
    },
    {
      title: "Campus Data Utilization", 
      description: "Leverage dormitory assignments, class schedules, and campus locations to make better matches",
      icon: GraduationCap
    },
    {
      title: "Privacy & Security First",
      description: "Full FERPA compliance with encrypted data handling and student consent controls",
      icon: Shield
    },
    {
      title: "Real-time Analytics Dashboard",
      description: "Track connection success rates, student engagement, and campus community health metrics",
      icon: BarChart3
    }
  ];

  const challenges = [
    "Students struggle to find study partners for specific courses",
    "New students feel isolated and don't know how to meet people", 
    "Campus resources and opportunities are hard to discover",
    "Mental health issues from social isolation are increasing",
    "Alumni engagement drops after graduation due to weak campus connections"
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      <FloatingBlobs />
      <GlassmorphismHeader />
      
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-4">
          <div className="relative z-10 text-center max-w-5xl mx-auto">
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="mb-4">For University Administrators</Badge>
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
                Transform Your Campus into a{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Connected Community
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Orbit integrates with your university systems to help students find meaningful connections, 
                improving retention, wellbeing, and campus engagement.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <MessageSquare className="mr-2 h-4 w-4" />
                Schedule a Demo
              </Button>
              <Button size="lg" variant="outline">
                <GraduationCap className="mr-2 h-4 w-4" />
                View Case Studies
              </Button>
            </motion.div>

            <motion.div 
              className="glass-card p-6 rounded-3xl max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">73%</div>
                  <div className="text-sm text-muted-foreground">Reduction in Student Loneliness</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">18%</div>
                  <div className="text-sm text-muted-foreground">Increase in Retention Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">2.4x</div>
                  <div className="text-sm text-muted-foreground">More Alumni Engagement</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-24 px-4 bg-background/50">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                  The Campus Connection Crisis
                </h2>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Universities have more student data than ever, but students still struggle to find their people. 
                  The information exists—it's just impossible to use effectively.
                </p>
                
                <div className="space-y-4">
                  {challenges.map((challenge, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-destructive rounded-full mt-3 flex-shrink-0"></div>
                      <p className="text-muted-foreground">{challenge}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="glass-card p-8 rounded-3xl">
                <h3 className="text-2xl font-display font-bold mb-6">What Universities Have</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span>Student Course Enrollments</span>
                    <Badge variant="secondary">Rich Data</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span>Dormitory Assignments</span>
                    <Badge variant="secondary">Location Data</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span>Club Memberships</span>
                    <Badge variant="secondary">Interest Data</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span>Academic Programs</span>
                    <Badge variant="secondary">Goal Data</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span>Campus Event Attendance</span>
                    <Badge variant="secondary">Behavior Data</Badge>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-destructive/10 rounded-2xl border border-destructive/20">
                  <p className="text-sm font-medium text-destructive">Problem: Students can't access or use this data to find connections</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Measurable Impact on Your Institution
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Orbit doesn't just help students—it transforms your entire campus ecosystem
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="glass-card p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-display font-bold mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground mb-4">{benefit.description}</p>
                      <Badge variant="outline" className="text-primary">
                        {benefit.metric}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Integration Features */}
        <section className="py-24 px-4 bg-background/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Seamless Integration with Your Systems
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Orbit works with your existing infrastructure to unlock the potential of your student data
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {integrationFeatures.map((feature, index) => (
                <Card key={index} className="glass-card p-8">
                  <feature.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Process */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Simple Implementation Process
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                From pilot to campus-wide deployment in just 8 weeks
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { week: "Week 1-2", title: "Data Integration", description: "Connect Orbit to your SIS and campus systems" },
                { week: "Week 3-4", title: "Pilot Program", description: "Launch with 100 volunteer students across different groups" },
                { week: "Week 5-6", title: "Feedback & Optimization", description: "Refine matching algorithms based on pilot results" },
                { week: "Week 7-8", title: "Campus-wide Launch", description: "Roll out to all students with comprehensive support" }
              ].map((step, index) => (
                <Card key={index} className="glass-card p-6 text-center">
                  <Badge variant="outline" className="mb-4">{step.week}</Badge>
                  <h3 className="text-lg font-display font-bold mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 bg-gradient-to-r from-primary/10 to-accent-custom/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Ready to Transform Your Campus?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join leading universities already using Orbit to build stronger, more connected campus communities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Schedule Your Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                Download Case Studies
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>FERPA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>SOC 2 Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default UniversityIntegration;