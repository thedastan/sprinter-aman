"use client";
import { Box, Button, Flex, Input, Text, Textarea } from "@chakra-ui/react";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { useState } from "react";
import { PHONE_NUMBER, WHATSAPP_LINK } from "@/constants/admin";
import { trackLead } from "@/constants/analytics";
import Link from "next/link";
import { Reveal } from "@/components/ui/motion";

const fieldStyle = {
  h: "54px",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "14px",
  bg: "#0d0d0d",
  color: "white",
  p: "0 18px",
  fontSize: "16px",
  _placeholder: { color: "rgba(255,255,255,0.4)" },
  _focus: { borderColor: "rgba(255,255,255,0.5)", boxShadow: "none" },
};

const Contacts = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+996 ");
  const [message, setMessage] = useState("");
  const tel = `tel:${PHONE_NUMBER.split(" ").join("")}`;

  const send = () => {
    const text = `Здравствуйте! Меня зовут ${name || "—"}. Телефон: ${phone}. ${message}`.trim();
    trackLead("whatsapp_form");
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <Box as="section" id="contact" bg="black" py={{ base: 20, md: 32 }} px={{ base: "16px", md: "20px" }}>
      <div className="container">
        <Box bg="#0d0d0d" border="1px solid rgba(255,255,255,0.08)" borderRadius={{ base: "26px", md: "34px" }} p={{ base: 7, md: 16 }}>
          <Flex flexDir={{ base: "column", md: "row" }} gap={{ base: 10, md: 20 }} justifyContent="space-between">
            <Box maxW="480px">
              <Reveal>
                <Text as="h2" fontSize={{ base: "34px", md: "52px" }} fontWeight={800} letterSpacing="-0.035em" color="white" lineHeight={1.05}>
                  Оставьте заявку
                </Text>
                <Text mt={4} fontSize={{ base: "17px", md: "20px" }} color="rgba(255,255,255,0.55)" lineHeight={1.45}>
                  Напишите в WhatsApp или позвоните — подадим машину быстро и назовём стоимость.
                </Text>
                <Flex gap={3} mt={8} flexWrap="wrap">
                  <Link href={tel}>
                    <Flex align="center" gap={2} h="50px" px="24px" borderRadius="999px" bg="white" color="black" fontSize="16px" fontWeight={700}>
                      <FaPhoneAlt size={13} /> {PHONE_NUMBER}
                    </Flex>
                  </Link>
                  <Link href={WHATSAPP_LINK} target="_blank">
                    <Flex align="center" gap={2} h="50px" px="24px" borderRadius="999px" border="1px solid rgba(255,255,255,0.2)" color="white" fontSize="16px" fontWeight={600}>
                      <IoLogoWhatsapp size={18} /> WhatsApp
                    </Flex>
                  </Link>
                </Flex>
              </Reveal>
            </Box>

            <Box w={{ base: "100%", md: "420px" }}>
              <Reveal delay={0.1}>
                <Flex flexDirection="column" gap={4}>
                  <Input {...fieldStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ваше имя" />
                  <Input {...fieldStyle} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Номер телефона" />
                  <Textarea
                    border="1px solid rgba(255,255,255,0.12)"
                    borderRadius="14px"
                    bg="#0d0d0d"
                    color="white"
                    p="14px 18px"
                    h="120px"
                    fontSize="16px"
                    _placeholder={{ color: "rgba(255,255,255,0.4)" }}
                    _focus={{ borderColor: "rgba(255,255,255,0.5)", boxShadow: "none" }}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Что нужно перевезти?"
                  />
                  <Button onClick={send} h="54px" borderRadius="999px" bg="white" color="black" fontSize="17px" fontWeight={700} _hover={{ bg: "rgba(255,255,255,0.88)" }}>
                    Отправить в WhatsApp
                  </Button>
                </Flex>
              </Reveal>
            </Box>
          </Flex>
        </Box>
      </div>
    </Box>
  );
};

export default Contacts;
