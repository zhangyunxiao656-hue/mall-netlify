#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Pawn.h"
#include "WalkPawn.generated.h"
UCLASS()
class AWalkPawn : public APawn
{
    GENERATED_BODY()
public:
    AWalkPawn();
    virtual void Tick(float DeltaTime) override;
    UPROPERTY(EditAnywhere, Category="Move") float Speed = 600.f;
private:
    void TraceInteract();
};
