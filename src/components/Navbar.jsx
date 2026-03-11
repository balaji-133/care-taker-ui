import { Box, Flex, Button, Heading, Spacer } from '@chakra-ui/react';
import { Heart, UserCircle } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import useStore from '../store';

const Navbar = () => {
  const bg = 'white';
  const color = 'brand.darkTeal';
  const user = useStore((state) => state.user);

  return (
    <Box bg={bg} px={8} py={4} boxShadow="sm" position="sticky" top="0" zIndex="sticky">
      <Flex alignItems="center" maxW="container.xl" mx="auto">
        <Flex alignItems="center" as={RouterLink} to="/" color="brand.teal" gap={2}>
          <Heart size={28} fill="currentColor" />
          <Heading size="md" color={color} letterSpacing="tight">
            KindredCare
          </Heading>
        </Flex>
        
        <Spacer />
        
        <Flex gap={6} display={{ base: 'none', md: 'flex' }} alignItems="center">
          <Button variant="ghost" as={RouterLink} to="/" fontWeight="medium">Home</Button>
          <Button variant="ghost" as={RouterLink} to="/services" fontWeight="medium">Find Caretakers</Button>
          <Button variant="ghost" as={RouterLink} to="/contact" fontWeight="medium">Contact</Button>
        </Flex>

        <Flex alignItems="center" ml={{ base: 4, md: 8 }} gap={4}>
          {user ? (
            <Button variant="ghost" colorScheme="teal" as={RouterLink} to="/dashboard" leftIcon={<UserCircle size={20} />}>
              Dashboard
            </Button>
          ) : (
            <Button variant="outline" colorScheme="teal" borderRadius="xl" as={RouterLink} to="/login">
              Login
            </Button>
          )}
          <Button 
            colorScheme="teal" 
            bg="brand.teal" 
            color="white" 
            borderRadius="xl"
            as={RouterLink} 
            to="/services"
            _hover={{ bg: "brand.darkTeal" }}
          >
            Book Now
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Navbar;
