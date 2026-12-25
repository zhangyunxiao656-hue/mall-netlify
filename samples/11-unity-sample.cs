using UnityEngine;
/// <summary>玩家控制器样例：移动、动画、对象池子弹。参数 Inspector 可调。</summary>
public class PlayerController : MonoBehaviour
{
    [SerializeField] float moveSpeed = 6f;
    [SerializeField] BulletPool bulletPool;
    Rigidbody2D rb; Animator anim;
    void Awake() { rb = GetComponent<Rigidbody2D>(); anim = GetComponent<Animator>(); }
    void FixedUpdate()
    {
        float x = Input.GetAxisRaw("Horizontal");
        rb.velocity = new Vector2(x * moveSpeed, rb.velocity.y);
        anim.SetFloat("Speed", Mathf.Abs(x));
        if (Input.GetButtonDown("Fire1")) bulletPool.Fire(transform.position, transform.right);
    }
}
