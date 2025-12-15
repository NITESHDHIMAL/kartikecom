import React from "react";
import Layout from "../components/Layout";

const Home = () => {
  const product = [
    {
      name: "Apple",
      price: 200,
      description: "Best Nepali apple",
      image:
        "https://hips.hearstapps.com/hmg-prod/images/apples-at-farmers-market-royalty-free-image-1627321463.jpg?crop=0.796xw:1.00xh;0.103xw,0&resize=640:*",
    },
    {
      name: "Banana",
      price: 200,
      description: "Best Nepali Banana",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsnb1otNciSVf-Q-1nvo5Bfw-tXZAxR4rsnA&s",
    },
    {
      name: "Guava",
      price: 200,
      description: "Best Nepali Guava",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXxt-EnFNRsBGwP9m8RFB0rv1v_T8iJCvmIQ&s",
    },
    {
      name: "Graps",
      price: 200,
      description: "Best Nepali Graps",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiLHbpVRGIe2hOvn0fANL7FXaK91yY6KJ7wA&s",
    },
    {
      name: "Orange",
      price: 200,
      description: "Best Nepali Orange",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE9fidqkhYH7A33z-78-glQDzVRTjl-UwVrg&s",
    },
    {
      name: "Mango",
      price: 200,
      description: "Best Nepali Mango",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS33JbD2Hp9_vP61qZxyUrd8cuIHhVydFs3Q&s",
    },
  ];
  return (
    <>
     
        {/* fruit grid list  */}
        <section class="bg-black md:bg-white lg:bg-gray-300 py-12 text-gray-700 sm:py-16 lg:py-20">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-md text-center">
              <h2 class="font-serif text-2xl font-bold sm:text-3xl">
                Fresh Fruits & Vegetables
              </h2>
            </div>

            <div class="mt-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6  md:gap-4 lg:mt-16">
              {product.map((product) => (
                <article class="relative flex flex-col overflow-hidden rounded-lg border">
                  <div class="aspect-square overflow-hidden">
                    <img
                      class="h-full w-full object-cover transition-all duration-300 group-hover:scale-125"
                      src={product.image}
                      alt=""
                    />
                  </div>
                  <div class="absolute top-0 m-2 rounded-full bg-white">
                    <p class="rounded-full bg-emerald-500 p-1 text-[8px] font-bold uppercase tracking-wide text-white sm:py-1 sm:px-3">
                      Sale
                    </p>
                  </div>
                  <div class="my-4 mx-auto flex w-10/12 flex-col items-start justify-between">
                    <div class="mb-2 flex">
                      <p class="mr-3 text-sm font-semibold">${product.price}</p>
                      {/* <del class="text-xs text-gray-400"> $79.00 </del> */}
                    </div>
                    <h3 class="mb-2 text-sm text-gray-400">{product.name}</h3>
                    <p>{product.description}</p>
                  </div>
                  <button class="group mx-auto mb-2 flex h-10 w-10/12 items-stretch overflow-hidden rounded-md text-gray-600">
                    <div class="flex w-full items-center justify-center bg-gray-100 text-xs uppercase transition group-hover:bg-emerald-600 group-hover:text-white">
                      Add
                    </div>
                    <div class="flex items-center justify-center bg-gray-200 px-5 transition group-hover:bg-emerald-500 group-hover:text-white">
                      +
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section> 
    </>
  );
};

export default Home;
