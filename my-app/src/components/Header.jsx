import React from "react";
import { useTranslation } from "react-i18next";

function Header() {
  const { i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <header className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="text-2xl font-bold text-orange-500">FoodWagon</h1>
      <div className="flex gap-4 items-center">
        <select
          onChange={(e) => changeLanguage(e.target.value)}
          className="border p-1 rounded"
        >
          <option value="en">English</option>
          <option value="ru">Русский</option>
          <option value="uz">O‘zbek</option>
        </select>
        <button className="bg-orange-500 text-white px-4 py-2 rounded">
          Login
        </button>
      </div>
    </header>
  );
}

export default Header;
