"use client";
import { Box, Flex } from "@chakra-ui/react";
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { PHONE_NUMBER, WHATSAPP_LINK } from "@/constants/admin";

// Липкая панель «Позвонить / WhatsApp» внизу экрана на телефонах.
const MobileBar = () => (
  <Box
    display={{ base: "block", md: "none" }}
    position="fixed"
    bottom={0}
    left={0}
    w="100%"
    zIndex={40}
    bg="rgba(255,255,255,0.9)"
    backdropFilter="saturate(180%) blur(20px)"
    borderTop="1px solid rgba(0,0,0,0.1)"
    px="12px"
    pt="10px"
    pb="calc(10px + env(safe-area-inset-bottom))"
  >
    <Flex gap={2}>
      <Link href={`tel:${PHONE_NUMBER.split(" ").join("")}`} style={{ flex: 1 }}>
        <Flex align="center" justify="center" gap={2} h="50px" borderRadius="999px" bg="#0a0a0a" color="white" fontSize="16px" fontWeight={700}>
          <FaPhoneAlt size={13} /> Позвонить
        </Flex>
      </Link>
      <Link href={WHATSAPP_LINK} target="_blank" style={{ flex: 1 }}>
        <Flex align="center" justify="center" gap={2} h="50px" borderRadius="999px" bg="#1FBF35" color="#0a0a0a" fontSize="16px" fontWeight={700}>
          <IoLogoWhatsapp size={20} /> WhatsApp
        </Flex>
      </Link>
    </Flex>
  </Box>
);

export default MobileBar;
