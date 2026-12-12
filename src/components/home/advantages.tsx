import { Box, Grid, Text } from "@chakra-ui/react";
import React from "react";
import { Reveal, WordReveal } from "@/components/ui/motion";

const data = [
  { title: "Гидроборт", desc: "Поднимаем тяжёлое и негабарит без рампы и погрузчиков." },
  { title: "Выезд в любой район", desc: "Бишкек, Кара-Балта, Сокулук, Иссык-Куль." },
  { title: "Аккуратно", desc: "Крепим и укладываем груз, бережно обращаемся с вещами." },
  { title: "Без выходных", desc: "Работаем каждый день, подаём машину быстро." },
];

const Advantages = () => {
  return (
    <Box as="section" id="advantages" bg="black" py={{ base: 20, md: 32 }} px={{ base: "16px", md: "20px" }}>
      <div className="container">
        <WordReveal
          text="Перевозим аккуратно, подаём быстро и всегда берём трубку."
          className="word-reveal"
        />

        <Grid templateColumns={{ base: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }} gap={{ base: 4, md: 5 }} mt={{ base: 14, md: 24 }}>
          {data.map((el, index) => (
            <Reveal key={el.title} delay={index * 0.08}>
              <Box bg="#0d0d0d" border="1px solid rgba(255,255,255,0.08)" borderRadius="24px" p={{ base: 6, md: 8 }} h="100%">
                <Text fontSize={{ base: "22px", md: "24px" }} fontWeight={700} letterSpacing="-0.02em" color="white">
                  {el.title}
                </Text>
                <Text mt={3} fontSize="16px" color="rgba(255,255,255,0.55)" lineHeight={1.45}>
                  {el.desc}
                </Text>
              </Box>
            </Reveal>
          ))}
        </Grid>
      </div>
    </Box>
  );
};

export default Advantages;
