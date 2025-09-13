import React from "react";
import { useTranslation } from "react-i18next";

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="bg-gradient-to-r from-orange-400 to-yellow-400 text-center py-20 px-6">
      <h2 className="text-4xl font-bold mb-4">{t("hero_title")}</h2>
      <p className="mb-6">{t("hero_sub")}</p>
      <div className="flex justify-center gap-2 mb-4">
        <label className="flex items-center gap-2">
          <input type="radio" name="delivery" defaultChecked /> {t("delivery")}
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="delivery" /> {t("pickup")}
        </label>
      </div>
      <div className="flex justify-center gap-2">
        <input
          type="text"
          placeholder="Enter Your Address"
          className="p-2 rounded border w-64"
        />
        <button className="bg-orange-600 text-white px-4 py-2 rounded">
          {t("find_food")}
        </button>
      </div>
    </section>
  );
}

export default Hero;
