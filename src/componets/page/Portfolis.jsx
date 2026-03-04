import React from "react";
import Buttons from "../common/Buttons";
import Container from "../common/Container";

function Portfolis() {
  return (
    <Container>
      <div class="max-w-5xl mx-auto p-8 font-sans mt-40 mb-20">
        <div class="flex justify-between items-end mb-10">
          <div>
            <p class="text-blue-600 font-medium mb-1">Our Works</p>
            <h2 class="text-4xl font-bold text-gray-800">Our Case Studies</h2>
          </div>
          <Buttons className={`text-white hover:text-blue-500`} btntxt={`View all `}></Buttons>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div class="flex flex-col gap-5">
            <div class="w-full h-75 bg-gray-300 rounded-3xl"></div>

            <div class="space-y-3">
              <h3 class="text-2xl font-bold text-gray-800">Search Marketer</h3>
              <p class="text-gray-600 leading-relaxed text-lg">
                Analyzing Negative Materials About Your Brand And Addressing
                Them With Sentiment Analysis And Press Release Distribution.
              </p>
            </div>
          </div>

          <div class="flex flex-col gap-5">
            <div class="w-full h-75 bg-gray-300 rounded-3xl"></div>

            <div class="space-y-3">
              <h3 class="text-2xl font-bold text-gray-800">
                Watching For Trends
              </h3>
              <p class="text-gray-600 leading-relaxed text-lg">
                Analyzing Negative Materials About Your Brand And Addressing
                Them With Sentiment Analysis And Press Release Distribution.
              </p>
            </div>
          </div>


          <div class="flex flex-col gap-5">
            <div class="w-full h-75 bg-gray-300 rounded-3xl"></div>

            <div class="space-y-3">
              <h3 class="text-2xl font-bold text-gray-800">
                Watching For Trends
              </h3>
              <p class="text-gray-600 leading-relaxed text-lg">
                Analyzing Negative Materials About Your Brand And Addressing
                Them With Sentiment Analysis And Press Release Distribution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default Portfolis;
