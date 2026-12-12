import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import card1 from "@/assets/img/card1.png";
import card2 from "@/assets/img/card2.jpeg";
import card3 from "@/assets/img/card3.jpeg";
import card4 from "@/assets/img/card4.jpeg";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/motion";

const Card = () => {
  const data = [
    {
      image: card1,
      title: "Грузоперевозки",
      href: "/gruzoperevozki",
      desc: "Фургон с гидробортом. Паллеты, техника, мебель по городу и регионам.",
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
      desc: "Аккуратная погрузка и разгрузка. Бережно обращаемся с вещами.",
    },
    {
      image: card3,
      title: "Сборка мебели",
      href: "/sborka-mebeli",
      desc: "Разберём, перевезём и соберём на новом месте.",
    },
  ];

  return (
    <Box as="section" id="card" bg="white" py={{ base: 20, md: 32 }} px={{ base: "16px", md: "20px" }}>
      <div className="container">
        <Reveal>
          <Text as="h2" fontSize={{ base: "34px", md: "56px" }} fontWeight={800} letterSpacing="-0.035em" color="#0a0a0a" mb={{ base: 10, md: 14 }}>
            Услуги
          </Text>
        </Reveal>
        <Grid templateColumns={{ base: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }} gap={{ base: 4, md: 5 }}>
          {data.map((el, index) => (
            <Reveal key={el.title} delay={index * 0.07}>
              <Link href={el.href}>
                <Flex
                  flexDirection="column"
                  h="100%"
                  bg="#f5f5f7"
                  border="1px solid rgba(0,0,0,0.08)"
                  borderRadius="24px"
                  overflow="hidden"
                  transition="border-color .25s, transform .25s"
                  _hover={{ borderColor: "rgba(0,0,0,0.22)", transform: "translateY(-4px)" }}
                >
                  <Box h={{ base: "210px", md: "190px" }} overflow="hidden">
                    <Image src={el.image} alt={el.title} className="full-image" />
                  </Box>
                  <Flex flexDirection="column" gap={2.5} p={{ base: 6, md: 6 }} flex="1">
                    <Text fontSize="22px" fontWeight={700} letterSpacing="-0.02em" color="#0a0a0a">
                      {el.title}
                    </Text>
                    <Text fontSize="15px" color="rgba(0,0,0,0.55)" lineHeight={1.45} flex="1">
                      {el.desc}
                    </Text>
                    <Text fontSize="15px" fontWeight={600} color="#0a0a0a" mt={1}>
                      Подробнее →
                    </Text>
                  </Flex>
                </Flex>
              </Link>
            </Reveal>
          ))}
        </Grid>
      </div>
    </Box>
  );
};

export default Card;
