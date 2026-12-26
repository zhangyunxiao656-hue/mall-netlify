// Baoku sample - Unreal Engine dash character (C++)
// IMPORTANT: in your UE project these two files must be named
// DashCharacter.h / DashCharacter.cpp (Unreal requires the file name to
// match the class and the .generated.h include). They are renamed here
// only so the sample pack can number them.
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "DashCharacter.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE(FOnDashStarted);
DECLARE_DYNAMIC_MULTICAST_DELEGATE(FOnDashReady);

UCLASS(Blueprintable)
class ADashCharacter : public ACharacter
{
	GENERATED_BODY()

public:
	ADashCharacter();

	/** Dash toward current movement input, or facing direction if no input.
	 *  Safe to call from Blueprint or an input binding; respects cooldown. */
	UFUNCTION(BlueprintCallable, Category = "Dash")
	void Dash();

	UFUNCTION(BlueprintPure, Category = "Dash")
	bool IsDashReady() const;

	/** 0 = just used, 1 = ready again. For cooldown UI. */
	UFUNCTION(BlueprintPure, Category = "Dash")
	float GetDashCooldownPercent() const;

	UPROPERTY(BlueprintAssignable, Category = "Dash")
	FOnDashStarted OnDashStarted;

	UPROPERTY(BlueprintAssignable, Category = "Dash")
	FOnDashReady OnDashReady;

protected:
	virtual void BeginPlay() override;

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Dash",
		meta = (ClampMin = "100.0", ClampMax = "5000.0"))
	float DashSpeed = 1200.f;

	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Dash",
		meta = (ClampMin = "0.0", ClampMax = "30.0"))
	float DashCooldown = 1.2f;

	/** If true, dash keeps current vertical velocity (air dash feel);
	 *  if false, vertical velocity is zeroed for a flat dash. */
	UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Dash")
	bool bKeepVerticalVelocity = false;

private:
	void HandleCooldownFinished();

	FTimerHandle DashCooldownTimer;
	float DashReadyAtTime = 0.f;
};
