"use client";
import { Box, Button, Flex, Input, Text, Textarea } from "@chakra-ui/react";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { useState } from "react";
import { PHONE_NUMBER, WHATSAPP_NUMBER, WHATSAPP_LINK } from "@/constants/admin";
import Link from "next/link";
import { trackLead } from "@/constants/analytics";

const fieldStyle = {
  h: "52px",
  border: "1px solid #d2d2d7",
  borderRadius: "12px",
  bg: "white",
  color: "#1d1d1f",
  p: "0 16px",
  fontSize: "16px",
  _placeholder: { color: "#86868b" },
  _focus: { borderColor: "#0071e3", boxShadow: "0 0 0 3px rgba(0,113,227,.15)" },
};

const Contacts = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+996 ");
  const [message, setMessage] = useState("");

  const send = () => {
    const text = `Здравствуйте! Меня зовут ${name || "—"}. Телефон: ${phone}. ${message}`.trim();
    trackLead("whatsapp_form");
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <Box id="contact" bg="white" py={{ base: 14, md: 24 }} px="20px">
      <div className="container">
        <Flex
          flexDir={{ base: "column", md: "row" }}
          gap={{ base: 10, md: 16 }}
          justifyContent="space-between"
        >
          <Box maxW="460px">
            <Text as="h2" fontSize={{ base: "30px", md: "44px" }} fontWeight={700} letterSpacing="-0.02em">
              Оставьте заявку
            </Text>
            <Text mt={3} fontSize={{ base: "17px", md: "20px" }} color="#6e6e73" lineHeight={1.4}>
              Закажите спринтер или грузоперевозку — ответим быстро в WhatsApp или перезвоним.
            </Text>

            <Flex gap={3} mt={8} flexWrap="wrap">
              <Link href={`tel:${PHONE_NUMBER.split(" ").join("")}`}>
                <Flex align="center" gap={2} h="50px" px="24px" borderRadius="999px" bg="#0071e3" color="white" fontSize="17px" fontWeight={500} _hover={{ bg: "#0077ed" }}>
                  <FaPhoneAlt /> {PHONE_NUMBER}
                </Flex>
              </Link>
              <Link href={WHATSAPP_LINK} target="_blank">
                <Flex align="center" gap={2} h="50px" px="24px" borderRadius="999px" border="1px solid #d2d2d7" color="#1d1d1f" fontSize="17px" fontWeight={500} _hover={{ bg: "#f5f5f7" }}>
                  <IoLogoWhatsapp size={20} color="#1FBF35" /> WhatsApp
                </Flex>
              </Link>
            </Flex>
          </Box>

          <Flex w={{ base: "100%", md: "420px" }} flexDirection="column" gap={4}>
            <Input {...fieldStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ваше имя" />
            <Input {...fieldStyle} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Номер телефона" />
            <Textarea
              border="1px solid #d2d2d7"
              borderRadius="12px"
              bg="white"
              color="#1d1d1f"
              p="12px 16px"
              h="110px"
              fontSize="16px"
              _placeholder={{ color: "#86868b" }}
              _focus={{ borderColor: "#0071e3", boxShadow: "0 0 0 3px rgba(0,113,227,.15)" }}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Что нужно перевезти?"
            />
            <Button
              onClick={send}
              h="52px"
              borderRadius="999px"
              bg="#0071e3"
              color="white"
              fontSize="17px"
              fontWeight={500}
              _hover={{ bg: "#0077ed" }}
            >
              Отправить в WhatsApp
            </Button>
          </Flex>
        </Flex>
      </div>
    </Box>
  );
};

export default Contacts;
