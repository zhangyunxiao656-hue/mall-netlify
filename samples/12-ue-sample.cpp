// 宝库样例
#include "DashCharacter.h"
#include "GameFramework/CharacterMovementComponent.h"
// 虚拟样例: Dash技能
void ADashCharacter::Dash(){
 FVector Dir = GetActorForwardVector();
 LaunchCharacter(Dir * DashSpeed, true, false);
}
