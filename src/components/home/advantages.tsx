import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import React from "react";

import img1 from "@/assets/img/why1.png";
import img2 from "@/assets/img/why2.png";
import img3 from "@/assets/img/why3.png";
import img4 from "@/assets/img/why4.png";
import Image from "next/image";

const data = [
  { image: img1, title: "Опытные грузчики" },
  { image: img2, title: "Выезд в любой район" },
  { image: img3, title: "Современный транспорт" },
  { image: img4, title: "Гибкие условия" },
];

const Advantages = () => {
  return (
    <Box id="advantages" bg="#f5f5f7" py={{ base: 14, md: 24 }} px="20px">
      <div className="container">
        <Text
          as="h2"
          fontSize={{ base: "30px", md: "44px" }}
          fontWeight={700}
          letterSpacing="-0.02em"
          mb={{ base: 8, md: 12 }}
        >
          Почему выбирают нас
        </Text>
        <Grid
          templateColumns={{ base: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }}
          gap={{ base: 4, md: 5 }}
        >
          {data.map((el, index) => (
            <Flex
              key={index}
              flexDir={{ base: "row", lg: "column" }}
              alignItems="center"
              justifyContent={{ base: "flex-start", lg: "center" }}
              textAlign={{ base: "left", lg: "center" }}
              gap={4}
              bg="white"
              borderRadius="20px"
              p={{ base: 5, lg: 10 }}
              minH={{ lg: "220px" }}
            >
              <Box w={{ base: "56px", lg: "88px" }} h={{ base: "56px", lg: "88px" }} flexShrink={0}>
                <Image style={{ width: "100%", height: "100%" }} src={el.image} alt="" />
              </Box>
              <Text fontSize={{ base: "18px", lg: "19px" }} fontWeight={600} color="#1d1d1f">
                {el.title}
              </Text>
            </Flex>
          ))}
        </Grid>
      </div>
    </Box>
  );
};

export default Advantages;
