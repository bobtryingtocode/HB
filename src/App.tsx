import React, { useState } from 'react';
import { 
  Shield, 
  Zap, 
  Database, 
  ArrowRight, 
  CheckCircle2, 
  Server, 
  Activity, 
  FileCode2,
  Menu,
  X,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import IntegrationAssistant from './components/IntegrationAssistant';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="text-primary-foreground w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight">Bridge2AI <span className="text-primary">Suite</span></span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</a>
              <a href="#solutions" className="text-sm font-medium hover:text-primary transition-colors">Solutions</a>
              <a href="#templates" className="text-sm font-medium hover:text-primary transition-colors">Templates</a>
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b bg-background"
            >
              <div className="px-4 py-6 space-y-4">
                <a href="#features" className="block text-lg font-medium">Features</a>
                <a href="#solutions" className="block text-lg font-medium">Solutions</a>
                <a href="#templates" className="block text-lg font-medium">Templates</a>
                <button className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium">
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <Zap className="w-3 h-3" /> Stage 2 Readiness
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl mx-auto leading-[1.1]">
              Connect Your Data to the <span className="text-primary">NIH Ecosystem</span> in Weeks, Not Months.
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Templated MuleSoft integrations designed specifically for Bridge2AI Stage 2 winners. 
              Seamlessly bridge EHR data, the Bridge2AI portal, and the NIH Common Fund.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all flex items-center justify-center gap-2">
                Explore Templates <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto border px-8 py-4 rounded-full text-lg font-semibold hover:bg-secondary transition-colors">
                View Documentation
              </button>
            </div>
          </motion.div>

          {/* Abstract Visualization */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-0">
              <div className="p-8 rounded-2xl border bg-card/50 backdrop-blur-sm text-left">
                <Database className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">EHR Connectors</h3>
                <p className="text-muted-foreground text-sm">Pre-built mappings for Epic, Cerner, and HL7 FHIR standards.</p>
              </div>
              <div className="p-8 rounded-2xl border bg-card/50 backdrop-blur-sm text-left scale-105 shadow-xl border-primary/20">
                <Server className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">MuleSoft Templates</h3>
                <p className="text-muted-foreground text-sm">Repeatable integration patterns for Bridge2AI portal synchronization.</p>
              </div>
              <div className="p-8 rounded-2xl border bg-card/50 backdrop-blur-sm text-left">
                <Shield className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">NIH Compliance</h3>
                <p className="text-muted-foreground text-sm">Automated validation for Common Fund Data Ecosystem requirements.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Bridge2AI Integration Advantage</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our suite provides everything you need to become a de facto integration partner for Stage 2 winners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Rapid Deployment",
                desc: "Go from zero to integrated in record time with our templated approach.",
                icon: Zap
              },
              {
                title: "Secure by Design",
                desc: "HIPAA-compliant data handling and secure NIH portal handshakes.",
                icon: Shield
              },
              {
                title: "Scalable Architecture",
                desc: "Built on MuleSoft's industry-leading Anypoint Platform.",
                icon: Server
              },
              {
                title: "Data Harmonization",
                desc: "Automatically map disparate EHR fields to NIH standards.",
                icon: Database
              },
              {
                title: "Real-time Monitoring",
                desc: "Full visibility into data flows and integration health.",
                icon: Activity
              },
              {
                title: "Code-First Templates",
                desc: "Extensible RAML and DataWeave scripts for custom needs.",
                icon: FileCode2
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-background border hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions / Workflow */}
      <section id="solutions" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 leading-tight">
                One Integration Hub. <br />
                <span className="text-primary">Infinite Connections.</span>
              </h2>
              <div className="space-y-6">
                {[
                  "Connect to Epic, Cerner, and Allscripts EHRs",
                  "Sync with the Bridge2AI Data Portal",
                  "Export to NIH Common Fund Data Ecosystem",
                  "Maintain 100% HIPAA and SOC2 Compliance"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <button className="mt-10 flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                Learn more about our architecture <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-secondary border flex items-center justify-center p-12">
                <div className="w-full h-full rounded-2xl bg-background border shadow-2xl p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-center border-b pb-4">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-destructive/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground">mulesoft_integration.dwl</span>
                  </div>
                  <div className="flex-1 py-6 font-mono text-sm space-y-2">
                    <div className="text-primary">%dw 2.0</div>
                    <div className="text-muted-foreground">output application/json</div>
                    <div className="text-muted-foreground">---</div>
                    <div>{`{`}</div>
                    <div className="pl-4 text-blue-500">"bridge2ai_id": payload.patient_id,</div>
                    <div className="pl-4 text-blue-500">"nih_status": "compliant",</div>
                    <div className="pl-4 text-blue-500">"ehr_source": "Epic_FHIR_v4"</div>
                    <div>{`}`}</div>
                  </div>
                  <div className="bg-primary/10 p-4 rounded-xl flex items-center justify-between">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">Status: Active</span>
                    <Activity className="text-primary w-4 h-4 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Section */}
      <section id="templates" className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3 h-3" /> AI-Powered Guidance
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Your Stage 2 Copilot</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ask our AI assistant for specific DataWeave mappings, Bridge2AI compliance checklists, or architectural advice.
            </p>
          </div>

          <IntegrationAssistant />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto rounded-[3rem] bg-primary p-12 md:p-20 text-center text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10">
            Ready for Stage 2?
          </h2>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto relative z-10">
            Join the wave of institutions securing their Bridge2AI integrations today. 
            Get the templates you need to win.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <button className="w-full sm:w-auto bg-background text-primary px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform">
              Contact Sales
            </button>
            <button className="w-full sm:w-auto border border-primary-foreground/30 px-10 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition-colors">
              Request Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Activity className="text-primary w-6 h-6" />
            <span className="font-bold text-lg">Bridge2AI Suite</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2026 Bridge2AI Integration Suite. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
