import React from "react";
import { useTranslation } from "react-i18next";

const foods = [
  { title: "Pizza", img: "/pizza.jpg" },
  { title: "Burger", img: "/burger.jpg" },
  { title: "Noodles", img: "/noodles.jpg" },
  { title: "Sub-sandwich", img: "/sub.jpg" },
  { title: "Chowmein", img: "/chowmein.jpg" },
  { title: "Steak", img: "/steak.jpg" },
];

function SearchByFood() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-3xl font-bold mb-8">{t("search_by_food")}</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {foods.map((food, index) => (
          <div
            key={index}
            className="w-32 h-32 rounded-full overflow-hidden shadow hover:scale-105 transition"
          >
            <img
              src={food.img}
              alt={food.title}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default SearchByFood;
