import { Box, Container, Heading, Text, SimpleGrid, Card, CardBody, VStack, Badge, Flex, Icon, Button } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import useStore from '../store';
import { Navigate, useNavigate } from 'react-router-dom';
import { Calendar, User, LogOut } from 'lucide-react';

const MotionBox = motion(Box);

const Dashboard = () => {
  const { user, bookings, logout } = useStore();
  const navigate = useNavigate();

  if (!user) {
    return <Navigate to="/login" />;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Box py={{ base: 12, md: 20 }} bg="gray.50" minH="calc(100vh - 100px)">
      <Container maxW="container.xl">
        <Flex justify="space-between" align="center" mb={10}>
          <Box>
            <Heading as="h1" size="xl" color="brand.darkTeal" mb={2}>My Profile</Heading>
            <Text color="gray.600">Welcome back, {user.name || user.email}</Text>
          </Box>
          <Button leftIcon={<LogOut size={16} />} variant="outline" colorScheme="red" borderRadius="xl" onClick={handleLogout}>
            Logout
          </Button>
        </Flex>

        <Heading as="h2" size="lg" color="brand.darkTeal" mb={6}>Booking History</Heading>

        {bookings.length === 0 ? (
          <MotionBox 
            p={10} 
            bg="white" 
            borderRadius="2xl" 
            boxShadow="sm" 
            textAlign="center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Icon as={Calendar} boxSize={12} color="gray.300" mb={4} />
            <Heading size="md" color="gray.500" mb={4}>No Bookings Yet</Heading>
            <Button colorScheme="teal" borderRadius="xl" onClick={() => navigate('/services')}>
              Find a Caretaker
            </Button>
          </MotionBox>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
            {bookings.map((booking, i) => (
              <MotionBox key={booking.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Card borderRadius="xl" boxShadow="md" borderTop="4px solid" borderColor="brand.teal">
                  <CardBody>
                    <Flex justify="space-between" align="flex-start" mb={4}>
                      <Badge colorScheme="teal" borderRadius="full" px={3} py={1}>{booking.service}</Badge>
                      <Text fontWeight="bold" color="gray.500" fontSize="sm">{booking.date}</Text>
                    </Flex>
                    <VStack align="start" spacing={3}>
                      <Flex align="center" gap={3}>
                        <Flex w={10} h={10} borderRadius="full" bg="brand.beige" align="center" justify="center" color="brand.darkTeal">
                          <User size={20} />
                        </Flex>
                        <Box>
                          <Text fontSize="sm" color="gray.500">Caretaker</Text>
                          <Text fontWeight="bold" color="brand.darkTeal">{booking.caretakerName}</Text>
                        </Box>
                      </Flex>
                    </VStack>
                  </CardBody>
                </Card>
              </MotionBox>
            ))}
          </SimpleGrid>
        )}
      </Container>
    </Box>
  );
};

export default Dashboard;
