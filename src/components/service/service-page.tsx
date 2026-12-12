"use client";
import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoCheckmarkCircle } from "react-icons/io5";
import { PHONE_NUMBER, WHATSAPP_LINK } from "@/constants/admin";
import { getService, SERVICES } from "@/constants/services";
import Advantages from "@/components/home/advantages";
import Contacts from "@/components/home/contacts";
import { Reveal } from "@/components/ui/motion";

export const CallButtons = ({ waText }: { waText?: string }) => (
  <Flex gap={3} flexWrap="wrap">
    <Link href={`tel:${PHONE_NUMBER.split(" ").join("")}`}>
      <Flex align="center" gap={2} h="52px" px="26px" borderRadius="999px" bg="white" color="black" fontSize="17px" fontWeight={700} _hover={{ bg: "rgba(255,255,255,0.88)" }}>
        <FaPhoneAlt size={14} /> Позвонить
      </Flex>
    </Link>
    <Link href={waText ? `${WHATSAPP_LINK}?text=${encodeURIComponent(waText)}` : WHATSAPP_LINK} target="_blank">
      <Flex align="center" gap={2} h="52px" px="26px" borderRadius="999px" border="1px solid rgba(255,255,255,0.2)" color="white" fontSize="17px" fontWeight={600} _hover={{ bg: "rgba(255,255,255,0.08)" }}>
        <IoLogoWhatsapp size={19} /> WhatsApp
      </Flex>
    </Link>
  </Flex>
);

export const PageHero = ({
  title,
  subtitle,
  image,
  waText,
}: {
  title: string;
  subtitle: string;
  image: string;
  waText?: string;
}) => (
  <Box bg="black" pt={{ base: "130px", md: "180px" }} px={{ base: "16px", md: "20px" }}>
    <div className="container">
      <Box maxW="900px">
        <Reveal>
          <Text as="h1" fontSize={{ base: "38px", md: "72px" }} fontWeight={800} lineHeight={1.03} letterSpacing="-0.04em" color="white">
            {title}
          </Text>
          <Text mt={{ base: 5, md: 6 }} maxW="640px" fontSize={{ base: "17px", md: "21px" }} color="rgba(255,255,255,0.6)" lineHeight={1.45}>
            {subtitle}
          </Text>
          <Box mt={{ base: 8, md: 10 }}>
            <CallButtons waText={waText} />
          </Box>
        </Reveal>
      </Box>
      <Reveal delay={0.1}>
        <Box mt={{ base: 12, md: 20 }} borderRadius={{ base: "22px", md: "32px" }} overflow="hidden" border="1px solid rgba(255,255,255,0.08)">
          <Image src={image} alt={title} width={1600} height={900} style={{ width: "100%", height: "auto", display: "block" }} />
        </Box>
      </Reveal>
    </div>
  </Box>
);

export const OtherServices = ({ current }: { current?: string }) => (
  <Box bg="black" py={{ base: 20, md: 32 }} px={{ base: "16px", md: "20px" }}>
    <div className="container">
      <Reveal>
        <Text as="h2" fontSize={{ base: "34px", md: "56px" }} fontWeight={800} letterSpacing="-0.035em" color="white" mb={{ base: 10, md: 14 }}>
          {current ? "Другие услуги" : "Услуги"}
        </Text>
      </Reveal>
      <Grid templateColumns={{ base: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }} gap={{ base: 4, md: 5 }}>
        {SERVICES.filter((s) => s.slug !== current).map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.07}>
            <Link href={`/${s.slug}`}>
              <Flex flexDirection="column" h="100%" bg="#0d0d0d" border="1px solid rgba(255,255,255,0.08)" borderRadius="24px" overflow="hidden" transition="border-color .25s, transform .25s" _hover={{ borderColor: "rgba(255,255,255,0.22)", transform: "translateY(-4px)" }}>
                <Box h={{ base: "190px", md: "180px" }} overflow="hidden">
                  <Image src={s.image} alt={s.menu} className="full-image" />
                </Box>
                <Box p={{ base: 6, md: 6 }}>
                  <Text fontSize="21px" fontWeight={700} letterSpacing="-0.02em" color="white">
                    {s.menu}
                  </Text>
                  <Text fontSize="15px" fontWeight={600} color="white" mt={3}>
                    Подробнее →
                  </Text>
                </Box>
              </Flex>
            </Link>
          </Reveal>
        ))}
      </Grid>
    </div>
  </Box>
);

const ServicePage = ({ slug }: { slug: string }) => {
  const s = getService(slug);
  if (!s) return null;
  const waText = `Здравствуйте! Интересует услуга «${s.menu}».`;

  return (
    <Box bg="black">
      <PageHero title={s.title} subtitle={s.subtitle} image={s.image.src} waText={waText} />

      <Box py={{ base: 20, md: 32 }} px={{ base: "16px", md: "20px" }}>
        <div className="container">
          <Grid templateColumns={{ md: "1fr 1fr", base: "1fr" }} gap={{ base: 4, md: 5 }}>
            <Reveal>
              <Box bg="#0d0d0d" border="1px solid rgba(255,255,255,0.08)" borderRadius="24px" p={{ md: 10, base: 7 }} h="100%">
                <Text as="h2" fontSize={{ md: "28px", base: "24px" }} fontWeight={700} mb={6} letterSpacing="-0.025em" color="white">
                  Что входит в услугу
                </Text>
                <Flex flexDirection="column" gap={4}>
                  {s.includes.map((item) => (
                    <Flex key={item} gap={3} alignItems="center" fontSize="17px" color="rgba(255,255,255,0.85)">
                      <Box color="white" flexShrink={0}>
                        <IoCheckmarkCircle size={22} />
                      </Box>
                      {item}
                    </Flex>
                  ))}
                </Flex>
              </Box>
            </Reveal>

            <Reveal delay={0.1}>
              <Box bg="#0d0d0d" border="1px solid rgba(255,255,255,0.08)" borderRadius="24px" p={{ md: 10, base: 7 }} h="100%">
                <Text as="h2" fontSize={{ md: "28px", base: "24px" }} fontWeight={700} mb={6} letterSpacing="-0.025em" color="white">
                  Как заказать
                </Text>
                <Flex flexDirection="column" gap={4}>
                  {s.steps.map((step, i) => (
                    <Flex key={step} gap={3} alignItems="center" fontSize="17px" color="rgba(255,255,255,0.85)">
                      <Flex flexShrink={0} w="32px" h="32px" borderRadius="50%" bg="white" color="black" fontWeight={700} alignItems="center" justifyContent="center" fontSize="15px">
                        {i + 1}
                      </Flex>
                      {step}
                    </Flex>
                  ))}
                </Flex>
              </Box>
            </Reveal>
          </Grid>
        </div>
      </Box>

      <Advantages />
      <OtherServices current={s.slug} />
      <Contacts />
    </Box>
  );
};

export default ServicePage;
