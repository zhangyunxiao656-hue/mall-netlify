# Unity 样例接入说明

1. 将脚本挂到玩家对象，添加 Rigidbody2D 与 Animator。
2. Animator 建 Speed(float) 参数驱动移动动画。
3. 子弹用对象池复用，避免运行时 GC。

只交源码，不打包实测。
