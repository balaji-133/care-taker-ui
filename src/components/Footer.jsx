import { Box, Flex, Text, Spacer } from '@chakra-ui/react';

const Footer = () => {
  const bg = 'brand.lightBeige';
  
  return (
    <Box bg={bg} color="brand.darkTeal" py={6} px={8} mt="auto" borderTop="1px solid" borderColor="gray.200">
      <Flex maxW="container.xl" mx="auto" alignItems="center" flexDir={{ base: 'column', md: 'row' }} gap={4}>
        <Text fontWeight="medium">&copy; {new Date().getFullYear()} KindredCare. All rights reserved.</Text>
        <Spacer />
        <Flex gap={6}>
          <Text _hover={{ color: 'brand.teal', cursor: 'pointer' }}>Privacy Policy</Text>
          <Text _hover={{ color: 'brand.teal', cursor: 'pointer' }}>Terms of Service</Text>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Footer;
