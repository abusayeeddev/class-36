import React from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import Images from '../common/Images'
import serviceImgLeft from "/src/assets/Frame.png";
import serviceIcon1 from "/src/assets/serIcon1.png";
import serviceIcon3 from "/src/assets/serIcon3.png";
import serviceIcon2 from "/src/assets/serIcon2.png";

function Services() {
  return (
    <Container>
        <div className="mt-40 mb-20">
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
    </Container>
  )
}

export default Services