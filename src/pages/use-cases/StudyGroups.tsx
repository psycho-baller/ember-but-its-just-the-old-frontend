import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { BookOpen, Users, Calendar, Trophy, MessageCircle, Clock } from "lucide-react";
import FloatingBlobs from "@/components/landing/FloatingBlobs";
import GlassmorphismHeader from "@/components/landing/GlassmorphismHeader";
import Footer from "@/components/landing/Footer";

const StudyGroups = () => {
  const scenarios = [
    {
      course: "CPSC 233",
      title: "Object-Oriented Programming",
      difficulty: "High",
      students: ["Alex", "Jordan", "Sam"],
      time: "Tonight 7-9 PM",
      location: "Taylor Family Digital Library",
      topic: "Midterm prep - Inheritance & Polymorphism"
    },
    {
      course: "MATH 249", 
      title: "Calculus II",
      difficulty: "Medium",
      students: ["Maria", "David"],
      time: "Tomorrow 2-4 PM",
      location: "Science Theatres Study Room",
      topic: "Integration by parts practice"
    }
  ];

  const benefits = [
    {
      icon: Trophy,
      title: "Better Grades",
      description: "Students in study groups score 15-20% higher on average",
      stat: "+18% average grade improvement"
    },
    {
      icon: Clock,
      title: "Save Time",
      description: "Learn faster by explaining concepts to each other",
      stat: "40% less study time needed"
    },
    {
      icon: Users,
      title: "Make Friends",
      description: "Turn classmates into lifelong study partners and friends",
      stat: "85% form lasting friendships"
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
                Never Study{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Alone Again
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Orbit connects you with classmates who are studying the same material, at the same level, 
                when you need help the most.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <BookOpen className="mr-2 h-4 w-4" />
                Find Study Partners
              </Button>
              <Button size="lg" variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Join a Study Group
              </Button>
            </motion.div>

            {/* Live Study Groups */}
            <motion.div 
              className="glass-card p-6 rounded-3xl max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <p className="font-medium">Active Study Groups Right Now</p>
              </div>
              
              <div className="space-y-4">
                {scenarios.map((group, index) => (
                  <div key={index} className="bg-background/50 p-4 rounded-2xl border border-border/50 text-left">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold">{group.course}</h3>
                        <p className="text-sm text-muted-foreground">{group.title}</p>
                      </div>
                      <Badge variant={group.difficulty === "High" ? "destructive" : "default"}>
                        {group.difficulty}
                      </Badge>
                    </div>
                    <p className="text-sm mb-3">{group.topic}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{group.students.length} students • {group.location}</span>
                      <span>{group.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                From Struggling to Succeeding
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Orbit makes finding study partners as easy as asking for help
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "Tell Orbit What You Need",
                  description: "\"I'm struggling with CPSC 233 inheritance concepts and have a midterm next week\"",
                  example: "Math 249 integration problems"
                },
                {
                  step: "2", 
                  title: "Get Matched Instantly",
                  description: "Orbit finds classmates at your level who need help with the same topics",
                  example: "Found 3 students studying tonight"
                },
                {
                  step: "3",
                  title: "Study Together & Succeed",
                  description: "Join a group chat, coordinate study sessions, and ace your exams together",
                  example: "Meet at library 7 PM"
                }
              ].map((step, index) => (
                <motion.div
                  key={step.step}
                  className="glass-card p-8 rounded-3xl text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-primary-glow flex items-center justify-center mb-6 mx-auto">
                    <span className="text-2xl font-bold text-black">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground mb-4">{step.description}</p>
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <p className="text-sm text-primary font-medium">"{step.example}"</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 px-4 bg-background/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Why Study Groups Work
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The science is clear: collaborative learning beats solo study every time
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="glass-card p-8 text-center">
                  <benefit.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-display font-bold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground mb-4">{benefit.description}</p>
                  <Badge variant="outline" className="text-primary">
                    {benefit.stat}
                  </Badge>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Course Examples */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Popular Study Groups at UCalgary
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                See what courses students are studying together right now
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { course: "CPSC 233", name: "Object-Oriented Programming", students: 24, difficulty: "High" },
                { course: "MATH 249", name: "Calculus II", students: 18, difficulty: "High" },
                { course: "CHEM 201", name: "General Chemistry", students: 15, difficulty: "Medium" },
                { course: "PHYS 211", name: "Mechanics", students: 12, difficulty: "High" },
                { course: "ECON 201", name: "Microeconomics", students: 9, difficulty: "Medium" },
                { course: "BIOL 241", name: "Cell Biology", students: 8, difficulty: "Medium" }
              ].map((course, index) => (
                <Card key={index} className="glass-card p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg">{course.course}</h3>
                      <p className="text-sm text-muted-foreground">{course.name}</p>
                    </div>
                    <Badge variant={course.difficulty === "High" ? "destructive" : "default"}>
                      {course.difficulty}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {course.students} active students
                    </span>
                    <Button size="sm" variant="outline">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Join
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default StudyGroups;