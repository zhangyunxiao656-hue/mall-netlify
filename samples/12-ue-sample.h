// 宝库样例 · baoku.cc.cd
#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "DashCharacter.generated.h"
UCLASS()
class ADashCharacter : public ACharacter {
 GENERATED_BODY()
public:
 UFUNCTION(BlueprintCallable) void Dash();
 float DashSpeed = 1200.f;
};
