"use client";
import React, { useState } from "react";
import { Box, Flex, Link, Text } from "@chakra-ui/react";
import { IoClose } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { PHONE_NUMBER, WHATSAPP_LINK } from "@/constants/admin";

const nav = [
  { name: "Услуги", path: "/#card" },
  { name: "Преимущества", path: "/#advantages" },
  { name: "Контакты", path: "/#contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      w="100%"
      zIndex={30}
      bg="rgba(255,255,255,0.8)"
      backdropFilter="saturate(180%) blur(20px)"
      borderBottom="1px solid rgba(0,0,0,0.08)"
    >
      <div className="container">
        <Flex h="52px" px="20px" align="center" justify="space-between">
          <Link href="/#services" fontSize="20px" fontWeight={600} color="#1d1d1f" textDecor="none" letterSpacing="-0.02em">
            Спринтер
          </Link>

          <Flex display={{ base: "none", md: "flex" }} align="center" gap={8}>
            {nav.map((el) => (
              <Link key={el.name} href={el.path} fontSize="15px" color="#1d1d1f" textDecor="none" _hover={{ color: "#0071e3" }}>
                {el.name}
              </Link>
            ))}
            <Link href={`tel:${PHONE_NUMBER.split(" ").join("")}`} fontSize="15px" fontWeight={500} color="#0071e3" textDecor="none">
              {PHONE_NUMBER}
            </Link>
          </Flex>

          <Box display={{ base: "block", md: "none" }} fontSize="24px" color="#1d1d1f" onClick={() => setIsOpen(!isOpen)} cursor="pointer">
            {isOpen ? <IoClose /> : <RxHamburgerMenu />}
          </Box>
        </Flex>
      </div>

      {isOpen && (
        <Box display={{ base: "block", md: "none" }} bg="rgba(255,255,255,0.98)" borderTop="1px solid rgba(0,0,0,0.08)" px="20px" py={4}>
          <Flex flexDirection="column" gap={4}>
            {nav.map((el) => (
              <Link key={el.name} href={el.path} onClick={close} fontSize="18px" color="#1d1d1f" textDecor="none">
                {el.name}
              </Link>
            ))}
            <Link href={`tel:${PHONE_NUMBER.split(" ").join("")}`} onClick={close} fontSize="18px" fontWeight={500} color="#0071e3" textDecor="none">
              {PHONE_NUMBER}
            </Link>
            <Link href={WHATSAPP_LINK} target="_blank" onClick={close} fontSize="18px" color="#1FBF35" textDecor="none">
              WhatsApp
            </Link>
          </Flex>
        </Box>
      )}
    </Box>
  );
};

export default Header;
