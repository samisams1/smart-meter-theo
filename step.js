npx create-expo-app@latest smart-meter-theo --template blank-typescript
cd smart-meter-theo
npx expo install expo-screen-orientation expo-keep-awake expo-location @react-native-async-storage/async-storage


then 

create the project on your github  go to exisiting  to push to the github 

git remote add origin https://github.com/samisams1/smart-meter-theo.git
git branch -M main  
git push -u origin main

to start npx expo start 

your folder structure   to create use the following  mkdir -p src/types src/utils src/components src/screens

src/
├── hooks/
│   └── useMeterEngine.ts         # All GPS, timer, fare, toll, and simulation logic (~95 lines)
├── components/
│   ├── CircleButton.tsx          # Reusable round Trapeze-style icon button (~35 lines)
│   ├── TopStatusBar.tsx          # Zone, tariff, GPS/GSM/Wi-Fi, and live clock bar (~45 lines)
│   ├── ActiveMeterView.tsx       # Photo 1 layout (big fare, telemetry, 6 bottom circles) (~95 lines)
│   ├── HomeGridView.tsx          # Photo 2 layout (left summary + 8 colored grid icons) (~85 lines)
│   └── ReceiptModal.tsx          # Existing end-of-trip summary popup
└── screens/
    └── MeterScreen.tsx           # Clean 45-line screen wrapper connecting everything

• src/types/ — Holds TypeScript rules so your settings and trip data never crash from missing numbers.
• src/utils/ — Holds the math that converts raw GPS latitude/longitude from your 7-inch car screen into kilometers (km) and speed (km/h).
• src/components/ — Holds reusable UI popups, like the digital receipt card when you finish a trip.
• src/screens/ — Holds the two full-screen views: the Meter Dashboard and the Settings Page.

 

Create src/components/ReceiptModal.tsx  It displays a clean digital fare receipt whenever you end a trip: