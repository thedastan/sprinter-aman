import { Box, Flex, Text } from "@chakra-ui/react";
import hero from "@/assets/img/hero.jpg";
import Image from "next/image";
import Link from "next/link";
import { PHONE_NUMBER, WHATSAPP_LINK } from "@/constants/admin";

const Services = () => {
  return (
    <Box id="services" bg="white" pt={{ base: "88px", md: "120px" }} px="20px">
      <div className="container">
        <Flex flexDirection="column" alignItems="center" textAlign="center" gap={5}>
          <Text
            as="h1"
            fontSize={{ base: "40px", md: "66px" }}
            fontWeight={700}
            lineHeight={1.05}
            letterSpacing="-0.025em"
            maxW="880px"
          >
            Спринтер такси и грузоперевозки
          </Text>
          <Text
            fontSize={{ base: "19px", md: "24px" }}
            fontWeight={400}
            color="#6e6e73"
            maxW="640px"
            lineHeight={1.35}
          >
            Перевозки по Бишкеку и регионам. Быстро, аккуратно и без выходных.
          </Text>

          <Flex align="center" gap={6} mt={2} flexWrap="wrap" justify="center">
            <Link href={`tel:${PHONE_NUMBER.split(" ").join("")}`}>
              <Flex
                align="center"
                justify="center"
                h="50px"
                px="28px"
                borderRadius="999px"
                bg="#0071e3"
                color="white"
                fontSize="17px"
                fontWeight={500}
                transition="background .2s"
                _hover={{ bg: "#0077ed" }}
              >
                Позвонить
              </Flex>
            </Link>
            <Link href={WHATSAPP_LINK} target="_blank">
              <Text color="#0071e3" fontSize="17px" fontWeight={500} _hover={{ textDecoration: "underline" }}>
                Написать в WhatsApp
              </Text>
            </Link>
          </Flex>
        </Flex>

        <Box
          mt={{ base: 10, md: 16 }}
          mb={{ base: 4, md: 8 }}
          maxW="980px"
          mx="auto"
          borderRadius={{ base: "20px", md: "28px" }}
          overflow="hidden"
        >
          <Image
            src={hero}
            alt="Спринтер такси — грузоперевозки по Бишкеку"
            priority
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </Box>
      </div>
    </Box>
  );
};

export default Services;
