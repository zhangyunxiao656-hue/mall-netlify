# UE sample - DashCharacter (C++)

A character with a dash skill: direction follows movement input (or facing),
cooldown with Blueprint events (OnDashStarted / OnDashReady) and a cooldown
percent for UI. Unreal Engine 5.x C++ project.

## Use it
1. In your UE5 C++ project, add a new C++ class based on Character named
   `DashCharacter` (Tools > New C++ Class), or copy these files into
   `Source/<YourProject>/` renamed to `DashCharacter.h` and
   `DashCharacter.cpp`. The rename is required: Unreal matches the file
   name, the class name, and `DashCharacter.generated.h`.
   If your class lives in a subfolder, adjust the include path in the .cpp.
2. Replace the generated .h/.cpp contents with these samples, then build
   (the module API macro is omitted on purpose so it drops into any project;
   add your `YOURPROJECT_API` before the class name if you export it).
3. Create a Blueprint child of DashCharacter, set its mesh/anim, and use it
   as the pawn. Call `Dash()` from an input action or Blueprint graph.
4. Tune DashSpeed / DashCooldown on the Blueprint defaults.

## Notes
- No Enhanced Input dependency: bind Dash() to whatever input you already use.
- Verified on our side by parsing the C++ syntax tree and compiling the logic
  against stub UE headers with g++ (no Unreal Engine on the build machine).
  APIs used (LaunchCharacter, GetLastMovementInputVector, timers) are
  standard UE5. If your engine version reports an error, send us the exact
  message and version and we will fix it.
