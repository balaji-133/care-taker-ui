import { extendTheme, theme as baseTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    brand: {
      teal: "#2A9D8F",
      beige: "#E9C46A",
      orange: "#F4A261",
      darkOrange: "#E76F51",
      darkTeal: "#264653"
    }
  },
  fonts: {
    heading: "'Inter', sans-serif",
    body: "'Inter', sans-serif",
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: "xl",
      },
      variants: {
        solid: {
          bg: "brand.teal",
          color: "white",
          _hover: {
            bg: "brand.darkTeal",
            _disabled: {
              bg: "brand.teal"
            }
          }
        },
        outline: {
          borderColor: "brand.teal",
          color: "brand.teal",
          _hover: {
            bg: "brand.teal",
            color: "white"
          }
        }
      }
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: "xl",
        }
      }
    }
  }
});

export default theme;
