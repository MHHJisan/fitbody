import React from "react";
import {
  NavigationContainer,
  NavigationIndependentTree,
} from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import SplashScreen from "./SplashScreen"; // Your splash screen
import MainApp from "./MainApp"; // Your main app component
import Onboarding2b from "@/app/(tabs)/onBoarding/2B_onBoarding";
import Onboarding2c from "@/app/(tabs)/onBoarding/2C_onBoarding";
import Onboarding2d from "@/app/(tabs)/onBoarding/2D_onBoarding";
import LoginScreen3A from "@/app/(tabs)/login/Login";
import SignUpScreen3B from "@/app/(tabs)/login/SignUp";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationIndependentTree>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {/* Splash Screen */}
          <Stack.Screen name="Splash" component={SplashScreen} />
          {/* Main App */}
          <Stack.Screen name="MainApp" component={MainApp} />
          {/* 2B Onboarding Screen */}
          <Stack.Screen name="Onboarding2b" component={Onboarding2b} />
          {/* 2C Onboarding Screen  */}
          <Stack.Screen name="Onboarding2c" component={Onboarding2c} />
          {/* 2D Onboarding Screen  */}
          <Stack.Screen name="Onboarding2d" component={Onboarding2d} />
          {/* 3A Login Screen */}
          <Stack.Screen name="loginScreen" component={LoginScreen3A} />
          {/* 3B Sign Up Screen  */}
          <Stack.Screen name="signUpScreen" component={SignUpScreen3B} />
        </Stack.Navigator>
      </NavigationContainer>
    </NavigationIndependentTree>
  );
}
