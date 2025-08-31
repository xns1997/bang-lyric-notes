import { createContext } from "react";
import * as ScreenOrientation from "expo-screen-orientation";

export const SongIdContext = createContext("");

export const ScreenOrientationContext =
  createContext<ScreenOrientation.Orientation>(0);
