# Unity sample - PlayerController.cs

Third-person character controller: WASD/arrows move, Shift sprint, Space jump
(with coyote time + jump buffering), camera-relative movement, fall respawn.

## Use it (2 minutes)
1. Unity 2021.3 LTS or newer (Unity 6 supported): create/open a 3D project.
2. Make a ground plane and a capsule (or your character model) with a Collider.
3. Add a Rigidbody to the character, then add `PlayerController.cs`.
   The file name must stay `PlayerController.cs` (Unity requires it to match
   the class name).
4. Optional: drag your main camera into the Camera Transform field;
   if left empty it finds `Camera.main` automatically.
5. Press Play: WASD move, Shift sprint, Space jump.

## Notes
- Input uses the classic Input Manager axes (Horizontal/Vertical/Jump),
  which exist by default in a new project. If your project uses only the
  new Input System package, enable "Both" under
  Project Settings > Player > Active Input Handling, or ask us to convert it.
- Ground check is a short downward raycast from the character origin;
  put the origin near the feet, or raise Ground Check Distance.
- Verified on our side by parsing the C# syntax tree (no Unity engine on the
  build machine); the API calls used are standard for 2021.3-6000.x.
  If anything behaves differently in your version, tell us the version and
  the exact console error and we will fix it.
