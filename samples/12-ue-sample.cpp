#include "WalkPawn.h"
AWalkPawn::AWalkPawn() { PrimaryActorTick.bCanEverTick = true; }
void AWalkPawn::Tick(float DeltaTime)
{
    Super::Tick(DeltaTime);
    FVector Dir = GetInputVector();          // WASD 输入向量
    AddMovementInput(Dir, Speed);
    TraceInteract();                          // 射线 300cm 交互检测
}
void AWalkPawn::TraceInteract()
{
    FHitResult Hit;
    FVector Start = GetActorLocation();
    FVector End = Start + GetActorForwardVector() * 300.f;
    if (GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility))
    {
        // 命中可交互物：显示提示，E 键触发
    }
}
