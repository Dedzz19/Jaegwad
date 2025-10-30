import { Button } from "../ui/Button";
import { ArrowRight, Sparkles, Award, Heart } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Gradient Background with Patterns */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-red-50/30 to-red-100/50"></div>
      
      {/* Radial Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-red-300/40 via-red-200/20 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-radial from-red-400/30 via-red-100/15 to-transparent rounded-full blur-3xl"></div>
      
      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-red-400/30 to-transparent rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-gradient-to-tr from-white to-red-300/40 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #dc2626 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-full mb-8">
              <Sparkles className="h-4 w-4 text-red-600" />
              <span className="text-red-900">Premium Leather Craftsmanship Since 2010</span>
            </div>

            {/* Headline */}
            <h1 className="mb-8 text-neutral-900 max-w-4xl mx-auto">
              Elevate Your Style with{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-red-600">Handcrafted</span>
                <span className="absolute bottom-2 left-0 right-0 h-3 bg-red-200 -rotate-1"></span>
              </span>
              {" "}Leather Excellence
            </h1>
            
            <p className="mb-10 text-neutral-700 max-w-3xl mx-auto">
              Transform your wardrobe with bespoke leather goods that tell your story. From stunning custom creations to expert restoration, we breathe new life into every piece with passion and precision.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button size="lg" className="group text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all">
                Explore Our Collection
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-neutral-900 hover:bg-neutral-900 hover:text-white">
                Book a Consultation
              </Button>
            </div>

            {/* Feature Highlights */}
            <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="p-3 bg-red-50 rounded-full">
                  <Award className="h-7 w-7 text-red-600" />
                </div>
                <div className="text-neutral-900">Master Craftsmen</div>
                <div className="text-neutral-600 text-center">15+ years of artisan expertise</div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="p-3 bg-red-50 rounded-full">
                  <Heart className="h-7 w-7 text-red-600" />
                </div>
                <div className="text-neutral-900">Customer Love</div>
                <div className="text-neutral-600 text-center">1000+ satisfied customers</div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="p-3 bg-red-50 rounded-full">
                  <Sparkles className="h-7 w-7 text-red-600" />
                </div>
                <div className="text-neutral-900">Premium Quality</div>
                <div className="text-neutral-600 text-center">100% genuine leather</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
