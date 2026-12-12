"use client";
import { Box, Flex, Text } from "@chakra-ui/react";
import hero from "@/assets/img/hero.jpg";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { PHONE_NUMBER, WHATSAPP_LINK } from "@/constants/admin";

const EASE = [0.22, 1, 0.36, 1] as const;
const MLink = motion(Link);

const Services = () => {
  const tel = `tel:${PHONE_NUMBER.split(" ").join("")}`;
  const lines = ["Грузоперевозки", "на Mercedes Sprinter"];

  return (
    <Box as="section" id="services" bg="black" pt={{ base: "130px", md: "190px" }} px={{ base: "16px", md: "20px" }}>
      <div className="container">
        <Box maxW="1000px">
          {lines.map((line, i) => (
            <Box key={line} overflow="hidden">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE }}
              >
                <Text
                  as={i === 0 ? "h1" : "div"}
                  fontSize={{ base: "44px", sm: "60px", md: "92px" }}
                  fontWeight={800}
                  lineHeight={1.02}
                  letterSpacing="-0.04em"
                  color="white"
                >
                  {line}
                </Text>
              </motion.div>
            </Box>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          >
            <Text mt={{ base: 5, md: 7 }} maxW="560px" fontSize={{ base: "17px", md: "21px" }} color="rgba(255,255,255,0.6)" lineHeight={1.45}>
              Фургон с гидробортом — переезды, мебель, техника и паллеты. Погрузка без рампы и погрузчиков. По Бишкеку и между городами, без выходных.
            </Text>

            <Flex mt={{ base: 8, md: 10 }} gap={3} flexWrap="wrap">
              <MLink href={tel} whileTap={{ scale: 0.97 }}>
                <Flex align="center" gap={2} h="54px" px="28px" borderRadius="999px" bg="white" color="black" fontSize="17px" fontWeight={700}>
                  <FaPhoneAlt size={14} /> Позвонить
                </Flex>
              </MLink>
              <MLink href={WHATSAPP_LINK} target="_blank" whileTap={{ scale: 0.97 }}>
                <Flex align="center" gap={2} h="54px" px="28px" borderRadius="999px" border="1px solid rgba(255,255,255,0.2)" color="white" fontSize="17px" fontWeight={600}>
                  <IoLogoWhatsapp size={19} /> WhatsApp
                </Flex>
              </MLink>
            </Flex>
          </motion.div>
        </Box>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: EASE }}
        >
          <Box
            mt={{ base: 12, md: 20 }}
            borderRadius={{ base: "22px", md: "32px" }}
            overflow="hidden"
            border="1px solid rgba(255,255,255,0.08)"
          >
            <Image src={hero} alt="Спринтер — грузоперевозки по Бишкеку" priority style={{ width: "100%", height: "auto", display: "block" }} />
          </Box>
        </motion.div>
      </div>
    </Box>
  );
};

export default Services;
