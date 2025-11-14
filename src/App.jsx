import React from "react";
import {
  ChakraProvider,
  Box,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Container,
  Flex,
  Spacer,
  extendTheme,
} from "@chakra-ui/react";

const theme = extendTheme({
  config: {
    initialColorMode: "light",
    useSystemColorMode: false,
  },
});

const App = () => {
  return (
    <ChakraProvider theme={theme}>
      <Box bg="purple.600" color="white" py={4} px={6} shadow="md">
        <Flex align="center">
          <Heading size="md">MyChakraSite</Heading>
          <Spacer />
          <HStack spacing={6}>
            <Button variant="ghost" color="white" _hover={{ bg: "purple.700" }}>
              Home
            </Button>
            <Button variant="ghost" color="white" _hover={{ bg: "purple.700" }}>
              About
            </Button>
            <Button variant="solid" colorScheme="whiteAlpha">
              Contact
            </Button>
          </HStack>
        </Flex>
      </Box>
      <Container maxW="container.lg" centerContent py={20}>
        <VStack spacing={6}>
          <Heading size="2xl" textAlign="center">
            Welcome to Chakra UI Website 🚀
          </Heading>
          <Text fontSize="lg" textAlign="center" color="gray.600">
            Build modern, responsive, and elegant websites easily with Chakra UI
          </Text>
          <HStack spacing={4}>
            <Button colorScheme="purple" size="lg">
              Get Started
            </Button>
            <Button variant="outline" colorScheme="purple" size="lg">
              Learn More
            </Button>
          </HStack>
        </VStack>
      </Container>

      <Box bg="gray.800" color="white" py={6} textAlign="center">
        <Text fontSize="sm">© 2025 MyChakraSite. All rights reserved.</Text>
      </Box>
    </ChakraProvider>
  );
};

export default App;
