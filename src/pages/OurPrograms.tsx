import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { WaitingListForm } from "@/components/WaitingListForm";
import Footer from "@/components/Footer";

const OurPrograms = () => {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03) 0%, transparent 50%, rgba(251, 191, 36, 0.03) 100%)'}}>
      {/* Applied AI Product Engineering Section */}
      <section className="py-4 sm:py-6 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="mb-4 text-center">
              <h2 className="text-base sm:text-lg font-bold text-logo-blue mb-1">
                Applied AI Product Engineering Short Course
              </h2>
              <p className="text-sm text-foreground">
                4-week virtual AI incubator for beginners
              </p>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Key Skills Gained */}
              <div className="p-6 rounded-lg border border-logo-blue/20 bg-gradient-to-br from-logo-blue/5 to-transparent hover:shadow-md transition-shadow">
                <h3 className="text-base font-bold text-logo-blue mb-4 text-center">Key skills gained</h3>
                <ul className="space-y-2">
                  <li className="flex gap-2 text-sm">
                    <span className="text-logo-blue font-bold flex-shrink-0">•</span>
                    <span className="text-foreground">Use AI tools to build real, working applications</span>
                  </li>
                  <li className="flex gap-2 text-sm">
                    <span className="text-logo-blue font-bold flex-shrink-0">•</span>
                    <span className="text-foreground">Turn ideas into MVPs using your skills</span>
                  </li>
                  <li className="flex gap-2 text-sm">
                    <span className="text-logo-blue font-bold flex-shrink-0">•</span>
                    <span className="text-foreground">Automate workflows and integrate AI (OpenAI, Airtable, Make)</span>
                  </li>
                  <li className="flex gap-2 text-sm">
                    <span className="text-logo-blue font-bold flex-shrink-0">•</span>
                    <span className="text-foreground">Build, deploy, and prove your work with SkillGo Engine</span>
                  </li>
                </ul>
              </div>

              {/* Final Outcome */}
              <div className="p-6 rounded-lg border border-logo-gold/20 bg-gradient-to-br from-logo-gold/5 to-transparent hover:shadow-md transition-shadow">
                <h3 className="text-base font-bold text-logo-gold mb-4 text-center">Final outcome</h3>
                <ul className="space-y-2">
                  <li className="flex gap-2 text-sm">
                    <span className="text-logo-gold font-bold flex-shrink-0">•</span>
                    <span className="text-foreground">A working AI-powered product</span>
                  </li>
                  <li className="flex gap-2 text-sm">
                    <span className="text-logo-gold font-bold flex-shrink-0">•</span>
                    <span className="text-foreground">A real-world MVP from your own idea</span>
                  </li>
                  <li className="flex gap-2 text-sm">
                    <span className="text-logo-gold font-bold flex-shrink-0">•</span>
                    <span className="text-foreground">A verified proof link showing your execution</span>
                  </li>
                  <li className="flex gap-2 text-sm">
                    <span className="text-logo-gold font-bold flex-shrink-0">•</span>
                    <span className="text-foreground">A portfolio-ready project you can show employers or users</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tools you will use */}
            <div className="p-5 rounded-lg border border-slate-200 bg-slate-50/50 mb-8 text-center">
              <h3 className="text-base font-bold text-foreground mb-3">Tools you will use</h3>
              <p className="text-sm text-foreground font-semibold mb-2">
                Airtable · Make · OpenAI · Glide
              </p>
              <p className="text-xs text-foreground/75">
                Build → Test → Prove with SkillGo Engine
              </p>
            </div>

            {/* Next Step / CTAs */}
            <div className="space-y-3 text-center">
              <h3 className="text-base font-bold text-foreground">Next Step</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white font-bold"
                    >
                      Join our upcoming Cohorts <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogTitle>Join Our Upcoming Cohort</DialogTitle>
                    <WaitingListForm />
                  </DialogContent>
                </Dialog>

                <Link to="/ai-incubator">
                  <Button
                    size="sm"
                    className="w-full bg-white border-2 border-logo-blue text-logo-blue hover:bg-logo-blue/5 font-bold"
                  >
                    Login in <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurPrograms;
