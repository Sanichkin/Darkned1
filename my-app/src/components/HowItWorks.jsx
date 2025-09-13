import React from "react";
import { useTranslation } from "react-i18next";
import { MapPin, ShoppingBag, CreditCard, Utensils } from "lucide-react";

function HowItWorks() {
  const { t } = useTranslation();

  const steps = [
    { icon: <MapPin size={40} />, text: t("select_location") },
    { icon: <ShoppingBag size={40} />, text: t("choose_order") },
    { icon: <CreditCard size={40} />, text: t("pay_advanced") },
    { icon: <Utensils size={40} />, text: t("enjoy_meals") },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-orange-50 text-center">
      <h2 className="text-3xl font-bold mb-10">{t("how_it_works")}</h2>
      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {steps.map((step, i) => (
          <div
            key={i}
            className="flex flex-col items-center p-6 bg-white rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="text-orange-500 mb-4">{step.icon}</div>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
