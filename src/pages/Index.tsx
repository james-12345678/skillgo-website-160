import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowRight, Check, Github, Zap, CheckCircle } from "lucide-react";
import Footer from "@/components/Footer";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen overflow-x-hidden" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03) 0%, transparent 50%, rgba(251, 191, 36, 0.03) 100%)'}}>
      {/* Hero Section */}
      <section className="py-8 sm:py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            {/* Company Name and Tagline */}
            <div className="mb-8">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-widest text-logo-blue uppercase mb-2">
                SKILLGO VERIFY
              </p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent">
                  The Global AI Talent Market
                </p>
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F69b222fd24584f57a51236e9a76e3f45%2Fb4d666546b354a21a5dc4a279193feb6?format=webp&width=800&height=1200"
                  alt="Verified badge"
                  className="h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0"
                />
              </div>
              <p className="text-sm sm:text-base text-foreground mt-2">
                Showcase your human-AI craft. Verified for employers
              </p>
            </div>



            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
              <p className="text-base text-black text-center">
                Join the next generation of verified, industry‑ready AI‑native talent.
              </p>
              {user ? (
                <Button
                  onClick={() => navigate("/forensic-app")}
                  size="lg"
                  className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white px-8 py-6 text-base font-bold shadow-lg flex-shrink-0"
                >
                  Go to Dashboard
                  <ArrowRight className="ml-1 h-5 w-5" />
                </Button>
              ) : (
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white px-8 py-6 text-base font-bold shadow-lg flex-shrink-0"
                >
                  <Link to="/signin" className="flex items-center justify-center">
                    Join
                    <ArrowRight className="ml-1 h-5 w-5" />
                  </Link>
                </Button>
              )}
            </div>

            {/* Who We Serve Card */}
            <div className="mt-8 max-w-5xl mx-auto">
              <div className="p-8 rounded-lg bg-gradient-to-br from-white via-logo-blue/5 to-logo-gold/5 border-2 border-transparent bg-clip-padding" style={{backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, rgb(59, 130, 246, 0.1), rgb(251, 191, 36, 0.1))', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box'}}>
                <h3 className="text-lg font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent mb-6 text-center">Who We Serve</h3>
                <div className="text-sm text-center space-y-2" style={{display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '12px', width: 'fit-content', margin: '0 auto'}}>
                  <span className="text-logo-blue font-bold mt-3">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Job seekers:</span> Build a living portfolio, get hired faster.</span>

                  <span className="text-logo-blue font-bold">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Recruiters:</span> Reduce bad hires by verifying real human‑AI collaboration.</span>

                  <span className="text-logo-blue font-bold">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Entrepreneurs:</span> Turn ideas into working products quickly.</span>

                  <span className="text-logo-blue font-bold">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Final-year students:</span> Gain real-world, job-ready AI skills.</span>

                  <span className="text-logo-blue font-bold">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Career switchers:</span> Transition into AI product roles confidently.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Two Clear Paths Section */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Success Paths
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Career Path */}
              <div className="flex flex-col p-8 rounded-lg bg-white border-2 border-logo-blue/30 shadow-sm hover:shadow-md transition-all h-full">
                <div className="mb-6 text-center">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                    Get Hired
                  </h3>
                </div>

                <ul className="space-y-2 mb-6 flex-1">
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-logo-blue font-bold flex-shrink-0">•</span>
                    <span>Show your skills in building using AI.</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-logo-blue font-bold flex-shrink-0">•</span>
                    <span>Get verified proof of your work.</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-logo-blue font-bold flex-shrink-0">•</span>
                    <span>Add it to your CV instantly.</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-logo-blue font-bold flex-shrink-0">•</span>
                    <span>Let recruiters see your profile through a public link.</span>
                  </li>
                </ul>

                <Button
                  asChild
                  variant="ghost"
                  className="p-3 rounded bg-logo-blue/5 border border-logo-blue/20 text-center hover:bg-logo-blue/10 transition-colors h-auto w-full justify-center"
                >
                  <Link to="/signin">
                    <p className="text-sm font-semibold text-logo-blue">
                      Join the global AI talent Market
                    </p>
                  </Link>
                </Button>
              </div>

              {/* Entrepreneur Path */}
              <div className="flex flex-col p-8 rounded-lg bg-white border-2 border-logo-gold/30 shadow-sm hover:shadow-md transition-all h-full">
                <div className="mb-6 text-center">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                    Build Your Own and Sell
                  </h3>
                </div>

                <ul className="space-y-2 mb-6 flex-1">
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-logo-gold font-bold flex-shrink-0">•</span>
                    <span>Turn your idea into a working solution</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-logo-gold font-bold flex-shrink-0">•</span>
                    <span>Build fast without heavy coding</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-logo-gold font-bold flex-shrink-0">•</span>
                    <span>Validate through execution</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-logo-gold font-bold flex-shrink-0">•</span>
                    <span>Use it as your portfolio or startup base</span>
                  </li>
                </ul>

                <Button
                  asChild
                  variant="ghost"
                  className="p-3 rounded bg-logo-gold/5 border border-logo-gold/20 text-center hover:bg-logo-gold/10 transition-colors h-auto w-full justify-center"
                >
                  <Link to="/signin">
                    <p className="text-sm font-semibold text-logo-gold">
                      Build. Launch. Learn.
                    </p>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                HOW IT WORKS
              </h2>
              <p className="text-sm sm:text-base text-foreground/70">
                Build → Showcase → Use
              </p>
            </div>

            <div className="flex flex-col items-center gap-8 max-w-2xl mx-auto">
              {/* Build */}
              <div className="p-8 rounded-lg bg-white border-2 border-logo-blue/30 shadow-sm text-center w-full">
                <div className="w-14 h-14 mx-auto mb-6">
                  <div className="w-full h-full bg-gradient-to-br from-logo-blue to-logo-gold rounded-full flex items-center justify-center shadow-lg">
                    <Github className="h-7 w-7 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Build</h3>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  Create a real solution using AI
                </p>
              </div>

              {/* Prove */}
              <div className="p-8 rounded-lg bg-white border-2 border-logo-gold/30 shadow-sm text-center w-full">
                <div className="w-14 h-14 mx-auto mb-6">
                  <div className="w-full h-full bg-gradient-to-br from-logo-blue to-logo-gold rounded-full flex items-center justify-center shadow-lg">
                    <Check className="h-7 w-7 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Showcase</h3>
                <p className="text-sm font-bold text-foreground leading-relaxed">
                  SkillGo Engine verifies your logic and AI usage
                </p>
              </div>

              {/* Use */}
              <div className="p-8 rounded-lg bg-white border-2 border-logo-blue/30 shadow-sm text-center w-full">
                <div className="w-14 h-14 mx-auto mb-6">
                  <div className="w-full h-full bg-gradient-to-br from-logo-blue to-logo-gold rounded-full flex items-center justify-center shadow-lg">
                    <Zap className="h-7 w-7 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Use</h3>
                <div className="text-sm text-foreground/75 space-y-1">
                  <p>• Add to your CV</p>
                  <p>• Share with recruiters</p>
                  <p>• Launch your own product</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SkillGo Engine Section */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                WHAT IS THE <span className="bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent">SKILLGO ENGINE</span>?
              </h2>
              <p className="text-xs sm:text-sm text-foreground/75 max-w-2xl mx-auto leading-relaxed">
                It verifies your work by tracking your process, validating your logic, and proving how you use AI, then generates a shareable proof link to enrich your portfolio
              </p>
            </div>

            <div className="p-6 rounded-lg bg-gradient-to-r from-logo-blue/5 to-logo-gold/5 border-2 border-logo-gold/30 text-center space-y-2">
              <p className="text-xs sm:text-sm font-bold text-foreground">
                Recruiters don't just see what you built
              </p>
              <p className="text-xs sm:text-sm font-bold text-foreground">
                They see how you built it
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why SkillGo Section */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                WHY SKILLGO
              </h2>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-lg bg-white border border-logo-blue/20 shadow-sm text-center">
                <h3 className="font-bold text-foreground mb-2 text-base">
                  Enhance Your CV
                </h3>
                <p className="text-sm text-foreground/75">
                  Add proof to what you already have
                </p>
              </div>

              <div className="p-6 rounded-lg bg-white border border-logo-blue/20 shadow-sm text-center">
                <h3 className="font-bold text-foreground mb-2 text-base">
                  AI Skills Are Now Essential
                </h3>
                <p className="text-sm text-foreground/75">
                  Those who can use AI to build are the most needed in the job market
                </p>
              </div>

              <div className="p-6 rounded-lg bg-white border border-logo-blue/20 shadow-sm text-center">
                <h3 className="font-bold text-foreground mb-2 text-base">
                  Build Without Barriers
                </h3>
                <p className="text-sm text-foreground/75">
                  Turn ideas into working AI built products without deep coding
                </p>
              </div>

              <div className="p-6 rounded-lg bg-white border border-logo-gold/20 shadow-sm text-center">
                <h3 className="font-bold text-foreground mb-3 text-base">
                  Proof That Stands Out
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-white border-l-4 border-logo-blue rounded shadow-sm">
                    <p className="font-semibold text-foreground">"I know AI"</p>
                  </div>
                  <div className="text-center text-foreground/60 text-xs">
                    to
                  </div>
                  <div className="p-2 bg-white border-l-4 border-logo-gold rounded shadow-sm">
                    <p className="font-semibold text-foreground">"Here's what I built with it"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-logo-blue/10 via-white to-logo-gold/10 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Turn Your Skills Into Proof
            </h2>
            <p className="text-lg sm:text-xl text-foreground mb-8 leading-relaxed font-medium">
              Build. Prove.
              <br />
              Get hired or build your own.
            </p>

            {user ? (
              <Button
                onClick={() => navigate("/forensic-app")}
                size="lg"
                className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white px-8 py-6 text-base font-bold shadow-lg"
              >
                Start Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            ) : (
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white px-8 py-6 text-base font-bold shadow-lg"
              >
                <Link to="/signin" className="flex items-center justify-center">
                  Start Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Image Showcase Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-12">
              See SkillGo in Action
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="rounded-lg h-48 sm:h-64 overflow-hidden shadow-sm">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fa8248156080b48459a332d26e8ec1c3d%2Fe88bc0f123cc41588f2f0a69a0ab5c4d?format=webp&width=800&height=1200"
                  alt="Why Choose SkillGo - Key features display"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg h-48 sm:h-64 overflow-hidden shadow-sm">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fa8248156080b48459a332d26e8ec1c3d%2F734db10b93e84855821da5f7cb8cc749?format=webp&width=800&height=1200"
                  alt="Team collaboration with Evolving CV and AI features"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="text-center">
              {user ? (
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white px-8 py-6 text-base font-bold shadow-lg"
                >
                  <Link to="/forensic-app" className="flex items-center justify-center">
                    Stop Claiming. Start Proving.
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              ) : (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-logo-blue text-logo-blue hover:bg-logo-blue/5 px-8 py-6 text-base font-bold"
                >
                  <Link to="/signin" className="flex items-center justify-center">
                    Stop Claiming. Start Proving.
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <div className="bg-slate-50 dark:bg-slate-900/50 py-6 sm:py-8">
        <div className="container mx-auto px-4 sm:px-6">
          <p className="text-center text-xs sm:text-sm text-slate-900 dark:text-foreground font-medium">
            <span className="font-semibold">Disclaimer:</span> GitHub is a trademark of GitHub, Inc. Skillgo Verify Ltd is not affiliated with or endorsed by GitHub, Inc.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Index;
