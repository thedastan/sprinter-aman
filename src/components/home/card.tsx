import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import card1 from "@/assets/img/card1.png";
import card2 from "@/assets/img/card2.jpeg";
import card3 from "@/assets/img/card3.jpeg";
import card4 from "@/assets/img/card4.jpeg";
import Image from "next/image";
import Link from "next/link";

const Card = () => {
  const data = [
    {
      image: card1,
      title: "Грузоперевозки",
      href: "/gruzoperevozki",
      desc: "Быстрая и надёжная перевозка грузов любого объёма по городу и региону.",
    },
    {
      image: card4,
      title: "Переезд",
      href: "/pereezd",
      desc: "Квартирный и офисный переезд под ключ: погрузка, перевозка, разгрузка.",
    },
    {
      image: card2,
      title: "Грузчики",
      href: "/gruzchiki",
      desc: "Профессиональная помощь в погрузке и разгрузке.",
    },
    {
      image: card3,
      title: "Сборка мебели",
      href: "/sborka-mebeli",
      desc: "Разберём, перевезём и аккуратно соберём на новом месте.",
    },
  ];

  return (
    <Box id="card" bg="white" py={{ base: 14, md: 24 }} px="20px">
      <div className="container">
        <Text
          as="h2"
          fontSize={{ base: "30px", md: "44px" }}
          fontWeight={700}
          letterSpacing="-0.02em"
          mb={{ base: 8, md: 12 }}
        >
          Услуги
        </Text>
        <Grid
          templateColumns={{ base: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }}
          gap={{ base: 4, md: 5 }}
        >
          {data.map((el, index) => (
            <Link key={index} href={el.href}>
              <Flex
                flexDirection="column"
                h="100%"
                bg="#f5f5f7"
                borderRadius="20px"
                overflow="hidden"
                transition="background .2s"
                _hover={{ bg: "#ececee" }}
              >
                <Box h={{ base: "200px", md: "180px" }} overflow="hidden">
                  <Image src={el.image} alt={el.title} className="full-image" />
                </Box>
                <Flex flexDirection="column" gap={2} p={{ base: 5, md: 6 }} flex="1">
                  <Text fontSize="22px" fontWeight={600} color="#1d1d1f">
                    {el.title}
                  </Text>
                  <Text fontSize="16px" color="#6e6e73" lineHeight={1.4} flex="1">
                    {el.desc}
                  </Text>
                  <Text fontSize="16px" fontWeight={500} color="#0071e3" mt={1}>
                    Подробнее
                  </Text>
                </Flex>
              </Flex>
            </Link>
          ))}
        </Grid>
      </div>
    </Box>
  );
};

export default Card;
