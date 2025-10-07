import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Contact = () => {
  return (
    <>
      <SEO 
        title="Contact LUXE SCENTS BY MERCY - Get in Touch"
        description="Get in touch with LUXE SCENTS BY MERCY. Contact us for inquiries about our luxury fragrances, custom consultations, or any questions about our premium perfume collection."
        keywords="contact LUXE SCENTS BY MERCY, luxury perfume consultation, fragrance inquiries, custom perfume, Mercy fragrances contact"
        url="https://luxescentsbymercy.com/contact"
      />
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-20">
          {/* Hero Section */}
          <section className="relative py-20 bg-gradient-to-br from-luxury-rose-gold/5 to-luxury-gold/5">
            <div className="container mx-auto px-6">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-5xl font-luxury font-medium text-accent mb-6">
                  Get in Touch
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  We'd love to hear from you. Reach out for consultations, inquiries, or just to say hello.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="py-20">
            <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                  {/* Contact Form */}
                  <div className="animate-slide-in-left">
                    <h2 className="text-3xl font-luxury font-medium text-accent mb-8">
                      Send us a Message
                    </h2>
                    <form className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-accent mb-2">
                            First Name
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 rounded-xl glass-card border border-luxury-rose-gold/20 focus:border-luxury-rose-gold focus:outline-none transition-colors"
                            placeholder="Your first name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-accent mb-2">
                            Last Name
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 rounded-xl glass-card border border-luxury-rose-gold/20 focus:border-luxury-rose-gold focus:outline-none transition-colors"
                            placeholder="Your last name"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-accent mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          className="w-full px-4 py-3 rounded-xl glass-card border border-luxury-rose-gold/20 focus:border-luxury-rose-gold focus:outline-none transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-accent mb-2">
                          Subject
                        </label>
                        <select className="w-full px-4 py-3 rounded-xl glass-card border border-luxury-rose-gold/20 focus:border-luxury-rose-gold focus:outline-none transition-colors">
                          <option>General Inquiry</option>
                          <option>Fragrance Consultation</option>
                          <option>Custom Perfume</option>
                          <option>Wholesale Inquiry</option>
                          <option>Press & Media</option>
                          <option>Other</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-accent mb-2">
                          Message
                        </label>
                        <textarea
                          rows={6}
                          className="w-full px-4 py-3 rounded-xl glass-card border border-luxury-rose-gold/20 focus:border-luxury-rose-gold focus:outline-none transition-colors resize-none"
                          placeholder="Tell us how we can help you..."
                        />
                      </div>
                      
                      <Button className="btn-gold w-full py-4 text-base">
                        <Send className="h-5 w-5 mr-2" />
                        Send Message
                      </Button>
                    </form>
                  </div>
                  
                  {/* Contact Information */}
                  <div className="animate-slide-in-right">
                    <h2 className="text-3xl font-luxury font-medium text-accent mb-8">
                      Contact Information
                    </h2>
                    
                    <div className="space-y-8">
                      <div className="glass-card p-6 rounded-2xl">
                        <div className="flex items-start">
                          <Mail className="h-6 w-6 text-luxury-rose-gold mr-4 mt-1" />
                          <div>
                            <h3 className="font-modern font-medium text-accent mb-2">
                              Email
                            </h3>
                            <p className="text-muted-foreground">
                              hello@luxescentsbymercy.com
                            </p>
                            <p className="text-muted-foreground text-sm">
                              We typically respond within 24 hours
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="glass-card p-6 rounded-2xl">
                        <div className="flex items-start">
                          <Phone className="h-6 w-6 text-luxury-rose-gold mr-4 mt-1" />
                          <div>
                            <h3 className="font-modern font-medium text-accent mb-2">
                              Phone
                            </h3>
                            <p className="text-muted-foreground">
                              +1 (555) 123-4567
                            </p>
                            <p className="text-muted-foreground text-sm">
                              Available Monday-Friday, 9AM-6PM EST
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="glass-card p-6 rounded-2xl">
                        <div className="flex items-start">
                          <MapPin className="h-6 w-6 text-luxury-rose-gold mr-4 mt-1" />
                          <div>
                            <h3 className="font-modern font-medium text-accent mb-2">
                              Studio Location
                            </h3>
                            <p className="text-muted-foreground">
                              123 Luxury Lane<br />
                              Fragrance District<br />
                              New York, NY 10001
                            </p>
                            <p className="text-muted-foreground text-sm mt-2">
                              By appointment only
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="glass-card p-6 rounded-2xl">
                        <div className="flex items-start">
                          <Clock className="h-6 w-6 text-luxury-rose-gold mr-4 mt-1" />
                          <div>
                            <h3 className="font-modern font-medium text-accent mb-2">
                              Business Hours
                            </h3>
                            <p className="text-muted-foreground">
                              Monday - Friday: 9:00 AM - 6:00 PM<br />
                              Saturday: 10:00 AM - 4:00 PM<br />
                              Sunday: Closed
                            </p>
                            <p className="text-muted-foreground text-sm mt-2">
                              All times Eastern Standard Time
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-20 bg-accent/5">
            <div className="container mx-auto px-6">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-luxury font-medium text-accent mb-6">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Quick answers to common questions
                  </p>
                </div>
                
                <div className="space-y-8">
                  <div className="glass-card p-8 rounded-2xl">
                    <h3 className="text-xl font-luxury font-medium text-accent mb-4">
                      Do you offer fragrance consultations?
                    </h3>
                    <p className="text-muted-foreground">
                      Yes! We offer personalized fragrance consultations both in-person at our studio 
                      and virtually. Our consultations help you discover your perfect scent profile 
                      and guide you to the fragrances that best match your personality and preferences.
                    </p>
                  </div>
                  
                  <div className="glass-card p-8 rounded-2xl">
                    <h3 className="text-xl font-luxury font-medium text-accent mb-4">
                      Can you create custom fragrances?
                    </h3>
                    <p className="text-muted-foreground">
                      Absolutely! Mercy specializes in creating bespoke fragrances tailored to your 
                      individual preferences. Our custom fragrance service includes multiple consultations, 
                      sample testing, and final formulation. Each custom fragrance is truly one-of-a-kind.
                    </p>
                  </div>
                  
                  <div className="glass-card p-8 rounded-2xl">
                    <h3 className="text-xl font-luxury font-medium text-accent mb-4">
                      What is your return policy?
                    </h3>
                    <p className="text-muted-foreground">
                      We want you to love your fragrance! If you're not completely satisfied with your 
                      purchase, we offer a 30-day return policy for unused items in their original packaging. 
                      Custom fragrances are non-returnable due to their personalized nature.
                    </p>
                  </div>
                  
                  <div className="glass-card p-8 rounded-2xl">
                    <h3 className="text-xl font-luxury font-medium text-accent mb-4">
                      Do you ship internationally?
                    </h3>
                    <p className="text-muted-foreground">
                      Yes, we ship to most countries worldwide. International shipping typically takes 
                      7-14 business days. Please note that international customers are responsible for 
                      any customs duties or taxes that may apply.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Contact;
