// Baoku sample - Unity third-person character controller (Rigidbody based)
// Works in Unity 2021.3 LTS and newer, including Unity 6 (linearVelocity).
// Setup: put this on the character, it needs a Rigidbody + a Collider.
// Optional: assign a camera transform for camera-relative movement.
using UnityEngine;

[RequireComponent(typeof(Rigidbody))]
[RequireComponent(typeof(Collider))]
[DisallowMultipleComponent]
public class PlayerController : MonoBehaviour
{
    [Header("Move")]
    [SerializeField] private float walkSpeed = 6f;
    [SerializeField] private float sprintMultiplier = 1.6f;
    [SerializeField] private float turnSpeed = 12f;
    [Tooltip("Leave empty to move in world axes; assign the main camera for camera-relative movement.")]
    [SerializeField] private Transform cameraTransform;

    [Header("Jump")]
    [SerializeField] private float jumpForce = 7f;
    [SerializeField] private float coyoteTime = 0.12f;    // grace period after leaving ground
    [SerializeField] private float jumpBufferTime = 0.12f; // grace period for early jump press
    [SerializeField] private LayerMask groundMask = ~0;
    [SerializeField] private float groundCheckDistance = 0.25f;

    [Header("Safety")]
    [SerializeField] private float fallRespawnY = -20f;
    [SerializeField] private Transform respawnPoint;

    private Rigidbody rb;
    private Vector3 moveInput;
    private bool sprintHeld;
    private float lastGroundedTime = -999f;
    private float lastJumpPressedTime = -999f;
    private Vector3 spawnPosition;
    private Quaternion spawnRotation;

    public bool IsGrounded { get; private set; }
    public float CurrentSpeed => rb == null ? 0f : new Vector3(Velocity.x, 0f, Velocity.z).magnitude;

    private Vector3 Velocity
    {
        get
        {
#if UNITY_6000_0_OR_NEWER
            return rb.linearVelocity;
#else
            return rb.velocity;
#endif
        }
        set
        {
#if UNITY_6000_0_OR_NEWER
            rb.linearVelocity = value;
#else
            rb.velocity = value;
#endif
        }
    }

    private void Awake()
    {
        rb = GetComponent<Rigidbody>();
        rb.freezeRotation = true;               // keep the character upright
        rb.interpolation = RigidbodyInterpolation.Interpolate;
        rb.collisionDetectionMode = CollisionDetectionMode.Continuous;
        spawnPosition = respawnPoint != null ? respawnPoint.position : transform.position;
        spawnRotation = respawnPoint != null ? respawnPoint.rotation : transform.rotation;
        if (cameraTransform == null && Camera.main != null)
            cameraTransform = Camera.main.transform;
    }

    private void Update()
    {
        float x = Input.GetAxisRaw("Horizontal");
        float z = Input.GetAxisRaw("Vertical");
        moveInput = Vector3.ClampMagnitude(new Vector3(x, 0f, z), 1f);
        sprintHeld = Input.GetKey(KeyCode.LeftShift) || Input.GetKey(KeyCode.RightShift);

        if (Input.GetButtonDown("Jump"))
            lastJumpPressedTime = Time.time;

        if (transform.position.y < fallRespawnY)
            Respawn();
    }

    private void FixedUpdate()
    {
        IsGrounded = CheckGrounded();
        if (IsGrounded)
            lastGroundedTime = Time.time;

        Vector3 wishDirection = GetWishDirection();
        float speed = walkSpeed * (sprintHeld ? sprintMultiplier : 1f);
        Vector3 target = wishDirection * speed;
        Velocity = new Vector3(target.x, Velocity.y, target.z);

        if (wishDirection.sqrMagnitude > 0.001f)
        {
            Quaternion look = Quaternion.LookRotation(wishDirection, Vector3.up);
            rb.MoveRotation(Quaternion.Slerp(rb.rotation, look, turnSpeed * Time.fixedDeltaTime));
        }

        bool canJump = Time.time - lastGroundedTime <= coyoteTime;
        bool wantsJump = Time.time - lastJumpPressedTime <= jumpBufferTime;
        if (canJump && wantsJump)
        {
            Velocity = new Vector3(Velocity.x, 0f, Velocity.z);
            rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);
            lastJumpPressedTime = -999f;
            lastGroundedTime = -999f;
        }
    }

    private Vector3 GetWishDirection()
    {
        if (moveInput.sqrMagnitude < 0.001f)
            return Vector3.zero;
        if (cameraTransform == null)
            return moveInput.normalized;

        Vector3 forward = cameraTransform.forward;
        Vector3 right = cameraTransform.right;
        forward.y = 0f;
        right.y = 0f;
        forward.Normalize();
        right.Normalize();
        return (right * moveInput.x + forward * moveInput.z).normalized;
    }

    private bool CheckGrounded()
    {
        Vector3 origin = transform.position + Vector3.up * 0.1f;
        return Physics.Raycast(origin, Vector3.down, groundCheckDistance + 0.1f, groundMask,
                               QueryTriggerInteraction.Ignore);
    }

    public void Respawn()
    {
        Velocity = Vector3.zero;
        rb.angularVelocity = Vector3.zero;
        rb.position = spawnPosition;
        rb.rotation = spawnRotation;
    }
}
