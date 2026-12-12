import { WHATSAPP_LINK } from "@/constants/admin";
import { Box, Flex, Text } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <Box bg="#f5f5f7" borderTop="1px solid #d2d2d7" pt={8} pb={{ base: "96px", md: 8 }} px="20px">
      <Link href={WHATSAPP_LINK} target="_blank">
        <Flex
          display={{ base: "none", md: "flex" }}
          align="center"
          justify="center"
          position="fixed"
          bottom={{ lg: "32px", base: "16px" }}
          right={{ lg: "32px", base: "16px" }}
          w="56px"
          h="56px"
          bg="white"
          borderRadius="50%"
          color="#1FBF35"
          fontSize="34px"
          boxShadow="0 6px 20px rgba(0,0,0,.15)"
          zIndex={20}
        >
          <IoLogoWhatsapp />
        </Flex>
      </Link>

      <div className="container">
        <Flex
          gap={2}
          flexDirection={{ base: "column", md: "row" }}
          alignItems="center"
          justifyContent="space-between"
          color="#6e6e73"
          fontSize="13px"
          pr={{ md: "72px" }}
          textAlign="center"
        >
          <Text fontWeight={600} color="#1d1d1f">
            Спринтер Такси
          </Text>
          <Text>© {new Date().getFullYear()} Спринтер Такси. Все права защищены</Text>
          <Flex align="center" gap={1.5}>
            <Text>Разработка сайта — ИП Мукеев Дастан</Text>
            <a href="https://www.instagram.com/dastan.mukeev/" target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", gap: 4, color: "#0071e3" }}>
              <FaInstagram /> dastan.mukeev
            </a>
          </Flex>
        </Flex>
      </div>
    </Box>
  );
};

export default Footer;
