// Ambient declaration to help TypeScript resolve Database type import paths used across the app
// Replace with a concrete declaration when wiring a new backend.

declare module '../types/backend' {
  export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];
  export type Database = any;
}

declare module 'src/types/backend' {
  export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];
  export type Database = any;
}
