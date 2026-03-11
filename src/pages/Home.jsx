import { Box, Button, Container, Flex, Heading, Text, SimpleGrid, Card, CardBody, Image, HStack, Icon, Badge, VStack } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { siteData } from '../data';
import { Star, Quote, Heart } from 'lucide-react';

const MotionBox = motion(Box);

const Home = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box bg="brand.lightBeige" py={{ base: 6, md: 10 }} overflow="hidden">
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

              {/* Quote Box matched to screenshot */}
              <Box mb={10}>
                <Flex 
                  bg="white" 
                  p={6} 
                  borderRadius="lg" 
                  boxShadow="sm" 
                  maxW="md" 
                  borderLeft="6px solid" 
                  borderColor="brand.teal"
                  align="start"
                >
                  <Icon as={Quote} color="brand.teal" boxSize={8} mr={4} style={{ flexShrink: 0 }} />
                  <Text fontStyle="italic" color="gray.700" fontSize="md">
                    {siteData.featuredQuote.replace(/"/g, '')}
                  </Text>
                </Flex>
              </Box>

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

            {/* Right Images matched to screenshot */}
            <MotionBox 
              flex="1" 
              w="full"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              position="relative"
            >
              <Box position="relative" h={{ base: "350px", md: "500px" }} w="full">
                {/* Circular Main Image - Replaced broken base64 with reliable URL */}
                <Image 
                  src="https://images.unsplash.com/photo-1576762633366-20079e2cb37a?auto=format&fit=crop&q=80&w=800" 
                  alt="Care"
                  position="absolute"
                  top="5%"
                  left="5%"
                  w={{ base: "260px", md: "400px" }}
                  h={{ base: "260px", md: "400px" }}
                  objectFit="cover"
                  borderRadius="full"
                  boxShadow="2xl"
                  border="10px solid white"
                  zIndex={2}
                />

                {/* Overlapping Illustration Circle */}
                <Image 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsAEsD28hQFGD3UgeZY_n7e-ORjYUs6XYUcg&s" 
                  alt="Inclusive"
                  position="absolute"
                  bottom="5%"
                  right="5%"
                  w={{ base: "140px", md: "260px" }}
                  h={{ base: "140px", md: "260px" }}
                  objectFit="cover"
                  borderRadius="full"
                  boxShadow="2xl"
                  border="10px solid white"
                  zIndex={3}
                />
              </Box>
            </MotionBox>
          </Flex>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Box py={{ base: 8, md: 12 }}>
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
      <Box py={{ base: 8, md: 12 }} bg="gray.50">
        <Container maxW="container.xl">
          <Flex justify="space-between" align="flex-end" mb={12} flexDir={{ base: "column", md: "row" }} gap={4}>
            <Box>
              <Heading as="h2" size="xl" color="brand.darkTeal" mb={4}>Our Top Caretakers</Heading>
              <Text color="gray.600">Highly rated professionals ready to assist you.</Text>
            </Box>
            <Button variant="outline" borderRadius="xl" as={RouterLink} to="/services">View All Services</Button>
          </Flex>

          <SimpleGrid columns={{ base: 3 }} spacing={{ base: 2, md: 8 }}>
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
                    h={{ base: "100px", md: "260px" }} 
                    objectFit="cover" 
                  />
                  <CardBody>
                    <Flex justify="space-between" align="center" mb={{ base: 1, md: 3 }}>
                      <Heading size={{ base: "xs", md: "md" }} color="brand.darkTeal" noOfLines={1}>{caretaker.name}</Heading>
                      <HStack spacing={1} color="brand.orange" display={{ base: "none", sm: "flex" }}>
                        <Icon as={Star} fill="currentColor" boxSize={3} />
                        <Text fontWeight="bold" fontSize="xs">{caretaker.rating}</Text>
                      </HStack>
                    </Flex>
                    <Badge colorScheme="teal" borderRadius="full" px={{ base: 1, md: 3 }} py={{ base: 0, md: 1 }} mb={2} fontSize={{ base: "xx-small", md: "xs" }}>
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
