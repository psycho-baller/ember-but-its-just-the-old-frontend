import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { MapPin, Clock, Users, MessageCircle, Utensils, Coffee } from "lucide-react";
import FloatingBlobs from "@/components/landing/FloatingBlobs";
import GlassmorphismHeader from "@/components/landing/GlassmorphismHeader";
import Footer from "@/components/landing/Footer";

const MacHallLunch = () => {
  const steps = [
    {
      number: "1",
      title: "Tell Orbit You Want Lunch Company",
      description: "\"Hey Orbit, I'm heading to MacHall for lunch around 12:30 and would love some company!\"",
      time: "11:45 AM"
    },
    {
      number: "2", 
      title: "Orbit Finds Your Perfect Lunch Buddy",
      description: "Orbit instantly finds students also heading to MacHall who share your interests and vibe.",
      time: "11:47 AM"
    },
    {
      number: "3",
      title: "Group Chat & Meet Up",
      description: "Orbit creates a group chat, you coordinate where to meet, and enjoy lunch together!",
      time: "12:30 PM"
    }
  ];

  const mockProfiles = [
    {
      name: "Sarah",
      major: "Engineering",
      year: "3rd year",
      interests: ["Rock climbing", "Anime", "Coffee"],
      availability: "12:30 - 1:30 PM"
    },
    {
      name: "Mike",
      major: "Business",
      year: "2nd year", 
      interests: ["Basketball", "Gaming", "Startups"],
      availability: "12:15 - 1:00 PM"
    }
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
              <div className="flex items-center justify-center gap-2 mb-4">
                <MapPin className="w-6 h-6 text-primary" />
                <Badge variant="outline" className="text-sm">MacHall, University of Calgary</Badge>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
                Never Eat{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Alone Again
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Orbit connects you with fellow UCalgary students heading to MacHall at the same time. 
                Turn lunch breaks into friendship opportunities.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Utensils className="mr-2 h-4 w-4" />
                Find Lunch Buddies
              </Button>
              <Button size="lg" variant="outline">
                <Coffee className="mr-2 h-4 w-4" />
                Coffee Meetups Too
              </Button>
            </motion.div>

            {/* Live Example */}
            <motion.div 
              className="glass-card p-6 rounded-3xl max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-sm font-medium">Live Example - Right Now at MacHall</p>
              </div>
              <div className="text-left space-y-3">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <p className="text-sm"><strong>Alex:</strong> "Anyone want to grab lunch at MacHall? I'm thinking the stir-fry place 🍜"</p>
                </div>
                <div className="bg-background p-3 rounded-2xl border">
                  <p className="text-sm"><strong>Jordan:</strong> "Yes! I was just heading there. Mind if I join? I'm by the Engineering building."</p>
                </div>
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <p className="text-sm"><strong>Alex:</strong> "Perfect! Let's meet by the Tim Hortons entrance in 5 min?"</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                From Hungry to Happy in 3 Steps
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                See exactly how Orbit turns solo lunch plans into social experiences
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  className="glass-card p-8 rounded-3xl text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-primary-glow flex items-center justify-center mb-6 mx-auto">
                    <span className="text-2xl font-bold text-black">{step.number}</span>
                  </div>
                  <div className="text-sm text-primary font-medium mb-2">{step.time}</div>
                  <h3 className="text-xl font-display font-bold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Sample Matches */}
        <section className="py-24 px-4 bg-background/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Meet Your Potential Lunch Buddies
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Orbit finds people based on timing, location, and shared interests
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {mockProfiles.map((profile, index) => (
                <Card key={index} className="glass-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-display font-bold">{profile.name}</h3>
                      <p className="text-muted-foreground">{profile.major} • {profile.year}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      <Clock className="w-3 h-3 mr-1" />
                      {profile.availability}
                    </Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {profile.interests.map((interest, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Start Group Chat
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* MacHall Spots */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Popular MacHall Spots
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Orbit knows all the best places to eat and helps coordinate where to meet
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Tim Hortons", type: "Coffee & Quick Bites", busy: "Very Busy" },
                { name: "Stir Fry 88", type: "Asian Cuisine", busy: "Moderate" },
                { name: "Subway", type: "Sandwiches", busy: "Low" },
                { name: "Pizza Pizza", type: "Pizza & Italian", busy: "Moderate" },
                { name: "Freshii", type: "Healthy Options", busy: "Low" },
                { name: "A&W", type: "Burgers & Fries", busy: "Moderate" }
              ].map((spot, index) => (
                <div key={index} className="glass-card p-4 rounded-2xl text-left">
                  <h3 className="font-display font-bold">{spot.name}</h3>
                  <p className="text-sm text-muted-foreground">{spot.type}</p>
                  <Badge 
                    variant={spot.busy === "Very Busy" ? "destructive" : spot.busy === "Moderate" ? "default" : "secondary"}
                    className="text-xs mt-2"
                  >
                    {spot.busy}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default MacHallLunch;