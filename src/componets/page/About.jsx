import React from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import brand1Img from "/src/assets/brand1.png";
import brand2Img from "/src/assets/brand2.png";
import brand3Img from "/src/assets/brand3.png";
import brand4Img from "/src/assets/brand4.png";
import Images from '../common/Images';

function About() {
  return (
    <Container>
      <Flex className={`justify-center gap-10 mb-20 mt-40`}>
            <Images imgsrc={brand1Img} />
            <Images imgsrc={brand2Img} />
            <Images imgsrc={brand3Img} />
            <Images imgsrc={brand4Img} />
        </Flex>
    </Container>
  )
}

export default About