import { Box, Container, Heading, Text, Button, Flex } from '@chakra-ui/react';
import { Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BookCallCTA = () => {
  const navigate = useNavigate();

  return (
    <Box bg="brand.teal" py={16} position="relative" overflow="hidden">
      {/* Decorative background circle */}
      <Box 
        position="absolute" 
        top="-50%" 
        right="-10%" 
        w="400px" 
        h="400px" 
        bg="brand.darkTeal" 
        borderRadius="full" 
        opacity={0.1} 
      />
      
      <Container maxW="container.xl" position="relative" zIndex={1}>
        <Flex 
          direction={{ base: 'column', md: 'row' }} 
          align="center" 
          justify="space-between" 
          gap={8}
          textAlign={{ base: 'center', md: 'left' }}
        >
          <Box maxW="2xl">
            <Heading as="h2" size="xl" color="white" mb={4}>
              Need a Tailored Care Plan?
            </Heading>
            <Text fontSize="lg" color="whiteAlpha.900">
              Speak directly with our care coordinators to discuss enhancements, specialized requests, and how we can best support your unique family situation.
            </Text>
          </Box>
          <Button 
            size="lg" 
            bg="white" 
            color="brand.darkTeal" 
            borderRadius="xl"
            px={8}
            py={7}
            fontSize="lg"
            leftIcon={<Phone size={20} />}
            _hover={{ bg: 'brand.beige', transform: 'translateY(-2px)' }}
            transition="all 0.2s"
            onClick={() => navigate('/contact')}
          >
            Book a Call
          </Button>
        </Flex>
      </Container>
    </Box>
  );
};

export default BookCallCTA;
