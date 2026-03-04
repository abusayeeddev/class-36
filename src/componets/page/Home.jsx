import React from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Images from "../common/Images";
import brand1Img from "/src/assets/brand1.png";
import brand2Img from "/src/assets/brand2.png";
import brand3Img from "/src/assets/brand3.png";
import brand4Img from "/src/assets/brand4.png";
import serviceImgLeft from "/src/assets/Frame.png";
import serviceIcon1 from "/src/assets/serIcon1.png";
import serviceIcon3 from "/src/assets/serIcon3.png";
import serviceIcon2 from "/src/assets/serIcon2.png";
import serviceimg2 from "/src/assets/serimg2.png";

function Home() {
  return (
    <>
      <div className="bg-[url(/src/assets/bennerbg.png)] bg-cover bg-center ">
        <Container>
          {/* benner section part start  */}
          <Flex className={``}>
            <div className="w-full text-center mt-30 pb-120">
              <div className="flex justify-center gap-4 mb-8">
                <span className="px-4 py-1 text-sm rounded-full border border-slate-400 text-slate-600">
                  SEO
                </span>
                <span className="px-4 py-1 text-sm rounded-full border border-slate-400 text-slate-600">
                  SMM
                </span>
                <span className="px-4 py-1 text-sm rounded-full border border-slate-400 text-slate-600">
                  CRO
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                Guaranteed Increase Of Your <br /> Website Sales
              </h1>

              {/* Subtext */}
              <p className="text-slate-600 text-base md:text-lg max-w-3xl mx-auto mb-10">
                With Over 25 Years Of Experience, We Have Crafted Thousands Of
                Strategic Discovery Process That Enables Us To Peel Back The
                Layers Which Enables Us To Understand.
              </p>
              <div className="flex  items-center justify-center max-w-2xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">
                <input
                  type="text"
                  placeholder="Paste Your Website Links"
                  className="flex-1 px-6 py-4 outline-none text-slate-700 w-full"
                />
                <button className="px-8 py-4 bg-purple-600 text-white font-medium hover:bg-purple-700 transition w-full sm:w-auto">
                  Analyze Website
                </button>
              </div>
            </div>
          </Flex>
        </Container>
      </div>
      {/* benner section part end  */}

      <div className="">
        <Container>
          {/* brand section logo part start  */}
          <Flex className={`justify-center gap-10 mb-20`}>
            <Images imgsrc={brand1Img} />
            <Images imgsrc={brand2Img} />
            <Images imgsrc={brand3Img} />
            <Images imgsrc={brand4Img} />
          </Flex>

          {/* brand section logo part end  */}

          {/* Service section part start top */}
          <div className="">
            <div className="core-feature-top text-center mb-16">
              <span className="text-indigo-500 font-semibold text-sm">
                Core Feature
              </span>

              <h2 className="text-3xl md:text-4xl font-bold mt-3 leading-snug">
                Provide Awsome Service <br />
                With Our Tools
              </h2>
            </div>

            <Flex>
              <div className=" w-[50%]">
                <p className="text-gray-500 leading-relaxed mb-8 max-w-lg">
                  With Over 25 Years Of Experience, We Have Crafted Thousands Of
                  Strategic Discovery Process That Enables Us To Peel Back The
                  Layers Which Enables Us To Understand.
                </p>

                {/* Image Placeholder */}
                <div className=" w-125 ">
                  <Images imgsrc={serviceImgLeft} />
                </div>
              </div>

              <div class="w-[50%]  flex flex-col gap-6">
                {/* <!-- Card 1 --> */}
                <div className="flex items-start gap-5 p-6 rounded-2xl bg-indigo-100">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                    <Images imgsrc={serviceIcon1} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2">
                      SEO Consultancy
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Nam Libero Tempore, Cum Soluta Nobis Est Eligendi Optio
                      Cumque
                    </p>
                  </div>
                </div>
                {/* <!-- Card 2 --> */}
                <div className="flex items-start gap-5 p-6 rounded-2xl bg-orange-100">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                    <Images imgsrc={serviceIcon2} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2">
                      Competitor Analysis
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Nam Libero Tempore, Cum Soluta Nobis Est Eligendi Optio
                      Cumque
                    </p>
                  </div>
                </div>

                {/* <!-- Card 3 --> */}
                <div className="flex items-start gap-5 p-6 rounded-2xl bg-green-100">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                    <Images imgsrc={serviceIcon3} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2">
                      Social Media Marketing
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Nam Libero Tempore, Cum Soluta Nobis Est Eligendi Optio
                      Cumque
                    </p>
                  </div>
                </div>
              </div>
            </Flex>
          </div>

          {/* Service section part end top  */}

          {/* Service section part start buttom   */}

          <Flex>
            <div className="w-[50%] py-20">
              <div class="flex-1">
                <span class="text-indigo-500 font-semibold tracking-wide block mb-2">
                  Core Feature
                </span>
                <h1 class="text-5xl font-bold text-gray-800 mb-6 leading-tight">
                  Get More Traffic
                </h1>
                <p class="text-gray-500 text-lg leading-relaxed mb-10">
                  With Over 25 Years Of Experience, We Have Crafted Thousands Of
                  Strategic Discovery Process That Enables Us To Peel Back The
                  Layers Which Enable Us To Understand.
                </p>

                <div class="flex gap-8">
                  <div class="w-24 h-24 rounded-full border-8 border-gray-100 border-t-indigo-500 flex items-center justify-center font-bold text-xl">
                    12%
                  </div>
                  <div class="w-24 h-24 rounded-full border-8 border-gray-100 border-t-orange-400 flex items-center justify-center font-bold text-xl">
                    14%
                  </div>
                  <div class="w-24 h-24 rounded-full border-8 border-gray-100 border-t-emerald-400 flex items-center justify-center font-bold text-xl">
                    11%
                  </div>
                </div>
              </div>
            </div>
            <div className="w-[50%]">
              <div className="w-125">
                <Images imgsrc={serviceimg2}/>
              </div>
            </div>
          </Flex>

          {/* Service section part end buttom   */}
        </Container>
      </div>
    </>
  );
}

export default Home;
