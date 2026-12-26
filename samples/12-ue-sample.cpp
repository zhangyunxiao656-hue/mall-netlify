// Baoku sample - Unreal Engine dash character (C++)
// Rename to DashCharacter.cpp inside your UE project (see header note).
#include "DashCharacter.h"

#include "GameFramework/CharacterMovementComponent.h"
#include "TimerManager.h"

ADashCharacter::ADashCharacter()
{
	PrimaryActorTick.bCanEverTick = false;

	if (UCharacterMovementComponent* Movement = GetCharacterMovement())
	{
		Movement->bOrientRotationToMovement = true;
		Movement->RotationRate = FRotator(0.f, 540.f, 0.f);
		Movement->MaxWalkSpeed = 600.f;
		Movement->JumpZVelocity = 700.f;
		Movement->AirControl = 0.35f;
	}
}

void ADashCharacter::BeginPlay()
{
	Super::BeginPlay();
	DashReadyAtTime = 0.f;
}

void ADashCharacter::Dash()
{
	if (!IsDashReady())
	{
		return;
	}

	// Prefer the direction the player is pushing; fall back to facing.
	FVector Direction = GetLastMovementInputVector();
	Direction.Z = 0.f;
	if (Direction.IsNearlyZero())
	{
		Direction = GetActorForwardVector();
		Direction.Z = 0.f;
	}
	Direction = Direction.GetSafeNormal();
	if (Direction.IsNearlyZero())
	{
		return;
	}

	const float VerticalVelocity = bKeepVerticalVelocity ? GetVelocity().Z : 0.f;
	FVector LaunchVelocity = Direction * DashSpeed;
	LaunchVelocity.Z = VerticalVelocity;

	// bXYOverride=true replaces horizontal velocity so the dash is crisp
	// instead of adding on top of run speed.
	LaunchCharacter(LaunchVelocity, true, !bKeepVerticalVelocity);

	UWorld* World = GetWorld();
	if (World != nullptr)
	{
		DashReadyAtTime = World->GetTimeSeconds() + DashCooldown;
		World->GetTimerManager().SetTimer(
			DashCooldownTimer, this, &ADashCharacter::HandleCooldownFinished,
			FMath::Max(DashCooldown, 0.01f), false);
	}

	OnDashStarted.Broadcast();
}

bool ADashCharacter::IsDashReady() const
{
	const UWorld* World = GetWorld();
	if (World == nullptr)
	{
		return false;
	}
	return World->GetTimeSeconds() >= DashReadyAtTime;
}

float ADashCharacter::GetDashCooldownPercent() const
{
	const UWorld* World = GetWorld();
	if (World == nullptr || DashCooldown <= 0.f)
	{
		return 1.f;
	}
	const float Remaining = DashReadyAtTime - World->GetTimeSeconds();
	if (Remaining <= 0.f)
	{
		return 1.f;
	}
	return FMath::Clamp(1.f - Remaining / DashCooldown, 0.f, 1.f);
}

void ADashCharacter::HandleCooldownFinished()
{
	OnDashReady.Broadcast();
}
