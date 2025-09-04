export type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
  UnitConverter: undefined;
  Notes: undefined;
  Timer: undefined;
  MediaCleanup: undefined;
};

export type ScreenProps<T extends keyof RootStackParamList> = {
  navigation: any;
  route: {
    params: RootStackParamList[T];
  };
};