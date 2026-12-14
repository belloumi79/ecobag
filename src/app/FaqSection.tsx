import { faq } from "@/data/faq";

export default function FaqSection() {
  return (
    <section id="faq" className="py-16 bg-white" lang="fr" dir="ltr">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Questions fréquentes</h2>
        <div className="space-y-4">
          {faq.map((item) => (
            <details key={item.q} className="group bg-green-50 rounded-xl p-5" open>
              <summary className="font-semibold text-gray-900 cursor-pointer">
                <h3 className="inline">{item.q}</h3>
              </summary>
              <p className="mt-3 text-gray-700">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
