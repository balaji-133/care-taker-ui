import { useState } from 'react';
import { Box, Container, Heading, Text, VStack, FormControl, FormLabel, Input, Button, Divider, Flex } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useStore from '../store';

const MotionBox = motion(Box);

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const login = useStore((state) => state.login);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate auth
    login({ 
      name: isLogin ? 'User' : formData.name, 
      email: formData.email 
    });
    navigate('/services'); // redirect to booking
  };

  return (
    <Box py={{ base: 16, md: 24 }} bg="brand.lightBeige" minH="calc(100vh - 100px)">
      <Container maxW="container.sm">
        <MotionBox
          bg="white"
          p={{ base: 8, md: 10 }}
          borderRadius="2xl"
          boxShadow="lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box textAlign="center" mb={8}>
            <Heading as="h1" size="xl" color="brand.darkTeal" mb={3}>
              {isLogin ? 'Welcome Back' : 'Create an Account'}
            </Heading>
            <Text color="gray.600">
              {isLogin ? 'Login to view your bookings and schedule caretakers.' : 'Sign up to find the perfect care for your loved ones.'}
            </Text>
          </Box>

          <form onSubmit={handleSubmit}>
            <VStack spacing={5}>
              {!isLogin && (
                <FormControl isRequired>
                  <FormLabel color="brand.darkTeal">Full Name</FormLabel>
                  <Input name="name" value={formData.name} onChange={handleChange} focusBorderColor="brand.teal" borderRadius="lg" />
                </FormControl>
              )}
              <FormControl isRequired>
                <FormLabel color="brand.darkTeal">Email</FormLabel>
                <Input type="email" name="email" value={formData.email} onChange={handleChange} focusBorderColor="brand.teal" borderRadius="lg" />
              </FormControl>
              <FormControl isRequired>
                <FormLabel color="brand.darkTeal">Password</FormLabel>
                <Input type="password" name="password" value={formData.password} onChange={handleChange} focusBorderColor="brand.teal" borderRadius="lg" />
              </FormControl>

              <Button type="submit" colorScheme="teal" bg="brand.teal" size="lg" w="full" borderRadius="xl" mt={2}>
                {isLogin ? 'Login' : 'Sign Up'}
              </Button>
            </VStack>
          </form>

          <Divider my={8} />

          <Flex justify="center">
            <Text color="gray.600">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <Button variant="link" colorScheme="teal" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Sign Up' : 'Login'}
              </Button>
            </Text>
          </Flex>
        </MotionBox>
      </Container>
    </Box>
  );
};

export default Login;
