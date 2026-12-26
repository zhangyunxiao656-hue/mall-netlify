// 宝库样例 · baoku.cc.cd
using UnityEngine;
// 虚拟样例: 机甲角色控制器, 挂到角色上即可移动/跳跃
public class PlayerController : MonoBehaviour {
    public float speed = 6f, jumpForce = 7f;
    Rigidbody rb; bool grounded;
    void Start(){ rb = GetComponent<Rigidbody>(); }
    void Update(){
        float x = Input.GetAxis("Horizontal"), z = Input.GetAxis("Vertical");
        rb.velocity = new Vector3(x*speed, rb.velocity.y, z*speed);
        if (Input.GetButtonDown("Jump") && grounded){ rb.AddForce(Vector3.up*jumpForce, ForceMode.Impulse); grounded=false; }
    }
    void OnCollisionEnter(Collision c){ grounded = true; }
}
