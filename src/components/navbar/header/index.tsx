"use client";
import React, { useState } from "react";
import { Box, Flex, Link, Text } from "@chakra-ui/react";
import { IoClose } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { PHONE_NUMBER, WHATSAPP_LINK } from "@/constants/admin";

const nav = [
  { name: "Услуги", path: "/#services" },
  { name: "Преимущества", path: "/#advantages" },
  { name: "Контакты", path: "/#contact" },
];

const Logo = () => (
  <Flex align="center" gap={2.5}>
    <Box w="26px" h="26px" borderRadius="8px" bg="#0a0a0a" position="relative" flexShrink={0}>
      <Box position="absolute" top="7px" left="5px" right="5px" h="4px" borderRadius="2px" bg="white" />
      <Box position="absolute" bottom="6px" left="5px" w="9px" h="9px" borderRadius="full" bg="white" />
    </Box>
    <Text fontSize="20px" fontWeight={800} letterSpacing="-0.03em" color="#0a0a0a">
      Спринтер
    </Text>
  </Flex>
);

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const tel = `tel:${PHONE_NUMBER.split(" ").join("")}`;

  return (
    <Box position="fixed" top={{ base: "10px", md: "16px" }} left={0} w="100%" zIndex={50} px={{ base: "12px", md: "20px" }}>
      <Box
        maxW="1200px"
        mx="auto"
        bg={isOpen ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.75)"}
        backdropFilter="saturate(160%) blur(18px)"
        border="1px solid rgba(0,0,0,0.08)"
        borderRadius="22px"
        px={{ base: 4, md: 6 }}
      >
        <Flex h={{ base: "58px", md: "66px" }} align="center" justify="space-between">
          <Link href="/#services" textDecor="none" onClick={close}>
            <Logo />
          </Link>

          <Flex display={{ base: "none", lg: "flex" }} align="center" gap={9} position="absolute" left="50%" transform="translateX(-50%)">
            {nav.map((el) => (
              <Link key={el.name} href={el.path} fontSize="15px" fontWeight={500} color="rgba(0,0,0,0.72)" textDecor="none" _hover={{ color: "#0a0a0a" }}>
                {el.name}
              </Link>
            ))}
          </Flex>

          <Flex display={{ base: "none", md: "flex" }} align="center" gap={3} ml="auto">
            <Link href={tel} textDecor="none">
              <Flex align="center" gap={2} h="44px" px="20px" borderRadius="999px" bg="#0a0a0a" color="white" fontSize="15px" fontWeight={700} _hover={{ bg: "rgba(0,0,0,0.88)" }}>
                <FaPhoneAlt size={13} /> Позвонить
              </Flex>
            </Link>
            <Link href={WHATSAPP_LINK} target="_blank" textDecor="none">
              <Flex align="center" gap={2} h="44px" px="20px" borderRadius="999px" border="1px solid rgba(0,0,0,0.18)" color="#0a0a0a" fontSize="15px" fontWeight={600} _hover={{ bg: "rgba(0,0,0,0.08)" }}>
                <IoLogoWhatsapp size={17} /> WhatsApp
              </Flex>
            </Link>
          </Flex>

          <Box display={{ base: "block", lg: "none" }} ml={{ md: 3 }} fontSize="24px" color="#0a0a0a" onClick={() => setIsOpen(!isOpen)} cursor="pointer">
            {isOpen ? <IoClose /> : <RxHamburgerMenu />}
          </Box>
        </Flex>

        {isOpen && (
          <Flex display={{ base: "flex", lg: "none" }} flexDirection="column" gap={4} pt={2} pb={5} borderTop="1px solid rgba(0,0,0,0.08)" mt={1}>
            {nav.map((el) => (
              <Link key={el.name} href={el.path} onClick={close} fontSize="17px" color="rgba(0,0,0,0.8)" textDecor="none">
                {el.name}
              </Link>
            ))}
            <Flex gap={3} mt={1} display={{ base: "flex", md: "none" }}>
              <Link href={tel} onClick={close} textDecor="none" flex="1">
                <Flex w="100%" align="center" justify="center" gap={2} h="48px" borderRadius="999px" bg="#0a0a0a" color="white" fontSize="15px" fontWeight={700}>
                  <FaPhoneAlt size={13} /> Позвонить
                </Flex>
              </Link>
              <Link href={WHATSAPP_LINK} target="_blank" onClick={close} textDecor="none" flex="1">
                <Flex w="100%" align="center" justify="center" gap={2} h="48px" borderRadius="999px" border="1px solid rgba(0,0,0,0.18)" color="#0a0a0a" fontSize="15px" fontWeight={600}>
                  <IoLogoWhatsapp size={17} /> WhatsApp
                </Flex>
              </Link>
            </Flex>
          </Flex>
        )}
      </Box>
    </Box>
  );
};

export default Header;
