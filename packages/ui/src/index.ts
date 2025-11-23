import { cx } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: Parameters<typeof cx>) => twMerge(cx(inputs));

// Export new Gluestack UI provider (created by CLI init)
// For Next.js 15, use the next15 version which handles SSR properly
export { GluestackUIProvider as GluestackProvider } from "../components/ui/gluestack-ui-provider/index.next15";

// Re-export common Gluestack components for convenience (from local components)
export { Box } from "../components/ui/box";
export { Text } from "../components/ui/text";
export { VStack } from "../components/ui/vstack";
export { HStack } from "../components/ui/hstack";
export { Center } from "../components/ui/center";
export { Heading } from "../components/ui/heading";