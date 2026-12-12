import { PHONE_NUMBER, WHATSAPP_LINK } from "@/constants/admin";
import { Box, Flex, Link, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import React from "react";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  const tel = `tel:${PHONE_NUMBER.split(" ").join("")}`;
  return (
    <Box as="footer" bg="white" borderTop="1px solid rgba(0,0,0,0.08)" pt={{ base: 10, md: 14 }} pb={{ base: "110px", md: 14 }} px={{ base: "16px", md: "20px" }}>
      <NextLink href={WHATSAPP_LINK} target="_blank">
        <Flex
          display={{ base: "none", md: "flex" }}
          align="center"
          justify="center"
          position="fixed"
          bottom="28px"
          right="28px"
          w="56px"
          h="56px"
          bg="#1FBF35"
          borderRadius="50%"
          color="white"
          fontSize="30px"
          boxShadow="0 10px 30px rgba(0,0,0,.15)"
          zIndex={40}
        >
          <IoLogoWhatsapp />
        </Flex>
      </NextLink>

      <div className="container">
        <Flex flexDirection={{ base: "column", md: "row" }} gap={6} justifyContent="space-between" alignItems={{ base: "flex-start", md: "center" }}>
          <Box>
            <Text fontSize="22px" fontWeight={800} letterSpacing="-0.03em" color="#0a0a0a">
              Спринтер
            </Text>
            <Text mt={2} fontSize="14px" color="rgba(0,0,0,0.45)">
              Грузоперевозки и переезды по Бишкеку и регионам
            </Text>
          </Box>
          <Flex gap={6} align="center" fontSize="15px">
            <Link href={tel} color="#0a0a0a" textDecor="none" fontWeight={600}>
              {PHONE_NUMBER}
            </Link>
            <Link href={WHATSAPP_LINK} target="_blank" color="rgba(0,0,0,0.6)" textDecor="none" _hover={{ color: "#0a0a0a" }}>
              WhatsApp
            </Link>
          </Flex>
        </Flex>
        <Flex mt={{ base: 8, md: 10 }} pr={{ md: "72px" }} gap={3} flexDirection={{ base: "column", md: "row" }} justifyContent="space-between" fontSize="13px" color="rgba(0,0,0,0.35)">
          <Text>© {new Date().getFullYear()} Спринтер. Все права защищены</Text>
          <Flex align="center" gap={1.5} flexWrap="wrap">
            <Text>Разработка сайта — ИП Мукеев Дастан</Text>
            <a href="https://www.instagram.com/dastan.mukeev/" target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", gap: 4, color: "rgba(0,0,0,0.6)" }}>
              <FaInstagram /> dastan.mukeev
            </a>
          </Flex>
        </Flex>
      </div>
    </Box>
  );
};

export default Footer;
