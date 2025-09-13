import React from "react";
import { useTranslation } from "react-i18next";

function BestDeals() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-orange-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <img src="/sandwich.jpg" alt="Sandwich" className="w-full h-64 object-cover" />
          <div className="absolute top-6 left-6 bg-white p-4 rounded-xl shadow">
            <h3 className="text-xl font-bold text-orange-600">{t("best_deals")}</h3>
            <button className="mt-3 bg-orange-500 text-white px-4 py-2 rounded">
              {t("find_food")}
            </button>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <img src="/chicken.jpg" alt="Chicken" className="w-full h-64 object-cover" />
          <div className="absolute top-6 left-6 bg-white p-4 rounded-xl shadow">
            <h3 className="text-xl font-bold text-orange-600">{t("celebrate")}</h3>
            <button className="mt-3 bg-orange-500 text-white px-4 py-2 rounded">
              {t("find_food")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BestDeals;
