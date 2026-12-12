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

export const CallButtons = ({ waText }: { waText?: string }) => (
  <Flex gap={3} flexWrap="wrap" justifyContent="center">
    <Link href={`tel:${PHONE_NUMBER.split(" ").join("")}`}>
      <Flex align="center" gap={2} h="50px" px="26px" borderRadius="999px" bg="#0071e3" color="white" fontSize="17px" fontWeight={500} _hover={{ bg: "#0077ed" }}>
        <FaPhoneAlt /> Позвонить
      </Flex>
    </Link>
    <Link href={waText ? `${WHATSAPP_LINK}?text=${encodeURIComponent(waText)}` : WHATSAPP_LINK} target="_blank">
      <Flex align="center" gap={2} h="50px" px="26px" borderRadius="999px" border="1px solid #d2d2d7" color="#1d1d1f" fontSize="17px" fontWeight={500} _hover={{ bg: "#f5f5f7" }}>
        <IoLogoWhatsapp size={20} color="#1FBF35" /> WhatsApp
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
  <Box bg="white" pt={{ base: "88px", md: "120px" }} px="20px">
    <div className="container">
      <Flex flexDirection="column" alignItems="center" textAlign="center" gap={5}>
        <Text as="h1" fontSize={{ base: "34px", md: "56px" }} fontWeight={700} lineHeight={1.08} letterSpacing="-0.025em" maxW="860px">
          {title}
        </Text>
        <Text fontSize={{ base: "18px", md: "22px" }} color="#6e6e73" maxW="680px" lineHeight={1.35}>
          {subtitle}
        </Text>
        <Box mt={2}>
          <CallButtons waText={waText} />
        </Box>
        <Box mt={{ base: 8, md: 12 }} maxW="980px" w="100%" borderRadius={{ base: "20px", md: "28px" }} overflow="hidden">
          <Image src={image} alt={title} width={1600} height={900} style={{ width: "100%", height: "auto", display: "block" }} />
        </Box>
      </Flex>
    </div>
  </Box>
);

export const OtherServices = ({ current }: { current?: string }) => (
  <Box bg="white" py={{ base: 14, md: 24 }} px="20px">
    <div className="container">
      <Text as="h2" fontSize={{ base: "30px", md: "44px" }} fontWeight={700} letterSpacing="-0.02em" mb={{ base: 8, md: 12 }}>
        {current ? "Другие услуги" : "Услуги"}
      </Text>
      <Grid templateColumns={{ base: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }} gap={{ base: 4, md: 5 }}>
        {SERVICES.filter((s) => s.slug !== current).map((s) => (
          <Link key={s.slug} href={`/${s.slug}`}>
            <Flex flexDirection="column" h="100%" bg="#f5f5f7" borderRadius="20px" overflow="hidden" transition="background .2s" _hover={{ bg: "#ececee" }}>
              <Box h={{ base: "200px", md: "170px" }} overflow="hidden">
                <Image src={s.image} alt={s.menu} className="full-image" />
              </Box>
              <Box p={{ base: 5, md: 6 }}>
                <Text fontSize="20px" fontWeight={600} color="#1d1d1f">
                  {s.menu}
                </Text>
                <Text fontSize="16px" fontWeight={500} color="#0071e3" mt={2}>
                  Подробнее
                </Text>
              </Box>
            </Flex>
          </Link>
        ))}
      </Grid>
    </div>
  </Box>
);

const ServicePage = ({ slug }: { slug: string }) => {
  const s = getService(slug);
  if (!s) return null;

  return (
    <Box bg="white">
      <PageHero title={s.title} subtitle={s.subtitle} image={s.image.src} waText={`Здравствуйте! Интересует услуга: ${s.menu}.`} />

      <Box py={{ base: 14, md: 24 }} px="20px">
        <div className="container">
          <Grid templateColumns={{ md: "1fr 1fr", base: "1fr" }} gap={{ base: 4, md: 5 }}>
            <Box bg="#f5f5f7" borderRadius="20px" p={{ md: 10, base: 6 }}>
              <Text as="h2" fontSize={{ md: "28px", base: "22px" }} fontWeight={700} mb={6} letterSpacing="-0.02em">
                Что входит в услугу
              </Text>
              <Flex flexDirection="column" gap={4}>
                {s.includes.map((item) => (
                  <Flex key={item} gap={3} alignItems="center" fontSize="17px" color="#1d1d1f">
                    <Box color="#0071e3" flexShrink={0}>
                      <IoCheckmarkCircle size={22} />
                    </Box>
                    {item}
                  </Flex>
                ))}
              </Flex>
            </Box>

            <Box bg="#f5f5f7" borderRadius="20px" p={{ md: 10, base: 6 }}>
              <Text as="h2" fontSize={{ md: "28px", base: "22px" }} fontWeight={700} mb={6} letterSpacing="-0.02em">
                Как заказать
              </Text>
              <Flex flexDirection="column" gap={4}>
                {s.steps.map((step, i) => (
                  <Flex key={step} gap={3} alignItems="center" fontSize="17px" color="#1d1d1f">
                    <Flex flexShrink={0} w="32px" h="32px" borderRadius="50%" bg="#0071e3" color="white" fontWeight={600} alignItems="center" justifyContent="center" fontSize="15px">
                      {i + 1}
                    </Flex>
                    {step}
                  </Flex>
                ))}
              </Flex>
            </Box>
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
