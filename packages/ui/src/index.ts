import { cx } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: Parameters<typeof cx>) => twMerge(cx(inputs));

// Export Gluestack provider
export { GluestackProvider } from "./gluestack-provider";

// Re-export common Gluestack components for convenience
export {
  Box,
  Text,
  VStack,
  HStack,
  Center,
  Heading,
} from "@gluestack-ui/themed";