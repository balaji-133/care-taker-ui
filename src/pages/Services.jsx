import { useState, useMemo } from 'react';
import { 
  Box, Container, Heading, Text, SimpleGrid, Card, CardBody, Flex, Icon, 
  Image, Badge, HStack, Button, Input, Select, InputGroup, InputLeftElement,
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter, ModalBody, ModalCloseButton, useDisclosure,
  useToast
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { siteData } from '../data';
import { Search, Star, MapPin, DollarSign, Clock, Briefcase } from 'lucide-react';
import useStore from '../store';
import { useNavigate } from 'react-router-dom';

const MotionBox = motion(Box);

const Services = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('');
  const [salaryFilter, setSalaryFilter] = useState('');
  const [selectedCaretaker, setSelectedCaretaker] = useState(null);
  
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const navigate = useNavigate();
  const { user, addBooking } = useStore();

  const handleOpenModal = (caretaker) => {
    setSelectedCaretaker(caretaker);
    onOpen();
  };

  const handleBooking = () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please login to book a caretaker.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      navigate('/login');
      return;
    }

    addBooking({
      caretakerId: selectedCaretaker.id,
      caretakerName: selectedCaretaker.name,
      service: selectedCaretaker.specialty,
      date: new Date().toLocaleDateString()
    });

    toast({
      title: "Booking Confirmed!",
      description: `You have successfully booked ${selectedCaretaker.name}.`,
      status: "success",
      duration: 3000,
      isClosable: true,
    });
    
    onClose();
    navigate('/dashboard');
  };

  const filteredCaretakers = useMemo(() => {
    return siteData.featuredCaretakers.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchSpecialty = specialtyFilter ? c.specialty === specialtyFilter : true;
      
      let matchSalary = true;
      if (salaryFilter) {
        const rate = parseInt(c.salary.replace('$', '').replace('/hr', ''));
        if (salaryFilter === 'low') matchSalary = rate <= 25;
        if (salaryFilter === 'medium') matchSalary = rate > 25 && rate <= 30;
        if (salaryFilter === 'high') matchSalary = rate > 30;
      }
      
      return matchSearch && matchSpecialty && matchSalary;
    });
  }, [searchTerm, specialtyFilter, salaryFilter]);

  return (
    <Box py={{ base: 6, md: 10 }} bg="gray.50" minH="calc(100vh - 100px)">
      <Container maxW="container.xl">
        <Box textAlign="center" mb={12}>
          <Heading as="h1" size={{ base: "xl", md: "2xl" }} color="brand.darkTeal" mb={4}>
            Find Your Caretaker
          </Heading>
          <Text fontSize="lg" color="gray.600" maxW="2xl" mx="auto">
            Browse our extensive list of thoroughly vetted professionals ready to provide compassionate care.
          </Text>
        </Box>

        {/* Search & Filter Bar */}
        <Box bg="white" p={6} borderRadius="xl" boxShadow="sm" mb={10}>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <Search color="gray.300" size={20} />
              </InputLeftElement>
              <Input 
                placeholder="Search by name or location..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                focusBorderColor="brand.teal"
                borderRadius="lg"
              />
            </InputGroup>
            
            <Select 
              placeholder="All Specialties" 
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value)}
              focusBorderColor="brand.teal"
              borderRadius="lg"
            >
              {siteData.services.map(s => (
                <option key={s.id} value={s.title}>{s.title}</option>
              ))}
            </Select>

            <Select 
              placeholder="Any Hourly Rate" 
              value={salaryFilter}
              onChange={(e) => setSalaryFilter(e.target.value)}
              focusBorderColor="brand.teal"
              borderRadius="lg"
            >
              <option value="low">Under $25/hr</option>
              <option value="medium">$26 - $30/hr</option>
              <option value="high">Over $30/hr</option>
            </Select>
          </SimpleGrid>
        </Box>

        {/* Results Grid */}
        {filteredCaretakers.length === 0 ? (
          <Box textAlign="center" py={20}>
            <Heading size="md" color="gray.500">No caretakers found matching your criteria.</Heading>
            <Button mt={4} onClick={() => { setSearchTerm(''); setSpecialtyFilter(''); setSalaryFilter(''); }}>
              Clear Filters
            </Button>
          </Box>
        ) : (
          <SimpleGrid columns={{ base: 3 }} spacing={{ base: 2, md: 8 }}>
            {filteredCaretakers.map((caretaker, index) => (
              <MotionBox
                key={caretaker.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card 
                  borderRadius="2xl" 
                  overflow="hidden" 
                  boxShadow="md" 
                  h="full" 
                  transition="all 0.3s" 
                  _hover={{ transform: 'translateY(-4px)', boxShadow: 'xl', cursor: 'pointer' }}
                  onClick={() => handleOpenModal(caretaker)}
                >
                  <Box position="relative">
                    <Image 
                      src={caretaker.image} 
                      alt={caretaker.name} 
                      h={{ base: "100px", md: "240px" }} 
                      w="full"
                      objectFit="cover" 
                    />
                    <Badge 
                      position="absolute" 
                      top={4} 
                      right={4} 
                      colorScheme="teal" 
                      bg="brand.teal"
                      color="white"
                      borderRadius="full" 
                      px={3} 
                      py={1}
                      boxShadow="sm"
                    >
                      {caretaker.salary}
                    </Badge>
                  </Box>
                  <CardBody>
                    <Flex justify="space-between" align="center" mb={{ base: 1, md: 2 }}>
                      <Heading size={{ base: "xs", md: "md" }} color="brand.darkTeal" noOfLines={1}>{caretaker.name}</Heading>
                      <HStack spacing={1} color="brand.orange" display={{ base: "none", sm: "flex" }}>
                        <Icon as={Star} fill="currentColor" boxSize={3} />
                        <Text fontWeight="bold" fontSize="xs">{caretaker.rating}</Text>
                      </HStack>
                    </Flex>
                    <Text color="gray.500" fontSize="sm" mb={4} noOfLines={2}>
                      {caretaker.bio}
                    </Text>
                    <HStack spacing={4} color="gray.600" fontSize="sm" mb={4}>
                      <Flex align="center" gap={1}><MapPin size={14} /> {caretaker.location.split(',')[0]}</Flex>
                      <Flex align="center" gap={1}><Clock size={14} /> {caretaker.experience}</Flex>
                    </HStack>
                    <Badge colorScheme="teal" variant="subtle" borderRadius="md" px={{ base: 1, md: 2 }} py={{ base: 0, md: 1 }} fontSize={{ base: "xx-small", md: "xs" }}>
                      {caretaker.specialty}
                    </Badge>
                  </CardBody>
                </Card>
              </MotionBox>
            ))}
          </SimpleGrid>
        )}

        {/* Modal for Details */}
        <Modal isOpen={isOpen} onClose={onClose} size="xl" isCentered>
          <ModalOverlay backdropFilter="blur(4px)" bg="blackAlpha.300" />
          <ModalContent borderRadius="2xl" overflow="hidden">
            {selectedCaretaker && (
              <>
                <Box position="relative" h="250px">
                  <Image src={selectedCaretaker.image} alt={selectedCaretaker.name} objectFit="cover" w="full" h="full" />
                  <Box position="absolute" inset={0} bgGradient="linear(to-t, blackAlpha.800, transparent)" />
                  <ModalCloseButton color="white" bg="blackAlpha.400" _hover={{ bg: "blackAlpha.600" }} borderRadius="full" m={2} />
                  <Box position="absolute" bottom={6} left={6} color="white">
                    <Heading size="xl" mb={1}>{selectedCaretaker.name}, {selectedCaretaker.age}</Heading>
                    <HStack spacing={2}>
                      <Badge colorScheme="teal" bg="brand.teal" color="white">{selectedCaretaker.specialty}</Badge>
                      <HStack spacing={1} color="brand.beige">
                        <Icon as={Star} fill="currentColor" boxSize={4} />
                        <Text fontWeight="bold">{selectedCaretaker.rating}</Text>
                      </HStack>
                    </HStack>
                  </Box>
                </Box>
                <ModalBody p={6}>
                  <Text fontSize="lg" color="gray.700" mb={6} fontStyle="italic">
                    "{selectedCaretaker.bio}"
                  </Text>
                  
                  <SimpleGrid columns={2} spacing={6} mb={6}>
                    <Box>
                      <Flex align="center" gap={2} mb={1} color="gray.500">
                        <DollarSign size={16} /><Text fontSize="sm" fontWeight="semibold" textTransform="uppercase">Rate</Text>
                      </Flex>
                      <Text fontWeight="bold" color="brand.darkTeal">{selectedCaretaker.salary}</Text>
                    </Box>
                    <Box>
                      <Flex align="center" gap={2} mb={1} color="gray.500">
                        <Clock size={16} /><Text fontSize="sm" fontWeight="semibold" textTransform="uppercase">Experience</Text>
                      </Flex>
                      <Text fontWeight="bold" color="brand.darkTeal">{selectedCaretaker.experience}</Text>
                    </Box>
                    <Box>
                      <Flex align="center" gap={2} mb={1} color="gray.500">
                        <MapPin size={16} /><Text fontSize="sm" fontWeight="semibold" textTransform="uppercase">Location</Text>
                      </Flex>
                      <Text fontWeight="bold" color="brand.darkTeal">{selectedCaretaker.location}</Text>
                    </Box>
                    <Box>
                      <Flex align="center" gap={2} mb={1} color="gray.500">
                        <Briefcase size={16} /><Text fontSize="sm" fontWeight="semibold" textTransform="uppercase">Previous Work</Text>
                      </Flex>
                      <Text fontWeight="bold" color="brand.darkTeal" fontSize="sm">{selectedCaretaker.previous}</Text>
                    </Box>
                  </SimpleGrid>
                </ModalBody>
                <ModalFooter bg="gray.50" borderTop="1px solid" borderColor="gray.100" p={6}>
                  <Button variant="ghost" mr={3} onClick={onClose}>Close</Button>
                  <Button colorScheme="teal" bg="brand.teal" size="lg" flex={1} borderRadius="xl" onClick={handleBooking}>
                    Book {selectedCaretaker.name.split(' ')[0]} Now
                  </Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>

      </Container>
    </Box>
  );
};

export default Services;
