import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const items = [
  { title: "Cheese Burger", price: "$3.88", img: "/burger.jpg" },
  { title: "Toffee’s Cake", price: "$4.00", img: "/cake.jpg" },
  { title: "Pancake", price: "$1.99", img: "/pancake.jpg" },
  { title: "Crispy Sandwich", price: "$3.00", img: "/sandwich.jpg" },
  { title: "Thai Soup", price: "$2.79", img: "/soup.jpg" },
];

function PopularSlider() {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Popular Items</h2>
      <Slider {...settings}>
        {items.map((item, index) => (
          <div key={index} className="p-4">
            <img
              src={item.img}
              alt={item.title}
              className="rounded-xl mb-2 h-40 w-full object-cover"
            />
            <h3 className="font-bold">{item.title}</h3>
            <p>{item.price}</p>
            <button className="bg-orange-500 text-white px-4 py-2 mt-2 rounded">
              Order Now
            </button>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default PopularSlider;
