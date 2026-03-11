import { useState } from 'react';
import { 
  Box, Container, Heading, Text, VStack, FormControl, FormLabel, Input, Select, Button, Flex 
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { siteData } from '../data';

const MotionBox = motion(Box);

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceType: '',
    date: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', serviceType: '', date: '' });
    }, 500);
  };

  return (
    <Box py={{ base: 16, md: 24 }} bg="brand.lightBeige" minH="calc(100vh - 100px)">
      <Container maxW="container.md">
        <MotionBox
          bg="white"
          p={{ base: 8, md: 10 }}
          borderRadius="2xl"
          boxShadow="lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box textAlign="center" mb={10}>
            <Heading as="h1" size="xl" color="brand.darkTeal" mb={3}>Book a Caretaker</Heading>
            <Text color="gray.600">Fill out the form below and our team will get back to you shortly.</Text>
          </Box>

          {isSubmitted ? (
            <Flex 
              flexDirection="column" 
              alignItems="center" 
              justifyContent="center" 
              textAlign="center" 
              height="250px"
              borderRadius="xl"
              bg="teal.50"
              p={6}
            >
              <Heading as="h3" size="lg" mt={4} mb={2} color="brand.darkTeal">
                Thank you!
              </Heading>
              <Text maxWidth="sm" color="gray.600" mb={6}>
                Our team will contact you soon!
              </Text>
              <Button size="md" colorScheme="teal" bg="brand.teal" color="white" borderRadius="xl" onClick={() => setIsSubmitted(false)}>
                Book Another Service
              </Button>
            </Flex>
          ) : (
            <form onSubmit={handleSubmit}>
              <VStack spacing={6}>
                <FormControl isRequired>
                  <FormLabel color="brand.darkTeal" fontWeight="medium">Full Name</FormLabel>
                  <Input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    placeholder="John Doe" 
                    focusBorderColor="brand.teal"
                    borderRadius="lg"
                    size="lg"
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel color="brand.darkTeal" fontWeight="medium">Email Address</FormLabel>
                  <Input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    placeholder="john@example.com" 
                    focusBorderColor="brand.teal"
                    borderRadius="lg"
                    size="lg"
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel color="brand.darkTeal" fontWeight="medium">Service Type</FormLabel>
                  <Select 
                    name="serviceType" 
                    value={formData.serviceType} 
                    onChange={handleChange} 
                    placeholder="Select a service"
                    focusBorderColor="brand.teal"
                    borderRadius="lg"
                    size="lg"
                  >
                    {siteData.services.map(service => (
                      <option key={service.id} value={service.title}>{service.title}</option>
                    ))}
                  </Select>
                </FormControl>

                <FormControl isRequired>
                  <FormLabel color="brand.darkTeal" fontWeight="medium">Preferred Date</FormLabel>
                  <Input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange} 
                    focusBorderColor="brand.teal"
                    borderRadius="lg"
                    size="lg"
                  />
                </FormControl>

                <Button 
                  type="submit" 
                  colorScheme="teal" 
                  bg="brand.teal" 
                  size="lg" 
                  w="full" 
                  borderRadius="xl"
                  mt={4}
                  py={7}
                  fontSize="lg"
                  _hover={{ bg: 'brand.darkTeal', transform: 'translateY(-2px)', boxShadow: 'md' }}
                  transition="all 0.2s"
                >
                  Submit Booking
                </Button>
              </VStack>
            </form>
          )}
        </MotionBox>
      </Container>
    </Box>
  );
};

export default Contact;
