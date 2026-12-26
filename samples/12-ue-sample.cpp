// 宝库样例 · baoku.cc.cd
#include "DashCharacter.h"
#include "GameFramework/CharacterMovementComponent.h"
// 虚拟样例: Dash技能
void ADashCharacter::Dash(){
 FVector Dir = GetActorForwardVector();
 LaunchCharacter(Dir * DashSpeed, true, false);
}
