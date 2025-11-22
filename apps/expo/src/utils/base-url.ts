import Constants from "expo-constants";

/**
 * Extend this function when going to production by
 * setting the baseUrl to your production API URL.
 */
export const getBaseUrl = () => {
  /**
   * Gets the IP address of your host-machine. If it cannot automatically find it,
   * you'll have to manually set it. NOTE: Port 3000 should work for most but confirm
   * you don't have anything else running on it, or you'd have to change it.
   *
   * **NOTE**: This is only for development. In production, you'll want to set the
   * baseUrl to your production API URL.
   */
  const debuggerHost = Constants.expoConfig?.hostUri;
  const localhost = debuggerHost?.split(":")[0];

  if (!localhost) {
    // Fallback to localhost when running in web mode or when hostUri is not available
    if (typeof window !== "undefined") {
      // Running in web browser
      return "http://localhost:3000";
    }
    // For native, you might want to manually set your IP address here
    // return "http://192.168.1.XXX:3000"; // Replace XXX with your local IP
    throw new Error(
      "Failed to get localhost. Please point to your production server or set your local IP address.",
    );
  }
  return `http://${localhost}:3000`;
};
