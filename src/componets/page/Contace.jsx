import React from "react";
import Container from "../common/Container";
import Buttons from "../common/Buttons";

function Contace() {
  return (
    <Container>
      <div className="mt-40 mb-20">
        <div className="bg-[url('/src/assets/contactImg.png')] bg-cover bg-center py-20 rounded-3xl text-center flex justify-center">
          <div class="relative z-10 w-full max-w-3xl">
            <h1 class="text-white text-4xl md:text-5xl font-bold mb-4">
              Get Your Free Seo Analytics
            </h1>

            <p class="text-gray-400 text-sm md:text-lg mb-10 font-light">
              Paste Your Website Link To Get The Free 7 Days Analytics Of Your
              Website <br class="hidden md:block" /> For Totaly Free
            </p>

            <div class="flex flex-col md:flex-row items-center w-full max-w-2xl mx-auto bg-white rounded-2xl md:rounded-full p-2 shadow-lg">
              <input
                type="url"
                placeholder="Paste Your Website Links"
                class="w-full px-6 py-3 text-gray-600 outline-none rounded-full"
              />

              
              <Buttons className={`bg-[#635bff] hover:bg-transparent text-white hover:text-[#635bff]`} btntxt={`Analyze Website `}></Buttons>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default Contace;
