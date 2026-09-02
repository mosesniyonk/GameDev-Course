# 02 - Unity Basics

## Why Unity?

- Widely used, so tutorials, assets and jobs exist
- Strong asset ecosystem
- Good for both 2D and 3D beginner projects
- C# is a well-designed language that transfers to other work

## Setup

1. Install [Unity Hub](https://unity.com/download)
2. Install the latest **LTS** editor version (not the tech stream). Include the WebGL build module.
3. Install Visual Studio (Windows/Mac) or Rider, or VS Code with the C# Dev Kit
4. Create a new project with the **2D (URP)** template

## What to learn first

1. Unity interface: Scene, Game, Hierarchy, Inspector, Project windows. Learn to lay them out and reset them.
2. GameObjects and Components. Everything is a GameObject; behaviour comes from Components.
3. Transform: position, rotation, scale, and parenting.
4. Prefabs: reusable GameObject templates. Prefab variants.
5. C# scripts: `MonoBehaviour`, `Start`, `Update`, `FixedUpdate`, public fields in the Inspector, `[SerializeField]`.
6. Physics 2D: `Rigidbody2D`, colliders, triggers, `OnCollisionEnter2D` vs `OnTriggerEnter2D`, layers and the collision matrix.
7. Input: the new Input System package (actions, not key codes).
8. Tilemap: palette, painting, Tilemap Collider.
9. Scenes and `SceneManager.LoadScene`. Keeping state across scenes.
10. UI: Canvas, TextMeshPro, buttons, anchors.
11. Audio: `AudioSource`, `AudioClip`, mixer basics.
12. Building: Player Settings, a WebGL build, and running it.

## Exercises

Do these in one throwaway project before the capstone.

1. **Bouncing ball.** A ball with `Rigidbody2D` bounces in a box. Add a Physics Material 2D with bounciness 1. Now make it stop bouncing after 5 seconds using a script.
2. **Spawner.** A script that instantiates a prefab every second at a random position, and destroys each instance after 3 seconds. Then change it to use a pool (a `List` of inactive objects) and explain why.
3. **Player controller.** Move a sprite with the Input System; jump with `AddForce`. Make the jump only work when grounded using `Physics2D.OverlapCircle`.
4. **Collectibles.** A coin prefab with a trigger collider. Collecting it increments a score shown in a TextMeshPro label. The score script must not use `GameObject.Find`.
5. **Scenes.** Two scenes; a door in scene 1 loads scene 2. The score must survive the load (try `DontDestroyOnLoad` first, then a `ScriptableObject`).
6. **Animator.** An idle/run animation controlled by a `speed` parameter set from the controller.
7. **Build.** Build for WebGL and run it in a browser. Note how long it took and what broke.

## Common mistakes

- Physics in `Update`. Anything that moves a `Rigidbody` belongs in `FixedUpdate`; read input in `Update`.
- `GameObject.Find` / `GetComponent` inside `Update`. Cache references in `Awake`/`Start` or assign them in the Inspector.
- Moving a Rigidbody with `transform.position`. Use `rb.velocity` / `rb.MovePosition`, or the physics system fights you.
- Not using prefabs. If you copied a GameObject in the Hierarchy, stop and make a prefab.
- Following a 40-hour tutorial series. Do the exercises above, then build the capstone. Look things up when you're stuck, not before.
- Huge scenes with no organisation. Use empty parent objects as folders, and name things.

## Good beginner resources

- [Unity Learn: Unity Essentials](https://learn.unity.com/pathway/unity-essentials) - the official first pathway; 2-3 evenings.
- [Unity Learn: Junior Programmer](https://learn.unity.com/pathway/junior-programmer) - C# in Unity, official and free.
- [Unity Manual](https://docs.unity3d.com/Manual/) - bookmark it; the 2D sections are good.
- [Unity Scripting API](https://docs.unity3d.com/ScriptReference/) - every method, with examples.
- [Brackeys - How to make a 2D Game](https://www.youtube.com/playlist?list=PLPV2KyIb3jR6TFcFuzI2bB7TMNIIBpKMQ) - older but still the clearest video intro to 2D Unity.
- [Catlike Coding](https://catlikecoding.com/unity/tutorials/) - when you want depth; excellent written tutorials.
- [Game Programming Patterns](https://gameprogrammingpatterns.com/) - the same patterns from the HTML5 track apply, especially State, Component and Object Pool.

## Capstone

[2D platformer with three levels](capstones/unity-capstone.md): 20-30 hours, against a spec with a checklist.

## You're ready for the capstone when you can

- Create a prefab, instantiate it from a script, and destroy it.
- Explain the difference between a collision and a trigger, and between `Update` and `FixedUpdate`.
- Load a scene and keep one value alive across the load.
- Produce a WebGL build and run it.

Next: [capstones/unity-capstone.md](capstones/unity-capstone.md)
