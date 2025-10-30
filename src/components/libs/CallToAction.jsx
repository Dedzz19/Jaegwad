import { Button } from "../ui/Button";
import { ArrowRight } from "lucide-react";

export function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-br from-red-600 to-red-700 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6">Ready to Experience True Craftsmanship?</h2>
          <p className="mb-8 text-red-100 max-w-2xl mx-auto">
            Join hundreds of satisfied customers who trust Jaegwad for their premium leather goods. 
            Whether you need a custom piece or want to restore a treasured item, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="group">
              Shop Collection
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-white  hover:bg-white/10 bg-transparent">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
