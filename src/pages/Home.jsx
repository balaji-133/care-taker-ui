import { Box, Button, Container, Flex, Heading, Text, SimpleGrid, Card, CardBody, Image, HStack, Icon, Badge, VStack } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { siteData } from '../data';
import { Star, Quote } from 'lucide-react';

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

const Home = () => {
  return (
    <Box>
      {/* Enhanced Hero Section */}
      <Box bg="brand.lightBeige" py={{ base: 12, md: 20 }} overflow="hidden">
        <Container maxW="container.xl">
          <Flex direction={{ base: 'column', lg: 'row' }} align="center" gap={{ base: 12, lg: 20 }}>
            {/* Left Content */}
            <MotionBox 
              flex="1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Heading 
                as="h1" 
                size={{ base: "2xl", md: "3xl" }} 
                color="brand.darkTeal" 
                mb={6}
                lineHeight="1.2"
              >
                {siteData.hero.headline}
              </Heading>
              <Text fontSize={{ base: "lg", md: "xl" }} color="gray.600" mb={10}>
                {siteData.hero.subHeadline}
              </Text>

              <VStack align="start" spacing={6} mb={10}>
                <Flex bg="white" p={6} borderRadius="2xl" boxShadow="sm" maxW="md" borderLeft="4px solid" borderColor="brand.teal">
                  <Icon as={Quote} color="brand.teal" boxSize={8} mr={4} style={{ flexShrink: 0 }} />
                  <Text fontStyle="italic" color="gray.700" fontSize="md">
                    {siteData.featuredQuote}
                  </Text>
                </Flex>
              </VStack>

              <Button 
                size="lg" 
                colorScheme="teal" 
                bg="brand.teal" 
                borderRadius="xl"
                px={10}
                py={7}
                fontSize="lg"
                as={RouterLink}
                to="/services"
                _hover={{ bg: "brand.darkTeal", transform: 'translateY(-2px)', boxShadow: 'lg' }}
                transition="all 0.2s"
              >
                {siteData.hero.cta}
              </Button>
            </MotionBox>

            {/* Right Images */}
            <MotionBox 
              flex="1" 
              w="full"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <Box position="relative" h={{ base: "400px", md: "500px" }}>
                <Box 
                  position="absolute" 
                  top="0" 
                  left="10%" 
                  w="80%" 
                  h="90%" 
                  bg="brand.beige" 
                  borderRadius="full" 
                  filter="blur(80px)" 
                  opacity={0.6} 
                />
                
                {/* Main Child Caretaker Image */}
                <Image 
                  src="data:image/jpeg;base64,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" 
                  alt="Child Caretaker laughing with child"
                  position="absolute"
                  top="5%"
                  left={{ base: "0", md: "10%" }}
                  w={{ base: "200px", md: "280px" }}
                  h={{ base: "200px", md: "280px" }}
                  objectFit="cover"
                  borderRadius="full"
                  boxShadow="2xl"
                  border="8px solid white"
                  transform="rotate(-3deg)"
                  zIndex={2}
                />

                {/* Secondary Image */}
                <Image 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsAEsD28hQFGD3UgeZY_n7e-ORjYUs6XYUcg&s" 
                  alt="Reading book together"
                  position="absolute"
                  bottom="0"
                  right={{ base: "0", md: "10%" }}
                  w={{ base: "160px", md: "220px" }}
                  h={{ base: "160px", md: "220px" }}
                  objectFit="cover"
                  borderRadius="full"
                  boxShadow="xl"
                  border="6px solid white"
                  transform="rotate(5deg)"
                  zIndex={3}
                />
              </Box>
            </MotionBox>
          </Flex>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Box py={{ base: 16, md: 24 }}>
        <Container maxW="container.xl">
          <Box textAlign="center" mb={16}>
            <Heading as="h2" size="xl" color="brand.darkTeal" mb={4}>How It Works</Heading>
            <Text color="gray.600">Three simple steps to peace of mind.</Text>
          </Box>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
            {siteData.howItWorks.map((step, index) => (
              <MotionBox 
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                textAlign="center"
                p={8}
                bg="white"
                borderRadius="2xl"
                boxShadow="sm"
                border="1px solid"
                borderColor="gray.100"
              >
                <Flex 
                  w={16} 
                  h={16} 
                  borderRadius="full" 
                  bg="brand.beige" 
                  color="brand.darkTeal"
                  align="center" 
                  justify="center" 
                  fontSize="2xl" 
                  fontWeight="bold" 
                  mx="auto" 
                  mb={6}
                >
                  {step.step}
                </Flex>
                <Heading as="h3" size="md" mb={4}>{step.title}</Heading>
                <Text color="gray.600">{step.description}</Text>
              </MotionBox>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Featured Caretakers Section */}
      <Box py={{ base: 16, md: 24 }} bg="gray.50">
        <Container maxW="container.xl">
          <Flex justify="space-between" align="flex-end" mb={12} flexDir={{ base: "column", md: "row" }} gap={4}>
            <Box>
              <Heading as="h2" size="xl" color="brand.darkTeal" mb={4}>Our Top Caretakers</Heading>
              <Text color="gray.600">Highly rated professionals ready to assist you.</Text>
            </Box>
            <Button variant="outline" borderRadius="xl" as={RouterLink} to="/services">View All Services</Button>
          </Flex>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
            {siteData.featuredCaretakers.map((caretaker, index) => (
              <MotionBox
                key={caretaker.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Card borderRadius="2xl" overflow="hidden" boxShadow="md" variant="elevated" h="full" transition="all 0.3s" _hover={{ transform: 'translateY(-4px)', boxShadow: 'xl' }}>
                  <Image 
                    src={caretaker.image} 
                    alt={caretaker.name} 
                    h="260px" 
                    objectFit="cover" 
                  />
                  <CardBody>
                    <Flex justify="space-between" align="center" mb={3}>
                      <Heading size="md" color="brand.darkTeal">{caretaker.name}</Heading>
                      <HStack spacing={1} color="brand.orange">
                        <Icon as={Star} fill="currentColor" boxSize={4} />
                        <Text fontWeight="bold" fontSize="sm">{caretaker.rating}</Text>
                      </HStack>
                    </Flex>
                    <Badge colorScheme="teal" borderRadius="full" px={3} py={1} mb={2}>
                      {caretaker.specialty}
                    </Badge>
                  </CardBody>
                </Card>
              </MotionBox>
            ))}
          </SimpleGrid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
