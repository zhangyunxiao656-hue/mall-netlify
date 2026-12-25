// Unity sample script (sample, not a client case)
using UnityEngine;
public class PlayerController : MonoBehaviour {
  public float speed = 5f; public float jumpForce = 7f;
  Rigidbody2D rb;
  void Start(){ rb = GetComponent<Rigidbody2D>(); }
  void Update(){
    float x = Input.GetAxisRaw("Horizontal");
    rb.velocity = new Vector2(x * speed, rb.velocity.y);
    if (Input.GetButtonDown("Jump")) rb.velocity = new Vector2(rb.velocity.x, jumpForce);
  }
}
