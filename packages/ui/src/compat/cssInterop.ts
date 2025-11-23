/**
 * Compatibility shim for NativeWind v5
 * In NativeWind v5, cssInterop was replaced with styled() from react-native-css
 * This shim provides cssInterop as an alias to styled for backward compatibility
 */
import { styled } from 'react-native-css';

// styled() in v5 accepts the same options as cssInterop in v4
export const cssInterop = styled;



