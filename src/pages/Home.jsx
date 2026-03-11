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
                {/* Circular Main Image */}
                <Image 
                  src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhUSEhAVFRUXFxgXFhgWFRgVGhYXFhUWGBgYFxUYHSggGBolGxUVITEhJSkrLy4uFx8zODMtNygtLisBCgoKDg0OGhAQGy0lHyUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAK8BHwMBEQACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAGAQMEBQcCAAj/xABAEAABAwIEAwUFBwIGAQUBAAABAAIRAwQFEiExBkFREyJhcYEHMpGhsRQjQlLB0fBy8TNigpKy4cIWJIOi0hX/xAAbAQACAwEBAQAAAAAAAAAAAAAAAgEDBAUGB//EADMRAAICAQQBAwMBCAEFAQAAAAABAhEDBBIhMUEFEyJRYXEyFEKBkaGx0fAjBjM0wfEV/9o/8AAdBM+p8lUeIbp8/fnnyH7JlCgpMbrY7dRLazvl+yag2o4s+KLlrpdVLh0MQfBSkK4omUuN6kiR6HbyQkRtQYYLi7LhmZuhHvDp/0pEaosFJAhUAclAHz+8qC8juUkHi5BBPtlDGR3UYoAaCGCNN9meLS3sSTIMjy/urcMv3Rci8h5cd7Q/3TSFiSKEkRMn/ADc/UJ4u0KyNcYYHfhg+BI/RJLGn2PHI0V9XDyx7IcMpkZYlxO+bN0EbRzKreNKkWJuSbfgs7VuWRKeHHBVIzn2mcK1QW1rWm52eq0ltMQWOIEkR+Bxbr4k9Uzg2+Dq6fXp4ljyOmun9v9/oB1Cjd0X5bilUbmnIXt3cA5w7w8ABqp9qS5aK8urU4tKVr+v/AMooOJLfJWd/V/y7w/X4KWc1lNXZDvPUeuo+qCAn4WvtYdJ5/wB/HRZckaNuCd8F3xZVBoHs6RqOiS4NLhSYdM7yB3Z1AnnPRLBWzTttAdg9Nzy1rBmc6pAA1klpaB8StafBzckbnQ/i1hUtqppVmZXgAkSCDImQRoQkBqnyRrdkakaylZ2NGoqNlxZ1o00AG/IBVs6cXRsfs/xDtbQNJk03Fn+mAW/Ix6KiXDOH6hj25rXnkJMw6qDDR7OOqAo5fUAEk6BCVgZ1j9erd1o1FNp7o6xzKuWOmOuiifZPa0l3813TJslxOMNGjwdxsllImMRkVy1zh1CHIiiK98tJ6Gf581KkK0eqcndfqpsii14WxM0K410O/lP/AGluiGrRqrHggEHQqxFe1jTK4LnNG7Yn1UbuaBxaO1Ip8+1N0poGXlSQCHCWGCvUAeYaN43Pgngk3TM2fJsjaNWo8MUcoDS4eqnLoMWTnk4uZe5+og1MIDC8B5IcxzCCOuxVGHSrT5G0+GqI02D2pqafTsGLXgKtly1qzz1Vqwtnrn67i72svOEuFXUavaveNARDSRM85VuLE07ZzvUfUo58ftxXfPIXlgHN3+4q9s4iRxUa0giTB31lG5DRTTsFeJuG6ddgaw5SNjCsw6t4Xx0JmwSzz3TZTYHwnSoOLqrs55aRCo1WreZU+EO/TlkjsfKLK7xNlIEMEei50aR19B6JCHgHrq/z6ckzdnpMemUFwO2F5TptINMGeahKmVZ9LkySTUqojP7MgjJBJUuy5Y8iknuOBSp6aKKZLWTnkm0MNaWk9dkyxPtsy5Ms4tKyNcVsjMgJhSnclEsjHfLcUONX5fDBsN/ErTnyfuo16fFtuT7KcydAs/5HnI7urCowZnNgeYP0OiOSMnSMfuxk6TIUqyiNzRf8NYoWnsydCNPBU5Y8WVaiCkt67P/Z" 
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
