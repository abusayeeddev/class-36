import React from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Images from "../common/Images";
import logoImg from "/src/assets/Logo.png";
import { Link } from "react-router-dom";
import Buttons from "../common/Buttons";
import { HiChevronDown } from "react-icons/hi";

function Header() {
  return (
    <div className="fixed top-0 left-0 w-full z-50 backdrop-blur-3xl bg-black/20  ">
      <Container>
        <Flex className={`justify-between wrapper`}>
          <div className="">
            <Link to={"/"}>
              <Images imgsrc={logoImg} />
            </Link>
          </div>
          <div className="">
            <ul className="flex items-center gap-5">
              <li>
                <Link
                  className="flex items-center text-[16px] text-[#ddd] font-medium relative hover:text-blue-500 duration-200 before:absolute before:w-0 before:h-0.5 before:bg-blue-500 before:bottom-0 before:left-0 before:duration-200 hover:before:w-full"
                  to={"/"}
                >
                  Home
                  <HiChevronDown />
                </Link>
              </li>
              <li>
                <Link
                  className="flex items-center text-[16px] text-[#ddd] font-medium relative hover:text-blue-500 duration-200 before:absolute before:w-0 before:h-0.5 before:bg-blue-500 before:bottom-0 before:left-0 before:duration-200 hover:before:w-full"
                  to={"/about"}
                >
                  About <HiChevronDown />
                </Link>
              </li>
              <li>
                <Link
                  className="flex items-center text-[16px] text-[#ddd] font-medium relative hover:text-blue-500 duration-200 before:absolute before:w-0 before:h-0.5 before:bg-blue-500 before:bottom-0 before:left-0 before:duration-200 hover:before:w-full"
                  to={"/services"}
                >
                  Services <HiChevronDown />
                </Link>
              </li>
              <li>
                <Link
                  className="flex items-center text-[16px] text-[#ddd] font-medium relative hover:text-blue-500 duration-200 before:absolute before:w-0 before:h-0.5 before:bg-blue-500 before:bottom-0 before:left-0 before:duration-200 hover:before:w-full"
                  to={"/portfolio"}
                >
                  Portfolio <HiChevronDown />
                </Link>
              </li>
              <li>
                <Link
                  className="flex items-center text-[16px] text-[#ddd] font-medium relative hover:text-blue-500 duration-200 before:absolute before:w-0 before:h-0.5 before:bg-blue-500 before:bottom-0 before:left-0 before:duration-200 hover:before:w-full"
                  to={"/contact"}
                >
                  Contact <HiChevronDown />
                </Link>
              </li>
            </ul>
          </div>
          <div className="">
            <Link to={"/contact"}>
              <Buttons className={`text-white hover:text-blue-500`} btntxt={`Contact `}></Buttons>
            </Link>
          </div>
        </Flex>
      </Container>
    </div>
  );
}

export default Header;
